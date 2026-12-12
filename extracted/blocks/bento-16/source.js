/**
 * Bento 16
 * Layer stack that spreads on hover
 * slug: bento-16
 * category: Bento
 * export: Bento16
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-16.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 1748 (chunk 71484-0586399d39ba85fa.js) ====
1748:(e,t,a)=>{a.r(t),a.d(t,{default:()=>b});
var r=a(95155),n=a(12115),l=a(50969),s=a(75272),i=a(17192),o=a(32923),d=a(39551),c=a(25452),u=a(99754),x=a(11620),h=a(16499);
let p=[{label:"Data",icon:c.A,meta:"Postgres \xb7 3 replicas"},{label:"API",icon:u.A,meta:"Edge \xb7 18 routes"},{label:"Interface",icon:x.A,meta:"React \xb7 live preview"}],m=[.22,1,.36,1];
function b(){let e=!!(0,l.I)(),[t,a]=(0,n.useState)(!1),[c,u]=(0,n.useState)(null),[x,b]=(0,n.useState)(!1),f=(0,s.d)(0),g=(0,s.d)(0),w=(0,i.z)((0,o.G)(g,[-.5,.5],[8,-8]),{stiffness:160,damping:18}),k=(0,i.z)((0,o.G)(f,[-.5,.5],[-10,10]),{stiffness:160,damping:18}),v=t?48:26,y=154;
return(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1px)]"}),(0,r.jsx)(d.P.div,{initial:{opacity:0,y:12*!e},
whileInView:{opacity:1,y:0},
viewport:{once:!0,amount:.3},
transition:{duration:.7,ease:m},
onPointerMove:t=>{if(e||x)return;
let a=t.currentTarget.getBoundingClientRect();
f.set((t.clientX-a.left)/a.width-.5),g.set((t.clientY-a.top)/a.height-.5)},
onPointerEnter:()=>a(!0),onPointerLeave:()=>{b(!1),f.set(0),g.set(0),a(!1),u(null)},
className:"absolute inset-0 flex items-center justify-center p-4 [perspective:900px]",children:(0,r.jsxs)(d.P.div,{style:{rotateX:w,rotateY:k,width:240,height:240},
className:"relative shrink-0 scale-[0.85] [transform-style:preserve-3d] @sm:scale-100 @2xl:scale-[1.12]",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"absolute inset-[14px] rounded-full border border-dashed border-neutral-300 motion-safe:animate-[spin_60s_linear_infinite] dark:border-neutral-700"}),(0,r.jsx)("div",{"aria-hidden":"true",className:"absolute inset-[34px] rounded-full bg-neutral-900/[0.04] blur-2xl dark:bg-white/[0.06]"}),(0,r.jsx)("svg",{"aria-hidden":"true",viewBox:"0 0 240 240",className:"absolute inset-0 h-full w-full overflow-visible",children:p.map((e,t)=>{let a=y-t*v,n=(c??p.length-1)===t;
return(0,r.jsxs)(d.P.g,{initial:!1,animate:{y:a-y},
transition:{duration:.55,ease:m},
onMouseEnter:()=>u(t),onPointerEnter:()=>b(!0),onPointerLeave:()=>b(!1),children:[(0,r.jsx)("path",{d:`M${56} ${y} L120 ${y+32} V${y+32+10} L${56} ${y+10} Z`,className:n?"fill-neutral-700 dark:fill-neutral-300":"fill-neutral-300 dark:fill-neutral-700"}),(0,r.jsx)("path",{d:`M120 ${y+32} L${184} ${y} V${y+10} L120 ${y+32+10} Z`,className:n?"fill-neutral-800 dark:fill-neutral-200":"fill-neutral-200 dark:fill-neutral-800"}),(0,r.jsx)("path",{d:`M120 ${y-32} L${184} ${y} L120 ${y+32} L${56} ${y} Z`,strokeWidth:1,className:`transition-colors duration-300 ${n?"fill-neutral-900 stroke-neutral-900 dark:fill-white dark:stroke-white":"fill-white stroke-neutral-300 dark:fill-neutral-950 dark:stroke-neutral-700"}`}),[-1,0,1].map(e=>(0,r.jsx)("line",{x1:56+32*(e+1),y1:y-16*(e+1),x2:120+32*(e+1),y2:y+32-16*(e+1),stroke:"currentColor",strokeWidth:.75,className:n?"text-white/20 dark:text-neutral-900/20":"text-neutral-200 dark:text-neutral-800"},
e)),(0,r.jsx)(e.icon,{x:113,y:y-7,width:14,height:14,strokeWidth:2,className:n?"text-white dark:text-neutral-900":"text-neutral-500 dark:text-neutral-400"})]},
e.label)})}),p.map((e,a)=>{let n=c===a;
return(0,r.jsx)(d.P.span,{initial:!1,animate:{top:y-a*v-10,opacity:t||n?1:.55},
transition:{duration:.55,ease:m},
style:{translateZ:22},
className:`pointer-events-none absolute -right-8 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium shadow-sm transition-colors duration-200 ${n?"border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900":"border-neutral-200 bg-white text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"}`,children:e.label},
e.label)}),(0,r.jsx)(d.P.span,{initial:!1,animate:{opacity:+(null!==c),y:4*(null===c)},
transition:{duration:.2},
style:{translateZ:30},
className:"pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-neutral-900 px-2.5 py-1 text-[10px] font-medium text-white shadow-sm dark:bg-white dark:text-neutral-900",children:null===c?"":p[c].meta}),(0,r.jsxs)(d.P.span,{animate:e?void 0:{y:[0,-5,0]},
transition:{duration:4.2,repeat:1/0,ease:"easeInOut"},
style:{translateZ:22},
className:"absolute left-[2%] top-[10%] inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 shadow-sm will-change-transform dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300",children:[(0,r.jsx)(h.A,{className:"h-3 w-3 text-neutral-500 dark:text-neutral-400"}),"One deploy"]})]})}),(0,r.jsxs)("div",{className:"absolute left-6 top-1/2 hidden w-[148px] -translate-y-1/2 @2xl:block",children:[(0,r.jsx)("p",{className:"text-[11px] font-medium text-neutral-500",children:"One connected stack"}),(0,r.jsx)("p",{className:"mt-2 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300",children:"From the database to the interface, every layer shares one release."}),(0,r.jsxs)("span",{className:"mt-4 inline-flex items-center gap-1.5 text-[11px] text-neutral-500",children:[(0,r.jsx)("span",{className:"h-1.5 w-1.5 rounded-full bg-emerald-500"}),"All layers in sync"]})]}),(0,r.jsx)("div",{className:"absolute right-6 top-1/2 hidden w-[148px] -translate-y-1/2 @2xl:block",children:p.map((e,t)=>(0,r.jsxs)("button",{type:"button",onPointerEnter:()=>{u(t),a(!0)},
onPointerLeave:()=>{u(null),a(!1)},
onFocus:()=>{u(t),a(!0)},
onBlur:()=>{u(null),a(!1)},
onClick:()=>{u(t),a(!0)},
className:"flex w-full cursor-pointer items-start gap-2 rounded-md p-2 text-left transition-colors hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:hover:bg-neutral-800",children:[(0,r.jsx)(e.icon,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-neutral-500"}),(0,r.jsxs)("span",{children:[(0,r.jsx)("span",{className:"block text-[11px] font-medium text-neutral-700 dark:text-neutral-300",children:e.label}),(0,r.jsx)("span",{className:"mt-0.5 block text-[10px] text-neutral-500",children:e.meta})]})]},
e.label))})]}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Every layer, one platform"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Interface, API and data ship together from a single repo, with the same preview link for all three."})]})]})}},

// ==== dependency module 25452 (chunk 50684.80979f6b6004b3e8.js) ====
25452:(e,t,a)=>{a.d(t,{A:()=>i});
let i=(0,a(1604).A)("database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]])},

// ==== dependency module 99754 (chunk 52432.8e538aae3b6d3352.js) ====
99754:(e,t,a)=>{a.d(t,{A:()=>r});
let r=(0,a(1604).A)("server",[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]])}}]);


// ==== dependency module 11620 (chunk 33219-5afd9b97a1703d2d.js) ====
11620:(e,t,r)=>{r.d(t,{A:()=>n});
let n=(0,r(1604).A)("layout-template",[["rect",{width:"18",height:"7",x:"3",y:"3",rx:"1",key:"f1a2em"}],["rect",{width:"9",height:"7",x:"3",y:"14",rx:"1",key:"jqznyg"}],["rect",{width:"5",height:"7",x:"16",y:"14",rx:"1",key:"q5h2i8"}]])},

// ==== dependency module 16499 (chunk 23639.20729918deb31f7b.js) ====
16499:(e,t,a)=>{a.d(t,{A:()=>r});
let r=(0,a(1604).A)("layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]])},