const fs = require('fs');
const path = require('path');
const { parse } = require('@babel/parser');
const _traverse = require('@babel/traverse');
const traverse = _traverse.default || _traverse;

const BASE = 'C:/Cami chan/dsh工作塔台/_export-test/landing-page/components/blocks';
const dirs = [BASE, path.join(BASE, '_helpers')];

let bad = 0;
const problems = [];

for (const dir of dirs) {
  for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.tsx'))) {
    const p = path.join(dir, f);
    const src = fs.readFileSync(p, 'utf8');
    let ast;
    try { ast = parse(src, { sourceType: 'module', plugins: ['jsx', 'typescript'], errorRecovery: true }); }
    catch { continue; }

    try {
      traverse(ast, {
        Identifier(p2) {
          // 只看被当作"值引用"的标识符
          if (!p2.isReferencedIdentifier()) return;
          const name = p2.node.name;
          if (!/^[A-Za-z_$][\w$]*$/.test(name)) return;
          const b = p2.scope.getBinding(name);
          if (b) return;
          // 全局白名单
          const GLOBALS = new Set(['React','window','document','console','Math','JSON','Object','Array','String','Number','Boolean','Date','Promise','Set','Map','Symbol','Error','RegExp','Function','URL','URLSearchParams','performance','requestAnimationFrame','cancelAnimationFrame','setTimeout','setInterval','clearTimeout','clearInterval','parseInt','parseFloat','isNaN','isFinite','Infinity','NaN','undefined','null','true','false','globalThis','Intl','Blob','File','FormData','Image','Audio','ResizeObserver','IntersectionObserver','MutationObserver','matchMedia','localStorage','sessionStorage','navigator','location','history','alert','fetch','btoa','atob','encodeURIComponent','decodeURIComponent','structuredClone','queueMicrotask','customElements','HTMLElement','SVGElement','Element','Node','process']);
          if (GLOBALS.has(name)) return;
          // JSX 组件名 / 属性名不算
          if (p2.parentPath.isJSXIdentifier()) return;
          throw new Error(`${path.relative(BASE, p)} :: 未定义 "${name}" @${p2.node.loc ? p2.node.loc.start.line : '?'}`);
        },
      });
    } catch (e) {
      bad++;
      problems.push(e.message);
    }
  }
}

console.log('有未定义引用的文件:', bad);
problems.slice(0, 15).forEach(x => console.log('  ', x));
