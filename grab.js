// Complete offline mirror for a Next.js site: discovers routes, downloads every asset,
// and writes an offline-ready tree.
// Usage: node grab.js <baseUrl> <outDir>
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const base = (process.argv[2] || '').replace(/\/$/, '');
const outDir = process.argv[3] || 'site';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

if (!base) { console.error('usage: node grab.js <baseUrl> <outDir>'); process.exit(1); }

const unescapeHtml = s => s.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&#x2F;/g, '/').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function keyFor(u) {
  const h = crypto.createHash('sha1').update(u).digest('hex').slice(0, 12);
  return h;
}

function destFor(u) {
  let p = u.startsWith(base) ? u.slice(base.length) : u;
  p = p.split('#')[0];
  const qi = p.indexOf('?');
  if (qi >= 0) {
    const qs = p.slice(qi);
    p = p.slice(0, qi);
    if (p.startsWith('/_next/image')) {
      // proxied image: keep the encoded source name, add hash
      let inner = '';
      try { inner = new URLSearchParams(qs).get('url') || ''; } catch {}
      let nm = 'img';
      try { nm = path.basename(decodeURIComponent(inner)).replace(/[^A-Za-z0-9._-]/g, '_') || 'img'; } catch {}
      const ext = path.extname(nm) || '.bin';
      return path.join(outDir, '_img', nm.replace(ext, '') + '-' + keyFor(u) + ext);
    }
    return path.join(outDir, (p.startsWith('/') ? p.slice(1) : p) + '-' + keyFor(u) + (path.extname(p) || '.bin'));
  }
  if (!p.startsWith('/')) p = '/' + p;
  if (p.endsWith('/')) p += 'index.html';
  else if (!path.extname(p)) p += '/index.html';
  return path.join(outDir, p);
}

const routes = new Set(['/']);
const assets = new Map(); // url -> dest

function addAsset(u) {
  if (!u) return;
  u = unescapeHtml(u.trim());
  if (!u || u.startsWith('data:') || u.startsWith('mailto:') || u.startsWith('tel:') || u.startsWith('#')) return;
  if (u.startsWith('//')) u = 'https:' + u;
  if (!u.startsWith('http')) {
    if (!u.startsWith('/')) return;
    u = base + u;
  }
  if (!assets.has(u)) assets.set(u, destFor(u));
}

const ROUTE_WORDS = 'about|pricing|notes|blog|contact|features|docs|work|projects|services|case-studies|case-study|changelog|careers|team|integrations|security|faq|legal|privacy|terms|login|signup|sign-in|sign-up|signin|register|dashboard|app|account|settings|posts|articles|resources|guides|tools|solutions|customers|enterprise|roadmap|status|support|help|demo|preview|product|products|company|careers|jobs|press|partners|community|events|webinars|whitepapers|reports|research|insights|news|updates|releases|download|downloads|thank-you|thanks|success|error|404|500|terms-of-service|privacy-policy|cookie-policy|refund-policy';

function scan(text) {
  // static assets
  for (const m of text.matchAll(/\/_next\/static\/[A-Za-z0-9_\-\.\/@%]+/g)) addAsset(m[0]);
  // proxied images
  for (const m of text.matchAll(/\/_next\/image\?[^"'\\\s<>)]+/g)) addAsset(m[0]);
  // attributes
  for (const m of text.matchAll(/(?:href|src|poster)="([^"]+)"/g)) addAsset(m[1]);
  for (const m of text.matchAll(/srcSet="([^"]+)"/g)) {
    for (const part of m[1].split(',')) { const v = part.trim().split(/\s+/)[0]; if (v.startsWith('/') || v.startsWith('http')) addAsset(v); }
  }
  // escaped json urls
  for (const m of text.matchAll(/\\?"(https:\/\/cdn\.[^"\\]+)\\?"/g)) addAsset(m[1]);
  for (const m of text.matchAll(/\\?"(\/[A-Za-z0-9_\-\.\/]+\.[a-z0-9]{2,5}(?:\?[^"\\]*)?)\\?"/g)) addAsset(m[1]);
  // routes from plain and escaped hrefs
  const rr = new RegExp('(?:href=\\\\?"|href=")(\\/(?:' + ROUTE_WORDS + ')(?:\\/[A-Za-z0-9_\\-]+)*)\\\\?"', 'g');
  for (const m of text.matchAll(rr)) routes.add(m[1]);
  // routes from RSC payload string literals
  const rr2 = new RegExp('\\\\"(\\/(?:' + ROUTE_WORDS + ')(?:\\/[A-Za-z0-9_\\-]+)*)\\\\"', 'g');
  for (const m of text.matchAll(rr2)) routes.add(m[1]);
}

async function fetchTo(u) {
  const dest = destFor(u);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 0) return { cached: true, dest };
  const res = await fetch(u, { headers: { 'user-agent': UA, accept: '*/*' } });
  if (!res.ok) return { status: res.status };
  const buf = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
  return { dest, buf, ct: res.headers.get('content-type') || '' };
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  const pageFiles = [];

  // ---- pass 1: crawl pages (BFS over discovered routes) ----
  const pageQueue = [...routes];
  const done = new Set();
  while (pageQueue.length) {
    const r = pageQueue.shift();
    if (done.has(r)) continue;
    done.add(r);
    const u = base + r;
    let res;
    try { res = await fetch(u, { headers: { 'user-agent': UA } }); } catch { continue; }
    if (!res.ok) continue;
    const ct = res.headers.get('content-type') || '';
    if (!/text\/html/.test(ct)) continue;
    const buf = Buffer.from(await res.arrayBuffer());
    const dest = path.join(outDir, r === '/' ? 'index.html' : r.replace(/^\//, '') + '/index.html');
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, buf);
    pageFiles.push({ route: r, dest });
    scan(buf.toString('utf8'));
    for (const nr of routes) if (!done.has(nr) && !pageQueue.includes(nr)) pageQueue.push(nr);
  }

  // ---- pass 2: download assets ----
  let ok = 0, bad = 0;
  const fails = [];
  for (const [u] of assets) {
    try {
      const r = await fetchTo(u);
      if (r.status) { bad++; fails.push({ u, s: r.status }); } else { ok++; }
    } catch (e) { bad++; fails.push({ u, e: String(e).slice(0, 80) }); }
  }

  // ---- pass 3: scan downloaded JS/CSS for more assets, repeat until stable ----
  for (let round = 0; round < 3; round++) {
    const before = assets.size;
    const files = [];
    const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else files.push(p); } };
    walk(outDir);
    for (const f of files) {
      if (!/\.(js|css|json|html|txt|xml)$/i.test(f)) continue;
      try { scan(fs.readFileSync(f, 'utf8')); } catch {}
    }
    if (assets.size === before) break;
    for (const [u] of assets) {
      if (fs.existsSync(destFor(u))) continue;
      try { const r = await fetchTo(u); if (r.status) bad++; else ok++; } catch { bad++; }
    }
  }

  const manifest = {
    base, generatedAt: new Date().toISOString(),
    pages: pageFiles.map(p => p.route),
    assets: [...assets.entries()].map(([u, d]) => ({ url: u, path: path.relative(outDir, d).split(path.sep).join('/') })),
    failures: fails,
  };
  fs.writeFileSync(path.join(outDir, '_manifest.json'), JSON.stringify(manifest, null, 2));
  console.log(`${path.basename(outDir)}: pages=${pageFiles.length} assets=${assets.size} ok=${ok} bad=${bad}`);
  if (fails.length) console.log('  first fails:', fails.slice(0, 5).map(f => f.s + ' ' + f.u.slice(0, 80)).join('\n  '));
}
main();
