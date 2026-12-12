/**
 * Bento 25
 * File drop that converts into chips
 * slug: bento-25
 * category: Bento
 * export: Bento25
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-25.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 51938 (chunk 71484-0586399d39ba85fa.js) ====
51938:(e,t,a)=>{a.r(t),a.d(t,{default:()=>b});
var r=a(95155),n=a(12115),l=a(50969),s=a(39551),i=a(47962),o=a(36633),d=a(544),c=a(97050),u=a(48203),x=a(78692);
let h=[{name:"Q3-report.pdf",icon:o.A,from:"PDF",to:["Markdown","Summary","12 tables"]},{name:"payroll.xlsx",icon:d.A,from:"XLSX",to:["JSON","Schema","Validated"]},{name:"hero-shot.png",icon:c.A,from:"PNG",to:["WebP","Alt text","3 sizes"]}],p=[.22,1,.36,1],m=2*Math.PI*26;
function b(){let e=!!(0,l.I)(),[t,a]=(0,n.useState)(!1),[o,d]=(0,n.useState)(0),[c,b]=(0,n.useState)(e?"done":"drop"),[f,g]=(0,n.useState)(0),[w,k]=(0,n.useState)(!1),v=h[o%h.length];
(0,n.useEffect)(()=>{if(!t||e)return;
let a=!1,r=[],n=(e,t)=>r.push(window.setTimeout(()=>!a&&t(),e));
n(700,()=>b("process"));
for(let e=1;
e<=10;
e++)n(700+130*e,()=>g(e/10));
return n(2200,()=>b("done")),n(4600,()=>{b("drop"),g(0),d(e=>e+1)}),()=>{a=!0,r.forEach(e=>window.clearTimeout(e))}},[t,e,o]);
let y=v.icon,j=e?"done":c;
return(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1px)]"}),(0,r.jsx)(s.P.div,{initial:{opacity:0,y:12*!e},
whileInView:{opacity:1,y:0},
viewport:{once:!0,amount:.3},
onViewportEnter:()=>a(!0),transition:{duration:.6,ease:p},
className:"absolute inset-0 flex items-center justify-center px-6 py-5",children:(0,r.jsxs)("div",{className:"relative w-full max-w-[240px] @2xl:max-w-[320px]",children:[(0,r.jsx)("div",{className:"pointer-events-none absolute -left-8 top-1/2 z-10 flex h-[140px] w-16 -translate-y-1/2 items-center justify-center @sm:-left-16 @2xl:-left-[88px]",children:(0,r.jsx)(i.N,{mode:"wait",children:"drop"===j&&(0,r.jsxs)(s.P.div,{initial:{opacity:0,y:-30,rotate:-6},
animate:{opacity:1,y:0,rotate:-3},
exit:{opacity:0,x:60,scale:.7},
transition:{duration:.5,ease:p},
className:"flex h-[88px] w-16 flex-col justify-between rounded-lg border border-neutral-200 bg-white p-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.14)] dark:border-neutral-800 dark:bg-neutral-950 dark:shadow-none",children:[(0,r.jsx)(y,{className:"h-5 w-5 text-neutral-700 dark:text-neutral-300"}),(0,r.jsxs)("div",{className:"space-y-1",children:[(0,r.jsx)("div",{className:"h-1 w-full rounded-full bg-neutral-200 dark:bg-neutral-800"}),(0,r.jsx)("div",{className:"h-1 w-3/4 rounded-full bg-neutral-200 dark:bg-neutral-800"})]}),(0,r.jsx)("span",{className:"truncate text-[9px] font-medium text-neutral-500",children:v.name})]},
v.name)})}),(0,r.jsxs)(s.P.button,{type:"button","aria-label":"Convert another sample file",onClick:()=>{b("drop"),g(0),d(e=>e+1)},
onMouseEnter:()=>k(!0),onMouseLeave:()=>k(!1),animate:{scale:w&&!e?1.03:1},
transition:{duration:.25},
className:`relative flex h-[140px] w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-neutral-900 ${"drop"===j&&!w?"border-neutral-300 bg-white dark:border-neutral-700 dark:bg-neutral-950":"border-neutral-900 bg-neutral-50 dark:border-white dark:bg-neutral-900"}`,children:[(0,r.jsxs)("div",{className:"relative flex h-16 w-16 items-center justify-center",children:[(0,r.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 64 64",className:"absolute inset-0 h-full w-full -rotate-90",children:[(0,r.jsx)("circle",{cx:32,cy:32,r:26,fill:"none",stroke:"currentColor",strokeWidth:3,className:"text-neutral-200 dark:text-neutral-800"}),(0,r.jsx)(s.P.circle,{cx:32,cy:32,r:26,fill:"none",stroke:"currentColor",strokeWidth:3,strokeLinecap:"round",strokeDasharray:m,initial:!1,animate:{strokeDashoffset:m*(1-("done"===j?1:f))},
transition:{duration:.2},
className:"text-neutral-900 dark:text-white"})]}),(0,r.jsx)(i.N,{mode:"wait",initial:!1,children:"done"===j?(0,r.jsx)(s.P.span,{initial:{scale:.5,opacity:0},
animate:{scale:1,opacity:1},
exit:{scale:.5,opacity:0},
transition:{duration:.3,ease:p},
className:"flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900",children:(0,r.jsx)(u.A,{className:"h-4 w-4",strokeWidth:2.5})},
"done"):(0,r.jsx)(s.P.span,{initial:{scale:.5,opacity:0},
animate:{scale:1,opacity:1},
exit:{scale:.5,opacity:0},
transition:{duration:.3,ease:p},
className:"text-neutral-500 dark:text-neutral-400",children:(0,r.jsx)(x.A,{className:"h-5 w-5"})},
"up")})]}),(0,r.jsx)("span",{className:"mt-2 text-[10px] font-medium tabular-nums text-neutral-500",children:w?"Try another file":"drop"===j?"Drop files here":"process"===j?`Converting \xb7 ${Math.round(100*f)}%`:`${v.from} processed`}),(0,r.jsx)("div",{className:"absolute -bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5",children:(0,r.jsx)(i.N,{children:"done"===j&&v.to.map((e,t)=>(0,r.jsx)(s.P.span,{initial:{opacity:0,y:8,scale:.9},
animate:{opacity:1,y:0,scale:1},
exit:{opacity:0,y:4},
transition:{duration:.35,delay:.08*t,ease:p},
className:"whitespace-nowrap rounded-full border border-neutral-200 bg-white px-2 py-0.5 text-[10px] font-medium text-neutral-700 shadow-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300",children:e},
e))})})]})]})})]}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Drop it, we handle it"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"PDFs, spreadsheets and images become clean, structured data the moment they land, in whatever format you need next."})]})]})}},

// ==== dependency module 544 (chunk 56408-e9fae7e3e88db5e0.js) ====
{544:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("file-spreadsheet",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M8 13h2",key:"yr2amv"}],["path",{d:"M14 13h2",key:"un5t4a"}],["path",{d:"M8 17h2",key:"2yhykz"}],["path",{d:"M14 17h2",key:"10kma7"}]])},

// ==== dependency module 97050 (chunk 56408-e9fae7e3e88db5e0.js) ====
97050:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]])},

// ==== dependency module 78692 (chunk 56408-e9fae7e3e88db5e0.js) ====
78692:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("upload",[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]])},