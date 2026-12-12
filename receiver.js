// 本地接收器：浏览器脚本 POST 数据进来，直接写盘，避免工具输出爆炸
const http = require('http');
const fs = require('fs');
const path = require('path');

const OUT = 'C:/Cami chan/dsh工作塔台/reactbits-re/free-sources';

http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'access-control-allow-origin': '*',
      'access-control-allow-headers': '*',
      'access-control-allow-methods': 'POST,OPTIONS',
    });
    return res.end();
  }
  if (req.method !== 'POST') { res.writeHead(405); return res.end('post only'); }
  let body = '';
  req.on('data', c => { body += c; });
  req.on('end', () => {
    try {
      const data = JSON.parse(body);
      fs.mkdirSync(OUT, { recursive: true });
      let n = 0;
      for (const item of data.items || []) {
        const dir = path.join(OUT, item.category);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, item.slug + '.json'), JSON.stringify(item, null, 2));
        n++;
      }
      res.writeHead(200, { 'access-control-allow-origin': '*', 'content-type': 'application/json' });
      res.end(JSON.stringify({ ok: true, written: n }));
      console.log(`saved ${n} items`);
    } catch (e) {
      res.writeHead(400); res.end(String(e));
    }
  });
}).listen(9911, () => console.log('receiver on http://127.0.0.1:9911'));
