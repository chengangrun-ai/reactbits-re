// 抓 /builder 页面的全部 chunk 和接口请求
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:/Users/Administrator/.cache/puppeteer/chrome/win64-148.0.7778.97/chrome-win64/chrome.exe';
const OUT = 'C:/Cami chan/dsh工作塔台/reactbits-re/builder-capture';

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 1000 } });
  const page = await ctx.newPage();

  const reqs = [];
  page.on('request', r => reqs.push({ url: r.url(), method: r.method(), type: r.resourceType() }));
  const bodies = {};
  page.on('response', async res => {
    const u = res.url();
    if (/\/api\/.*json|\/builder/i.test(u) && res.status() === 200) {
      try { bodies[u] = (await res.text()).slice(0, 200000); } catch {}
    }
  });

  await page.goto('https://pro.reactbits.dev/builder', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(3000);
  // 触发交互：点 Export 看看
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('button')].find(x => /Export/i.test(x.innerText || ''));
    if (b) b.click();
  });
  await page.waitForTimeout(2500);

  const chunks = [...new Set(reqs.filter(r => /\/_next\/static\/chunks\//.test(r.url)).map(r => r.url.split('?')[0]))];
  const apis = [...new Set(reqs.filter(r => /\/api\//.test(r.url)).map(r => r.url.split('?')[0]))];

  fs.writeFileSync(path.join(OUT, 'requests.json'), JSON.stringify({ chunks, apis, all: reqs.map(r => r.url) }, null, 2));
  fs.writeFileSync(path.join(OUT, 'bodies.json'), JSON.stringify(bodies, null, 2));

  // 下载全部 chunk
  const dir = path.join(OUT, 'chunks');
  fs.mkdirSync(dir, { recursive: true });
  for (const c of chunks) {
    const name = path.basename(c);
    try {
      const res = await ctx.request.get(c);
      if (res.ok()) fs.writeFileSync(path.join(dir, name), await res.body());
    } catch {}
  }

  console.log('chunks:', chunks.length, '->', dir);
  console.log('apis:', apis.join('\n  '));
  console.log('bodies captured:', Object.keys(bodies).length);
  for (const k of Object.keys(bodies)) console.log('  ', k, bodies[k].length);
  await browser.close();
})();