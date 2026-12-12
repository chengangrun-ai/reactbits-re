31314:(e,t,o)=>{
o.d(t,{
u:()=>D
});
var i=o(95155),s=o(12115),a=o(4154),r=o(91064),n=o(11246),c=o(45840),l=o(61509),d=o(13955),g=o(59581),u=o(41794),m=o(56973),h=o(90650),p=o(51114),w=o(31573),x=o(84689),y=o(99729),b=o(18210),f=o(11430),N=o(92783),v=o(18273);
function F({
placements:e,selectedId:t,onSelect:o,onReorder:s,onMove:a,onRemove:r
}){
let n=(0,w.FR)((0,w.MS)(w.AN,{
activationConstraint:{
distance:4
}
}),(0,w.MS)(w.uN,{
coordinateGetter:x.JR
}));
return 0===e.length?(0,i.jsx)("p",{
className:"rounded-lg bg-muted/50 px-3 py-6 text-center text-xs leading-relaxed text-neutral-500",children:"Tiles you add appear here. Drag to reorder."
}):(0,i.jsx)(w.Mp,{
sensors:n,collisionDetection:w.fp,onDragEnd:({
active:t,over:o
})=>{
if(!o||t.id===o.id)return;
let i=e.findIndex(e=>e.id===t.id),a=e.findIndex(e=>e.id===o.id);
-1!==i&&-1!==a&&s((0,x.be)(e,i,a))
},children:(0,i.jsx)(x.gB,{
items:e.map(e=>e.id),strategy:x._G,children:(0,i.jsxs)("div",{
className:"relative",children:[(0,i.jsx)("ol",{
className:"scrollbar-thin flex max-h-[300px] flex-col gap-1 overflow-y-auto pb-6 pr-1",children:e.map((s,n)=>(0,i.jsx)(P,{
placement:s,index:n,total:e.length,selected:s.id===t,onSelect:o,onMove:a,onRemove:r
},s.id))
}),e.length>6&&(0,i.jsx)("div",{
"aria-hidden":"true",className:"pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-background to-transparent"
})]
})
})
})
}function P({
placement:e,index:t,total:o,selected:s,onSelect:a,onMove:r,onRemove:c
}){
let{
attributes:d,listeners:g,setNodeRef:u,transform:m,transition:p,isDragging:w
}=(0,x.gl)({
id:e.id
}),F=(0,l.dY)(e.slug);
return(0,i.jsxs)("li",{
ref:u,style:{
transform:y.Ks.Transform.toString(m),transition:p
},onClick:()=>a(e.id),className:(0,h.cn)("group relative flex cursor-pointer items-center gap-1.5 rounded-lg border px-1.5 py-1.5 transition-colors",s?"border-border bg-muted":"border-border/60 hover:border-border hover:bg-muted/50",w&&"z-10 opacity-80 shadow-lg"),children:[(0,i.jsx)("button",{
type:"button","aria-label":`Reorder ${
F?.name??e.slug
}`,...g,...d,className:"flex size-6 shrink-0 touch-none cursor-grab items-center justify-center rounded text-neutral-400 hover:text-neutral-700 active:cursor-grabbing dark:hover:text-neutral-200",children:(0,i.jsx)(b.A,{
className:"size-4"
})
}),(0,i.jsx)("span",{
className:"flex h-6 w-7 shrink-0 items-center justify-center",children:(0,i.jsx)(v.J8,{
span:e.span,active:!1
})
}),(0,i.jsxs)("button",{
type:"button","aria-pressed":s,"aria-label":`Select ${
F?.name??e.slug
}`,onClick:()=>a(e.id),className:"min-w-0 flex-1 rounded text-left leading-tight focus-visible:outline-2 focus-visible:outline-offset-2",children:[(0,i.jsx)("span",{
className:"block truncate text-xs font-medium text-neutral-900 dark:text-neutral-100",children:F?.name??e.slug
}),(0,i.jsx)("span",{
className:"block truncate text-[10px] text-neutral-500",children:v.aO[e.span]
})]
}),(0,i.jsxs)("div",{
className:(0,h.cn)("absolute inset-y-0 right-0 flex items-center gap-0.5 rounded-r-lg bg-linear-to-l from-muted via-muted to-transparent pl-6 pr-1 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100",s?"opacity-100":"opacity-0"),children:[(0,i.jsx)("button",{
type:"button","aria-label":"Move up",disabled:0===t,onClick:t=>{
t.stopPropagation(),r(e.id,-1)
},className:"flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-neutral-400 hover:text-neutral-900 disabled:pointer-events-none disabled:opacity-20 dark:hover:text-white",children:(0,i.jsx)(f.A,{
className:"size-3.5"
})
}),(0,i.jsx)("button",{
type:"button","aria-label":"Move down",disabled:t===o-1,onClick:t=>{
t.stopPropagation(),r(e.id,1)
},className:"flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-neutral-400 hover:text-neutral-900 disabled:pointer-events-none disabled:opacity-20 dark:hover:text-white",children:(0,i.jsx)(N.A,{
className:"size-3.5"
})
}),(0,i.jsx)("button",{
type:"button","aria-label":"Remove",onClick:t=>{
t.stopPropagation(),c(e.id)
},className:"flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-neutral-400 hover:text-red-600 dark:hover:text-red-400",children:(0,i.jsx)(n.A,{
className:"size-3.5"
})
})]
})]
})
}var H=o(47650),k=o(47885),S=o(65977),A=o(45828),T=o(36917);
function I({
onAdd:e,placedCount:t,resolveDrop:o
}){
let[a,r]=(0,s.useState)(""),[n,c]=(0,s.useState)(null),d=(0,s.useCallback)(()=>c(null),[]),[g,u]=(0,s.useState)(null),m=(0,s.useRef)(null),p=(0,s.useRef)(!1),w=(0,s.useRef)(null);
(0,s.useEffect)(()=>{
if(!o)return;
let t=()=>{
let e=w.current;
e?.target.hasPointerCapture(e.pointerId)&&e.target.releasePointerCapture(e.pointerId),w.current=null
},i=e=>{
let t=m.current;
if(t&&!g){
if(e.pointerId!==t.pointerId||6>Math.hypot(e.clientX-t.x,e.clientY-t.y))return;
m.current=null,d();
try{
t.target.setPointerCapture(t.pointerId),w.current={
target:t.target,pointerId:t.pointerId
}
}catch{

}u({
slug:t.slug,pointerId:t.pointerId,name:t.name,x:e.clientX,y:e.clientY,target:null
});
return
}if(g){
if(e.pointerId!==g.pointerId)return;
e.preventDefault(),u({
...g,x:e.clientX,y:e.clientY,target:o?.(e.clientX,e.clientY)??null
})
}
},s=i=>{
if((!g||i.pointerId===g.pointerId)&&(!m.current||i.pointerId===m.current.pointerId)&&(m.current=null,t(),g)){
let t=o?.(i.clientX,i.clientY);
t&&e(g.slug,t),p.current=!0,setTimeout(()=>{
p.current=!1
},0),u(null)
}
},a=()=>{
m.current=null,t(),g&&(p.current=!0),u(null)
},r=e=>{
e.pointerId===(g?.pointerId??m.current?.pointerId)&&a()
},n=e=>{
"Escape"===e.key&&a()
};
return window.addEventListener("pointermove",i),window.addEventListener("pointerup",s),window.addEventListener("pointercancel",r),window.addEventListener("blur",a),window.addEventListener("keydown",n),()=>{
window.removeEventListener("pointermove",i),window.removeEventListener("pointerup",s),window.removeEventListener("pointercancel",r),window.removeEventListener("blur",a),window.removeEventListener("keydown",n)
}
},[g,d,e,o]);
let x=(0,s.useMemo)(()=>{
let e=a.trim().toLowerCase();
return e?l.Ep.filter(t=>t.name.toLowerCase().includes(e)||t.description.toLowerCase().includes(e)||t.slug.includes(e)):l.Ep
},[a]);
return(0,i.jsxs)("div",{
className:"flex min-h-0 flex-col",children:[(0,i.jsxs)("label",{
className:"flex h-9 items-center gap-2 rounded-lg bg-muted/60 px-3",children:[(0,i.jsx)(k.A,{
className:"h-3.5 w-3.5 shrink-0 text-neutral-400"
}),(0,i.jsx)("input",{
value:a,onChange:e=>r(e.target.value),placeholder:"Search tiles","aria-label":"Search tiles",className:"w-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none dark:text-white dark:placeholder:text-neutral-500"
})]
}),(0,i.jsxs)("div",{
className:"relative mt-2",children:[(0,i.jsxs)("ul",{
className:"scrollbar-thin flex max-h-[440px] flex-col gap-1 overflow-y-auto pb-8 pr-1",onMouseLeave:d,children:[0===x.length&&(0,i.jsx)("li",{
className:"px-3 py-6 text-center text-sm text-neutral-500",children:"No tiles match."
}),x.map(s=>{
let a=(t.get(s.slug)??0)>0;
return(0,i.jsx)("li",{
children:(0,i.jsxs)("button",{
type:"button",onClick:t=>{
p.current&&0!==t.detail||e(s.slug)
},onPointerDown:e=>{
p.current=!1,0===e.button&&"touch"!==e.pointerType&&o&&(m.current={
slug:s.slug,name:s.name,x:e.clientX,y:e.clientY,pointerId:e.pointerId,target:e.currentTarget
})
},onMouseEnter:e=>c({
slug:s.slug,name:s.name,description:s.description,rect:e.currentTarget.getBoundingClientRect()
}),onFocus:e=>c({
slug:s.slug,name:s.name,description:s.description,rect:e.currentTarget.getBoundingClientRect()
}),onBlur:d,className:(0,h.cn)("group flex w-full items-center gap-2.5 rounded-lg border border-border/60 px-2.5 py-2 text-left transition-colors select-none hover:border-border hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400",o?"cursor-grab active:cursor-grabbing":"cursor-pointer",a&&"opacity-50 hover:opacity-100"),children:[(0,i.jsxs)("span",{
className:"min-w-0 flex-1 leading-tight",children:[(0,i.jsx)("span",{
className:"flex items-center gap-1.5",children:(0,i.jsx)("span",{
className:"truncate text-[13px] font-medium text-neutral-900 dark:text-white",children:s.name
})
}),(0,i.jsx)("span",{
className:"block truncate text-[11px] text-neutral-500 dark:text-neutral-400",children:s.description
})]
}),(0,i.jsx)(S.A,{
className:"h-4 w-4 shrink-0 text-neutral-400 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
})]
})
},s.slug)
})]
}),(0,i.jsx)("div",{
"aria-hidden":"true",className:"pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-background to-transparent"
})]
}),g&&(0,H.createPortal)((0,i.jsx)("div",{
"aria-hidden":"true",className:(0,h.cn)("pointer-events-none fixed z-[80] -translate-x-1/2 -translate-y-1/2 rounded-lg px-3 py-1.5 text-xs font-medium shadow-xl transition-colors",g.target?"bg-neutral-900 text-white dark:bg-white dark:text-neutral-900":"bg-white text-neutral-700 ring-1 ring-neutral-200 dark:bg-neutral-900 dark:text-neutral-200 dark:ring-neutral-700"),style:{
left:g.x,top:g.y
},children:g.target?.replace?`Replace with ${
g.name
}`:g.target?`Add ${
g.name
}`:g.name
}),document.body),n&&!g&&(0,i.jsx)(T.A,{
target:n,onDismiss:d,components:A.FK,renderWidth:560,gap:28
})]
})
}function D({
layout:e,onChange:t,selectedId:o,onSelect:w,dense:x=!1,className:y,canvasSectionId:b
}){
let f=(0,s.useCallback)((e,t)=>(function(e,t,o){
for(let i of Array.from(document.querySelectorAll("iframe"))){
let s=i.getBoundingClientRect();
if(e<s.left||e>s.right||t<s.top||t>s.bottom)continue;
let a=i.contentDocument;
if(!a?.querySelector("[data-rb-grid],[data-rb-bento-drop]"))continue;
let r=a.elementFromPoint((e-s.left)*(i.clientWidth/s.width),(t-s.top)*(i.clientHeight/s.height));
if(o&&r?.closest("[data-rb-section]")?.dataset.rbSection!==o)break;
let n=r?.closest("[data-rb-tile]");
if(n?.dataset.rbTile)return{
replace:n.dataset.rbTile
};
let c=r?.closest("[data-rb-hole]"),l=Number(c?.dataset.rbHoleCol),d=Number(c?.dataset.rbHoleRow);
if(c&&l>0)return{
col:l,row:d>0?d:void 0
};
return{

}
}return null
})(e,t,b),[b]),N=(0,s.useMemo)(()=>(0,m.K9)(e).holes.length,[e]),P=e.placements.find(e=>e.id===o),H=e=>t((0,m.CN)(e)),k=(0,s.useMemo)(()=>{
let t=new Map;
for(let o of e.placements)t.set(o.slug,(t.get(o.slug)??0)+1);
return t
},[e.placements]),S=t=>{
H({
...e,placements:e.placements.filter(e=>e.id!==t)
}),o===t&&w(null)
},A=t=>H({
...e,placements:t.map(e=>{
let{
col:t,row:o,...i
}=e;
return void 0===t&&void 0===o?e:i
})
});
return(0,i.jsxs)("div",{
className:(0,h.cn)("flex flex-col",x?"gap-4":"gap-5",y),children:[(0,i.jsxs)("section",{
className:"flex flex-col gap-2.5",children:[(0,i.jsx)(q,{
children:"Desktop grid"
}),(0,i.jsxs)("div",{
className:"flex flex-wrap gap-2",children:[(0,i.jsx)(d.I,{
ariaLabel:"Desktop columns",className:"min-w-[148px] flex-1 [&>button]:flex-1",value:String(e.columns),onChange:t=>H({
...e,columns:Number(t)
}),options:u.F7.map(e=>({
value:String(e),label:`${
e
} col`
}))
}),(0,i.jsxs)("label",{
className:"flex h-8 cursor-pointer items-center gap-2 rounded-lg bg-muted/60 px-2.5 text-xs text-neutral-600 dark:text-neutral-300",children:[(0,i.jsx)(g.d,{
checked:e.dense,onCheckedChange:t=>H({
...e,dense:t
}),"aria-label":"Fill gaps automatically"
}),"Fill gaps"]
})]
}),(0,i.jsxs)("button",{
type:"button",onClick:()=>{
let t=(0,m.jM)(e);
t===e?(0,p.oR)("Nothing to tidy: no neighbour can grow into the gap"):H(t)
},disabled:0===N,className:"flex h-8 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-muted/60 px-3 text-xs font-medium text-neutral-800 transition-colors hover:bg-muted disabled:cursor-default disabled:opacity-50 dark:text-neutral-200",children:[(0,i.jsx)(a.A,{
className:"h-3.5 w-3.5"
}),0===N?"No gaps":`Tidy up \xb7 ${
N
} gap${
1===N?"":"s"
}`]
})]
}),P&&(0,i.jsxs)("section",{
className:"flex flex-col gap-2.5 rounded-xl border border-border bg-muted/30 p-3 [&_button]:cursor-pointer [&_button:disabled]:cursor-default",children:[(0,i.jsxs)("div",{
className:"flex items-start justify-between gap-2",children:[(0,i.jsxs)("div",{
className:"min-w-0",children:[(0,i.jsx)("p",{
className:"text-[11px] text-neutral-500",children:"Selected tile"
}),(0,i.jsx)("h3",{
className:"mt-0.5 truncate text-sm font-medium",children:(0,l.dY)(P.slug)?.name??P.slug
})]
}),(0,i.jsxs)("div",{
className:"flex shrink-0 gap-1",children:[(0,i.jsx)("button",{
type:"button",onClick:()=>{
if(!P||e.placements.length>=u.x$)return;
let t=(0,u.MR)(P.slug,P.span),o=e.placements.findIndex(e=>e.id===P.id),i=[...e.placements];
i.splice(o+1,0,t),H({
...e,placements:i
}),w(t.id)
},disabled:e.placements.length>=u.x$,"aria-label":"Duplicate selected tile",title:"Duplicate tile",className:"flex size-8 items-center justify-center rounded-md hover:bg-muted disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2",children:(0,i.jsx)(r.A,{
className:"size-3.5"
})
}),(0,i.jsx)("button",{
type:"button",onClick:()=>S(P.id),"aria-label":"Remove selected tile",title:"Remove tile",className:"flex size-8 items-center justify-center rounded-md text-neutral-500 hover:bg-muted hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2",children:(0,i.jsx)(n.A,{
className:"size-3.5"
})
})]
})]
}),(0,i.jsx)("div",{
role:"group","aria-label":"Tile size on desktop",className:(0,h.cn)("grid gap-1.5",2===e.columns?"grid-cols-2":"grid-cols-3"),children:u.Ld.filter(t=>(0,u.e7)(t)<=e.columns).map(t=>{
let o=(0,u.Ac)(P.span,e.columns)===t;
return(0,i.jsxs)("button",{
type:"button","aria-pressed":o,onClick:()=>{
P&&P.span!==t&&H({
...e,placements:e.placements.map(e=>e.id===P.id?{
id:e.id,slug:e.slug,span:t
}:e)
})
},className:(0,h.cn)("flex h-9 items-center justify-center gap-2 rounded-lg text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",o?"bg-neutral-900 text-white dark:bg-white dark:text-neutral-900":"bg-muted/60 text-neutral-600 hover:bg-muted dark:text-neutral-300"),children:[(0,i.jsx)(v.J8,{
span:t,active:o
}),v.aO[t]]
},t)
})
}),(0,i.jsx)("p",{
className:"text-[11px] leading-relaxed text-neutral-500",children:"Desktop size. Tiles stack automatically on smaller screens."
}),void 0!==P.col&&(0,i.jsxs)("button",{
type:"button",onClick:()=>H({
...e,placements:e.placements.map(e=>e.id===P.id?{
id:e.id,slug:e.slug,span:e.span
}:e)
}),className:"flex h-8 items-center justify-center gap-1.5 rounded-lg bg-muted/60 text-xs hover:bg-muted",children:[(0,i.jsx)(c.A,{
className:"size-3.5"
}),"Return to automatic placement"]
})]
}),(0,i.jsxs)("section",{
className:"flex min-h-0 flex-col gap-2",children:[(0,i.jsx)(q,{
children:"Tiles"
}),(0,i.jsx)(I,{
onAdd:(t,o)=>{
if(o?.replace){
let i=e.placements.find(e=>e.id===o.replace);
if(i){
H({
...e,placements:e.placements.map(e=>e.id===i.id?{
...e,slug:t
}:e)
}),w(i.id);
return
}
}if(e.placements.length>=u.x$)return void p.oR.error(`A grid holds at most ${
u.x$
} tiles`);
let i=(0,u.MR)(t,"1x1");
o?.col&&(i.col=o.col,o.row&&o.row<=u.dl&&(i.row=o.row)),H({
...e,placements:[...e.placements,i]
}),w(i.id)
},placedCount:k,resolveDrop:f
})]
}),(0,i.jsxs)("section",{
className:"flex flex-col gap-2",children:[(0,i.jsxs)(q,{
children:["Order",(0,i.jsx)("span",{
className:"tabular-nums text-neutral-400",children:e.placements.length
})]
}),(0,i.jsx)(F,{
placements:e.placements,selectedId:o,onSelect:w,onReorder:A,onMove:(t,o)=>{
let i=e.placements.findIndex(e=>e.id===t),s=i+o;
if(-1===i||s<0||s>=e.placements.length)return;
let a=[...e.placements],[r]=a.splice(i,1);
a.splice(s,0,r),A(a)
},onRemove:S
})]
})]
})
}function q({
children:e
}){
return(0,i.jsx)("h3",{
className:"flex items-center gap-1.5 px-1 text-[11px] font-medium uppercase tracking-wider text-neutral-400",children:e
})
}
},