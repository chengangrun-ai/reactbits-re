78737:(e,t,a)=>{
a.r(t),a.d(t,{
default:()=>S
});
var r=a(95155),n=a(12115),l=a(50969),s=a(39551),i=a(71709),o=a(15782),d=a(4049),c=a(36962),u=a(36817),x=a(60936),h=a(34095),p=a(25452),m=a(72672),b=a(4154),f=a(28009),g=a(44221),w=a(92130),k=a(16499),v=a(36633),y=a(81779);
let j=[[{
icon:i.A,text:"v4.2 shipped",tag:"release"
},{
icon:o.A,text:"Edge caching for API routes",tag:"new"
},{
icon:d.A,text:"SOC 2 Type II renewed",tag:"trust"
},{
icon:c.A,text:"S\xe3o Paulo region live",tag:"infra"
},{
icon:u.A,text:"TypeScript SDK 3.0",tag:"sdk"
}],[{
icon:x.A,text:"Cold starts down 41%",tag:"perf"
},{
icon:h.A,text:"Team seats now unlimited",tag:"plans"
},{
icon:p.A,text:"Point-in-time restore",tag:"new"
},{
icon:m.A,text:"Slack alerts for incidents",tag:"integrations"
},{
icon:b.A,text:"Assistant answers in your data",tag:"ai"
}],[{
icon:f.A,text:"CLI login without a browser",tag:"cli"
},{
icon:g.A,text:"Scoped API keys",tag:"security"
},{
icon:w.A,text:"iOS app in the store",tag:"mobile"
},{
icon:k.A,text:"Environments per branch",tag:"new"
},{
icon:v.A,text:"Audit log export",tag:"compliance"
}]],N={
release:"A new release, ready for your next deployment.",new:"Included in every workspace, starting today.",trust:"Independent controls reviewed for another year.",infra:"Your application, closer to your customers.",sdk:"Typed requests and clearer errors, out of the box.",perf:"Less waiting between a request and a response.",plans:"Bring the whole team into the same workspace.",integrations:"The right people hear about incidents first.",ai:"Answers that cite the source, inside your workspace.",cli:"Authenticate securely from your terminal.",security:"Give each integration only the access it needs.",mobile:"Keep your workspace with you, wherever you go.",compliance:"A complete record, ready when you need it."
},_=[.22,1,.36,1];
function P({
items:e,duration:t,reverse:a,reduce:l,selected:s,onSelect:i
}){
let[o,d]=(0,n.useState)(!1),c=[...e,...e];
return(0,r.jsx)("div",{
className:"relative overflow-hidden py-0.5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",onPointerEnter:()=>d(!0),onPointerLeave:()=>d(!1),children:(0,r.jsx)("div",{
className:"flex w-max items-center will-change-transform",style:{
animation:l?void 0:`${
a?"bento40-right":"bento40-left"
} ${
t
}s linear infinite`,animationPlayState:o?"paused":"running"
},children:c.map((t,a)=>{
let n=t.icon;
return(0,r.jsxs)("button",{
type:"button","aria-pressed":s===t.text,onClick:()=>i(t),onFocus:()=>d(!0),onBlur:()=>d(!1),tabIndex:a>=e.length?-1:0,className:"group/item mx-1 flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-neutral-200 bg-white py-1.5 pl-2.5 pr-3 text-[11px] font-medium text-neutral-600 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-[border-color,color,transform] duration-200 hover:border-neutral-900 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:shadow-none dark:hover:border-white dark:hover:text-white",children:[(0,r.jsx)(n,{
className:"h-3.5 w-3.5 text-neutral-400 transition-colors group-hover/item:text-inherit"
}),t.text,(0,r.jsx)("span",{
className:"rounded-full bg-neutral-100 px-1.5 py-px text-[9px] font-medium uppercase tracking-wider text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400",children:t.tag
}),(0,r.jsx)(y.A,{
className:"h-3 w-3 text-neutral-300 transition-colors group-hover/item:text-inherit dark:text-neutral-600"
})]
},`${
t.text
}-${
a
}`)
})
})
})
}function S(){
let e=!!(0,l.I)(),[t,a]=(0,n.useState)(j[0][0]);
return(0,r.jsxs)("article",{
className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsx)("style",{
children:`
        @keyframes bento40-left {
 from {
 transform: translateX(0);
 
} to {
 transform: translateX(-50%);
 
} 
}
        @keyframes bento40-right {
 from {
 transform: translateX(-50%);
 
} to {
 transform: translateX(0);
 
} 
}
      `
}),(0,r.jsx)("div",{
className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:(0,r.jsxs)(s.P.div,{
initial:{
opacity:0
},whileInView:{
opacity:1
},viewport:{
once:!0,amount:.3
},transition:{
duration:.8,ease:_
},className:"absolute inset-0 flex flex-col justify-center gap-2 @2xl:gap-3",children:[(0,r.jsx)(P,{
items:j[0],duration:48,reduce:e,selected:t.text,onSelect:a
}),(0,r.jsx)(P,{
items:j[1],duration:40,reverse:!0,reduce:e,selected:t.text,onSelect:a
}),(0,r.jsx)(P,{
items:j[2],duration:54,reduce:e,selected:t.text,onSelect:a
}),(0,r.jsxs)("div",{
className:"mx-auto mt-2 flex w-[calc(100%-3rem)] max-w-[400px] items-center gap-3 rounded-xl bg-neutral-900 px-3.5 py-3 text-white dark:bg-white dark:text-neutral-900",children:[(0,r.jsx)(t.icon,{
className:"h-4 w-4 shrink-0"
}),(0,r.jsxs)("div",{
className:"min-w-0",children:[(0,r.jsx)("p",{
className:"truncate text-[11px] font-medium",children:t.text
}),(0,r.jsx)("p",{
className:"mt-1 truncate text-[10px] opacity-60",children:N[t.tag]??"Now available in your workspace."
})]
})]
})]
})
}),(0,r.jsxs)("div",{
className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{
className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Always shipping"
}),(0,r.jsx)("p",{
className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"A live feed of what changed and how the platform is doing, so the state of things is never a mystery."
})]
})]
})
}
},