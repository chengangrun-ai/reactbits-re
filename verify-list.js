// Verify every site renders offline: boot a static server, load it, capture console errors + screenshot.
const fs = require('fs');
const path = require('path');
const http = require('http');
const { URL } = require('url');

const root = 'C:/Cami chan/dsh工作塔台/reactbits-re/dist/sites';
const mime = { '.html':'text/html;charset=utf-8','.js':'application/javascript;charset=utf-8','.css':'text/css;charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.svg':'image/svg+xml','.ico':'image/x-icon','.woff2':'font/woff2','.woff':'font/woff','.mp4':'video/mp4','.webm':'video/webm','.txt':'text/plain','.xml':'application/xml','.map':'application/json' };

function serve(dir, port) {
  return new Promise(res => {
    const s = http.createServer((req, rq) => {
      let p;
      try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { p = '/'; }
      let f = path.join(dir, p);
      if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
      if (!fs.existsSync(f)) { const a = path.join(dir, p + '.html'); if (fs.existsSync(a)) f = a; }
      if (!fs.existsSync(f)) { const a = path.join(dir, p, 'index.html'); if (fs.existsSync(a)) f = a; }
      if (!fs.existsSync(f)) { rq.writeHead(404, {'content-type':'text/plain'}); return rq.end('404 ' + p); }
      const ext = path.extname(f).toLowerCase();
      rq.writeHead(200, {'content-type': mime[ext] || 'application/octet-stream','cache-control':'no-store'});
      fs.createReadStream(f).pipe(rq);
    });
    s.listen(port, () => res(s));
  });
}

const sites = fs.readdirSync(root).filter(d => fs.statSync(path.join(root, d)).isDirectory());
console.log(JSON.stringify(sites));
