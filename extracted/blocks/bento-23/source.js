/**
 * Bento 23
 * Notification toasts that stack and expand
 * slug: bento-23
 * category: Bento
 * export: Bento23
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-23.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 9736 (chunk 71484-0586399d39ba85fa.js) ====
9736:(e,t,a)=>{a.r(t),a.d(t,{default:()=>b});
var r=a(95155),n=a(12115),l=a(50969),s=a(39551),i=a(47962),o=a(22521),d=a(30145),c=a(63258),u=a(83352),x=a(97564),h=a(10261);
let p=[{icon:o.A,title:"PR #482 approved",body:"Kai approved “Edge cache warmup”",time:"now",photo:"68"},{icon:d.A,title:"Payment received",body:"Nova Labs paid invoice #1029",time:"now"},{icon:c.A,title:"Maya mentioned you",body:"“can you take a look at the copy?”",time:"now",photo:"45"},{icon:u.A,title:"Deploy succeeded",body:"nova.app \xb7 production \xb7 38s",time:"now"},{icon:x.A,title:"New comment",body:"Priya on “Q3 numbers are in”",time:"now",photo:"47"}],m=[.22,1,.36,1];
function b(){let e=!!(0,l.I)(),[t,a]=(0,n.useState)(!1),[o,d]=(0,n.useState)(()=>p.slice(0,3).map((e,t)=>({...e,id:t,time:`${(3-t)*2}m`}))),c=(0,n.useRef)(3),[u,x]=(0,n.useState)(!1),[b,f]=(0,n.useState)(!1),g=u||b;
return(0,n.useEffect)(()=>{if(!t||e||g)return;
let a=window.setInterval(()=>{let e=p[c.current%p.length];
c.current+=1,d(t=>[{...e,id:Date.now()},...t].slice(0,3))},2600);
return()=>window.clearInterval(a)},[t,e,g]),(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)("div",{className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgb(0_0_0/0.07)_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)] dark:bg-[radial-gradient(circle,rgb(255_255_255/0.08)_1px,transparent_1px)]"}),(0,r.jsx)(s.P.div,{initial:{opacity:0,y:12*!e},
whileInView:{opacity:1,y:0},
viewport:{once:!0,amount:.3},
onViewportEnter:()=>a(!0),transition:{duration:.6,ease:m},
onPointerEnter:e=>{"mouse"===e.pointerType&&x(!0)},
onPointerLeave:()=>x(!1),className:"absolute inset-0 flex items-center justify-center px-6 py-5",children:(0,r.jsxs)("div",{className:"relative h-[236px] w-full max-w-[320px] @2xl:max-w-[380px]",children:[(0,r.jsx)(i.N,{initial:!1,children:o.map((e,t)=>{let a=e.icon,n=g?24+60*t:64+10*t,l=g?1:1-.04*t,i=g?1:1-.22*t;
return(0,r.jsxs)(s.P.div,{layout:!0,initial:{opacity:0,y:-40,scale:.96},
animate:{opacity:i,y:n,scale:l,zIndex:3-t},
exit:{opacity:0,scale:.9},
transition:{duration:.5,ease:m},
style:{transformOrigin:"top center"},
className:"absolute inset-x-0 top-0 flex cursor-default items-start gap-2.5 rounded-xl border border-neutral-200 bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.14)] dark:border-neutral-800 dark:bg-neutral-950 dark:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.6)]",children:[e.photo?(0,r.jsx)("span",{className:"relative block h-8 w-8 shrink-0 overflow-hidden rounded-full",children:(0,r.jsx)("img",{src:`https://i.pravatar.cc/80?img=${e.photo}`,alt:"",loading:"lazy",className:"h-full w-full object-cover"})}):(0,r.jsx)("span",{className:"flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900",children:(0,r.jsx)(a,{className:"h-3.5 w-3.5"})}),(0,r.jsxs)("div",{className:"min-w-0 flex-1 leading-tight",children:[(0,r.jsxs)("div",{className:"flex items-baseline justify-between gap-2",children:[(0,r.jsx)("p",{className:"truncate text-[11px] font-semibold text-neutral-900 dark:text-white",children:e.title}),(0,r.jsx)("span",{className:"shrink-0 text-[10px] tabular-nums text-neutral-400",children:e.time})]}),(0,r.jsx)("p",{className:"mt-0.5 truncate text-[10px] text-neutral-500",children:e.body})]})]},
e.id)})}),(0,r.jsxs)("button",{type:"button",onClick:()=>{f(!g),x(!1)},
"aria-expanded":g,className:"absolute bottom-0 left-1/2 inline-flex -translate-x-1/2 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[10px] font-medium text-neutral-500 shadow-sm transition-colors hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:text-white",children:[(0,r.jsx)(h.A,{className:"h-3 w-3"}),g?"Collapse notifications":"Expand notifications"]})]})})]}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Know the moment it happens"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Approvals, payments and mentions arrive in one quiet stack, grouped so you read three things, not thirty."})]})]})}},

// ==== dependency module 47962 (chunk 10951-e991bdadfed21f6d.js) ====
47962:(e,t,r)=>{r.d(t,{N:()=>v});
var n=r(95155),o=r(12115),i=r(28410),l=r(24694),a=r(50855),s=r(70044),u=r(62616),c=r(22013);
function d(e,t){if("function"==typeof e)return e(t);
null!=e&&(e.current=t)}class p extends o.Component{getSnapshotBeforeUpdate(e){let t=this.props.childRef.current;
if(t&&e.isPresent&&!this.props.isPresent){let e=t.offsetParent,r=(0,u.s)(e)&&e.offsetWidth||0,n=this.props.sizeRef.current;
n.height=t.offsetHeight||0,n.width=t.offsetWidth||0,n.top=t.offsetTop,n.left=t.offsetLeft,n.right=r-n.width-n.left}return null}componentDidUpdate(){}render(){return this.props.children}}function f({children:e,isPresent:t,anchorX:r,root:i}){let l=(0,o.useId)(),a=(0,o.useRef)(null),s=(0,o.useRef)({width:0,height:0,top:0,left:0,right:0}),{nonce:u}=(0,o.useContext)(c.Q),f=function(...e){return o.useCallback(function(...e){return t=>{let r=!1,n=e.map(e=>{let n=d(e,t);
return r||"function"!=typeof n||(r=!0),n});
if(r)return()=>{for(let t=0;
t<n.length;
t++){let r=n[t];
"function"==typeof r?r():d(e[t],null)}}}}(...e),e)}(a,e.props?.ref??e?.ref);
return(0,o.useInsertionEffect)(()=>{let{width:e,height:n,top:o,left:c,right:d}=s.current;
if(t||!a.current||!e||!n)return;
let p="left"===r?`left: ${c}`:`right: ${d}`;
a.current.dataset.motionPopId=l;
let f=document.createElement("style");
u&&(f.nonce=u);
let h=i??document.head;
return h.appendChild(f),f.sheet&&f.sheet.insertRule(`
          [data-motion-pop-id="${l}"] {
            position: absolute !important;

            width: ${e}px !important;

            height: ${n}px !important;

            ${p}px !important;

            top: ${o}px !important;

          }
        `),()=>{h.contains(f)&&h.removeChild(f)}},[t]),(0,n.jsx)(p,{isPresent:t,childRef:a,sizeRef:s,children:o.cloneElement(e,{ref:f})})}let h=({children:e,initial:t,isPresent:r,onExitComplete:i,custom:a,presenceAffectsLayout:u,mode:c,anchorX:d,root:p})=>{let h=(0,l.M)(m),y=(0,o.useId)(),x=!0,g=(0,o.useMemo)(()=>(x=!1,{id:y,initial:t,isPresent:r,custom:a,onExitComplete:e=>{for(let t of(h.set(e,!0),h.values()))if(!t)return;
i&&i()},
register:e=>(h.set(e,!1),()=>h.delete(e))}),[r,h,i]);
return u&&x&&(g={...g}),(0,o.useMemo)(()=>{h.forEach((e,t)=>h.set(t,!1))},[r]),o.useEffect(()=>{r||h.size||!i||i()},[r]),"popLayout"===c&&(e=(0,n.jsx)(f,{isPresent:r,anchorX:d,root:p,children:e})),(0,n.jsx)(s.t.Provider,{value:g,children:e})};
function m(){return new Map}var y=r(39003);
let x=e=>e.key||"";
function g(e){let t=[];
return o.Children.forEach(e,e=>{(0,o.isValidElement)(e)&&t.push(e)}),t}let v=({children:e,custom:t,initial:r=!0,onExitComplete:s,presenceAffectsLayout:u=!0,mode:c="sync",propagate:d=!1,anchorX:p="left",root:f})=>{let[m,v]=(0,y.xQ)(d),w=(0,o.useMemo)(()=>g(e),[e]),b=d&&!m?[]:w.map(x),C=(0,o.useRef)(!0),E=(0,o.useRef)(w),R=(0,l.M)(()=>new Map),j=(0,o.useRef)(new Set),[T,k]=(0,o.useState)(w),[P,L]=(0,o.useState)(w);
(0,a.E)(()=>{C.current=!1,E.current=w;
for(let e=0;
e<P.length;
e++){let t=x(P[e]);
b.includes(t)?(R.delete(t),j.current.delete(t)):!0!==R.get(t)&&R.set(t,!1)}},[P,b.length,b.join("-")]);
let _=[];
if(w!==T){let e=[...w];
for(let t=0;
t<P.length;
t++){let r=P[t],n=x(r);
b.includes(n)||(e.splice(t,0,r),_.push(r))}return"wait"===c&&_.length&&(e=_),L(g(e)),k(w),null}let{forceRender:N}=(0,o.useContext)(i.L);
return(0,n.jsx)(n.Fragment,{children:P.map(e=>{let o=x(e),i=(!d||!!m)&&(w===P||b.includes(o));
return(0,n.jsx)(h,{isPresent:i,initial:(!C.current||!!r)&&void 0,custom:t,presenceAffectsLayout:u,mode:c,root:f,onExitComplete:i?void 0:()=>{if(j.current.has(o)||(j.current.add(o),!R.has(o)))return;
R.set(o,!0);
let e=!0;
R.forEach(t=>{t||(e=!1)}),e&&(N?.(),L(E.current),d&&v?.(),s&&s())},
anchorX:p,children:e},
o)})})}},

// ==== dependency module 22521 (chunk 56408-e9fae7e3e88db5e0.js) ====
22521:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("git-pull-request",[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7",key:"1yeb86"}],["line",{x1:"6",x2:"6",y1:"9",y2:"21",key:"rroup"}]])},

// ==== dependency module 30145 (chunk 56408-e9fae7e3e88db5e0.js) ====
30145:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("credit-card",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]])},

// ==== dependency module 63258 (chunk 56408-e9fae7e3e88db5e0.js) ====
63258:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("at-sign",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8",key:"7n84p3"}]])},64054:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0});
var a={bindSnapshot:function(){return n},
createAsyncLocalStorage:function(){return l},
createSnapshot:function(){return k}};
for(var d in a)Object.defineProperty(t,d,{enumerable:!0,get:a[d]});
let y=Object.defineProperty(Error("Invariant: AsyncLocalStorage accessed in runtime where it is not available"),"__NEXT_ERROR_CODE",{value:"E504",enumerable:!1,configurable:!0});
class h{disable(){throw y}getStore(){}run(){throw y}exit(){throw y}enterWith(){throw y}static bind(e){return e}}let r="undefined"!=typeof globalThis&&globalThis.AsyncLocalStorage;
function l(){return r?new r:new h}function n(e){return r?r.bind(e):h.bind(e)}function k(){return r?r.snapshot():function(e,...t){return e(...t)}}},

// ==== dependency module 83352 (chunk 13917.40eb3654d34a9fc1.js) ====
83352:(e,t,r)=>{r.d(t,{A:()=>n});
let n=(0,r(1604).A)("circle-check",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]])},

// ==== dependency module 10261 (chunk 56408-e9fae7e3e88db5e0.js) ====
10261:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("bell-ring",[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M22 8c0-2.3-.8-4.3-2-6",key:"5bb3ad"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}],["path",{d:"M4 2C2.8 3.7 2 5.7 2 8",key:"tap9e0"}]])},