// Final extractor: for each category, find its aggregator module (the one exporting `entries`),
// then resolve every `{slug:"hero-1",component:i.Hero1}` to the real webpack module and dump it.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const chunkDir = path.join(ROOT, 'mirror-pro', '_next/static/chunks');
const outRoot = path.join(ROOT, 'extracted');

// ---------- index modules ----------
const moduleIndex = new Map(); // id -> {chunk, body}
const chunkTexts = new Map();
function splitModules(text) {
  const marks = [];
  const re = /\{?(\d{2,6}):\(([a-z]),([a-z]),([a-z])(?:,[a-z])?\)=>\{|\{?(\d{2,6}):\(([a-z]),([a-z])\)=>\{|\{?(\d{2,6}):\(([a-z])\)=>\{/g;
  let m;
  while ((m = re.exec(text))) marks.push({ id: m[1] || m[5] || m[8], start: m.index });
  const out = [];
  for (let i = 0; i < marks.length; i++) {
    const end = i + 1 < marks.length ? marks[i + 1].start : text.length;
    out.push({ id: marks[i].id, body: text.slice(marks[i].start, end) });
  }
  return out;
}
const chunkFiles = fs.readdirSync(chunkDir).filter(f => f.endsWith('.js'));
for (const f of chunkFiles) {
  let t;
  try { t = fs.readFileSync(path.join(chunkDir, f), 'utf8'); } catch { continue; }
  chunkTexts.set(f, t);
  for (const mod of splitModules(t)) if (!moduleIndex.has(mod.id)) moduleIndex.set(mod.id, { chunk: f, body: mod.body });
}
console.log('modules:', moduleIndex.size);

// ---------- registry ----------
let registry = new Map();
const regText = chunkTexts.get('47549-a985e6533464827c.js') || '';
const objRe = /\{slug:"([a-z0-9\-]+)",categoryDir:"[^"]*",categorySlug:"[^"]*",categoryName:"([^"]*)",name:"([^"]*)",description:"([^"]*)",isNew:(?:!0|!1),role:"([^"]*)",exportName:"([^"]*)",dependencies:\[([^\]]*)\][^}]*sourcePath:"([^"]*)"/g;
let rm;
while ((rm = objRe.exec(regText))) {
  registry.set(rm[1], {
    slug: rm[1], categoryName: rm[2], name: rm[3], description: rm[4],
    role: rm[5], exportName: rm[6],
    dependencies: rm[7].split(',').map(s => s.replace(/"/g, '').trim()).filter(Boolean),
    sourcePath: rm[8],
  });
}
console.log('registry:', registry.size);

// ---------- pretty ----------
function pretty(src) {
  return src
    .replace(/;(?=[a-zA-Z_$(\[{"'`!~+\-])/g, ';\n')
    .replace(/,(?=[a-zA-Z_$(\[{"'`!~+\-0-9])/g, ',\n')
    .replace(/\n{3,}/g, '\n\n');
}

// ---------- find aggregator modules (export entries) ----------
const aggregators = [];
for (const [id, mod] of moduleIndex) {
  if (mod.body.includes('entries:()=>') && mod.body.includes('slug:"')) {
    aggregators.push({ id, chunk: mod.chunk, body: mod.body });
  }
}
console.log('aggregator modules:', aggregators.length);

// ---------- resolve component references ----------
function resolveAll(startId, depth = 0, acc = new Map()) {
  if (depth > 8 || acc.has(startId)) return acc;
  const mod = moduleIndex.get(startId);
  if (!mod) return acc;
  acc.set(startId, mod);
  const deps = new Set();
  for (const m of mod.body.matchAll(/[a-zA-Z_$]\((\d{2,6})\)/g)) deps.add(m[1]);
  for (const d of deps) if (!acc.has(d) && moduleIndex.has(d)) resolveAll(d, depth + 1, acc);
  return acc;
}

const stats = { written: 0, missing: [] };
const lines = [];
for (const agg of aggregators) {
  // module var alias: header (e,t,a) => alias a
  const headMatch = agg.body.match(/^\d+:\s*\(([a-z]),\s*([a-z]),\s*([a-z])\)=>/);
  const alias = headMatch ? headMatch[3] : 'a';
  // var map local -> moduleId
  const vars = new Map();
  for (const m of agg.body.matchAll(/([a-zA-Z_$][a-zA-Z0-9_$]*)=([a-zA-Z_$][a-zA-Z0-9_$]*)\((\d{2,6})\)/g)) vars.set(m[1], m[3]);

  // entries array: {slug:"hero-1",component:i.Hero1,minHeight:700}
  const entries = [];
  for (const m of agg.body.matchAll(/\{slug:"([a-z0-9\-]+)",component:([a-zA-Z_$][a-zA-Z0-9_$]*)\.([A-Za-z0-9_$]+)/g)) {
    const local = m[2];
    entries.push({ slug: m[1], exportName: m[3], moduleId: vars.get(local) || null });
  }
  if (!entries.length) { stats.missing.push({ aggId: agg.id, reason: 'no entries parsed' }); continue; }

  const categoryName = registry.get(entries[0].slug)?.categoryName || agg.id;
  lines.push(`category ${categoryName}: ${entries.length} variants (aggregator module ${agg.id})`);

  for (const e of entries) {
    if (!e.moduleId) { stats.missing.push({ slug: e.slug, reason: 'unresolved module var' }); continue; }
    const mod = moduleIndex.get(e.moduleId);
    if (!mod) { stats.missing.push({ slug: e.slug, reason: 'module missing ' + e.moduleId }); continue; }
    const reg = registry.get(e.slug) || { name: e.slug };
    const all = resolveAll(e.moduleId);
    const dir = path.join(outRoot, 'blocks', e.slug);
    fs.mkdirSync(dir, { recursive: true });
    const header = [
      '/**',
      ` * ${reg.name || e.slug}`,
      reg.description ? ` * ${reg.description}` : null,
      ` * slug: ${e.slug}`,
      reg.categoryName ? ` * category: ${reg.categoryName}` : null,
      ` * export: ${reg.exportName || e.exportName}`,
      reg.dependencies && reg.dependencies.length ? ` * deps: ${reg.dependencies.join(', ')}` : null,
      reg.sourcePath ? ` * original: ${reg.sourcePath}` : null,
      ' * Recovered from the public React Bits Pro docs bundle.',
      ' */',
      '',
    ].filter(x => x !== null).join('\n');
    const parts = [`// ==== main module ${e.moduleId} (chunk ${mod.chunk}) ====\n` + pretty(mod.body)];
    for (const [did, dmod] of all) {
      if (did === e.moduleId) continue;
      parts.push(`// ==== dep module ${did} (chunk ${dmod.chunk}) ====\n` + pretty(dmod.body));
    }
    fs.writeFileSync(path.join(dir, 'source.js'), header + parts.join('\n\n'), 'utf8');
    fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ kind: 'block', ...reg, category: categoryName, moduleId: e.moduleId, deps: [...all.keys()] }, null, 2), 'utf8');
    stats.written++;
  }
}
console.log(lines.join('\n'));
fs.writeFileSync(path.join(ROOT, 'extract4-stats.json'), JSON.stringify(stats, null, 1));
console.log('written:', stats.written, 'missing:', stats.missing.length);
