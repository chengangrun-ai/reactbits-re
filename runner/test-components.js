const { decompile } = require('./decompile-all.js');
const fs = require('fs');
const path = require('path');
const ROOT = 'C:/Cami chan/dsh工作塔台';
const chunkDir = path.join(ROOT, 'reactbits-re/mirror-pro/_next/static/chunks');

// 建模块索引
const moduleIndex = new Map();
const splitModules = text => {
  const marks = []; const re = /\{?(\d{1,6}):\(([a-z]),([a-z]),([a-z])(?:,[a-z])?\)=>\{/g; let m;
  while ((m = re.exec(text))) marks.push({ id: m[1], start: m.index });
  const out = [];
  for (let i = 0; i < marks.length; i++) { const end = i + 1 < marks.length ? marks[i + 1].start : text.length; out.push({ id: marks[i].id, body: text.slice(marks[i].start, end) }); }
  return out;
};
for (const f of fs.readdirSync(chunkDir).filter(x => x.endsWith('.js'))) {
  const txt = fs.readFileSync(path.join(chunkDir, f), 'utf8');
  for (const mod of splitModules(txt)) if (!moduleIndex.has(mod.id)) moduleIndex.set(mod.id, mod.body);
}

// 测试：组件 staggered-text (chunk 25860)
console.log('=== 组件 staggered-text (module 25860) ===');
const b = moduleIndex.get('25860');
console.log('module found:', !!b);
if (b) {
  const r = decompile('25860', b);
  if (r && !r.error) {
    console.log('imports:', r.imports.join(' | '));
    console.log('exports:', r.exports.join(' | '));
    console.log('code head:', r.code.slice(0, 300));
    console.log('needInline:', r.needInline.join(', '));
  } else console.log('ERROR', r?.error);
}
