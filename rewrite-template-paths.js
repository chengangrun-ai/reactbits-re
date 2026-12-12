// 把 public/templates/<slug>/ 里的绝对路径 /_next/... 改成相对路径，
// 这样在 /templates/<slug>/index.html 下也能正确加载。
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-app/public/templates';

let total = 0;
for (const slug of fs.readdirSync(ROOT)) {
  const dir = path.join(ROOT, slug);
  if (!fs.statSync(dir).isDirectory()) continue;
  let n = 0;

  const walk = d => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) { walk(p); continue; }
      if (!/\.(html|js|css|json)$/i.test(e.name)) continue;

      const depth = path.relative(dir, p).split(path.sep).length - 1; // 0 = 直接在 slug 下
      // index.html 在 slug/ 下，其他资源在子目录。相对前缀按文件实际位置算。
      const isIndex = e.name === 'index.html';
      const up = isIndex ? 0 : depth;

      let text = fs.readFileSync(p, 'utf8');
      const orig = text;

      // 只替换站内绝对路径（/开头且不是 //）
      const fix = (m) => {
        const rest = m.slice(1);
        if (rest.startsWith('/')) return m;
        return '../'.repeat(up) + rest;
      };

      // HTML/JS 里的 "..."' 属性
      text = text.replace(/(["'])\/(_\next\/|templates\/|_img\/|img\/|mock-logos\/|logos\/|images\/|svg\/|favicon|icon|apple-icon|site\.webmanifest)/g,
        (m, q, pre) => q + fix('/' + pre));

      // css url(/...)
      text = text.replace(/url\(\s*(['"]?)\//g, (m, q) => `url(${q}` + '../'.repeat(up));

      if (text !== orig) { fs.writeFileSync(p, text); n++; }
    }
  };
  walk(dir);
  if (n) console.log(slug, '->', n, 'files');
  total += n;
}
console.log('total rewritten files:', total);
