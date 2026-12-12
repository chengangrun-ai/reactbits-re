const fs = require('fs');
const path = require('path');
const D = 'C:/Cami chan/dsh工作塔台/_export-test/landing-page/components/blocks/_helpers';

const have = new Set(fs.readdirSync(D).filter(f => f.endsWith('.tsx')).map(f => f.replace('.tsx', '')));
const need = new Set();
for (const f of fs.readdirSync(D).filter(x => x.endsWith('.tsx'))) {
  const t = fs.readFileSync(path.join(D, f), 'utf8');
  for (const m of t.matchAll(/from "\.\/(\d+)"/g)) need.add(m[1]);
}
const missing = [...need].filter(x => !have.has(x));
console.log('已有', have.size, '需要', need.size, '缺失', missing.length);
console.log('缺失:', missing.slice(0, 20).join(', '));

// 看 hero-1 的 motion 导入
const h = fs.readFileSync('C:/Cami chan/dsh工作塔台/_export-test/landing-page/components/blocks/hero-1.tsx', 'utf8');
console.log('\n=== hero-1 前 8 行');
h.split('\n').slice(0, 8).forEach((L, i) => console.log((i + 1) + ': ' + L.slice(0, 140)));
