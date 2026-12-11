const fs = require('node:fs');
const path = require('node:path');

const gitignorePath = path.resolve(__dirname, '..', '.gitignore');

try {
  const contents = fs.readFileSync(gitignorePath, 'utf8');
  const ignored = contents
    .split(/\r?\n/)
    .filter((line) => line.trim() && !line.trim().startsWith('#'))
    .filter((line) => line.trim() === 'node_modules/');

  console.log(`.gitignore: ${gitignorePath}`);
  console.log(ignored.length
    ? 'PASS: node_modules/ is ignored'
    : 'Missing node_modules/ in .gitignore');
  console.log('Never commit dependencies; run npm install to restore node_modules.');
  if (!ignored.length) process.exitCode = 1;
} catch (error) {
  console.error(`Could not read .gitignore: ${error.message}`);
  process.exitCode = 1;
}
