/**
 * webpack 模块 → 干净 TSX 反编译器 v3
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

function decompile(modId, modBody) {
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
  try { ast = parser.parse(modBody.slice(start + 1, end), { sourceType: 'script', plugins: ['jsx'] }); }
  catch (e) { return { error: 'parse: ' + e.message.slice(0, 90) }; }

  const imports = new Map();
  const localIdents = new Map();
  const needInline = new Set();
  const addImport = (p, n) => { if (!imports.has(p)) imports.set(p, new Set()); if (n) imports.get(p).add(n); };

  function identFor(num) {
    if (localIdents.has(num)) return localIdents.get(num);
    let id;
    if (PKGS[num]) {
      const mod = PKGS[num].mod;
      if (mod === 'react/jsx-runtime') { addImport(mod); id = '_jsx'; }
      else if (mod === 'react') { addImport(mod); id = 'React'; }
      else if (mod === 'motion/react') { addImport(mod); id = 'motion'; }
      else if (mod === 'next/link') { addImport(mod); id = 'Link'; }
      else if (mod === 'lucide-react') { addImport(mod); id = 'createLucideIcon'; }
      else { addImport(mod); id = '__pkg_' + num; }
    } else if (ICONS[num]) { const nm = CAMEL(ICONS[num]); addImport('lucide-react', nm); id = nm; }
    else { id = `__mod_${num}`; needInline.add(num); }
    localIdents.set(num, id);
    return id;
  }

  // 1) webpack require → 标识符
  traverse(ast, {
    CallExpression(p) {
      const c = p.node.callee;
      if (t.isIdentifier(c, { name: reqArg }) && p.node.arguments.length === 1 && t.isNumericLiteral(p.node.arguments[0])) {
        p.replaceWith(t.identifier(identFor(String(p.node.arguments[0].value))));
      }
    },
  });

  // 2) jsx/jsxs 调用 → JSX
  const isJsxCall = node => {
    let last = (t.isSequenceExpression(node.callee) && node.callee.expressions.length === 2) ? node.callee.expressions[1] : node.callee;
    return t.isMemberExpression(last) && t.isIdentifier(last.property) && /^jsxs?$/.test(last.property.name);
  };

  function tagToJsx(node) {
    if (t.isStringLiteral(node)) return { nameNode: t.jsxIdentifier(node.value) };
    if (t.isIdentifier(node)) return { nameNode: t.jsxIdentifier(node.name) };
    if (t.isMemberExpression(node)) {
      const parts = [];
      let cur = node;
      while (t.isMemberExpression(cur)) { parts.unshift(t.isIdentifier(cur.property) ? cur.property.name : 'x'); cur = cur.object; }
      if (t.isIdentifier(cur)) parts.unshift(cur.name);

      if (parts.length === 3 && parts[1] === 'P' && parts[0] === 'motion' && MOTION_TAGS.has(parts[2])) {
        return { nameNode: t.jsxMemberExpression(t.jsxIdentifier('motion'), t.jsxIdentifier(parts[2])) };
      }
      if (parts[parts.length - 1] === 'Fragment') return { fragment: true };
      let n = t.jsxIdentifier(parts[0]);
      for (let i = 1; i < parts.length; i++) n = t.jsxMemberExpression(n, t.jsxIdentifier(parts[i]));
      return { nameNode: n };
    }
    return { nameNode: t.jsxIdentifier('Unknown') };
  }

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

  const buildChildren = propsObj => {
    const cp = propsObj.properties.find(p => t.isObjectProperty(p) &&
      ((t.isIdentifier(p.key) && p.key.name === 'children') || (t.isStringLiteral(p.key) && p.key.value === 'children')));
    if (!cp) return [];
    const vals = t.isArrayExpression(cp.value) ? cp.value.elements : [cp.value];
    return vals.filter(Boolean).map(el => t.isStringLiteral(el) ? t.jsxText(el.value) : t.jsxExpressionContainer(el));
  };

  // 单子节点去掉多余大括号：{<X/>} → <X/>
  const unwrap = children => {
    if (children.length === 1 && t.isJSXExpressionContainer(children[0]) && t.isJSXElement(children[0].expression)) {
      return [children[0].expression];
    }
    return children;
  };

  traverse(ast, {
    CallExpression(p) {
      if (!isJsxCall(p.node)) return;
      const args = p.node.arguments;
      if (args.length < 2 || !t.isObjectExpression(args[1])) return;
      const { nameNode, fragment } = tagToJsx(args[0]);
      const attrs = buildAttrs(args[1]);
      const children = unwrap(buildChildren(args[1]));
      if (fragment) { p.replaceWith(t.jsxFragment(t.jsxOpeningFragment(), t.jsxClosingFragment(), children)); return; }
      p.replaceWith(t.jsxElement(
        t.jsxOpeningElement(nameNode, attrs, children.length === 0),
        children.length === 0 ? null : t.jsxClosingElement(nameNode),
        children, children.length === 0
      ));
    },
  });

  // 3) 删 webpack 样板（含逗号表达式里的）
  const isBoilerplate = call => {
    if (!t.isCallExpression(call) || !t.isMemberExpression(call.callee)) return false;
    const o = call.callee.object, pr = call.callee.property;
    return t.isIdentifier(o) && t.isIdentifier(pr) && (pr.name === 'r' || pr.name === 'd');
  };
  traverse(ast, {
    ExpressionStatement(p) {
      const e = p.node.expression;
      if (isBoilerplate(e)) { p.remove(); return; }
      if (t.isSequenceExpression(e)) {
        e.expressions = e.expressions.filter(x => !isBoilerplate(x));
        if (e.expressions.length === 0) p.remove();
        else if (e.expressions.length === 1) p.node.expression = e.expressions[0];
      }
    },
  });

  // 4) 内联别名：var l = motion  → 所有 l 换成 motion，删掉声明
  traverse(ast, {
    VariableDeclarator(p) {
      const id = p.node.id, init = p.node.init;
      if (!t.isIdentifier(id) || !t.isIdentifier(init)) return;
      if (/^__/.test(init.name)) { p.remove(); return; }
      const binding = p.scope.getBinding(id.name);
      if (!binding) return;
      let ok = true;
      for (const ref of binding.referencePaths) {
        if (!ref.isIdentifier()) { ok = false; break; }
        if (ref.parentPath.isJSXAttribute() || ref.parentPath.isJSXOpeningElement()) { ok = false; break; }
      }
      if (!ok) return;
      for (const ref of binding.referencePaths) ref.replaceWith(t.identifier(init.name));
      p.remove();
    },
  });

  const code = generate(ast, { comments: false, compact: false, jsescOption: { minimal: true } }).code;

  const importLines = [];
  for (const [pk, names] of imports) {
    if (pk === 'react/jsx-runtime') continue; // 已全部转成 JSX，不需要
    if (pk === 'react') importLines.push('import * as React from "react";');
    else if (pk === 'motion/react') importLines.push('import { motion, AnimatePresence } from "motion/react";');
    else if (pk === 'next/link') importLines.push('import Link from "next/link";');
    else if (pk === 'lucide-react') {
      const list = [...names].filter(n => n !== 'createLucideIcon').sort();
      if (list.length) importLines.push(`import { ${list.join(', ')} } from "lucide-react";`);
    } else importLines.push(`import * as _ns_${pk.replace(/\W/g, '_')} from "${pk}";`);
  }

  return { imports: importLines, code, needInline: [...needInline] };
}

module.exports = { decompile };

if (require.main === module) {
  const src = fs.readFileSync(process.argv[3], 'utf8');
  const modId = process.argv[2];
  const i = src.search(new RegExp('\\{?' + modId + ':\\([a-z],[a-z],[a-z]\\)=>\\{'));
  if (i < 0) { console.error('not found'); process.exit(1); }
  let depth = 0, j = src.indexOf('{', src.indexOf('=>', i)), end = -1;
  for (let k = j; k < src.length; k++) { if (src[k] === '{') depth++; else if (src[k] === '}') { depth--; if (depth === 0) { end = k; break; } } }
  const r = decompile(modId, src.slice(i, end + 1));
  if (!r || r.error) { console.error(r?.error || 'FAILED'); process.exit(1); }
  console.log(r.imports.join('\n') + '\n\n' + r.code);
  if (r.needInline.length) console.error('\n/// 需要内联:', r.needInline.join(', '));
}