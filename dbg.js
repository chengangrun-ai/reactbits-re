const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = 'sites/saas';
const report = JSON.parse(fs.readFileSync(path.join(root, '_mirror-report.json'), 'utf8'));
const base = report.base;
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
const u = base + '/_next/image?url=%2Fdashboardmock.png&w=3840&q=75';
console.log('dest:', localFor(u));
console.log('exists:', fs.existsSync(localFor(u)));
const idx = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const hits = [...idx.matchAll(/_next\/image\?[^"'\\)\s<]+/g)].map(m => m[0]).slice(0, 3);
console.log('refs in html:', hits);
