const fs = require('fs');
const path = require('path');
const { splitModules } = require('./brace.js');
const CH = 'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks';

const targets = ['"editor-1":function', '"integrations-1":function', '"tool-calls-1":function', 'scroll-mask'];
const found = {};
for (const f of fs.readdirSync(CH).filter(x => x.endsWith('.js'))) {
  const t = fs.readFileSync(path.join(CH, f), 'utf8');
  for (const tg of targets) {
    if (t.includes(tg) && !found[tg]) {
      const mods = splitModules(t);
      const hit = mods.find(m => m.body.includes(tg));
      found[tg] = { file: f, modId: hit ? hit.id : null, head: hit ? hit.body.slice(0, 80) : null };
    }
  }
}
for (const [k, v] of Object.entries(found)) {
  console.log(`${k}\n   file=${v.file} modId=${v.modId}\n   head=${JSON.stringify(v.head)}\n`);
}
