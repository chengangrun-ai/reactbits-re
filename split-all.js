// Batch-split every aggregated category source into per-variant files.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re/extracted';

function splitFile(src) {
  const text = fs.readFileSync(src, 'utf8');
  const keyRe = /["']?([a-z][a-z0-9]*(?:-[a-z0-9]+)*-\d+)["']?\s*:\s*(?:function\s*\(|\(\)\s*=>|\([a-z,)\s]*\)\s*=>|\w+\s*=>)/g;
  const marks = [];
  let m;
  while ((m = keyRe.exec(text))) marks.push({ slug: m[1], start: m.index });
  if (!marks.length) return 0;
  const outRoot = path.join(path.dirname(src), 'variants');
  fs.mkdirSync(outRoot, { recursive: true });
  const shared = text.slice(0, marks[0].start);
  fs.writeFileSync(path.join(outRoot, '_shared.js'), shared, 'utf8');
  let n = 0;
  for (let i = 0; i < marks.length; i++) {
    const endIdx = i + 1 < marks.length ? marks[i + 1].start : text.length;
    let body = text.slice(marks[i].start, endIdx).trim().replace(/[,\s]+$/, '');
    const dir = path.join(outRoot, marks[i].slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'source.js'), `/* ${marks[i].slug} */\n` + body + '\n', 'utf8');
    n++;
  }
  return n;
}

const results = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'variants') walk(p); }
    else if (e.name === 'source.js') {
      const n = splitFile(p);
      if (n) results.push({ file: path.relative(ROOT, p), variants: n });
    }
  }
}
walk(ROOT);
const total = results.reduce((a, b) => a + b.variants, 0);
console.log('split files:', results.length, 'total variants:', total);
fs.writeFileSync(path.join(ROOT, '..', 'split-report.json'), JSON.stringify(results, null, 1));
for (const r of results.slice(0, 15)) console.log('  ', r.file, '->', r.variants);
