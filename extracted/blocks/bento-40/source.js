/**
 * Bento 40
 * Ticker of metrics and changelog chips
 * slug: bento-40
 * category: Bento
 * export: Bento40
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-40.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 78737 (chunk 71484-0586399d39ba85fa.js) ====
78737:(e,t,a)=>{a.r(t),a.d(t,{default:()=>S});
var r=a(95155),n=a(12115),l=a(50969),s=a(39551),i=a(71709),o=a(15782),d=a(4049),c=a(36962),u=a(36817),x=a(60936),h=a(34095),p=a(25452),m=a(72672),b=a(4154),f=a(28009),g=a(44221),w=a(92130),k=a(16499),v=a(36633),y=a(81779);
let j=[[{icon:i.A,text:"v4.2 shipped",tag:"release"},{icon:o.A,text:"Edge caching for API routes",tag:"new"},{icon:d.A,text:"SOC 2 Type II renewed",tag:"trust"},{icon:c.A,text:"S\xe3o Paulo region live",tag:"infra"},{icon:u.A,text:"TypeScript SDK 3.0",tag:"sdk"}],[{icon:x.A,text:"Cold starts down 41%",tag:"perf"},{icon:h.A,text:"Team seats now unlimited",tag:"plans"},{icon:p.A,text:"Point-in-time restore",tag:"new"},{icon:m.A,text:"Slack alerts for incidents",tag:"integrations"},{icon:b.A,text:"Assistant answers in your data",tag:"ai"}],[{icon:f.A,text:"CLI login without a browser",tag:"cli"},{icon:g.A,text:"Scoped API keys",tag:"security"},{icon:w.A,text:"iOS app in the store",tag:"mobile"},{icon:k.A,text:"Environments per branch",tag:"new"},{icon:v.A,text:"Audit log export",tag:"compliance"}]],N={release:"A new release, ready for your next deployment.",new:"Included in every workspace, starting today.",trust:"Independent controls reviewed for another year.",infra:"Your application, closer to your customers.",sdk:"Typed requests and clearer errors, out of the box.",perf:"Less waiting between a request and a response.",plans:"Bring the whole team into the same workspace.",integrations:"The right people hear about incidents first.",ai:"Answers that cite the source, inside your workspace.",cli:"Authenticate securely from your terminal.",security:"Give each integration only the access it needs.",mobile:"Keep your workspace with you, wherever you go.",compliance:"A complete record, ready when you need it."},
_=[.22,1,.36,1];
function P({items:e,duration:t,reverse:a,reduce:l,selected:s,onSelect:i}){let[o,d]=(0,n.useState)(!1),c=[...e,...e];
return(0,r.jsx)("div",{className:"relative overflow-hidden py-0.5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",onPointerEnter:()=>d(!0),onPointerLeave:()=>d(!1),children:(0,r.jsx)("div",{className:"flex w-max items-center will-change-transform",style:{animation:l?void 0:`${a?"bento40-right":"bento40-left"} ${t}s linear infinite`,animationPlayState:o?"paused":"running"},
children:c.map((t,a)=>{let n=t.icon;
return(0,r.jsxs)("button",{type:"button","aria-pressed":s===t.text,onClick:()=>i(t),onFocus:()=>d(!0),onBlur:()=>d(!1),tabIndex:a>=e.length?-1:0,className:"group/item mx-1 flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-neutral-200 bg-white py-1.5 pl-2.5 pr-3 text-[11px] font-medium text-neutral-600 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-[border-color,color,transform] duration-200 hover:border-neutral-900 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:shadow-none dark:hover:border-white dark:hover:text-white",children:[(0,r.jsx)(n,{className:"h-3.5 w-3.5 text-neutral-400 transition-colors group-hover/item:text-inherit"}),t.text,(0,r.jsx)("span",{className:"rounded-full bg-neutral-100 px-1.5 py-px text-[9px] font-medium uppercase tracking-wider text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400",children:t.tag}),(0,r.jsx)(y.A,{className:"h-3 w-3 text-neutral-300 transition-colors group-hover/item:text-inherit dark:text-neutral-600"})]},`${t.text}-${a}`)})})})}function S(){let e=!!(0,l.I)(),[t,a]=(0,n.useState)(j[0][0]);
return(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsx)("style",{children:`
        @keyframes bento40-left { from { transform: translateX(0);
 } to { transform: translateX(-50%);
 } }
        @keyframes bento40-right { from { transform: translateX(-50%);
 } to { transform: translateX(0);
 } }
      `}),(0,r.jsx)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:(0,r.jsxs)(s.P.div,{initial:{opacity:0},
whileInView:{opacity:1},
viewport:{once:!0,amount:.3},
transition:{duration:.8,ease:_},
className:"absolute inset-0 flex flex-col justify-center gap-2 @2xl:gap-3",children:[(0,r.jsx)(P,{items:j[0],duration:48,reduce:e,selected:t.text,onSelect:a}),(0,r.jsx)(P,{items:j[1],duration:40,reverse:!0,reduce:e,selected:t.text,onSelect:a}),(0,r.jsx)(P,{items:j[2],duration:54,reduce:e,selected:t.text,onSelect:a}),(0,r.jsxs)("div",{className:"mx-auto mt-2 flex w-[calc(100%-3rem)] max-w-[400px] items-center gap-3 rounded-xl bg-neutral-900 px-3.5 py-3 text-white dark:bg-white dark:text-neutral-900",children:[(0,r.jsx)(t.icon,{className:"h-4 w-4 shrink-0"}),(0,r.jsxs)("div",{className:"min-w-0",children:[(0,r.jsx)("p",{className:"truncate text-[11px] font-medium",children:t.text}),(0,r.jsx)("p",{className:"mt-1 truncate text-[10px] opacity-60",children:N[t.tag]??"Now available in your workspace."})]})]})]})}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Always shipping"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"A live feed of what changed and how the platform is doing, so the state of things is never a mystery."})]})]})}},

// ==== dependency module 71709 (chunk 2743-afe6b0307cb0fd16.js) ====
71709:(e,t,r)=>{r.d(t,{A:()=>a});
let a=(0,r(1604).A)("rocket",[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]])},

// ==== dependency module 15782 (chunk 56408-e9fae7e3e88db5e0.js) ====
15782:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("git-commit-horizontal",[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["line",{x1:"3",x2:"9",y1:"12",y2:"12",key:"1dyftd"}],["line",{x1:"15",x2:"21",y1:"12",y2:"12",key:"oup4p8"}]])},

// ==== dependency module 36817 (chunk 80944-b116f1dd165c61b1.js) ====
36817:(e,t,a)=>{a.d(t,{A:()=>r});
let r=(0,a(1604).A)("braces",[["path",{d:"M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1",key:"ezmyqa"}],["path",{d:"M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",key:"e1hn23"}]])},

// ==== dependency module 60936 (chunk 50684.80979f6b6004b3e8.js) ====
60936:(e,t,a)=>{a.d(t,{A:()=>i});
let i=(0,a(1604).A)("zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]])}}]);


// ==== dependency module 34095 (chunk 27578.c9a98970d6cc29bf.js) ====
34095:(e,t,a)=>{a.d(t,{A:()=>r});
let r=(0,a(1604).A)("users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]])},

// ==== dependency module 72672 (chunk 52445.5f63316494bce3ef.js) ====
72672:(e,a,t)=>{t.d(a,{A:()=>r});
let r=(0,t(1604).A)("bell",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]])},

// ==== dependency module 4154 (chunk 23639.20729918deb31f7b.js) ====
4154:(e,t,a)=>{a.d(t,{A:()=>r});
let r=(0,a(1604).A)("sparkles",[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]])},

// ==== dependency module 28009 (chunk 52432.8e538aae3b6d3352.js) ====
28009:(e,t,a)=>{a.d(t,{A:()=>r});
let r=(0,a(1604).A)("terminal",[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]])},

// ==== dependency module 92130 (chunk 63918-b0bb6266480a8b49.js) ====
92130:(e,t,r)=>{r.d(t,{A:()=>n});
let n=(0,r(1604).A)("smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]])},