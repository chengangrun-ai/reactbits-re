// Split the shared blocks/app-ui implementation chunk into per-module source files,
// then pair modules to slugs using the registry chunk (47549-*) that lists exportName.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const chunkDir = path.join(ROOT, 'mirror-pro', '_next/static/chunks');

const CHUNKS = process.argv.slice(2);
if (!CHUNKS.length) { console.error('usage: node split-blocks.js <chunkfile> [more...]'); process.exit(1); }

function splitModules(text) {
  // webpack: {12345:(e,t,a)=>{...},67890:(e,t,a)=>{...}}
  const mods = [];
  const re = /\{?(\d{2,6}):\(([a-z]),([a-z]),([a-z])\)=>\{/g;
  const marks = [];
  let m;
  while ((m = re.exec(text))) marks.push({ id: m[1], start: m.index, bodyStart: m.index + m[0].length - 1 });
  for (let i = 0; i < marks.length; i++) {
    const end = i + 1 < marks.length ? marks[i + 1].start : text.length;
    mods.push({ id: marks[i].id, body: text.slice(marks[i].start, end) });
  }
  return mods;
}

function beautify(src) {
  return src.replace(/;/g, ';\n').replace(/\{/g, '{\n').replace(/\}/g, '\n}').replace(/\n{3,}/g, '\n\n');
}

const outRoot = path.join(ROOT, 'extracted', 'raw-modules');
fs.mkdirSync(outRoot, { recursive: true });

for (const cf of CHUNKS) {
  const p = path.join(chunkDir, cf);
  if (!fs.existsSync(p)) { console.log('missing', cf); continue; }
  const text = fs.readFileSync(p, 'utf8');
  const mods = splitModules(text);
  const dir = path.join(outRoot, cf.replace(/\.js$/, ''));
  fs.mkdirSync(dir, { recursive: true });
  let i = 0;
  for (const mod of mods) {
    fs.writeFileSync(path.join(dir, `${String(i).padStart(3, '0')}-${mod.id}.js`), beautify(mod.body), 'utf8');
    i++;
  }
  console.log(cf, '->', mods.length, 'modules');
}
