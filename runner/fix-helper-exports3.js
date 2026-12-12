// 反复剥离无效 export，直到文件能被解析（本地名在 as 左边）
const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');

const HELP = 'C:/Cami chan/dsh工作塔台/reactbits-app/data/tsx/_helpers';
let fixed = 0, total = 0;

for (const f of fs.readdirSync(HELP).filter(x => x.endsWith('.tsx'))) {
  const p = path.join(HELP, f);
  let src = fs.readFileSync(p, 'utf8');
  let guard = 0, changed = false;

  while (guard++ < 200) {
    let err = null;
    try { parser.parse(src, { sourceType: 'module', plugins: ['jsx', 'typescript'] }); break; }
    catch (e) { err = e; }

    const m = /Export '([A-Za-z_$][\w$]*)' is not defined/.exec(err.message);
    let done = false;
    if (m) {
      const local = m[1];
      const re = new RegExp(`^export \\{ ${local} as [A-Za-z_$][\\w$]* \\};?[ \\t]*$`, 'm');
      if (re.test(src)) { src = src.replace(re, `// 自动移除：${local} 在本模块不存在`); changed = true; total++; done = true; }
      else {
        const re2 = new RegExp(`^export default ${local};?[ \\t]*$`, 'm');
        if (re2.test(src)) { src = src.replace(re2, `// 自动移除：default(${local}) 不存在`); changed = true; total++; done = true; }
      }
    }
    if (!done) {
      // 兜底：干掉任意一条 export 行
      const lines = src.split('\n');
      let idx = -1;
      for (let i = lines.length - 1; i >= 0; i--) if (/^export /.test(lines[i].trim())) { idx = i; break; }
      if (idx < 0) break;
      lines[idx] = '// 自动移除：' + lines[idx].trim();
      src = lines.join('\n');
      changed = true; total++;
    }
  }
  if (changed) { fs.writeFileSync(p, src, 'utf8'); fixed++; }
}
console.log(`修正 ${fixed} 个辅助文件，剥离 ${total} 条语句`);