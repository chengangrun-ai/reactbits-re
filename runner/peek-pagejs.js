const fs = require('fs');
const t = fs.readFileSync('C:/Cami chan/dsh工作塔台/_export-test/landing-page/.next/server/app/page.js', 'utf8');
console.log('文件长度', t.length);
const i = 36247;
console.log('=== 附近 600 字符 ===');
console.log(t.slice(Math.max(0, i - 500), i + 200));
