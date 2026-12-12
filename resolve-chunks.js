// Resolve every chunk id exactly by evaluating the real webpack chunk-URL function.
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const mirror = path.join(ROOT, 'mirror-pro');
const chunkDir = path.join(mirror, '_next/static/chunks');
const BASE = 'https://pro.reactbits.dev/_next/static/chunks/';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';

const rt = fs.readFileSync(path.join(chunkDir, 'webpack-9b5a3d0f56973969.js'), 'utf8');

// Extract "h.u=c=>...;" up to the next "h." statement at same level
const start = rt.indexOf('h.u=c=>');
if (start < 0) { console.error('h.u not found'); process.exit(1); }
let i = start + 'h.u=c=>'.length;
let depth = 0, end = -1;
for (let j = i; j < rt.length; j++) {
  const c = rt[j];
  if (c === '(' || c === '{' || c === '[') depth++;
  else if (c === ')' || c === '}' || c === ']') { depth--; if (depth < 0) { end = j; break; } }
  else if (c === ',' && depth === 0) { end = j; break; }
  else if (c === ';' && depth === 0) { end = j; break; }
}
let fnSrc = rt.slice(i, end).trim();
if (fnSrc.startsWith('(')) fnSrc = fnSrc.slice(1, -1); // strip outer parens if wrapped
console.log('fn length', fnSrc.length);
console.log('fn head', fnSrc.slice(0, 120));

let chunkUrl;
try {
  // eslint-disable-next-line no-new-func
  chunkUrl = new Function('c', 'return (' + fnSrc + ')')(undefined);
  // The expression uses c; build a real function
  chunkUrl = new Function('c', `return (${fnSrc});`);
  // test
  const testVal = chunkUrl(36472);
  console.log('test 36472 ->', testVal);
} catch (e) {
  console.error('eval failed:', e.message);
  process.exit(1);
}

// collect all chunk ids referenced anywhere
const ids = new Set();
const scanDirs = [chunkDir];
for (const d of scanDirs) {
  for (const f of fs.readdirSync(d)) {
    if (!f.endsWith('.js')) continue;
    const t = fs.readFileSync(path.join(d, f), 'utf8');
    for (const m of t.matchAll(/\.e\((\d+)\)/g)) ids.add(m[1]);
  }
}
for (const extra of ['chunks-blocks-variant-page.js', 'chunks-blocks-page.js', 'chunks-appui-variant-page.js', 'chunks-appui-page.js']) {
  const p = path.join(ROOT, extra);
  if (fs.existsSync(p)) for (const m of fs.readFileSync(p, 'utf8').matchAll(/\.e\((\d+)\)/g)) ids.add(m[1]);
}
console.log('referenced ids:', ids.size);

const resolved = [];
const failed = [];
for (const id of ids) {
  try {
    const u = chunkUrl(Number(id));
    if (u && u.endsWith('.js')) resolved.push({ id, name: u.replace('static/chunks/', '') });
    else failed.push(id);
  } catch (e) { failed.push(id); }
}
console.log('resolved:', resolved.length, 'failed:', failed.length);
fs.writeFileSync(path.join(ROOT, 'chunk-map.json'), JSON.stringify({ resolved, failed }, null, 1));

(async () => {
  let ok = 0, bad = 0, dl = 0;
  for (const { id, name } of resolved) {
    const dest = path.join(chunkDir, name);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 0) { ok++; continue; }
    try {
      const res = await fetch(BASE + name, { headers: { 'user-agent': UA } });
      if (!res.ok) { bad++; continue; }
      fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
      ok++; dl++;
      if (dl % 25 === 0) console.log('  downloaded', dl);
    } catch { bad++; }
  }
  console.log(`DONE ok=${ok} bad=${bad} newly=${dl}`);
})();
