const fs = require('fs');
const rt = fs.readFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks/webpack-9b5a3d0f56973969.js', 'utf8');
const start = rt.indexOf('h.u=c=>');
const fnEnd = rt.indexOf(',h.miniCssF', start);
let fn = rt.slice(start + 7, fnEnd).trim();
if (fn.endsWith(',')) fn = fn.slice(0, -1);
// eslint-disable-next-line no-new-func
const f = new Function('c', 'return (' + fn + ');');
const ids = ['8774', '47274', '3735', '96236', '54257', '98018', '8774'];
for (const id of ids) {
  console.log(id, '->', f(Number(id)));
}
