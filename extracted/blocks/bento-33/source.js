/**
 * Bento 33
 * Logo rows drifting in opposite ways
 * slug: bento-33
 * category: Bento
 * export: Bento33
 * deps: motion
 * original: ts-tailwind/blocks/bento/bento-33.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 17463 (chunk 71484-0586399d39ba85fa.js) ====
17463:(e,t,a)=>{a.r(t),a.d(t,{default:()=>x});
var r=a(95155),n=a(12115),l=a(50969),s=a(39551);
let i=[{name:"Northwind",className:"font-semibold tracking-tight"},{name:"ACME",className:"font-black tracking-[0.18em]"},{name:"lumen",className:"font-medium lowercase tracking-tight"},{name:"Vertex&Co",className:"font-serif italic"},{name:"PARALLAX",className:"font-bold tracking-[0.3em] text-[0.8em]"},{name:"oddjob",className:"font-mono font-medium lowercase"},{name:"Halcyon",className:"font-light tracking-wide"}],o=[{name:"Substrate",className:"font-serif font-semibold"},{name:"KITE",className:"font-extrabold tracking-[0.22em]"},{name:"fieldnote",className:"font-medium lowercase"},{name:"Marlow",className:"font-bold tracking-tight"},{name:"ORBIT.IO",className:"font-mono text-[0.85em] tracking-wider"},{name:"Quill",className:"font-serif italic font-medium"},{name:"Tessellate",className:"font-semibold tracking-tight"}],d=[{name:"Anselm",className:"font-serif"},{name:"PLINTH",className:"font-black tracking-[0.14em] text-[0.9em]"},{name:"moonrise",className:"font-medium lowercase tracking-tight"},{name:"Cobalt Labs",className:"font-semibold"},{name:"\xf8-labs",className:"font-mono lowercase"},{name:"Ferrule",className:"font-light tracking-wider"},{name:"Brightline",className:"font-bold tracking-tight"}],c=[.22,1,.36,1];
function u({marks:e,reverse:t,duration:a,reduce:l,focal:s=!1}){let[i,o]=(0,n.useState)(!1),d=[...e,...e];
return(0,r.jsx)("div",{className:`relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)] ${s?"py-3":"py-2"}`,onPointerEnter:()=>o(!0),onPointerLeave:()=>o(!1),children:(0,r.jsx)("div",{className:"flex w-max items-center gap-12 will-change-transform",style:{animation:l?void 0:`${t?"bento33-right":"bento33-left"} ${a}s linear infinite`,animationPlayState:i?"paused":"running"},
children:d.map((e,t)=>(0,r.jsx)("span",{className:`shrink-0 cursor-default whitespace-nowrap leading-none transition-colors duration-300 hover:text-neutral-900 dark:hover:text-white ${s?"text-[26px] text-neutral-700 dark:text-neutral-200":"text-[18px] text-neutral-400 dark:text-neutral-500"} ${e.className}`,children:e.name},`${e.name}-${t}`))})})}function x(){let e=!!(0,l.I)();
return(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsx)("style",{children:`
        @keyframes bento33-left { from { transform: translateX(0);
 } to { transform: translateX(calc(-50% - 24px));
 } }
        @keyframes bento33-right { from { transform: translateX(calc(-50% - 24px));
 } to { transform: translateX(0);
 } }
      `}),(0,r.jsx)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:(0,r.jsxs)(s.P.div,{initial:{opacity:0},
whileInView:{opacity:1},
viewport:{once:!0,amount:.3},
transition:{duration:.8,ease:c},
className:"absolute inset-0 flex flex-col justify-center gap-2 @2xl:gap-4",children:[(0,r.jsx)(u,{marks:i,duration:52,reduce:e}),(0,r.jsx)(u,{marks:o,duration:40,reverse:!0,reduce:e,focal:!0}),(0,r.jsx)(u,{marks:d,duration:58,reduce:e})]})}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"In good company"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"From two-person studios to public companies, teams ship on the same platform you are looking at right now."})]})]})}},