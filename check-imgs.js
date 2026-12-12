// Final offline pass: replace any remaining /_next/image?url=... with the ORIGINAL source asset
// (downloaded next to the site), so no Next.js image optimizer is needed.
const fs = require('fs');
const path = require('path');

const root = process.argv[2];
const all = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== '_img') walk(p); }
    else all.push(p);
  }
})(root);

const re = /\/_next\/image\?url=([^"'\\\s<>)]+?)(?:&amp;|&)[^"'\\\s<>)]*/g;
const needed = new Set();
for (const f of all) {
  if (!/\.(html|js)$/i.test(f)) continue;
  const t = fs.readFileSync(f, 'utf8');
  let m;
  while ((m = re.exec(t))) {
    try { needed.add(decodeURIComponent(m[1])); } catch { needed.add(m[1]); }
  }
}
console.log(path.basename(root), 'distinct source images needed:', needed.size);

let have = 0, lack = 0;
for (const s of needed) {
  if (!s.startsWith('/')) { lack++; continue; }
  const p = path.join(root, s.replace(/^\//, ''));
  if (fs.existsSync(p)) have++; else lack++;
}
console.log('  present:', have, 'missing:', lack);
if (lack) console.log('  missing sample:', [...needed].filter(s => s.startsWith('/') && !fs.existsSync(path.join(root, s.slice(1)))).slice(0, 10));
