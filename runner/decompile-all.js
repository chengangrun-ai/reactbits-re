/**
 * 批量：把全部 Pro 源码（组件 / 区块 / App UI）转成干净 TSX
 */
const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');
const { findMatchingBrace } = require('./brace.js');

const ROOT = 'C:/Cami chan/dsh工作塔台';
const IDX = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'module-index.json'), 'utf8'));
const ICONS = IDX.icons;
const PKGS = IDX.packages;
const CAMEL = s => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^([a-z])/, (_, c) => c.toUpperCase());
const MOTION_TAGS = new Set(['div','span','p','a','section','article','header','footer','nav','main','ul','ol','li','h1','h2','h3','h4','h5','h6','button','input','textarea','form','label','img','svg','path','circle','rect','g','line','canvas','video','table','tbody','thead','tr','td','th','figure','figcaption','blockquote','code','pre','strong','em','small','time','aside','dl','dt','dd','hr','br','select','option','details','summary']);

function decompile(modId, modBody) {
  const wrap = /^\{?(\d+):\(([a-z]),\s*([a-z]),\s*([a-z])(?:,[a-z])?\)=>\{/.exec(modBody);
  if (!wrap) return null;
  const reqArg = wrap[4];
  const moduleArg = wrap[2];   // CommonJS 的 module
  const exportsArg = wrap[3];  // CommonJS 的 exports
  // 模块体起点 = 紧跟在参数列表 `)=>{` 之后的那个 `{`
  const arrowEnd = wrap.index + wrap[0].length;   // 指向 `{`
  const start = arrowEnd - 1;
  const end = findMatchingBrace(modBody, start);
  if (end < 0) return null;
  let ast;
  try { ast = parser.parse(modBody.slice(start + 1, end), { sourceType: 'script', plugins: ['jsx'] }); }
  catch (e) { return { error: 'parse: ' + e.message.slice(0, 80) }; }

  // CommonJS 兼容：只在模块确实是 CJS（有 e.exports 赋值、且没有 a.r/a.d ESM 标记）时启用
  const isEsmModule = new RegExp(reqArg + '\\.(r|d)\\(').test(modBody);
  const isCjsModule = !isEsmModule && new RegExp(moduleArg + '\\.exports\\s*=').test(modBody);
  const cjsExports = new Map();
  const cjsDefault = { node: null };
  if (isCjsModule) {
    traverse(ast, {
      AssignmentExpression(p) {
        const left = p.node.left;
        if (t.isMemberExpression(left) && t.isIdentifier(left.object, { name: moduleArg })
            && t.isIdentifier(left.property, { name: 'exports' })) {
          cjsDefault.node = p.node.right;
          p.remove();
          return;
        }
        if (t.isMemberExpression(left) && t.isIdentifier(left.object, { name: exportsArg })
            && t.isIdentifier(left.property)) {
          cjsExports.set(left.property.name, p.node.right);
          p.remove();
          return;
        }
      },
    });
    traverse(ast, {
      MemberExpression(p) {
        const o = p.node.object;
        if (t.isIdentifier(o, { name: moduleArg }) || t.isIdentifier(o, { name: exportsArg })) {
          p.replaceWith(t.identifier('({})'));
        }
      },
    });
  }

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
    return { nameNode: t.jsxIdentifier('div'), unknown: true };
  }
  // <style>/<script> 的文本子节点必须包成 {"..."}，否则 CSS 里的 {} 会破坏 JSX 解析
  const RAW_TEXT_TAGS = new Set(['style', 'script']);
  const needsExpr = s => /[{}<>]/.test(s);
  function childNode(el, rawText) {
    if (t.isStringLiteral(el)) {
      return (rawText || needsExpr(el.value)) ? t.jsxExpressionContainer(t.stringLiteral(el.value)) : t.jsxText(el.value);
    }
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
    let rawText = t.isJSXIdentifier(nameNode) && RAW_TEXT_TAGS.has(nameNode.name);
    // styled-jsx 的样式块有时挂在 div 上：只有 id 没有 className，内容是 CSS
    if (!rawText && t.isJSXIdentifier(nameNode) && nameNode.name === 'div') {
      const cp0 = args[1].properties.find(p => t.isObjectProperty(p) && (t.isIdentifier(p.key) ? p.key.name : p.key.value) === 'children');
      const txt = cp0 && t.isStringLiteral(cp0.value) ? cp0.value.value : '';
      const hasClass = args[1].properties.some(p => t.isObjectProperty(p) && (t.isIdentifier(p.key) ? p.key.name : p.key.value) === 'className');
      if (!hasClass && /::[-a-zA-Z]|@(keyframes|media)|scrollbar-width|^\s*[.#a-zA-Z][\w.\-#:\s]*\{/.test(txt)) {
        rawText = true;
        nameNode.name = 'style';
      }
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

  // 图标以表达式出现时（Icon.A）也要还原成 Icon
  traverse(ast, { MemberExpression(p) {
    const o = p.node.object, pr = p.node.property;
    if (t.isIdentifier(o) && iconIdents.has(o.name) && t.isIdentifier(pr) && pr.name === 'A') {
      p.replaceWith(t.identifier(o.name));
    }
  } });

  const resolve1 = n => { let c = n, g = 0; while (aliasRemap.has(c) && g++ < 10) c = aliasRemap.get(c); return c; };
  const renamePlan = new Map();
  for (const [exp, local] of Object.entries(exportMap)) {
    if (exp === 'default') continue;
    const real = resolve1(local);
    if (/^[a-z]$/.test(real) && /^[A-Z]/.test(exp)) renamePlan.set(real, exp);
  }
  if (renamePlan.size) {
    traverse(ast, { Program(p) {
      for (const [oldN, newN] of renamePlan) {
        const b = p.scope.getBinding(oldN);
        if (b) b.scope.rename(oldN, newN);
      }
    } });
  }
  const finalName = n => { const r = resolve1(n); return renamePlan.get(r) || r; };

  const code = generate(ast, { comments: false, compact: false, jsescOption: { minimal: true } }).code;
  const exportLines = [];
  for (const [name, local] of Object.entries(exportMap)) {
    if (name === 'default') continue;
    const fn = finalName(local);
    if (fn === name) continue;
    exportLines.push(`export { ${fn} as ${name} };`);
  }
  if (exportMap.default) exportLines.push(`export default ${finalName(exportMap.default)};`);

  const importLines = [];
  for (const [pk, names] of imports) {
    if (pk === 'react/jsx-runtime') continue;
    if (pk === 'react') importLines.push('import * as React from "react";');
    else if (pk === 'motion/react') importLines.push('import { motion, AnimatePresence } from "motion/react";');
    else if (pk === 'next/link') importLines.push('import Link from "next/link";');
    else if (pk === 'lucide-react') { const l = [...names].filter(n => n !== 'createLucideIcon').sort(); if (l.length) importLines.push(`import { ${l.join(', ')} } from "lucide-react";`); }
    else importLines.push(`import * as _ns_${pk.replace(/\W/g, '_')} from "${pk}";`);
  }
  return { imports: importLines, exports: exportLines, code, needInline: [...needInline] };
}

module.exports = { decompile };

// ---------------- 批量 ----------------
if (require.main === module) {
  const chunkDir = path.join(ROOT, 'reactbits-re/mirror-pro/_next/static/chunks');
  // 建模块索引
  const moduleIndex = new Map();
  const chunkModules = new Map();
  const { splitModules } = require('./brace.js');
  for (const f of fs.readdirSync(chunkDir).filter(x => x.endsWith('.js'))) {
    const txt = fs.readFileSync(path.join(chunkDir, f), 'utf8');
    const mods = splitModules(txt);
    for (const mod of mods) if (!moduleIndex.has(mod.id)) moduleIndex.set(mod.id, mod.body);
    chunkModules.set(f, mods);
  }
  console.log('模块索引:', moduleIndex.size);

  /** 组件：chunk 文件里选「有 default 导出且含 JSX」的主模块 */
  function pickComponentModule(chunkFile) {
    const mods = chunkModules.get(chunkFile);
    if (!mods) return null;
    let best = null, bestScore = -1;
    for (const m of mods) {
      let score = 0;
      if (/\.d\([a-z],\{[^}]*default:/.test(m.body)) score += 100;
      if (m.body.includes('.jsx') || m.body.includes('.jsxs')) score += 50;
      if (/forwardRef/.test(m.body)) score += 20;
      score += Math.min(m.body.length / 2000, 40);
      if (score > bestScore) { bestScore = score; best = m.id; }
    }
    return best;
  }

  // 读项目索引
  const idx = JSON.parse(fs.readFileSync(path.join(ROOT, 'reactbits-app/data/index.json'), 'utf8'));
  const OUTDIR = path.join(ROOT, 'reactbits-app/data/tsx');
  fs.mkdirSync(OUTDIR, { recursive: true });

  const jobs = (() => {
    const DATA = path.join(ROOT, 'reactbits-app/data');
    const headOf = it => {
      try { return fs.readFileSync(path.join(DATA, it.codeFile), 'utf8').slice(0, 600); } catch { return ''; }
    };
    const fromMain = it => { const m = /main module (\d+)/.exec(headOf(it)); return m ? m[1] : null; };
    const fromChunk = it => {
      const m = /chunk (\d+)[.\-]/.exec(headOf(it));
      if (!m) return null;
      // 从该 chunk 文件里挑真正的主模块（模块 ID 常与 chunk ID 不同）
      for (const [file, mods] of chunkModules) {
        if (file.startsWith(m[1] + '.') || file.startsWith(m[1] + '-')) {
          const picked = pickComponentModule(file);
          if (picked) return picked;
        }
      }
      // 兜底：代码文件里声明的第一个模块
      const h = headOf(it);
      const d = /\{?(\d{2,6}):\([a-z],/.exec(h.slice(h.indexOf('chunk')));
      return d ? d[1] : m[1];
    };
    return [
      ...idx.pro.blocks.map(b => ({ kind: 'blocks', item: b, modId: fromMain(b), mode: 'module' })),
      ...idx.pro.components.map(c => ({ kind: 'components', item: c, modId: fromChunk(c), mode: 'module' })),
      ...idx.pro.appUi.map(a => ({ kind: 'app-ui', item: a, modId: null, mode: 'variant' })),
    ];
  })();

  // app-ui 变体：找到含 "<slug>":function 且导出 components 的聚合模块
  const variantModule = new Map();
  const aggCandidates = [];
  for (const [id, body] of moduleIndex) {
    if (/\.d\([a-z],\{[^}]*components:\(\)=>/.test(body)) aggCandidates.push([id, body]);
  }
  console.log('候选聚合模块:', aggCandidates.length);
  for (const a of idx.pro.appUi) {
    for (const [id, body] of aggCandidates) {
      if (body.includes(`"${a.slug}":function`) || body.includes(`"${a.slug}":()=>`)) {
        variantModule.set(a.slug, id);
        break;
      }
    }
  }
  console.log('app-ui 变体定位:', variantModule.size, '/', idx.pro.appUi.length);

  console.log('待转换:', jobs.length);
  const stats = { ok: 0, fail: 0, inlineHeavy: 0 };
  const failures = [];
  const inlineCount = new Map();

  for (const job of jobs) {
    let modId = String(job.modId || '');
    let body = modId ? moduleIndex.get(modId) : null;

    // app-ui：变体藏在聚合模块里，先定位
    if (job.mode === 'variant') {
      const vid = variantModule.get(job.item.slug);
      if (vid) { modId = vid; body = moduleIndex.get(vid); }
    }

    if (!body) { stats.fail++; failures.push({ slug: job.item.slug, why: 'module missing ' + (modId || '(variant)') }); continue; }
    const r = decompile(modId, body);
    if (!r || r.error) { stats.fail++; failures.push({ slug: job.item.slug, why: r?.error || 'null' }); continue; }

    for (const n of r.needInline) inlineCount.set(n, (inlineCount.get(n) || 0) + 1);
    if (r.needInline.length > 6) stats.inlineHeavy++;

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
      ` * 由 webpack 产物反编译还原（React Bits Pro）。`,
      ` */`,
      '',
    ].filter(Boolean).join('\n');

    fs.writeFileSync(path.join(dir, job.item.slug + '.tsx'), header + r.imports.join('\n') + '\n\n' + r.code + '\n' + (r.exports.length ? '\n' + r.exports.join('\n') + '\n' : ''), 'utf8');
    fs.writeFileSync(path.join(dir, job.item.slug + '.meta.json'), JSON.stringify({ ...job.item, needInline: r.needInline }, null, 1));
    stats.ok++;
  }

  console.log(`\n转换完成: 成功 ${stats.ok}, 失败 ${stats.fail}, 依赖较重的 ${stats.inlineHeavy}`);
  if (failures.length) { console.log('失败样本:'); failures.slice(0, 15).forEach(f => console.log('  ', f.slug, f.why)); }
  const topInline = [...inlineCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 20);
  console.log('\n最常引用的本地模块（需要内联）:');
  topInline.forEach(([id, n]) => console.log(`   ${id}: ${n} 次`));
  fs.writeFileSync(path.join(ROOT, 'reactbits-re/decompile-report.json'), JSON.stringify({ stats, failures, inlineCount: Object.fromEntries(inlineCount) }, null, 1));
}