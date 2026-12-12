// Download EVERY Next.js chunk referenced by the webpack runtime, then split each into
// webpack modules so block/app-ui sources can be recovered per variant.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const mirror = path.join(ROOT, 'mirror-pro');
const chunkDir = path.join(mirror, '_next/static/chunks');
const BASE = 'https://pro.reactbits.dev/_next/static/chunks/';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';

// ---- 1. parse webpack runtime chunk-id -> filename map ----
function buildChunkMap() {
  const rt = fs.readFileSync(path.join(chunkDir, 'webpack-9b5a3d0f56973969.js'), 'utf8');
  const map = new Map(); // id -> filename
  // h.u=c=> <ternaries> ... :"static/chunks/"+c+"-hash.js"
  const fnStart = rt.indexOf('h.u=c=>');
  const fnEnd = rt.indexOf(',h.miniCssF', fnStart) > 0 ? rt.indexOf(',h.miniCssF', fnStart) : fnStart + 60000;
  const fn = rt.slice(fnStart, fnEnd);
  // explicit: 12345===c?"static/chunks/xxx.js"
  for (const m of fn.matchAll(/(\d+)===c\?"static\/chunks\/([A-Za-z0-9_\-\.]+\.js)"/g)) map.set(m[1], m[2]);
  // generic: "static/chunks/"+c+"-HASH.js"
  for (const m of fn.matchAll(/"static\/chunks\/"\+c\+"-([a-f0-9]+)\.js"/g)) {
    // we cannot know which ids use this pattern without the ternary; record suffix
    map.set('__generic__' + m[1], m[1]);
  }
  return { map, fn };
}

const { map, fn } = buildChunkMap();
console.log('explicit chunk map entries:', [...map.keys()].filter(k => !k.startsWith('__')).length);
console.log('generic suffixes:', [...map.keys()].filter(k => k.startsWith('__')).length);

// ---- 2. parse the block/app-ui loader map to learn every chunk id ----
const loaders = [];
for (const f of ['chunks-blocks-variant-page.js', 'chunks-blocks-page.js', 'chunks-appui-variant-page.js']) {
  const p = path.join(ROOT, f);
  if (fs.existsSync(p)) loaders.push(p);
}
// also scan every downloaded chunk for n.e(<id>) references
const ids = new Set();
for (const f of fs.readdirSync(chunkDir)) {
  if (!f.endsWith('.js')) continue;
  const t = fs.readFileSync(path.join(chunkDir, f), 'utf8');
  for (const m of t.matchAll(/n\.e\((\d+)\)/g)) ids.add(m[1]);
  for (const m of t.matchAll(/\.e\((\d+)\)/g)) ids.add(m[1]);
}
for (const f of ['chunks-blocks-variant-page.js', 'chunks-blocks-page.js', 'chunks-appui-variant-page.js']) {
  const p = path.join(ROOT, f);
  if (fs.existsSync(p)) {
    const t = fs.readFileSync(p, 'utf8');
    for (const m of t.matchAll(/\.e\((\d+)\)/g)) ids.add(m[1]);
  }
}
console.log('total referenced chunk ids:', ids.size);

// ---- 3. resolve id -> filename and download ----
function resolveName(id) {
  if (map.has(id)) return map.get(id);
  const generic = [...map.entries()].filter(([k]) => k.startsWith('__generic__'));
  // We cannot disambiguate generically; try each suffix by HEAD request later.
  return null;
}

const toDownload = [];
const unresolved = [];
for (const id of ids) {
  const name = resolveName(id);
  if (name) toDownload.push({ id, name });
  else unresolved.push(id);
}
console.log('resolvable:', toDownload.length, 'unresolved:', unresolved.length);

// for unresolved, try the generic patterns by fetching and checking status
(async () => {
  const genericSuffixes = [...map.entries()].filter(([k]) => k.startsWith('__generic__')).map(([, v]) => v);
  let ok = 0, fail = 0;
  const saved = [];
  for (const { id, name } of toDownload) {
    const dest = path.join(chunkDir, name);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { ok++; continue; }
    try {
      const res = await fetch(BASE + name, { headers: { 'user-agent': UA } });
      if (!res.ok) { fail++; continue; }
      fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
      ok++; saved.push(name);
    } catch { fail++; }
  }
  // unresolved: try each generic suffix
  for (const id of unresolved) {
    let done = false;
    for (const suf of genericSuffixes) {
      const name = `${id}-${suf}.js`;
      const dest = path.join(chunkDir, name);
      if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { ok++; done = true; break; }
      try {
        const res = await fetch(BASE + name, { headers: { 'user-agent': UA } });
        if (res.ok) { fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer())); ok++; saved.push(name); done = true; break; }
      } catch {}
    }
    if (!done) fail++;
  }
  console.log('downloaded ok:', ok, 'fail:', fail, 'new:', saved.length);
  fs.writeFileSync(path.join(ROOT, 'chunk-download.json'), JSON.stringify({ ok, fail, saved }, null, 1));
})();
