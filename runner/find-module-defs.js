// 确认关键 webpack 模块 ID 对应的包：找它们的定义处，看导出的名字和特征字符串
const fs = require('fs');
const path = require('path');

const DIRS = [
  'C:/Cami chan/dsh工作塔台/reactbits-re/mirror-pro/_next/static/chunks',
  'C:/Cami chan/dsh工作塔台/reactbits-re/builder-capture/chunks',
];

const IDS = ['95155','12115','39551','90650','3077','1604','50969','87277','96559','80197','18340','55896','86310','28533','49104','45815','8458','87033','180','67675','20958','35366','27811','4848','64533','14826','46679','1748','67001','81182','47496','36379','30270','72301','9736','93903','51938','74449','22796','72803','12678','88180','75033','96458','17463','20752','16533','57958','37539','26316','84337','78737','23852','62287','20565','61459','8664','90650'];

// 在所有文件里搜 "ID:(e,t,x)=>{" 或 "ID:function"
const all = [];
for (const d of DIRS) {
  if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d)) {
    if (!f.endsWith('.js')) continue;
    all.push({ f, p: path.join(d, f) });
  }
}

const result = {};
for (const id of IDS) {
  const pats = [`{${id}:(`, `,${id}:(`, `${id}:(e,`, `${id}:(function`];
  for (const { f, p } of all) {
    const t = fs.readFileSync(p, 'utf8');
    for (const pat of pats) {
      const i = t.indexOf(pat);
      if (i >= 0) {
        const seg = t.slice(i, i + 700);
        result[id] = { file: f, seg: seg.replace(/\s+/g, ' ') };
        break;
      }
    }
    if (result[id]) break;
  }
  if (!result[id]) result[id] = { file: null, seg: '(未找到定义)' };
}

for (const id of IDS) {
  const r = result[id];
  console.log(`\n=== ${id}  [${r.file || 'NOT FOUND'}]`);
  console.log(r.seg.slice(0, 320));
}

fs.writeFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/module-defs.json', JSON.stringify(result, null, 1));