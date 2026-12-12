const fs = require('fs');
const p = 'C:/Cami chan/dsh工作塔台/reactbits-app/data/tsx/blocks/footer-1.tsx';
const t = fs.readFileSync(p, 'utf8');
console.log('长度', t.length);
console.log('含 __cjs_exports:', t.includes('__cjs_exports'));
console.log('含 Footer1:', t.includes('Footer1'));
const i = t.indexOf('Footer1');
console.log('\n=== Footer1 附近 ===');
console.log(t.slice(Math.max(0, i - 200), i + 500));
