// Comprehensive block extractor — handles BOTH aggregator forms:
//   A) {slug:"hero-1",component:i.Hero1,minHeight:700}
//   B) Z("bento-1", s.default)
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const chunkDir = path.join(ROOT, 'mirror-pro', '_next/static/chunks');
const outRoot = path.join(ROOT, 'exports', 'blocks');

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
console.log('modules:', moduleIndex.size);

const pretty = s => s
  .replace(/;(?=[a-zA-Z_$(\[{"'`!~+\-])/g, ';\n')
  .replace(/,(?=[a-zA-Z_$(\[{"'`!~+\-0-9])/g, ',\n')
  .replace(/\n{3,}/g, '\n\n');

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

// ---- registry (300 block variants with metadata) ----
const registry = new Map();
{
  const regText = chunkTexts.get('47549-a985e6533464827c.js') || '';
  const re = /\{slug:"([a-z0-9\-]+)",categoryDir:"([^"]*)",categorySlug:"([^"]*)",categoryName:"([^"]*)",name:"([^"]*)",description:"([^"]*)",isNew:(?:!0|!1),role:"([^"]*)",exportName:"([^"]*)",dependencies:\[([^\]]*)\][^}]*sourcePath:"([^"]*)"/g;
  let m;
  while ((m = re.exec(regText))) {
    registry.set(m[1], {
      slug: m[1], categoryDir: m[2], categorySlug: m[3], categoryName: m[4],
      name: m[5], description: m[6], role: m[7], exportName: m[8],
      dependencies: m[9].split(',').map(s => s.replace(/"/g, '').trim()).filter(Boolean),
      sourcePath: m[10],
    });
  }
}
console.log('registry variants:', registry.size);

// ---- find block aggregator modules (those exporting `entries`) ----
// app-ui aggregators also export entries, so distinguish by: their slugs must be in the block registry.
const aggregators = [];
for (const [id, mod] of moduleIndex) {
  if (!mod.body.includes('entries:()=>')) continue;
  const hasBlockSlug = [...registry.keys()].some(s => mod.body.includes(`"${s}"`));
  if (hasBlockSlug) aggregators.push({ id, chunk: mod.chunk, body: mod.body });
}
console.log('block aggregators:', aggregators.length);

const stats = { written: 0, missing: [] };
for (const agg of aggregators) {
  // local var -> moduleId
  const vars = new Map();
  for (const m of agg.body.matchAll(/([a-zA-Z_$][a-zA-Z0-9_$]*)=([a-zA-Z_$][a-zA-Z0-9_$]*)\((\d{2,6})\)/g)) vars.set(m[1], m[3]);

  const found = [];
  // form A: {slug:"x",component:var.Export}
  for (const m of agg.body.matchAll(/\{slug:"([a-z0-9\-]+)",component:([a-zA-Z_$][a-zA-Z0-9_$]*)\.([A-Za-z0-9_$]+)/g)) {
    found.push({ slug: m[1], moduleId: vars.get(m[2]) || null, exportName: m[3] });
  }
  // form B: Z("x", var.default)
  for (const m of agg.body.matchAll(/[A-Za-z_$][A-Za-z0-9_$]*\("([a-z0-9\-]+)",\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\.([A-Za-z0-9_$]+)\)/g)) {
    if (found.some(f => f.slug === m[1])) continue;
    found.push({ slug: m[1], moduleId: vars.get(m[2]) || null, exportName: m[3] });
  }

  const cats = new Set(found.filter(f => registry.has(f.slug)).map(f => registry.get(f.slug).categoryName));
  console.log(`  aggregator ${agg.id}: ${found.length} entries, categories: ${[...cats].join('/')}`);

  for (const e of found) {
    if (!registry.has(e.slug)) continue;      // skip app-ui leakage
    if (!e.moduleId) { stats.missing.push({ slug: e.slug, reason: 'unresolved var' }); continue; }
    const mod = moduleIndex.get(e.moduleId);
    if (!mod) { stats.missing.push({ slug: e.slug, reason: 'module ' + e.moduleId + ' not found' }); continue; }
    const reg = registry.get(e.slug);
    const all = resolveAll(e.moduleId);
    const dir = path.join(outRoot, e.slug);
    fs.mkdirSync(dir, { recursive: true });
    const header = [
      '/**',
      ` * ${reg.name}`,
      ` * ${reg.description}`,
      ` * slug: ${e.slug}`,
      ` * category: ${reg.categoryName}`,
      ` * export: ${reg.exportName}`,
      reg.dependencies.length ? ` * deps: ${reg.dependencies.join(', ')}` : ' * deps: none',
      ` * original: ${reg.sourcePath}`,
      ' * Recovered from the public React Bits Pro docs bundle.',
      ' */',
      '',
    ].join('\n');
    const parts = [`// ==== main module ${e.moduleId} (chunk ${mod.chunk}) ====\n` + pretty(mod.body)];
    for (const [did, dmod] of all) if (did !== e.moduleId) parts.push(`// ==== dep ${did} (chunk ${dmod.chunk}) ====\n` + pretty(dmod.body));
    fs.writeFileSync(path.join(dir, 'source.js'), header + parts.join('\n\n'), 'utf8');
    fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ ...reg, moduleId: e.moduleId, deps: [...all.keys()] }, null, 2), 'utf8');
    stats.written++;
  }
}
fs.writeFileSync(path.join(ROOT, 'extract-blocks-final.json'), JSON.stringify(stats, null, 1));
console.log('block variants written:', stats.written, 'missing:', stats.missing.length);
if (stats.missing.length) console.log(JSON.stringify(stats.missing.slice(0, 10), null, 1));
