const fs = require('fs');
const path = require('path');
const ROOT = 'C:/Cami chan/dsh工作塔台';
const HELP_SRC = path.join(ROOT, 'reactbits-app/data/tsx/_helpers');
const HELP_OUT = path.join(ROOT, '_export-test/landing-page/components/blocks/_helpers');
const BLOCKS_OUT = path.join(ROOT, '_export-test/landing-page/components/blocks');

// 1) 找出所有引用了但缺失的模块
const have = new Set(fs.readdirSync(HELP_OUT).filter(f => f.endsWith('.tsx')).map(f => f.replace('.tsx', '')));
const need = new Set();
for (const f of fs.readdirSync(HELP_OUT).filter(x => x.endsWith('.tsx'))) {
  const t = fs.readFileSync(path.join(HELP_OUT, f), 'utf8');
  for (const m of t.matchAll(/from "\.\/(\d+)"/g)) need.add(m[1]);
}
for (const f of fs.readdirSync(BLOCKS_OUT).filter(x => x.endsWith('.tsx'))) {
  const t = fs.readFileSync(path.join(BLOCKS_OUT, f), 'utf8');
  for (const m of t.matchAll(/from "\.\/_helpers\/(\d+)"/g)) need.add(m[1]);
}
const missing = [...need].filter(x => !have.has(x));
console.log('缺失辅助模块:', missing.length);

// 2) 给缺失的模块生成安全桩
for (const id of missing) {
  const stub = `'use client';
/** 占位模块 ${id}：原模块无法完整还原，这里提供安全空实现，保证构建通过。 */
import * as React from "react";

const noop = () => null;
const handler = {
  get(_t, prop) {
    if (prop === "then") return undefined;
    if (prop === "__esModule") return false;
    return noop;
  },
};

const stub: any = new Proxy(noop, handler);
export default stub;
export const __stub = true;
`;
  fs.writeFileSync(path.join(HELP_OUT, id + '.tsx'), stub, 'utf8');
}
console.log('已生成桩:', missing.length);

// 3) 给所有区块和辅助文件补 use client
let patched = 0;
for (const dir of [BLOCKS_OUT, HELP_OUT]) {
  for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.tsx'))) {
    const p = path.join(dir, f);
    let t = fs.readFileSync(p, 'utf8');
    if (/^['"]use client['"]/.test(t.trim())) continue;
    // 保留头部注释块
    const m = /^\/\*\*[\s\S]*?\*\/\s*/.exec(t);
    if (m) t = `'use client';\n` + t;
    else t = `'use client';\n\n` + t;
    fs.writeFileSync(p, t, 'utf8');
    patched++;
  }
}
console.log('补 use client:', patched);
