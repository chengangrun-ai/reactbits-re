// 用花括号配对精确解析全部 300 条区块注册信息
const fs = require('fs');
const t = fs.readFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks/47549-a985e6533464827c.js', 'utf8');

function braceMatch(s, open) {
  let d = 0;
  for (let i = open; i < s.length; i++) {
    if (s[i] === '{') d++;
    else if (s[i] === '}') { d--; if (d === 0) return i; }
  }
  return -1;
}

const items = [];
let idx = 0;
while ((idx = t.indexOf('{slug:"', idx)) >= 0) {
  const end = braceMatch(t, idx);
  if (end < 0) break;
  const body = t.slice(idx, end + 1);
  idx = end + 1;

  // 只处理区块（有 sourcePath 的）
  if (!body.includes('sourcePath:')) continue;
  if (body.length > 4000) continue;

  const get = (k, q = true) => {
    const re = q ? new RegExp(k + ':"([^"]*)"') : new RegExp(k + ':([^,}]+)');
    const m = re.exec(body);
    return m ? (q ? m[1] : m[1].trim()) : null;
  };
  const getArr = k => {
    const m = new RegExp(k + ':\\[([^\\]]*)\\]').exec(body);
    return m ? m[1].split(',').map(x => x.trim().replace(/^"|"$/g, '')).filter(Boolean) : [];
  };

  const layoutRaw = /layout:\{([^}]*)\}/.exec(body);
  const layout = {};
  if (layoutRaw) {
    for (const kv of layoutRaw[1].split(',')) {
      const i = kv.indexOf(':');
      if (i < 0) continue;
      const k = kv.slice(0, i).trim();
      let v = kv.slice(i + 1).trim();
      if (v === '!0') v = true; else if (v === '!1') v = false;
      else if (/^".*"$/.test(v)) v = v.slice(1, -1);
      else if (/^\d+$/.test(v)) v = Number(v);
      layout[k] = v;
    }
  }

  const item = {
    slug: get('slug'),
    categoryDir: get('categoryDir'),
    categorySlug: get('categorySlug'),
    categoryName: get('categoryName'),
    name: get('name'),
    description: get('description'),
    isNew: /isNew:!0/.test(body),
    role: get('role'),
    exportName: get('exportName'),
    dependencies: getArr('dependencies'),
    localAssets: getArr('localAssets'),
    remoteHosts: getArr('remoteHosts'),
    previewHeight: Number(get('previewHeight', false)) || 700,
    sourcePath: get('sourcePath'),
    layout,
  };
  if (item.slug && item.sourcePath) items.push(item);
}

console.log('parsed:', items.length);
const cats = new Map();
for (const it of items) cats.set(it.categoryName, (cats.get(it.categoryName) || 0) + 1);
console.log('categories:', cats.size, [...cats.keys()].join(', '));

// 去重
const uniq = new Map();
for (const it of items) uniq.set(it.slug, it);
console.log('unique slugs:', uniq.size);

fs.writeFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/builder-capture/block-registry.json', JSON.stringify([...uniq.values()], null, 1));
console.log('written block-registry.json');

// 看看缺哪些
const have = new Set(uniq.keys());
const expect = [];
for (let i = 1; i <= 42; i++) expect.push('bento-' + i);
console.log('missing sample:', expect.filter(s => !have.has(s)).slice(0, 10));