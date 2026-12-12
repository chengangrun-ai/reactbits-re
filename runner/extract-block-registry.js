// 从区块注册表里抽出全部字段（含 layout / previewHeight / role 等），供构建器使用
const fs = require('fs');
const path = require('path');

const CHUNK = 'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks/47549-a985e6533464827c.js';
const t = fs.readFileSync(CHUNK, 'utf8');
console.log('registry chunk len:', t.length);

// 每个条目形如 {slug:"hero-1",categoryDir:"hero",...,layout:{...}}
const items = [];
const re = /\{slug:"([a-z0-9\-]+)",categoryDir:"([^"]*)",categorySlug:"([^"]*)",categoryName:"([^"]*)",name:"([^"]*)",description:"([^"]*)",isNew:(!0|!1),role:"([^"]*)",exportName:"([^"]*)",dependencies:\[([^\]]*)\],localAssets:\[([^\]]*)\],remoteHosts:\[([^\]]*)\],previewHeight:(\d+),sourcePath:"([^"]*)",layout:\{([^}]*)\}\}/g;

let m;
while ((m = re.exec(t))) {
  const layoutStr = m[15];
  const layout = {};
  for (const kv of layoutStr.split(',')) {
    const i = kv.indexOf(':');
    if (i < 0) continue;
    const k = kv.slice(0, i).trim();
    let v = kv.slice(i + 1).trim();
    if (v === '!0') v = true; else if (v === '!1') v = false;
    else if (/^".*"$/.test(v)) v = v.slice(1, -1);
    else if (/^\d+$/.test(v)) v = Number(v);
    layout[k] = v;
  }
  const arr = s => s.split(',').map(x => x.trim().replace(/^"|"$/g, '')).filter(Boolean);
  items.push({
    slug: m[1], categoryDir: m[2], categorySlug: m[3], categoryName: m[4],
    name: m[5], description: m[6], isNew: m[7] === '!0',
    role: m[8], exportName: m[9],
    dependencies: arr(m[10]), localAssets: arr(m[11]), remoteHosts: arr(m[12]),
    previewHeight: Number(m[13]), sourcePath: m[14], layout,
  });
}

console.log('parsed entries:', items.length);
const cats = new Map();
for (const it of items) cats.set(it.categoryName, (cats.get(it.categoryName) || 0) + 1);
console.log('categories:', cats.size);
for (const [c, n] of [...cats.entries()].sort((a, b) => b[1] - a[1])) console.log(`  ${c.padEnd(22)} ${n}`);

fs.writeFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/builder-capture/block-registry.json', JSON.stringify(items, null, 1));
console.log('\n样例:', JSON.stringify(items[0], null, 1));