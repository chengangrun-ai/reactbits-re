// 清掉辅助文件里指向不存在名字的导出语句
const fs = require('fs');
const path = require('path');
const HELP = 'C:/Cami chan/dsh工作塔台/reactbits-app/data/tsx/_helpers';

let fixed = 0;
for (const f of fs.readdirSync(HELP).filter(x => x.endsWith('.tsx'))) {
  const p = path.join(HELP, f);
  let t = fs.readFileSync(p, 'utf8');
  const lines = t.split('\n');
  const out = [];
  let changed = false;
  for (const L of lines) {
    const m = /^export \{ ([A-Za-z_$][\w$]*) as ([A-Za-z_$][\w$]*) \};?$/.exec(L.trim());
    if (m) {
      const local = m[1];
      // 在文件其余部分找这个本地名是否被声明
      const body = t.replace(L, '');
      const declared = new RegExp(`(?:function|const|let|var|class)\\s+${local}\\b|\\b${local}\\s*=\\s*(?:function|\\()|\\(0,\\s*${local}\\)`).test(body);
      if (!declared) { changed = true; continue; }
    }
    out.push(L);
  }
  if (changed) { fs.writeFileSync(p, out.join('\n')); fixed++; }
}
console.log('修正辅助文件:', fixed);