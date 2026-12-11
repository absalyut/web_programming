const fs = require('node:fs');
const path = require('node:path');

function formatSize(bytes) {
  const units = ['B', 'KB', 'MB', 'GB'];
  let unitIndex = 0;
  while (bytes >= 1024 && unitIndex < units.length - 1) {
    bytes /= 1024;
    unitIndex += 1;
  }
  return `${unitIndex === 0 ? bytes : bytes.toFixed(1)} ${units[unitIndex]}`;
}

const directory = path.resolve(process.argv[2] || process.cwd());

try {
  const files = fs.readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile());

  console.log(`Files in ${directory}\n`);
  if (files.length === 0) {
    console.log('No files found.');
  } else {
    const columnWidth = Math.max(...files.map((file) => file.name.length));
    let totalBytes = 0;
    for (const file of files) {
      const { size } = fs.statSync(path.join(directory, file.name));
      totalBytes += size;
      console.log(`${file.name.padEnd(columnWidth)}  ${formatSize(size).padStart(9)}`);
    }
    console.log(`\n${files.length} files, ${formatSize(totalBytes)} total`);
  }
} catch (error) {
  console.error(`Could not list ${directory}: ${error.message}`);
  process.exitCode = 1;
}
