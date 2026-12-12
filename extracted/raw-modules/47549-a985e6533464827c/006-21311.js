21311:(e,t,o)=>{
o.d(t,{
g:()=>n
});
var i=o(95155),s=o(12115),a=o(47650),r=o(9358);
function n({
width:e,constrainWidth:t=!0,children:o,onDocumentReady:n
}){
let c=(0,s.useRef)(null),[l,d]=(0,s.useState)(null),[g,u]=(0,s.useState)(null);
return(0,s.useEffect)(()=>{
let e=c.current;
if(!e)return;
let t=e.contentDocument||e.contentWindow?.document;
if(!t)return;
t.open(),t.write((0,r.B8)({
dark:document.documentElement.classList.contains("dark"),mode:"canvas"
})),t.close();
let o=0,i=()=>{
let e=t.getElementById("composed-root");
e?(d(e),u(t),n?.(t)):o=requestAnimationFrame(i)
};
return o=requestAnimationFrame(i),()=>cancelAnimationFrame(o)
},[]),(0,s.useEffect)(()=>{
if(g)return(0,r.oL)(g)
},[g]),(0,s.useEffect)(()=>{
if(!g)return;
let e=()=>{
g.documentElement.classList.toggle("dark",document.documentElement.classList.contains("dark"))
};
e();
let t=new MutationObserver(e);
return t.observe(document.documentElement,{
attributes:!0,attributeFilter:["class"]
}),()=>t.disconnect()
},[g]),(0,i.jsx)("iframe",{
ref:c,title:"Landing page preview",className:"mx-auto h-full shrink-0 border-0 bg-white transition-[width] duration-300 ease-out motion-reduce:transition-none dark:bg-neutral-950",style:{
width:e?`${
e
}px`:"100%",maxWidth:t?"100%":void 0
},children:l&&(0,a.createPortal)(o,l)
})
}
},