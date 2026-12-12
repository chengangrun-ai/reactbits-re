const fs = require('fs');
const p = 'C:/Cami chan/dsh工作塔台/_export-test/landing-page/components/blocks/bento-1.tsx';
const src = fs.readFileSync(p, 'utf8');
const lines = src.split('\n');
console.log('总行数', lines.length);
for (const n of [25, 30, 43]) {
  console.log(`\n--- L${n} ---`);
  console.log((lines[n - 1] || '').slice(0, 400));
}
// 找 <n> 或 独立的 n
const hits = [];
lines.forEach((L, i) => {
  if (/<n[\s>/]/.test(L) || /\bn\b(?!\w)/.test(L) && /jsxs?\(|\bn\.|rn\b/.test(L)) hits.push([i + 1, L.slice(0, 180)]);
});
console.log('\n=== 可疑行');
hits.slice(0, 8).forEach(([i, L]) => console.log(i + ': ' + L));