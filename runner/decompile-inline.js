/**
 * 在反编译结果基础上，把悬空的本地模块引用真正内联进来。
 *
 * 做法：对每个引用了未知模块 N 的产出，取 moduleIndex 里 N 的模块体，
 * 递归反编译（限深 2、防环），把它的代码插到主代码前面，
 * 再补一句 `const __mod_N = { 导出名: 局部名, ... }`。
 */
const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');
const { findMatchingBrace, splitModules } = require('./brace.js');

const ROOT = 'C:/Cami chan/dsh工作塔台';
const IDX = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'module-index.json'), 'utf8'));
const ICONS = IDX.icons;
const PKGS = IDX.packages;
const CAMEL = s => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^([a-z])/, (_, c) => c.toUpperCase());
const MOTION_TAGS = new Set(['div','span','p','a','section','article','header','footer','nav','main','ul','ol','li','h1','h2','h3','h4','h5','h6','button','input','textarea','form','label','img','svg','path','circle','rect','g','line','canvas','video','table','tbody','thead','tr','td','th','figure','figcaption','blockquote','code','pre','strong','em','small','time','aside','dl','dt','dd','hr','br','select','option','details','summary']);

/** 核心反编译，支持递归内联 */
function makeDecompiler(moduleIndex) {
  function decompile(modId, modBody, ctx = { depth: 0, stack: new Set(), imports: new Map(), prefixes: [] }) {
    if (ctx.stack.has(modId)) return null;
    const wrap = /^\{?(\d+):\(([a-z]),\s*([a-z]),\s*([a-z])(?:,[a-z])?\)=>\{/.exec(modBody);
    if (!wrap) return null;
    const reqArg = wrap[4];
    const start = wrap.index + wrap[0].length - 1;
    const end = findMatchingBrace(modBody, start);
    if (end < 0) return null;

    let ast;
    try { ast = parser.parse(modBody.slice(start + 1, end), { sourceType: 'script', plugins: ['jsx'] }); }
    catch (e) { return { error: 'parse: ' + e.message.slice(0, 80) }; }

    const imports = ctx.imports;
    const localIdents = new Map();
    const needInline = new Set();
    const exportMap = {};
    const iconIdents = new Set();
    const aliasRemap = new Map();
    const inlineCtx = { ...ctx, depth: ctx.depth + 1, stack: new Set([...ctx.stack, modId]), prefixes: [...ctx.prefixes, modId] };
    const inlinedBlocks = [];

    const addImport = (p, n) => { if (!imports.has(p)) imports.set(p, new Set()); if (n) imports.get(p).add(n); };

    function identFor(num) {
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
      else {
        id = `__mod_${num}`;
        needInline.add(num);
        // 递归内联这个本地模块
        if (ctx.depth < 2 && moduleIndex.has(num)) {
          const sub = decompile(num, moduleIndex.get(num), inlineCtx);
          if (sub && !sub.error) {
            inlinedBlocks.push({ id: num, code: sub.code, exports: sub.exportMap });
          }
        }
      }
      localIdents.set(num, id);
      return id;
    }

    // 导出映射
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
        p.remove();
        return;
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
    if (renamePlan.size) {
      traverse(ast, { Program(p) { for (const [o, n] of renamePlan) { const b = p.scope.getBinding(o); if (b) b.scope.rename(o, n); } } });
    }
    const finalName = n => { const r = resolve1(n); return renamePlan.get(r) || r; };

    const code = generate(ast, { comments: false, compact: false, jsescOption: { minimal: true } }).code;

    // 内联模块的命名空间对象
    let prefix = '';
    if (inlinedBlocks.length) {
      const parts = [];
      for (const blk of inlinedBlocks) {
        parts.push(blk.code);
        const members = Object.entries(blk.exports).map(([exp, loc]) => {
          const ln = /^[A-Za-z_$][\w$]*$/.test(loc) ? loc : exp;
          return `${exp === 'default' ? 'default' : exp}: ${ln}`;
        });
        if (members.length) parts.push(`const __mod_${blk.id} = { ${members.join(', ')} };`);
      }
      prefix = parts.join('\n\n') + '\n\n';
    }

    return { code, exportMap, needInline: [...needInline], imports, prefix };
  }

  return decompile;
}

module.exports = { makeDecompiler };