/**
 * 把主文件里悬空的本地模块引用（__mod_N）抽成共享辅助文件。
 *
 * 做法：
 *   1. 扫出所有产出里引用的模块号
 *   2. 每个模块号只反编译一次（非递归），写到 data/tsx/_helpers/N.tsx
 *   3. 主文件里把 `__mod_N` 的声明位置补上一句 import
 */
const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');
const { findMatchingBrace, splitModules } = require('./brace.js');

const ROOT = 'C:/Cami chan/dsh工作塔台';
const APP = path.join(ROOT, 'reactbits-app');
const TSX = path.join(APP, 'data', 'tsx');
const HELP = path.join(TSX, '_helpers');
const CH = path.join(ROOT, 'reactbits-re/mirror-pro/_next/static/chunks');
const IDX = JSON.parse(fs.readFileSync(path.join(ROOT, 'reactbits-re', 'module-index.json'), 'utf8'));
const ICONS = IDX.icons, PKGS = IDX.packages;
const CAMEL = s => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^([a-z])/, (_, c) => c.toUpperCase());
const MOTION_TAGS = new Set(['div','span','p','a','section','article','header','footer','nav','main','ul','ol','li','h1','h2','h3','h4','h5','h6','button','input','textarea','form','label','img','svg','path','circle','rect','g','line','canvas','video','table','tbody','thead','tr','td','th','figure','figcaption','blockquote','code','pre','strong','em','small','time','aside','dl','dt','dd','hr','br','select','option','details','summary']);

// 模块索引
const moduleIndex = new Map();
for (const f of fs.readdirSync(CH).filter(x => x.endsWith('.js'))) {
  const txt = fs.readFileSync(path.join(CH, f), 'utf8');
  for (const m of splitModules(txt)) if (!moduleIndex.has(m.id)) moduleIndex.set(m.id, m.body);
}

/** 纯函数式反编译（不递归）*/
function decompilePlain(modId, modBody) {
  const wrap = /^\{?(\d+):\(([a-z]),\s*([a-z]),\s*([a-z])(?:,[a-z])?\)=>\{/.exec(modBody);
  if (!wrap) return null;
  const reqArg = wrap[4];
  const start = wrap.index + wrap[0].length - 1;
  const end = findMatchingBrace(modBody, start);
  if (end < 0) return null;
  let ast;
  try { ast = parser.parse(modBody.slice(start + 1, end), { sourceType: 'script', plugins: ['jsx'] }); }
  catch (e) { return { error: e.message.slice(0, 70) }; }

  const imports = new Map(), localIdents = new Map(), needInline = new Set(), exportMap = {}, iconIdents = new Set(), aliasRemap = new Map();
  const addImport = (p, n) => { if (!imports.has(p)) imports.set(p, new Set()); if (n) imports.get(p).add(n); };
  const identFor = num => {
    if (localIdents.has(num)) return localIdents.get(num);
    let id;
    if (PKGS[num]) {
      const mod = PKGS[num].mod;
      if (mod === 'react/jsx-runtime') id = '_jsx';
      else if (mod === 'react') { addImport(mod); id = 'React'; }
      else if (mod === 'motion/react') { addImport(mod); id = 'motion'; }
      else if (mod === 'next/link') { addImport(mod); id = 'Link'; }
      else if (mod === 'lucide-react') { addImport(mod); id = 'createLucideIcon'; }
      else { addImport(mod); id = '__pkg_' + num; }
    } else if (ICONS[num]) { const nm = CAMEL(ICONS[num]); addImport('lucide-react', nm); iconIdents.add(nm); id = nm; }
    else { id = `__mod_${num}`; needInline.add(num); }
    localIdents.set(num, id); return id;
  };

  (function () {
    const re = new RegExp(reqArg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\.d\\([a-z],\\{([^}]*)\\}\\)', 'g');
    let m;
    while ((m = re.exec(modBody))) for (const kv of m[1].split(',')) {
      const mm = /^"?([A-Za-z0-9_$]+)"?:\(\)=>([A-Za-z0-9_$]+)$/.exec(kv.trim());
      if (mm) exportMap[mm[1]] = mm[2];
    }
  })();

  traverse(ast, { CallExpression(p) {
    const c = p.node.callee;
    if (t.isIdentifier(c, { name: reqArg }) && p.node.arguments.length === 1 && t.isNumericLiteral(p.node.arguments[0]))
      p.replaceWith(t.identifier(identFor(String(p.node.arguments[0].value))));
  } });
  traverse(ast, { VariableDeclarator(p) {
    const id = p.node.id, init = p.node.init;
    if (!t.isIdentifier(id)) return;
    if (t.isIdentifier(init) && /^__/.test(init.name)) {
      const b = p.scope.getBinding(id.name);
      if (b) for (const ref of b.referencePaths) ref.replaceWith(t.identifier(init.name));
      p.remove(); return;
    }
    if (!t.isIdentifier(init)) return;
    const b = p.scope.getBinding(id.name); if (!b) return;
    aliasRemap.set(id.name, init.name);
    for (const ref of b.referencePaths) ref.replaceWith(t.identifier(init.name));
    p.remove();
  } });
  const isBoiler = call => t.isCallExpression(call) && t.isMemberExpression(call.callee) &&
    t.isIdentifier(call.callee.object) && t.isIdentifier(call.callee.property) && (call.callee.property.name === 'r' || call.callee.property.name === 'd');
  traverse(ast, { ExpressionStatement(p) {
    const e = p.node.expression;
    if (isBoiler(e)) { p.remove(); return; }
    if (t.isSequenceExpression(e)) {
      e.expressions = e.expressions.filter(x => !isBoiler(x));
      if (!e.expressions.length) p.remove(); else if (e.expressions.length === 1) p.node.expression = e.expressions[0];
    }
  } });
  const isJsxCall = node => {
    const last = (t.isSequenceExpression(node.callee) && node.callee.expressions.length === 2) ? node.callee.expressions[1] : node.callee;
    return t.isMemberExpression(last) && t.isIdentifier(last.property) && /^jsxs?$/.test(last.property.name);
  };
  const buildAttrs = o => { const out = []; for (const pr of o.properties) {
    if (t.isSpreadElement(pr)) { out.push(t.jsxSpreadAttribute(pr.argument)); continue; }
    if (!t.isObjectProperty(pr)) continue;
    const k = t.isIdentifier(pr.key) ? pr.key.name : (t.isStringLiteral(pr.key) ? pr.key.value : null);
    if (!k || k === 'children') continue;
    if (t.isBooleanLiteral(pr.value, { value: true })) { out.push(t.jsxAttribute(t.jsxIdentifier(k), null)); continue; }
    out.push(t.jsxAttribute(t.jsxIdentifier(k), t.isStringLiteral(pr.value) ? pr.value : t.jsxExpressionContainer(pr.value)));
  } return out; };
  function nameFromTag(tag) {
    if (t.isStringLiteral(tag)) return { nameNode: t.jsxIdentifier(tag.value) };
    if (t.isIdentifier(tag)) return { nameNode: t.jsxIdentifier(tag.name) };
    if (t.isMemberExpression(tag)) {
      const parts = []; let cur = tag;
      while (t.isMemberExpression(cur)) { parts.unshift(t.isIdentifier(cur.property) ? cur.property.name : 'x'); cur = cur.object; }
      if (t.isIdentifier(cur)) parts.unshift(cur.name);
      if (parts.length === 2 && parts[1] === 'A' && iconIdents.has(parts[0])) return { nameNode: t.jsxIdentifier(parts[0]) };
      if (parts.length === 3 && parts[1] === 'P' && parts[0] === 'motion' && MOTION_TAGS.has(parts[2]))
        return { nameNode: t.jsxMemberExpression(t.jsxIdentifier('motion'), t.jsxIdentifier(parts[2])) };
      if (parts[parts.length - 1] === 'Fragment') return { fragment: true };
      let n = t.jsxIdentifier(parts[0]); for (let i = 1; i < parts.length; i++) n = t.jsxMemberExpression(n, t.jsxIdentifier(parts[i]));
      return { nameNode: n };
    }
    return { nameNode: t.jsxIdentifier('div') };
  }
  const RAW = new Set(['style', 'script']);
  const needsExpr = s => /[{}<>]/.test(s);
  function childNode(el, rawText) {
    if (t.isStringLiteral(el)) return (rawText || needsExpr(el.value)) ? t.jsxExpressionContainer(t.stringLiteral(el.value)) : t.jsxText(el.value);
    if (isJsxCall(el)) return convertJsxCall(el);
    return t.jsxExpressionContainer(el);
  }
  function childrenOf(o, rawText) {
    const cp = o.properties.find(p => t.isObjectProperty(p) && ((t.isIdentifier(p.key) && p.key.name === 'children') || (t.isStringLiteral(p.key) && p.key.value === 'children')));
    if (!cp) return [];
    const vals = t.isArrayExpression(cp.value) ? cp.value.elements : [cp.value];
    return vals.filter(Boolean).map(el => childNode(el, rawText));
  }
  function convertJsxCall(node) {
    const args = node.arguments;
    if (args.length < 2 || !t.isObjectExpression(args[1])) return t.jsxExpressionContainer(node);
    const { nameNode, fragment } = nameFromTag(args[0]);
    let rawText = t.isJSXIdentifier(nameNode) && RAW.has(nameNode.name);
    if (!rawText && t.isJSXIdentifier(nameNode) && nameNode.name === 'div') {
      const cp0 = args[1].properties.find(p => t.isObjectProperty(p) && (t.isIdentifier(p.key) ? p.key.name : p.key.value) === 'children');
      const txt = cp0 && t.isStringLiteral(cp0.value) ? cp0.value.value : '';
      const hasClass = args[1].properties.some(p => t.isObjectProperty(p) && (t.isIdentifier(p.key) ? p.key.name : p.key.value) === 'className');
      if (!hasClass && /::[-a-zA-Z]|@(keyframes|media)|scrollbar-width|^\s*[.#a-zA-Z][\w.\-#:\s]*\{/.test(txt)) { rawText = true; nameNode.name = 'style'; }
    }
    const attrs = buildAttrs(args[1]); const children = childrenOf(args[1], rawText);
    if (fragment) return t.jsxFragment(t.jsxOpeningFragment(), t.jsxClosingFragment(), children);
    return t.jsxElement(t.jsxOpeningElement(nameNode, attrs, children.length === 0), children.length === 0 ? null : t.jsxClosingElement(nameNode), children, children.length === 0);
  }
  traverse(ast, { CallExpression(p) { if (!isJsxCall(p.node)) return; const r = convertJsxCall(p.node); if (t.isJSXExpressionContainer(r)) return; p.replaceWith(r); } });
  traverse(ast, { JSXExpressionContainer(p) {
    if ((t.isJSXElement(p.node.expression) || t.isJSXFragment(p.node.expression)) && (p.parentPath.isJSXElement() || p.parentPath.isJSXFragment()))
      p.replaceWith(p.node.expression);
  } });
  traverse(ast, { MemberExpression(p) {
    const o = p.node.object, pr = p.node.property;
    if (t.isIdentifier(o) && iconIdents.has(o.name) && t.isIdentifier(pr) && pr.name === 'A') p.replaceWith(t.identifier(o.name));
  } });
  const resolve1 = n => { let c = n, g = 0; while (aliasRemap.has(c) && g++ < 10) c = aliasRemap.get(c); return c; };
  const renamePlan = new Map();
  for (const [exp, local] of Object.entries(exportMap)) {
    if (exp === 'default') continue;
    const real = resolve1(local);
    if (/^[a-z]$/.test(real) && /^[A-Z]/.test(exp)) renamePlan.set(real, exp);
  }
  if (renamePlan.size) traverse(ast, { Program(p) { for (const [o, n] of renamePlan) { const b = p.scope.getBinding(o); if (b) b.scope.rename(o, n); } } });
  const finalName = n => { const r = resolve1(n); return renamePlan.get(r) || r; };

  const code = generate(ast, { comments: false, compact: false, jsescOption: { minimal: true } }).code;
  const exportLines = [];
  for (const [name, local] of Object.entries(exportMap)) {
    if (name === 'default') continue;
    const fn = finalName(local);
    if (fn !== name) exportLines.push(`export { ${fn} as ${name} };`);
  }
  if (exportMap.default) exportLines.push(`export default ${finalName(exportMap.default)};`);
  return { code, exportMap, needInline: [...needInline], imports };
}

// ---- 扫出所有引用的模块 ----
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.isDirectory()) continue;
    if (e.name.endsWith('.tsx')) files.push(path.join(d, e.name));
  }
})(TSX);
for (const sub of ['blocks', 'components', 'app-ui']) {
  const d = path.join(TSX, sub);
  if (!fs.existsSync(d)) continue;
  for (const e of fs.readdirSync(d)) if (e.endsWith('.tsx')) files.push(path.join(d, e));
}

// ---- 递归收集所有需要的模块（含二级依赖）----
const needed = new Set();
const queue = [];
for (const f of files) {
  const t = fs.readFileSync(f, 'utf8');
  for (const m of t.matchAll(/__mod_(\d+)/g)) { if (!needed.has(m[1])) { needed.add(m[1]); queue.push(m[1]); } }
}
console.log('主文件数:', files.length, '| 一级模块:', needed.size);

// 先把全部模块反编译一遍，拿到 needInline 再决定还要哪些
const decompiled = new Map();
let guard = 0;
while (queue.length && guard++ < 5000) {
  const id = queue.shift();
  if (decompiled.has(id)) continue;
  const body = moduleIndex.get(id);
  if (!body) { decompiled.set(id, null); continue; }
  const r = decompilePlain(id, body);
  decompiled.set(id, (r && !r.error) ? r : null);
  if (r && !r.error) {
    for (const sub of r.needInline) {
      if (!needed.has(sub)) { needed.add(sub); queue.push(sub); }
    }
  }
}
console.log('递归后需要的内置模块:', needed.size);

// ---- 反编译每个辅助模块一次 ----
fs.rmSync(HELP, { recursive: true, force: true });
fs.mkdirSync(HELP, { recursive: true });
const helperInfo = new Map();
let okHelp = 0;
for (const id of needed) {
  const r = decompiled.get(id);
  if (!r) { helperInfo.set(id, null); continue; }
  const importLines = [];
  for (const [pk, names] of r.imports) {
    if (pk === 'react/jsx-runtime') continue;
    if (pk === 'react') importLines.push('import * as React from "react";');
    else if (pk === 'motion/react') importLines.push('import { motion, AnimatePresence } from "motion/react";');
    else if (pk === 'next/link') importLines.push('import Link from "next/link";');
    else if (pk === 'lucide-react') { const l = [...names].filter(n => n !== 'createLucideIcon').sort(); if (l.length) importLines.push(`import { ${l.join(', ')} } from "lucide-react";`); }
    else importLines.push(`import * as _ns_${pk.replace(/\W/g, '_')} from "${pk}";`);
  }
  // 从 module-body 里直接再抓一遍导出映射（比 exportMap 更全）
  const body = moduleIndex.get(id) || '';
  const fullExports = { ...r.exportMap };
  (function () {
    const mm2 = /\.d\([a-z],\{([\s\S]*?)\}\)/.exec(body);
    if (!mm2) return;
    for (const kv of mm2[1].split(',')) {
      const kv2 = /^\s*"?([A-Za-z0-9_$]+)"?\s*:\s*\(\)\s*=>\s*([A-Za-z0-9_$]+)\s*$/.exec(kv);
      if (kv2) fullExports[kv2[1]] = kv2[2];
    }
  })();

  const declared = new Set();
  for (const mm of r.code.matchAll(/(?:^|\n)\s*(?:function|const|let|var|class)\s+([A-Za-z_$][\w$]*)/g)) declared.add(mm[1]);
  for (const mm of r.code.matchAll(/(?:^|\n)\s*([A-Za-z_$][\w$]*)\s*=\s*(?:function|\()/g)) declared.add(mm[1]);

  const exportLines = [];
  const emitted = new Set();
  for (const [name, local] of Object.entries(fullExports)) {
    if (name === 'default' || !declared.has(local) || emitted.has(local)) continue;
    exportLines.push(`export { ${local} as ${name} };`);
    emitted.add(local);
  }
  if (fullExports.default && declared.has(fullExports.default) && !emitted.has(fullExports.default)) {
    exportLines.push(`export default ${fullExports.default};`);
    emitted.add(fullExports.default);
  }

  // 保证命名空间对象至少有个默认导出，供 __mod_N.xxx 使用
  if (!exportLines.length) {
    const anyName = [...declared][0];
    if (anyName) exportLines.push(`export { ${anyName} as default };`);
  }

  const txt = `/**\n * 内部辅助模块 ${id}（自动内联）\n * 被页面区块共享使用。\n */\n` +
    importLines.join('\n') + '\n\n' + r.code + '\n' + (exportLines.length ? '\n' + exportLines.join('\n') + '\n' : '');
  fs.writeFileSync(path.join(HELP, id + '.tsx'), txt, 'utf8');
  helperInfo.set(id, { exports: r.exportMap, needInline: r.needInline });
  okHelp++;
}
console.log('辅助文件已生成:', okHelp, '/', needed.size);

// ---- 主文件补 import ----
let patched = 0;
for (const f of files) {
  let t = fs.readFileSync(f, 'utf8');
  // 幂等：先清掉上次插入的辅助导入
  t = t.replace(/^import \* as __mod_\d+ from "[^"]*";\n?/gm, '');
  const used = [...new Set([...t.matchAll(/__mod_(\d+)/g)].map(m => m[1]))];
  if (!used.length) { fs.writeFileSync(f, t); continue; }
  const rel = path.relative(path.dirname(f), HELP).replace(/\\/g, '/');
  const lines = used.map(id => `import * as __mod_${id} from "${rel}/${id}";`);
  // 插到最后一条 import 之后（没有 import 就插在头部注释之后）
  const allImports = [...t.matchAll(/^import [^\n]*;$/gm)];
  let insertAt;
  if (allImports.length) insertAt = allImports[allImports.length - 1].index + allImports[allImports.length - 1][0].length + 1;
  else { const c = t.indexOf('*/'); insertAt = c >= 0 ? t.indexOf('\n', c) + 1 : 0; }
  t = t.slice(0, insertAt) + lines.join('\n') + '\n' + t.slice(insertAt);
  fs.writeFileSync(f, t);
  patched++;
}
console.log('主文件补 import:', patched);

// ---- 辅助文件自身也要补二级依赖的 import ----
let helpPatched = 0;
for (const f of fs.readdirSync(HELP).filter(x => x.endsWith('.tsx'))) {
  const p = path.join(HELP, f);
  let t = fs.readFileSync(p, 'utf8');
  t = t.replace(/^import \* as __mod_\d+ from "[^"]*";\n?/gm, '');
  const used = [...new Set([...t.matchAll(/__mod_(\d+)/g)].map(m => m[1]))];
  if (!used.length) { fs.writeFileSync(p, t); continue; }
  const lines = used.map(id => `import * as __mod_${id} from "./${id}";`);
  const allImports = [...t.matchAll(/^import [^\n]*;$/gm)];
  const insertAt = allImports.length
    ? allImports[allImports.length - 1].index + allImports[allImports.length - 1][0].length + 1
    : (() => { const c = t.indexOf('*/'); return c >= 0 ? t.indexOf('\n', c) + 1 : 0; })();
  t = t.slice(0, insertAt) + lines.join('\n') + '\n' + t.slice(insertAt);
  fs.writeFileSync(p, t);
  helpPatched++;
}
console.log('辅助文件补 import:', helpPatched);

fs.writeFileSync(path.join(ROOT, 'reactbits-re/helper-report.json'), JSON.stringify({
  needed: [...needed], ok: okHelp, patched, helpPatched,
}, null, 1));