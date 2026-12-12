const fs = require('fs');
const path = require('path');
const p = 'C:/Cami chan/dsh工作塔台/reactbits-re/runner/decompile-all.js';
let t = fs.readFileSync(p, 'utf8');

// 1) 引入稳健的括号扫描
t = t.replace(
  "const t = require('@babel/types');",
  "const t = require('@babel/types');\nconst { findMatchingBrace } = require('./brace.js');"
);

// 2) decompile 内的收尾匹配改用 findMatchingBrace
t = t.replace(
  `  let depth = 0, end = -1;
  for (let i = start; i < modBody.length; i++) {
    if (modBody[i] === '{') depth++;
    else if (modBody[i] === '}') { depth--; if (depth === 0) { end = i; break; } }
  }
  if (end < 0) return null;`,
  `  const end = findMatchingBrace(modBody, start);
  if (end < 0) return null;`
);

// 3) 批量段的 splitModules 换成共享实现
t = t.replace(
  `  const splitModules = text => {
    const marks = []; const re = /\\{?(\\d{1,6}):\\(([a-z]),([a-z]),([a-z])(?:,[a-z])?\\)=>\\{/g; let m;
    while ((m = re.exec(text))) marks.push({ id: m[1], start: m.index });
    const out = [];
    for (let i = 0; i < marks.length; i++) { const end = i + 1 < marks.length ? marks[i + 1].start : text.length; out.push({ id: marks[i].id, body: text.slice(marks[i].start, end) }); }
    return out;
  };`,
  `  const { splitModules } = require('./brace.js');`
);

fs.writeFileSync(p, t);
console.log('findMatchingBrace 引入:', t.includes("require('./brace.js')"));
console.log('旧循环已移除:', !t.includes('else if (modBody[i] === \'}\') { depth--'));
