// 独立抓取器：用 playwright-core + 本地 Chrome，把免费站全部组件源码抓成 JSON
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:/Users/Administrator/.cache/puppeteer/chrome/win64-148.0.7778.97/chrome-win64/chrome.exe';
const OUT = 'C:/Cami chan/dsh工作塔台/reactbits-re/free-sources';
const LIST = JSON.parse(fs.readFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/free-list.json', 'utf8'));

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const page = await ctx.newPage();

  let done = 0, fail = 0;
  const errors = [];

  for (const [cat, links] of Object.entries(LIST)) {
    const dir = path.join(OUT, cat);
    fs.mkdirSync(dir, { recursive: true });
    for (const href of links) {
      const slug = href.split('/').pop();
      const dest = path.join(dir, slug + '.json');
      if (fs.existsSync(dest) && fs.statSync(dest).size > 200) { done++; continue; }
      try {
        await page.goto('https://reactbits.dev' + href, { waitUntil: 'load', timeout: 45000 });
        await page.waitForTimeout(900);
        await page.evaluate(() => {
          const b = [...document.querySelectorAll('button,[role=tab]')].find(x => (x.innerText || '').trim() === 'Code');
          if (b) b.click();
        }).catch(() => {});
        await page.waitForTimeout(900);
        const d = await page.evaluate(() => {
          const h1 = document.querySelector('h1');
          let desc = '';
          if (h1) {
            const sib = h1.parentElement ? [...h1.parentElement.children].find(e => e !== h1 && e.tagName === 'P') : null;
            desc = sib ? sib.innerText.trim() : '';
          }
          const pres = [...document.querySelectorAll('pre')].map(x => x.textContent);
          return { title: h1 ? h1.innerText.trim() : document.title, desc, pres };
        });
        const sorted = [...d.pres].sort((a, b) => b.length - a.length);
        const rec = {
          category: cat, slug, href, name: d.title, description: d.desc,
          source: sorted[0] || '', extras: sorted.slice(1),
          sourceLen: (sorted[0] || '').length,
          scrapedAt: new Date().toISOString(),
        };
        fs.writeFileSync(dest, JSON.stringify(rec, null, 2));
        done++;
        if (done % 10 === 0) console.log(`[${done}] ${cat}/${slug} ${rec.sourceLen}b`);
      } catch (e) {
        fail++; errors.push({ cat, slug, err: String(e).slice(0, 100) });
        console.log('FAIL', cat, slug, String(e).slice(0, 80));
      }
    }
  }
  await browser.close();
  fs.writeFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/free-scrape-log.json', JSON.stringify({ done, fail, errors }, null, 1));
  console.log(`DONE ok=${done} fail=${fail}`);
})();
