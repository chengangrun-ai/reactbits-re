// Crawl a Next.js site (Turbopack or webpack) fully: pages + all chunks + all assets.
// Usage: node crawl.js <baseUrl> <outDir>
const fs = require('fs');
const path = require('path');

const base = (process.argv[2] || '').replace(/\/$/, '');
const outDir = process.argv[3] || 'site';
if (!base) { console.error('usage: node crawl.js <baseUrl> <outDir>'); process.exit(1); }

const seen = new Set();
const queue = [];
const downloaded = [];
const failed = [];

function abs(u) {
  if (u.startsWith('http')) return u;
  if (u.startsWith('//')) return 'https:' + u;
  if (u.startsWith('/')) return base + u;
  return base + '/' + u;
}
function localPath(u) {
  let p = u.replace(base, '');
  p = p.split('?')[0].split('#')[0];
  if (!p.startsWith('/')) p = '/' + p;
  if (p.endsWith('/')) p += 'index.html';
  if (!path.extname(p)) p += '/index.html';
  return path.join(outDir, p);
}
function enqueue(u) {
  u = abs(u);
  if (!u.startsWith(base)) return;
  if (seen.has(u)) return;
  seen.add(u);
  queue.push(u);
}

async function get(u, isPage) {
  const res = await fetch(u, { headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36' } });
  return res;
}

function extractRefs(text, contentType) {
  const refs = new Set();
  if (/javascript|html|text\/x-component/.test(contentType) || text.length < 5e6) {
    for (const m of text.matchAll(/\/_next\/static\/[A-Za-z0-9_\-\.\/@]+/g)) refs.add(m[0]);
    for (const m of text.matchAll(/"(\/(?!\/)[A-Za-z0-9_\-\.\/@%]+\.[a-z0-9]{2,5}(?:\?[^"']*)?)"/g)) refs.add(m[1]);
    for (const m of text.matchAll(/"(https:\/\/cdn\.reactbits\.dev\/[^"]+)"/g)) refs.add(m[1]);
    for (const m of text.matchAll(/href="(\/[^"#]*)"|src="(\/[^"]*)"/g)) { if (m[1]) refs.add(m[1]); if (m[2]) refs.add(m[2]); }
    for (const m of text.matchAll(/"(https:\/\/[a-z0-9\-]+\.vercel\.app[^"]*)"/g)) refs.add(m[1]);
  }
  return [...refs];
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  enqueue('/');
  // known routes will be discovered from HTML
  let n = 0;
  while (queue.length) {
    const u = queue.shift();
    n++;
    try {
      const res = await get(u);
      const ct = res.headers.get('content-type') || '';
      const buf = Buffer.from(await res.arrayBuffer());
      const p = localPath(u);
      fs.mkdirSync(path.dirname(p), { recursive: true });
      fs.writeFileSync(p, buf);
      downloaded.push({ url: u, path: p, status: res.status, ct, size: buf.length });
      if (res.status >= 400) failed.push({ url: u, status: res.status });
      if (/text|javascript|json/.test(ct)) {
        const text = buf.toString('utf8');
        for (const r of extractRefs(text, ct)) enqueue(r);
        // discover app routes from RSC / link hrefs
        for (const m of text.matchAll(/"(\/(?:about|pricing|notes|blog|contact|features|docs|work|projects|services|case-studies|changelog|careers|team|integrations|security|faq|legal|privacy|terms)[A-Za-z0-9_\-\/]*)"/g)) enqueue(m[1]);
      }
      if (n % 25 === 0) console.log(`[${n}] ${u} (${buf.length}B) queue=${queue.length}`);
    } catch (e) {
      failed.push({ url: u, error: String(e) });
    }
  }
  fs.writeFileSync(path.join(outDir, '_crawl-report.json'), JSON.stringify({ base, downloaded, failed }, null, 2));
  console.log(`DONE. ${downloaded.length} files, ${failed.length} failures`);
  console.log(JSON.stringify(failed.slice(0, 20), null, 2));
}
main();
