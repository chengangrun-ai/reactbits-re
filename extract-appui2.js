// Parse the app-ui loader map properly by brace-matching, then extract both styles.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const chunkDir = path.join(ROOT, 'mirror-pro', '_next/static/chunks');
const outRoot = path.join(ROOT, 'extracted', 'app-ui');

// ---- module index ----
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
  let t; try { t = fs.readFileSync(path.join(chunkDir, f), 'utf8'); } catch { continue; }
  chunkTexts.set(f, t);
  for (const mod of splitModules(t)) if (!moduleIndex.has(mod.id)) moduleIndex.set(mod.id, { chunk: f, body: mod.body });
}
console.log('modules:', moduleIndex.size);

const pretty = s => s.replace(/;(?=[a-zA-Z_$(\[{"'`!~+\-])/g, ';\n').replace(/,(?=[a-zA-Z_$(\[{"'`!~+\-0-9])/g, ',\n').replace(/\n{3,}/g, '\n\n');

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

// ---- registry ----
const dataChunk = chunkTexts.get('18543-d8ef138869de44dd.js') || '';
const appuiRegistry = new Map();
{
  const start = dataChunk.indexOf('s=[{name:"AI Chat"');
  if (start > 0) {
    const i = dataChunk.indexOf('[', start);
    let depth = 0, end = -1;
    for (let j = i; j < dataChunk.length; j++) {
      const c = dataChunk[j];
      if (c === '[' || c === '{') depth++;
      else if (c === ']' || c === '}') { depth--; if (depth === 0) { end = j; break; } }
    }
    try {
      const arr = eval(dataChunk.slice(i, end + 1));
      for (const cat of arr) for (const v of cat.variants || []) appuiRegistry.set(v.slug, { ...v, category: cat.name, categorySlug: cat.slug });
    } catch (e) { console.error('registry parse', e.message); }
  }
}
console.log('registry:', appuiRegistry.size);

// ---- brace-match each style map from the loader chunk ----
const loaderText = fs.readFileSync(path.join(ROOT, 'chunks-appui-cat-page.js'), 'utf8');
function extractMapAfter(marker) {
  const idx = loaderText.indexOf(marker);
  if (idx < 0) return null;
  const open = loaderText.indexOf('{', idx);
  let depth = 0;
  for (let j = open; j < loaderText.length; j++) {
    const c = loaderText[j];
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) return loaderText.slice(open + 1, j); }
  }
  return null;
}
const maps = new Map();
for (const style of ['sorbet', 'default']) {
  const body = extractMapAfter(style + ':{');
  if (body) maps.set(style, body);
}
console.log('style maps:', [...maps.entries()].map(([k, v]) => k + ':' + v.length));

const stats = { written: 0, missing: [] };
for (const [style, body] of maps) {
  const entryRe = /["']?([a-z0-9][a-z0-9\-]*)["']?:\(\)=>(?:Promise\.all\(\[[^\]]*\]\)\.then\([a-z]\.bind\([a-z],(\d+)\)\)|[a-z]\.e\(\d+\)\.then\([a-z]\.bind\([a-z],(\d+)\)\))/g;
  let m;
  while ((m = entryRe.exec(body))) {
    const slug = m[1];
    const moduleId = m[2] || m[3];
    const mod = moduleIndex.get(moduleId);
    if (!mod) { stats.missing.push({ style, slug, moduleId }); continue; }
    const reg = appuiRegistry.get(slug) || { name: slug };
    const all = resolveAll(moduleId);
    const dir = path.join(outRoot, style, slug);
    fs.mkdirSync(dir, { recursive: true });
    const header = ['/**', ` * ${reg.name || slug}`, reg.description ? ` * ${reg.description}` : null,
      ` * slug: ${slug}`, ` * style: ${style}`, reg.category ? ` * category: ${reg.category}` : null,
      ' * Recovered from the public React Bits Pro docs bundle.', ' */', ''].filter(x => x !== null).join('\n');
    const parts = [`// ==== main module ${moduleId} (chunk ${mod.chunk}) ====\n` + pretty(mod.body)];
    for (const [did, dmod] of all) if (did !== moduleId) parts.push(`// ==== dep ${did} (chunk ${dmod.chunk}) ====\n` + pretty(dmod.body));
    fs.writeFileSync(path.join(dir, 'source.js'), header + parts.join('\n\n'), 'utf8');
    fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ kind: 'app-ui', style, ...reg, moduleId, deps: [...all.keys()] }, null, 2), 'utf8');
    stats.written++;
  }
  console.log(style, '-> entries in map');
}
fs.writeFileSync(path.join(ROOT, 'extract-appui-stats.json'), JSON.stringify(stats, null, 1));
console.log('app-ui written:', stats.written, 'missing:', stats.missing.length);
