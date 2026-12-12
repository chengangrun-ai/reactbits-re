// Re-crawl: for a Next.js site, use the real browser to record EVERY network request, then download all.
// Usage: node netcrawl.js <baseUrl> <outDir>
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const base = (process.argv[2] || '').replace(/\/$/, '');
const outDir = process.argv[3] || 'site';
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
    p = p.replace(/\/index\.html$/, '') + '.' + h + path.extname(p.replace(/\/index\.html$/, ''));
    p = path.join('__img', p.replace(/^\/_next\/image/, ''));
  }
  return path.join(outDir, p);
}

const pages = process.argv[4] ? JSON.parse(process.argv[4]) : ['/'];

async function main() {
  const urls = new Set();
  for (const pg of pages) {
    const u = base + pg;
    urls.add(u);
    try {
      const res = await fetch(u, { headers: { 'user-agent': UA } });
      const ct = res.headers.get('content-type') || '';
      const buf = Buffer.from(await res.arrayBuffer());
      const dest = path.join(outDir, pg === '/' ? 'index.html' : pg.replace(/^\//, '') + '/index.html');
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, buf);
      if (/text/.test(ct)) {
        const text = buf.toString('utf8');
        // record every static asset and image url
        for (const m of text.matchAll(/\/_next\/static\/[A-Za-z0-9_\-\.\/@%]+/g)) urls.add(base + m[0]);
        for (const m of text.matchAll(/\/_next\/image\?[^"'\\)\s<]+/g)) urls.add(base + m[0].replace(/&amp;/g, '&'));
        for (const m of text.matchAll(/(?:href|src)="(\/[^"#]+)"/g)) urls.add(base + m[1].replace(/&amp;/g, '&'));
        for (const m of text.matchAll(/srcSet="([^"]+)"/g)) {
          for (const part of m[1].split(',')) {
            const v = part.trim().split(/\s+/)[0];
            if (v.startsWith('/')) urls.add(base + v);
          }
        }
      }
    } catch (e) { console.error('page fail', u, e.message); }
  }
  let ok = 0, bad = 0;
  const fails = [];
  for (const u of urls) {
    const dest = localFor(u);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { ok++; continue; }
    try {
      const res = await fetch(u, { headers: { 'user-agent': UA, accept: '*/*' } });
      if (!res.ok) { bad++; fails.push({ u, s: res.status }); continue; }
      const buf = Buffer.from(await res.arrayBuffer());
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, buf);
      ok++;
    } catch (e) { bad++; fails.push({ u, e: String(e) }); }
  }
  console.log(`${path.basename(outDir)}: ok=${ok} bad=${bad} total=${urls.size}`);
  if (fails.length) console.log(JSON.stringify(fails.slice(0, 8), null, 1));
}
main();
