// Build slug -> demo chunk map from the mirrored docs tree, then extract component source.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const mirror = path.join(ROOT, 'mirror-pro');
const docsDir = path.join(mirror, 'docs');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name === 'index.html') out.push(p);
  }
  return out;
}

const pages = walk(docsDir);
const map = {};
for (const p of pages) {
  const rel = p.replace(mirror, '').replace(/\\/g, '/').replace(/\/index\.html$/, '');
  const h = fs.readFileSync(p, 'utf8');
  const chunks = [...new Set([...h.matchAll(/\/_next\/static\/chunks\/(\d+\.[a-f0-9]+\.js)/g)].map(m => m[1]))];
  if (chunks.length) map[rel] = chunks;
}
fs.writeFileSync(path.join(ROOT, 'slug-chunk-map.json'), JSON.stringify(map, null, 1));
console.log('pages with demo chunk:', Object.keys(map).length, 'of', pages.length);
const comps = Object.keys(map).filter(k => k.startsWith('/docs/components/'));
const blocks = Object.keys(map).filter(k => k.startsWith('/docs/blocks/'));
const appui = Object.keys(map).filter(k => k.startsWith('/docs/app-ui/'));
console.log('components:', comps.length, 'blocks:', blocks.length, 'app-ui:', appui.length);
console.log(comps.slice(0, 5).map(k => k + ' -> ' + map[k].join(',')).join('\n'));
