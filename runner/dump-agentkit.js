// 把 Agent Kit 全部页面的完整文字 + 结构抓下来（能看到多少算多少）
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const CHROME = 'C:/Users/Administrator/.cache/puppeteer/chrome/win64-148.0.7778.97/chrome-win64/chrome.exe';
const OUT = 'C:/Cami chan/dsh工作塔台/reactbits-re/agentkit-dump';

const SKILLS = ['swiss-grid','editorial','apple-minimal','corporate-trust','luxury-serif','neobrutalism','playful-motion','terminal-dark'];
const PROMPTS = ['saas','agency','consumer-hardware','developer-tool','ecommerce-brand','fintech','fitness','real-estate'];
const RECIPES = ['saas-homepage','agency-homepage','product-launch'];

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();

  const jobs = [
    ...SKILLS.map(s => ['skill', s, `/docs/agent-kit/skills/${s}`]),
    ...PROMPTS.map(s => ['prompt', s, `/docs/agent-kit/prompts/${s}`]),
    ...RECIPES.map(s => ['recipe', s, `/docs/agent-kit/recipes/${s}`]),
    ['index', 'agent-kit', '/docs/agent-kit'],
    ['index', 'agent-skill', '/docs/agent-kit/agent-skill'],
  ];

  let ok = 0;
  for (const [kind, slug, route] of jobs) {
    try {
      await page.goto('https://pro.reactbits.dev' + route, { waitUntil: 'load', timeout: 45000 });
      await page.waitForTimeout(2000);
      const d = await page.evaluate(() => {
        const main = document.querySelector('main') || document.body;
        // 所有 pre / code 块
        const pres = [...document.querySelectorAll('pre')].map(p => p.textContent);
        // 结构化：把 main 里的块级文本按顺序取出来
        const blocks = [...main.querySelectorAll('h1,h2,h3,h4,p,li,code,pre,table')].map(e => ({
          tag: e.tagName.toLowerCase(),
          text: (e.innerText || '').trim(),
        })).filter(b => b.text);
        return {
          title: document.title,
          text: main.innerText,
          pres,
          blocks,
          html: main.innerHTML.length,
        };
      });
      const dest = path.join(OUT, `${kind}__${slug}.json`);
      fs.writeFileSync(dest, JSON.stringify(d, null, 1));
      ok++;
      console.log(`OK ${kind}/${slug}  text=${d.text.length}  blocks=${d.blocks.length}  pre=${d.pres.length}  html=${d.html}`);
    } catch (e) {
      console.log('FAIL', kind, slug, String(e).slice(0, 80));
    }
  }
  await browser.close();
  console.log(`\n抓到 ${ok}/${jobs.length} 个页面 -> ${OUT}`);
})();