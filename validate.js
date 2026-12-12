// Validate a mirrored Next.js site: every referenced local asset exists on disk.
const fs = require('fs');
const path = require('path');

const root = process.argv[2];
if (!root) { console.error('usage: node validate.js <siteDir>'); process.exit(1); }

const reportPath = path.join(root, '_mirror-report.json');
if (!fs.existsSync(reportPath)) { console.error('no report'); process.exit(1); }
const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

function toLocal(u) {
  const base = report.base;
  if (!u.startsWith(base)) return null;
  let p = u.slice(base.length).split('#')[0];
  const qi = p.indexOf('?');
  if (qi >= 0) p = p.slice(0, qi);
  if (!p.startsWith('/')) p = '/' + p;
  if (p.endsWith('/')) p += 'index.html';
  else if (!path.extname(p)) p += '/index.html';
  return path.join(root, p);
}

const missing = [];
const seen = new Set();
for (const item of report.ok) {
  if (!/text|javascript|json/.test(item.ct)) continue;
  const p = path.join(root, item.path.replace(/^.*?sites[\\/][^\\/]+[\\/]/, ''));
  // item.path is absolute-ish; rebuild from url instead
  const local = toLocal(item.url);
  if (!local || !fs.existsSync(local)) continue;
  const text = fs.readFileSync(local, 'utf8');
  const refs = new Set();
  for (const m of text.matchAll(/\/_next\/static\/[A-Za-z0-9_\-\.\/@%]+/g)) refs.add(m[0]);
  for (const m of text.matchAll(/"(https:\/\/cdn\.reactbits\.dev\/[^"]+)"/g)) refs.add(m[1]);
  for (const m of text.matchAll(/(?:href|src)="(\/[^"#]+)"/g)) refs.add(m[1].replace(/&amp;/g, '&'));
  for (const r of refs) {
    const u = r.startsWith('http') ? r : report.base + r;
    const l = toLocal(u);
    if (!l) { continue; }
    if (!fs.existsSync(l) && !seen.has(u)) { seen.add(u); missing.push({ from: item.url, ref: u }); }
  }
}
console.log(`${path.basename(root)}: ${report.ok.length} files, missing ${missing.length}`);
for (const m of missing.slice(0, 25)) console.log('   MISSING', m.ref, '  <-', m.from.slice(-60));
