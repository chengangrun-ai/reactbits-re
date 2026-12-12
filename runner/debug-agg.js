const fs = require('fs');
const path = require('path');
const { splitModules, findMatchingBrace } = require('./brace.js');
const CH = 'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks';

for (const f of ['17043.31a3bfb1a21d2514.js', '71316.4408d58961424a83.js']) {
  const t = fs.readFileSync(path.join(CH, f), 'utf8');
  const mods = splitModules(t);
  console.log(`=== ${f} 模块: ${mods.map(m => m.id).join(', ')}`);
  for (const m of mods) {
    const wrap = /^\{?(\d+):\(([a-z]),\s*([a-z]),\s*([a-z])(?:,[a-z])?\)=>\{/.exec(m.body);
    const hasComp = m.body.includes('components:()=>');
    if (hasComp) {
      console.log(`   id=${m.id} len=${m.body.length} wrap=${!!wrap}`);
      if (wrap) {
        const start = wrap.index + wrap[0].length - 1;
        const end = findMatchingBrace(m.body, start);
        console.log(`   braceStart=${start} braceEnd=${end} (bodyLen=${m.body.length})`);
        if (end < 0) {
          console.log('   尾部:', JSON.stringify(m.body.slice(-120)));
        }
      } else {
        console.log('   head:', JSON.stringify(m.body.slice(0, 90)));
      }
    }
  }
  console.log('');
}
