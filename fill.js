// Fill gaps in a mirror: retry every missing proxied image / asset referenced by mirrored HTML.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = process.argv[2];
const report = JSON.parse(fs.readFileSync(path.join(root, '_mirror-report.json'), 'utf8'));
const base = report.base;
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

function localFor(u) {
  let p = u.startsWith(base) ? u.slice(base.length) : u;
  p = p.split('#')[0];
  const qi = p.indexOf('?');
  const qs = qi >= 0 ? p.slice(qi) : '';
  if (qi >= 0) p = p.slice(0, qi);
  if (!p.startsWith('/')) p = '/' + p;
  if (p.endsWith('/')) p += 'index.html';
  else if (!path.extname(p)) p += '/index.html';
  if (qs && p.includes('/_next/image')) {
    const h = crypto.createHash('sha1').update(qs).digest('hex').slice(0, 10);
    p = p + '.' + h + path.extname(p);
  }
  return path.join(root, p);
}

const refs = new Set();
for (const item of report.ok) {
  if (!/text|javascript|json/.test(item.ct)) continue;
  const l = localFor(item.url);
  if (!fs.existsSync(l)) continue;
  const text = fs.readFileSync(l, 'utf8');
  for (const m of text.matchAll(/\/_next\/image\?[^"'\\)\s<]+/g)) refs.add(m[0].replace(/&amp;/g, '&'));
  for (const m of text.matchAll(/(?:href|src|srcSet)="(\/[^"#]+)"/g)) refs.add(m[1].replace(/&amp;/g, '&'));
  for (const m of text.matchAll(/"(https:\/\/cdn\.reactbits\.dev\/[^"]+)"/g)) refs.add(m[1]);
  for (const m of text.matchAll(/url=([^&"\\]+)/g)) {
    try { const d = decodeURIComponent(m[1]); if (d.startsWith('/')) refs.add(d); } catch {}
  }
}

(async () => {
  let got = 0, fail = 0;
  for (const r of refs) {
    let u = r.startsWith('http') ? r : base + r;
    const dest = localFor(u);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) continue;
    try {
      const res = await fetch(u, { headers: { 'user-agent': UA, accept: 'image/*,*/*' } });
      if (!res.ok) { fail++; continue; }
      const buf = Buffer.from(await res.arrayBuffer());
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, buf);
      got++;
    } catch { fail++; }
  }
  // also fetch local public assets referenced by proxied url param (e.g. /img/x.webp)
  for (const r of refs) {
    if (!r.startsWith('/') || r.startsWith('/_next/image')) continue;
    const u = base + r;
    const dest = localFor(u);
    if (fs.existsSync(dest)) continue;
    try {
      const res = await fetch(u, { headers: { 'user-agent': UA } });
      if (!res.ok) { fail++; continue; }
      const buf = Buffer.from(await res.arrayBuffer());
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, buf);
      got++;
    } catch { fail++; }
  }
  console.log(`${path.basename(root)}: filled ${got}, failed ${fail}`);
})();
