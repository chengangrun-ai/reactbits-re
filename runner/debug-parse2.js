const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const CH = 'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks';
const t = fs.readFileSync(path.join(CH, '76728.54db572a744377fd.js'), 'utf8');
const wrap = /^\{?(\d+):\(([a-z]),\s*([a-z]),\s*([a-z])(?:,[a-z])?\)=>\{/.exec(t.slice(t.indexOf('76728:(') - 1));
console.log('wrap:', wrap && wrap[0]);
const idx = t.indexOf('76728:(') - 1;
console.log('chunk at idx:', JSON.stringify(t.slice(idx, idx + 40)));
const sub = t.slice(idx);
const w2 = /^\{?(\d+):\(([a-z]),\s*([a-z]),\s*([a-z])(?:,[a-z])?\)=>\{/.exec(sub);
console.log('w2:', w2 && w2[0], 'index', w2 && w2.index);
const start = w2.index + w2[0].length - 1;
let depth = 0, end = -1;
for (let i = start; i < sub.length; i++) {
  if (sub[i] === '{') depth++;
  else if (sub[i] === '}') { depth--; if (depth === 0) { end = i; break; } }
}
const body = sub.slice(start + 1, end);
console.log('body len:', body.length);
console.log('body[120..170]:', JSON.stringify(body.slice(120, 170)));
try {
  parser.parse(body, { sourceType: 'script', plugins: ['jsx'] });
  console.log('PARSE OK');
} catch (e) {
  console.log('PARSE FAIL:', e.message);
  const m = /\((\d+):(\d+)\)/.exec(e.message);
  if (m) {
    const col = +m[2];
    console.log('上下文:', JSON.stringify(body.slice(Math.max(0, col - 60), col + 30)));
  }
}
