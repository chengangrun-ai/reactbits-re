// Full site mirror for a Next.js app: pages, chunks, css, fonts, images, and proxied remote images.
// Usage: node mirror.js <baseUrl> <outDir>
const fs = require('fs');
const path = require('path');

const base = (process.argv[2] || '').replace(/\/$/, '');
const outDir = process.argv[3] || 'site';
if (!base) { console.error('usage: node mirror.js <baseUrl> <outDir>'); process.exit(1); }

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const seen = new Set();
const queue = [];
const ok = [];
const bad = [];

function decodeEntities(s) {
  return s.replace(/&amp;/g, '&').replace(/&#x2F;/g, '/').replace(/&#38;/g, '&').replace(/&quot;/g, '"');
}
function abs(u) {
  u = decodeEntities(u.trim());
  if (u.startsWith('data:') || u.startsWith('mailto:') || u.startsWith('tel:') || u.startsWith('#')) return null;
  if (u.startsWith('http')) return u;
  if (u.startsWith('//')) return 'https:' + u;
  if (u.startsWith('/')) return base + u;
  return null;
}
function localPath(u) {
  let p = u.startsWith(base) ? u.slice(base.length) : u;
  p = p.split('#')[0];
  const qi = p.indexOf('?');
  let qs = qi >= 0 ? p.slice(qi) : '';
  if (qi >= 0) p = p.slice(0, qi);
  if (!p.startsWith('/')) p = '/' + p;
  if (p.endsWith('/')) p += 'index.html';
  else if (!path.extname(p)) p += '/index.html';
  // keep query in filename for proxied images so distinct variants don't collide
  if (qs && p.includes('/_next/image')) {
    const h = require('crypto').createHash('sha1').update(qs).digest('hex').slice(0, 10);
    p = p.replace(/\.(jpe?g|png|webp|avif|gif|svg)$/i, '.$1') + '.' + h + path.extname(p);
  }
  return path.join(outDir, p);
}
function enqueue(u, force) {
  const a = abs(u);
  if (!a) return;
  if (!force && !a.startsWith(base)) return;
  if (seen.has(a)) return;
  seen.add(a);
  queue.push(a);
}

const ROUTE_RE = /"\/(about|pricing|notes|blog|contact|features|docs|work|projects|services|case-studies|changelog|careers|team|integrations|security|faq|legal|privacy|terms|login|signup|sign-in|sign-up|dashboard|app|account|settings|blog|posts|articles|resources|guides|tools|builder|components|blocks|templates|solutions|customers|enterprise|changelog|roadmap|status|support|help|demo|preview)(?:[A-Za-z0-9_\-\/]*)(?=")/g;

function extract(text) {
  const refs = new Set();
  // next static assets
  for (const m of text.matchAll(/\/_next\/static\/[A-Za-z0-9_\-\.\/@%]+/g)) refs.add(m[0]);
  // proxied images
  for (const m of text.matchAll(/\/_next\/image\?[^"'\\)\s]+/g)) refs.add(decodeEntities(m[0]));
  // quoted root-relative asset paths with extension
  for (const m of text.matchAll(/"(\/(?!\/)[A-Za-z0-9_\-\.\/@%]+\.[a-z0-9]{2,5}(?:\?[^"]*)?)"/g)) refs.add(decodeEntities(m[1]));
  // href/src attributes
  for (const m of text.matchAll(/(?:href|src|poster)="([^"]+)"/g)) {
    const v = decodeEntities(m[1]);
    if (v.startsWith('/') || v.startsWith('http')) refs.add(v);
  }
  // srcset
  for (const m of text.matchAll(/srcSet="([^"]+)"/g)) {
    for (const part of decodeEntities(m[1]).split(',')) {
      const u = part.trim().split(/\s+/)[0];
      if (u.startsWith('/') || u.startsWith('http')) refs.add(u);
    }
  }
  // escaped urls inside JS strings
  for (const m of text.matchAll(/\\?"(https:\/\/[^"\\]+\.(?:png|jpe?g|webp|avif|svg|gif|mp4|webm|woff2?|json))\\?"/g)) refs.add(m[1]);
  // routes
  for (const m of text.matchAll(ROUTE_RE)) refs.add(m[1]);
  return [...refs];
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  enqueue('/');
  // seed known routes from sitemap if present
  try {
    const r = await fetch(base + '/sitemap.xml', { headers: { 'user-agent': UA } });
    if (r.ok) {
      const xml = await r.text();
      for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        const u = m[1].replace(/https?:\/\/example\.com/, base);
        if (u.startsWith(base)) enqueue(u.replace(base, '') || '/');
      }
    }
  } catch {}

  let n = 0;
  while (queue.length) {
    const u = queue.shift();
    n++;
    try {
      const res = await fetch(u, { headers: { 'user-agent': UA, accept: '*/*' } });
      const ct = res.headers.get('content-type') || '';
      const buf = Buffer.from(await res.arrayBuffer());
      const p = localPath(u);
      fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, buf);
      ok.push({ url: u, path: p, status: res.status, ct, size: buf.length });
      if (res.status >= 400) { bad.push({ url: u, status: res.status }); continue; }
      if (/text|javascript|json|xml/.test(ct) && buf.length < 8e6) {
        const text = buf.toString('utf8');
        for (const r of extract(text)) enqueue(r);
      }
    } catch (e) {
      bad.push({ url: u, error: String(e) });
    }
    if (n % 20 === 0) console.log(`[${n}] q=${queue.length} ${u.slice(0, 110)}`);
  }
  fs.writeFileSync(path.join(outDir, '_mirror-report.json'), JSON.stringify({ base, count: ok.length, ok, bad }, null, 2));
  console.log(`DONE ${ok.length} files, ${bad.length} failed`);
  if (bad.length) console.log(JSON.stringify(bad.slice(0, 15), null, 2));
}
main();
