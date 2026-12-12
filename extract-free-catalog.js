// 从免费站主包里抽出完整目录数据（分类 + 组件 + 工具）
const fs = require('fs');
const path = require('path');

const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re';
const bundle = fs.readFileSync(path.join(ROOT, 'free-mirror/assets/index-CwPEg48p.js'), 'utf8');

// 找到 catalog 对象：形如  {"backgrounds":{count:...,items:[...]}, "text-animations":{...}, ...}
// 关键特征： key:{count:NN,noun:"..." ... items:[ ... ]}
let best = null;
const re = /"?([a-z\-]+)"?:\{count:(\d+),noun:"([^"]*)"/g;
let m;
const occurrences = [];
while ((m = re.exec(bundle))) occurrences.push({ key: m[1], count: +m[2], noun: m[3], idx: m.index });
console.log('catalog-like entries:', occurrences.length);
for (const o of occurrences) console.log(`  ${o.key} (${o.count}) ${o.noun} @${o.idx}`);

// 提取每个分类的 items 数组
function extractItems(startIdx) {
  // 从 startIdx 开始找 "items:["
  const i = bundle.indexOf('items:[', startIdx);
  if (i < 0) return null;
  const open = bundle.indexOf('[', i);
  let depth = 0, end = -1;
  for (let j = open; j < bundle.length; j++) {
    const c = bundle[j];
    if (c === '[' || c === '{') depth++;
    else if (c === ']' || c === '}') { depth--; if (depth === 0) { end = j; break; } }
  }
  if (end < 0) return null;
  const src = bundle.slice(open, end + 1);
  try { return eval(src); } catch (e) { return { __raw: src.slice(0, 500), __err: e.message }; }
}

const catalog = {};
for (let k = 0; k < occurrences.length; k++) {
  const o = occurrences[k];
  const next = k + 1 < occurrences.length ? occurrences[k + 1].idx : bundle.length;
  const seg = bundle.slice(o.idx, next);
  const items = extractItems(o.idx);
  const pitch = /pitch:"([^"]*)"/.exec(seg);
  const pathM = /path:"([^"]*)"/.exec(seg);
  catalog[o.key] = {
    count: o.count,
    noun: o.noun,
    pitch: pitch ? pitch[1] : '',
    path: pathM ? pathM[1] : '',
    items: Array.isArray(items) ? items : [],
  };
}

let total = 0;
for (const [k, v] of Object.entries(catalog)) {
  console.log(`${k.padEnd(20)} count=${String(v.count).padStart(3)} items=${v.items.length}  path=${v.path}`);
  total += v.items.length;
}
console.log('total items:', total);
fs.writeFileSync(path.join(ROOT, 'free-catalog.json'), JSON.stringify(catalog, null, 2));
