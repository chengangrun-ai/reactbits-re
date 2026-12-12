// Download any chunk file that a webpack module still needs (missing module ids).
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const chunkDir = path.join(ROOT, 'mirror-pro', '_next/static/chunks');
const BASE = 'https://pro.reactbits.dev/';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36';

const rt = fs.readFileSync(path.join(chunkDir, 'webpack-9b5a3d0f56973969.js'), 'utf8');
const start = rt.indexOf('h.u=c=>');
const fnEnd = rt.indexOf(',h.miniCssF', start);
let fn = rt.slice(start + 7, fnEnd).trim();
if (fn.endsWith(',')) fn = fn.slice(0, -1);
// eslint-disable-next-line no-new-func
const resolver = new Function('c', 'return (' + fn + ');');

// every chunk id referenced by any loader map or aggregator
const ids = new Set();
for (const f of fs.readdirSync(ROOT).filter(f => /^chunks-.*\.js$/.test(f))) {
  const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
  for (const m of t.matchAll(/\.e\((\d+)\)/g)) ids.add(m[1]);
}
for (const f of fs.readdirSync(chunkDir).filter(f => f.endsWith('.js'))) {
  const t = fs.readFileSync(path.join(chunkDir, f), 'utf8');
  for (const m of t.matchAll(/\.e\((\d+)\)/g)) ids.add(m[1]);
}
console.log('chunk ids referenced:', ids.size);

// modules present on disk
const moduleIds = new Set();
for (const f of fs.readdirSync(chunkDir).filter(f => f.endsWith('.js'))) {
  const t = fs.readFileSync(path.join(chunkDir, f), 'utf8');
  for (const m of t.matchAll(/\{?(\d{2,6}):\(([a-z]),([a-z]),([a-z])\)=>\{/g)) moduleIds.add(m[1]);
}
console.log('modules present:', moduleIds.size);

// which aggregators reference a module we do not have?
const missingAgg = [];
for (const f of fs.readdirSync(ROOT).filter(f => /^chunks-.*\.js$/.test(f))) {
  const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
  for (const m of t.matchAll(/"([a-z0-9\-]+)":\(\)=>Promise\.all\(\[[^\]]*\]\)\.then\([a-z]\.bind\([a-z],(\d+)\)\)/g)) {
    if (!moduleIds.has(m[2])) missingAgg.push({ slug: m[1], moduleId: m[2] });
  }
}
console.log('aggregators with missing module:', missingAgg.length, missingAgg.slice(0, 10));

(async () => {
  let ok = 0, bad = 0;
  for (const id of ids) {
    let name;
    try { name = resolver(Number(id)); } catch { continue; }
    if (!name || !name.endsWith('.js')) continue;
    const file = name.replace('static/chunks/', '');
    const dest = path.join(chunkDir, file);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) continue;
    try {
      const res = await fetch(BASE + name, { headers: { 'user-agent': UA } });
      if (!res.ok) { bad++; continue; }
      fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
      ok++;
    } catch { bad++; }
  }
  console.log('downloaded missing:', ok, 'failed:', bad);
})();
