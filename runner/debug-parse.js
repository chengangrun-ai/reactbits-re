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
const t = fs.readFileSync(path.join(CH, '76728.54db572a744377fd.js'), 'utf8');
const mods = splitModules(t);
const m = mods.find(x => x.id === '76728');
console.log('模块 76728 长度', m.body.length);
console.log('字符 90-260:');
console.log(JSON.stringify(m.body.slice(90, 260)));
console.log('\n前后文:');
console.log(m.body.slice(0, 300));
