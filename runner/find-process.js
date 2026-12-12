const fs = require('fs');
const path = require('path');
const BASE = 'C:/Cami chan/dsh工作塔台/_export-test/landing-page/components/blocks';
const dirs = [BASE, path.join(BASE, '_helpers')];

for (const dir of dirs) {
  for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.tsx'))) {
    const t = fs.readFileSync(path.join(dir, f), 'utf8');
    // 找 process.env 的用法
    for (const m of t.matchAll(/[A-Za-z_$][\w$]*\.process\.env|process\.env/g)) {
      console.log(path.relative(BASE, f), '::', t.slice(Math.max(0, m.index - 80), m.index + 60).replace(/\n/g, ' '));
    }
  }
}
