/**
 * Bento 42
 * Before and after slider, wireframe to UI
 * slug: bento-42
 * category: Bento
 * export: Bento42
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-42.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 62287 (chunk 71484-0586399d39ba85fa.js) ====
62287:(e,t,a)=>{a.r(t),a.d(t,{default:()=>b});
var r=a(95155),n=a(12115),l=a(50969),s=a(75272),i=a(17192),o=a(32923),d=a(97835),c=a(87974),u=a(39551),x=a(4154),h=a(6186);
function p({finished:e}){return(0,r.jsxs)("div",{className:`absolute inset-0 flex flex-col gap-3 px-4 pb-8 pt-10 ${e?"bg-white dark:bg-neutral-950":"bg-neutral-50 dark:bg-neutral-900"}`,children:[(0,r.jsxs)("div",{className:"hidden items-center justify-between border-b border-neutral-200 pb-3 [@container(min-height:420px)]:flex text-[10px] dark:border-neutral-800",children:[(0,r.jsx)("span",{className:`font-semibold tracking-wide ${e?"text-neutral-900 dark:text-white":"text-neutral-400"}`,children:"NORTHSTAR"}),(0,r.jsx)("span",{className:"text-neutral-400",children:"Overview \xb7 2026"})]}),(0,r.jsxs)("div",{className:"flex items-end justify-between gap-3",children:[(0,r.jsxs)("div",{children:[(0,r.jsx)("p",{className:"text-[10px] text-neutral-500",children:"Monthly revenue"}),(0,r.jsx)("p",{className:`mt-1 text-3xl font-semibold tabular-nums tracking-tight @sm:text-4xl ${e?"text-neutral-900 dark:text-white":"text-neutral-300 dark:text-neutral-700"}`,children:e?"$48,290":"$00,000"})]}),(0,r.jsx)("span",{className:`mb-1 rounded-full px-2 py-1 text-[10px] ${e?"bg-neutral-900 text-white dark:bg-white dark:text-neutral-900":"border border-dashed border-neutral-300 text-neutral-400 dark:border-neutral-700"}`,children:e?"+24.8%":"+00.0%"})]}),(0,r.jsxs)("div",{className:`relative flex min-h-[90px] flex-1 flex-col rounded-lg p-3 ${e?"bg-neutral-100 dark:bg-neutral-900":"border border-dashed border-neutral-300 dark:border-neutral-700"}`,children:[(0,r.jsxs)("div",{className:"flex justify-between text-[9px] text-neutral-400",children:[(0,r.jsx)("span",{children:e?"Revenue growth":"Chart placeholder"}),(0,r.jsx)("span",{children:"6 months"})]}),(0,r.jsx)("div",{className:"mt-4 flex min-h-[40px] flex-1 items-end gap-2",children:[28,46,38,59,75,94].map((t,a)=>(0,r.jsx)("div",{className:"flex h-full flex-1 items-end",children:(0,r.jsx)("div",{className:`w-full rounded-t-md ${e?5===a?"bg-neutral-900 dark:bg-white":"bg-neutral-300 dark:bg-neutral-700":"border border-dashed border-neutral-300 dark:border-neutral-700"}`,style:{height:`${e?t:48}%`}})},
a))}),(0,r.jsxs)("div",{className:"mt-2 flex justify-between text-[9px] text-neutral-400",children:[(0,r.jsx)("span",{children:"Jan"}),(0,r.jsx)("span",{children:"Jun"})]})]}),(0,r.jsx)("div",{className:"hidden grid-cols-3 gap-2 [@container(min-height:420px)]:grid",children:[["Customers","2,410"],["Retention","98.2%"],["Growth","+24.8%"]].map(([t,a])=>(0,r.jsxs)("div",{className:`rounded-lg p-2 ${e?"border border-neutral-200 dark:border-neutral-800":"border border-dashed border-neutral-300 dark:border-neutral-700"}`,children:[(0,r.jsx)("p",{className:"truncate text-[9px] text-neutral-500",children:t}),(0,r.jsx)("p",{className:`mt-1 text-xs font-medium tabular-nums ${e?"text-neutral-900 dark:text-white":"text-neutral-300 dark:text-neutral-700"}`,children:e?a:"\xb7\xb7\xb7"})]},
t))})]})}let m=[.22,1,.36,1];
function b(){let e=!!(0,l.I)(),[t,a]=(0,n.useState)(!1),[b,f]=(0,n.useState)(!1),g=(0,n.useRef)(null),w=(0,s.d)(58),k=(0,i.z)(w,{stiffness:320,damping:34,mass:.6}),v=e?w:k,y=(0,o.G)(v,e=>`inset(0 ${100-e}% 0 0)`),j=(0,o.G)(v,e=>`${e}%`),N=(0,o.G)(v,[14,26],[0,1]),_=(0,o.G)(v,[74,86],[1,0]),[P,S]=(0,n.useState)(58);
(0,d.L)(v,"change",e=>S(Math.round(e))),(0,n.useEffect)(()=>{if(!t||e||b)return;
let a=(0,c.i)(w,[w.get(),30,72,58],{duration:9,ease:"easeInOut",repeat:1/0,repeatType:"mirror"});
return()=>a.stop()},[t,e,b,w]);
let $=e=>{let t=g.current?.getBoundingClientRect();
if(!t)return;
let a=(e-t.left)/t.width*100;
w.set(Math.max(4,Math.min(96,a)))},
A=(0,n.useRef)(!1);
return(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",style:{containerType:"size"},
children:[(0,r.jsx)(u.P.div,{initial:{opacity:0,y:12*!e},
whileInView:{opacity:1,y:0},
viewport:{once:!0,amount:.3},
onViewportEnter:()=>a(!0),transition:{duration:.7,ease:m},
className:"absolute inset-x-3 -bottom-3 top-3",children:(0,r.jsxs)("div",{ref:g,role:"slider","aria-label":"Compare before and after","aria-valuemin":4,"aria-valuemax":96,"aria-valuenow":P,"aria-valuetext":`${P}% wireframe, ${100-P}% finished interface`,onFocus:()=>f(!0),onBlur:()=>f(!1),tabIndex:0,onKeyDown:e=>{let t=e.shiftKey?10:3;
"ArrowLeft"===e.key&&w.set(Math.max(4,w.get()-t)),"ArrowRight"===e.key&&w.set(Math.min(96,w.get()+t)),"Home"===e.key&&w.set(4),"End"===e.key&&w.set(96),["ArrowLeft","ArrowRight","Home","End"].includes(e.key)&&(e.preventDefault(),f(!0))},
onPointerEnter:()=>f(!0),onPointerLeave:()=>{A.current=!1,f(!1)},
onPointerDown:e=>{f(!0),A.current=!0,e.currentTarget.setPointerCapture(e.pointerId),$(e.clientX)},
onPointerMove:e=>{A.current&&$(e.clientX)},
onPointerUp:e=>{A.current=!1,e.currentTarget.releasePointerCapture(e.pointerId),"mouse"!==e.pointerType&&f(!1)},
onPointerCancel:()=>{A.current=!1,f(!1)},
onLostPointerCapture:()=>{A.current=!1},
className:"relative h-full w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:border-neutral-800 dark:bg-neutral-950",children:[(0,r.jsx)(p,{finished:!0}),(0,r.jsx)(u.P.div,{style:{clipPath:y},
className:"absolute inset-0",children:(0,r.jsx)(p,{finished:!1})}),(0,r.jsx)(u.P.span,{style:{opacity:N},
className:"pointer-events-none absolute left-3 top-3 rounded-full border border-neutral-200 bg-white px-2 py-0.5 text-[10px] font-medium text-neutral-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400",children:"Wireframe"}),(0,r.jsxs)(u.P.span,{style:{opacity:_},
className:"pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-2 py-0.5 text-[10px] font-medium text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-white",children:[(0,r.jsx)(x.A,{className:"h-2.5 w-2.5"}),"Finished"]}),(0,r.jsx)(u.P.div,{style:{left:j},
className:"pointer-events-none absolute inset-y-0 w-px -translate-x-1/2 bg-neutral-400 dark:bg-neutral-600 shadow-[0_0_0_1px_rgba(0,0,0,0.12),0_0_12px_rgba(0,0,0,0.25)]",children:(0,r.jsx)("span",{className:`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-800 shadow-[0_6px_16px_-6px_rgba(0,0,0,0.4)] transition-[width,height] duration-200 ease-out ${b?"h-9 w-9":"h-8 w-8"}`,children:(0,r.jsx)(h.A,{className:"h-4 w-4"})})})]})}),(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent dark:from-neutral-900"})]}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"From draft to finished"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Drag to reveal the finished interface. The same structure, brought into focus with clear hierarchy and considered details."})]})]})}},

// ==== dependency module 97835 (chunk 2833.cd824f3478d93ae3.js) ====
97835:(e,t,n)=>{n.d(t,{L:()=>r});
var i=n(12115);
function r(e,t,n){(0,i.useInsertionEffect)(()=>e.on(t,n),[e,t,n])}}}]);


// ==== dependency module 6186 (chunk 56408-e9fae7e3e88db5e0.js) ====
6186:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("chevrons-left-right",[["path",{d:"m9 7-5 5 5 5",key:"j5w590"}],["path",{d:"m15 7 5 5-5 5",key:"1bl6da"}]])},