const fs = require('fs');
const path = require('path');
const DATA = 'C:/Cami chan/dsh工作塔台/reactbits-app/data';
const idx = JSON.parse(fs.readFileSync(path.join(DATA, 'index.json'), 'utf8'));

const targets = ['scroll-mask', 'editor-1', 'integrations-1', 'tool-calls-1'];
for (const s of targets) {
  for (const [kind, arr] of [
    ['free', idx.free.components],
    ['components', idx.pro.components],
    ['blocks', idx.pro.blocks],
    ['app-ui', idx.pro.appUi],
  ]) {
    const it = arr.find(x => x.slug === s);
    if (it) {
      const p = path.join(DATA, it.codeFile);
      console.log(`${s} -> ${kind}  codeFile=${it.codeFile}  exists=${fs.existsSync(p)}`);
      if (fs.existsSync(p)) {
        console.log('   head:', fs.readFileSync(p, 'utf8').slice(0, 200).replace(/\n/g, ' '));
      }
    }
  }
}
