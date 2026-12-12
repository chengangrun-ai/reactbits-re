const fs = require('fs');
const files = [
  ['blocks/bento-32.tsx', 80, 2389],
  ['blocks/hero-4.tsx', 98, 1245],
  ['blocks/hero-5.tsx', 175, 1348],
];
const DIR = 'C:/Cami chan/dsh工作塔台/reactbits-app/data/tsx';
for (const [f, line, col] of files) {
  const t = fs.readFileSync(`${DIR}/${f}`, 'utf8').split('\n');
  const L = t[line - 1] || '';
  console.log(`=== ${f}  L${line}:${col}`);
  console.log('  ' + L.slice(Math.max(0, col - 200), col + 60));
  console.log('');
}
// 找那个畸形的 import
const all = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = d + '/' + e.name; if (e.isDirectory()) walk(p); else if (e.name.endsWith('.tsx')) all.push(p); } })(DIR);
console.log('=== 含畸形 import 的文件');
for (const p of all) {
  const t = fs.readFileSync(p, 'utf8');
  for (const m of t.matchAll(/import [^\n]*from "([^"]*)"/g)) {
    if (m[1].includes('kind') || m[1].includes(',')) console.log('  ', p.replace(DIR, ''), '::', m[0].slice(0, 120));
  }
}