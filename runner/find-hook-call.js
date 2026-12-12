const fs = require('fs');
const path = require('path');
const D = 'C:/Cami chan/dsh工作塔台/_export-test/landing-page/components/blocks';

// 找哪个区块里用了 (0, X.I) 这种调用
for (const f of fs.readdirSync(D).filter(x => x.endsWith('.tsx'))) {
  const t = fs.readFileSync(path.join(D, f), 'utf8');
  const hits = [...t.matchAll(/\(0,\s*([A-Za-z_$][\w$]*)\.([A-Za-z_$][\w$]*)\)/g)];
  if (hits.length) {
    console.log('===', f);
    for (const h of hits.slice(0, 6)) console.log('   ', h[0], '| import:', (t.match(new RegExp(`import[^\\n]*${h[1]}[^\\n]*`)) || [''])[0].slice(0, 90));
  }
}

// 看 stub 文件长什么样
const stubFile = fs.readdirSync(path.join(D, '_helpers')).filter(x => x.endsWith('.tsx'))[0];
console.log('\n=== stub 例:', stubFile);
console.log(fs.readFileSync(path.join(D, '_helpers', stubFile), 'utf8').slice(0, 500));
