const fs = require('fs');
const path = require('path');
const DIR = 'C:/Cami chan/dsh工作塔台/reactbits-app/data/tsx';

const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.tsx')) files.push(p);
  }
})(DIR);

let withPlaceholder = 0;
const modCount = new Map();
const samples = [];
for (const f of files) {
  const t = fs.readFileSync(f, 'utf8');
  const ms = [...t.matchAll(/__mod_(\d+)/g)].map(m => m[1]);
  // 也找悬空的单字母模块引用 形如 (0, n.I)() 这种
  const dangling = [...t.matchAll(/\(0,\s*([a-z])\.([A-Za-z]+)\)/g)].map(m => m[1] + '.' + m[2]);
  if (ms.length || dangling.length) {
    withPlaceholder++;
    for (const m of ms) modCount.set(m, (modCount.get(m) || 0) + 1);
    if (samples.length < 6) samples.push({ f: path.relative(DIR, f), ms: ms.slice(0, 5), dangling: dangling.slice(0, 3) });
  }
}
console.log(`总共 ${files.length} 个文件，有占位/悬空引用的 ${withPlaceholder} 个`);
console.log('\n最常见的本地模块:');
[...modCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15).forEach(([k, v]) => console.log(`   ${k}: ${v}`));
console.log('\n样例:');
samples.forEach(s => console.log('  ', s.f, 'mods=', s.ms, 'dangling=', s.dangling));