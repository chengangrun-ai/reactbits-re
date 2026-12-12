// 抓 Agent Kit 全部页面的网络请求，找出内容是通过哪个接口下发的
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:/Users/Administrator/.cache/puppeteer/chrome/win64-148.0.7778.97/chrome-win64/chrome.exe';
const OUT = 'C:/Cami chan/dsh工作塔台/reactbits-re/agentkit-net';

const PAGES = [
  '/docs/agent-kit',
  '/docs/agent-kit/skills/swiss-grid',
  '/docs/agent-kit/skills/editorial',
  '/docs/agent-kit/prompts/saas',
  '/docs/agent-kit/recipes/saas-homepage',
  '/builder',
];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const all = {};
  page.on('request', r => {
    const u = r.url();
    if (!/\.(png|jpg|jpeg|webp|avif|woff2?|css|mp4|svg|ico)/i.test(u)) {
      (all[page.url()] = all[page.url()] || []).push(u);
    }
  });

  for (const p of PAGES) {
    try {
      await page.goto('https://pro.reactbits.dev' + p, { waitUntil: 'networkidle', timeout: 45000 });
      await page.waitForTimeout(2500);
      const textLen = await page.evaluate(() => (document.querySelector('main') || document.body).innerText.length);
      console.log('visited', p, 'textLen=', textLen);
    } catch (e) {
      console.log('fail', p, String(e).slice(0, 80));
    }
  }
  await browser.close();

  const summary = {};
  for (const [pg, urls] of Object.entries(all)) {
    summary[pg] = [...new Set(urls.filter(u => /\/api\/|\/r\/|\.json/.test(u)))];
  }
  fs.writeFileSync(path.join(OUT, 'requests.json'), JSON.stringify(summary, null, 2));
  console.log('\n=== 接口类请求 ===');
  for (const [pg, urls] of Object.entries(summary)) {
    console.log(pg.replace('https://pro.reactbits.dev', '') + ':');
    for (const u of urls) console.log('   ' + u.replace('https://pro.reactbits.dev', ''));
  }
})();