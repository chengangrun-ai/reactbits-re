// 从镜像 HTML 里提取原始 logo SVG，写成 React 组件
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/docs/templates/index.html', 'utf8');

// 找第一个大 svg（760x111）
const start = html.indexOf('<svg width="760" height="111"');
if (start < 0) { console.error('logo not found'); process.exit(1); }
// 括号匹配到对应 </svg>
const end = html.indexOf('</svg>', start) + 6;
const svg = html.slice(start, end);
console.log('logo svg length:', svg.length);

// 转成 React 组件：把 class= 改成 className=，去掉固定 class
let jsx = svg
  .replace(/class="[^"]*"/, 'className="h-6 w-auto overflow-visible"')
  .replace(/fill-rule=/g, 'fillRule=')
  .replace(/clip-rule=/g, 'clipRule=')
  .replace(/stroke-width=/g, 'strokeWidth=')
  .replace(/stroke-linecap=/g, 'strokeLinecap=')
  .replace(/stroke-linejoin=/g, 'strokeLinejoin=')
  .replace(/maskunits=/gi, 'maskUnits=')
  .replace(/maskunits="([^"]*)"/g, 'maskUnits="$1"')
  .replace(/<rect /g, '<rect ')
  .replace(/xmlns="[^"]*"/, '');

// 修正 React 属性名大小写
jsx = jsx.replace(/maskUnits="userSpaceOnUse"/g, 'maskUnits="userSpaceOnUse"');

const comp = `'use client';

/**
 * React Bits Pro 官方 logo（从原站 SVG 原样提取）。
 */
export function Logo({ className = 'h-6 w-auto overflow-visible' }: { className?: string }) {
  return (
    ${jsx.replace('className="h-6 w-auto overflow-visible"', 'className={className}')}
  );
}
`;

const out = 'C:/Cami chan/dsh工作塔台/reactbits-app/components/logo.tsx';
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, comp);
console.log('written', out, (fs.statSync(out).size / 1024).toFixed(1), 'KB');
