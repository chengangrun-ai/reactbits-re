// 一次性起 15 个模板站服务（供截图 + 预览用）
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-app/public/templates';
const BASE_PORT = 8920;

const mime = {
  '.html': 'text/html;charset=utf-8', '.js': 'application/javascript;charset=utf-8',
  '.css': 'text/css;charset=utf-8', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.avif': 'image/avif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.mp4': 'video/mp4', '.webm': 'video/webm',
  '.txt': 'text/plain;charset=utf-8', '.xml': 'application/xml', '.map': 'application/json',
};

function send(res, file) {
  const ext = path.extname(file).toLowerCase();
  res.writeHead(200, { 'content-type': mime[ext] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}

function makeHandler(root) {
  const find = p => {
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
    try { const u = new URL(req.url, 'http://x'); pathname = decodeURIComponent(u.pathname); query = u.searchParams; }
    catch { pathname = '/'; query = new URLSearchParams(); }
    if (pathname === '/_next/image') {
      const src = query.get('url') || '';
      if (src) {
        let local = null;
        if (src.startsWith('/')) local = find(src);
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
      res.writeHead(404); return res.end('no image');
    }
    const f = find(pathname);
    if (!f) { res.writeHead(404, { 'content-type': 'text/plain' }); return res.end('404'); }
    send(res, f);
  };
}

const sites = fs.readdirSync(ROOT).filter(d => fs.statSync(path.join(ROOT, d)).isDirectory());
const map = {};
sites.forEach((s, i) => {
  const port = BASE_PORT + i + 1;
  map[s] = port;
  http.createServer(makeHandler(path.join(ROOT, s))).listen(port);
});
setTimeout(() => {
  console.log(JSON.stringify(map, null, 1));
}, 500);
