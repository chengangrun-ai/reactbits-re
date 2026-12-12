// Rebuild component exports with metadata and per-slug source files.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const chunkDir = path.join(ROOT, 'mirror-pro', '_next/static/chunks');
const outRoot = path.join(ROOT, 'exports', 'components');
const meta = JSON.parse(fs.readFileSync(path.join(ROOT, 'components-meta.json'), 'utf8'));
const slugChunk = JSON.parse(fs.readFileSync(path.join(ROOT, 'slug-chunk-map.json'), 'utf8'));

const pretty = s => s
  .replace(/;(?=[a-zA-Z_$(\[{"'`!~+\-])/g, ';\n')
  .replace(/,(?=[a-zA-Z_$(\[{"'`!~+\-0-9])/g, ',\n')
  .replace(/\n{3,}/g, '\n\n');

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

let written = 0;
const missing = [];
for (const c of meta) {
  const route = `/docs/components/${c.slug}`;
  const chunks = slugChunk[route];
  if (!chunks) { missing.push({ slug: c.slug, reason: 'no chunk mapping' }); continue; }
  const bodies = [];
  for (const cf of chunks) {
    const p = path.join(chunkDir, cf);
    if (!fs.existsSync(p)) { missing.push({ slug: c.slug, reason: 'chunk missing ' + cf }); continue; }
    const t = fs.readFileSync(p, 'utf8');
    for (const mod of splitModules(t)) bodies.push(`// ---- chunk ${cf} ----\n` + pretty(mod.body));
  }
  if (!bodies.length) { missing.push({ slug: c.slug, reason: 'no module bodies' }); continue; }
  const dir = path.join(outRoot, c.slug);
  fs.mkdirSync(dir, { recursive: true });
  const header = [
    '/**',
    ` * ${c.name}`,
    ` * ${c.description}`,
    ` * slug: ${c.slug}`,
    ` * tier: ${c.tier}`,
    ` * tags: ${(c.tags || []).join(', ')}`,
    ' * Recovered from the public React Bits Pro docs bundle.',
    ' */',
    '',
  ].join('\n');
  fs.writeFileSync(path.join(dir, 'source.js'), header + bodies.join('\n\n'), 'utf8');
  fs.writeFileSync(path.join(dir, 'meta.json'), JSON.stringify(c, null, 2), 'utf8');
  written++;
}
console.log('components written:', written, 'missing:', missing.length);
if (missing.length) console.log(JSON.stringify(missing.slice(0, 10), null, 1));
fs.writeFileSync(path.join(ROOT, 'extract-components-final.json'), JSON.stringify({ written, missing }, null, 1));
