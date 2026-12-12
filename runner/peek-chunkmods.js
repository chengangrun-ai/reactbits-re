const fs = require('fs');
const path = require('path');
const CH = 'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks';
function splitModules(text) {
  const marks = []; const re = /\{?(\d{1,6}):\(([a-z]),([a-z]),([a-z])(?:,[a-z])?\)=>\{/g; let m;
  while ((m = re.exec(text))) marks.push({ id: m[1], start: m.index });
  const out = [];
  for (let i = 0; i < marks.length; i++) { const end = i + 1 < marks.length ? marks[i + 1].start : text.length; out.push({ id: marks[i].id, body: text.slice(marks[i].start, end) }); }
  return out;
}
for (const f of ['76728.54db572a744377fd.js', '42008.77ed8cf9f9ee2af1.js']) {
  const t = fs.readFileSync(path.join(CH, f), 'utf8');
  const mods = splitModules(t);
  console.log(`=== ${f}  模块数=${mods.length}`);
  for (const m of mods) {
    const hasDefault = /\.d\([a-z],\{[^}]*default:/.test(m.body);
    const jsx = (m.body.match(/\.jsxs?\(/g) || []).length;
    console.log(`   id=${m.id} len=${m.body.length} default=${hasDefault} jsx=${jsx}  head=${m.body.slice(0, 60).replace(/\s+/g, ' ')}`);
  }
  console.log('');
}