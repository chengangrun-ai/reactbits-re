const fs = require('fs');
const parser = require('@babel/parser');
const p = 'C:/Cami chan/dsh工作塔台/reactbits-app/data/tsx/_helpers/12246.tsx';
const src = fs.readFileSync(p, 'utf8');
console.log('文件长度', src.length);
try {
  parser.parse(src, { sourceType: 'module', plugins: ['jsx', 'typescript'] });
  console.log('解析通过（和报告不一致）');
} catch (e) {
  console.log('错误:', e.message);
  const lines = src.split('\n');
  console.log('总行数', lines.length);
  console.log('最后 6 行:');
  lines.slice(-6).forEach((L, i) => console.log((lines.length - 6 + i + 1) + ': ' + L.slice(0, 100)));
}
