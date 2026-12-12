const fs = require('fs');
const path = require('path');
const chunkDir = 'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks';
const rt = fs.readFileSync(path.join(chunkDir, 'webpack-9b5a3d0f56973969.js'), 'utf8');
const start = rt.indexOf('h.u=c=>');
const fnEnd = rt.indexOf(',h.miniCssF', start);
let fn = rt.slice(start + 7, fnEnd).trim();
if (fn.endsWith(',')) fn = fn.slice(0, -1);
const resolver = new Function('c', 'return (' + fn + ');');
const ids = ['97284', '96263', '59981', '21638', '97731', '91120', '34453', '1098', '98045', '93826', '90293', '90598', '86890', '74913', '73510', '66980', '65434', '52921', '51370', '50471', '48779', '48707', '45976', '37366', '27508', '27186', '22489', '20659'];
for (const id of ids) {
  const name = resolver(Number(id));
  const p = path.join(chunkDir, path.basename(name));
  console.log(id, '->', name, fs.existsSync(p) ? 'EXISTS ' + fs.statSync(p).size : 'MISSING');
}
