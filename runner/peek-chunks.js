const fs = require('fs');
const path = require('path');
const CH = 'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks';
for (const f of ['22123.030df5b2a89ae6a3.js', '36445.7dfe93b5e0157768.js', '63719.b6b2b0608548ee49.js']) {
  const t = fs.readFileSync(path.join(CH, f), 'utf8');
  console.log(`=== ${f}  len=${t.length}`);
  console.log(t.slice(0, 400));
  console.log('');
}