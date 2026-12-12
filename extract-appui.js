// Extract App UI (300 blocks, two styles: default + sorbet) using the loader maps.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const chunkDir = path.join(ROOT, 'mirror-pro', '_next/static/chunks');
const outRoot = path.join(ROOT, 'extracted', 'app-ui');

const chunkFiles = fs.readdirSync(chunkDir).filter(f => f.endsWith('.js'));
const chunkTexts = new Map();
const moduleIndex = new Map();

function splitModules(text) {
  const marks = [];
  const re = /\{?(\d{2,6}):\(([a-z]),([a-z]),([a-z])(?:,[a-z])?\)=>\{/g;
  let m;
  while ((m = re.exec(text))) marks.push({ id: m[1], start: m.index });
  const out = [];
  for (let i = 0; i < marks.length; i++) {
    const end = i + 1 < marks.length ? marks[i + 1].start : text.length;
    out.push({ id: marks[i].id, body: text.slice(marks[i].start, end) });
  }
  return out;
}
for (const f of chunkFiles) {
  let t;
  try { t = fs.readFileSync(path.join(chunkDir, f), 'utf8'); } catch { continue; }
  chunkTexts.set(f, t);
  for (const mod of splitModules(t)) if (!moduleIndex.has(mod.id)) moduleIndex.set(mod.id, { chunk: f, body: mod.body });
}
console.log('modules:', moduleIndex.size);

function pretty(src) {
  return src.replace(/;(?=[a-zA-Z_$(\[{"'`!~+\-])/g, ';\n').replace(/,(?=[a-zA-Z_$(\[{"'`!~+\-0-9])/g, ',\n').replace(/\n{3,}/g, '\n\n');
}

function resolveAll(startId, depth = 0, acc = new Map()) {
  if (depth > 10 || acc.has(startId)) return acc;
  const mod = moduleIndex.get(startId);
  if (!mod) return acc;
  acc.set(startId, mod);
  for (const m of mod.body.matchAll(/[a-zA-Z_$]\((\d{2,6})\)/g)) {
    const d = m[1];
    if (!acc.has(d) && moduleIndex.has(d)) resolveAll(d, depth + 1, acc);
  }
  return acc;
}

// registry of app-ui slugs from the data chunk (name/description/category)
const dataChunk = chunkTexts.get('18543-d8ef138869de44dd.js') || '';
let appuiRegistry = new Map();
{
  const t = dataChunk;
  const start = t.indexOf('s=[{name:"AI Chat"');
  if (start > 0) {
    const i = t.indexOf('[', start);
    let depth = 0, end = -1;
    for (let j = i; j < t.length; j++) {
      const c = t[j];
      if (c === '[' || c === '{') depth++;
      else if (c === ']' || c === '}') { depth--; if (depth === 0) { end = j; break; } }
    }
    try {
      const arr = eval(t.slice(i, end + 1));
      for (const cat of arr) {
        for (const v of cat.variants || []) {
          appuiRegistry.set(v.slug, { ...v, category: cat.name, categorySlug: cat.slug, description: v.description || cat.description });
        }
      }
      console.log('app-ui registry variants:', appuiRegistry.size);
    } catch (e) { console.error('registry parse failed', e.message); }
  }
}

// loader maps from the app-ui category page chunk
const loaderText = fs.readFileSync(path.join(ROOT, 'chunks-appui-cat-page.js'), 'utf8');
// styles: sorbet:{...} default:{...}
const styleBlocks = new Map();
for (const style of ['sorbet', 'default']) {
  const re = new RegExp(style + ':\\{([\\s\\S]*?)\\}\\}?,\\s*(?:' + (style === 'sorbet' ? 'default' : 'sorbet') + ':|\\)=>|$)');
  const m = re.exec(loaderText);
  if (m) styleBlocks.set(style, m[1]);
}
console.log('style maps found:', [...styleBlocks.keys()]);

const stats = { written: 0, missing: [] };
for (const [style, body] of styleBlocks) {
  for (const m of body.matchAll(/["']?([a-z0-9][a-z0-9\-]*)["']?:\(\)=>(?:Promise\.all\(\[([^\]]*)\]\)\.then\([a-z]\.bind\([a-z],(\d+)\)\)|([a-z])\.e\((\d+)\)\.then\([a-z]\.bind\([a-z],(\d+)\)\))/g)) {
    const slug = m[1];
    const moduleId = m[3] || m[6];
    if (!moduleId) continue;
    const mod = moduleIndex.get(moduleId);
    if (!mod) { stats.missing.push({ style, slug, moduleId, reason: 'module missing' }); continue; }
    const reg = appuiRegistry.get(slug) || { name: slug };
    const all = resolveAll(moduleId);
    const dir = path.join(outRoot, style, slug);
    fs.mkdirSync(dir, { recursive: true });
    const header = [
      '/**',
      ` * ${reg.name || slug}`,
      reg.description ? ` * ${reg.description}` : null,
      ` * slug: ${slug}`,
      ` * style: ${style}`,
      reg.category ? ` * category: ${reg.category}` : null,
      ' * Recovered from the public React Bits Pro docs bundle.',
      ' */',
      '',
    ].filter(x => x !== null).join('\n');
    const parts = [`// ==== main module ${moduleId} (chunk ${mod.chunk}) ====\n` + pretty(mod.body)];
    for (const [did, dmod] of all) {
      if (did === moduleId) continue;
      parts.push(`// ==== dep module ${did} (chunk ${dmod.chunk}) ====\n` + pretty(dmod.body));
    }
    fs.writeFileSync(path.join(dir, 'source.js'), header + parts.join('\n\n'), 'utf8');
    fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ kind: 'app-ui', style, ...reg, moduleId, deps: [...all.keys()] }, null, 2), 'utf8');
    stats.written++;
  }
}
fs.writeFileSync(path.join(ROOT, 'extract-appui-stats.json'), JSON.stringify(stats, null, 1));
console.log('app-ui written:', stats.written, 'missing:', stats.missing.length);
if (stats.missing.length) console.log(JSON.stringify(stats.missing.slice(0, 6), null, 1));
