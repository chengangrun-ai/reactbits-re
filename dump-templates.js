const fs = require('fs');
const t = fs.readFileSync('chunks/18543-d8ef138869de44dd.js', 'utf8');

// The templates array starts at  n=[{name:"Agentframe",slug:"agentframe-template"...
const start = t.indexOf('n=[{name:"Agentframe"');
if (start < 0) { console.log('not found'); process.exit(1); }
// find matching bracket
let i = t.indexOf('[', start);
let depth = 0, end = -1;
for (let j = i; j < t.length; j++) {
  const c = t[j];
  if (c === '[' || c === '{') depth++;
  else if (c === ']' || c === '}') { depth--; if (depth === 0) { end = j; break; } }
}
const arrText = t.slice(i, end + 1);
// eslint-disable-next-line no-eval
const arr = eval(arrText);
console.log('templates:', arr.length);
fs.writeFileSync('templates.json', JSON.stringify(arr, null, 2));
for (const x of arr) {
  console.log([x.slug, x.name, x.tier, x.isFree ? 'FREE' : '', x.downloadReady === false ? 'notready' : '', x.livePreviewUrl || '', x.downloadUrl || '', x.buyUrl ? 'buy' : ''].join(' | '));
}
