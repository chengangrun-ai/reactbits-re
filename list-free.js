// 用真实浏览器遍历免费站全部组件清单（分类页 -> 组件链接）
const fs = require('fs');
const path = require('path');

const CATS = ['text-animations', 'animations', 'backgrounds', 'components'];
const OUT = 'C:/Cami chan/dsh工作塔台/reactbits-re/free-components.json';

(async () => {
  const all = {};
  for (const cat of CATS) {
    await page.goto(`https://reactbits.dev/c/${cat}`, { waitUntil: 'load', timeout: 45000 });
    await new Promise(r => setTimeout(r, 2500));
    // 滚动加载全部卡片
    let last = 0;
    for (let i = 0; i < 12; i++) {
      const n = await page.evaluate(() => document.querySelectorAll('a[href*="/c/"]').length);
      if (n === last) break;
      last = n;
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await new Promise(r => setTimeout(r, 900));
    }
    const links = await page.evaluate((c) => {
      const set = new Set();
      for (const a of document.querySelectorAll('a[href]')) {
        const h = a.getAttribute('href');
        if (h && h.startsWith(`/c/${c}/`) && h.split('/').length === 4) set.add(h);
      }
      return [...set];
    }, cat);
    all[cat] = links;
    console.log(cat, links.length);
  }
  const total = Object.values(all).reduce((a, b) => a + b.length, 0);
  console.log('TOTAL', total);
  fs.writeFileSync(OUT, JSON.stringify(all, null, 2));
  console.log('@@DSH_RESULT@@' + JSON.stringify({ counts: Object.fromEntries(Object.entries(all).map(([k, v]) => [k, v.length])), total }));
})();
