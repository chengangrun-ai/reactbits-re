// 把 public/templates/<slug>/** 里的站内绝对路径改成相对路径。
// 目标：在 http://x/templates/<slug>/index.html 下所有资源都能加载。
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-app/public/templates';

const PREFIXES = [
  '/_next/',
  '/_img/',
  '/img/',
  '/mock-logos/',
  '/logos/',
  '/images/',
  '/svg/',
  '/media/',
  '/favicon',
  '/icon',
  '/apple-icon',
  '/site.webmanifest',
  '/assets/',
];

let totalFiles = 0;
let totalHits = 0;

for (const slug of fs.readdirSync(ROOT)) {
  const dir = path.join(ROOT, slug);
  if (!fs.statSync(dir).isDirectory()) continue;
  let n = 0;

  const walk = d => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { walk(p); continue; }
      if (!/\.(html|js|css|json)$/i.test(e.name)) continue;

      const rel = path.relative(dir, p);
      const depth = rel.split(path.sep).length - 1;
      const isIndexAtRoot = rel === 'index.html';
      // index.html 在 slug 根 → 前缀 ''；深层文件 → '../' * depth
      const up = isIndexAtRoot ? '' : '../'.repeat(depth);

      let text = fs.readFileSync(p, 'utf8');
      const before = text;

      for (const pre of PREFIXES) {
        // 只替换出现在引号/括号/等号后面的站内绝对路径
        const escaped = pre.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        // "..." 或 '...' 或 url(...) 或 =/...
        const re = new RegExp(`(["'\\(=]|\\s)${escaped}`, 'g');
        text = text.replace(re, (m, lead) => lead + up + pre.slice(1));
      }

      if (text !== before) {
        fs.writeFileSync(p, text);
        n++;
        totalHits++;
      }
    }
  };
  walk(dir);
  if (n) console.log(`${slug}: ${n} files`);
  totalFiles += n;
}
console.log(`\n共改写 ${totalFiles} 个文件`);
