/**
 * Bento 14
 * Live focus timer with a pause button
 * slug: bento-14
 * category: Bento
 * export: Bento14
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-14.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 14826 (chunk 71484-0586399d39ba85fa.js) ====
14826:(e,t,a)=>{a.r(t),a.d(t,{default:()=>f});
var r=a(95155),n=a(12115),l=a(50969),s=a(75272),i=a(17192),o=a(32923),d=a(39551),c=a(5883),u=a(61113),x=a(56285),h=a(96559);
let p=[{label:"Product planning",minutes:25},{label:"Design review",minutes:25},{label:"Documentation",minutes:15}],m=[{label:"Deep work",icon:c.A,className:"-left-6 top-[12%]",delay:0},{label:"Break in 9m",icon:u.A,className:"-right-8 top-[26%]",delay:1.3}],b=[.22,1,.36,1];
function f(){let e=(0,n.useRef)(null),[t,a]=(0,n.useState)(!1),[c,f]=(0,n.useState)(!1);
(0,n.useEffect)(()=>{let t=e.current;
if(!t)return;
let r=new ResizeObserver(([e])=>{a(e.contentRect.height>=440&&e.contentRect.width>=430),f(e.contentRect.height>=440&&e.contentRect.width>=820)});
return r.observe(t),()=>r.disconnect()},[]);
let g=!!(0,l.I)(),[w,k]=(0,n.useState)(!0),[v,y]=(0,n.useState)(556),[j,N]=(0,n.useState)(!1);
(0,n.useEffect)(()=>{if(!w||g)return;
let e=window.setInterval(()=>y(e=>e<=1?1500:e-1),1e3);
return()=>window.clearInterval(e)},[w,g]);
let _=(0,s.d)(0),P=(0,s.d)(0),S=(0,i.z)((0,o.G)(P,[-.5,.5],[10,-10]),{stiffness:160,damping:18}),$=(0,i.z)((0,o.G)(_,[-.5,.5],[-12,12]),{stiffness:160,damping:18}),A=String(Math.floor(v/60)).padStart(2,"0"),I=String(v%60).padStart(2,"0"),M=1-v/1500,C=2*Math.PI*82;
return(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{ref:e,className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1px)]"}),(0,r.jsx)(d.P.div,{initial:{opacity:0,y:12*!g},
whileInView:{opacity:1,y:0},
viewport:{once:!0,amount:.3},
transition:{duration:.7,ease:b},
onPointerMove:e=>{if(g||j)return;
let t=e.currentTarget.getBoundingClientRect();
_.set((e.clientX-t.left)/t.width-.5),P.set((e.clientY-t.top)/t.height-.5)},
onPointerLeave:()=>{_.set(0),P.set(0)},
className:"absolute inset-0 flex items-center justify-center p-4 [perspective:900px]",children:(0,r.jsxs)(d.P.div,{style:{rotateX:S,rotateY:$,width:t?312:240,height:t?312:240},
className:"relative max-w-full shrink-0 scale-[0.85] [transform-style:preserve-3d] @sm:scale-100 @2xl:scale-[1.12]",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"absolute inset-[6px] rounded-full border border-dashed border-neutral-300 motion-safe:animate-[spin_60s_linear_infinite] dark:border-neutral-700"}),(0,r.jsx)("div",{"aria-hidden":"true",className:"absolute inset-[34px] rounded-full bg-neutral-900/[0.04] blur-2xl dark:bg-white/[0.06]"}),(0,r.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 240 240",className:"absolute inset-0 h-full w-full overflow-visible",children:[(0,r.jsx)("circle",{cx:120,cy:120,r:94,className:"fill-white stroke-neutral-200 dark:fill-neutral-950 dark:stroke-neutral-800",strokeWidth:1.25}),Array.from({length:60},(e,t)=>{let a=t/60*Math.PI*2-Math.PI/2,n=t%5==0,l=82-(n?10:6),s=Math.round((120+Math.cos(a)*l)*100)/100,i=Math.round((120+Math.sin(a)*l)*100)/100,o=Math.round((120+80*Math.cos(a))*100)/100,d=Math.round((120+80*Math.sin(a))*100)/100;
return(0,r.jsx)("line",{x1:s,y1:i,x2:o,y2:d,stroke:"currentColor",strokeWidth:n?1.5:1,className:n?"text-neutral-400 dark:text-neutral-500":"text-neutral-200 dark:text-neutral-800"},
t)}),(0,r.jsx)("circle",{cx:120,cy:120,r:82,fill:"none",stroke:"currentColor",strokeWidth:4,className:"text-neutral-100 dark:text-neutral-800"}),(0,r.jsx)(d.P.circle,{cx:120,cy:120,r:82,fill:"none",stroke:"currentColor",strokeWidth:4,strokeLinecap:"round",strokeDasharray:C,initial:!1,animate:{strokeDashoffset:C*(1-M)},
transition:{duration:.9,ease:"linear"},
transform:"rotate(-90 120 120)",className:"text-neutral-900 dark:text-white"})]}),(0,r.jsxs)("div",{className:"absolute inset-0 flex flex-col items-center justify-center",children:[(0,r.jsxs)("span",{className:"text-[28px] font-semibold leading-none tabular-nums tracking-tight text-neutral-900 dark:text-white",children:[A,":",I]}),(0,r.jsx)("span",{className:"mt-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500",children:w?"focusing":"paused"}),(0,r.jsx)("button",{type:"button",onClick:()=>k(e=>!e),...{onPointerEnter:()=>N(!0),onPointerLeave:()=>N(!1)},
"aria-label":w?"Pause timer":"Start timer","aria-pressed":w,className:"mt-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-neutral-900 text-white shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)] transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:bg-white dark:text-neutral-900 dark:shadow-none",children:w?(0,r.jsx)(x.A,{className:"h-3.5 w-3.5",strokeWidth:2.5}):(0,r.jsx)(h.A,{className:"ml-0.5 h-3.5 w-3.5",strokeWidth:2.5})})]}),m.map(e=>{let t=e.icon;
return(0,r.jsxs)(d.P.span,{animate:g?void 0:{y:[0,-5,0]},
transition:{duration:4.2,repeat:1/0,ease:"easeInOut",delay:e.delay},
style:{translateZ:22},
className:`absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 shadow-sm will-change-transform dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 ${e.className}`,children:[(0,r.jsx)(t,{className:"h-3 w-3 text-neutral-500 dark:text-neutral-400"}),e.icon===u.A?w?`Break in ${Math.ceil(v/60)}m`:"Session paused":e.label]},
e.label)})]})}),c&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("div",{className:"pointer-events-none absolute left-6 top-1/2 w-[156px] -translate-y-1/2 rounded-xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-950",children:[(0,r.jsx)("p",{className:"text-[11px] font-medium text-neutral-700 dark:text-neutral-300",children:"Focus, today"}),(0,r.jsxs)("p",{className:"mt-2 text-2xl font-semibold tabular-nums tracking-tight text-neutral-900 dark:text-white",children:[p.reduce((e,t)=>e+t.minutes,0)+Math.floor((1500-v)/60),(0,r.jsx)("span",{className:"ml-1 text-xs font-medium text-neutral-500",children:"min"})]}),(0,r.jsxs)("div",{className:"mt-4 flex h-14 items-end gap-2",children:[p.map(e=>(0,r.jsx)("div",{className:"flex-1 rounded-t-md bg-neutral-200 dark:bg-neutral-700",style:{height:`${e.minutes/25*100}%`}},
e.label)),(0,r.jsx)("div",{className:"flex-1 rounded-t-md bg-neutral-300 dark:bg-neutral-600",style:{height:`${100*M}%`}})]}),(0,r.jsxs)("p",{className:"mt-2 text-[11px] text-neutral-500",children:[p.length," sessions completed"]})]}),(0,r.jsxs)("div",{className:"pointer-events-none absolute right-6 top-1/2 w-[156px] -translate-y-1/2 rounded-xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-950",children:[(0,r.jsx)("p",{className:"text-[11px] font-medium text-neutral-700 dark:text-neutral-300",children:"Earlier sessions"}),(0,r.jsx)("div",{className:"mt-3 space-y-4",children:p.map(e=>(0,r.jsxs)("div",{children:[(0,r.jsx)("p",{className:"text-[11px] font-medium text-neutral-700 dark:text-neutral-300",children:e.label}),(0,r.jsxs)("p",{className:"mt-1 text-[11px] tabular-nums text-neutral-500",children:[e.minutes," min \xb7 Completed"]})]},
e.label))})]})]})]}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Time, accounted for"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Focus sessions, breaks and billable hours tracked automatically, so the timesheet writes itself."})]})]})}},

// ==== dependency module 5883 (chunk 56408-e9fae7e3e88db5e0.js) ====
5883:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("focus",[["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}]])},

// ==== dependency module 61113 (chunk 56408-e9fae7e3e88db5e0.js) ====
61113:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("coffee",[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]])},

// ==== dependency module 56285 (chunk 56408-e9fae7e3e88db5e0.js) ====
56285:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("pause",[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]])},

// ==== dependency module 96559 (chunk 2743-afe6b0307cb0fd16.js) ====
96559:(e,t,r)=>{r.d(t,{A:()=>a});
let a=(0,r(1604).A)("play",[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]])},