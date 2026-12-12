const fs = require('fs');
const path = require('path');
const DIR = 'C:/Cami chan/dsh工作塔台/reactbits-re/builder-capture/chunks';

// 把 builder 主 chunk 美化成可读形式
const f = 'page-f963fe9e8bbcd4a4.js';
const t = fs.readFileSync(path.join(DIR, f), 'utf8');
console.log('len', t.length);

// 模块切分
const marks = [];
const re = /\{?(\d{2,6}):\(([a-z]),([a-z]),([a-z])(?:,[a-z])?\)=>\{/g;
let m;
while ((m = re.exec(t))) marks.push({ id: m[1], start: m.index });
console.log('modules in file:', marks.length);

const outDir = 'C:/Cami chan/dsh工作塔台/reactbits-re/builder-capture/split';
fs.mkdirSync(outDir, { recursive: true });
for (let i = 0; i < marks.length; i++) {
  const end = i + 1 < marks.length ? marks[i + 1].start : t.length;
  const body = t.slice(marks[i].start, end);
  const pretty = body.replace(/;/g, ';\n').replace(/\},/g, '},\n');
  fs.writeFileSync(path.join(outDir, `${String(i).padStart(2, '0')}-${marks[i].id}.js`), pretty);
}
console.log('split ->', outDir);

// 找导出相关
for (const kw of ['Export', 'export', 'download', 'zip', 'prompt']) {
  const idx = t.indexOf(kw);
  if (idx > 0) console.log(`first "${kw}" @${idx}`);
}
