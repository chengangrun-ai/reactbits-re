// 批量抓取免费站全部组件页的：用法示例 + 完整源码 + 依赖说明
const OUT = 'C:/Cami chan/dsh工作塔台/reactbits-re/free-sources.json';

const LIST = JSON.parse(process.env.RB_LIST || '{}');

(async () => {
  const result = {};
  let done = 0, fail = 0;
  for (const [cat, links] of Object.entries(LIST)) {
    result[cat] = {};
    for (const href of links) {
      const slug = href.split('/').pop();
      try {
        await page.goto('https://reactbits.dev' + href, { waitUntil: 'load', timeout: 40000 });
        await new Promise(r => setTimeout(r, 1400));

        // 找 Code 标签并点击
        const pt = await page.evaluate(() => {
          const b = [...document.querySelectorAll('button,[role=tab]')].find(x => (x.innerText || '').trim() === 'Code');
          if (!b) return null;
          const r = b.getBoundingClientRect();
          return { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2) };
        });
        if (pt) {
          await page.locator('button:has-text("Code"), [role=tab]:has-text("Code")').first().click({ timeout: 5000 }).catch(async () => {
            await page.mouse.click(pt.x, pt.y);
          });
          await new Promise(r => setTimeout(r, 1200));
        }

        const data = await page.evaluate(() => {
          const title = document.querySelector('h1')?.innerText?.trim() || document.title;
          const desc = document.querySelector('h1 + p, h1 ~ p')?.innerText?.trim() || '';
          const pres = [...document.querySelectorAll('pre')].map(p => p.textContent);
          // 依赖区块
          const bodyText = document.body.innerText;
          return { title, desc, pres, bodyText: bodyText.slice(0, 6000) };
        });

        // 最长的那段是源码，另一段是用法
        const sorted = [...data.pres].sort((a, b) => b.length - a.length);
        const source = sorted[0] || '';
        const usage = sorted[1] || '';
        result[cat][slug] = {
          href, slug, name: data.title, description: data.desc,
          source, usage, sourceLen: source.length,
        };
        done++;
        if (done % 10 === 0) console.log(`[${done}] ${cat}/${slug} src=${source.length}`);
      } catch (e) {
        fail++;
        result[cat][slug] = { href, slug, error: String(e).slice(0, 120) };
        console.log('FAIL', cat, slug, String(e).slice(0, 80));
      }
    }
  }
  console.log('@@DSH_RESULT@@' + JSON.stringify({ done, fail, total: done + fail }));
  // 通过写 window 变量把数据带出去
  await page.evaluate(() => { window.__RB_EXPORT__ = null; });
  globalThis.__RB_OUT__ = JSON.stringify(result);
})();
