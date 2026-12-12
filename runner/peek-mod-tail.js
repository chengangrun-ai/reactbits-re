const fs = require('fs');
const t = fs.readFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks/21784-74580224dbd57f8d.js', 'utf8');
const i = t.indexOf('71568:(');
console.log('idx', i);
let d = 0, j = t.indexOf('{', t.indexOf('=>', i)), end = -1;
for (let k = j; k < t.length; k++) {
  if (t[k] === '{') d++;
  else if (t[k] === '}') { d--; if (d === 0) { end = k; break; } }
}
const body = t.slice(i, end + 1);
console.log('模块长度:', body.length);
console.log('--- 结尾 600 字符 ---');
console.log(body.slice(-600));