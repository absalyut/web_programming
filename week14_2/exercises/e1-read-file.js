const fs = require('node:fs');
const path = require('node:path');

const file = path.join(__dirname, '..', 'node-lab', 'data.json');

console.log('--- readFileSync ---');
console.log('1. before');
try {
  const contents = fs.readFileSync(file, 'utf8');
  console.log(`2. received ${contents.length} characters`);
} catch (error) {
  console.error(`Could not read file synchronously: ${error.message}`);
  process.exitCode = 1;
}
console.log('3. after');

console.log('--- readFile ---');
console.log('1. before');
fs.readFile(file, 'utf8', (error, contents) => {
  if (error) {
    console.error(`Could not read file asynchronously: ${error.message}`);
    process.exitCode = 1;
    return;
  }
  console.log(`3. callback received ${contents.length} characters`);
});
console.log('2. after (printed before the file arrives)');
