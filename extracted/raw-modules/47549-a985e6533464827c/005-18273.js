18273:(e,t,o)=>{
o.d(t,{
J8:()=>h,Of:()=>w,aO:()=>m
});
var i=o(95155),s=o(12115),a=o(18210),r=o(11246),n=o(61509),c=o(22922),l=o(55896),d=o(41794),g=o(56973),u=o(90650);
let m={
"1x1":"1 \xd7 1","2x1":"2 \xd7 1","3x1":"3 \xd7 1","1x2":"1 \xd7 2","2x2":"2 \xd7 2","3x2":"3 \xd7 2"
};
function h({
span:e,active:t
}){
let o=(0,d.e7)(e),s=(0,d.Q7)(e);
return(0,i.jsx)("span",{
"aria-hidden":"true",className:"grid grid-cols-3 grid-rows-2 gap-px",style:{
width:15,height:10
},children:Array.from({
length:6
},(e,a)=>{
let r=a%3<o&&Math.floor(a/3)<s;
return(0,i.jsx)("span",{
className:(0,u.cn)("rounded-[1px]",r?t?"bg-white dark:bg-neutral-900":"bg-neutral-700 dark:bg-neutral-200":t?"bg-white/30 dark:bg-neutral-900/30":"bg-neutral-300 dark:bg-neutral-700")
},a)
})
})
}function p({
label:e,className:t,onPointerDown:o
}){
return(0,i.jsx)("button",{
type:"button","data-rb-handle":"","aria-label":e,onPointerDown:o,className:(0,u.cn)("absolute z-20 touch-none rounded-full bg-neutral-900 ring-2 ring-white dark:bg-white dark:ring-neutral-950",t)
})
}function w({
layout:e,onChange:t,selectedId:o,onSelect:w,withShell:x=!0,emptyState:y,onUndo:b,onRedo:f
}){
let N=(0,s.useRef)(null),[v,F]=(0,s.useState)(null),[P,H]=(0,s.useState)(null),[k,S]=(0,s.useState)(null),A=(0,s.useRef)(null),T=k??e,I=(0,s.useRef)(!1),[D,q]=(0,s.useState)(1280),M=(0,s.useRef)(null);
(0,s.useEffect)(()=>{
let e=N.current;
if(!e)return;
let t=e.ownerDocument.defaultView??window,o=()=>q(t.innerWidth),i=new ResizeObserver(o);
return o(),i.observe(e),t.addEventListener("resize",o),()=>{
t.removeEventListener("resize",o),i.disconnect()
}
},[]);
let O=(0,s.useMemo)(()=>(0,g.SU)(D,T.columns),[D,T.columns]),C=(0,s.useMemo)(()=>(0,g.K9)(T,O),[T,O]),B=Math.min(3,O.columns),j=()=>N.current?.querySelector("[data-rb-grid]")??null,E=()=>{
let e=j();
return e?[...e.querySelectorAll("[data-rb-tile]")].map(e=>({
id:e.dataset.rbTile,rect:e.getBoundingClientRect()
})):[]
},_=(0,s.useCallback)((e,t)=>{
if(0!==t.button||v||P)return;
let o=t.target;
o.closest("[data-rb-handle]")||o.closest("[data-rb-toolbar]")&&!o.closest("[data-rb-drag-handle]")||(w(e.id),!o.closest("[data-rb-drag-handle]")&&("touch"===t.pointerType||o.closest("button,a,input,textarea,select,[contenteditable],[role='slider'],[role='button'],[role='tab']"))||(t.preventDefault(),M.current={
id:e.id,x:t.clientX,y:t.clientY,pointerId:t.pointerId
}))
},[w,v,P]),R=(e,t,o)=>{
let i=N.current,s=i?.ownerDocument.elementFromPoint(e,t);
if(!s||!i?.contains(s))return null;
let a=s?.closest("[data-rb-tile]");
if(a&&a.dataset.rbTile&&a.dataset.rbTile!==o)return{
kind:"tile",id:a.dataset.rbTile
};
let r=s?.closest("[data-rb-hole]");
if(r){
let e=r.hasAttribute("data-rb-next-row")?"next-row":"hole",t=Number(r.dataset.rbHoleCol),o=Number(r.dataset.rbHoleRow);
return Number.isFinite(t)&&t>0?{
kind:e,col:t,row:o
}:{
kind:e
}
}return null
},L=e=>{
M.current?.pointerId===e.pointerId&&(M.current=null)
};
(0,s.useEffect)(()=>{
if(!v&&!P)return;
let o=N.current?.ownerDocument;
if(!o)return;
let i=t=>{
if(t.pointerId===(P?.pointerId??v?.pointerId)){
if(t.preventDefault(),P){
let o=((j()?.getBoundingClientRect().width??0)-l.wP*(O.columns-1))/O.columns,i=(t.clientX-P.startX)*P.signX,s=(t.clientY-P.startY)*P.signY,a=P.startCols,r=P.startRows;
"y"!==P.axis&&(a=Math.round((P.startWidth+i+l.wP)/(o+l.wP))),"x"!==P.axis&&O.rowSpans&&(r=Math.round((P.startHeight+s+l.wP)/(l.mu+l.wP))),a=Math.max(1,Math.min(B,a)),r=Math.max(1,Math.min(2,r));
let n=e.placements.find(e=>e.id===P.id);
if(!n)return;
let c=(e,t)=>({
col:P.signX<0?P.startCol+P.startCols-e:P.startCol,row:P.signY<0?P.startRow+P.startRows-t:P.startRow
}),u=[[a,r],[a,P.startRows],[P.startCols,r]],m=null;
for(let[t,o]of u){
let i=(0,d.Z9)(t,o),{
col:s,row:a
}=c(t,o);
if(!(s<0)&&!(a<0)&&!(s+t>O.columns)&&(!O.rowSpans||(0,g.LD)(e,s,a,i,P.id)===i)){
m={
span:i,col:s,row:a
};
break
}
}if(!m)return;
let h={
...n,span:m.span
};
if(delete h.col,delete h.row,O.rowSpans){
let t=(0,g.K9)({
...e,placements:e.placements.map(e=>e.id===P.id?h:e)
},O).cells.find(e=>e.id===P.id);
(!t||t.col!==m.col||t.row!==m.row)&&m.row+1<=d.dl&&(h={
...h,col:m.col+1,row:m.row+1
})
}let p=T.placements.find(e=>e.id===P.id);
if(p?.span!==h.span||p?.col!==h.col||p?.row!==h.row){
let t=(0,g.CN)({
...e,placements:e.placements.map(e=>e.id===P.id?h:e)
});
A.current=t,S(t)
}return
}if(v){
let e=N.current?.getBoundingClientRect(),o=R(t.clientX,t.clientY,v.id);
F({
...v,x:t.clientX-(e?.left??0)-v.offsetX,y:t.clientY-(e?.top??0)-v.offsetY,over:o
})
}
}
},s=(o,i)=>{
let s=P?.pointerId??v?.pointerId;
if(i&&i.pointerId!==s)return;
let a=A.current,r=v&&i?R(i.clientX,i.clientY,v.id):v?.over,n=N.current;
if(void 0!==s&&n?.hasPointerCapture(s)&&n.releasePointerCapture(s),P&&!o&&a&&JSON.stringify(a)!==JSON.stringify(e)&&t(a),A.current=null,o){
F(null),H(null),S(null);
return
}if(v&&r){
let e=T.placements.findIndex(e=>e.id===v.id);
if(-1!==e){
let o=[...T.placements];
if("tile"===r.kind){
let t=o.findIndex(e=>e.id===r.id);
if(-1!==t){
let i={
...o[e]
},s={
...o[t]
};
delete i.col,delete i.row,delete s.col,delete s.row,o[e]=s,o[t]=i
}
}else{
let[t]=o.splice(e,1),i={
...t
};
r.col&&O.rowSpans?(i.col=r.col,r.row&&r.row<=d.dl?(i.row=r.row,i.span=(0,g.LD)(T,r.col-1,r.row-1,t.span,t.id)):delete i.row):(delete i.col,delete i.row),o.push(i)
}t((0,g.CN)({
...T,placements:o
}))
}
}F(null),H(null),S(null)
},a=e=>s(!1,e),r=e=>s(!0,e),n=()=>s(!0),c=e=>{
"Escape"===e.key&&(e.preventDefault(),e.stopImmediatePropagation(),s(!0))
};
return o.addEventListener("pointermove",i),o.addEventListener("pointerup",a),o.addEventListener("pointercancel",r),o.addEventListener("keydown",c,!0),o.defaultView?.addEventListener("blur",n),()=>{
o.removeEventListener("pointermove",i),o.removeEventListener("pointerup",a),o.removeEventListener("pointercancel",r),o.removeEventListener("keydown",c,!0),o.defaultView?.removeEventListener("blur",n)
}
},[v,P,T,e,k,O,B,t]);
let z=(e,t,o,i=1,s=1)=>{
if(0!==o.button||v||P)return;
o.stopPropagation(),o.preventDefault();
let a=E().find(t=>t.id===e.id)?.rect;
if(!a)return;
let r=(0,d.Ac)(e.span,T.columns),n=C.cells.find(t=>t.id===e.id);
n&&(w(e.id),N.current?.setPointerCapture(o.pointerId),H({
id:e.id,pointerId:o.pointerId,axis:t,signX:i,signY:s,startX:o.clientX,startY:o.clientY,startWidth:a.width,startHeight:a.height,startCols:Math.min((0,d.e7)(r),B),startRows:O.rowSpans?(0,d.Q7)(r):1,startCol:n.col,startRow:n.row
}))
};
(0,s.useEffect)(()=>{
let i=N.current?.ownerDocument;
if(!i)return;
let s=i=>{
if(i.defaultPrevented||i.isComposing||v||P)return;
let s=i.target;
if(s?.closest("input,textarea,select,[contenteditable],[role='slider'],[role='dialog']"))return;
let a=i.key.toLowerCase();
if((i.metaKey||i.ctrlKey)&&("z"===a||"y"===a)){
let e="y"===a||i.shiftKey?f:b;
e&&(i.preventDefault(),e())
}else o&&("Delete"===i.key||"Backspace"===i.key)?(i.preventDefault(),t((0,g.CN)({
...e,placements:e.placements.filter(e=>e.id!==o)
})),w(null)):"Escape"===i.key&&o&&(i.preventDefault(),w(null))
},a=e=>{
M.current?.pointerId===e.pointerId&&(M.current=null)
};
return i.addEventListener("keydown",s),i.addEventListener("pointerup",a),i.addEventListener("pointercancel",a),()=>{
i.removeEventListener("keydown",s),i.removeEventListener("pointerup",a),i.removeEventListener("pointercancel",a)
}
},[e,o,t,w,b,f,v,P]);
let W=null!==v,$=null!==P,Q=C.holes.map((e,t)=>(0,i.jsx)("div",{
"aria-hidden":0!==t,"data-rb-hole":"","data-rb-hole-col":O.rowSpans?e.col+1:void 0,"data-rb-hole-row":O.rowSpans?e.row+1:void 0,style:{
gridColumnStart:e.col+1,gridRowStart:e.row+1
},className:(0,u.cn)("flex min-h-[380px] items-center justify-center rounded-3xl bg-neutral-100/70 transition-[box-shadow] dark:bg-neutral-800/40",v?.over?.kind==="hole"&&v.over.col===e.col+1&&v.over.row===e.row+1&&"shadow-[0_0_0_2px_rgb(23_23_23)] dark:shadow-[0_0_0_2px_rgb(255_255_255)]"),children:(0,i.jsx)("span",{
className:"select-none text-xs text-neutral-300 dark:text-neutral-600",children:"Empty"
})
},`hole-${
e.col
}-${
e.row
}`)),Y=T.placements.length>0&&(!O.rowSpans||C.rows<d.dl)?(0,i.jsx)("div",{
"data-rb-hole":"","data-rb-next-row":"","data-rb-hole-col":O.rowSpans?1:void 0,"data-rb-hole-row":O.rowSpans?C.rows+1:void 0,className:(0,u.cn)("mt-4 flex h-12 items-center justify-center rounded-xl border border-dashed border-neutral-200 text-[11px] transition-[background-color,box-shadow,color] dark:border-neutral-800",W?"bg-neutral-100 text-neutral-500 dark:bg-neutral-800/60 dark:text-neutral-400":"text-neutral-400 dark:text-neutral-500",W&&1===T.placements.length&&"invisible",v?.over?.kind==="next-row"&&"shadow-[0_0_0_2px_rgb(23_23_23)] dark:shadow-[0_0_0_2px_rgb(255_255_255)]"),children:O.rowSpans?"Drop here to start a new row":W?"Drop here to reorder to the end":"Drop here to add a tile"
}):null,X=0===T.placements.length&&y?(0,i.jsx)("div",{
"data-rb-hole":"",className:"col-span-full flex min-h-[380px] items-center justify-center rounded-3xl bg-neutral-100/70 dark:bg-neutral-800/40",children:y
}):Q,K=v?T.placements.find(e=>e.id===v.id):null;
return(0,i.jsxs)("div",{
ref:N,"data-rb-generated":"",className:(0,u.cn)("relative select-none [&_a]:pointer-events-none [&_img]:pointer-events-none",W&&"cursor-grabbing",$&&P?.axis==="x"&&"cursor-ew-resize",$&&P?.axis==="y"&&"cursor-ns-resize",$&&P?.axis==="xy"&&"cursor-nwse-resize"),onPointerMove:e=>{
let t=M.current;
if(!t||v||P||t.pointerId!==e.pointerId)return;
if(1!==e.buttons){
M.current=null;
return
}if(6>Math.hypot(e.clientX-t.x,e.clientY-t.y))return;
let o=E().find(e=>e.id===t.id)?.rect;
if(!o)return;
M.current=null,I.current=!0,N.current?.setPointerCapture(t.pointerId);
let i=N.current?.getBoundingClientRect(),s=t.x-o.left,a=t.y-o.top;
F({
id:t.id,pointerId:t.pointerId,offsetX:s,offsetY:a,width:o.width,height:o.height,x:e.clientX-(i?.left??0)-s,y:e.clientY-(i?.top??0)-a,over:null
})
},onPointerUp:L,onPointerCancel:L,onPointerDownCapture:()=>{
I.current=!1
},onClickCapture:e=>{
I.current&&0!==e.detail&&(e.preventDefault(),e.stopPropagation(),I.current=!1)
},onDragStart:e=>e.preventDefault(),children:[(0,i.jsx)(c.D,{
layout:T,bare:!x,animateLayout:!0,renderChrome:e=>{
let s=e.id===o,c=v?.id===e.id,l=v?.over?.kind==="tile"&&v.over.id===e.id,h=s&&!W,x=(0,n.dY)(e.slug)?.name??e.slug;
return(0,i.jsxs)(i.Fragment,{
children:[(W||$)&&(0,i.jsx)("div",{
"aria-hidden":"true",className:"absolute inset-0 z-10"
}),(0,i.jsx)("div",{
"aria-hidden":"true",className:(0,u.cn)("pointer-events-none absolute inset-0 z-10 rounded-3xl transition-[box-shadow,background-color] duration-150",l?"shadow-[0_0_0_2px_rgb(23_23_23)] dark:shadow-[0_0_0_2px_rgb(255_255_255)] bg-neutral-900/5 dark:bg-white/5":s&&!W?"shadow-[0_0_0_1.5px_rgb(23_23_23),0_0_0_5px_rgb(23_23_23/0.08)] dark:shadow-[0_0_0_1.5px_rgb(255_255_255),0_0_0_5px_rgb(255_255_255/0.1)]":!W&&"group-hover/tile:shadow-[0_0_0_1.5px_rgb(23_23_23/0.25)] dark:group-hover/tile:shadow-[0_0_0_1.5px_rgb(255_255_255/0.3)]",c&&"bg-neutral-200/60 dark:bg-neutral-800/70")
}),s&&!W&&(0,i.jsxs)("div",{
role:"toolbar","aria-label":`${
x
} options`,"data-rb-toolbar":"",className:"absolute left-1/2 top-3 z-20 flex max-w-[calc(100%-24px)] -translate-x-1/2 items-center gap-0.5 rounded-lg bg-neutral-900 p-1 pl-2 text-white shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4)] dark:bg-white dark:text-neutral-900",children:[(0,i.jsxs)("span",{
"data-rb-drag-handle":"",className:"flex min-w-0 touch-none cursor-grab items-center gap-1.5 pr-1.5 text-[11px] font-medium active:cursor-grabbing",title:"Drag to move",children:[(0,i.jsx)(a.A,{
className:"h-3.5 w-3.5 opacity-50"
}),(0,i.jsx)("span",{
className:"truncate",children:x
}),(0,i.jsx)("span",{
className:"shrink-0 whitespace-nowrap tabular-nums opacity-60",children:m[(0,d.Ac)(e.span,T.columns)]
})]
}),(0,i.jsx)("button",{
type:"button","aria-label":`Remove ${
x
}`,title:"Remove",onClick:()=>{
var i;
return i=e.id,void(t((0,g.CN)({
...T,placements:T.placements.filter(e=>e.id!==i)
})),o===i&&w(null))
},className:"flex h-6 w-6 cursor-pointer items-center justify-center rounded-md opacity-70 transition-opacity hover:opacity-100",children:(0,i.jsx)(r.A,{
className:"h-3.5 w-3.5"
})
})]
}),h&&(0,i.jsxs)(i.Fragment,{
children:[(0,i.jsx)(p,{
label:"Resize width",className:"-right-1 top-1/2 h-10 w-2 -translate-y-1/2 cursor-ew-resize",onPointerDown:t=>z(e,"x",t,1,1)
}),(0,i.jsx)(p,{
label:"Resize width",className:"-left-1 top-1/2 h-10 w-2 -translate-y-1/2 cursor-ew-resize",onPointerDown:t=>z(e,"x",t,-1,1)
}),O.rowSpans&&(0,i.jsxs)(i.Fragment,{
children:[(0,i.jsx)(p,{
label:"Resize height",className:"-bottom-1 left-1/2 h-2 w-10 -translate-x-1/2 cursor-ns-resize",onPointerDown:t=>z(e,"y",t,1,1)
}),(0,i.jsx)(p,{
label:"Resize height",className:"-top-1 left-1/2 h-2 w-10 -translate-x-1/2 cursor-ns-resize",onPointerDown:t=>z(e,"y",t,1,-1)
}),(0,i.jsx)(p,{
label:"Resize",className:"-bottom-1 -right-1 h-3.5 w-3.5 cursor-nwse-resize",onPointerDown:t=>z(e,"xy",t,1,1)
}),(0,i.jsx)(p,{
label:"Resize",className:"-left-1 -top-1 h-3.5 w-3.5 cursor-nwse-resize",onPointerDown:t=>z(e,"xy",t,-1,-1)
}),(0,i.jsx)(p,{
label:"Resize",className:"-right-1 -top-1 h-3.5 w-3.5 cursor-nesw-resize",onPointerDown:t=>z(e,"xy",t,1,-1)
}),(0,i.jsx)(p,{
label:"Resize",className:"-bottom-1 -left-1 h-3.5 w-3.5 cursor-nesw-resize",onPointerDown:t=>z(e,"xy",t,-1,1)
})]
})]
})]
})
},onPlacementPointerDown:_,wrapperStyle:e=>v?.id===e.id?{
opacity:.35
}:void 0,extras:X
}),Y,v&&K&&(0,i.jsx)("div",{
"aria-hidden":"true",className:"pointer-events-none absolute z-50 flex items-center justify-center rounded-3xl bg-white/55 shadow-[0_0_0_1.5px_rgb(23_23_23),0_24px_60px_-20px_rgba(0,0,0,0.45)] backdrop-blur-[2px] dark:bg-neutral-900/55 dark:shadow-[0_0_0_1.5px_rgb(255_255_255),0_24px_60px_-20px_rgba(0,0,0,0.6)]",style:{
left:v.x,top:v.y,width:v.width,height:v.height
},children:(0,i.jsxs)("span",{
className:"flex items-center gap-2 rounded-lg bg-neutral-900 px-2.5 py-1.5 text-xs font-medium text-white dark:bg-white dark:text-neutral-900",children:[(0,i.jsx)(h,{
span:K.span,active:!0
}),(0,n.dY)(K.slug)?.name??K.slug]
})
})]
})
}
},