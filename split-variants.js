// Split an aggregated app-ui / block source into per-variant files using the
// `{"<slug>":function(){ ... }}` (or `{"<slug>":()=>{...}}`) registry object inside the module.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const src = process.argv[2];
const kind = process.argv[3] || 'app-ui';
if (!src) { console.error('usage: node split-variants.js <source.js> [kind]'); process.exit(1); }

const text = fs.readFileSync(src, 'utf8');
const outBase = path.dirname(src);
const outRoot = path.join(outBase, 'variants');
fs.mkdirSync(outRoot, { recursive: true });

// find the registry object: {"slug-1":function(  ... }, "slug-2":function( ...
const keyRe = /["']?([a-z][a-z0-9]*(?:-[a-z0-9]+)*-\d+)["']?\s*:\s*(?:function\s*\(|\(\)\s*=>|\([a-z,)\s]*\)\s*=>|\w+\s*=>)/g;
const marks = [];
let m;
while ((m = keyRe.exec(text))) {
  marks.push({ slug: m[1], start: m.index, bodyStart: m.index });
}
if (!marks.length) {
  console.log('no variant registry found in', path.basename(src));
  process.exit(0);
}
// find where the registry object ends (closing of the outer object)
// simply cut each variant at the next variant start
const parts = [];
for (let i = 0; i < marks.length; i++) {
  const startIdx = marks[i].start;
  const endIdx = i + 1 < marks.length ? marks[i + 1].start : text.length;
  let body = text.slice(startIdx, endIdx).trim();
  // strip trailing comma / closing braces noise
  body = body.replace(/[,\s]+$/, '');
  parts.push({ slug: marks[i].slug, body });
}

// shared prefix (imports and helpers) = everything before the first variant key
const shared = text.slice(0, marks[0].start);
fs.writeFileSync(path.join(outRoot, '_shared.js'), shared, 'utf8');

let n = 0;
for (const p of parts) {
  const dir = path.join(outRoot, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'source.js'), `/* ${p.slug} — extracted from ${path.basename(src)} */\n` + p.body + '\n', 'utf8');
  n++;
}
console.log(`${path.basename(src)}: split ${n} variants -> ${outRoot}`);
console.log(parts.map(p => p.slug).join(', '));
