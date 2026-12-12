// Offline rewrite pass: make a grabbed Next.js tree fully self-contained.
// 1) Rewrite /_next/image?url=... to the local mirrored image files
// 2) Remove dpl query params
// 3) Write an offline server + package.json
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = process.argv[2];
const manifest = JSON.parse(fs.readFileSync(path.join(root, '_manifest.json'), 'utf8'));
const base = manifest.base;

// map original url -> local relative path
const urlMap = new Map();
for (const a of manifest.assets) urlMap.set(a.url, a.path);

function localRel(u) {
  u = u.replace(/&amp;/g, '&');
  if (urlMap.has(u)) return urlMap.get(u);
  // try without dpl param
  const noDpl = u.replace(/([?&])dpl=[^&]*/g, '$1').replace(/[?&]$/, '');
  if (urlMap.has(noDpl)) return urlMap.get(noDpl);
  return null;
}

// Build replacement for /_next/image?url=...&w=..&q=..
const imgRe = /\/_next\/image\?url=([^"'\\\s<>)]+?)(?:&(?:amp;)?w=[^"'\\\s<>)]*)?/g;

const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== '_img') walk(p); } else files.push(p);
  }
})(root);

let rewritten = 0;
for (const f of files) {
  if (!/\.(html|js|css|json|txt|xml)$/i.test(f)) continue;
  let text = fs.readFileSync(f, 'utf8');
  const orig = text;

  // 1) proxied images -> local file
  text = text.replace(imgRe, (m, enc) => {
    let inner;
    try { inner = decodeURIComponent(enc.replace(/&amp;/g, '&')); } catch { inner = enc; }
    // find the manifest entry whose url contains this encoded inner url
    for (const [u, rel] of urlMap) {
      if (u.includes('/_next/image?') && u.includes(enc.slice(0, 40))) return '/' + rel;
    }
    return m;
  });

  // 2) strip vercel deployment params from asset urls
  text = text.replace(/(\/_next\/static\/[A-Za-z0-9_\-\/\.@%]+)\?dpl=[A-Za-z0-9_]+/g, '$1');

  if (text !== orig) { fs.writeFileSync(f, text); rewritten++; }
}
console.log(`${path.basename(root)}: rewrote ${rewritten} files`);
