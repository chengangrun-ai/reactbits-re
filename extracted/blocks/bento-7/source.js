/**
 * Bento 7
 * Channel cards that fan out on hover
 * slug: bento-7
 * category: Bento
 * export: Bento7
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-7.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 180 (chunk 71484-0586399d39ba85fa.js) ====
{180:(e,t,a)=>{a.r(t),a.d(t,{default:()=>f});
var r=a(95155),n=a(12115),l=a(39551),s=a(50969),i=a(36962),o=a(97366),d=a(48203),c=a(49551),u=a(97169),x=a(83059);
let h=[{name:"Nova Blog",handle:"nova.app/blog",photo:"https://i.pravatar.cc/80?img=32",icon:i.A,status:"Ready"},{name:"Newsletter",handle:"1,204 subscribers",photo:"https://i.pravatar.cc/80?img=26",icon:o.A,status:"Ready"}],p=[.22,1,.36,1],m={left:"[translate:calc(-50%_-_140px)_-50%] @sm:[translate:calc(-50%_-_176px)_-50%] @2xl:[translate:calc(-50%_-_230px)_-50%] group-hover:[translate:calc(-50%_-_156px)_-50%] @sm:group-hover:[translate:calc(-50%_-_192px)_-50%] @2xl:group-hover:[translate:calc(-50%_-_250px)_-50%]",right:"[translate:calc(-50%_+_140px)_-50%] @sm:[translate:calc(-50%_+_176px)_-50%] @2xl:[translate:calc(-50%_+_230px)_-50%] group-hover:[translate:calc(-50%_+_156px)_-50%] @sm:group-hover:[translate:calc(-50%_+_192px)_-50%] @2xl:group-hover:[translate:calc(-50%_+_250px)_-50%]"};
function b({channel:e,side:t,reduce:a,status:n}){let s=e.icon;
return(0,r.jsxs)(l.P.div,{initial:{opacity:0,rotate:0},
whileInView:{opacity:1,rotate:a?0:6*("left"===t?-1:1)},
viewport:{once:!0,amount:.3},
transition:{duration:.6,delay:.15,ease:p},
className:`absolute left-1/2 top-1/2 w-[196px] cursor-default rounded-xl border border-neutral-200 bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.12)] transition-[translate] duration-500 ease-out dark:border-neutral-800 dark:bg-neutral-950 dark:shadow-none ${m[t]}`,children:[(0,r.jsxs)("div",{className:"flex items-center gap-2.5",children:[(0,r.jsx)("span",{className:"block h-8 w-8 shrink-0 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800",children:(0,r.jsx)("img",{src:e.photo,alt:"",loading:"lazy",className:"h-full w-full object-cover"})}),(0,r.jsxs)("div",{className:"min-w-0 leading-tight",children:[(0,r.jsx)("p",{className:"truncate text-[11px] font-semibold text-neutral-900 dark:text-white",children:e.name}),(0,r.jsx)("p",{className:"truncate text-[10px] text-neutral-500",children:e.handle})]}),(0,r.jsx)(s,{className:"ml-auto h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-neutral-500"})]}),(0,r.jsxs)("div",{className:"mt-3.5 space-y-1.5",children:[(0,r.jsx)("div",{className:"h-1.5 w-full rounded-full bg-neutral-200 dark:bg-neutral-800"}),(0,r.jsx)("div",{className:"h-1.5 w-[86%] rounded-full bg-neutral-200 dark:bg-neutral-800"}),(0,r.jsx)("div",{className:"h-1.5 w-[62%] rounded-full bg-neutral-200 dark:bg-neutral-800"})]}),(0,r.jsxs)("div",{className:"mt-4 inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-2 py-0.5 text-[10px] font-medium text-neutral-600 dark:border-neutral-800 dark:text-neutral-400",children:["published"===n?(0,r.jsx)(d.A,{className:"h-3 w-3 text-emerald-600 dark:text-emerald-400"}):(0,r.jsx)("span",{className:"h-1.5 w-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500"}),"publishing"===n?"Publishing…":"published"===n?"Published":e.status]})]})}function f(){let e=!!(0,s.I)(),[t,a]=(0,n.useState)("idle");
return(0,n.useEffect)(()=>{if("publishing"!==t)return;
let e=window.setTimeout(()=>a("published"),1100);
return()=>window.clearTimeout(e)},[t]),(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1px)]"}),(0,r.jsx)("div",{className:"absolute inset-0 flex items-center justify-center",children:(0,r.jsxs)("div",{className:"relative h-[210px] w-full max-w-[620px] @2xl:scale-110",children:[(0,r.jsx)(b,{channel:h[0],side:"left",reduce:e,status:t}),(0,r.jsx)(b,{channel:h[1],side:"right",reduce:e,status:t}),(0,r.jsx)(l.P.div,{initial:{opacity:0,y:16*!e},
whileInView:{opacity:1,y:0},
viewport:{once:!0,amount:.3},
transition:{duration:.7,ease:p},
className:"absolute left-1/2 top-1/2 z-10 w-[220px] -translate-x-1/2 -translate-y-1/2",children:(0,r.jsxs)(l.P.div,{className:"rounded-xl border border-neutral-200 bg-white p-4 shadow-[0_2px_4px_rgba(0,0,0,0.04),0_20px_48px_-16px_rgba(0,0,0,0.2)] dark:border-neutral-700 dark:bg-neutral-950 dark:shadow-[0_20px_48px_-16px_rgba(0,0,0,0.6)]",children:[(0,r.jsxs)("div",{className:"flex items-center gap-2.5",children:[(0,r.jsx)("span",{className:"block h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-neutral-900 ring-offset-2 ring-offset-white dark:ring-white dark:ring-offset-neutral-950",children:(0,r.jsx)("img",{src:"https://i.pravatar.cc/80?img=45",alt:"Maya Kowalski",loading:"lazy",className:"h-full w-full object-cover"})}),(0,r.jsxs)("div",{className:"min-w-0 leading-tight",children:[(0,r.jsx)("p",{className:"truncate text-xs font-semibold text-neutral-900 dark:text-white",children:"Maya Kowalski"}),(0,r.jsx)("p",{className:"truncate text-[10px] text-neutral-500",children:"@mayabuilds"})]}),(0,r.jsx)(c.A,{className:"ml-auto h-3.5 w-3.5 shrink-0 text-neutral-400 dark:text-neutral-500"})]}),(0,r.jsx)("p",{className:"mt-3 text-[11px] leading-relaxed text-neutral-700 dark:text-neutral-300",children:"Shipped the new editor today. Faster on every page, and it finally remembers where you left off."}),(0,r.jsxs)("div",{className:"mt-3.5 flex items-center justify-between",children:[(0,r.jsx)("span",{className:"text-[10px] tabular-nums text-neutral-400 dark:text-neutral-500",children:"3 channels"}),(0,r.jsxs)("button",{type:"button",onClick:()=>a(e?"published":"publishing"),disabled:"publishing"===t,"aria-label":"published"===t?"Publish again to all channels":void 0,className:"inline-flex cursor-pointer disabled:cursor-wait items-center gap-1.5 rounded-full bg-neutral-900 px-2.5 py-1 text-[10px] font-medium text-white transition-colors duration-200 hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200",children:["publishing"===t?(0,r.jsx)(u.A,{className:"h-3 w-3 motion-safe:animate-spin"}):"published"===t?(0,r.jsx)(d.A,{className:"h-3 w-3"}):(0,r.jsx)(x.A,{className:"h-3 w-3"}),(0,r.jsx)("span",{"aria-live":"polite",children:"publishing"===t?"Publishing":"published"===t?"Published":"Publish"})]})]})]})})]})})]}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Publish everywhere at once"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Write once and send it to your blog, your newsletter and your socials, each formatted the way that channel expects."})]})]})}},

// ==== dependency module 36962 (chunk 36264.a1ee97883381ab1d.js) ====
36962:(e,t,a)=>{a.d(t,{A:()=>s});
let s=(0,a(1604).A)("globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]])},

// ==== dependency module 97366 (chunk 2743-afe6b0307cb0fd16.js) ====
97366:(e,t,r)=>{r.d(t,{A:()=>a});
let a=(0,r(1604).A)("mail",[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]])},

// ==== dependency module 49551 (chunk 11674.ba82bedb2b08c399.js) ====
49551:(e,t,l)=>{l.d(t,{A:()=>r});
let r=(0,l(1604).A)("message-circle",[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]])}}]);


// ==== dependency module 97169 (chunk 16928-882dd67323f754e0.js) ====
97169:(e,t,n)=>{n.d(t,{A:()=>r});
let r=(0,n(1604).A)("loader-circle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]])}}]);


// ==== dependency module 83059 (chunk 56408-e9fae7e3e88db5e0.js) ====
83059:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]])},