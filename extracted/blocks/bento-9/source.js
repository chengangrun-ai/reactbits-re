/**
 * Bento 9
 * Performance histogram around a deploy
 * slug: bento-9
 * category: Bento
 * export: Bento9
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-9.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 20958 (chunk 71484-0586399d39ba85fa.js) ====
20958:(e,t,a)=>{a.r(t),a.d(t,{default:()=>u});
var r=a(95155),n=a(12115),l=a(50969),s=a(39551),i=a(16018);
let o=[[.74,.62,.88,.7,.94,.58,.8,.66,.9,.72,.56,.84,.68,.78,.6,.86,.5,.64,.46,.58,.4,.52,.36,.44,.3,.38,.26,.34,.22,.28,.2,.24],[.66,.84,.6,.9,.7,.82,.62,.92,.68,.76,.86,.58,.8,.64,.74,.54,.6,.48,.56,.42,.5,.36,.46,.32,.4,.28,.34,.24,.3,.2,.26,.18],[.8,.7,.92,.64,.86,.74,.9,.6,.78,.68,.88,.62,.72,.56,.82,.5,.66,.44,.6,.38,.54,.34,.48,.3,.42,.26,.36,.22,.32,.18,.28,.16]],d=["1.04","0.98","1.11"],c=[.22,1,.36,1];
function u(){let e,t=!!(0,l.I)(),[a,u]=(0,n.useState)(!1),[x,h]=(0,n.useState)(0),[p,m]=(0,n.useState)(null);
(0,n.useEffect)(()=>{if(!a||t||null!==p)return;
let e=window.setInterval(()=>h(e=>(e+1)%o.length),3200);
return()=>window.clearInterval(e)},[a,t,p]);
let b=o[x],f=null===p?null:b[p];
return(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsx)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:(0,r.jsxs)(s.P.div,{initial:{opacity:0,y:12*!t},
whileInView:{opacity:1,y:0},
viewport:{once:!0,amount:.3},
onViewportEnter:()=>u(!0),transition:{duration:.6,ease:c},
className:"absolute inset-0 flex flex-col justify-center px-6 py-5",children:[(0,r.jsxs)("div",{className:"flex items-end justify-between gap-4",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("p",{className:"text-[11px] font-medium text-neutral-500",children:"p95 response time"}),(0,r.jsxs)("div",{className:"mt-1 flex items-baseline gap-1",children:[(0,r.jsxs)("span",{className:"relative inline-block text-2xl font-semibold tabular-nums tracking-tight text-neutral-900 dark:text-white @sm:text-3xl",children:[(0,r.jsx)("span",{className:"opacity-0",children:d[x]}),d.map((e,t)=>(0,r.jsx)(s.P.span,{"aria-hidden":"true",initial:!1,animate:{opacity:+(t===x),y:t===x?0:t<x?-10:10},
transition:{duration:.45,ease:c},
className:"absolute inset-0",children:e},
e))]}),(0,r.jsx)("span",{className:"text-sm font-medium text-neutral-500",children:"s"})]})]}),(0,r.jsxs)("span",{className:"inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2 py-1 text-[11px] font-medium tabular-nums text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300",children:[(0,r.jsx)(i.A,{className:"h-3 w-3"}),"22% faster"]})]}),(0,r.jsxs)("div",{className:"relative mt-6 min-h-[104px] w-full flex-1 max-h-[400px]",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"absolute inset-0 flex flex-col justify-between",children:[0,1,2,3].map(e=>(0,r.jsx)("div",{className:"h-px w-full bg-neutral-100 dark:bg-neutral-800"},
e))}),(0,r.jsx)("div",{className:"absolute inset-0 flex items-end gap-[3px]",onMouseLeave:()=>m(null),children:b.map((e,n)=>{let l=n>=20,i=p===n,o=null!==p&&!i;
return(0,r.jsx)("div",{onMouseEnter:()=>m(n),className:"relative flex h-full min-w-0 flex-1 cursor-crosshair items-end",children:(0,r.jsx)(s.P.div,{initial:{scaleY:t?e:0},
animate:{scaleY:a?e:0,opacity:o?.45:1},
transition:{scaleY:{duration:.7,delay:t?0:.012*n,ease:c},
opacity:{duration:.2}},
className:`h-full w-full origin-bottom rounded-[2px] will-change-transform ${l?i?"bg-neutral-500 dark:bg-neutral-400":"bg-neutral-300 dark:bg-neutral-700":"bg-neutral-900 dark:bg-white"}`})},
n)})}),(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute bottom-0 top-0 w-px border-l border-dashed border-neutral-300 dark:border-neutral-700",style:{left:`${20/b.length*100}%`}}),(0,r.jsx)("span",{className:"pointer-events-none absolute -top-4 -translate-x-1/2 whitespace-nowrap text-[10px] font-medium text-neutral-400 dark:text-neutral-500",style:{left:`${20/b.length*100}%`},
children:"deploy"}),(0,r.jsxs)(s.P.div,{"aria-hidden":"true",animate:{opacity:+(null!==p),left:`clamp(3.5rem, ${((p??0)+.5)/b.length*100}%, calc(100% - 3.5rem))`,bottom:`${(f??0)*100}%`},
transition:{opacity:{duration:.15},
left:{duration:.12},
bottom:{duration:.12}},
className:"pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-2 whitespace-nowrap rounded-md bg-neutral-900 px-2 py-1 text-[10px] font-medium tabular-nums text-white shadow-sm dark:bg-white dark:text-neutral-900",children:[null===f?"":`${Math.round(1600*f)}ms`,(0,r.jsx)("span",{className:"ml-1.5 text-neutral-400 dark:text-neutral-500",children:null===p?"":0==(e=b.length-1-p)?"Today":`${e}d ago`})]})]}),(0,r.jsxs)("div",{className:"mt-2 flex justify-between text-[10px] tabular-nums text-neutral-400 dark:text-neutral-500",children:[(0,r.jsxs)("span",{children:[b.length-1," days ago"]}),(0,r.jsx)("span",{children:"today"})]})]})}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Faster by design"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Edge caching and a rewritten query layer cut response times in production, not just on the benchmark."})]})]})}},

// ==== dependency module 16018 (chunk 56408-e9fae7e3e88db5e0.js) ====
16018:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("arrow-down-right",[["path",{d:"m7 7 10 10",key:"1fmybs"}],["path",{d:"M17 7v10H7",key:"6fjiku"}]])},