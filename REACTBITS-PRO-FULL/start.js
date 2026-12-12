// One-command local server for every mirrored template site.
// Usage: node start.js [port]   ->  http://127.0.0.1:9000/
const http = require('http');
const fs = require('fs');
const path = require('path');

const basePort = +(process.argv[2] || 9000);
const sitesDir = path.join(__dirname, 'sites');
const sites = fs.readdirSync(sitesDir).filter(d => fs.statSync(path.join(sitesDir, d)).isDirectory());

const mime = {
  '.html': 'text/html;charset=utf-8', '.js': 'application/javascript;charset=utf-8',
  '.css': 'text/css;charset=utf-8', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.avif': 'image/avif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.gif': 'image/gif',
  '.txt': 'text/plain;charset=utf-8', '.xml': 'application/xml', '.map': 'application/json',
};

function send(res, file) {
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, { 'content-type': mime[ext] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}

function makeHandler(root) {
  const findFile = p => {
    let f = path.join(root, p);
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (fs.existsSync(f)) return f;
    const a = path.join(root, p + '.html');
    if (fs.existsSync(a)) return a;
    const b = path.join(root, p, 'index.html');
    if (fs.existsSync(b)) return b;
    return null;
  };
  return (req, res) => {
    let pathname, query;
    try { const u = new URL(req.url, 'http://localhost'); pathname = decodeURIComponent(u.pathname); query = u.searchParams; }
    catch { pathname = '/'; query = new URLSearchParams(); }

    if (pathname === '/_next/image') {
      const src = query.get('url') || '';
      if (src) {
        let local = null;
        if (src.startsWith('/')) local = findFile(src);
        if (!local) {
          const stem = path.basename(src.split('?')[0]).replace(/\.[a-z0-9]+$/i, '').replace(/[^A-Za-z0-9._-]/g, '_');
          const imgDir = path.join(root, '_img');
          if (fs.existsSync(imgDir)) {
            const hit = fs.readdirSync(imgDir).find(f => f.startsWith(stem + '-'));
            if (hit) local = path.join(imgDir, hit);
          }
        }
        if (local) return send(res, local);
      }
      res.writeHead(404, { 'content-type': 'text/plain' });
      return res.end('no image');
    }

    const f = findFile(pathname);
    if (!f) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('404 ' + pathname); }
    send(res, f);
  };
}

const index = sites.map((s, i) => {
  const port = basePort + i + 1;
  return `<li><a href="http://127.0.0.1:${port}/" target="_blank">${s}</a> <span style="color:#888">— port ${port}</span></li>`;
}).join('\n');

sites.forEach((s, i) => {
  const port = basePort + i + 1;
  http.createServer(makeHandler(path.join(sitesDir, s))).listen(port, () =>
    console.log(`  ${s.padEnd(14)} http://127.0.0.1:${port}/`));
});

http.createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/html;charset=utf-8' });
  res.end(`<!doctype html><meta charset="utf-8"><title>React Bits Pro — 全部模板</title>
<style>body{font:16px/1.7 system-ui;background:#0a0a0a;color:#eee;padding:40px;max-width:720px;margin:0 auto}
a{color:#7dd3fc}h1{font-size:26px}li{margin:8px 0}code{background:#1a1a1a;padding:2px 6px;border-radius:4px}</style>
<h1>React Bits Pro — 全部 15 个模板（本地离线）</h1>
<p>全部源站在本地运行，不联网。</p>
<ul>${index}</ul>
<p style="color:#888;margin-top:32px">源码在 <code>blocks/</code>、<code>components/</code>、<code>app-ui/</code> 目录。</p>`);
}).listen(basePort, () => console.log(`\n  索引页  http://127.0.0.1:${basePort}/\n`));
