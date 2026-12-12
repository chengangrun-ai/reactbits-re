// 找出站点里所有含付费墙判断逻辑的 chunk，并定位关键函数。
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const dir = path.join(ROOT, 'mirror-pro/_next/static/chunks');

const needles = [
  'canAccessComponent',
  'hasAccess',
  'user_licenses',
  'License not found',
  '"active"===',
  'status',
];
for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.js'))) {
  const p = path.join(dir, f);
  const t = fs.readFileSync(p, 'utf8');
  if (t.includes('canAccessComponent')) {
    console.log('=== FILE', f, 'size', t.length);
    for (const n of ['canAccessComponent:()=>!1', 'hasAccess:!1', 'canAccessComponent(e){', 'canAccessComponent:']) {
      let i = -1;
      while ((i = t.indexOf(n, i + 1)) >= 0) {
        console.log(`  [${n}] @${i}`);
        console.log('   ', JSON.stringify(t.slice(Math.max(0, i - 160), i + 220)));
      }
    }
  }
}
