const fs = require('fs');
const path = require('path');
const TSX = 'C:/Cami chan/dsh工作塔台/reactbits-app/data/tsx';

const slugs = ['hero-1', 'features-1', 'pricing-1', 'footer-1', 'bento-1', 'stats-1', 'faq-1'];
let total = 0;
const helpers = new Set();
for (const s of slugs) {
  const p = path.join(TSX, 'blocks', s + '.tsx');
  const t = fs.readFileSync(p, 'utf8');
  total += t.length;
  for (const m of t.matchAll(/__mod_(\d+)/g)) helpers.add(m[1]);
  console.log(s, t.length, 'bytes, helpers:', [...new Set([...t.matchAll(/__mod_(\d+)/g)].map(m => m[1]))].join(','));
}
console.log('\n总计', total, 'bytes | 辅助模块', helpers.size);

let hSize = 0;
for (const id of helpers) {
  const p = path.join(TSX, '_helpers', id + '.tsx');
  if (fs.existsSync(p)) { const n = fs.statSync(p).size; hSize += n; console.log('  helper', id, n, 'bytes'); }
  else console.log('  helper', id, 'MISSING');
}
console.log('辅助模块总计', hSize, 'bytes');
