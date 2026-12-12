18340:(e,t,a)=>{
a.d(t,{
H:()=>$
});
var r=a(95155),n=a(30503),l=a(12115),s=a(3077),i=a.n(s),o=a(39318),d=a(38949),c=a(26534),u=a(81779),x=a(55019),h=a(10236),p=a(52407),m=a(79901),b=a(47199),f=a(27382),g=a(30084),w=a(24009),k=a(43408),v=a(89523),y=a(67347),j=a(90650),N=a(88059);
let _="reactbits-block-view-mode";
function P({
mode:e,onChange:t
}){
let a=[{
value:"list",label:"List",icon:d.A
},{
value:"grid",label:"Grid",icon:c.A
}];
return(0,r.jsx)("div",{
role:"radiogroup","aria-label":"Display mode",className:"inline-flex items-center gap-1 p-1 rounded-lg border border-border/50 bg-muted/40 h-10 shrink-0",children:a.map(a=>{
let n=a.icon,l=e===a.value;
return(0,r.jsxs)("button",{
type:"button",role:"radio","aria-checked":l,onClick:()=>t(a.value),title:`${
a.label
} view`,className:(0,j.cn)("inline-flex items-center gap-1.5 px-3 h-8 text-xs font-medium rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring whitespace-nowrap",l?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"),children:[(0,r.jsx)(n,{
className:"w-3.5 h-3.5"
}),(0,r.jsx)("span",{
className:"hidden sm:inline",children:a.label
})]
},a.value)
})
})
}function S({
entry:e,component:t,minHeight:a,pending:n
}){
let s=(0,l.useRef)(null),i=(0,l.useRef)(null),[o,d]=(0,l.useState)({
width:0,height:0
}),c=(0,v.ic)(e.slug);
(0,l.useEffect)(()=>{
let e=s.current;
if(!e)return;
let t=()=>{
let t=e.getBoundingClientRect();
t.width>0&&d({
width:t.width,height:t.height
})
};
t();
let a=new ResizeObserver(t);
return a.observe(e),()=>a.disconnect()
},[]);
let u=(0,l.useCallback)(e=>{
i.current?.disconnect(),i.current=e?(0,g.I)(document,e):null
},[]);
(0,l.useEffect)(()=>()=>i.current?.disconnect(),[]);
let x=Math.min(Math.max(o.width-24,0)/1280,Math.max(o.height-24,0)/a),h=(o.width-1280*x)/2,p=(o.height-a*x)/2;
return(0,r.jsxs)("div",{
ref:s,className:"relative w-full aspect-[16/10] overflow-hidden rounded-lg bg-white dark:bg-neutral-950 border border-neutral-200/60 dark:border-neutral-800/60",children:[c&&(0,r.jsx)(k.kQ,{
kind:c,slug:e.slug,title:e.slug
}),o.width>0&&!n&&(0,r.jsx)(f.LazyBlock,{
minHeight:o.height,rootMargin:400,children:(0,r.jsx)("div",{
ref:u,"aria-hidden":"true",className:(0,j.cn)("block-scale-preview pointer-events-none select-none absolute origin-top-left","app-ui"===c&&"rb-theme-scope"),style:{
left:h,top:p,width:1280,height:a,transform:`scale(${
x
})`
},children:(0,r.jsx)(t,{

})
})
})]
})
}function $({
entries:e
}){
return(0,r.jsx)(l.Suspense,{
fallback:null,children:(0,r.jsx)(A,{
entries:e
})
})
}function A({
entries:e
}){
let{
getItemInfo:t,getCode:a
}=(0,y.D)(),s=t(),d=(0,m.useSortOrder)(),c=(0,o.usePathname)(),g=(0,o.useSearchParams)(),k=(0,w.CT)((0,w.Z3)(c)),[j,$]=(0,l.useState)("grid");
(0,l.useEffect)(()=>{
try{
let e=localStorage.getItem(_);
("grid"===e||"list"===e)&&$(e)
}catch{

}
},[]);
let A=(0,l.useMemo)(()=>"latest"===d?[...e].reverse():e,[e,d]),I=(0,l.useMemo)(()=>{
let e=new Map;
for(let t of s?.variants??[])e.set(t.slug,t);
return e
},[s]);
return(0,r.jsxs)("div",{
children:[(0,r.jsx)(m.ComponentHeader,{
actions:(0,r.jsx)(P,{
mode:j,onChange:e=>{
$(e);
try{
localStorage.setItem(_,e)
}catch{

}
}
})
}),"grid"===j?(0,r.jsx)("div",{
className:"grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4",children:A.map(e=>{
let t=I.get(e.slug);
return(0,r.jsxs)(i(),{
href:(0,N.z3)(`${
c
}/${
e.slug
}?variantSort=${
d
}`,g),className:"group flex flex-col rounded-xl border bg-muted/50 p-1 transition-all hover:border-foreground/20 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",children:[(0,r.jsx)(S,{
entry:e,component:k.components?.[e.slug]??e.component,minHeight:k.heights?.[e.slug]??e.minHeight,pending:k.pending
}),(0,r.jsxs)("div",{
className:"flex items-start justify-between gap-2 p-3 pb-2",children:[(0,r.jsxs)("div",{
className:"min-w-0",children:[(0,r.jsxs)("div",{
className:"flex items-center gap-2",children:[(0,r.jsx)("span",{
className:"text-sm font-medium tracking-tight",children:e.slug
}),t?.isNew&&(0,r.jsx)(n.Q7,{

})]
}),t?.description&&(0,r.jsx)("p",{
className:"text-xs text-muted-foreground line-clamp-1 mt-0.5",children:t.description
})]
}),(0,r.jsx)(u.A,{
className:"h-4 w-4 shrink-0 mt-0.5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
})]
})]
},e.slug)
})
}):(0,r.jsx)("div",{
children:A.map(e=>{
let t=I.get(e.slug),n=k.installSlug(e.slug),l=a(n),s=k.components?.[e.slug]??e.component,i=k.heights?.[e.slug]??e.minHeight,o=(0,v.ic)(e.slug);
return(0,r.jsx)("div",{
className:"mb-24 last:mb-0",children:(0,r.jsxs)(x.TabsLayout,{
onCodeTabClick:l.fetch,children:[(0,r.jsx)(b.u,{
slug:e.slug,installSlug:n,description:t?.description,isNew:t?.isNew,href:(0,N.z3)(`${
c
}/${
e.slug
}?variantSort=${
d
}`,g)
}),(0,r.jsx)(x.PreviewTab,{
children:(0,r.jsx)(f.LazyBlock,{
minHeight:i,rootMargin:300,children:(0,r.jsx)(h.PreviewContainer,{
minHeight:i,enableResponsive:!0,obfuscateClasses:!0,appUiTheme:"app-ui"===o,saveItem:o?{
kind:o,slug:e.slug
}:void 0,children:k.pending?null:(0,r.jsx)(s,{

})
})
})
}),(0,r.jsx)(x.CodeTab,{
children:(0,r.jsx)(p.CodeExample,{
codeObject:l.code??{

},variantSlug:e.slug,codeSlug:n
})
})]
})
},e.slug)
})
})]
})
}
},