const fs = require('fs');
const path = require('path');

const BASE = 'C:/Cami chan/dsh工作塔台/_export-test/landing-page/components/blocks';
const D = path.join(BASE, '_helpers');

const usage = new Map();
for (const dir of [D, BASE]) {
  for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.tsx'))) {
    const t = fs.readFileSync(path.join(dir, f), 'utf8');
    for (const m of t.matchAll(/__mod_(\d+)\.([A-Za-z_$][\w$]*)/g)) {
      if (!usage.has(m[1])) usage.set(m[1], new Set());
      usage.get(m[1]).add(m[2]);
    }
  }
}
console.log('有成员用法的模块:', usage.size);

const isStub = t => t.includes('原模块无法完整还原') || t.includes('__stub = true');

function makeStub(id, names) {
  const exportsCode = names.filter(n => n !== 'default').map(n => `export const ${n}: any = anyFn;`).join('\n');
  return `'use client';
/** 占位模块 ${id}：原模块无法完整还原，导出"什么都能调"的安全替身。 */
import * as React from "react";

const anyFn: any = new Proxy(function () {}, {
  get(_t, prop) {
    if (prop === "then") return undefined;
    if (prop === "__esModule") return false;
    return anyFn;
  },
  apply() { return anyFn; },
  construct() { return anyFn; },
});

export const useRef: any = (v?: any) => React.useRef(v);
export const useState: any = (v?: any) => React.useState(typeof v === "function" ? v() : v);
export const useEffect: any = () => {};
export const useLayoutEffect: any = () => {};
export const useMemo: any = (f: any) => (typeof f === "function" ? f() : undefined);
export const useCallback: any = (f: any) => f;
export const useContext: any = () => ({});
export const useReducer: any = (r: any, init: any) => [typeof init === "function" ? init(undefined) : init, () => {}];
export const useId: any = () => React.useId();
export const forwardRef: any = (f: any) => React.forwardRef(f);

${exportsCode}

const defaultExport: any = new Proxy({}, {
  get(_t, prop) {
    if (prop === "then") return undefined;
    if (prop === "__esModule") return false;
    if (prop === "default") return defaultExport;
    return anyFn;
  },
});

export default defaultExport;
export const __stub = true;
`;
}

let created = 0, rewritten = 0, added = 0;
for (const [id, members] of usage) {
  const p = path.join(D, id + '.tsx');
  const names = [...members];
  if (!fs.existsSync(p)) {
    fs.writeFileSync(p, makeStub(id, names), 'utf8');
    created++;
    continue;
  }
  let t = fs.readFileSync(p, 'utf8');
  if (isStub(t)) {
    const miss = names.filter(n => n !== 'default' && !new RegExp(`export const ${n}\\b`).test(t));
    if (miss.length) {
      t = t.replace('export const __stub = true;', miss.map(n => `export const ${n}: any = anyFn;`).join('\n') + '\nexport const __stub = true;');
      fs.writeFileSync(p, t, 'utf8');
      added += miss.length;
    }
    rewritten++;
  }
}
console.log(`新建桩 ${created}，更新桩 ${rewritten}，补命名导出 ${added}`);
