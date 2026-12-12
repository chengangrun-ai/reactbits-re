86310:(e,t,a)=>{
a.r(t),a.d(t,{
default:()=>m
});
var r=a(95155),n=a(12115),l=a(50969),s=a(39551),i=a(97564),o=a(74878),d=a(47538),c=a(14824),u=a(20061);
let x=[{
label:"Chat",icon:i.A,records:"3,120"
},{
label:"Boards",icon:o.A,records:"1,864"
},{
label:"CRM",icon:d.A,records:"6,402"
},{
label:"Reports",icon:c.A,records:"1,094"
}],h=["M50 0 C50 44 200 22 200 64","M150 0 C150 40 200 30 200 64","M250 0 C250 40 200 30 200 64","M350 0 C350 44 200 22 200 64"],p=[.22,1,.36,1];
function m(){
let e=(0,l.I)(),[t,a]=(0,n.useState)(null),i=null===t?null:x[t];
return(0,r.jsxs)("article",{
className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{
className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsx)("div",{
"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_72%)] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1px)]"
}),(0,r.jsxs)(s.P.div,{
initial:{
opacity:0,y:12*!e
},whileInView:{
opacity:1,y:0
},viewport:{
once:!0,amount:.3
},transition:{
duration:.6,ease:p
},className:"absolute inset-0 flex flex-col items-center justify-center px-6 py-5",children:[(0,r.jsx)("div",{
className:"grid w-full max-w-[360px] grid-cols-4 gap-1.5 @2xl:max-w-[480px]",children:x.map((e,n)=>{
let l=e.icon,s=t===n;
return(0,r.jsx)("div",{
className:"relative flex justify-center",onMouseEnter:()=>a(n),onMouseLeave:()=>a(null),children:(0,r.jsxs)("button",{
type:"button","aria-label":`Preview ${
e.label
} sync`,onClick:()=>a(n),onFocus:()=>a(n),onBlur:()=>a(null),className:`relative inline-flex max-w-full cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium shadow-sm transition-[transform,color,background-color,border-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${
s?"border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900":"border-neutral-200 bg-white text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
}`,children:[(0,r.jsx)(l,{
className:`h-3 w-3 shrink-0 ${
s?"text-white dark:text-neutral-900":"text-neutral-500 dark:text-neutral-400"
}`
}),(0,r.jsx)("span",{
className:"hidden truncate @[420px]:inline",children:e.label
})]
})
},e.label)
})
}),(0,r.jsx)("svg",{
"aria-hidden":"true",viewBox:"0 0 400 64",preserveAspectRatio:"none",className:"h-12 w-full max-w-[360px] overflow-visible @sm:h-14 @2xl:max-w-[480px]",children:h.map((a,n)=>{
let l=t===n;
return(0,r.jsxs)("g",{
children:[(0,r.jsx)("path",{
d:a,fill:"none",stroke:"currentColor",strokeWidth:l?1.75:1.25,vectorEffect:"non-scaling-stroke",className:`transition-colors duration-300 ${
l?"text-neutral-900 dark:text-white":null===t?"text-neutral-200 dark:text-neutral-800":"text-neutral-100 dark:text-neutral-800/60"
}`
}),!e&&null===t&&(0,r.jsx)(s.P.path,{
d:a,fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",vectorEffect:"non-scaling-stroke",pathLength:100,strokeDasharray:"10 90",initial:{
strokeDashoffset:100
},animate:{
strokeDashoffset:[100,0]
},transition:{
duration:2.2,repeat:1/0,ease:"linear",delay:.55*n
},className:"text-neutral-900 dark:text-white"
})]
},a)
})
}),(0,r.jsxs)("div",{
className:"relative",children:[(0,r.jsx)("span",{
className:"absolute inset-0 rounded-full bg-neutral-900/10 blur-md dark:bg-white/10"
}),(0,r.jsxs)(s.P.span,{
animate:e?void 0:{
scale:null===t?1:1.05
},transition:{
duration:.3,ease:p
},className:"relative inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-3.5 py-1.5 text-xs font-medium text-white dark:bg-white dark:text-neutral-900",children:[(0,r.jsx)(u.A,{
className:"h-3.5 w-3.5"
}),"Connect"]
})]
}),(0,r.jsxs)("svg",{
"aria-hidden":"true",viewBox:"0 0 2 28",preserveAspectRatio:"none",className:"h-6 w-[2px] @sm:h-7",children:[(0,r.jsx)("line",{
x1:1,y1:0,x2:1,y2:28,stroke:"currentColor",strokeWidth:1.25,vectorEffect:"non-scaling-stroke",className:"text-neutral-200 dark:text-neutral-800"
}),!e&&(0,r.jsx)(s.P.line,{
x1:1,y1:0,x2:1,y2:28,stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",vectorEffect:"non-scaling-stroke",pathLength:100,strokeDasharray:"24 76",animate:{
strokeDashoffset:[100,0]
},transition:{
duration:1.1,repeat:1/0,ease:"linear",repeatDelay:1.1
},className:"text-neutral-900 dark:text-white"
})]
}),(0,r.jsxs)("div",{
className:"w-full max-w-[300px] rounded-xl border border-neutral-200 bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.12)] @2xl:max-w-[380px] dark:border-neutral-800 dark:bg-neutral-950 dark:shadow-none",children:[(0,r.jsxs)("div",{
className:"flex items-center justify-between gap-3",children:[(0,r.jsxs)("span",{
className:"flex items-center gap-2 text-[11px] font-medium text-neutral-700 dark:text-neutral-300",children:[(0,r.jsxs)("span",{
className:"relative flex h-1.5 w-1.5",children:[(0,r.jsx)("span",{
className:"absolute inset-0 rounded-full bg-emerald-500 motion-safe:animate-ping"
}),(0,r.jsx)("span",{
className:"relative h-1.5 w-1.5 rounded-full bg-emerald-500"
})]
}),i?`Syncing ${
i.label
}`:"Syncing 4 sources"]
}),(0,r.jsxs)("span",{
className:"text-[11px] tabular-nums text-neutral-500",children:[i?i.records:"12,480"," records"]
})]
}),(0,r.jsx)("div",{
className:"mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800",children:(0,r.jsx)(s.P.div,{
initial:{
scaleX:e?.72:.08
},animate:e?void 0:i?{
scaleX:1
}:{
scaleX:[.08,.72,.72,.08]
},transition:i?{
duration:.6,ease:p
}:{
duration:4.4,times:[0,.55,.85,1],repeat:1/0,ease:"easeInOut"
},className:"h-full w-full origin-left rounded-full bg-neutral-900 will-change-transform dark:bg-white"
})
})]
})]
})]
}),(0,r.jsxs)("div",{
className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{
className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Connect anything"
}),(0,r.jsx)("p",{
className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Plug in the tools you already use and keep every record in sync without writing glue code."
})]
})]
})
}
},