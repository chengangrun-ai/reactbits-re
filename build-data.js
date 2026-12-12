// 汇总三个来源的源码，生成项目用的统一 JSON 数据
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const OUT = path.join(ROOT, 'site-data');
fs.mkdirSync(OUT, { recursive: true });

// ---------------- 1. 免费站组件 ----------------
const freeDir = path.join(ROOT, 'free-sources');
const freeComponents = [];
(function walk(d, cat) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { walk(p, e.name); continue; }
    if (!e.name.endsWith('.json')) continue;
    try {
      const j = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (!j.source || j.source.length < 100) continue;
      freeComponents.push({
        id: 'free:' + cat + '/' + j.slug,
        source: 'free',
        category: cat,
        slug: j.slug,
        name: j.name,
        description: j.description || '',
        href: j.href,
        code: j.source,
        usage: (j.extras && j.extras[0]) || '',
        lang: 'tsx',
      });
    } catch {}
  }
})(freeDir, '');
console.log('free components:', freeComponents.length);

// ---------------- 2. Pro 组件 ----------------
const proCompDir = path.join(ROOT, 'exports/components');
const proComponents = [];
for (const d of fs.readdirSync(proCompDir)) {
  const dir = path.join(proCompDir, d);
  const src = path.join(dir, 'source.js');
  const meta = path.join(dir, 'meta.json');
  if (!fs.existsSync(src)) continue;
  let m = {};
  try { m = JSON.parse(fs.readFileSync(meta, 'utf8')); } catch {}
  proComponents.push({
    id: 'pro:component/' + d,
    source: 'pro',
    category: (m.tags && m.tags[0]) || 'components',
    slug: d,
    name: m.name || d,
    description: m.description || '',
    tier: m.tier || 'starter',
    tags: m.tags || [],
    code: fs.readFileSync(src, 'utf8'),
    lang: 'jsx',
  });
}
console.log('pro components:', proComponents.length);

// ---------------- 3. Pro Blocks ----------------
const blocksDir = path.join(ROOT, 'exports/blocks');
const proBlocks = [];
for (const d of fs.readdirSync(blocksDir)) {
  const dir = path.join(blocksDir, d);
  const src = path.join(dir, 'source.js');
  if (!fs.existsSync(src)) continue;
  let m = {};
  try { m = JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8')); } catch {}
  proBlocks.push({
    id: 'pro:block/' + d,
    source: 'pro',
    kind: 'block',
    category: m.categoryName || 'Blocks',
    categorySlug: m.categorySlug || '',
    slug: d,
    name: m.name || d,
    description: m.description || '',
    exportName: m.exportName || '',
    deps: m.dependencies || [],
    original: m.sourcePath || '',
    code: fs.readFileSync(src, 'utf8'),
    lang: 'jsx',
  });
}
console.log('pro blocks:', proBlocks.length);

// ---------------- 4. Pro App UI ----------------
const appuiRoot = path.join(ROOT, 'extracted/app-ui');
const proAppUi = [];
const styles = fs.existsSync(appuiRoot) ? fs.readdirSync(appuiRoot) : [];
for (const style of styles) {
  const sd = path.join(appuiRoot, style);
  if (!fs.statSync(sd).isDirectory()) continue;
  for (const d of fs.readdirSync(sd)) {
    const variantsDir = path.join(sd, d, 'variants');
    if (!fs.existsSync(variantsDir)) continue;
    for (const v of fs.readdirSync(variantsDir)) {
      const src = path.join(variantsDir, v, 'source.js');
      if (!fs.existsSync(src)) continue;
      proAppUi.push({
        id: 'pro:app-ui/' + style + '/' + v,
        source: 'pro',
        kind: 'app-ui',
        style,
        category: d,
        slug: v,
        name: v.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        code: fs.readFileSync(src, 'utf8'),
        lang: 'jsx',
      });
    }
  }
}
console.log('pro app-ui:', proAppUi.length);

// ---------------- 5. 模板 ----------------
const sitesDir = path.join(ROOT, 'dist/sites');
const templates = [];
const TEMPLATE_META = {
  'agentframe': { name: 'Agentframe', description: 'AI agent website with a pixel landscape hero', isNew: true },
  'cloudlight': { name: 'Cloudlight', description: 'Cloud storage landing page with a cloud hero', isNew: true },
  'imageworks': { name: 'Imageworks', description: 'AI image platform landing page with a 3D hero', isNew: true },
  'sparkdesign': { name: 'Sparkdesign', description: 'Design collaboration landing page', isNew: true },
  'saas': { name: 'SaaS', description: 'Production-ready SaaS landing page' },
  'minimal': { name: 'Minimal', description: 'Minimal reading app landing page' },
  'agency': { name: 'Agency', description: 'Agency site with bold typography' },
  'finance': { name: 'Finance', description: 'Modern banking for modern business' },
  'ai-saas': { name: 'AI SaaS', description: 'AI product landing page' },
  'shader': { name: 'Shader', description: 'WebGL shader showcase site' },
  'wireframe': { name: 'Wireframe', description: 'Wireframe style landing page' },
  'portfolio': { name: 'Portfolio', description: 'Personal portfolio template', isFree: true },
  '8bit': { name: '8 Bit', description: 'Pixel art style landing page' },
  'ai-app': { name: 'AI App', description: 'AI application landing page' },
  'security': { name: 'Security', description: 'Security product landing page' },
};
for (const d of fs.readdirSync(sitesDir)) {
  const full = path.join(sitesDir, d);
  if (!fs.statSync(full).isDirectory()) continue;
  const m = TEMPLATE_META[d] || { name: d, description: '' };
  templates.push({
    id: 'template:' + d,
    slug: d,
    name: m.name,
    description: m.description,
    isNew: !!m.isNew,
    isFree: !!m.isFree,
    dir: d,
    files: (function count(dir) {
      let n = 0;
      const walk = x => { for (const e of fs.readdirSync(x, { withFileTypes: true })) e.isDirectory() ? walk(path.join(x, e.name)) : n++; };
      walk(dir); return n;
    })(full),
  });
}
console.log('templates:', templates.length);

// ---------------- 6. 分类汇总 ----------------
const data = {
  generatedAt: new Date().toISOString(),
  free: {
    components: freeComponents,
    categories: [...new Set(freeComponents.map(c => c.category))],
  },
  pro: {
    components: proComponents,
    blocks: proBlocks,
    appUi: proAppUi,
    templates,
  },
  stats: {
    freeComponents: freeComponents.length,
    proComponents: proComponents.length,
    proBlocks: proBlocks.length,
    proAppUi: proAppUi.length,
    templates: templates.length,
  },
};

fs.writeFileSync(path.join(OUT, 'catalog.json'), JSON.stringify(data, null, 1));
console.log('\n=== 汇总 ===');
console.log(JSON.stringify(data.stats, null, 1));
console.log('catalog size:', (fs.statSync(path.join(OUT, 'catalog.json')).size / 1024 / 1024).toFixed(1), 'MB');
