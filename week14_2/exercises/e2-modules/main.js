const addition = require('./math-exports');
const subtraction = require('./math-module-exports');
const broken = require('./math-broken');
const greet = require('./greet');

console.log(`exports.add(2, 3) = ${addition.add(2, 3)}`);
console.log(`module.exports.subtract(8, 3) = ${subtraction.subtract(8, 3)}`);
console.log(`exports = {...} exposes keys: ${Object.keys(broken).join(', ') || '(none)'}`);
console.log(greet('Elbek'));
