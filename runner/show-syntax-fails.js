const fs = require('fs');
const r = JSON.parse(fs.readFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/tsx-syntax-report.json', 'utf8'));
console.log('ok=', r.ok, 'bad=', r.bad);
console.log('失败样本:');
(r.failures || []).slice(0, 10).forEach(f => console.log('  ', f.file, '::', f.err));
