const fs = require('fs');
const idx = JSON.parse(fs.readFileSync('C:/Cami chan/dsh工作塔台/reactbits-app/data/index.json', 'utf8'));
console.log('blocks[0]:', JSON.stringify(idx.pro.blocks[0]).slice(0, 300));
console.log('appUi[0]:', JSON.stringify(idx.pro.appUi[0]).slice(0, 300));
console.log('components[0]:', JSON.stringify(idx.pro.components[0]).slice(0, 300));
console.log('free[0]:', JSON.stringify(idx.free.components[0]).slice(0, 200));

// 检查 meta.json 里有没有 moduleId
const fsx = require('fs');
const p = 'C:/Cami chan/dsh工作塔台/reactbits-app/data/code/blocks/hero-1.txt';
console.log('\nhero-1 code head:', fsx.readFileSync(p, 'utf8').slice(0, 300));
