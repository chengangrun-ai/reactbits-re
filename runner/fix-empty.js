// 补抓空源码的组件：这些页面 Code 面板需要更长等待或多次点击
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:/Users/Administrator/.cache/puppeteer/chrome/win64-148.0.7778.97/chrome-win64/chrome.exe';
const ROOT = 'C:/Cami chan/dsh工作塔台/reactbits-re/free-sources';

const targets = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { walk(p); continue; }
    try {
      const j = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (!j.source || j.source.length < 100) targets.push({ file: p, cat: j.category, slug: j.slug, href: j.href });
    } catch {}
  }
})(ROOT);

console.log('需要补抓:', targets.length);

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const page = await ctx.newPage();
  let ok = 0, bad = 0;

  for (const t of targets) {
    try {
      await page.goto('https://reactbits.dev' + t.href, { waitUntil: 'networkidle', timeout: 60000 });
      await page.waitForTimeout(2500);

      // 点 Code
      for (let attempt = 0; attempt < 3; attempt++) {
        const clicked = await page.evaluate(() => {
          const b = [...document.querySelectorAll('button,[role=tab],a')].find(x => (x.innerText || '').trim() === 'Code');
          if (!b) return false;
          b.click();
          return true;
        }).catch(() => false);
        if (clicked) break;
        await page.waitForTimeout(800);
      }
      // 等待 pre 出现
      await page.waitForFunction(() => document.querySelectorAll('pre').length > 0, { timeout: 20000 }).catch(() => {});
      await page.waitForTimeout(1500);

      const d = await page.evaluate(() => {
        const pres = [...document.querySelectorAll('pre')].map(x => x.textContent);
        return { pres };
      });
      const sorted = [...d.pres].sort((a, b) => b.length - a.length);
      const src = sorted[0] || '';
      if (src.length < 100) { bad++; console.log('STILL EMPTY', t.cat + '/' + t.slug); continue; }

      const j = JSON.parse(fs.readFileSync(t.file, 'utf8'));
      j.source = src;
      j.extras = sorted.slice(1);
      j.sourceLen = src.length;
      j.rescrapedAt = new Date().toISOString();
      fs.writeFileSync(t.file, JSON.stringify(j, null, 2));
      ok++;
      console.log('OK', t.cat + '/' + t.slug, src.length);
    } catch (e) {
      bad++;
      console.log('FAIL', t.cat + '/' + t.slug, String(e).slice(0, 70));
    }
  }
  await browser.close();
  console.log(`修补完成 ok=${ok} bad=${bad}`);
})();
