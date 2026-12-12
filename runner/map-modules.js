// 建立 webpack 模块 ID → 实际包名/本地模块 的映射
const fs = require('fs');
const path = require('path');

const CHUNK_DIRS = [
  'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks',
  'C:/Cami chan/dsh工作塔台/reactbits-re/builder-capture/chunks',
];

const defined = new Map(); // id -> {chunk, head}
const referenced = new Map(); // id -> count

function splitModules(text) {
  const marks = [];
  const re = /\{?(\d{1,6}):\(([a-z]),([a-z]),([a-z])(?:,[a-z])?\)=>\{/g;
  let m;
  while ((m = re.exec(text))) marks.push({ id: m[1], start: m.index });
  const out = [];
  for (let i = 0; i < marks.length; i++) {
    const end = i + 1 < marks.length ? marks[i + 1].start : text.length;
    out.push({ id: marks[i].id, body: text.slice(marks[i].start, end) });
  }
  return out;
}

const seen = new Set();
for (const d of CHUNK_DIRS) {
  if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d)) {
    if (!f.endsWith('.js')) continue;
    const key = f;
    if (seen.has(key)) continue;
    seen.add(key);
    let t;
    try { t = fs.readFileSync(path.join(d, f), 'utf8'); } catch { continue; }
    for (const mod of splitModules(t)) {
      if (!defined.has(mod.id)) defined.set(mod.id, { chunk: f, head: mod.body.slice(0, 300) });
    }
    for (const m of t.matchAll(/[a-zA-Z_$]\((\d{1,6})\)/g)) {
      referenced.set(m[1], (referenced.get(m[1]) || 0) + 1);
    }
  }
}
console.log('已定义模块:', defined.size);
console.log('被引用模块:', referenced.size);

const externals = [...referenced.keys()].filter(id => !defined.has(id));
console.log('外部（未定义）模块:', externals.length);
console.log(externals.slice(0, 40).join(', '));

// 猜包名：看这些 ID 在代码里被怎么用
const GUESS = {};
for (const id of externals.slice(0, 80)) {
  // 在任意 chunk 里找 var x = a(ID) 之后的用法
  for (const d of CHUNK_DIRS) {
    if (!fs.existsSync(d)) continue;
    for (const f of fs.readdirSync(d)) {
      if (!f.endsWith('.js')) continue;
      const t = fs.readFileSync(path.join(d, f), 'utf8');
      const re = new RegExp('([a-zA-Z_$][a-zA-Z0-9_$]*)\\s*=\\s*[a-zA-Z_$]\\(' + id + '\\)', 'g');
      const m = re.exec(t);
      if (m) {
        const after = t.slice(m.index, m.index + 400);
        GUESS[id] = after.slice(0, 200).replace(/\s+/g, ' ');
        break;
      }
    }
    if (GUESS[id]) break;
  }
}

fs.writeFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/module-map.json', JSON.stringify({
  definedCount: defined.size,
  externals,
  guesses: GUESS,
}, null, 1));

console.log('\n=== 外部模块用法样本 ===');
for (const [id, snippet] of Object.entries(GUESS).slice(0, 20)) {
  console.log(`${id}: ${snippet.slice(0, 130)}`);
}