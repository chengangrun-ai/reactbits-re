// 验证反编译产出的 TSX 是否是合法语法
const parser = require('@babel/parser');
const fs = require('fs');
const path = require('path');

const DIR = 'C:/Cami chan/dsh工作塔台/reactbits-app/data/tsx';
let ok = 0, bad = 0;
const failures = [];

function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!e.name.endsWith('.tsx')) continue;
    const code = fs.readFileSync(p, 'utf8');
    try {
      parser.parse(code, { sourceType: 'module', plugins: ['jsx', 'typescript'] });
      ok++;
    } catch (err) {
      bad++;
      failures.push({ file: path.relative(DIR, p), err: err.message.slice(0, 90) });
    }
  }
}
walk(DIR);

console.log(`语法检查: 通过 ${ok}, 失败 ${bad}  (共 ${ok + bad})`);
if (failures.length) {
  console.log('\n失败清单:');
  failures.slice(0, 30).forEach(f => console.log('  ', f.file, '::', f.err));
}
fs.writeFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/tsx-syntax-report.json', JSON.stringify({ ok, bad, failures }, null, 1));

// 统计导入的包
const pkgCount = new Map();
function walk2(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { walk2(p); continue; }
    if (!e.name.endsWith('.tsx')) continue;
    const t = fs.readFileSync(p, 'utf8');
    for (const m of t.matchAll(/from "([^".][^"]*)"/g)) pkgCount.set(m[1], (pkgCount.get(m[1]) || 0) + 1);
  }
}
walk2(DIR);
console.log('\n用到的包:');
[...pkgCount.entries()].sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log(`  ${k.padEnd(24)} ${v}`));