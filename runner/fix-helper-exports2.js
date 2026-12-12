// 用 Babel 精确定位：删掉指向未绑定名字的 export 说明符
const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;

const HELP = 'C:/Cami chan/dsh工作塔台/reactbits-app/data/tsx/_helpers';
let fixed = 0, removed = 0;

for (const f of fs.readdirSync(HELP).filter(x => x.endsWith('.tsx'))) {
  const p = path.join(HELP, f);
  const src = fs.readFileSync(p, 'utf8');
  let ast;
  try { ast = parser.parse(src, { sourceType: 'module', plugins: ['jsx', 'typescript'] }); }
  catch { continue; }

  let changed = false;
  traverse(ast, {
    ExportNamedDeclaration(p2) {
      const specs = p2.node.specifiers || [];
      if (!specs.length) return;
      const keep = specs.filter(s => {
        if (!s.local) return true;
        const name = s.local.name;
        // 全局 / 已绑定 / 顶层声明都算有效
        const bound = p2.scope.getBinding(name) || p2.scope.hasGlobal(name);
        if (!bound) { removed++; return false; }
        return true;
      });
      if (keep.length !== specs.length) {
        changed = true;
        if (!keep.length) p2.remove();
        else p2.node.specifiers = keep;
      }
    },
    ExportDefaultDeclaration(p2) {
      const d = p2.node.declaration;
      if (d && d.type === 'Identifier') {
        const bound = p2.scope.getBinding(d.name) || p2.scope.hasGlobal(d.name);
        if (!bound) { changed = true; removed++; p2.remove(); }
      }
    },
  });

  if (changed) {
    fs.writeFileSync(p, generate(ast, { comments: false, jsescOption: { minimal: true } }).code, 'utf8');
    fixed++;
  }
}
console.log(`修正 ${fixed} 个辅助文件，删除 ${removed} 条无效导出`);