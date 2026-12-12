/**
 * Bento 41
 * Voice assistant with a live waveform
 * slug: bento-41
 * category: Bento
 * export: Bento41
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-41.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 23852 (chunk 71484-0586399d39ba85fa.js) ====
23852:(e,t,a)=>{a.r(t),a.d(t,{default:()=>m});
var r=a(95155),n=a(12115),l=a(50969),s=a(39551),i=a(47962),o=a(59020),d=a(4154),c=a(29068);
let u=[{heard:"Move my two o'clock with Priya to tomorrow morning.",reply:"Done. Priya is free at 9:30 tomorrow, so I moved it there and let her know."},{heard:"What did we ship last week?",reply:"Four releases: edge caching, the S\xe3o Paulo region, faster cold starts and unlimited seats."},{heard:"Remind me to review the billing PR after lunch.",reply:"I'll remind you at 1:30. The PR is #482, tests are green."}],x=[.22,1,.36,1];
function h(e){let t=43758.5453*Math.sin(12.9898*e);
return t-Math.floor(t)}function p({text:e,count:t,caret:a}){let n=e.split(" ");
return(0,r.jsx)(r.Fragment,{children:n.map((e,l)=>(0,r.jsxs)("span",{className:"transition-opacity duration-300 ease-out",style:{opacity:+(l<t)},
children:[e,a&&l===t-1&&(0,r.jsx)("span",{className:"-mr-[2px] ml-0.5 inline-block h-3 w-[2px] translate-y-[2px] rounded-full bg-current"}),l<n.length-1?" ":""]},
l))})}function m(){let e=!!(0,l.I)(),[t,a]=(0,n.useState)(!1),[m,b]=(0,n.useState)(!1),[f,g]=(0,n.useState)(0),[w,k]=(0,n.useState)(e?"replying":"listening"),[v,y]=(0,n.useState)(e?1/0:0),[j,N]=(0,n.useState)(0),_=u[f%u.length],P=_.heard.split(" "),S="listening"===w||"typing"===w,$=(0,n.useRef)(0);
return(0,n.useEffect)(()=>{if(!t||e||m||"typing"!==w)return;
let a=0,r=performance.now(),n=e=>{$.current+=e-r,r=e;
let t=Math.min(P.length,Math.floor($.current/82));
(y(t),t>=P.length)?k("thinking"):a=requestAnimationFrame(n)};
return a=requestAnimationFrame(n),()=>cancelAnimationFrame(a)},[t,e,m,w,P.length]),(0,n.useEffect)(()=>{if(!t||e||m||"typing"===w)return;
let a=0;
return a="listening"===w?window.setTimeout(()=>k("typing"),700):"thinking"===w?window.setTimeout(()=>k("replying"),900):window.setTimeout(()=>{$.current=0,g(e=>e+1),y(0),k("listening")},3200),()=>window.clearTimeout(a)},[t,e,m,w]),(0,n.useEffect)(()=>{if(!t||e||m||"thinking"===w)return;
let a=window.setInterval(()=>N(e=>e+1),90);
return()=>window.clearInterval(a)},[t,e,m,w]),(0,n.useEffect)(()=>{let e=window.setTimeout(()=>N(0),0);
return()=>window.clearTimeout(e)},[w]),(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1px)]"}),(0,r.jsxs)(s.P.div,{initial:{opacity:0,y:12*!e},
whileInView:{opacity:1,y:0},
viewport:{once:!0,amount:.3},
onViewportEnter:()=>a(!0),transition:{duration:.7,ease:x},
className:"absolute inset-0 flex flex-col items-center justify-center gap-4 px-6",children:[(0,r.jsxs)("div",{className:"flex w-full max-w-[380px] items-center gap-3",children:[(0,r.jsxs)("button",{type:"button","aria-label":"Restart the exchange",onClick:()=>{$.current=0,g(e=>e+1),y(0),k(e?"replying":"listening"),b(!1)},
onPointerEnter:()=>b(!0),onPointerLeave:()=>b(!1),className:`relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${S?"bg-neutral-900 text-white dark:bg-white dark:text-neutral-900":"border border-neutral-200 bg-white text-neutral-700 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-200"}`,children:[S&&!e&&(0,r.jsx)(s.P.span,{"aria-hidden":"true",animate:{scale:[1,1.5],opacity:[.35,0]},
transition:{duration:1.4,repeat:1/0,ease:"easeOut"},
className:"absolute inset-0 rounded-full bg-neutral-900 dark:bg-white"}),(0,r.jsx)(o.A,{className:"relative h-4 w-4"})]}),(0,r.jsx)("div",{"aria-hidden":"true",className:"flex h-11 flex-1 items-center justify-between",children:Array.from({length:28},(t,a)=>(0,r.jsx)("span",{className:`block h-full w-[3px] origin-center rounded-full ${S?"bg-neutral-900 dark:bg-white":"replying"===w?"bg-neutral-500 dark:bg-neutral-400":"bg-neutral-300 dark:bg-neutral-700"}`,style:{transform:`scaleY(${e?.3:Math.round(1e3*function(e,t,a){let r=.3+.7*Math.sin(e/27*Math.PI);
switch(a){case"listening":return .12+.12*h(28*t+e)*r;
case"typing":return r*(.22+.78*h(28*t+e));
case"replying":return .14+Math.max(0,1-t/26)*r*(.15+.6*Math.abs(Math.sin(.42*t+.33*e)));
default:return .14}}(a,j,w))/1e3})`,transition:"transform 110ms ease-out, background-color 500ms ease"}},
a))})]}),(0,r.jsxs)("div",{className:"w-full max-w-[380px]",children:[(0,r.jsxs)("p",{className:"relative h-[40px] overflow-hidden text-[12px] leading-relaxed text-neutral-700 dark:text-neutral-300",children:[(0,r.jsx)("span",{className:"mr-1.5 text-[10px] font-medium uppercase tracking-wider text-neutral-400",children:"You"}),(0,r.jsx)(p,{text:_.heard,count:e?P.length:v,caret:"typing"===w})]}),(0,r.jsx)("div",{className:"relative mt-2 h-[92px] @sm:h-[76px]",children:(0,r.jsxs)(i.N,{initial:!1,children:["thinking"===w&&(0,r.jsxs)(s.P.div,{initial:{opacity:0},
animate:{opacity:1},
exit:{opacity:0},
transition:{duration:.25,ease:x},
className:"absolute inset-x-0 top-0 flex h-8 items-center gap-1.5 text-[11px] text-neutral-400",children:[(0,r.jsx)(d.A,{className:"h-3 w-3"}),"Thinking",(0,r.jsx)("span",{className:"inline-flex gap-0.5",children:[0,1,2].map(e=>(0,r.jsx)(s.P.span,{animate:{opacity:[.2,1,.2]},
transition:{duration:1,repeat:1/0,delay:.18*e},
className:"h-1 w-1 rounded-full bg-neutral-400"},
e))})]},
"thinking"),("replying"===w||e)&&(0,r.jsxs)(s.P.div,{initial:{opacity:0,y:6*!e},
animate:{opacity:1,y:0},
exit:{opacity:0},
transition:{duration:.4,ease:x},
className:"absolute inset-0 flex items-start gap-2.5 overflow-hidden rounded-xl border border-neutral-200 bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.12)] dark:border-neutral-800 dark:bg-neutral-950 dark:shadow-none",children:[(0,r.jsx)("span",{className:"mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-neutral-900 text-white dark:bg-white dark:text-neutral-900",children:(0,r.jsx)(c.A,{className:"h-3 w-3"})}),(0,r.jsx)("p",{className:"text-[11px] leading-relaxed text-neutral-800 dark:text-neutral-200",children:_.reply})]},`reply-${f}`)]})})]})]})]}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Say it, it’s done"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Talk to your workspace like a colleague. It hears the request, does the work and tells you what changed."})]})]})}},

// ==== dependency module 59020 (chunk 56408-e9fae7e3e88db5e0.js) ====
59020:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("mic",[["path",{d:"M12 19v3",key:"npa21l"}],["path",{d:"M19 10v2a7 7 0 0 1-14 0v-2",key:"1vc78b"}],["rect",{x:"9",y:"2",width:"6",height:"13",rx:"3",key:"s6n7sd"}]])},

// ==== dependency module 29068 (chunk 56408-e9fae7e3e88db5e0.js) ====
29068:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("volume-2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]])},