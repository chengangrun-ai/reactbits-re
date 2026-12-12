const fs = require('fs');
const j = JSON.parse(fs.readFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/free-sources/text-animations/blur-text.json', 'utf8'));
console.log('name:', j.name);
console.log('source len:', j.source.length);
console.log('--- head ---');
console.log(j.source.slice(0, 500));
console.log('--- usage ---');
console.log((j.extras && j.extras[0] ? j.extras[0] : '').slice(0, 300));
