/**
 * webpack 模块 → 干净 TSX 反编译器
 *
 * 输入：webpack 打包后的模块体 `12345:(e,t,a)=>{...}`
 * 输出：可读的 .tsx 源码
 *
 * 处理的模式：
 *   a(95155)                        → react/jsx-runtime
 *   a(12115)                        → react
 *   a(39551)                        → motion/react
 *   a(N) where N 是 lucide 图标模块   → import { IconName } from "lucide-react"
 *   a(N) where N 是本地模块           → 内联进来
 *   (0,x.jsx)(tag,{...})            → JSX
 *   (0,x.jsxs)(tag,{children:[...]}) → JSX
 *   (0,x.jsx)(x.Fragment,{...})     → <>
 */
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');
const fs = require('fs');
const path = require('path');

const IDX = JSON.parse(fs.readFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/module-index.json', 'utf8'));
const ICONS = IDX.icons;           // moduleId -> icon-name
const DEFINED = new Set(IDX.definedIds);
const PKGS = IDX.packages;

const CAMEL = s => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^([a-z])/, (_, c) => c.toUpperCase());

/**
 * 把 webpack 模块体转成 { imports, body, deps }
 */
function decompileModule(modId, modBody, options = {}) {
  const imports = new Map();  // importPath -> Set of names (or 'default'/'*')
  const locals = new Map();   // moduleId -> localIdent
  const inlined = [];         // 需要内联的本地模块

  // 剥掉外层包装 `ID:(a,b,c)=>{ ... }`
  const wrapMatch = /^\{?(\d+):\(([a-z]),([a-z]),([a-z])(?:,[a-z])?\)=>\{/.exec(modBody);
  if (!wrapMatch) return null;
  const [x, id, reqArg] = [wrapMatch[0], wrapMatch[1], wrapMatch[3]];

  // 找到匹配的收尾
  let depth = 0, start = modBody.indexOf('{', modBody.indexOf('=>'));
  let end = -1;
  for (let i = start; i < modBody.length; i++) {
    if (modBody[i] === '{') depth++;
    else if (modBody[i] === '}') { depth--; if (depth === 0) { end = i; break; } }
  }
  if (end < 0) return null;
  let body = modBody.slice(start + 1, end);

  // 解析
  let ast;
  try {
    ast = parser.parse(body, { sourceType: 'script', plugins: ['jsx'] });
  } catch {
    try { ast = parser.parse('{' + body + '}', { sourceType: 'script' }); } catch { return null; }
  }

  const addImport = (p, name) => {
    if (!imports.has(p)) imports.set(p, new Set());
    if (name) imports.get(p).add(name);
  };

  // 记录 a(N) 调用 → 决定用什么标识符
  function resolveRequire(numStr) {
    if (locals.has(numStr)) return locals.get(numStr);
    let ident;
    if (PKGS[numStr]) {
      const p = PKGS[numStr];
      const mod = p.mod;
      addImport(mod, null);
      ident = `__${mod.replace(/[^a-zA-Z0-9]/g, '_')}`;
      if (mod === 'react/jsx-runtime') ident = '_jsx';
      else if (mod === 'react') ident = 'React';
      else if (mod === 'motion/react') ident = 'motion';
      else if (mod === 'next/link') ident = 'Link';
      else if (mod === 'lucide-react') ident = 'createLucideIcon';
    } else if (ICONS[numStr]) {
      const iconName = CAMEL(ICONS[numStr]);
      addImport('lucide-react', iconName);
      ident = iconName;
    } else {
      // 未知模块：先占位，后面按需内联
      ident = `__mod_${numStr}`;
      inlined.push(numStr);
    }
    locals.set(numStr, ident);
    return ident;
  }

  // ---- 变换 1：a(N) → 标识符 ----
  traverse(ast, {
    CallExpression(p) {
      const c = p.node.callee;
      if (t.isIdentifier(c) && c.name === reqArg && p.node.arguments.length === 1) {
        const arg = p.node.arguments[0];
        if (t.isNumericLiteral(arg)) {
          const ident = resolveRequire(String(arg.value));
          p.replaceWith(t.identifier(ident));
        }
      }
    },
  });

  // ---- 变换 2：(0,X.jsx)(tag, props) → JSX ----
  const isJsxCall = node => {
    const c = node.callee;
    // 形式 A: (0, x.jsx)(...)
    if (t.isSequenceExpression(c) && c.expressions.length === 2) {
      const [, last] = c.expressions;
      if (t.isMemberExpression(last) && t.isIdentifier(last.property) && /^jsxs?$/.test(last.property.name)) return true;
    }
    // 形式 B: x.jsx(...)
    if (t.isMemberExpression(c) && t.isIdentifier(c.property) && /^jsxs?$/.test(c.property.name)) return true;
    return false;
  };

  function propsToAttributes(propsObj) {
    const attrs = [];
    for (const prop of propsObj.properties) {
      if (t.isSpreadElement(prop)) {
        attrs.push(t.jsxSpreadAttribute(prop.argument));
        continue;
      }
      if (!t.isObjectProperty(prop)) continue;
      const key = t.isIdentifier(prop.key) ? prop.key.name : (t.isStringLiteral(prop.key) ? prop.key.value : null);
      if (!key || key === 'children') continue;
      let val;
      if (t.isStringLiteral(prop.value)) val = prop.value;
      else if (t.isBooleanLiteral(prop.value) && prop.value.value === true) { attrs.push(t.jsxAttribute(t.jsxIdentifier(key), null)); continue; }
      else val = t.jsxExpressionContainer(prop.value);
      attrs.push(t.jsxAttribute(t.jsxIdentifier(key), val));
    }
    return attrs;
  }

  function childrenFrom(propsObj) {
    const childProp = propsObj.properties.find(
      p => t.isObjectProperty(p) && ((t.isIdentifier(p.key) && p.key.name === 'children') || (t.isStringLiteral(p.key) && p.key.value === 'children'))
    );
    if (!childProp) return [];
    const v = childProp.value;
    const arr = t.isArrayExpression(v) ? v.elements : [v];
    return arr.filter(Boolean).map(el => {
      if (t.isStringLiteral(el)) return t.jsxText(el.value);
      return t.jsxExpressionContainer(el);
    });
  }

  function propsObjectOf(node) {
    const a = node.arguments[1];
    if (!a) return null;
    if (t.isObjectExpression(a)) return a;
    return null;
  }

  traverse(ast, {
    CallExpression(p) {
      if (!isJsxCall(p.node)) return;
      const args = p.node.arguments;
      if (args.length < 2) return;
      const tag = args[0];
      const propsObj = propsObjectOf(p.node);
      if (!propsObj) return;

      const attrs = propsToAttributes(propsObj);
      const children = childrenFrom(propsObj);

      let nameNode;
      if (t.isStringLiteral(tag)) nameNode = t.jsxIdentifier(tag.value);
      else if (t.isIdentifier(tag)) nameNode = t.jsxIdentifier(tag.name);
      else if (t.isMemberExpression(tag) && t.isIdentifier(tag.property) && tag.property.name === 'Fragment') {
        // Fragment → <>
        p.replaceWith(t.jsxFragment(t.jsxOpeningFragment(), t.jsxClosingFragment(), children));
        return;
      } else if (t.isMemberExpression(tag)) {
        // x.Something
        nameNode = t.jsxMemberExpression(
          t.jsxIdentifier(t.isIdentifier(tag.object) ? tag.object.name : 'X'),
          t.jsxIdentifier(tag.property.name)
        );
      } else {
        nameNode = t.jsxIdentifier('Unknown');
      }

      const opening = t.jsxOpeningElement(nameNode, attrs, children.length === 0);
      const closing = children.length === 0 ? null : t.jsxClosingElement(nameNode);
      p.replaceWith(t.jsxElement(opening, closing, children, children.length === 0));
    },
  });

  // ---- 生成 ----
  const out = generate(ast, { comments: false, compact: false, jsescOption: { minimal: true } }).code;

  // 组装 import 语句
  const importLines = [];
  for (const [p, names] of imports) {
    if (p === 'react/jsx-runtime') importLines.push(`import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";`);
    else if (p === 'react') importLines.push(`import * as React from "react";`);
    else if (p === 'motion/react') importLines.push(`import { motion, AnimatePresence } from "motion/react";`);
    else if (p === 'next/link') importLines.push(`import Link from "next/link";`);
    else if (p === 'lucide-react') {
      const list = [...names].sort();
      if (list.length) importLines.push(`import { ${list.join(', ')} } from "lucide-react";`);
      else importLines.push(`import { createLucideIcon } from "lucide-react";`);
    } else {
      importLines.push(`import ${[...names].join(', ') || '* as _ns'} from "${p}";`);
    }
  }

  return { imports: importLines, code: out, inlined: [...new Set(inlined)] };
}

module.exports = { decompileModule, ICONS, DEFINED, PKGS };

// ---- 直接运行时：转换单个模块做验证 ----
if (require.main === module) {
  const modId = process.argv[2];
  const file = process.argv[3];
  const src = fs.readFileSync(file, 'utf8');
  const re = new RegExp('\\{?' + modId + ':\\([a-z],[a-z],[a-z]\\)=>\\{');
  const i = src.search(re);
  if (i < 0) { console.error('module not found'); process.exit(1); }
  // 取到下一个模块开始
  let depth = 0, j = src.indexOf('{', src.indexOf('=>', i));
  let end = -1;
  for (let k = j; k < src.length; k++) {
    if (src[k] === '{') depth++;
    else if (src[k] === '}') { depth--; if (depth === 0) { end = k; break; } }
  }
  const body = src.slice(i, end + 1);
  const r = decompileModule(modId, body);
  console.log(r ? (r.imports.join('\n') + '\n\n' + r.code) : 'FAILED');
  if (r?.inlined?.length) console.error('\n/// 需内联模块:', r.inlined.join(', '));
}