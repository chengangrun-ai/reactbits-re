8458:(e,t,a)=>{
a.r(t),a.d(t,{
default:()=>f
});
var r=a(95155),n=a(12115),l=a(50969),s=a(75272),i=a(17192),o=a(32923),d=a(39551),c=a(44221),u=a(59859),x=a(49990),h=a(48203);
let p="M120 34 L192 60 V118 C192 162 162 192 120 208 C78 192 48 162 48 118 V60 Z",m=[{
label:"AES-256",icon:c.A,className:"left-[4%] top-[14%]",delay:0,depth:18
},{
label:"SOC 2",icon:u.A,className:"right-[4%] top-[24%]",delay:1.3,depth:26
},{
label:"SSO",icon:x.A,className:"left-[8%] bottom-[18%]",delay:2.4,depth:22
}],b=[.22,1,.36,1];
function f(){
let e=!!(0,l.I)(),t=(0,n.useId)(),a=(0,s.d)(0),c=(0,s.d)(0),u=(0,i.z)((0,o.G)(c,[-.5,.5],[10,-10]),{
stiffness:160,damping:18
}),x=(0,i.z)((0,o.G)(a,[-.5,.5],[-12,12]),{
stiffness:160,damping:18
});
return(0,r.jsxs)("article",{
className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{
className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsx)("div",{
"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_70%)] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1px)]"
}),(0,r.jsx)(d.P.div,{
initial:{
opacity:0,y:12*!e
},whileInView:{
opacity:1,y:0
},viewport:{
once:!0,amount:.3
},transition:{
duration:.7,ease:b
},onPointerMove:t=>{
if(e)return;
let r=t.currentTarget.getBoundingClientRect();
a.set((t.clientX-r.left)/r.width-.5),c.set((t.clientY-r.top)/r.height-.5)
},onPointerLeave:()=>{
a.set(0),c.set(0)
},className:"absolute inset-0 flex items-center justify-center p-4 [perspective:900px]",children:(0,r.jsxs)(d.P.div,{
style:{
rotateX:u,rotateY:x,width:240,height:240
},className:"relative shrink-0 scale-[0.85] [transform-style:preserve-3d] @sm:scale-100 @2xl:scale-[1.12]",children:[(0,r.jsx)("div",{
"aria-hidden":"true",className:"absolute inset-[14px] rounded-full border border-dashed border-neutral-300 motion-safe:animate-[spin_60s_linear_infinite] dark:border-neutral-700"
}),(0,r.jsx)("div",{
"aria-hidden":"true",className:"absolute inset-[34px] rounded-full bg-neutral-900/[0.04] blur-2xl dark:bg-white/[0.06]"
}),(0,r.jsxs)("svg",{
"aria-hidden":"true",viewBox:"0 0 240 240",className:"absolute inset-0 h-full w-full overflow-visible",children:[(0,r.jsx)("defs",{
children:(0,r.jsx)("clipPath",{
id:t,children:(0,r.jsx)("path",{
d:p
})
})
}),(0,r.jsx)("path",{
d:p,strokeWidth:1.25,className:"fill-neutral-100 stroke-neutral-300 dark:fill-neutral-800 dark:stroke-neutral-700"
}),(0,r.jsx)("path",{
d:"M120 58 L172 77 V118 C172 152 150 176 120 188 C90 176 68 152 68 118 V77 Z",strokeWidth:1,className:"fill-white stroke-neutral-200 dark:fill-neutral-950 dark:stroke-neutral-800"
}),!e&&(0,r.jsxs)(d.P.g,{
clipPath:`url(#${
t
})`,children:[(0,r.jsx)(d.P.rect,{
x:40,width:160,height:28,initial:{
y:20,opacity:0
},animate:{
y:[20,200],opacity:[0,.9,.9,0]
},transition:{
duration:3.4,repeat:1/0,repeatDelay:1.2,ease:"easeInOut",times:[0,.15,.85,1]
},className:"fill-neutral-900/[0.08] dark:fill-white/[0.1]"
}),(0,r.jsx)(d.P.line,{
x1:40,x2:200,initial:{
y:20,opacity:0
},animate:{
y:[20,200],opacity:[0,1,1,0]
},transition:{
duration:3.4,repeat:1/0,repeatDelay:1.2,ease:"easeInOut",times:[0,.15,.85,1]
},stroke:"currentColor",strokeWidth:1.25,className:"text-neutral-900 dark:text-white"
})]
}),(0,r.jsxs)("g",{
className:"fill-neutral-900 dark:fill-white",children:[(0,r.jsx)("circle",{
cx:120,cy:116,r:13
}),(0,r.jsx)("path",{
d:"M114 124 h12 l3 22 h-18 z"
})]
}),(0,r.jsx)("circle",{
cx:120,cy:116,r:5,className:"fill-white dark:fill-neutral-950"
})]
}),m.map(t=>{
let a=t.icon;
return(0,r.jsxs)(d.P.span,{
animate:e?void 0:{
y:[0,-5,0]
},transition:{
duration:4.2,repeat:1/0,ease:"easeInOut",delay:t.delay
},style:{
translateZ:t.depth
},className:`absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 shadow-sm will-change-transform dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 ${
t.className
}`,children:[(0,r.jsx)(a,{
className:"h-3 w-3 text-neutral-500 dark:text-neutral-400"
}),t.label]
},t.label)
}),(0,r.jsx)(d.P.span,{
initial:{
scale:e?1:.6,opacity:+!!e
},whileInView:{
scale:1,opacity:1
},viewport:{
once:!0
},transition:{
duration:.5,delay:.5,ease:b
},style:{
translateZ:30
},className:"absolute bottom-[12%] right-[14%] flex h-8 w-8 items-center justify-center rounded-full border-[3px] border-white bg-neutral-900 text-white shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)] dark:border-neutral-900 dark:bg-white dark:text-neutral-900 dark:shadow-none",children:(0,r.jsx)(h.A,{
className:"h-3.5 w-3.5",strokeWidth:3
})
})]
})
})]
}),(0,r.jsxs)("div",{
className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{
className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Secure by default"
}),(0,r.jsx)("p",{
className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Encryption at rest and in transit, SSO on every plan, and audit logs you can actually search."
})]
})]
})
}
},