const fs = require('fs');
const p = 'C:/Cami chan/dsh工作塔台/reactbits-app/data/tsx/blocks/bento-1.tsx';
const lines = fs.readFileSync(p, 'utf8').split('\n');
for (const n of [20, 21, 22, 23, 24, 25, 26, 27, 43]) {
  console.log(n + ': ' + (lines[n - 1] || '').slice(0, 240));
}