const fs = require('fs');
const d = JSON.parse(fs.readFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/agentkit-dump/skill__swiss-grid.json', 'utf8'));
console.log('=== 门禁页完整文字 ===\n');
console.log(d.text);
console.log('\n=== 结构化块 ===');
d.blocks.slice(0, 40).forEach((b, i) => console.log(`${i} [${b.tag}] ${b.text.slice(0, 110).replace(/\n/g, ' ')}`));