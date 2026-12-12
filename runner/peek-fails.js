const fs = require('fs');
const files = [
  ['blocks/bento-26.tsx', 112, 86],
  ['blocks/bento-29.tsx', 72, 386],
  ['blocks/hero-4.tsx', 98, 1249],
  ['components/scroll-portal.tsx', 284, 121],
];
const DIR = 'C:/Cami chan/dsh工作塔台/reactbits-app/data/tsx';
for (const [f, line, col] of files) {
  const t = fs.readFileSync(`${DIR}/${f}`, 'utf8').split('\n');
  const L = t[line - 1] || '';
  console.log(`=== ${f}  line ${line} col ${col}`);
  console.log('  ...' + L.slice(Math.max(0, col - 140), col + 80).replace(/\s+/g, ' '));
  console.log('');
}