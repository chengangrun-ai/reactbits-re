/**
 * Bento 17
 * Search lens jumping between hits
 * slug: bento-17
 * category: Bento
 * export: Bento17
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-17.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 67001 (chunk 71484-0586399d39ba85fa.js) ====
67001:(e,t,a)=>{a.r(t),a.d(t,{default:()=>w});
var r=a(95155),n=a(12115),l=a(50969),s=a(75272),i=a(17192),o=a(32923),d=a(39551),c=a(36633),u=a(88333),x=a(89682);
let h=[{y:66,w:78},{y:80,w:96},{y:94,w:60,hit:!0},{y:108,w:100},{y:122,w:84},{y:136,w:92,hit:!0},{y:150,w:70},{y:164,w:98},{y:178,w:54,hit:!0}],p=h.filter(e=>e.hit),m=["Documents","Conversations","Shared files"],b=["invoice","refund policy","Q3 forecast"],f=[{label:"12 results",icon:c.A,className:"left-[2%] top-[14%]",delay:0},{label:"Filters",icon:u.A,className:"right-[2%] top-[14%]",delay:1.4}],g=[.22,1,.36,1];
function w(){let e=!!(0,l.I)(),[t,a]=(0,n.useState)(0),[u,w]=(0,n.useState)(null),[k,v]=(0,n.useState)(!1);
(0,n.useEffect)(()=>{if(e||null!==u)return;
let t=window.setInterval(()=>a(e=>e+1),2200);
return()=>window.clearInterval(t)},[e,u]);
let y=(0,s.d)(0),j=(0,s.d)(0),N=(0,i.z)((0,o.G)(j,[-.5,.5],[10,-10]),{stiffness:160,damping:18}),_=(0,i.z)((0,o.G)(y,[-.5,.5],[-12,12]),{stiffness:160,damping:18}),P=u??t%p.length,S=p[P],$=b[Math.floor(t/p.length)%b.length],A={x:78+S.w/2,y:S.y};
return(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1px)]"}),(0,r.jsx)(d.P.div,{initial:{opacity:0,y:12*!e},
whileInView:{opacity:1,y:0},
viewport:{once:!0,amount:.3},
transition:{duration:.7,ease:g},
onPointerMove:t=>{if(e||k)return;
let a=t.currentTarget.getBoundingClientRect();
y.set((t.clientX-a.left)/a.width-.5),j.set((t.clientY-a.top)/a.height-.5)},
onPointerLeave:()=>{v(!1),y.set(0),j.set(0),w(null)},
className:"absolute inset-0 flex items-center justify-center p-4 [perspective:900px]",children:(0,r.jsxs)(d.P.div,{style:{rotateX:N,rotateY:_,width:240,height:240},
className:"relative shrink-0 scale-[0.85] [transform-style:preserve-3d] @sm:scale-100 @2xl:scale-[1.12]",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"absolute inset-[14px] rounded-full border border-dashed border-neutral-300 motion-safe:animate-[spin_60s_linear_infinite] dark:border-neutral-700"}),(0,r.jsx)("div",{"aria-hidden":"true",className:"absolute inset-[34px] rounded-full bg-neutral-900/[0.04] blur-2xl dark:bg-white/[0.06]"}),(0,r.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 240 240",className:"absolute inset-0 h-full w-full overflow-visible",children:[(0,r.jsx)("rect",{x:56,y:44,width:128,height:160,rx:8,strokeWidth:1.25,className:"fill-white stroke-neutral-300 dark:fill-neutral-950 dark:stroke-neutral-700"}),(0,r.jsx)("rect",{x:70,y:56,width:40,height:5,rx:2.5,className:"fill-neutral-900 dark:fill-white"}),h.map(e=>{let t=e.hit&&p.indexOf(e)===P;
return(0,r.jsxs)("g",{onMouseEnter:e.hit?()=>w(p.indexOf(e)):void 0,onPointerEnter:e.hit?()=>v(!0):void 0,onPointerLeave:e.hit?()=>v(!1):void 0,children:[e.hit&&(0,r.jsx)(d.P.rect,{x:66,y:e.y-6,width:e.w+8,height:12,rx:3,initial:!1,animate:{opacity:t?1:.35},
transition:{duration:.3},
className:"fill-neutral-100 dark:fill-neutral-800"}),(0,r.jsx)("rect",{x:70,y:e.y-1.5,width:e.w,height:3,rx:1.5,className:t?"fill-neutral-900 dark:fill-white":e.hit?"fill-neutral-400 dark:fill-neutral-500":"fill-neutral-200 dark:fill-neutral-800"}),e.hit&&(0,r.jsx)("rect",{x:66,y:e.y-7,width:e.w+8,height:14,fill:"transparent"})]},
e.y)}),(0,r.jsxs)(d.P.g,{className:"pointer-events-none",initial:!1,animate:{x:A.x,y:A.y},
transition:e?{duration:0}:{type:"spring",stiffness:120,damping:16},
children:[(0,r.jsx)("line",{x1:18,y1:18,x2:34,y2:34,stroke:"currentColor",strokeWidth:7,strokeLinecap:"round",className:"text-neutral-900 dark:text-white"}),(0,r.jsx)("circle",{r:24,className:"fill-white/70 stroke-neutral-900 dark:fill-neutral-950/70 dark:stroke-white",strokeWidth:4}),(0,r.jsx)("circle",{r:24,fill:"none",stroke:"currentColor",strokeWidth:1,className:"text-white/60 dark:text-neutral-900/60"})]})]}),f.map(t=>{let a=t.icon;
return(0,r.jsxs)(d.P.span,{animate:e?void 0:{y:[0,-5,0]},
transition:{duration:4.2,repeat:1/0,ease:"easeInOut",delay:t.delay},
style:{translateZ:22},
className:`absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 shadow-sm will-change-transform dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 ${t.className}`,children:[(0,r.jsx)(a,{className:"h-3 w-3 text-neutral-500 dark:text-neutral-400"}),t.label]},
t.label)}),(0,r.jsxs)(d.P.span,{initial:{opacity:0,y:6},
animate:{opacity:1,y:0},
transition:{duration:.35,ease:g},
style:{translateZ:30},
className:"absolute -bottom-1 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-neutral-900 px-3 py-1.5 text-[11px] font-medium text-white shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)] dark:bg-white dark:text-neutral-900 dark:shadow-none",children:[(0,r.jsx)(x.A,{className:"h-3 w-3"}),$,(0,r.jsx)("span",{className:"text-neutral-400 dark:text-neutral-500",children:"0.03s"})]},
$)]})}),(0,r.jsxs)("div",{className:"absolute left-6 top-1/2 hidden w-[148px] -translate-y-1/2 @2xl:block",children:[(0,r.jsx)("p",{className:"text-[11px] font-medium text-neutral-500",children:"Your workspace, indexed"}),(0,r.jsx)("div",{className:"mt-3 space-y-3",children:m.map(e=>(0,r.jsxs)("div",{className:"flex items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300",children:[(0,r.jsx)(c.A,{className:"h-3.5 w-3.5 text-neutral-400"}),e]},
e))})]}),(0,r.jsxs)("div",{className:"absolute right-6 top-1/2 hidden w-[148px] -translate-y-1/2 @2xl:block",children:[(0,r.jsx)("p",{className:"mb-2 text-[11px] font-medium text-neutral-500",children:"Top matches"}),b.map((e,t)=>(0,r.jsxs)("button",{type:"button",onPointerEnter:()=>w(t),onPointerLeave:()=>w(null),onFocus:()=>w(t),onBlur:()=>w(null),onClick:()=>{a(t*p.length),w(t)},
className:"flex w-full cursor-pointer items-center gap-2 rounded-md p-2 text-left text-[11px] transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:hover:bg-neutral-800",children:[(0,r.jsxs)("span",{className:"text-[10px] tabular-nums text-neutral-400",children:["0",t+1]}),(0,r.jsx)("span",{className:"font-medium capitalize text-neutral-700 dark:text-neutral-300",children:e})]},
e))]})]}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Find anything, instantly"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Search across documents, messages and files in one box, with results ranked by what you actually open."})]})]})}},

// ==== dependency module 36633 (chunk 7470.8a8745e9b4f1da46.js) ====
36633:(e,t,a)=>{a.d(t,{A:()=>r});
let r=(0,a(1604).A)("file-text",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]])},

// ==== dependency module 88333 (chunk 56408-e9fae7e3e88db5e0.js) ====
88333:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("funnel",[["path",{d:"M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",key:"sc7q7i"}]])},

// ==== dependency module 89682 (chunk 56408-e9fae7e3e88db5e0.js) ====
89682:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("command",[["path",{d:"M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3",key:"11bfej"}]])},