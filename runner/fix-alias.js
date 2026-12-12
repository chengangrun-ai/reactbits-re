const fs = require('fs');
const p = 'C:/Cami chan/dsh工作塔台/reactbits-re/runner/decompile-all.js';
let t = fs.readFileSync(p, 'utf8');

const re = /( *)if \(t\.isIdentifier\(init\) && \/\^__\/\.test\(init\.name\)\) \{ p\.remove\(\); return; \}/;
const m = re.exec(t);
if (!m) { console.log('仍然没找到'); process.exit(1); }
const indent = m[1];
const NEW = `${indent}if (t.isIdentifier(init) && /^__/.test(init.name)) {\n` +
            `${indent}  const b = p.scope.getBinding(id.name);\n` +
            `${indent}  if (b) for (const ref of b.referencePaths) ref.replaceWith(t.identifier(init.name));\n` +
            `${indent}  p.remove();\n` +
            `${indent}  return;\n` +
            `${indent}}`;
t = t.replace(re, NEW);
fs.writeFileSync(p, t);
console.log('已修复');
console.log(t.slice(t.indexOf('/^__/') - 120, t.indexOf('/^__/') + 320));
