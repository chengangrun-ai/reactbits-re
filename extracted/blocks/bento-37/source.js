/**
 * Bento 37
 * Cover flow of templates in perspective
 * slug: bento-37
 * category: Bento
 * export: Bento37
 * deps: motion
 * original: ts-tailwind/blocks/bento/bento-37.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 37539 (chunk 71484-0586399d39ba85fa.js) ====
37539:(e,t,a)=>{a.r(t),a.d(t,{default:()=>x});
var r=a(95155),n=a(12115),l=a(50969),s=a(39551),i=a(47962);
let o=[{title:"Launch",kind:"Landing page",pattern:"rings"},{title:"Ledger",kind:"Dashboard",pattern:"grid"},{title:"Field Notes",kind:"Blog",pattern:"lines"},{title:"Orbit",kind:"Product site",pattern:"dots"},{title:"Tide",kind:"Waitlist",pattern:"wave"},{title:"Atlas",kind:"Docs",pattern:"blocks"},{title:"Meridian",kind:"Portfolio",pattern:"arc"}],d=[.22,1,.36,1],c={type:"spring",stiffness:210,damping:28,mass:.9};
function u({pattern:e}){let t="currentColor";
switch(e){case"rings":return(0,r.jsx)(r.Fragment,{children:[14,26,38].map(e=>(0,r.jsx)("circle",{cx:50,cy:46,r:e,fill:"none",stroke:t,strokeWidth:1.2},
e))});
case"grid":return(0,r.jsx)(r.Fragment,{children:[20,35,50,65,80].map(e=>(0,r.jsxs)("g",{children:[(0,r.jsx)("line",{x1:e,y1:12,x2:e,y2:80,stroke:t,strokeWidth:1}),(0,r.jsx)("line",{x1:12,y1:e,x2:88,y2:e,stroke:t,strokeWidth:1})]},
e))});
case"lines":return(0,r.jsx)(r.Fragment,{children:[18,30,42,54,66].map((e,a)=>(0,r.jsx)("line",{x1:16,y1:e,x2:56+a%3*14,y2:e,stroke:t,strokeWidth:2,strokeLinecap:"round"},
e))});
case"dots":return(0,r.jsx)(r.Fragment,{children:Array.from({length:16},(e,a)=>(0,r.jsx)("circle",{cx:22+a%4*18,cy:20+18*Math.floor(a/4),r:2.2,fill:t},
a))});
case"wave":return(0,r.jsx)(r.Fragment,{children:[30,46,62].map(e=>(0,r.jsx)("path",{d:`M10 ${e} C 25 ${e-10}, 40 ${e+10}, 55 ${e} S 85 ${e-10}, 90 ${e}`,fill:"none",stroke:t,strokeWidth:1.4},
e))});
case"blocks":return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("rect",{x:16,y:16,width:30,height:30,rx:4,fill:t,opacity:.9}),(0,r.jsx)("rect",{x:54,y:16,width:30,height:14,rx:3,fill:"none",stroke:t,strokeWidth:1.4}),(0,r.jsx)("rect",{x:54,y:38,width:30,height:30,rx:4,fill:"none",stroke:t,strokeWidth:1.4}),(0,r.jsx)("rect",{x:16,y:54,width:30,height:14,rx:3,fill:t,opacity:.35})]});
case"arc":return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("path",{d:"M14 78 A 36 36 0 0 1 86 78",fill:"none",stroke:t,strokeWidth:1.4}),(0,r.jsx)("path",{d:"M28 78 A 22 22 0 0 1 72 78",fill:"none",stroke:t,strokeWidth:1.4}),(0,r.jsx)("circle",{cx:50,cy:78,r:3,fill:t})]})}}function x(){let e=!!(0,l.I)(),[t,a]=(0,n.useState)(!1),[x,h]=(0,n.useState)(3),[p,m]=(0,n.useState)(!1);
(0,n.useEffect)(()=>{if(!t||e||p)return;
let a=window.setInterval(()=>h(e=>(e+1)%o.length),2800);
return()=>window.clearInterval(a)},[t,e,p]);
let b=e=>{let t=e.currentTarget.getBoundingClientRect(),a=(e.clientX-t.left)/t.width;
h(Math.max(0,Math.min(o.length-1,Math.floor(a*o.length))))},
f=o[x];
return(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsx)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:(0,r.jsxs)(s.P.div,{initial:{opacity:0},
whileInView:{opacity:1},
viewport:{once:!0,amount:.3},
onViewportEnter:()=>a(!0),transition:{duration:.8,ease:d},
role:"slider",tabIndex:0,"aria-label":"Browse templates","aria-valuemin":1,"aria-valuemax":o.length,"aria-valuenow":x+1,"aria-valuetext":`${f.title}, ${f.kind}`,onFocus:()=>m(!0),onBlur:()=>m(!1),onPointerDown:b,onKeyDown:e=>{let t="ArrowRight"===e.key?Math.min(o.length-1,x+1):"ArrowLeft"===e.key?Math.max(0,x-1):"Home"===e.key?0:"End"===e.key?o.length-1:null;
null!==t&&(e.preventDefault(),h(t))},
onPointerMove:b,onPointerEnter:()=>m(!0),onPointerLeave:()=>m(!1),className:"absolute inset-0 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-400",children:[(0,r.jsxs)("div",{className:"relative flex-1 [perspective:900px]",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute left-1/2 top-[70%] h-6 w-[38%] -translate-x-1/2 rounded-[100%] bg-neutral-900/10 blur-md dark:bg-black/50"}),o.map((t,a)=>{let n=a-x,l=Math.abs(n),i=Math.sign(n);
return(0,r.jsx)(s.P.div,{initial:!1,animate:{x:`${i*(0===l?0:58+(l-1)*30)}%`,z:0===l?0:-40-30*l,rotateY:e||0===l?0:-38*i,scale:0===l?1:.9,opacity:l>3?0:1,zIndex:10-l},
transition:e?{duration:0}:c,className:"absolute left-1/2 top-1/2 aspect-[3/4] h-[74%] max-h-[260px] [transform-style:preserve-3d]",style:{translate:"-50% -54%"},
children:(0,r.jsxs)("div",{className:`flex h-full w-full flex-col justify-between rounded-xl border p-3 transition-[background-color,border-color,color,box-shadow] duration-300 ${0===n?"shadow-[0_24px_48px_-20px_rgba(0,0,0,0.5)]":"shadow-[0_12px_24px_-16px_rgba(0,0,0,0.35)]"} ${0===n?"border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900":"border-neutral-200 bg-white text-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"}`,children:[(0,r.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 100 90",className:"w-full flex-1 opacity-90",children:(0,r.jsx)(u,{pattern:t.pattern})}),(0,r.jsxs)("div",{className:"leading-tight",children:[(0,r.jsx)("p",{className:"text-[11px] font-semibold",children:t.title}),(0,r.jsx)("p",{className:"text-[9px] opacity-60",children:t.kind})]})]})},
t.title)})]}),(0,r.jsxs)("div",{className:"flex items-center justify-between gap-3 px-5 pb-3 text-[10px] text-neutral-500",children:[(0,r.jsxs)("span",{className:"tabular-nums",children:[String(x+1).padStart(2,"0")," /"," ",String(o.length).padStart(2,"0")]}),(0,r.jsx)("span",{className:"relative h-4 min-w-0 flex-1 overflow-hidden text-center font-medium text-neutral-700 dark:text-neutral-300",children:(0,r.jsx)(i.N,{initial:!1,mode:"popLayout",children:(0,r.jsxs)(s.P.span,{initial:{opacity:0,y:8},
animate:{opacity:1,y:0},
exit:{opacity:0,y:-8},
transition:{duration:.3,ease:d},
className:"absolute inset-x-0 top-0 truncate",children:[f.title," \xb7 ",f.kind]},
f.title)})}),(0,r.jsx)("span",{className:"relative h-1 w-16 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800",children:(0,r.jsx)(s.P.span,{initial:!1,animate:{left:`${x/o.length*100}%`},
transition:{duration:.4,ease:d},
className:"absolute inset-y-0 rounded-full bg-neutral-900 dark:bg-white",style:{width:`${100/o.length}%`}})})]})]})}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Start from something finished"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Templates for every kind of page, each one a complete site you can ship as-is or take apart."})]})]})}},