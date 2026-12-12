const fs = require('fs');
const t = fs.readFileSync('chunks/18543-d8ef138869de44dd.js', 'utf8');

// Find the templates array: IT:()=>n  -> n = [...]
// Instead: locate occurrences of "agentframe-template" and print surrounding 1500 chars
let i = t.indexOf('agentframe-template');
console.log('--- context around agentframe-template ---');
console.log(t.slice(Math.max(0, i - 1500), i + 1500));
