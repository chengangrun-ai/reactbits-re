// 建立：webpack 模块 ID → lucide 图标名 / 包名 / 本地模块
const fs = require('fs');
const path = require('path');

const DIRS = [
  'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks',
  'C:/Cami chan/dsh工作塔台/reactbits-re/builder-capture/chunks',
];

const defined = new Map(); // id -> body

function splitModules(text) {
  const marks = [];
  const re = /\{?(\d{1,6}):\(([a-z]),([a-z]),([a-z])(?:,[a-z])?\)=>\{/g;
  let m;
  while ((m = re.exec(text))) marks.push({ id: m[1], start: m.index });
  const out = [];
  for (let i = 0; i < marks.length; i++) {
    const end = i + 1 < marks.length ? marks[i + 1].start : text.length;
    out.push({ id: marks[i].id, body: text.slice(marks[i].start, end) });
  }
  return out;
}

const seenFiles = new Set();
for (const d of DIRS) {
  if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d)) {
    if (!f.endsWith('.js') || seenFiles.has(f)) continue;
    seenFiles.add(f);
    let t;
    try { t = fs.readFileSync(path.join(d, f), 'utf8'); } catch { continue; }
    for (const mod of splitModules(t)) if (!defined.has(mod.id)) defined.set(mod.id, mod.body);
  }
}
console.log('定义模块:', defined.size);

// ---- lucide 图标 ----
const icons = new Map();
for (const [id, body] of defined) {
  const m = /\(0,[a-z]\((\d+)\)\.A\)\("([a-z0-9\-]+)",\[\[/.exec(body);
  if (m && m[1] === '1604') icons.set(id, m[2]);
}
console.log('lucide 图标模块:', icons.size);

// ---- 关键包 ----
const PACKAGES = {
  '95155': { mod: 'react/jsx-runtime', import: 'import { jsx, jsxs, Fragment } from "react/jsx-runtime";' },
  '12115': { mod: 'react', import: 'import * as React from "react";' },
  '39551': { mod: 'motion/react', import: 'import { motion, AnimatePresence, useInView, useMotionValue, useSpring, useTransform, useScroll, useAnimationFrame } from "motion/react";' },
  '3077': { mod: 'next/link', import: 'import Link from "next/link";' },
  '1604': { mod: 'lucide-react', import: 'import { createLucideIcon } from "lucide-react";' },
};

// ---- 本地 helper 模块（需要内联或单独导出）----
const helperIds = new Set();
for (const [id, body] of defined) {
  // 导出 cn / 主题 / 布局工具之类
  if (/d\(t,\{(cn|dR|jW|wM|wP|wQ|I:)/.test(body.slice(0, 200))) helperIds.add(id);
}

const out = {
  packages: PACKAGES,
  icons: Object.fromEntries(icons),
  helperIds: [...helperIds],
  definedIds: [...defined.keys()],
};
fs.writeFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/module-index.json', JSON.stringify(out, null, 1));

console.log('\n=== 图标样本 ===');
[...icons.entries()].slice(0, 25).forEach(([id, name]) => console.log(`  ${id} -> ${name}`));

console.log('\n=== 关键包 ===');
for (const [id, p] of Object.entries(PACKAGES)) console.log(`  ${id} -> ${p.mod}`);