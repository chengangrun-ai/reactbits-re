// 抓取 Vite SPA（reactbits.dev）的全部资源
const fs = require('fs');
const path = require('path');

const BASE = 'https://reactbits.dev';
const OUT = 'C:/Cami chan/dsh工作塔台/reactbits-re/free-mirror';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';

const seen = new Set();
const queue = [];
const pages = new Set();
const ok = [];
const bad = [];

function add(u) {
  if (!u) return;
  if (u.startsWith('//')) u = 'https:' + u;
  if (!u.startsWith('http')) {
    if (u.startsWith('/')) u = BASE + u;
    else return;
  }
  if (seen.has(u)) return;
  seen.add(u);
  queue.push(u);
}

function dest(u) {
  const p = u.replace(BASE, '').split('?')[0].split('#')[0] || '/';
  let f = p.endsWith('/') ? p + 'index.html' : p;
  if (!path.extname(f)) f += '/index.html';
  return path.join(OUT, f);
}

const ROUTES = ['/', '/c/animations', '/c/backgrounds', '/c/components', '/c/micro', '/c/text-animations',
  '/get-started/index', '/get-started/installation', '/tools', '/pro'];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  for (const r of ROUTES) add(BASE + r);

  let n = 0;
  while (queue.length) {
    const u = queue.shift();
    n++;
    try {
      const res = await fetch(u, { headers: { 'user-agent': UA } });
      const ct = res.headers.get('content-type') || '';
      const buf = Buffer.from(await res.arrayBuffer());
      const d = dest(u);
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.writeFileSync(d, buf);
      if (!res.ok) { bad.push({ u, s: res.status }); continue; }
      ok.push({ u, ct, size: buf.length });
      if (/text|javascript|json/.test(ct) && buf.length < 20e6) {
        const t = buf.toString('utf8');
        for (const m of t.matchAll(/\/assets\/[A-Za-z0-9_\-.]+\.(?:js|css|woff2?|png|jpg|jpeg|webp|svg|gif|mp4)/g)) add(m[0]);
        for (const m of t.matchAll(/"(\/assets\/[^"]+)"/g)) add(m[1]);
        for (const m of t.matchAll(/(?:href|src)="(\/[^"]+)"/g)) add(m[1]);
        for (const m of t.matchAll(/url\((\/[^)]+)\)/g)) add(m[1]);
        // 记录站内路由
        for (const m of t.matchAll(/path:"(\/[a-z0-9\-/:]*)"/g)) pages.add(m[1]);
        for (const m of t.matchAll(/"(\/c\/[a-z0-9\-/]+)"/g)) add(m[1]);
        for (const m of t.matchAll(/"(\/get-started\/[a-z0-9\-/]+)"/g)) add(m[1]);
      }
      if (n % 20 === 0) console.log(`[${n}] q=${queue.length} ${u.slice(0, 90)}`);
    } catch (e) { bad.push({ u, e: String(e).slice(0, 60) }); }
  }
  fs.writeFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/free-mirror-report.json',
    JSON.stringify({ ok, bad, routes: [...pages] }, null, 1));
  console.log(`DONE ok=${ok.length} bad=${bad.length}`);
  console.log('routes discovered:', [...pages].slice(0, 20).join(' '));
})();
