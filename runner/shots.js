// 用 playwright 给 15 个模板站首页截图，生成卡片预览图
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:/Users/Administrator/.cache/puppeteer/chrome/win64-148.0.7778.97/chrome-win64/chrome.exe';
const OUT = 'C:/Cami chan/dsh工作塔台/reactbits-app/public/templates';

const ports = {
  '8bit': 8921, 'agency': 8922, 'agentframe': 8923, 'ai-app': 8924, 'ai-saas': 8925,
  'cloudlight': 8926, 'finance': 8927, 'imageworks': 8928, 'minimal': 8929,
  'portfolio': 8930, 'saas': 8931, 'security': 8932, 'shader': 8933,
  'sparkdesign': 8934, 'wireframe': 8935,
};

(async () => {
  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  let ok = 0, bad = 0;

  for (const [name, port] of Object.entries(ports)) {
    try {
      await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'load', timeout: 35000 });
      await page.waitForTimeout(2200);
      await page.evaluate(() => {
        document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; });
        window.scrollTo(0, 500);
      });
      await page.waitForTimeout(1400);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(700);
      const dest = path.join(OUT, name, '_preview.png');
      await page.screenshot({ path: dest, clip: { x: 0, y: 0, width: 1440, height: 810 } });
      ok++;
      console.log('OK', name, fs.statSync(dest).size);
    } catch (e) {
      bad++;
      console.log('FAIL', name, String(e).slice(0, 90));
    }
  }
  await browser.close();
  console.log(`截图完成 ok=${ok} bad=${bad}`);
})();
