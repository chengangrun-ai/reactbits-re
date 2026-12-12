/**
 * Bento 29
 * Big counting number over a stats ticker
 * slug: bento-29
 * category: Bento
 * export: Bento29
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-29.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 12678 (chunk 71484-0586399d39ba85fa.js) ====
12678:(e,t,a)=>{a.r(t),a.d(t,{default:()=>h});
var r=a(95155),n=a(12115),l=a(50969),s=a(87974),i=a(39551),o=a(10614),d=a(81779);
let c=[{value:20,suffix:"\xd7",label:"faster builds",detail:"vs. our previous CI, median across 12k runs"},{value:99.99,suffix:"%",label:"uptime",detail:"trailing twelve months, all regions"},{value:4.9,suffix:"",label:"rating",detail:"from 2,400 verified reviews"}],u=["38s median deploy","2.4M requests a day","12k builds a week","30 edge regions","0 config files","14 day trial","SOC 2 Type II","99.99% uptime"],x=[.22,1,.36,1];
function h(){let e=!!(0,l.I)(),[t,a]=(0,n.useState)(!1),[h,p]=(0,n.useState)(0),[m,b]=(0,n.useState)(!1),[f,g]=(0,n.useState)(0),w=c[h%c.length],k=Number.isInteger(w.value)?0:4.9===w.value?1:2;
(0,n.useEffect)(()=>{if(!t||e)return;
let a=(0,s.i)(0,w.value,{duration:1.6,ease:[.16,1,.3,1],onUpdate:e=>g(e)});
return()=>a.stop()},[t,e,w.value]),(0,n.useEffect)(()=>{if(!t||e||m)return;
let a=window.setInterval(()=>p(e=>e+1),4200);
return()=>window.clearInterval(a)},[t,e,m]);
let v=(e?w.value:f).toLocaleString("en-US",{minimumFractionDigits:k,maximumFractionDigits:k});
return(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1px)]"}),(0,r.jsxs)(i.P.div,{initial:{opacity:0,y:12*!e},
whileInView:{opacity:1,y:0},
viewport:{once:!0,amount:.3},
onViewportEnter:()=>a(!0),transition:{duration:.6,ease:x},
onMouseEnter:()=>b(!0),onMouseLeave:()=>b(!1),className:"absolute inset-0 flex flex-col justify-center",children:[(0,r.jsxs)("div",{className:"flex flex-col items-center px-6",children:[(0,r.jsxs)("span",{className:"inline-flex max-w-full items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 shadow-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300",children:[(0,r.jsx)(o.A,{className:"h-3 w-3 text-neutral-500 dark:text-neutral-400"}),(0,r.jsx)("span",{className:"truncate",children:w.detail})]}),(0,r.jsxs)("div",{className:"mt-3 flex items-baseline gap-1",children:[(0,r.jsx)("span",{className:"text-[64px] font-semibold leading-none tabular-nums tracking-[-0.04em] text-neutral-900 @sm:text-[80px] @2xl:text-[104px] dark:text-white",children:v}),(0,r.jsx)("span",{className:"text-[32px] font-semibold leading-none text-neutral-400 @sm:text-[40px] @2xl:text-[52px] dark:text-neutral-500",children:w.suffix})]}),(0,r.jsx)("div",{className:"mt-3 flex items-center gap-2",children:c.map((e,t)=>(0,r.jsx)("button",{type:"button",onClick:()=>p(t),onFocus:()=>b(!0),onBlur:()=>b(!1),"aria-pressed":t===h%c.length,className:`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${t===h%c.length?"bg-neutral-900 text-white dark:bg-white dark:text-neutral-900":"text-neutral-500 hover:text-neutral-900 dark:hover:text-white"}`,children:e.label},
e.label))})]}),(0,r.jsxs)("div",{className:"relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]",children:[(0,r.jsx)("div",{className:"flex w-max gap-2 will-change-transform",style:{animation:e?void 0:"bento-ticker 28s linear infinite",animationPlayState:m?"paused":"running"},
children:[...u,...u].map((e,t)=>(0,r.jsxs)("span",{className:"inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-neutral-200 px-2.5 py-1 text-[10px] font-medium text-neutral-600 dark:border-neutral-800 dark:text-neutral-400",children:[(0,r.jsx)(d.A,{className:"h-3 w-3 text-neutral-400 dark:text-neutral-500"}),e]},`${e}-${t}`))}),(0,r.jsx)("style",{children:"@keyframes bento-ticker { from { transform: translateX(0);
 } to { transform: translateX(calc(-50% - 4px));
 } }"})]})]})]}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Numbers that hold up"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Every claim on this page is measured in production and published live, not pulled from a launch deck."})]})]})}},

// ==== dependency module 10614 (chunk 1196.100f645c08ea26b4.js) ====
10614:(e,t,a)=>{a.d(t,{A:()=>l});
let l=(0,a(1604).A)("trending-up",[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]])},