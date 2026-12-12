// Offline server for a mirrored Next.js site.
// Handles /_next/image?url=... by serving the local original asset, so no optimizer is needed.
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = process.argv[2];
const port = +process.argv[3] || 8899;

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

function findFile(p) {
  let f = path.join(root, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (fs.existsSync(f)) return f;
  const a = path.join(root, p + '.html');
  if (fs.existsSync(a)) return a;
  const b = path.join(root, p, 'index.html');
  if (fs.existsSync(b)) return b;
  return null;
}

http.createServer((req, res) => {
  let pathname, query;
  try {
    const u = new URL(req.url, 'http://localhost');
    pathname = decodeURIComponent(u.pathname);
    query = u.searchParams;
  } catch {
    pathname = '/'; query = new URLSearchParams();
  }

  // --- Next.js image optimizer shim ---
  if (pathname === '/_next/image') {
    const src = query.get('url') || '';
    if (src) {
      let local = null;
      if (src.startsWith('/')) local = findFile(src);
      if (!local) {
        // remote images were mirrored under /_img/ with their basename + hash
        const base = path.basename(src.split('?')[0]).replace(/[^A-Za-z0-9._-]/g, '_');
        const imgDir = path.join(root, '_img');
        if (fs.existsSync(imgDir)) {
          const stem = base.replace(/\.[a-z0-9]+$/i, '');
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
  if (!f) {
    res.writeHead(404, { 'content-type': 'text/plain' });
    return res.end('404 ' + pathname);
  }
  send(res, f);
}).listen(port, () => console.log('serving ' + root + ' on http://127.0.0.1:' + port));
