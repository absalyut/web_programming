const fs = require('node:fs/promises');
const path = require('node:path');

const gradeBoundaries = [
  { grade: 'A', minimum: 90 },
  { grade: 'B', minimum: 80 },
  { grade: 'C', minimum: 70 },
  { grade: 'D', minimum: 60 },
  { grade: 'F', minimum: 0 },
];

function validateStudents(students) {
  if (!Array.isArray(students) || students.length === 0) {
    throw new Error('Input must be a non-empty array of students.');
  }

  students.forEach((student, index) => {
    if (!student || typeof student.name !== 'string' || !student.name.trim()) {
      throw new Error(`Student ${index + 1} must have a non-empty name.`);
    }
    if (!Array.isArray(student.scores) || student.scores.length !== 3) {
      throw new Error(`Student ${index + 1} must have exactly three scores.`);
    }
    if (student.scores.some((score) => !Number.isFinite(score) || score < 0 || score > 100)) {
      throw new Error(`Student ${index + 1} scores must be numbers from 0 to 100.`);
    }
  });
}

function createReport(students) {
  const gradeCounts = { A: 0, B: 0, C: 0, D: 0, F: 0 };
  const results = students.map(({ name, scores }) => {
    const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    const grade = gradeBoundaries.find(({ minimum }) => average >= minimum).grade;
    gradeCounts[grade] += 1;
    return { name: name.trim(), average: Number(average.toFixed(2)), grade };
  });
  const scoreCount = students.reduce((count, student) => count + student.scores.length, 0);
  const classAverage = students.reduce(
    (total, student) => total + student.scores.reduce((sum, score) => sum + score, 0),
    0,
  ) / scoreCount;

  return {
    students: results,
    classAverage: Number(classAverage.toFixed(2)),
    gradeCounts,
  };
}

async function main() {
  const defaultInput = path.join(__dirname, 'students.json');
  const defaultOutput = path.join(__dirname, 'grades.json');
  const inputPath = process.argv[2] ? path.resolve(process.cwd(), process.argv[2]) : defaultInput;
  const outputPath = process.argv[3] ? path.resolve(process.cwd(), process.argv[3]) : defaultOutput;

  let contents;
  try {
    contents = await fs.readFile(inputPath, 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') throw new Error(`Input file not found: ${inputPath}`);
    throw error;
  }

  let students;
  try {
    students = JSON.parse(contents);
  } catch (error) {
    if (error instanceof SyntaxError) throw new Error(`Input file is not valid JSON: ${error.message}`);
    throw error;
  }
  validateStudents(students);

  const report = createReport(students);
  await fs.writeFile(outputPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  console.log(`Grade report saved to ${outputPath}`);
  console.table(report.students);
  console.log(`Class average: ${report.classAverage}`);
  console.log(`Grade counts: ${JSON.stringify(report.gradeCounts)}`);
}

main().catch((error) => {
  console.error(`Grade calculator failed: ${error.message}`);
  process.exitCode = 1;
});
