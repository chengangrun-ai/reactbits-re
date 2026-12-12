/**
 * Bento 19
 * Tilting payment card with a live balance
 * slug: bento-19
 * category: Bento
 * export: Bento19
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-19.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 47496 (chunk 71484-0586399d39ba85fa.js) ====
47496:(e,t,a)=>{a.r(t),a.d(t,{default:()=>g});
var r=a(95155),n=a(12115),l=a(50969),s=a(87974),i=a(75272),o=a(17192),d=a(32923),c=a(39551),u=a(48203),x=a(36962),h=a(92298),p=a(30665);
let m=[{from:"Nova Labs",amount:2463,currency:"USD",city:"Berlin"},{from:"Studio Kova",amount:890,currency:"EUR",city:"Lisbon"},{from:"Planetaria",amount:5120,currency:"USD",city:"Toronto"}],b=[{label:"Settled instantly",icon:u.A,className:"-left-8 top-[8%]",delay:0},{label:"135 currencies",icon:x.A,className:"-right-8 top-[8%]",delay:1.4}],f=[.22,1,.36,1];
function g(){let e=!!(0,l.I)(),[t,a]=(0,n.useState)(!1),[u,x]=(0,n.useState)(0),[g,w]=(0,n.useState)(!1),[k,v]=(0,n.useState)(18240),[y,j]=(0,n.useState)(!1),N=m[u%m.length];
(0,n.useEffect)(()=>{if(!t||e||g)return;
let a=window.setInterval(()=>x(e=>e+1),3800);
return()=>window.clearInterval(a)},[t,e,g]),(0,n.useEffect)(()=>{if(!t||e||0===u)return;
let a=18240+700*u,r=(0,s.i)(a-700,a,{duration:1.1,ease:[.16,1,.3,1],onUpdate:e=>v(Math.round(e))});
return()=>r.stop()},[t,e,u]);
let _=(0,i.d)(0),P=(0,i.d)(0),S=(0,o.z)((0,d.G)(P,[-.5,.5],[12,-12]),{stiffness:160,damping:18}),$=(0,o.z)((0,d.G)(_,[-.5,.5],[-14,14]),{stiffness:160,damping:18});
return(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1px)]"}),(0,r.jsx)(c.P.div,{initial:{opacity:0,y:12*!e},
whileInView:{opacity:1,y:0},
viewport:{once:!0,amount:.3},
onViewportEnter:()=>a(!0),transition:{duration:.7,ease:f},
onPointerMove:t=>{if(e||y)return;
let a=t.currentTarget.getBoundingClientRect();
_.set((t.clientX-a.left)/a.width-.5),P.set((t.clientY-a.top)/a.height-.5)},
onPointerLeave:()=>{j(!1),_.set(0),P.set(0),w(!1)},
className:"absolute inset-0 flex items-center justify-center p-4 [perspective:900px]",children:(0,r.jsxs)(c.P.div,{style:{rotateX:S,rotateY:$,width:240,height:240},
className:"relative shrink-0 scale-[0.85] [transform-style:preserve-3d] @sm:scale-100 @2xl:scale-[1.12]",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"absolute inset-[14px] rounded-full border border-dashed border-neutral-300 motion-safe:animate-[spin_60s_linear_infinite] dark:border-neutral-700"}),(0,r.jsx)("div",{"aria-hidden":"true",className:"absolute inset-[34px] rounded-full bg-neutral-900/[0.04] blur-2xl dark:bg-white/[0.06]"}),(0,r.jsx)("button",{type:"button",onClick:()=>w(e=>!e),...{onPointerEnter:()=>j(!0),onPointerLeave:()=>j(!1)},
"aria-label":g?"Show card front":"Show card balance",className:"absolute left-1/2 top-1/2 h-[120px] w-[192px] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-xl [perspective:800px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-neutral-900",children:(0,r.jsxs)(c.P.div,{initial:!1,animate:{rotateY:180*!!g},
transition:{duration:.7*!e,ease:f},
className:"relative h-full w-full [transform-style:preserve-3d]",children:[(0,r.jsxs)("div",{className:"absolute inset-0 flex flex-col justify-between rounded-xl bg-neutral-900 p-4 text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.5)] [backface-visibility:hidden] dark:bg-white dark:text-neutral-900 dark:shadow-none",children:[(0,r.jsxs)("div",{className:"flex items-start justify-between",children:[(0,r.jsx)("span",{className:"h-6 w-8 rounded-[4px] bg-white/25 dark:bg-neutral-900/20"}),(0,r.jsx)(h.A,{className:"h-4 w-4 opacity-70"})]}),(0,r.jsxs)("div",{children:[(0,r.jsx)("p",{className:"font-mono text-[11px] tracking-[0.2em] opacity-80",children:"•••• •••• •••• 4242"}),(0,r.jsxs)("div",{className:"mt-2 flex items-end justify-between",children:[(0,r.jsx)("span",{className:"text-[10px] font-medium uppercase tracking-wide opacity-80",children:"Nova Business"}),(0,r.jsx)("span",{className:"text-[9px] tabular-nums opacity-60",children:"09/28"})]})]})]}),(0,r.jsxs)("div",{className:"absolute inset-0 flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 text-neutral-900 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.25)] [backface-visibility:hidden] [transform:rotateY(180deg)] dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:shadow-none",children:[(0,r.jsx)("p",{className:"text-[10px] font-medium text-neutral-500",children:"Available balance"}),(0,r.jsxs)("p",{className:"text-xl font-semibold tabular-nums tracking-tight",children:["$",k.toLocaleString("en-US")]}),(0,r.jsxs)("div",{className:"flex items-center justify-between text-[10px] text-neutral-500",children:[(0,r.jsx)("span",{children:"Auto-sweep on"}),(0,r.jsx)("span",{className:"tabular-nums",children:"+3.2% APY"})]})]})]})}),(0,r.jsxs)(c.P.div,{initial:{opacity:0,y:14,scale:.96},
animate:{opacity:1,y:0,scale:1},
transition:{duration:.5,ease:f},
style:{translateZ:40},
className:"absolute bottom-[6%] left-1/2 flex w-[196px] -translate-x-1/2 items-center gap-2.5 rounded-xl border border-neutral-200 bg-white p-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.12)] dark:border-neutral-800 dark:bg-neutral-950 dark:shadow-none",children:[(0,r.jsx)("span",{className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",children:(0,r.jsx)(p.A,{className:"h-3.5 w-3.5"})}),(0,r.jsxs)("div",{className:"min-w-0 flex-1 leading-tight",children:[(0,r.jsx)("p",{className:"truncate text-[11px] font-medium text-neutral-900 dark:text-white",children:N.from}),(0,r.jsxs)("p",{className:"truncate text-[10px] text-neutral-500",children:[N.city," \xb7 just now"]})]}),(0,r.jsxs)("span",{className:"text-[11px] font-semibold tabular-nums text-neutral-900 dark:text-white",children:["+",N.amount.toLocaleString("en-US"),(0,r.jsx)("span",{className:"ml-0.5 text-[9px] font-medium text-neutral-500",children:N.currency})]})]},
N.from+u),b.map(t=>{let a=t.icon;
return(0,r.jsxs)(c.P.span,{animate:e?void 0:{y:[0,-5,0]},
transition:{duration:4.2,repeat:1/0,ease:"easeInOut",delay:t.delay},
style:{translateZ:22},
className:`absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 shadow-sm will-change-transform dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 ${t.className}`,children:[(0,r.jsx)(a,{className:"h-3 w-3 text-neutral-500 dark:text-neutral-400"}),t.label]},
t.label)})]})})]}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Get paid, anywhere"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Invoices settle in your currency the moment they clear, with cards for the team that respect every budget."})]})]})}},

// ==== dependency module 92298 (chunk 56408-e9fae7e3e88db5e0.js) ====
92298:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("nfc",[["path",{d:"M6 8.32a7.43 7.43 0 0 1 0 7.36",key:"9iaqei"}],["path",{d:"M9.46 6.21a11.76 11.76 0 0 1 0 11.58",key:"1yha7l"}],["path",{d:"M12.91 4.1a15.91 15.91 0 0 1 .01 15.8",key:"4iu2gk"}],["path",{d:"M16.37 2a20.16 20.16 0 0 1 0 20",key:"sap9u2"}]])},