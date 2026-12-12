// Fix image rewriting: replace the WHOLE /_next/image?url=...&w=..&q=.. with the local mirrored file.
const fs = require('fs');
const path = require('path');

const root = process.argv[2];
const manifest = JSON.parse(fs.readFileSync(path.join(root, '_manifest.json'), 'utf8'));

// build lookup: encoded url param -> local relative path
const byParam = new Map();
for (const a of manifest.assets) {
  const u = a.url;
  const qi = u.indexOf('/_next/image?');
  if (qi < 0) continue;
  const qs = u.slice(qi + '/_next/image?'.length);
  try {
    const params = new URLSearchParams(qs);
    const inner = params.get('url');
    if (inner) {
      const key = encodeURIComponent(inner);
      if (!byParam.has(key)) byParam.set(key, a.path);
      byParam.set(inner, a.path);
    }
  } catch {}
}

const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== '_img') walk(p); }
    else files.push(p);
  }
})(root);

// match: /_next/image?url=<enc>&amp;w=...&amp;q=...   (until a quote/space)
const re = /\/_next\/image\?url=([^"'\\\s<>)]+)(?:&amp;|&)[^"'\\\s<>)]*/g;

let rewritten = 0;
for (const f of files) {
  if (!/\.(html|js|css|json|txt|xml)$/i.test(f)) continue;
  const orig = fs.readFileSync(f, 'utf8');
  let text = orig.replace(re, (m, enc) => {
    const candidates = [enc, decodeURIComponent(enc), enc.replace(/&amp;/g, '&')];
    for (const c of candidates) {
      if (byParam.has(c)) return '/' + byParam.get(c);
    }
    return m;
  });
  // also strip leftover dpl params
  text = text.replace(/(\/_next\/static\/[A-Za-z0-9_\-\/\.@%]+)\?dpl=[A-Za-z0-9_]+/g, '$1');
  if (text !== orig) { fs.writeFileSync(f, text); rewritten++; }
}
console.log(`${path.basename(root)}: fixed ${rewritten} files`);
