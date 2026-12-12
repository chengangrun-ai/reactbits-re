// Extract BOTH app-ui styles by reading the full loader object `r = {sorbet:{...}, <other>:{...}}`.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const chunkDir = path.join(ROOT, 'mirror-pro', '_next/static/chunks');
const outRoot = path.join(ROOT, 'extracted', 'app-ui');

// ---- module index ----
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
for (const f of fs.readdirSync(chunkDir).filter(f => f.endsWith('.js'))) {
  let t; try { t = fs.readFileSync(path.join(chunkDir, f), 'utf8'); } catch { continue; }
  chunkTexts.set(f, t);
  for (const mod of splitModules(t)) if (!moduleIndex.has(mod.id)) moduleIndex.set(mod.id, { chunk: f, body: mod.body });
}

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
  const i = dataChunk.indexOf('[', start);
  let depth = 0, end = -1;
  for (let j = i; j < dataChunk.length; j++) {
    const c = dataChunk[j];
    if (c === '[' || c === '{') depth++;
    else if (c === ']' || c === '}') { depth--; if (depth === 0) { end = j; break; } }
  }
  const arr = eval(dataChunk.slice(i, end + 1));
  for (const cat of arr) for (const v of cat.variants || []) appuiRegistry.set(v.slug, { ...v, category: cat.name, categorySlug: cat.slug });
}
console.log('registry:', appuiRegistry.size);

// ---- the loader object lives in chunk 97982 module 24009 ----
const loaderBody = moduleIndex.get('24009')?.body || '';
const startIdx = loaderBody.indexOf('{sorbet:{');
let styleObj = null;
{
  let depth = 0;
  const open = startIdx;
  for (let j = open; j < loaderBody.length; j++) {
    const c = loaderBody[j];
    if (c === '{') depth++;
    else if (c === '}') { depth--; if (depth === 0) { styleObj = loaderBody.slice(open + 1, j); break; } }
  }
}
if (!styleObj) { console.error('loader object not found'); process.exit(1); }

// split style object into per-style sub-objects by top-level keys
const styles = [];
{
  let depth = 0, keyStart = -1;
  const push = (name, body) => styles.push({ name, body });
  let i = 0;
  while (i < styleObj.length) {
    const c = styleObj[i];
    if (c === '{') depth++;
    else if (c === '}') depth--;
    // style key pattern: name:{   (top level)
    if (depth === 0 || (depth === 1 && c === '{')) {
      // handled below
    }
    i++;
  }
}
// simpler: regex for "key:{ ... }" then brace-match
{
  const keyRe = /(?:^|,)\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*:\s*\{/g;
  let m;
  while ((m = keyRe.exec(styleObj))) {
    const name = m[1];
    const open = styleObj.indexOf('{', m.index);
    let depth = 0, end = -1;
    for (let j = open; j < styleObj.length; j++) {
      const c = styleObj[j];
      if (c === '{') depth++;
      else if (c === '}') { depth--; if (depth === 0) { end = j; break; } }
    }
    styles.push({ name, body: styleObj.slice(open + 1, end) });
  }
}
console.log('styles:', styles.map(s => s.name + '(' + s.body.length + ')'));

const stats = { written: 0, missing: [] };
for (const st of styles) {
  const entryRe = /["']?([a-z0-9][a-z0-9\-]*)["']?\s*:\s*\(\)\s*=>\s*(?:Promise\.all\(\[[^\]]*\]\)\.then\([a-z]\.bind\([a-z],(\d+)\)\)|[a-z]\.e\(\d+\)\.then\([a-z]\.bind\([a-z],(\d+)\)\))/g;
  let m, cnt = 0;
  while ((m = entryRe.exec(st.body))) {
    cnt++;
    const slug = m[1];
    const moduleId = m[2] || m[3];
    const mod = moduleIndex.get(moduleId);
    if (!mod) { stats.missing.push({ style: st.name, slug, moduleId }); continue; }
    const reg = appuiRegistry.get(slug) || { name: slug };
    const all = resolveAll(moduleId);
    const dir = path.join(outRoot, st.name, slug);
    fs.mkdirSync(dir, { recursive: true });
    const header = ['/**', ` * ${reg.name || slug}`, reg.description ? ` * ${reg.description}` : null,
      ` * slug: ${slug}`, ` * style: ${st.name}`, reg.category ? ` * category: ${reg.category}` : null,
      ' * Recovered from the public React Bits Pro docs bundle.', ' */', ''].filter(x => x !== null).join('\n');
    const parts = [`// ==== main module ${moduleId} (chunk ${mod.chunk}) ====\n` + pretty(mod.body)];
    for (const [did, dmod] of all) if (did !== moduleId) parts.push(`// ==== dep ${did} (chunk ${dmod.chunk}) ====\n` + pretty(dmod.body));
    fs.writeFileSync(path.join(dir, 'source.js'), header + parts.join('\n\n'), 'utf8');
    fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ kind: 'app-ui', style: st.name, ...reg, moduleId, deps: [...all.keys()] }, null, 2), 'utf8');
    stats.written++;
  }
  console.log(st.name, '->', cnt, 'entries');
}
fs.writeFileSync(path.join(ROOT, 'extract-appui-stats.json'), JSON.stringify(stats, null, 1));
console.log('app-ui written:', stats.written, 'missing:', stats.missing.length);
