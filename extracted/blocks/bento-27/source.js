/**
 * Bento 27
 * Multiplayer canvas with named cursors
 * slug: bento-27
 * category: Bento
 * export: Bento27
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-27.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 22796 (chunk 71484-0586399d39ba85fa.js) ====
22796:(e,t,a)=>{a.r(t),a.d(t,{default:()=>h});
var r=a(95155),n=a(12115),l=a(50969),s=a(75272),i=a(17192),o=a(39551),d=a(99207);
let c=[{name:"Maya",photo:"45",path:[{x:18,y:30},{x:40,y:22},{x:62,y:46},{x:30,y:62},{x:18,y:30}],duration:14},{name:"Kai",photo:"68",path:[{x:72,y:66},{x:56,y:76},{x:80,y:30},{x:88,y:58},{x:72,y:66}],duration:17},{name:"Priya",photo:"47",path:[{x:44,y:78},{x:24,y:70},{x:48,y:40},{x:66,y:74},{x:44,y:78}],duration:12}],u=[{x:14,y:22,w:22,h:26,r:"rounded-lg"},{x:42,y:18,w:34,h:18,r:"rounded-md"},{x:48,y:46,w:22,h:30,r:"rounded-lg"},{x:16,y:58,w:26,h:20,r:"rounded-lg"},{x:74,y:44,w:16,h:36,r:"rounded-md"}],x=[.22,1,.36,1];
function h(){let e=!!(0,l.I)(),[t,a]=(0,n.useState)(!1),h=(0,s.d)(0),p=(0,s.d)(0),m=(0,i.z)(h,{stiffness:400,damping:40}),b=(0,i.z)(p,{stiffness:400,damping:40}),f=e=>{let t=e.currentTarget.getBoundingClientRect();
h.set(e.clientX-t.left),p.set(e.clientY-t.top)};
return(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsxs)(o.P.div,{initial:{opacity:0,y:16*!e},
whileInView:{opacity:1,y:0},
viewport:{once:!0,amount:.3},
transition:{duration:.7,ease:x},
className:"absolute inset-x-3 top-3 flex min-h-[calc(100%-0.75rem)] flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.12)] dark:border-neutral-800 dark:bg-neutral-950 dark:shadow-none",children:[(0,r.jsxs)("div",{className:"flex items-center justify-between border-b border-neutral-100 px-3.5 py-2 dark:border-neutral-800/80",children:[(0,r.jsx)("span",{className:"text-[11px] font-semibold text-neutral-900 dark:text-white",children:"Homepage v3"}),(0,r.jsxs)("div",{className:"flex items-center",children:[(0,r.jsxs)("span",{className:"flex -space-x-1.5",children:[c.map(e=>(0,r.jsx)("span",{className:"block h-5 w-5 overflow-hidden rounded-full border-2 border-white dark:border-neutral-950",children:(0,r.jsx)("img",{src:`https://i.pravatar.cc/80?img=${e.photo}`,alt:e.name,loading:"lazy",className:"h-full w-full object-cover"})},
e.name)),t&&(0,r.jsx)("span",{className:"flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-neutral-900 text-[8px] font-semibold text-white dark:border-neutral-950 dark:bg-white dark:text-neutral-900",children:"You"})]}),(0,r.jsx)("span",{className:"ml-2 rounded-full bg-neutral-900 px-2 py-0.5 text-[10px] font-medium text-white dark:bg-white dark:text-neutral-900",children:"Share"})]})]}),(0,r.jsxs)("div",{onPointerMove:f,onPointerEnter:e=>{f(e),a(!0)},
onPointerLeave:()=>a(!1),className:"relative flex-1 cursor-none overflow-hidden bg-[radial-gradient(circle,rgb(0_0_0/0.09)_1px,transparent_1px)] [background-size:14px_14px] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.1)_1px,transparent_1px)]",children:[u.map((e,t)=>(0,r.jsx)("div",{"aria-hidden":"true",className:`absolute overflow-hidden border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 ${e.r}`,style:{left:`${e.x}%`,top:`${e.y}%`,width:`${e.w}%`,height:`${e.h}%`},
children:(0,r.jsxs)("span",{className:"pointer-events-none absolute inset-[18%] flex flex-col justify-center gap-[6%]",children:[(0,r.jsx)("span",{className:"block h-[10%] min-h-[3px] w-1/2 rounded-full bg-neutral-200 dark:bg-neutral-800"}),(0,r.jsx)("span",{className:"block h-[10%] min-h-[3px] w-4/5 rounded-full bg-neutral-100 dark:bg-neutral-800/70"})]})},
t)),c.map((t,a)=>(0,r.jsxs)(o.P.div,{initial:!1,animate:e?{left:`${t.path[0].x}%`,top:`${t.path[0].y}%`}:{left:t.path.map(e=>`${e.x}%`),top:t.path.map(e=>`${e.y}%`)},
transition:{duration:t.duration,repeat:1/0,ease:"easeInOut",delay:.7*a},
className:"pointer-events-none absolute z-10 text-neutral-500 dark:text-neutral-400",children:[(0,r.jsx)(d.A,{className:"h-4 w-4 fill-current drop-shadow-[0_1px_1px_rgba(0,0,0,0.25)]",strokeWidth:1.5,stroke:"white"}),(0,r.jsxs)("span",{className:"absolute left-3.5 top-3.5 flex items-center gap-1 whitespace-nowrap rounded-full border border-neutral-200 bg-white py-0.5 pl-0.5 pr-2 text-[10px] font-medium text-neutral-700 shadow-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200",children:[(0,r.jsx)("span",{className:"block h-3.5 w-3.5 overflow-hidden rounded-full ring-1 ring-white/60",children:(0,r.jsx)("img",{src:`https://i.pravatar.cc/80?img=${t.photo}`,alt:"",loading:"lazy",className:"h-full w-full object-cover"})}),t.name]})]},
t.name)),(0,r.jsxs)(o.P.div,{style:{x:e?h:m,y:e?p:b,opacity:+!!t},
className:"pointer-events-none absolute left-0 top-0 z-20",children:[(0,r.jsx)(d.A,{className:"h-4 w-4 fill-neutral-900 text-neutral-900 dark:fill-white dark:text-white",strokeWidth:1.75}),(0,r.jsx)("span",{className:"absolute left-3.5 top-3.5 whitespace-nowrap rounded-full bg-neutral-900 px-2 py-0.5 text-[10px] font-medium text-white dark:bg-white dark:text-neutral-900",children:"You"})]})]})]}),(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent dark:from-neutral-900"})]}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Design together, live"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Every cursor, selection and comment shows up for the whole team in real time, with no refresh and no version numbers."})]})]})}},

// ==== dependency module 99207 (chunk 2743-afe6b0307cb0fd16.js) ====
99207:(e,t,r)=>{r.d(t,{A:()=>a});
let a=(0,r(1604).A)("mouse-pointer-2",[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]])}}]);
