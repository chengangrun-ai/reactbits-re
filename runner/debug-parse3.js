const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');

const CH = 'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks';
const splitModules = text => {
  const marks = []; const re = /\{?(\d{1,6}):\(([a-z]),([a-z]),([a-z])(?:,[a-z])?\)=>\{/g; let m;
  while ((m = re.exec(text))) marks.push({ id: m[1], start: m.index });
  const out = [];
  for (let i = 0; i < marks.length; i++) { const end = i + 1 < marks.length ? marks[i + 1].start : text.length; out.push({ id: marks[i].id, body: text.slice(marks[i].start, end) }); }
  return out;
};
const t = fs.readFileSync(path.join(CH, '76728.54db572a744377fd.js'), 'utf8');
const mods = splitModules(t);
const m = mods.find(x => x.id === '76728');
console.log('mods:', mods.map(x => x.id).join(', '));
console.log('body[0..40]:', JSON.stringify(m.body.slice(0, 40)));

const wrap = /^\{?(\d+):\(([a-z]),\s*([a-z]),\s*([a-z])(?:,[a-z])?\)=>\{/.exec(m.body);
console.log('wrap:', wrap ? JSON.stringify(wrap[0]) : 'NULL', 'index', wrap && wrap.index);
if (wrap) {
  const start = wrap.index + wrap[0].length - 1;
  console.log('start char:', JSON.stringify(m.body[start]));
  let depth = 0, end = -1;
  for (let i = start; i < m.body.length; i++) {
    if (m.body[i] === '{') depth++;
    else if (m.body[i] === '}') { depth--; if (depth === 0) { end = i; break; } }
  }
  console.log('end:', end, 'tail:', JSON.stringify(m.body.slice(end, end + 20)));
  const inner = m.body.slice(start + 1, end);
  console.log('inner len:', inner.length);
  try { parser.parse(inner, { sourceType: 'script', plugins: ['jsx'] }); console.log('PARSE OK'); }
  catch (e) {
    console.log('PARSE FAIL:', e.message);
    const mm = /\((\d+):(\d+)\)/.exec(e.message);
    if (mm) console.log('ctx:', JSON.stringify(inner.slice(Math.max(0, +mm[2] - 80), +mm[2] + 30)));
  }
}
