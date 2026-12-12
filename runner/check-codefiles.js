const fs = require('fs');
const path = require('path');
const ROOT = 'C:/Cami chan/dsh工作塔台';
const DATA = path.join(ROOT, 'reactbits-app/data');

for (const [kind, slug] of [['components', 'staggered-text'], ['app-ui', 'agent-activity-1'], ['blocks', 'hero-1']]) {
  const p = path.join(DATA, 'code', kind, slug + '.txt');
  if (!fs.existsSync(p)) { console.log(kind, slug, 'FILE MISSING'); continue; }
  const head = fs.readFileSync(p, 'utf8').slice(0, 500);
  console.log(`=== ${kind}/${slug} ===`);
  console.log(head.split('\n').slice(0, 12).join('\n'));
  console.log('');
}
