/**
 * Bento 18
 * Uptime gauge with a settling needle
 * slug: bento-18
 * category: Bento
 * export: Bento18
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-18.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 81182 (chunk 71484-0586399d39ba85fa.js) ====
81182:(e,t,a)=>{a.r(t),a.d(t,{default:()=>g});
var r=a(95155),n=a(12115),l=a(50969),s=a(75272),i=a(17192),o=a(32923),d=a(39551),c=a(4049),u=a(34504),x=a(32851);
let h=[{label:"Uptime",value:99.98,unit:"%",needle:.96},{label:"Healthy",value:98,unit:"",needle:.92},{label:"Error rate",value:.04,unit:"%",needle:.06}],p=[{label:"All systems go",icon:c.A,className:"-left-8 top-[10%]",delay:0},{label:"p99 41ms",icon:u.A,className:"-right-6 top-[28%]",delay:1.4}],m=[.22,1,.36,1],b=(e,t)=>{let a=e*Math.PI/180;
return{x:Math.round((120+Math.cos(a)*t)*100)/100,y:Math.round((120+Math.sin(a)*t)*100)/100}},
f=(e,t,a)=>{let r=b(e,a),n=b(t,a),l=+(t-e>180);
return`M${r.x} ${r.y} A${a} ${a} 0 ${l} 1 ${n.x} ${n.y}`};
function g(){let e=!!(0,l.I)(),t=(0,n.useId)(),[a,c]=(0,n.useState)(0);
(0,n.useEffect)(()=>{if(e)return;
let t=window.setInterval(()=>c(e=>e+1),3600);
return()=>window.clearInterval(t)},[e]);
let u=(0,s.d)(0),g=(0,s.d)(0),w=(0,i.z)((0,o.G)(g,[-.5,.5],[10,-10]),{stiffness:160,damping:18}),k=(0,i.z)((0,o.G)(u,[-.5,.5],[-12,12]),{stiffness:160,damping:18}),v=h[a%h.length],y=-210+240*v.needle,j=84*Math.PI*240/180,N=(0,s.d)(y),_=(0,i.z)(N,{stiffness:60,damping:12});
(0,n.useEffect)(()=>{N.set(y)},[N,y]);
let P=e=>e*Math.PI/180,S=(0,o.G)(e?N:_,e=>Math.round((120+62*Math.cos(P(e)))*100)/100),$=(0,o.G)(e?N:_,e=>Math.round((120+62*Math.sin(P(e)))*100)/100);
return(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1px)]"}),(0,r.jsx)(d.P.div,{initial:{opacity:0,y:12*!e},
whileInView:{opacity:1,y:0},
viewport:{once:!0,amount:.3},
transition:{duration:.7,ease:m},
onPointerMove:t=>{if(e)return;
let a=t.currentTarget.getBoundingClientRect();
u.set((t.clientX-a.left)/a.width-.5),g.set((t.clientY-a.top)/a.height-.5)},
onPointerLeave:()=>{u.set(0),g.set(0)},
className:"absolute inset-0 flex items-center justify-center p-4 [perspective:900px]",children:(0,r.jsxs)(d.P.div,{style:{rotateX:w,rotateY:k,width:240,height:240},
className:"relative shrink-0 scale-[0.85] [transform-style:preserve-3d] @sm:scale-100 @2xl:scale-[1.12]",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"absolute inset-[8px] rounded-full border border-dashed border-neutral-300 motion-safe:animate-[spin_60s_linear_infinite] dark:border-neutral-700"}),(0,r.jsx)("div",{"aria-hidden":"true",className:"absolute inset-[34px] rounded-full bg-neutral-900/[0.04] blur-2xl dark:bg-white/[0.06]"}),(0,r.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 240 240",className:"absolute inset-0 h-full w-full overflow-visible",children:[(0,r.jsx)("defs",{children:(0,r.jsxs)("radialGradient",{id:t,className:"text-neutral-900 dark:text-white",gradientUnits:"userSpaceOnUse",cx:120,cy:120,r:62,children:[(0,r.jsx)("stop",{offset:"0.18",stopColor:"currentColor",stopOpacity:0}),(0,r.jsx)("stop",{offset:"0.6",stopColor:"currentColor"})]})}),(0,r.jsx)("circle",{cx:120,cy:120,r:102,className:"fill-white stroke-neutral-200 dark:fill-neutral-950 dark:stroke-neutral-800",strokeWidth:1.25}),Array.from({length:25},(e,t)=>{let a=-210+10*t,n=t%6==0,l=b(a,84-(n?14:9)),s=b(a,80);
return(0,r.jsx)("line",{x1:l.x,y1:l.y,x2:s.x,y2:s.y,stroke:"currentColor",strokeWidth:n?1.5:1,className:n?"text-neutral-400 dark:text-neutral-500":"text-neutral-200 dark:text-neutral-800"},
t)}),(0,r.jsx)("path",{d:f(-210,30,84),fill:"none",stroke:"currentColor",strokeWidth:6,strokeLinecap:"round",className:"text-neutral-100 dark:text-neutral-800"}),(0,r.jsx)(d.P.path,{d:f(-210,30,84),fill:"none",stroke:"currentColor",strokeWidth:6,strokeLinecap:"round",strokeDasharray:j,initial:!1,animate:{strokeDashoffset:j*(1-v.needle)},
transition:e?{duration:0}:{type:"spring",stiffness:60,damping:14},
className:"text-neutral-900 dark:text-white"}),(0,r.jsx)(d.P.line,{x1:120,y1:120,x2:S,y2:$,stroke:`url(#${t})`,strokeWidth:2.5,strokeLinecap:"round",className:"text-neutral-900 dark:text-white"})]}),(0,r.jsxs)("div",{className:"pointer-events-none absolute inset-x-0 bottom-[16%] flex flex-col items-center",children:[(0,r.jsxs)(d.P.span,{initial:{opacity:0,y:6},
animate:{opacity:1,y:0},
transition:{duration:.35,ease:m},
className:"text-[26px] font-semibold tabular-nums tracking-tight text-neutral-900 dark:text-white",children:[v.value,v.unit]},
v.label),(0,r.jsx)("span",{className:"mt-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500",children:v.label})]}),p.map(t=>{let a=t.icon;
return(0,r.jsxs)(d.P.span,{animate:e?void 0:{y:[0,-5,0]},
transition:{duration:4.2,repeat:1/0,ease:"easeInOut",delay:t.delay},
style:{translateZ:22},
className:`absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 shadow-sm will-change-transform dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 ${t.className}`,children:[(0,r.jsx)(a,{className:"h-3 w-3 text-neutral-500 dark:text-neutral-400"}),t.label]},
t.label)}),(0,r.jsx)(d.P.span,{initial:{scale:e?1:.6,opacity:+!!e},
whileInView:{scale:1,opacity:1},
viewport:{once:!0},
transition:{duration:.5,delay:.5,ease:m},
style:{translateZ:30},
className:"absolute right-[10%] top-[10%] flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-white bg-neutral-900 text-white shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)] dark:border-neutral-900 dark:bg-white dark:text-neutral-900 dark:shadow-none",children:(0,r.jsx)(x.A,{className:"h-3.5 w-3.5",strokeWidth:2.5})})]})})]}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Always on"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Health checks every second from a dozen regions, with a status page that updates before your customers notice."})]})]})}},

// ==== dependency module 4049 (chunk 2660.aa393fc4c3345980.js) ====
4049:(e,t,r)=>{r.d(t,{A:()=>a});
let a=(0,r(1604).A)("shield-check",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]])},

// ==== dependency module 34504 (chunk 52445.5f63316494bce3ef.js) ====
34504:(e,a,t)=>{t.d(a,{A:()=>r});
let r=(0,t(1604).A)("activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]])},

// ==== dependency module 32851 (chunk 56408-e9fae7e3e88db5e0.js) ====
32851:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("heart-pulse",[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}],["path",{d:"M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27",key:"auskq0"}]])},