/**
 * webpack 模块 → 干净 TSX 反编译器 v7（最终版，带重命名）
 */
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');
const fs = require('fs');
const path = require('path');

const IDX = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'module-index.json'), 'utf8'));
const ICONS = IDX.icons;
const PKGS = IDX.packages;
const CAMEL = s => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^([a-z])/, (_, c) => c.toUpperCase());
const MOTION_TAGS = new Set(['div','span','p','a','section','article','header','footer','nav','main','ul','ol','li','h1','h2','h3','h4','h5','h6','button','input','textarea','form','label','img','svg','path','circle','rect','g','line','canvas','video','table','tbody','thead','tr','td','th','figure','figcaption','blockquote','code','pre','strong','em','small','time','aside','dl','dt','dd','hr','br','select','option','details','summary']);
const BUILTIN = new Set(['React','motion','Link','AnimatePresence','_jsx','_jsxs','Fragment','Math','Object','Array','JSON','String','Number','Boolean','Date','console','window','document','undefined','null','true','false','parseInt','parseFloat','isNaN','Infinity','NaN','Set','Map','Promise','Error','Symbol','RegExp','Function','URL','URLSearchParams','performance','requestAnimationFrame','cancelAnimationFrame','setTimeout','setInterval','clearTimeout','clearInterval','Image','Audio','Blob','File','FormData','Intl']);

function decompile(modId, modBody, opts = {}) {
  const wrap = /^\{?(\d+):\(([a-z]),\s*([a-z]),\s*([a-z])(?:,[a-z])?\)=>\{/.exec(modBody);
  if (!wrap) return null;
  const reqArg = wrap[4];

  let depth = 0, start = modBody.indexOf('{', modBody.indexOf('=>')), end = -1;
  for (let i = start; i < modBody.length; i++) {
    if (modBody[i] === '{') depth++;
    else if (modBody[i] === '}') { depth--; if (depth === 0) { end = i; break; } }
  }
  if (end < 0) return null;

  let ast;
  try { ast = parser.parse(modBody.slice(start + 1, end), { sourceType: 'script', plugins: ['jsx', 'typescript'] }); }
  catch (e) { return { error: 'parse: ' + e.message.slice(0, 90) }; }

  const imports = new Map();
  const localIdents = new Map();
  const needInline = new Set();
  const exportMap = {};
  const iconIdents = new Set();
  const aliasRemap = new Map();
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
    localIdents.set(num, id);
    return id;
  };

  // 0. 导出映射
  (function () {
    const re = new RegExp(reqArg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\.d\\([a-z],\\{([^}]*)\\}\\)', 'g');
    let m;
    while ((m = re.exec(modBody))) {
      for (const kv of m[1].split(',')) {
        const mm = /^"?([A-Za-z0-9_$]+)"?:\(\)=>([A-Za-z0-9_$]+)$/.exec(kv.trim());
        if (mm) exportMap[mm[1]] = mm[2];
      }
    }
  })();

  // 1. require → 标识符
  traverse(ast, {
    CallExpression(p) {
      const c = p.node.callee;
      if (t.isIdentifier(c, { name: reqArg }) && p.node.arguments.length === 1 && t.isNumericLiteral(p.node.arguments[0])) {
        p.replaceWith(t.identifier(identFor(String(p.node.arguments[0].value))));
      }
    },
  });

  // 2. 别名内联
  traverse(ast, {
    VariableDeclarator(p) {
      const id = p.node.id, init = p.node.init;
      if (!t.isIdentifier(id)) return;
      if (t.isIdentifier(init) && /^__/.test(init.name)) { p.remove(); return; }
      if (!t.isIdentifier(init)) return;
      const binding = p.scope.getBinding(id.name);
      if (!binding) return;
      aliasRemap.set(id.name, init.name);
      for (const ref of binding.referencePaths) ref.replaceWith(t.identifier(init.name));
      p.remove();
    },
  });

  // 3. 删样板
  const isBoiler = call => t.isCallExpression(call) && t.isMemberExpression(call.callee) &&
    t.isIdentifier(call.callee.object) && t.isIdentifier(call.callee.property) &&
    (call.callee.property.name === 'r' || call.callee.property.name === 'd');
  traverse(ast, {
    ExpressionStatement(p) {
      const e = p.node.expression;
      if (isBoiler(e)) { p.remove(); return; }
      if (t.isSequenceExpression(e)) {
        e.expressions = e.expressions.filter(x => !isBoiler(x));
        if (!e.expressions.length) p.remove();
        else if (e.expressions.length === 1) p.node.expression = e.expressions[0];
      }
    },
  });

  // 4. JSX
  const isJsxCall = node => {
    const last = (t.isSequenceExpression(node.callee) && node.callee.expressions.length === 2) ? node.callee.expressions[1] : node.callee;
    return t.isMemberExpression(last) && t.isIdentifier(last.property) && /^jsxs?$/.test(last.property.name);
  };
  const buildAttrs = propsObj => {
    const out = [];
    for (const pr of propsObj.properties) {
      if (t.isSpreadElement(pr)) { out.push(t.jsxSpreadAttribute(pr.argument)); continue; }
      if (!t.isObjectProperty(pr)) continue;
      const k = t.isIdentifier(pr.key) ? pr.key.name : (t.isStringLiteral(pr.key) ? pr.key.value : null);
      if (!k || k === 'children') continue;
      if (t.isBooleanLiteral(pr.value, { value: true })) { out.push(t.jsxAttribute(t.jsxIdentifier(k), null)); continue; }
      out.push(t.jsxAttribute(t.jsxIdentifier(k), t.isStringLiteral(pr.value) ? pr.value : t.jsxExpressionContainer(pr.value)));
    }
    return out;
  };
  function nameFromTag(tag) {
    if (t.isStringLiteral(tag)) return { nameNode: t.jsxIdentifier(tag.value) };
    if (t.isIdentifier(tag)) return { nameNode: t.jsxIdentifier(tag.name) };
    if (t.isMemberExpression(tag)) {
      const parts = [];
      let cur = tag;
      while (t.isMemberExpression(cur)) { parts.unshift(t.isIdentifier(cur.property) ? cur.property.name : 'x'); cur = cur.object; }
      if (t.isIdentifier(cur)) parts.unshift(cur.name);
      if (parts.length === 2 && parts[1] === 'A' && iconIdents.has(parts[0])) return { nameNode: t.jsxIdentifier(parts[0]) };
      if (parts.length === 3 && parts[1] === 'P' && parts[0] === 'motion' && MOTION_TAGS.has(parts[2]))
        return { nameNode: t.jsxMemberExpression(t.jsxIdentifier('motion'), t.jsxIdentifier(parts[2])) };
      if (parts[parts.length - 1] === 'Fragment') return { fragment: true };
      let n = t.jsxIdentifier(parts[0]);
      for (let i = 1; i < parts.length; i++) n = t.jsxMemberExpression(n, t.jsxIdentifier(parts[i]));
      return { nameNode: n };
    }
    return { nameNode: t.jsxIdentifier('Unknown') };
  }
  function childNode(el) {
    if (t.isStringLiteral(el)) return t.jsxText(el.value);
    if (isJsxCall(el)) return convertJsxCall(el);
    return t.jsxExpressionContainer(el);
  }
  function childrenOf(propsObj) {
    const cp = propsObj.properties.find(p => t.isObjectProperty(p) &&
      ((t.isIdentifier(p.key) && p.key.name === 'children') || (t.isStringLiteral(p.key) && p.key.value === 'children')));
    if (!cp) return [];
    const vals = t.isArrayExpression(cp.value) ? cp.value.elements : [cp.value];
    return vals.filter(Boolean).map(childNode);
  }
  function convertJsxCall(node) {
    const args = node.arguments;
    if (args.length < 2 || !t.isObjectExpression(args[1])) return t.jsxExpressionContainer(node);
    const { nameNode, fragment } = nameFromTag(args[0]);
    const attrs = buildAttrs(args[1]);
    const children = childrenOf(args[1]);
    if (fragment) return t.jsxFragment(t.jsxOpeningFragment(), t.jsxClosingFragment(), children);
    return t.jsxElement(
      t.jsxOpeningElement(nameNode, attrs, children.length === 0),
      children.length === 0 ? null : t.jsxClosingElement(nameNode),
      children, children.length === 0
    );
  }
  traverse(ast, {
    CallExpression(p) {
      if (!isJsxCall(p.node)) return;
      const repl = convertJsxCall(p.node);
      if (t.isJSXExpressionContainer(repl)) return;
      p.replaceWith(repl);
    },
  });

  // 5. 单子节点去括号
  traverse(ast, {
    JSXExpressionContainer(p) {
      if ((t.isJSXElement(p.node.expression) || t.isJSXFragment(p.node.expression)) &&
          (p.parentPath.isJSXElement() || p.parentPath.isJSXFragment())) {
        p.replaceWith(p.node.expression);
      }
    },
  });

  // 6. 重命名：把压缩名换成导出名
  const resolveName = n => { let cur = n, g = 0; while (aliasRemap.has(cur) && g++ < 10) cur = aliasRemap.get(cur); return cur; };
  const renamePlan = new Map();  // old -> new
  for (const [exp, local] of Object.entries(exportMap)) {
    const real = resolveName(local);
    if (exp === 'default') continue;
    if (real.length <= 2 && /^[a-z]$/.test(real) && /^[A-Z]/.test(exp)) renamePlan.set(real, exp);
  }
  if (renamePlan.size) {
    traverse(ast, {
      Program(p) {
        for (const [oldN, newN] of renamePlan) {
          const b = p.scope.getBinding(oldN);
          if (!b) continue;
          if ([...renamePlan.values()].includes(oldN)) continue;
          b.scope.rename(oldN, newN);
        }
      },
    });
    for (const [o, n] of renamePlan) {
      for (const [k, v] of Object.entries(exportMap)) if (v === o) exportMap[k] = n;
      if (aliasRemap.get(o)) aliasRemap.set(o, n);
    }
  }

  const code = generate(ast, { comments: false, compact: false, jsescOption: { minimal: true } }).code;
  const resolve2 = n => { let cur = n, g = 0; while (aliasRemap.has(cur) && g++ < 10) cur = aliasRemap.get(cur); return cur; };

  const exportLines = [];
  for (const [name, local] of Object.entries(exportMap)) {
    if (name === 'default') continue;
    exportLines.push(`export { ${resolve2(local)} as ${name} };`);
  }
  if (exportMap.default) exportLines.push(`export default ${resolve2(exportMap.default)};`);

  const importLines = [];
  for (const [pk, names] of imports) {
    if (pk === 'react/jsx-runtime') continue;
    if (pk === 'react') importLines.push('import * as React from "react";');
    else if (pk === 'motion/react') importLines.push('import { motion, AnimatePresence } from "motion/react";');
    else if (pk === 'next/link') importLines.push('import Link from "next/link";');
    else if (pk === 'lucide-react') {
      const list = [...names].filter(n => n !== 'createLucideIcon').sort();
      if (list.length) importLines.push(`import { ${list.join(', ')} } from "lucide-react";`);
    } else importLines.push(`import * as _ns_${pk.replace(/\W/g, '_')} from "${pk}";`);
  }

  return { imports: importLines, exports: exportLines, code, needInline: [...needInline], exportMap };
}

module.exports = { decompile };

if (require.main === module) {
  const src = fs.readFileSync(process.argv[3], 'utf8');
  const modId = process.argv[2];
  const i = src.indexOf(modId + ':(');
  if (i < 0) { console.error('not found'); process.exit(1); }
  let depth = 0, j = src.indexOf('{', src.indexOf('=>', i)), end = -1;
  for (let k = j; k < src.length; k++) { if (src[k] === '{') depth++; else if (src[k] === '}') { depth--; if (depth === 0) { end = k; break; } } }
  const r = decompile(modId, src.slice(i, end + 1));
  if (!r || r.error) { console.error(r?.error || 'FAILED'); process.exit(1); }
  console.log(r.imports.join('\n') + '\n\n' + r.code + '\n\n' + r.exports.join('\n'));
  if (r.needInline.length) console.error('\n/// 需要内联:', r.needInline.join(', '));
}