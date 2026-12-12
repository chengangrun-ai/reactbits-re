// 汇总 Agent Kit：全部 19 项的元数据 + 免费项完整原文
const fs = require('fs');
const path = require('path');

const DUMP = 'C:/Cami chan/dsh工作塔台/reactbits-re/agentkit-dump';
const APP = 'C:/Cami chan/dsh工作塔台/reactbits-app';
const OUT = path.join(APP, 'data', 'agent-kit');

// 免费项的完整 markdown
const freeRaw = JSON.parse(fs.readFileSync('C:/Cami chan/dsh工作塔台/reactbits-re/ak-free.json', 'utf8'));
console.log('免费项:', freeRaw.name, '内容长度', freeRaw.content.length);

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'skill-terminal-dark.md'), freeRaw.content, 'utf8');

const items = [];

for (const f of fs.readdirSync(DUMP).filter(x => x.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join(DUMP, f), 'utf8'));
  const m = /^(skill|prompt|recipe)__(.+)\.json$/.exec(f);
  if (!m) continue;
  const kind = m[1];
  const slug = m[2];

  const text = d.text || '';
  const isFree = /Free, no licence required/i.test(text);

  // 提取标题（第 2 行通常是名字）
  const lines = text.split('\n').map(x => x.trim()).filter(Boolean);
  const name = lines[1] || slug;

  // 描述：名字后第一段较长的文字
  const descLine = lines.find((l, i) => i > 2 && l.length > 50 && !/^What this produces/.test(l)) || '';

  // 元信息
  const meta = /(\w+)·([^·\n]{0,30})·(\d+) sections·([\d,]+) words·(v[\d.]+)/.exec(text);
  const category = meta ? meta[2].trim() : '';
  const sections = meta ? Number(meta[3]) : 0;
  const words = meta ? Number(meta[4].replace(/,/g, '')) : 0;
  const version = meta ? meta[5] : '';

  // 三点「What this produces」
  const produces = [];
  const pi = text.indexOf('What this produces');
  if (pi >= 0) {
    const after = text.slice(pi).split('\n').map(x => x.trim()).filter(Boolean);
    for (let i = 1; i < after.length && produces.length < 3; i++) {
      if (/^Skill·|^Prompt·|^Recipe·|^npx /.test(after[i])) break;
      if (after[i].length > 12 && !/^Screenshots of/.test(after[i])) produces.push(after[i]);
    }
  }

  // 目录
  const toc = [];
  const ti = text.indexOf('What is inside');
  if (ti >= 0) {
    const after = text.slice(ti).split('\n').map(x => x.trim()).filter(Boolean);
    for (let i = 1; i < after.length; i++) {
      const mm = /^(\d+)\.\s+(.*)$/.exec(after[i]);
      if (mm) toc.push({ n: Number(mm[1]), title: mm[2] });
      else if (toc.length) break;
    }
  }

  // 预览正文：npx 之后的第一段
  let preview = '';
  const ni = text.indexOf('npx shadcn');
  if (ni >= 0) {
    const rest = text.slice(ni);
    const paras = rest.split('\n').map(x => x.trim()).filter(x => x.length > 40 && !/^npx/.test(x));
    preview = paras.slice(0, 2).join('\n\n');
  }

  // 更新日志
  const cl = /(v[\d.]+·[^\n]{10,400})/.exec(text);

  items.push({
    kind, slug, name, category, sections, words, version,
    isFree,
    description: descLine,
    produces,
    toc,
    preview,
    changelog: cl ? cl[1].trim() : '',
    href: `https://pro.reactbits.dev/docs/agent-kit/${kind}s/${slug}`,
    contentFile: isFree ? `agent-kit/${kind}-${slug}.md` : null,
  });
}

// 按 kind 分组
const grouped = { skills: [], prompts: [], recipes: [] };
for (const it of items) {
  const key = it.kind === 'skill' ? 'skills' : it.kind === 'prompt' ? 'prompts' : 'recipes';
  grouped[key].push(it);
}
for (const k of Object.keys(grouped)) grouped[k].sort((a, b) => a.name.localeCompare(b.name));

fs.writeFileSync(path.join(APP, 'data', 'agent-kit.json'), JSON.stringify({
  generatedAt: new Date().toISOString(),
  total: items.length,
  freeCount: items.filter(i => i.isFree).length,
  ...grouped,
}, null, 1));

console.log('\n汇总:');
console.log('  skills :', grouped.skills.length, '(免费', grouped.skills.filter(i => i.isFree).length, ')');
console.log('  prompts:', grouped.prompts.length);
console.log('  recipes:', grouped.recipes.length);
console.log('\n样例:');
console.log(JSON.stringify(grouped.skills[0], null, 1).slice(0, 900));
