// Recover every block / app-ui / component source by resolving the loader map:
//   "<slug>":()=>Promise.all([n.e(ID),...]).then(n.bind(n,MODULE_ID))
// then extracting webpack module MODULE_ID from the downloaded chunk files.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const chunkDir = path.join(ROOT, 'mirror-pro', '_next/static/chunks');
const outRoot = path.join(ROOT, 'extracted');

// ---- module index: moduleId -> {chunkFile, body} ----
const chunkFiles = fs.readdirSync(chunkDir).filter(f => f.endsWith('.js'));
const moduleIndex = new Map();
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

console.log('indexing', chunkFiles.length, 'chunks...');
for (const f of chunkFiles) {
  let t;
  try { t = fs.readFileSync(path.join(chunkDir, f), 'utf8'); } catch { continue; }
  if (!t.includes('=>{')) continue;
  chunkTexts.set(f, t);
  for (const mod of splitModules(t)) {
    if (!moduleIndex.has(mod.id)) moduleIndex.set(mod.id, { chunk: f, body: mod.body });
  }
}
console.log('modules indexed:', moduleIndex.size);

// ---- parse loader maps ----
const loaderFiles = fs.readdirSync(ROOT).filter(f => /^chunks-(blocks|appui).*\.js$/.test(f));
const loaders = new Map(); // kind -> { slug: {chunks:[], module} }
for (const lf of loaderFiles) {
  const t = fs.readFileSync(path.join(ROOT, lf), 'utf8');
  const kind = /appui/.test(lf) ? 'appui' : 'blocks';
  // match  "slug":()=>Promise.all([...]).then(n.bind(n,12345))
  for (const m of t.matchAll(/["']?([a-z0-9][a-z0-9\-]*)["']?:\(\)=>Promise\.all\(\[([^\]]*)\]\)\.then\([a-z]\.bind\([a-z],(\d+)\)\)/g)) {
    const slug = m[1];
    const ids = [...m[2].matchAll(/\.e\((\d+)\)/g)].map(x => x[1]);
    if (!loaders.has(kind)) loaders.set(kind, new Map());
    loaders.get(kind).set(slug, { chunkIds: ids, moduleId: m[3] });
  }
}
for (const [k, v] of loaders) console.log(k, 'loader entries:', v.size);

// ---- beautifier ----
function beautify(src) {
  let s = src;
  s = s.replace(/;/g, ';\n')
       .replace(/\{/g, '{\n')
       .replace(/\}/g, '\n}')
       .replace(/,(?=[a-zA-Z_"'\[])/g, ',\n');
  s = s.replace(/\n{3,}/g, '\n\n');
  return s;
}

// ---- extract ----
const stats = { written: 0, missing: [] };
const write = (kind, slug, entry, body) => {
  const dir = path.join(outRoot, kind, slug);
  fs.mkdirSync(dir, { recursive: true });
  const header = [
    '/**',
    ` * ${entry.name || slug}`,
    entry.description ? ` * ${entry.description}` : null,
    ` * slug: ${slug}`,
    entry.categoryName ? ` * category: ${entry.categoryName}` : entry.category ? ` * category: ${entry.category}` : null,
    entry.exportName ? ` * export: ${entry.exportName}` : null,
    entry.dependencies ? ` * deps: ${entry.dependencies.join(', ')}` : null,
    entry.sourcePath ? ` * original path: ${entry.sourcePath}` : null,
    ' * Recovered from the public React Bits Pro docs bundle (offline copy).',
    ' */',
    '',
  ].filter(x => x !== null).join('\n');
  fs.writeFileSync(path.join(dir, 'source.js'), header + beautify(body), 'utf8');
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify({ slug, kind, ...entry }, null, 2), 'utf8');
  stats.written++;
};

// registry metadata (names, categories, exportName) from 47549
let registry = new Map();
const regChunk = chunkTexts.get('47549-a985e6533464827c.js');
if (regChunk) {
  for (const m of regChunk.matchAll(/\{slug:"([a-z0-9\-]+)",categoryDir:"([a-z0-9\-]+)",categorySlug:"([a-z0-9\-]+)",categoryName:"([^"]*)",name:"([^"]*)",description:"([^"]*)",isNew:(!?\w+),role:"([^"]*)",exportName:"([^"]*)",dependencies:\[([^\]]*)\][^}]*sourcePath:"([^"]*)"/g)) {
    registry.set(m[1], {
      slug: m[1], categoryDir: m[2], categorySlug: m[3], categoryName: m[4],
      name: m[5], description: m[6], role: m[8], exportName: m[9],
      dependencies: m[10].split(',').map(s => s.replace(/"/g, '').trim()).filter(Boolean),
      sourcePath: m[11],
    });
  }
}
console.log('registry entries:', registry.size);

for (const [kind, map] of loaders) {
  for (const [slug, info] of map) {
    const mod = moduleIndex.get(info.moduleId);
    if (!mod) { stats.missing.push({ kind, slug, moduleId: info.moduleId, reason: 'module not found' }); continue; }
    const meta = registry.get(slug) || { name: slug };
    write(kind, slug, meta, mod.body);
  }
}

// ---- components: slug -> chunk (from slug-chunk-map) ----
const slugChunkFile = path.join(ROOT, 'slug-chunk-map.json');
if (fs.existsSync(slugChunkFile)) {
  const slugMap = JSON.parse(fs.readFileSync(slugChunkFile, 'utf8'));
  let compCount = 0;
  for (const [route, chunks] of Object.entries(slugMap)) {
    if (!route.startsWith('/docs/components/')) continue;
    const slug = route.split('/').pop();
    const bodies = [];
    for (const cf of chunks) {
      const t = chunkTexts.get(cf);
      if (!t) continue;
      for (const mod of splitModules(t)) bodies.push(mod.body);
    }
    if (!bodies.length) { stats.missing.push({ kind: 'components', slug, reason: 'no chunk text' }); continue; }
    write('components', slug, { name: slug }, bodies.join('\n\n/* ---- */\n\n'));
    compCount++;
  }
  console.log('components written:', compCount);
}

fs.writeFileSync(path.join(ROOT, 'extract2-stats.json'), JSON.stringify(stats, null, 1));
console.log('written:', stats.written, 'missing:', stats.missing.length);
if (stats.missing.length) console.log(JSON.stringify(stats.missing.slice(0, 10), null, 1));
