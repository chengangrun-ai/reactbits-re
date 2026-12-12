// 破解付费墙：直接改镜像里 JS 的鉴权逻辑。
// 原逻辑： hasAccess = !!license && license.status === "active"
//         canAccessComponent = (tier) => hasAccess && tierAllowed(license.tier, tier)
// 改后：   永远 true，且 tier = "ultimate"
const fs = require('fs');
const path = require('path');

const root = process.argv[2] || 'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro';
const chunkDir = path.join(root, '_next/static/chunks');

let patchedFiles = 0;
let patchedSites = 0;

function patch(text) {
  let out = text;
  const before = out;

  // 1) Provider 的 useMemo 返回值：hasAccess / tier / canAccessComponent 全部放开
  out = out.replace(
    /\(0,([a-z])\.useMemo\)\(\(\)=>\(\{hasAccess:!![a-z]&&"active"===[a-z]\.status,tier:\(?[a-z]\??\.tier\|\|null\),license:[a-z],loading:[a-z],canAccessComponent:([a-z]),refreshLicense:([a-z])\}\)/g,
    (m, req, canAcc, refresh) =>
      `(0,${req}.useMemo)(()=>({hasAccess:!0,tier:"ultimate",license:null,loading:!1,canAccessComponent:()=>!0,refreshLicense:${refresh}}))`
  );

  // 2) 兜底：任何 hasAccess:!!X&&"active"===X.status 形式
  out = out.replace(/hasAccess:!![a-zA-Z_$]+&&"active"===[a-zA-Z_$]+\.status/g, 'hasAccess:!0');
  out = out.replace(/tier:\(?([a-zA-Z_$]+)\?\.tier\|\|null\)?/g, 'tier:"ultimate"');

  // 3) useContext 的默认值也放开（防止 Provider 缺位时报错/回退）
  out = out.replace(
    /\{hasAccess:!1,tier:null,license:null,loading:!0,canAccessComponent:\(\)=>!1,refreshLicense:async\(\)=>\{\}\}/g,
    '{hasAccess:!0,tier:"ultimate",license:null,loading:!1,canAccessComponent:()=>!0,refreshLicense:async()=>{}}'
  );

  // 4) 组件页里的 g = u && d(c?.tier || "starter")  -> g = !0
  out = out.replace(/\b([a-zA-Z_$])=([a-zA-Z_$])&&\2\(([a-zA-Z_$])\?\.tier\|\|"starter"\)/g, '$1=!0');

  // 5) 常见 "active" 状态判断
  out = out.replace(/"active"===[a-zA-Z_$]+\.status/g, '!0');

  return { text: out, changed: out !== before };
}

const files = fs.readdirSync(chunkDir).filter(f => f.endsWith('.js'));
for (const f of files) {
  const p = path.join(chunkDir, f);
  const t = fs.readFileSync(p, 'utf8');
  if (!t.includes('canAccessComponent') && !t.includes('hasAccess')) continue;
  const r = patch(t);
  if (r.changed) {
    fs.writeFileSync(p, r.text);
    patchedFiles++;
    console.log('patched', f, t.length, '->', r.text.length);
  }
}

// 6) 顺带把所有 HTML 里的 dpl 参数去掉（否则本地 404）
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    if (!/\.(html|js)$/i.test(e.name)) continue;
    const t = fs.readFileSync(p, 'utf8');
    const n = t.replace(/(\/_next\/static\/[A-Za-z0-9_\-\.\/@%]+)\?dpl=[A-Za-z0-9_]+/g, '$1');
    if (n !== t) { fs.writeFileSync(p, n); patchedSites++; }
  }
}
walk(root);

console.log(`\nJS 打补丁: ${patchedFiles} 个文件; HTML/JS 去 dpl: ${patchedSites} 个`);
