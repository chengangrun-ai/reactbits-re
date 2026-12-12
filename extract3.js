// Per-variant block / app-ui extraction.
// The category aggregator module does:  Z("bento-1", s.default), Z("bento-2", i.default) ...
// where s = a(55896). Resolve each referenced module to the real implementation.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const chunkDir = path.join(ROOT, 'mirror-pro', '_next/static/chunks');
const outRoot = path.join(ROOT, 'extracted');

// ---------- index all webpack modules ----------
const chunkFiles = fs.readdirSync(chunkDir).filter(f => f.endsWith('.js'));
const moduleIndex = new Map(); // id -> {chunk, body}
const chunkTexts = new Map();

function splitModules(text) {
  const marks = [];
  const re = /\{?(\d{2,6}):\(([a-z]),([a-z]),([a-z])\)=>\{/g;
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

// ---------- pretty printer (conservative: keep code intact, add line breaks) ----------
function pretty(src) {
  let s = src;
  // break after ) { and , at depth boundaries is risky; instead break after ; and after }{ sequences
  s = s.replace(/;/g, ';\n');
  s = s.replace(/\},(?=[a-zA-Z_$"'])/g, '},\n');
  s = s.replace(/\n{3,}/g, '\n\n');
  return s;
}

// ---------- resolve a module and its transitive imports ----------
const seen = new Set();
function collectModules(moduleId, depth = 0, acc = []) {
  if (seen.has(moduleId) || depth > 6) return acc;
  seen.add(moduleId);
  const mod = moduleIndex.get(moduleId);
  if (!mod) return acc;
  acc.push({ id: moduleId, chunk: mod.chunk, body: mod.body });
  // find dependencies  a(12345)  inside the body (webpack require)
  const deps = new Set();
  for (const m of mod.body.matchAll(/[a-zA-Z_$]\((\d{2,6})\)/g)) {
    const d = m[1];
    if (d !== moduleId && !d.startsWith('95')) deps.add(d); // 95xxx are react/jsx runtime
  }
  for (const d of deps) collectModules(d, depth + 1, acc);
  return acc;
}

// ---------- registry + loaders ----------
let registry = new Map();
const regChunk = chunkTexts.get('47549-a985e6533464827c.js');
if (regChunk) {
  const objRe = /\{slug:"([a-z0-9\-]+)",categoryDir:"([a-z0-9\-]+)",categorySlug:"([a-z0-9\-]+)",categoryName:"([^"]*)",name:"([^"]*)",description:"([^"]*)",isNew:(?:!0|!1),role:"([^"]*)",exportName:"([^"]*)",dependencies:\[([^\]]*)\][^}]*sourcePath:"([^"]*)"/g;
  let m;
  while ((m = objRe.exec(regChunk))) {
    registry.set(m[1], {
      slug: m[1], categoryDir: m[2], categoryName: m[4], name: m[5],
      description: m[6], role: m[7], exportName: m[8],
      dependencies: m[9].split(',').map(s => s.replace(/"/g, '').trim()).filter(Boolean),
      sourcePath: m[10],
    });
  }
}
console.log('registry:', registry.size);

// loader maps: slug -> aggregator module
const aggregators = []; // {kind, slug(category), moduleId}
for (const lf of fs.readdirSync(ROOT).filter(f => /^chunks-(blocks|appui).*\.js$/.test(f))) {
  const t = fs.readFileSync(path.join(ROOT, lf), 'utf8');
  const kind = /appui/.test(lf) ? 'appui' : 'blocks';
  for (const m of t.matchAll(/["']?([a-z0-9][a-z0-9\-]*)["']?:\(\)=>Promise\.all\(\[[^\]]*\]\)\.then\([a-z]\.bind\([a-z],(\d+)\)\)/g)) {
    aggregators.push({ kind, category: m[1], moduleId: m[2] });
  }
}
console.log('aggregators:', aggregators.length);

// ---------- extract per variant ----------
const stats = { variants: 0, missing: [] };
for (const agg of aggregators) {
  const mod = moduleIndex.get(agg.moduleId);
  if (!mod) { stats.missing.push({ ...agg, reason: 'aggregator missing' }); continue; }
  const body = mod.body;

  // build local var -> moduleId map:  var s=a(55896),i=a(28533)...
  const vars = new Map();
  for (const m of body.matchAll(/([a-zA-Z_$][a-zA-Z0-9_$]*)=([a-zA-Z_$][a-zA-Z0-9_$]*)\((\d{2,6})\)/g)) {
    vars.set(m[1], { alias: m[2], moduleId: m[3] });
  }
  // the webpack require alias is the 3rd param name of the module header, e.g. (e,t,a)=>  -> a
  const headMatch = body.match(/^\d+:\s*\(([a-z]),\s*([a-z]),\s*([a-z])\)=>/);
  const requireAlias = headMatch ? headMatch[3] : 'a';

  // Z("bento-1", s.default)  ->  variant slug + module
  const variants = [];
  for (const m of body.matchAll(/[A-Za-z_$][A-Za-z0-9_$]*\("([a-z0-9\-]+)",\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\.default\)/g)) {
    const vSlug = m[1];
    const local = m[2];
    const v = vars.get(local);
    variants.push({ slug: vSlug, moduleId: v ? v.moduleId : null, local });
  }

  // if the aggregator itself is the whole category (no variants found), record it
  if (!variants.length) {
    stats.missing.push({ ...agg, reason: 'no variant list' });
    continue;
  }

  for (const v of variants) {
    if (!v.moduleId) { stats.missing.push({ kind: agg.kind, slug: v.slug, reason: 'unresolved var ' + v.local }); continue; }
    const mods = collectModules(v.moduleId, 0, []);
    const main = mods[0];
    if (!main) { stats.missing.push({ kind: agg.kind, slug: v.slug, reason: 'module body missing' }); continue; }
    const reg = registry.get(v.slug) || { name: v.slug };
    const dir = path.join(outRoot, agg.kind, v.slug);
    fs.mkdirSync(dir, { recursive: true });
    const header = [
      '/**',
      ` * ${reg.name || v.slug}`,
      reg.description ? ` * ${reg.description}` : null,
      ` * slug: ${v.slug}`,
      reg.categoryName ? ` * category: ${reg.categoryName}` : null,
      reg.exportName ? ` * export: ${reg.exportName}` : null,
      reg.dependencies && reg.dependencies.length ? ` * deps: ${reg.dependencies.join(', ')}` : null,
      reg.sourcePath ? ` * original: ${reg.sourcePath}` : null,
      ' * Recovered from the public React Bits Pro docs bundle.',
      ' */',
      '',
    ].filter(x => x !== null).join('\n');

    const parts = [`// ==== main module ${main.id} (chunk ${main.chunk}) ====\n` + pretty(main.body)];
    for (const dep of mods.slice(1)) {
      parts.push(`// ==== dependency module ${dep.id} (chunk ${dep.chunk}) ====\n` + pretty(dep.body));
    }
    fs.writeFileSync(path.join(dir, 'source.js'), header + parts.join('\n\n'), 'utf8');
    fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ kind: agg.kind, ...reg, category: agg.category, moduleId: v.moduleId }, null, 2), 'utf8');
    stats.variants++;
  }
  console.log(agg.kind, agg.category, '->', variants.length, 'variants');
}

fs.writeFileSync(path.join(ROOT, 'extract3-stats.json'), JSON.stringify(stats, null, 1));
console.log('variants written:', stats.variants, 'missing:', stats.missing.length);
