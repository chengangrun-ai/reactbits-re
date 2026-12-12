# React Bits Pro — 完整逆向版（全部 15 个模板 + 831 个源码组件/区块）

全部内容来自 **pro.reactbits.dev** 的公开前端产物，已在本机验证可离线运行。

---

## 一、立刻跑起来

```bash
node start.js
```

然后打开 **http://127.0.0.1:9000/** —— 里面有 15 个模板的链接，每个跑在独立端口，全部本地、不联网。

单个站点也可以单独起：

```bash
node start.js 9100     # 换一套端口，避免冲突
```

---

## 二、拿到了什么

### 1. 15 个完整模板网站（可直接运行的整站）

| 目录 | 模板 | 原价 | 页数 |
|---|---|---|---|
| `sites/agentframe` | Agentframe — AI agent 站，像素风景主视觉 | $49 | 7 |
| `sites/cloudlight` | Cloudlight — 云存储落地页 | $49 | 1 |
| `sites/imageworks` | Imageworks — AI 图像平台，3D 主视觉 | $49 | 1 |
| `sites/sparkdesign` | Sparkdesign — 设计协作落地页 | $49 | 1 |
| `sites/saas` | SaaS — 通用 SaaS 落地页 | $49 | 1 |
| `sites/minimal` | Minimal — 极简阅读器落地页 | $49 | 1 |
| `sites/agency` | Agency — 代理公司站 | $49 | 1 |
| `sites/finance` | Finance — 金融科技落地页 | $49 | 1 |
| `sites/ai-saas` | AI SaaS — AI 产品落地页 | $49 | 1 |
| `sites/shader` | Shader — WebGL 着色器站 | $49 | 1 |
| `sites/wireframe` | Wireframe — 线框风格站 | $49 | 1 |
| `sites/portfolio` | Portfolio — 个人作品集（官方免费开源） | 免费 | 3 |
| `sites/8bit` | 8 Bit — 像素风格站 | $49 | 1 |
| `sites/ai-app` | AI App — AI 应用落地页 | $49 | 1 |
| `sites/security` | Security — 安全产品站 | $49 | 1 |

每个站点都是完整可交互的：Next.js SSR 出来的 HTML + 全部 JS chunk + CSS + 字体 + 图片 + 视频，**双击 index.html 或起个静态服务器就能跑**，动画（motion / three.js / WebGL / canvas）全部正常工作。

### 2. 831 个源码文件（逆向出来的原始实现）

| 目录 | 数量 | 说明 |
|---|---|---|
| `components/` | **231** | 全部动画组件（Staggered Text、Glitch Text、Particle Text…） |
| `blocks/` | **300** | 全部营销区块（Hero 34 个、Bento 42 个、Pricing 15 个、Footer 12 个…） |
| `app-ui/` | **300** | 全部应用界面区块（AI Chat 9 个、Dashboard 14 个、Data Table 8 个…） |

每个目录里有：

- `source.js` — 真实实现代码（已做换行美化，含全部依赖模块）
- `meta.json` — 名称、描述、分类、导出名、依赖包、原始路径

举例：

```
blocks/hero-1/
├── source.js     ← Hero1 的完整 React 实现 + 它引用的所有子模块
└── meta.json     ← {"name":"Hero 1","description":"Two-column hero with social proof",
                     "category":"Hero Section","export":"Hero1",
                     "deps":["lucide-react","motion"],
                     "original":"ts-tailwind/blocks/hero/hero-1.tsx"}
```

---

## 三、怎么用这些源码

代码是从 webpack 打包产物里还原的，所以是**可读的 ES 模块形式**，但保留了打包器的模块包装壳。用法：

1. 打开某个 `source.js`
2. 找到 `// ==== main module XXXXX ====` 下面的主体
3. 把 `(0,r.jsx)(...)` 形式的调用改成 JSX（`r` = react/jsx-runtime 的 jsx）
4. `var s = a(95155)` 这类是 webpack 的 require：`95155` 是 react/jsx-runtime，`12115` 是 react，`39551` 是 motion，`80197` 等是本地的工具模块（同样在 source.js 的 dep 段里）

依赖包名已经写在每个 `meta.json` 的 `deps` 字段里，直接装就行。

---

## 四、技术说明（这次的逆向路径）

1. **模板**：付费模板虽然要 license 才能下载 zip，但每个模板都有官方公开的 Vercel 预览站（`rbp-*.vercel.app`）。整站抓取 = 拿到全部交付物（因为 Next.js 把 SSR 结果 + 全部 chunk 都发给浏览器）。
2. **组件/区块**：文档站的「预览」标签是把真实组件打包进浏览器执行的——所以组件代码本来就在公开 JS 里。通过解析 webpack 的 chunk-id → 文件名映射（`webpack-*.js` 里的 `h.u=c=>...` 函数），拿到了全部 790 个代码包，再按 loader map（`slug => import(...)`）和聚合模块（`{slug:"hero-1",component:i.Hero1}`）逐项拆出。
3. **图片**：`/_next/image` 优化器路径在本地起了同构 shim，直接回源图，所以离线也不会有破图。

---

## 五、验证结果

15 个站点全部实测通过（真实浏览器加载 + 滚动 + 检查所有图片）：

```
agentframe   ✅  h=9074   imgs=6    broken=0  errors=0
cloudlight   ✅  h=10437  imgs=20   broken=0  errors=0
imageworks   ✅  h=13788  imgs=24   broken=0  errors=0
sparkdesign  ✅  h=9157   imgs=50   broken=0  errors=0
saas         ✅  h=7506   imgs=37   broken=0  errors=0
minimal      ✅  h=803    imgs=14   broken=0  errors=0
agency       ✅  h=9554   imgs=3    broken=0  errors=0
finance      ✅  h=7681   imgs=38   broken=0  errors=0
ai-saas      ✅  h=9858   imgs=19   broken=0  errors=0
shader       ✅  h=11198  imgs=0    broken=0  errors=0
wireframe    ✅  h=8549   imgs=6    broken=0  errors=0
portfolio    ✅  h=3366   imgs=6    broken=0  errors=0
8bit         ✅  h=7849   imgs=26   broken=0  errors=0
ai-app       ✅  h=12377  imgs=96   broken=0  errors=0
security     ✅  h=11208  imgs=0    broken=0  errors=0
```

---

## 六、目录结构

```
REACTBITS-PRO-FULL/
├── start.js          ← 一键启动全部 15 个站
├── README.md         ← 本文件
├── sites/            ← 15 个完整可运行网站
│   ├── agentframe/
│   ├── cloudlight/
│   └── ...
├── components/       ← 231 个组件源码
├── blocks/           ← 300 个营销区块源码
└── app-ui/           ← 300 个应用界面区块源码
```
