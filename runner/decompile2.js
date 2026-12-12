/**
 * webpack 模块 → 干净 TSX 反编译器 v2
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

/** motion 的成员访问：X.P.div -> motion.div */
const MOTION_MEMBERS = new Set(['div','span','p','a','section','article','header','footer','nav','main','ul','ol','li','h1','h2','h3','h4','h5','h6','button','input','textarea','form','label','img','svg','path','circle','rect','g','line','canvas','video','table','tbody','thead','tr','td','th','figure','figcaption','blockquote','code','pre','strong','em','small','time','aside','dl','dt','dd','hr','br','select','option','details','summary']);

function decompile(modId, modBody) {
  const wrapMatch = /^\{?(\d+):\(([a-z]),\s*([a-z]),\s*([a-z])(?:,[a-z])?\)=>\{/.exec(modBody);
  if (!wrapMatch) return null;
  const reqArg = wrapMatch[4];   // 第三个参数是 webpack require

  let depth = 0, start = modBody.indexOf('{', modBody.indexOf('=>'));
  let end = -1;
  for (let i = start; i < modBody.length; i++) {
    if (modBody[i] === '{') depth++;
    else if (modBody[i] === '}') { depth--; if (depth === 0) { end = i; break; } }
  }
  if (end < 0) return null;
  let body = modBody.slice(start + 1, end);

  let ast;
  try { ast = parser.parse(body, { sourceType: 'script', plugins: ['jsx'] }); }
  catch (e) { return { error: 'parse: ' + e.message.slice(0, 80) }; }

  const imports = new Map();   // path -> Set(names)
  const localIdents = new Map(); // moduleId -> ident
  const needInline = new Set();
  const renames = new Map();   // 原标识符 -> 新标识符

  const addImport = (p, name) => {
    if (!imports.has(p)) imports.set(p, new Set());
    if (name) imports.get(p).add(name);
  };

  function identFor(numStr) {
    if (localIdents.has(numStr)) return localIdents.get(numStr);
    let ident;
    if (PKGS[numStr]) {
      const mod = PKGS[numStr].mod;
      if (mod === 'react/jsx-runtime') { addImport(mod); ident = '_jsx'; }
      else if (mod === 'react') { addImport(mod); ident = 'React'; }
      else if (mod === 'motion/react') { addImport(mod); ident = 'motion'; }
      else if (mod === 'next/link') { addImport(mod); ident = 'Link'; }
      else if (mod === 'lucide-react') { addImport(mod); ident = 'createLucideIcon'; }
      else { addImport(mod); ident = '__pkg_' + numStr; }
    } else if (ICONS[numStr]) {
      const name = CAMEL(ICONS[numStr]);
      addImport('lucide-react', name);
      ident = name;
    } else {
      ident = `__mod_${numStr}`;
      needInline.add(numStr);
    }
    localIdents.set(numStr, ident);
    return ident;
  }

  // ---- 1. a(N) → 标识符 ----
  traverse(ast, {
    CallExpression(p) {
      const c = p.node.callee;
      if (t.isIdentifier(c, { name: reqArg }) && p.node.arguments.length === 1 && t.isNumericLiteral(p.node.arguments[0])) {
        p.replaceWith(t.identifier(identFor(String(p.node.arguments[0].value))));
      }
    },
  });

  // ---- 2. jsx/jsxs 调用 → JSX ----
  const isJsxCall = node => {
    const c = node.callee;
    let last = null;
    if (t.isSequenceExpression(c) && c.expressions.length === 2) last = c.expressions[1];
    else last = c;
    return t.isMemberExpression(last) && t.isIdentifier(last.property) && /^jsxs?$/.test(last.property.name);
  };

  /** 把 tag 表达式转成 JSX 名称；返回 {nameNode, isFragment} */
  function tagToJsx(node) {
    if (t.isStringLiteral(node)) return { nameNode: t.jsxIdentifier(node.value), isFragment: false };
    if (t.isIdentifier(node)) return { nameNode: t.jsxIdentifier(node.name), isFragment: false };

    if (t.isMemberExpression(node)) {
      // 收集成员链
      const parts = [];
      let cur = node;
      while (t.isMemberExpression(cur)) { parts.unshift(t.isIdentifier(cur.property) ? cur.property.name : 'x'); cur = cur.object; }
      if (t.isIdentifier(cur)) parts.unshift(cur.name);

      // motion 的 .P.div → motion.div
      const pIdx = parts.indexOf('P');
      if (pIdx === 1 && parts[0] === 'motion' && MOTION_MEMBERS.has(parts[2])) {
        return { nameNode: t.jsxMemberExpression(t.jsxIdentifier('motion'), t.jsxIdentifier(parts[2])), isFragment: false };
      }
      if (parts.length >= 2 && parts[parts.length - 1] === 'Fragment') return { isFragment: true };

      // 其它成员链
      let n = t.jsxIdentifier(parts[0]);
      for (let i = 1; i < parts.length; i++) n = t.jsxMemberExpression(n, t.jsxIdentifier(parts[i]));
      return { nameNode: n, isFragment: false };
    }
    return { nameNode: t.jsxIdentifier('Unknown'), isFragment: false };
  }

  function buildAttrs(propsObj) {
    const attrs = [];
    for (const prop of propsObj.properties) {
      if (t.isSpreadElement(prop)) { attrs.push(t.jsxSpreadAttribute(prop.argument)); continue; }
      if (!t.isObjectProperty(prop)) continue;
      const key = t.isIdentifier(prop.key) ? prop.key.name : (t.isStringLiteral(prop.key) ? prop.key.value : null);
      if (!key || key === 'children') continue;
      if (t.isBooleanLiteral(prop.value) && prop.value.value === true) { attrs.push(t.jsxAttribute(t.jsxIdentifier(key), null)); continue; }
      const val = t.isStringLiteral(prop.value) ? prop.value : t.jsxExpressionContainer(prop.value);
      attrs.push(t.jsxAttribute(t.jsxIdentifier(key), val));
    }
    return attrs;
  }

  function buildChildren(propsObj) {
    const cp = propsObj.properties.find(p =>
      t.isObjectProperty(p) && ((t.isIdentifier(p.key) && p.key.name === 'children') || (t.isStringLiteral(p.key) && p.key.value === 'children')));
    if (!cp) return [];
    const vals = t.isArrayExpression(cp.value) ? cp.value.elements : [cp.value];
    return vals.filter(Boolean).map(el => t.isStringLiteral(el) ? t.jsxText(el.value) : t.jsxExpressionContainer(el));
  }

  traverse(ast, {
    CallExpression(p) {
      if (!isJsxCall(p.node)) return;
      const args = p.node.arguments;
      if (args.length < 2) return;
      const propsNode = args[1];
      if (!t.isObjectExpression(propsNode)) return;

      const { nameNode, isFragment } = tagToJsx(args[0]);
      const attrs = buildAttrs(propsNode);
      const children = buildChildren(propsNode);

      if (isFragment) { p.replaceWith(t.jsxFragment(t.jsxOpeningFragment(), t.jsxClosingFragment(), children)); return; }

      const opening = t.jsxOpeningElement(nameNode, attrs, children.length === 0);
      const closing = children.length === 0 ? null : t.jsxClosingElement(nameNode);
      p.replaceWith(t.jsxElement(opening, closing, children, children.length === 0));
    },
  });

  // ---- 3. 去掉 webpack 样板 ----
  traverse(ast, {
    ExpressionStatement(p) {
      const e = p.node.expression;
      if (t.isCallExpression(e) && t.isMemberExpression(e.callee)) {
        const o = e.callee.object, pr = e.callee.property;
        if (t.isIdentifier(o) && t.isIdentifier(pr) && (pr.name === 'r' || pr.name === 'd')) {
          // a.r(t) 或 a.d(t,{...}) 删除
          if (t.isIdentifier(o, { name: reqArg }) || /^__/.test(o.name)) { p.remove(); return; }
        }
      }
    },
  });

  // ---- 4. 删除 var x = __mod_NNN 这类占位声明 ----
  traverse(ast, {
    VariableDeclarator(p) {
      if (t.isIdentifier(p.node.init) && /^__/.test(p.node.init.name)) p.remove();
    },
  });

  const code = generate(ast, { comments: false, compact: false, jsescOption: { minimal: true }, retainLines: false }).code;

  const lines = [];
  for (const [pk, names] of imports) {
    if (pk === 'react/jsx-runtime') lines.push('import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";');
    else if (pk === 'react') lines.push('import * as React from "react";');
    else if (pk === 'motion/react') lines.push('import { motion, AnimatePresence } from "motion/react";');
    else if (pk === 'next/link') lines.push('import Link from "next/link";');
    else if (pk === 'lucide-react') {
      const list = [...names].filter(n => n !== 'createLucideIcon').sort();
      if (list.length) lines.push(`import { ${list.join(', ')} } from "lucide-react";`);
    } else lines.push(`import * as _ns_${pk.replace(/\W/g, '_')} from "${pk}";`);
  }

  return { imports: lines, code, needInline: [...needInline] };
}

module.exports = { decompile };

if (require.main === module) {
  const modId = process.argv[2];
  const file = process.argv[3];
  const src = fs.readFileSync(file, 'utf8');
  const i = src.search(new RegExp('\\{?' + modId + ':\\([a-z],[a-z],[a-z]\\)=>\\{'));
  if (i < 0) { console.error('module not found'); process.exit(1); }
  let depth = 0, j = src.indexOf('{', src.indexOf('=>', i));
  let end = -1;
  for (let k = j; k < src.length; k++) {
    if (src[k] === '{') depth++;
    else if (src[k] === '}') { depth--; if (depth === 0) { end = k; break; } }
  }
  const r = decompile(modId, src.slice(i, end + 1));
  if (!r) { console.error('FAILED'); process.exit(1); }
  console.log(r.imports.join('\n') + '\n\n' + r.code);
  if (r.needInline?.length) console.error('\n/// 需要内联:', r.needInline.join(', '));
}