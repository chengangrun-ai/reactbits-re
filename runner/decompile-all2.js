/**
 * 批量反编译 v2：带本地模块真内联
 */
const fs = require('fs');
const path = require('path');
const { splitModules } = require('./brace.js');
const { makeDecompiler } = require('./decompile-inline.js');

const ROOT = 'C:/Cami chan/dsh工作塔台';
const APP = path.join(ROOT, 'reactbits-app');
const CH = path.join(ROOT, 'reactbits-re/mirror-pro/_next/static/chunks');

// ---- 建模块索引 ----
const moduleIndex = new Map();
const chunkModules = new Map();
for (const f of fs.readdirSync(CH).filter(x => x.endsWith('.js'))) {
  const txt = fs.readFileSync(path.join(CH, f), 'utf8');
  const mods = splitModules(txt);
  for (const m of mods) if (!moduleIndex.has(m.id)) moduleIndex.set(m.id, m.body);
  chunkModules.set(f, mods);
}
console.log('模块索引:', moduleIndex.size);

const decompile = makeDecompiler(moduleIndex);

const DATA = path.join(APP, 'data');
const idx = JSON.parse(fs.readFileSync(path.join(DATA, 'index.json'), 'utf8'));
const OUTDIR = path.join(DATA, 'tsx');
fs.rmSync(OUTDIR, { recursive: true, force: true });
fs.mkdirSync(OUTDIR, { recursive: true });

const headOf = it => { try { return fs.readFileSync(path.join(DATA, it.codeFile), 'utf8').slice(0, 600); } catch { return ''; } };
const fromMain = it => { const m = /main module (\d+)/.exec(headOf(it)); return m ? m[1] : null; };
const pickComponentModule = chunkFile => {
  const mods = chunkModules.get(chunkFile);
  if (!mods) return null;
  let best = null, bestScore = -1;
  for (const m of mods) {
    let sc = 0;
    if (/\.d\([a-z],\{[^}]*default:/.test(m.body)) sc += 100;
    if (m.body.includes('.jsx') || m.body.includes('.jsxs')) sc += 50;
    if (/forwardRef/.test(m.body)) sc += 20;
    sc += Math.min(m.body.length / 2000, 40);
    if (sc > bestScore) { bestScore = sc; best = m.id; }
  }
  return best;
};
const fromChunk = it => {
  const m = /chunk (\d+)[.\-]/.exec(headOf(it));
  if (!m) return null;
  for (const [file] of chunkModules) {
    if (file.startsWith(m[1] + '.') || file.startsWith(m[1] + '-')) {
      const p = pickComponentModule(file);
      if (p) return p;
    }
  }
  const h = headOf(it);
  const d = /\{?(\d{2,6}):\([a-z],/.exec(h.slice(h.indexOf('chunk')));
  return d ? d[1] : m[1];
};

// ---- App UI 聚合模块 ----
const aggCandidates = [];
for (const [id, body] of moduleIndex) {
  if (/\.d\([a-z],\{[^}]*components:\(\)=>/.test(body)) aggCandidates.push([id, body]);
}
const variantModule = new Map();
for (const a of idx.pro.appUi) {
  for (const [id, body] of aggCandidates) {
    if (body.includes(`"${a.slug}":function`) || body.includes(`"${a.slug}":()=>`)) { variantModule.set(a.slug, id); break; }
  }
}
console.log('聚合模块:', aggCandidates.length, '| 变体定位:', variantModule.size);

// ---- 任务 ----
const jobs = [
  ...idx.pro.blocks.map(b => ({ kind: 'blocks', item: b, modId: fromMain(b) })),
  ...idx.pro.components.map(c => ({ kind: 'components', item: c, modId: fromChunk(c) })),
  ...idx.pro.appUi.map(a => ({ kind: 'app-ui', item: a, modId: variantModule.get(a.slug) || null })),
];
console.log('待转换:', jobs.length);

const stats = { ok: 0, fail: 0 };
const failures = [];
const inlineTotal = new Map();

for (const job of jobs) {
  const modId = String(job.modId || '');
  const body = modId ? moduleIndex.get(modId) : null;
  if (!body) { stats.fail++; failures.push({ slug: job.item.slug, why: 'module missing ' + modId }); continue; }

  const r = decompile(modId, body);
  if (!r || r.error) { stats.fail++; failures.push({ slug: job.item.slug, why: r?.error || 'null' }); continue; }

  for (const n of r.needInline) inlineTotal.set(n, (inlineTotal.get(n) || 0) + 1);

  const dir = path.join(OUTDIR, job.kind);
  fs.mkdirSync(dir, { recursive: true });
  const header = [
    `/**`,
    ` * ${job.item.name}`,
    job.item.description ? ` * ${job.item.description}` : null,
    ` * slug: ${job.item.slug}`,
    job.item.category ? ` * category: ${job.item.category}` : null,
    job.item.exportName ? ` * export: ${job.item.exportName}` : null,
    job.item.deps?.length ? ` * deps: ${job.item.deps.join(', ')}` : null,
    job.item.original ? ` * original: ${job.item.original}` : null,
    ` * 由 webpack 产物反编译还原（React Bits Pro）。本地依赖已内联。`,
    ` */`,
    '',
  ].filter(Boolean).join('\n');

  const importLines = [];
  for (const [pk, names] of r.imports) {
    if (pk === 'react/jsx-runtime') continue;
    if (pk === 'react') importLines.push('import * as React from "react";');
    else if (pk === 'motion/react') importLines.push('import { motion, AnimatePresence } from "motion/react";');
    else if (pk === 'next/link') importLines.push('import Link from "next/link";');
    else if (pk === 'lucide-react') {
      const list = [...names].filter(n => n !== 'createLucideIcon').sort();
      if (list.length) importLines.push(`import { ${list.join(', ')} } from "lucide-react";`);
    } else importLines.push(`import * as _ns_${pk.replace(/\W/g, '_')} from "${pk}";`);
  }

  const exportLines = [];
  for (const [name, local] of Object.entries(r.exportMap)) {
    if (name === 'default') continue;
    exportLines.push(`export { ${local} as ${name} };`);
  }
  if (r.exportMap.default) exportLines.push(`export default ${r.exportMap.default};`);

  const full = header + importLines.join('\n') + '\n\n' + (r.prefix || '') + r.code + '\n' + (exportLines.length ? '\n' + exportLines.join('\n') + '\n' : '');
  fs.writeFileSync(path.join(dir, job.item.slug + '.tsx'), full, 'utf8');
  stats.ok++;
}

console.log(`\n转换: 成功 ${stats.ok}, 失败 ${stats.fail}`);
if (failures.length) failures.slice(0, 10).forEach(f => console.log('  ', f.slug, f.why));
fs.writeFileSync(path.join(ROOT, 'reactbits-re/decompile-report2.json'), JSON.stringify({ stats, failures, inlineTotal: Object.fromEntries(inlineTotal) }, null, 1));