/**
 * Bento 5
 * Security shield with a scanning beam
 * slug: bento-5
 * category: Bento
 * export: Bento5
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-5.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 8458 (chunk 71484-0586399d39ba85fa.js) ====
8458:(e,t,a)=>{a.r(t),a.d(t,{default:()=>f});
var r=a(95155),n=a(12115),l=a(50969),s=a(75272),i=a(17192),o=a(32923),d=a(39551),c=a(44221),u=a(59859),x=a(49990),h=a(48203);
let p="M120 34 L192 60 V118 C192 162 162 192 120 208 C78 192 48 162 48 118 V60 Z",m=[{label:"AES-256",icon:c.A,className:"left-[4%] top-[14%]",delay:0,depth:18},{label:"SOC 2",icon:u.A,className:"right-[4%] top-[24%]",delay:1.3,depth:26},{label:"SSO",icon:x.A,className:"left-[8%] bottom-[18%]",delay:2.4,depth:22}],b=[.22,1,.36,1];
function f(){let e=!!(0,l.I)(),t=(0,n.useId)(),a=(0,s.d)(0),c=(0,s.d)(0),u=(0,i.z)((0,o.G)(c,[-.5,.5],[10,-10]),{stiffness:160,damping:18}),x=(0,i.z)((0,o.G)(a,[-.5,.5],[-12,12]),{stiffness:160,damping:18});
return(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1px)]"}),(0,r.jsx)(d.P.div,{initial:{opacity:0,y:12*!e},
whileInView:{opacity:1,y:0},
viewport:{once:!0,amount:.3},
transition:{duration:.7,ease:b},
onPointerMove:t=>{if(e)return;
let r=t.currentTarget.getBoundingClientRect();
a.set((t.clientX-r.left)/r.width-.5),c.set((t.clientY-r.top)/r.height-.5)},
onPointerLeave:()=>{a.set(0),c.set(0)},
className:"absolute inset-0 flex items-center justify-center p-4 [perspective:900px]",children:(0,r.jsxs)(d.P.div,{style:{rotateX:u,rotateY:x,width:240,height:240},
className:"relative shrink-0 scale-[0.85] [transform-style:preserve-3d] @sm:scale-100 @2xl:scale-[1.12]",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"absolute inset-[14px] rounded-full border border-dashed border-neutral-300 motion-safe:animate-[spin_60s_linear_infinite] dark:border-neutral-700"}),(0,r.jsx)("div",{"aria-hidden":"true",className:"absolute inset-[34px] rounded-full bg-neutral-900/[0.04] blur-2xl dark:bg-white/[0.06]"}),(0,r.jsxs)("svg",{"aria-hidden":"true",viewBox:"0 0 240 240",className:"absolute inset-0 h-full w-full overflow-visible",children:[(0,r.jsx)("defs",{children:(0,r.jsx)("clipPath",{id:t,children:(0,r.jsx)("path",{d:p})})}),(0,r.jsx)("path",{d:p,strokeWidth:1.25,className:"fill-neutral-100 stroke-neutral-300 dark:fill-neutral-800 dark:stroke-neutral-700"}),(0,r.jsx)("path",{d:"M120 58 L172 77 V118 C172 152 150 176 120 188 C90 176 68 152 68 118 V77 Z",strokeWidth:1,className:"fill-white stroke-neutral-200 dark:fill-neutral-950 dark:stroke-neutral-800"}),!e&&(0,r.jsxs)(d.P.g,{clipPath:`url(#${t})`,children:[(0,r.jsx)(d.P.rect,{x:40,width:160,height:28,initial:{y:20,opacity:0},
animate:{y:[20,200],opacity:[0,.9,.9,0]},
transition:{duration:3.4,repeat:1/0,repeatDelay:1.2,ease:"easeInOut",times:[0,.15,.85,1]},
className:"fill-neutral-900/[0.08] dark:fill-white/[0.1]"}),(0,r.jsx)(d.P.line,{x1:40,x2:200,initial:{y:20,opacity:0},
animate:{y:[20,200],opacity:[0,1,1,0]},
transition:{duration:3.4,repeat:1/0,repeatDelay:1.2,ease:"easeInOut",times:[0,.15,.85,1]},
stroke:"currentColor",strokeWidth:1.25,className:"text-neutral-900 dark:text-white"})]}),(0,r.jsxs)("g",{className:"fill-neutral-900 dark:fill-white",children:[(0,r.jsx)("circle",{cx:120,cy:116,r:13}),(0,r.jsx)("path",{d:"M114 124 h12 l3 22 h-18 z"})]}),(0,r.jsx)("circle",{cx:120,cy:116,r:5,className:"fill-white dark:fill-neutral-950"})]}),m.map(t=>{let a=t.icon;
return(0,r.jsxs)(d.P.span,{animate:e?void 0:{y:[0,-5,0]},
transition:{duration:4.2,repeat:1/0,ease:"easeInOut",delay:t.delay},
style:{translateZ:t.depth},
className:`absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 shadow-sm will-change-transform dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 ${t.className}`,children:[(0,r.jsx)(a,{className:"h-3 w-3 text-neutral-500 dark:text-neutral-400"}),t.label]},
t.label)}),(0,r.jsx)(d.P.span,{initial:{scale:e?1:.6,opacity:+!!e},
whileInView:{scale:1,opacity:1},
viewport:{once:!0},
transition:{duration:.5,delay:.5,ease:b},
style:{translateZ:30},
className:"absolute bottom-[12%] right-[14%] flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-white bg-neutral-900 text-white shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)] dark:border-neutral-900 dark:bg-white dark:text-neutral-900 dark:shadow-none",children:(0,r.jsx)(h.A,{className:"h-3.5 w-3.5",strokeWidth:3})})]})})]}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Secure by default"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Encryption at rest and in transit, SSO on every plan, and audit logs you can actually search."})]})]})}},

// ==== dependency module 75272 (chunk 2743-afe6b0307cb0fd16.js) ====
75272:(e,t,r)=>{r.d(t,{d:()=>c});
var a=r(37377),n=r(12115),l=r(22013),o=r(24694);
function c(e){let t=(0,o.M)(()=>(0,a.OQ)(e)),{isStatic:r}=(0,n.useContext)(l.Q);
if(r){let[,r]=(0,n.useState)(e);
(0,n.useEffect)(()=>t.on("change",r),[])}return t}},

// ==== dependency module 17192 (chunk 2743-afe6b0307cb0fd16.js) ====
17192:(e,t,r)=>{r.d(t,{z:()=>u});
var a=r(74288),n=r(39790),l=r(54656);
function o(e){return"number"==typeof e?e:parseFloat(e)}var c=r(12115),d=r(22013),i=r(75272),s=r(32923);
function u(e,t={}){let{isStatic:r}=(0,c.useContext)(d.Q),h=()=>(0,a.S)(e)?e.get():e;
if(r)return(0,s.G)(h);
let y=(0,i.d)(h());
return(0,c.useInsertionEffect)(()=>(function(e,t,r){let c,d=e.get(),i=null,s=d,u="string"==typeof d?d.replace(/[\d.-]/g,""):void 0,h=()=>{i&&(i.stop(),i=null)};
if(e.attach((t,a)=>{s=t,c=e=>{var t,r;
return a((t=e,(r=u)?t+r:t))},
l.Gt.postRender(()=>{h(),i=new n.s({keyframes:[o(e.get()),o(s)],velocity:e.getVelocity(),type:"spring",restDelta:.001,restSpeed:.01,...r,onUpdate:c}),e.events.animationStart?.notify(),i?.then(()=>{e.events.animationComplete?.notify()})})},
h),(0,a.S)(t)){let r=t.on("change",t=>{var r,a;
return e.set((r=t,(a=u)?r+a:r))}),a=e.on("destroy",r);
return()=>{r(),a()}}return h})(y,e,t),[y,JSON.stringify(t)]),y}},

// ==== dependency module 32923 (chunk 2743-afe6b0307cb0fd16.js) ====
32923:(e,t,r)=>{r.d(t,{G:()=>c});
var a=r(83548),n=r(24694),l=r(5500),o=r(37377);
function c(e,t,r,n){if("function"==typeof e){let t;
return o.bt.current=[],e(),t=(0,l.j)(o.bt.current,e),o.bt.current=void 0,t}let c="function"==typeof t?t:function(...e){let t=!Array.isArray(e[0]),r=t?0:-1,n=e[0+r],l=e[1+r],o=e[2+r],c=e[3+r],d=(0,a.G)(l,o,c);
return t?d(n):d}(t,r,n);
return Array.isArray(e)?d(e,c):d([e],([e])=>c(e))}function d(e,t){let r=(0,n.M)(()=>[]);
return(0,l.j)(e,()=>{r.length=0;
let a=e.length;
for(let t=0;
t<a;
t++)r[t]=e[t].get();
return t(r)})}},

// ==== dependency module 5500 (chunk 2743-afe6b0307cb0fd16.js) ====
5500:(e,t,r)=>{r.d(t,{j:()=>o});
var a=r(54656),n=r(50855),l=r(75272);
function o(e,t){let r=(0,l.d)(t()),o=()=>r.set(t());
return o(),(0,n.E)(()=>{let t=()=>a.Gt.preRender(o,!1,!0),r=e.map(e=>e.on("change",t));
return()=>{r.forEach(e=>e()),(0,a.WG)(o)}}),r}},

// ==== dependency module 44221 (chunk 24095.15629c3fe46469ab.js) ====
44221:(e,t,a)=>{a.d(t,{A:()=>r});
let r=(0,a(1604).A)("key-round",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]])},

// ==== dependency module 59859 (chunk 56408-e9fae7e3e88db5e0.js) ====
59859:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("fingerprint",[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4",key:"1nerag"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88",key:"o46ks0"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02",key:"ptglia"}],["path",{d:"M2 12a10 10 0 0 1 18-6",key:"ydlgp0"}],["path",{d:"M2 16h.01",key:"1gqxmh"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6",key:"drycrb"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2",key:"1tidbn"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2",key:"13wd9y"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2",key:"1fr1j5"}]])},

// ==== dependency module 49990 (chunk 2743-afe6b0307cb0fd16.js) ====
49990:(e,t,r)=>{r.d(t,{A:()=>a});
let a=(0,r(1604).A)("lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]])},

// ==== dependency module 48203 (chunk 11358-ca574f13609a2c20.js) ====
48203:(e,t,n)=>{n.d(t,{A:()=>r});
let r=(0,n(1604).A)("check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]])},