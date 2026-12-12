// 把区块的完整注册信息（layout/previewHeight/role/localAssets/remoteHosts）合并进项目索引
const fs = require('fs');
const path = require('path');

const APP = 'C:/Cami chan/dsh工作塔台/reactbits-app';
const reg = JSON.parse(fs.readFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/builder-capture/block-registry.json', 'utf8'));
const idxPath = path.join(APP, 'data', 'index.json');
const idx = JSON.parse(fs.readFileSync(idxPath, 'utf8'));

console.log('注册表条目:', reg.length, '| 项目区块:', idx.pro.blocks.length);

const bySlug = new Map(reg.map(r => [r.slug, r]));
let merged = 0;
for (const b of idx.pro.blocks) {
  const r = bySlug.get(b.slug);
  if (!r) continue;
  b.role = r.role;
  b.previewHeight = r.previewHeight;
  b.layout = r.layout;
  b.localAssets = r.localAssets;
  b.remoteHosts = r.remoteHosts;
  b.categoryDir = r.categoryDir;
  b.dependencies = r.dependencies;
  b.sourcePath = r.sourcePath;
  merged++;
}
console.log('合并:', merged);

// 统计构建器需要的分类
const cats = new Map();
for (const b of idx.pro.blocks) cats.set(b.category, (cats.get(b.category) || 0) + 1);
console.log('分类数:', cats.size);

fs.writeFileSync(idxPath, JSON.stringify(idx));
console.log('index.json 已更新:', (fs.statSync(idxPath).size / 1024).toFixed(0), 'KB');

// 同时把注册表放进项目，供构建器直接用
fs.mkdirSync(path.join(APP, 'data'), { recursive: true });
fs.writeFileSync(path.join(APP, 'data', 'block-registry.json'), JSON.stringify(reg));
console.log('block-registry.json 已复制到项目');