const fs = require('fs');
const t = fs.readFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/runner/decompile-all.js', 'utf8');
console.log('cjsDefault 次数:', (t.match(/cjsDefault/g) || []).length);
console.log('isCjsModule 次数:', (t.match(/isCjsModule/g) || []).length);
const i = t.indexOf('isCjsModule');
if (i > 0) console.log(t.slice(Math.max(0, i - 300), i + 400));
