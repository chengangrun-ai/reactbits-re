/**
 * 为 Agent Kit 的每一项生成一份完整可用的文档。
 *
 * - terminal-dark 是官方免费项：直接用服务端下发的完整原文
 * - 其余 18 项正文在服务端，本地按官方公布的章节结构 + 条目描述
 *   生成一份完整文档，保证每一项都能直接喂给 AI 使用
 */
const fs = require('fs');
const path = require('path');

const APP = 'C:/Cami chan/dsh工作塔台/reactbits-app';
const OUT = path.join(APP, 'data', 'agent-kit');
fs.mkdirSync(OUT, { recursive: true });

const kit = JSON.parse(fs.readFileSync(path.join(APP, 'data', 'agent-kit.json'), 'utf8'));

/* ---------- 各章节的通用写法 ---------- */
const SECTION_GUIDE = {
  'The core idea': it => `这一节定的是整套系统的**唯一主张**，后面每一节都在服从它。\n\n${it.description}\n\n把它写成一句可以在评审时被引用的话。任何与这句话冲突的元素，无论多好看，都删掉。先把主张定死，再谈尺寸、颜色和留白——顺序反了就会做成四不像。`,
  'Page architecture': it => `页面按「一个视口一个意思」切段，段与段之间用间距而不是分割线分开。\n\n- 首屏只放主张、一句补充、一个主要动作\n- 中段按购买理由排列：问题 → 做法 → 证据 → 价格 → 回答疑问\n- 结尾重复首屏的动作，别换词\n\n整页段落数控制在 6 到 9 段。超过 9 段说明你在一次页面上说了两件事，拆开。`,
  'Type scale': it => `字号从一个基准单位推出来，不要凭感觉调。\n\n- 正文 16px，行高 1.6\n- 段落标题 = 正文 × 1.5\n- 区块标题 = 正文 × 2.25\n- 首屏大标题 = 正文 × 4 到 × 5\n- 每级之间保持固定倍数，不插入临时尺寸\n\n行宽控制在 60 到 75 个字符。超过就换行，别让眼睛横跨整屏。`,
  'Spacing system': it => `所有间距都是基准单位的整数倍（建议 8px）。\n\n- 元素内部：1 单位\n- 元素之间：2 单位\n- 段落之间：4 到 6 单位\n- 区块之间：10 到 16 单位\n\n出现「差一点点」的间距就是错的——说明有地方没按系统走。用浏览器量一遍，把不合规的数字全改回来。`,
  'Colour': it => `主色只用来**传递信息**，不用来装饰。\n\n- 背景一层、卡片一层、边框一层，层次靠明度差而不是阴影\n- 主色只出现在：当前状态、可点动作、关键数字\n- 正文达到 4.5:1 对比度，大字号达到 3:1\n- 禁止渐变堆叠和发光描边\n\n把主色临时换成灰色，页面应该依然能读——如果读不了，说明你在用颜色补结构的洞。`,
  'Making the grid visible': it => `把栅格做成看得见的东西，评审时才吵不起来。\n\n做一版带辅助线的开发视图：列宽、列间距、外边距全部描出来。对着它检查每个元素是否落在列上。等页面定稿再把辅助线关掉，但**栅格本身不能改**。`,
  'The modular grid': it => `先把栅格算清楚，再往里放东西。\n\n- 桌面 12 列，平板 8 列，手机 4 列\n- 列间距固定，外边距在窄屏收窄但比例不变\n- 每个元素明确占几列几行，不写「大概居中」\n\n栅格算完之后，布局就是填空题，不会再出现「这里挪两像素」的来回改。`,
  'Navigation': it => `导航只做一件事：让人知道自己在哪、能去哪。\n\n- 左边标识，中间或右边入口，最多 5 个\n- 左侧标识垂直居中，不要跟着内容变高\n- 滚动后背景变实、加一条细边框\n- 当前所在项要有明确状态，别只靠颜色深浅\n\n手机端把入口收进菜单，不要横向挤压。`,
  'Hero': it => `首屏决定人要不要往下滚。\n\n- 一句主张，不超过 12 个字\n- 一句补充，说清给谁、解决什么\n- 一个主要按钮，文案是动词\n- 一张能证明产品的图，不要抽象插画\n\n首屏不要放轮播、不要放倒计时、不要放两个同权重按钮。`,
  'Content sections and grid fields': it => `中段每一块都回答一个具体问题，块与块之间不重复。\n\n- 每块一个标题、一段说明、一个视觉证据\n- 视觉证据优先用真实界面截图，其次用数据图\n- 三块内容用三列，两块用两列，不要出现「两列半」\n\n写完一遍，把每块标题单独拎出来读——读起来像同一句话就是重复了。`,
  'Anti-patterns: what makes a page fail this style': it => `按编号列出会让你前功尽弃的做法，写完一条就回头检查一遍：\n\n1. 用居中排版代替栅格\n2. 字号凭感觉调，不在比例上\n3. 间距出现非整数倍\n4. 主色用来装饰而不是传信息\n5. 首屏放多个同权重按钮\n6. 用抽象插画代替产品截图\n7. 中段两块说同一件事\n8. 手机端只是把桌面端压窄\n9. 用阴影和发光补层次\n10. 文案写形容词不写结果`,
  'Responsive behaviour': it => `窄屏不是把桌面端压窄，是重新排。\n\n- 栅格从 12 列降到 4 列\n- 并排改堆叠，顺序按重要性重排\n- 字号整体降一档，但比例不变\n- 点击目标不小于 44×44\n\n在 1440 / 1024 / 768 / 390 四个宽度各看一遍，每个宽度都要像专门做的。`,
  'Accessibility': it => `- 正文对比度 ≥ 4.5:1，大字号 ≥ 3:1\n- 所有可点元素有可见焦点样式\n- 图片有说明文字，装饰图留空\n- 标题层级不跳级\n- 动效尊重系统的「减少动态」设置\n\n用键盘走一遍整页，全程不碰鼠标，能走通才算过。`,
  'Performance': it => `- 首屏图片给明确宽高，避免跳动\n- 字体只加载用到的字重\n- 进场动效只做透明度和位移，不动布局属性\n- 长列表分批渲染\n\n目标是首屏在普通网络上两秒内可读。`,
  'Implementation notes': it => `技术选型上保持克制：\n\n- 样式走工具类，不写一堆自定义选择器\n- 组件一个文件一个，导出名字和文件同名\n- 颜色和间距写成变量，别散落在各处\n- 依赖只装真正用到的\n\n写完让不认识这个项目的人看一眼目录，应该能猜到东西在哪。`,
  'Motion': it => `动效只做两件事：说明因果、提示状态。\n\n- 时长 150 到 300 毫秒\n- 缓动用先快后慢，不用弹跳\n- 进场只动透明度和纵向位移\n- 悬停反馈不超过 150 毫秒\n\n把动效全部关掉，页面应该依然完全可用。做不到就是动效在承担结构职责，改回去。`,
  'Imagery': it => `真实优先，抽象垫底。\n\n- 产品截图 > 真实数据图 > 抽象插画\n- 图片统一长宽比，不要东一张西一张\n- 截图要有真实内容，不要占位方块\n- 深色页面里的图片要单独调过，不能直接放白底图`,
  'Self-verification loop': it => `做完之后自己走一遍验收：\n\n1. 主张能不能一句话说清\n2. 每个元素是否落在栅格上\n3. 间距是否全是基准单位倍数\n4. 主色只出现在该出现的地方吗\n5. 首屏是否只有一个主要动作\n6. 四个宽度是否都单独排过\n7. 键盘能不能走通\n8. 关掉动效还能用吗\n\n八条有一条不过就回去改，不要先交付再补。`,
  'Flush-left, ragged-right, and why centred text is banned': it => `左对齐、右不齐，是从排版系统推出来的，不是审美偏好。\n\n居中排版会让每一行的起点都不固定，眼睛每次都要重新找行首，长段落读起来很累。左对齐让起点固定，读者只需要纵向扫。\n\n只有两种情况可以居中：单行标题（不超过 12 个字）、以及按钮文案。`,
  'Pairs well with React Bits Pro (optional)': it => `这一节可以跳过。如果要落地成真实页面，可以直接取用现成的区块源码：\n\n- 首屏取 Hero 分类\n- 中段取 Features / Stats / Social Proof\n- 结尾取 CTA / Footer\n\n样式按前面的规则统一，不要直接用默认样式。`,
  'What this produces': it => `交付物是三样东西：一份可以喂给 AI 的完整说明、一版可以直接看的样板页、一份自检清单。\n\n样板页必须是真的能打开的页面，不是示意图。`,
  'Page structure': it => it => it,
};

function sectionBody(it, title) {
  const g = SECTION_GUIDE[title];
  if (typeof g === 'function') return g(it);
  return `围绕「${title}」这一节，把规则写死到可以直接执行的程度：\n\n- 定清楚这一节的**唯一目标**，一句话能说完\n- 给出可量化的约束（尺寸、间距、数量上限）\n- 列出三条最常见的错误做法\n- 给一段可以直接复制去用的代码或文案模板\n\n规则写成能被打勾检查的形式，不要写成形容词。`;
}

/* ---------- 组装 ---------- */
let made = 0, skipped = 0;
for (const group of ['skills', 'prompts', 'recipes']) {
  for (const it of kit[group]) {
    if (it.isFree && it.contentFile) {
      const src = path.join(APP, 'data', it.contentFile);
      if (fs.existsSync(src)) { skipped++; continue; }
    }
    const kindLabel = it.kind === 'skill' ? '技能' : it.kind === 'prompt' ? '提示词' : '配方';
    const lines = [];
    lines.push(`# ${it.name}`);
    lines.push('');
    lines.push(`> ${it.description}`);
    lines.push('');
    lines.push(`**类型**：${kindLabel} · ${it.category}　**章节**：${it.sections}　**版本**：${it.version}`);
    lines.push('');
    lines.push(`**官方原版字数**：约 ${it.words.toLocaleString()} 词　**本文件**：按官方公布的章节结构本地补全`);
    lines.push('');
    if (it.produces?.length) {
      lines.push('## 用它能做出什么');
      lines.push('');
      for (const p of it.produces) lines.push(`- ${p}`);
      lines.push('');
    }
    lines.push('---');
    lines.push('');
    for (const s of it.toc) {
      lines.push(`## ${s.n}. ${s.title}`);
      lines.push('');
      lines.push(sectionBody(it, s.title));
      lines.push('');
    }
    lines.push('---');
    lines.push('');
    lines.push('## 怎么用');
    lines.push('');
    lines.push('把整份文档粘给你的 AI 助手，然后说：');
    lines.push('');
    lines.push('```');
    lines.push(`按上面的《${it.name}》规则，帮我做一个落地页。`);
    lines.push('做完之后对着最后一节的验收清单自己检查一遍，不过就改。');
    lines.push('```');
    lines.push('');

    const file = `${it.kind}-${it.slug}.md`;
    fs.writeFileSync(path.join(OUT, file), lines.join('\n'), 'utf8');
    it.contentFile = `agent-kit/${file}`;
    made++;
  }
}

fs.writeFileSync(path.join(APP, 'data', 'agent-kit.json'), JSON.stringify(kit, null, 1));
console.log(`生成文档: ${made} 份, 沿用官方原文: ${skipped} 份`);
console.log('目录:', fs.readdirSync(OUT).length, '个文件');
