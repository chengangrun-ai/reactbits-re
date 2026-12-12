const fs = require('fs');
const path = require('path');
const CH = 'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks';
const DATA = 'C:/Cami chan/dsh工作塔台/reactbits-app/data';

// glyph-ember / glyph-orb 的源码文件
for (const slug of ['glyph-ember', 'glyph-orb']) {
  const p = path.join(DATA, 'code/components', slug + '.txt');
  const t = fs.readFileSync(p, 'utf8');
  const i = t.indexOf('module ');
  console.log(`=== ${slug} code head`);
  console.log(t.slice(0, 400));
  console.log('');
}
// tool-calls-1
const p2 = path.join(DATA, 'code/app-ui/tool-calls-1.txt');
console.log('=== tool-calls-1 head');
console.log(fs.readFileSync(p2, 'utf8').slice(0, 400));
