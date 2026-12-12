const fs = require('fs');
const path = require('path');
const DIR = 'C:/Cami chan/dsh工作塔台/reactbits-app/data/tsx';
const all = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.tsx')) all.push(p); } })(DIR);

let found = 0;
for (const p of all) {
  const t = fs.readFileSync(p, 'utf8');
  const lines = t.split('\n');
  lines.forEach((L, i) => {
    if (/^import /.test(L) && /from "(?![a-z@.])/.test(L)) {
      console.log(path.relative(DIR, p), 'L' + (i + 1), '::', L.slice(0, 160));
      found++;
    }
  });
}
console.log('异常 import 行数:', found);
