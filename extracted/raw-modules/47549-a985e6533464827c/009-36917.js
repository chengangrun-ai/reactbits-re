36917:(e,t,o)=>{
o.d(t,{
A:()=>d
});
var i=o(95155),s=o(12115),a=o(47650),r=o(45828),n=o(30084),c=o(9358);
let l=300/440;
function d({
target:e,onDismiss:t,components:o=r.ht,renderWidth:n=1280,gap:c=12
}){
let d=o[e.slug];
(0,s.useEffect)(()=>(window.addEventListener("resize",t),()=>window.removeEventListener("resize",t)),[t]);
let u=(0,s.useMemo)(()=>{
let t,o=window.innerWidth;
if(o<1024)return null;
let i={
width:t=Math.min(440,o-24),height:Math.round(t*l),scale:t/n
},s=Math.min(Math.max(12,e.rect.top+e.rect.height/2-i.height/2),window.innerHeight-i.height-12),a=e.rect.right+c,r=a+i.width<=o-12?a:Math.max(12,e.rect.left-i.width-c);
return{
...i,top:s,left:r
}
},[e.rect,n,c]);
return d&&u?(0,a.createPortal)((0,i.jsxs)("div",{
className:"pointer-events-none fixed z-[70] overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-2xl shadow-neutral-950/10 dark:border-neutral-700 dark:bg-neutral-950 dark:shadow-black/40",style:{
top:u.top,left:u.left,width:u.width,height:u.height
},"aria-hidden":"true",children:[(0,i.jsx)(g,{
width:n,height:u.height,scale:u.scale,children:(0,i.jsx)(d,{

})
}),(0,i.jsxs)("div",{
className:"absolute inset-x-0 bottom-0 border-t border-neutral-200/80 bg-white/95 px-3 py-2 backdrop-blur-sm dark:border-neutral-700/80 dark:bg-neutral-950/95",children:[(0,i.jsx)("p",{
className:"truncate text-xs font-medium text-neutral-900 dark:text-neutral-100",children:e.name
}),(0,i.jsx)("p",{
className:"truncate text-[11px] text-neutral-500 dark:text-neutral-400",children:e.description
})]
})]
}),document.body):null
}function g({
children:e,width:t,height:o,scale:r
}){
let l=(0,s.useRef)(null),[d,g]=(0,s.useState)(null),[u,m]=(0,s.useState)(!1);
return(0,s.useEffect)(()=>{
let e,t,o=l.current;
if(!o)return;
let i=o.contentDocument||o.contentWindow?.document;
if(!i)return;
i.open(),i.write((0,c.B8)({
dark:document.documentElement.classList.contains("dark"),mode:"preview"
})),i.close();
let s=0,a=()=>{
let o=i.getElementById("composed-root");
if(!o){
s=requestAnimationFrame(a);
return
}g(o),t=(0,n.I)(i,o),(e=new MutationObserver(()=>{
o.childElementCount>0&&(m(!0),e?.disconnect())
})).observe(o,{
childList:!0
})
};
return s=requestAnimationFrame(a),()=>{
cancelAnimationFrame(s),e?.disconnect(),t?.disconnect()
}
},[]),(0,i.jsxs)(i.Fragment,{
children:[!u&&(0,i.jsx)("div",{
className:"absolute inset-0 flex animate-pulse items-center justify-center bg-neutral-50 dark:bg-neutral-900",children:(0,i.jsx)("span",{
className:"text-xs text-neutral-400",children:"Loading preview…"
})
}),(0,i.jsx)("iframe",{
ref:l,title:"",tabIndex:-1,scrolling:"no",className:"border-0 bg-white dark:bg-neutral-950",style:{
width:t,height:o/r,transform:`scale(${
r
})`,transformOrigin:"top left"
},children:d&&(0,a.createPortal)(e,d)
})]
})
}
},