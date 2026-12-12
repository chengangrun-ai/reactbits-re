// Repair malformed _img references produced by the earlier naive rewrite:
//   /_img/<name>.png2F<encoded-path>&amp;w=1920   ->  /_img/<name>.<ext>
const fs = require('fs');
const path = require('path');

const root = process.argv[2];
const imgDir = path.join(root, '_img');
if (!fs.existsSync(imgDir)) { console.log(path.basename(root) + ': no _img'); process.exit(0); }

// index real files by their leading name fragment (before the -hash)
const files = fs.readdirSync(imgDir);
const byPrefix = new Map();
for (const f of files) {
  const base = f.replace(/-[0-9a-f]{12}\.[a-z0-9]+$/i, '');
  byPrefix.set(base.toLowerCase(), f);
}

const all = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== '_img') walk(p); }
    else all.push(p);
  }
})(root);

// match /_img/<something> up to a quote/space/&
const re = /\/_img\/([^"'\s<>)]+)/g;
let fixed = 0;
for (const f of all) {
  if (!/\.(html|js|css|json|txt|xml)$/i.test(f)) continue;
  const orig = fs.readFileSync(f, 'utf8');
  const text = orig.replace(re, (m, tail) => {
    // already a valid local file?
    const direct = path.join(imgDir, tail);
    if (fs.existsSync(direct)) return m;
    // try progressively shorter prefixes
    let t = tail.split('&')[0];
    for (let i = t.length; i > 4; i--) {
      const cand = t.slice(0, i);
      const direct2 = path.join(imgDir, cand);
      if (fs.existsSync(direct2)) return '/_img/' + cand;
      const base = cand.replace(/-[0-9a-f]{12}\.[a-z0-9]+$/i, '').toLowerCase();
      if (byPrefix.has(base)) return '/_img/' + byPrefix.get(base);
    }
    // fall back: strip everything after the extension
    const mm = t.match(/^([A-Za-z0-9._\-]+?\.(png|jpe?g|webp|avif|gif|svg))/i);
    if (mm) {
      const base = mm[1].replace(/-[0-9a-f]{12}\./i, '.').toLowerCase();
      for (const [k, v] of byPrefix) if (k.startsWith(base.split('.')[0].toLowerCase())) return '/_img/' + v;
    }
    return m;
  });
  if (text !== orig) { fs.writeFileSync(f, text); fixed++; }
}
console.log(`${path.basename(root)}: repaired ${fixed} files`);
