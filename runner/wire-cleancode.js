const fs = require('fs');
const path = require('path');
const APP = 'C:/Cami chan/dsh工作塔台/reactbits-app';

for (const rel of ['app/docs/components/[kind]/[slug]/page.tsx', 'app/docs/[kind]/[slug]/page.tsx']) {
  const p = path.join(APP, rel);
  let t = fs.readFileSync(p, 'utf8');
  t = t.replace("import { LazyCode } from '@/components/lazy-code';", "import { CleanCode } from '@/components/clean-code';");
  t = t.replace(/<LazyCode[\s\S]*?\/>/, (m) => m.replace('<LazyCode', '<CleanCode'));
  fs.writeFileSync(p, t);
  console.log(rel, '->', t.includes('CleanCode') ? 'ok' : 'FAIL');
}
