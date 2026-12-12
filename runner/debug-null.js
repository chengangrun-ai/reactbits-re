const fs = require('fs');
const path = require('path');
const { splitModules, findMatchingBrace } = require('./brace.js');
const CH = 'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks';
const DATA = 'C:/Cami chan/dsh工作塔台/reactbits-app/data';

for (const slug of ['scroll-mask', 'editor-1', 'integrations-1']) {
  const code = fs.readFileSync(path.join(DATA, 'code/app-ui', slug + '.txt'), 'utf8').slice(0, 300);
  console.log(`=== ${slug}`);
  console.log(code.split('\n').slice(0, 10).join('\n'));
  console.log('');
}

// 直接看看哪些 chunk 的模块切分会出问题
const files = fs.readdirSync(CH).filter(f => f.endsWith('.js'));
let bad = 0;
for (const f of files) {
  const t = fs.readFileSync(path.join(CH, f), 'utf8');
  const mods = splitModules(t);
  for (const m of mods) {
    if (!/^\{?\d+:\([a-z],\s*[a-z],\s*[a-z]/.test(m.body)) {
      if (bad < 6) console.log(`BAD ${f} id=${m.id} head=${JSON.stringify(m.body.slice(0, 50))}`);
      bad++;
    }
  }
}
console.log('异常模块数:', bad);
