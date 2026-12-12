const fs = require('fs');
const path = require('path');
const chunkDir = 'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks';
const BASE = 'https://pro.reactbits.dev/_next/static/chunks/';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36';

const rt = fs.readFileSync(path.join(chunkDir, 'webpack-9b5a3d0f56973969.js'), 'utf8');
const start = rt.indexOf('h.u=c=>');
const fnEnd = rt.indexOf(',h.miniCssF', start);
let fn = rt.slice(start + 7, fnEnd).trim();
if (fn.endsWith(',')) fn = fn.slice(0, -1);
const resolver = new Function('c', 'return (' + fn + ');');

// every chunk id referenced anywhere
const ids = new Set();
const scan = dir => {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) continue;
    if (!f.endsWith('.js')) continue;
    const t = fs.readFileSync(p, 'utf8');
    for (const m of t.matchAll(/\.e\((\d+)\)/g)) ids.add(m[1]);
  }
};
scan('C:/Cami chan/dsh工作塔台/reactbits-re');
scan(chunkDir);
console.log('ids:', ids.size);

(async () => {
  let ok = 0, skip = 0, bad = 0;
  const badList = [];
  for (const id of ids) {
    let name;
    try { name = resolver(Number(id)); } catch { badList.push({ id, why: 'resolve-throw' }); bad++; continue; }
    if (!name || !name.endsWith('.js') || name.includes('undefined')) { badList.push({ id, name }); bad++; continue; }
    const file = path.basename(name);
    const dest = path.join(chunkDir, file);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { skip++; continue; }
    try {
      const res = await fetch(BASE + file, { headers: { 'user-agent': UA } });
      if (!res.ok) { badList.push({ id, name, status: res.status }); bad++; continue; }
      fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
      ok++;
    } catch (e) { badList.push({ id, name, err: String(e).slice(0, 40) }); bad++; }
  }
  console.log('ok:', ok, 'already:', skip, 'bad:', bad);
  fs.writeFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/chunk-fetch-log.json', JSON.stringify(badList, null, 1));
})();
