// Build an index of every demo chunk in the mirrored docs site: map chunk -> component slug.
// Strategy: the docs page for slug X dynamically imports chunk Y. That mapping lives in the
// docs page RSC payload / route manifest. We instead pair each demo chunk with the component
// metadata by inspecting distinctive strings (prop names, classnames) and cross-checking.
const fs = require('fs');
const path = require('path');

const root = process.argv[2] || path.join(__dirname, 'mirror-pro');
const chunkDir = path.join(root, '_next', 'static', 'chunks');
const files = fs.readdirSync(chunkDir).filter(f => /^\d+\.[a-f0-9]+\.js$/.test(f));

const out = [];
for (const f of files) {
  const t = fs.readFileSync(path.join(chunkDir, f), 'utf8');
  // heuristic slug: the chunk often contains the demo filename or a "data-slug"
  const slugHints = [];
  for (const m of t.matchAll(/["'`]([a-z][a-z0-9]*(?:-[a-z0-9]+){1,3})["'`]/g)) slugHints.push(m[1]);
  const uniq = [...new Set(slugHints)].slice(0, 60);
  out.push({ chunk: f, size: t.length, hints: uniq });
}
fs.writeFileSync('demo-chunks.json', JSON.stringify(out, null, 1));
console.log('chunks', out.length);
console.log(out.slice(0, 5).map(o => o.chunk + ' :: ' + o.hints.slice(0, 8).join(',')).join('\n'));
