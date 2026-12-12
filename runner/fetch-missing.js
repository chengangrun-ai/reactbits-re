// 补下载缺失的 chunk，并修复解析失败的模块
const fs = require('fs');
const path = require('path');
const https = require('https');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const CH = path.join(ROOT, 'mirror-pro/_next/static/chunks');
const BASE = 'https://pro.reactbits.dev/_next/static/chunks/';

const MISSING = ['22123', '53150', '36445', '23881', '6298', '33966', '57440', '63719', '88138'];

// 用 webpack runtime 的 h.u 函数解析文件名
const rt = fs.readFileSync(path.join(CH, 'webpack-9b5a3d0f56973969.js'), 'utf8');
const s = rt.indexOf('h.u=c=>');
const e = rt.indexOf(',h.miniCssF', s);
let fn = rt.slice(s + 7, e).trim();
if (fn.endsWith(',')) fn = fn.slice(0, -1);
const resolver = new Function('c', 'return (' + fn + ');');

(async () => {
  for (const id of MISSING) {
    let name;
    try { name = resolver(Number(id)); } catch { console.log(id, 'resolve fail'); continue; }
    const file = name.replace('static/chunks/', '');
    const dest = path.join(CH, file);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { console.log(id, '已存在', file); continue; }
    try {
      const buf = await new Promise((res, rej) => {
        https.get(BASE + file, r => {
          const chunks = [];
          r.on('data', c => chunks.push(c));
          r.on('end', () => res({ status: r.statusCode, buf: Buffer.concat(chunks) }));
        }).on('error', rej);
      });
      if (buf.status !== 200) { console.log(id, 'HTTP', buf.status, file); continue; }
      fs.writeFileSync(dest, buf.buf);
      console.log(id, '下载成功', file, buf.buf.length);
    } catch (err) { console.log(id, 'ERR', String(err).slice(0, 60)); }
  }
})();
