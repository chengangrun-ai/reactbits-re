(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[3560],{
30503:(e,a,l)=>{
"use strict";
l.d(a,{
Q7:()=>n,qR:()=>o,uF:()=>d});
var s=l(95155),r=l(90650);
let t="inline-flex items-center shrink-0 px-1.5 py-0.5 rounded-[5px] border border-border/60 bg-background/95 backdrop-blur-sm text-[10px] font-medium tracking-tight leading-none";
function n({
count:e,className:a}){
return(0,s.jsx)("span",{
className:(0,r.cn)(t,"text-foreground",a),children:null!=e?`${
e} New`:"New"})}function d({
className:e}){
return(0,s.jsx)("span",{
className:(0,r.cn)(t,"text-emerald-700 dark:text-emerald-400",e),children:"Free"})}function o({
className:e}){
return(0,s.jsx)("span",{
className:(0,r.cn)(t,"text-amber-700 dark:text-amber-400",e),children:"Beta"})}},37061:(e,a,l)=>{
Promise.resolve().then(l.bind(l,79754))},49990:(e,a,l)=>{
"use strict";
l.d(a,{
A:()=>s});
let s=(0,l(1604).A)("lock",[["rect",{
width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{
d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]])},79754:(e,a,l)=>{
"use strict";
l.r(a),l.d(a,{
default:()=>N});
var s=l(95155),r=l(30503),t=l(18543),n=l(56268),d=l(12115),o=l(5597),i=l(87277),c=l(49990),m=l(97169),u=l(65953),x=l(31823),h=l(3077),p=l.n(h),g=l(58397),b=l(90650),f=l(43408),w=l(2633);
let j=new Set(["shader-template","wireframe-template"]),v=[{
value:"newest",label:"Newest"},{
value:"az",label:"A–Z"},{
value:"za",label:"Z–A"}];
function N(){
let{
hasAccess:e,canAccessComponent:a,loading:l}=(0,n.H)(),r=e&&a("ultimate"),[o,i]=(0,d.useState)("newest"),c=(0,d.useMemo)(()=>{
let e=[...t.IT];
return"newest"===o?e.sort((e,a)=>Number(!!a.isNew)-Number(!!e.isNew)):"az"===o?e.sort((e,a)=>e.name.localeCompare(a.name)):"za"===o?e.sort((e,a)=>a.name.localeCompare(e.name)):e},[o]);
return(0,s.jsxs)("div",{
className:"w-full",children:[(0,s.jsxs)("div",{
className:"mb-8",children:[(0,s.jsx)("div",{
className:"flex items-center gap-2 mb-2",children:(0,s.jsx)("h1",{
className:"text-3xl md:text-4xl font-semibold tracking-tight",children:"Templates"})}),(0,s.jsx)("p",{
className:"text-muted-foreground",children:"Production-ready landing page templates. Download the source code and customize to your needs."})]}),(0,s.jsxs)("div",{
className:"flex items-center justify-between mb-6 gap-3",children:[(0,s.jsxs)("p",{
className:"inline-flex h-10 items-center gap-1 rounded-lg border border-border/50 bg-muted/40 px-3.5 text-xs font-medium text-muted-foreground",children:[(0,s.jsx)("span",{
className:"text-foreground",children:t.IT.length}),"templates"]}),(0,s.jsx)("div",{
role:"radiogroup","aria-label":"Sort templates",className:"inline-flex items-center gap-1 p-1 rounded-lg border border-border/50 bg-muted/40 h-10",children:v.map(e=>{
let a=o===e.value;
return(0,s.jsx)("button",{
role:"radio","aria-checked":a,onClick:()=>i(e.value),className:(0,b.cn)("px-3 h-8 text-xs font-medium rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",a?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"),children:e.label},e.value)})})]}),(0,s.jsx)("div",{
className:"grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-12",children:c.map(e=>(0,s.jsx)(k,{
template:e,hasUltimateAccess:r,loading:l},e.slug))})]})}function k({
template:e,hasUltimateAccess:a,loading:l}){
let[t,n]=(0,d.useState)(!1),[h,b]=(0,d.useState)(null),[v,N]=(0,d.useState)(!1),k=(0,d.useRef)(null);
(0,d.useEffect)(()=>{
let a=k.current;
if(a){
let l,s=(l=e.slug,j.has(l)?2:1);
a.playbackRate=s;
let r=()=>{
a.currentTime=.6,a.playbackRate=s,N(!0)};
return a.addEventListener("loadeddata",r),a.readyState>=2&&(a.currentTime=.6,a.playbackRate=s,N(!0)),()=>{
a.removeEventListener("loadeddata",r)}}},[e.slug]);
let y=async()=>{
if(!1!==e.downloadReady){
n(!0),b(null);
try{
let a=await fetch(`/api/download-template?template=${
encodeURIComponent(e.slug)}`);
if(!a.ok){
let e=await a.json();
throw Error(e.error||"Download failed")}let{
url:l,fileName:s}=await a.json(),r=document.createElement("a");
r.href=l,r.download=s,document.body.appendChild(r),r.click(),document.body.removeChild(r)}catch(e){
console.error("Download error:",e),b(e instanceof Error?e.message:"Download failed")}finally{
n(!1)}}};
return(0,s.jsxs)("div",{
className:"group relative flex flex-col rounded-xl border bg-muted/50 overflow-hidden transition-all hover:shadow-lg hover:border-primary/20",onMouseEnter:()=>{
k.current?.play()},onMouseLeave:()=>{
k.current?.pause()},children:[(0,s.jsx)("div",{
className:"p-1",children:(0,s.jsxs)("div",{
className:"relative aspect-video bg-muted overflow-hidden rounded-lg border",children:[(0,s.jsx)(f.kQ,{
kind:"template",slug:e.slug,title:e.name}),!v&&e.videoUrl&&(0,s.jsx)("div",{
className:"absolute inset-0 skeleton-shimmer"}),e.videoUrl?(0,s.jsx)("video",{
ref:k,className:`w-full h-full object-cover transition-opacity duration-300 ${
v?"opacity-100":"opacity-0"}`,loop:!0,muted:!0,playsInline:!0,preload:"auto",children:(0,s.jsx)("source",{
src:e.videoUrl,type:"video/mp4"})}):(0,s.jsx)(w.M,{
title:e.name}),(0,s.jsxs)("div",{
className:"absolute inset-x-1 bottom-1 flex items-center gap-1.5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200",children:[e.livePreviewUrl&&(0,s.jsx)(o.$,{
asChild:!0,size:"sm",className:"h-8 rounded-sm px-2.5 text-[13px] bg-background/95 backdrop-blur-sm text-foreground hover:bg-background shadow-sm",children:(0,s.jsxs)("a",{
href:e.livePreviewUrl,target:"_blank",rel:"noopener noreferrer",children:[(0,s.jsx)(i.A,{
className:"h-3.5 w-3.5 mr-1.5"}),"Live Preview"]})}),(0,s.jsx)(o.$,{
asChild:!0,size:"sm",className:"h-8 rounded-sm px-2.5 text-[13px] bg-background/95 backdrop-blur-sm text-foreground hover:bg-background shadow-sm",children:(0,s.jsx)(p(),{
href:`/docs/templates/${
e.slug}`,children:"View Details"})})]}),(0,s.jsxs)("div",{
className:"absolute top-1 left-1 flex items-center gap-1.5",children:[e.isNew&&(0,s.jsx)(r.Q7,{
className:"rounded-sm backdrop-blur-sm shadow-sm"}),!l&&!a&&!e.isFree&&(0,s.jsx)("div",{
className:"bg-black/70 backdrop-blur-sm rounded-sm p-1.5",children:(0,s.jsx)(c.A,{
className:"h-3.5 w-3.5 text-white"})}),e.isFree&&(0,s.jsx)(r.uF,{
className:"rounded-sm backdrop-blur-sm shadow-sm"})]})]})}),(0,s.jsxs)("div",{
className:"flex flex-col flex-1 px-4 pt-3 pb-4",children:[(0,s.jsx)("h3",{
className:"text-base font-semibold tracking-tight",children:e.name}),(0,s.jsx)("p",{
className:"mt-1.5 text-sm leading-relaxed text-muted-foreground line-clamp-2",children:e.description}),(0,s.jsx)("div",{
className:"mt-4 pt-0",children:l?(0,s.jsxs)(o.$,{
className:"w-full h-10 rounded-lg",disabled:!0,children:[(0,s.jsx)(m.A,{
className:"h-4 w-4 mr-2 animate-spin"}),"Loading..."]}):a||e.isFree?(0,s.jsxs)("div",{
className:"flex flex-col gap-2",children:[e.downloadUrl?(0,s.jsx)(o.$,{
asChild:!0,className:"w-full h-10 rounded-lg gradient-button gradient-button-static",children:(0,s.jsxs)("a",{
href:e.downloadUrl,target:"_blank",rel:"noopener noreferrer",children:["View on GitHub",(0,s.jsx)(i.A,{
className:"h-4 w-4 ml-2"})]})}):(0,s.jsx)(o.$,{
className:"w-full h-10 rounded-lg gradient-button gradient-button-static",onClick:y,disabled:t||!1===e.downloadReady,children:!1===e.downloadReady?"Download coming soon":t?(0,s.jsxs)(s.Fragment,{
children:[(0,s.jsx)(m.A,{
className:"h-4 w-4 mr-2 animate-spin"}),"Downloading..."]}):(0,s.jsxs)(s.Fragment,{
children:[(0,s.jsx)(u.A,{
className:"h-4 w-4 mr-2"}),e.isFree?"Download Free":"Download"]})}),h&&(0,s.jsx)("p",{
className:"text-xs text-destructive text-center",children:h})]}):(0,s.jsxs)("div",{
className:"flex flex-col gap-2",children:[e.buyUrl?(0,s.jsx)(o.$,{
asChild:!0,className:"w-full h-10 rounded-lg gradient-button gradient-button-static",children:(0,s.jsxs)(g.J,{
href:e.buyUrl,placement:`template-catalog-${
e.slug}`,target:"_blank",rel:"noopener noreferrer",children:["Buy Template ($49)",(0,s.jsx)(i.A,{
className:"h-4 w-4 ml-1"})]})}):(0,s.jsx)(o.$,{
className:"w-full h-10 rounded-lg",disabled:!0,children:"Checkout coming soon"}),(0,s.jsx)(o.$,{
asChild:!0,variant:"outline",className:"w-full h-10 rounded-lg",children:(0,s.jsxs)(p(),{
href:"/#pricing",children:["Or Unlock All",(0,s.jsx)(x.A,{
className:"h-4 w-4 ml-1"})]})})]})})]})]})}}},e=>{
e.O(0,[39551,20137,7775,8664,78388,11358,91690,36019,79071,10951,3077,43408,18543,18893,78519,28441,8732,77358],()=>e(e.s=37061)),_N_E=e.O()}]);
