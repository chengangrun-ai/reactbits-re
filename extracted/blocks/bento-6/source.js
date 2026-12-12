/**
 * Bento 6
 * KPI cards with counters and sparklines
 * slug: bento-6
 * category: Bento
 * export: Bento6
 * deps: lucide-react, motion
 * original: ts-tailwind/blocks/bento/bento-6.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 87033 (chunk 71484-0586399d39ba85fa.js) ====
87033:(e,t,a)=>{a.r(t),a.d(t,{default:()=>m});
var r=a(95155),n=a(12115),l=a(87974),s=a(39551),i=a(50969),o=a(81779),d=a(30665);
let c=[{label:"Total profit",value:5200,prefix:"$",delta:"-3%",up:!1,spark:"M0 12 C8 10 12 20 20 16 S32 4 40 10 S54 22 64 8",previous:"$5,361"},{label:"Total payroll",value:2500,prefix:"$",delta:"+5%",up:!0,spark:"M0 22 C8 20 12 12 20 14 S30 24 38 16 S52 6 64 4",previous:"$2,381"},{label:"New customers",value:318,delta:"+12%",up:!0,spark:"M0 20 C10 18 14 22 22 14 S34 10 42 12 S54 6 64 2",previous:"284"},{label:"Refunds",value:42,delta:"-8%",up:!1,spark:"M0 6 C8 8 14 4 22 12 S36 20 44 16 S56 24 64 22",previous:"46"},{label:"Avg. order",value:86,prefix:"$",delta:"+2%",up:!0,spark:"M0 18 C10 16 16 20 24 12 S36 14 44 8 S56 10 64 6",previous:"$84.31"},{label:"Churn",value:1.8,suffix:"%",delta:"-0.4",up:!1,spark:"M0 8 C8 10 14 6 22 12 S36 18 44 14 S56 22 64 20",previous:"2.2%"},{label:"Invoices sent",value:412,delta:"+9%",up:!0,spark:"M0 22 C10 20 14 16 22 18 S34 8 42 10 S54 4 64 2",previous:"378"},{label:"Runway",value:19,suffix:" mo",delta:"+1",up:!0,spark:"M0 16 C10 14 16 18 24 14 S36 12 44 10 S56 8 64 6",previous:"18 mo"}],u=[.22,1,.36,1],x=[.16,1,.3,1];
function h({stat:e,active:t,reduce:a,delay:s}){let[i,o]=(0,n.useState)(0),d=+!Number.isInteger(e.value);
(0,n.useEffect)(()=>{if(!t||a)return;
let r=(0,l.i)(0,e.value,{duration:1.4,delay:s,ease:x,onUpdate:e=>o(e)});
return()=>r.stop()},[t,s,a,e.value]);
let c=a?e.value:i;
return(0,r.jsxs)("span",{className:"text-xl font-semibold tabular-nums tracking-tight text-neutral-900 dark:text-white",children:[e.prefix,c.toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d}),e.suffix]})}function p({stat:e,index:t,inView:a,reduce:l,expanded:i}){let[c,p]=(0,n.useState)(0),m=e.up?o.A:d.A,b=.07*t;
return(0,r.jsxs)(s.P.div,{initial:!l&&{opacity:0,y:12},
animate:a?{opacity:1,y:0}:void 0,transition:{duration:.6,delay:b,ease:u},
onHoverStart:()=>{!l&&a&&p(e=>e+1)},
className:(t>=4?"hidden @2xl:flex":"flex")+" cursor-default flex-col rounded-xl border border-neutral-200 bg-white p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_rgba(0,0,0,0.12)] transition-[border-color,box-shadow] duration-300 hover:border-neutral-300 hover:shadow-[0_2px_4px_rgba(0,0,0,0.04),0_16px_40px_-12px_rgba(0,0,0,0.18)] dark:border-neutral-800 dark:bg-neutral-950 dark:shadow-none dark:hover:border-neutral-700",children:[(0,r.jsxs)("div",{className:"flex items-center justify-between gap-2",children:[(0,r.jsx)("span",{className:"flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 dark:border-neutral-800 dark:text-neutral-300",children:(0,r.jsx)(m,{className:"h-3.5 w-3.5"})}),(0,r.jsx)(s.P.span,{initial:!l&&{opacity:0,scale:.8},
animate:a?{opacity:1,scale:1}:void 0,transition:{duration:.4,delay:1.1+.08*t,ease:u},
className:e.up?"rounded-full bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-emerald-600 dark:text-emerald-400":"rounded-full bg-neutral-100 px-1.5 py-0.5 text-[10px] font-medium tabular-nums text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300",children:e.delta})]}),(0,r.jsx)("div",{className:"mt-3 flex flex-1 items-center",children:(0,r.jsx)(s.P.svg,{"aria-hidden":"true",viewBox:"0 0 64 28",preserveAspectRatio:"none",initial:!l&&{clipPath:"inset(-4px 100% -4px 0)"},
animate:a?{clipPath:"inset(-4px 0% -4px 0)"}:void 0,transition:{duration:c?.9:1.3,delay:c?0:.3+b,ease:x},
className:`w-full overflow-visible ${i?"h-[88px]":"h-7"}`,children:(0,r.jsx)("path",{d:e.spark,fill:"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",strokeLinejoin:"round",vectorEffect:"non-scaling-stroke",className:"text-neutral-900 dark:text-white"})},
c)}),(0,r.jsx)("p",{className:"mt-3 text-[11px] font-medium text-neutral-500",children:e.label}),(0,r.jsx)("div",{className:"mt-0.5",children:(0,r.jsx)(h,{stat:e,active:a,reduce:l,delay:b})}),i&&(0,r.jsxs)("div",{className:"mt-4 border-t border-neutral-100 pt-3 text-[11px] dark:border-neutral-800",children:[(0,r.jsxs)("div",{className:"flex items-center justify-between gap-2 text-neutral-500",children:[(0,r.jsx)("span",{children:"Previous"}),(0,r.jsx)("span",{className:"whitespace-nowrap font-medium tabular-nums text-neutral-700 dark:text-neutral-300",children:e.previous})]}),(0,r.jsx)("p",{className:"mt-2 text-neutral-400 dark:text-neutral-500",children:"30-day comparison"})]})]})}function m(){let e=!!(0,i.I)(),t=(0,n.useRef)(null),[a,l]=(0,n.useState)(!1),[o,d]=(0,n.useState)(!1);
return(0,n.useEffect)(()=>{let e=t.current;
if(!e)return;
let a=new ResizeObserver(([e])=>{l(e.contentRect.height>=440)});
return a.observe(e),()=>a.disconnect()},[]),(0,r.jsxs)("article",{className:"group relative flex h-full min-h-[380px] w-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",children:[(0,r.jsxs)(s.P.div,{ref:t,onViewportEnter:()=>d(!0),viewport:{once:!0,amount:.3},
className:"@container relative min-h-[220px] flex-1 overflow-hidden",children:[(0,r.jsx)("div",{className:"absolute inset-x-3 top-3 grid min-h-[calc(100%-0.75rem)] auto-rows-fr grid-cols-2 gap-3 @2xl:grid-cols-4",children:c.map((t,n)=>(0,r.jsx)(p,{stat:t,index:n,inView:o,reduce:e,expanded:a},
t.label))}),(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent dark:from-neutral-900"})]}),(0,r.jsxs)("div",{className:"px-6 pb-6 pt-2",children:[(0,r.jsx)("h3",{className:"text-base font-semibold tracking-tight text-neutral-900 dark:text-white",children:"Know your numbers"}),(0,r.jsx)("p",{className:"mt-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Upload a spreadsheet and get the metrics that matter, evaluated and explained without a finance team."})]})]})}}}]);


// ==== dependency module 87974 (chunk 87974-dc525fb1f63cda9b.js) ====
{87974:(t,e,n)=>{n.d(e,{i:()=>z,W:()=>q});
class r{constructor(t){this.stop=()=>this.runAll("stop"),this.animations=t.filter(Boolean)}get finished(){return Promise.all(this.animations.map(t=>t.finished))}getAll(t){return this.animations[0][t]}setAll(t,e){for(let n=0;
n<this.animations.length;
n++)this.animations[n][t]=e}attachTimeline(t){let e=this.animations.map(e=>e.attachTimeline(t));
return()=>{e.forEach((t,e)=>{t&&t(),this.animations[e].stop()})}}get time(){return this.getAll("time")}set time(t){this.setAll("time",t)}get speed(){return this.getAll("speed")}set speed(t){this.setAll("speed",t)}get state(){return this.getAll("state")}get startTime(){return this.getAll("startTime")}get duration(){return a(this.animations,"duration")}get iterationDuration(){return a(this.animations,"iterationDuration")}runAll(t){this.animations.forEach(e=>e[t]())}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}function a(t,e){let n=0;
for(let r=0;
r<t.length;
r++){let a=t[r][e];
null!==a&&a>n&&(n=a)}return n}class s extends r{then(t,e){return this.finished.finally(t).then(()=>{})}}var i=n(14727),l=n(7505),o=n(75616),u=n(61335),h=n(16745),f=n(42860),p=n(74288),c=n(3264),m=n(62879),g=n(44936);
function y(t,e){var n;
let r;
return(0,g.h)(t)?t[n=t.length,((e-0)%(r=n-0)+r)%r+0]:t}var d=n(59667),A=n(57147);
function v(t){return"object"==typeof t&&!Array.isArray(t)}function b(t,e,n,r){return"string"==typeof t&&v(e)?(0,A.K)(t,n,r):t instanceof NodeList?Array.from(t):Array.isArray(t)?t:[t]}function w(t,e,n,r){return"number"==typeof e?e:e.startsWith("-")||e.startsWith("+")?Math.max(0,t+parseFloat(e)):"<"===e?n:e.startsWith("<")?Math.max(0,n+parseFloat(e.slice(1))):r.get(e)??t}var x=n(98611);
function k(t,e){return t.at!==e.at?t.at-e.at:null===t.value?1:null===e.value?-1:0}function M(t,e){return e.has(t)||e.set(t,{}),e.get(t)}function C(t,e){return e[t]||(e[t]=[]),e[t]}let E=t=>"number"==typeof t,V=t=>t.every(E);
var S=n(42108),O=n(9278),F=n(76399),I=n(4270),N=n(70084),T=n(26941),W=n(29963);
class j extends W.B{constructor(){super(...arguments),this.type="object"}readValueFromInstance(t,e){if(e in t){let n=t[e];
if("string"==typeof n||"number"==typeof n)return n}}getBaseTargetFromProps(){}removeValueFromRenderState(t,e){delete e.output[t]}measureInstanceViewportBox(){return(0,T.ge)()}build(t,e){Object.assign(t.output,e)}renderInstance(t,{output:e}){Object.assign(t,e)}sortInstanceNodePosition(){return 0}}var B=n(36884);
function _(t){let e={presenceContext:null,props:{},
visualState:{renderState:{transform:{},
transformOrigin:{},
style:{},
vars:{},
attrs:{}},
latestValues:{}}},
n=(0,F.x)(t)&&!(0,I.h)(t)?new B.l(e):new N.M(e);
n.mount(t),S.C.set(t,n)}function P(t){let e=new j({presenceContext:null,props:{},
visualState:{renderState:{output:{}},
latestValues:{}}});
e.mount(t),S.C.set(t,e)}var D=n(73915);
function R(t,e,n,r){let a=[];
if((0,p.S)(t)||"number"==typeof t||"string"==typeof t&&!v(e))a.push((0,D.z)(t,v(e)&&e.default||e,n&&n.default||n));
else{let s=b(t,e,r),i=s.length;
(0,m.V)(!!i,"No valid elements provided.","no-valid-elements");
for(let t=0;
t<i;
t++){let r=s[t];
(0,m.V)(null!==r,"You're trying to perform an animation on null. Ensure that selectors are correctly finding elements and refs are correctly hydrated.","animate-null");
let l=r instanceof Element?_:P;
S.C.has(r)||l(r);
let o=S.C.get(r),u={...n};
"delay"in u&&"function"==typeof u.delay&&(u.delay=u.delay(t,i)),a.push(...(0,O.$)(o,{...e,transition:u},{}))}}return a}function q(t){return function(e,n,r){let a,g=[];
if(Array.isArray(e)&&e.some(Array.isArray)){let r;
r=[],(function(t,{defaultTransition:e={},...n}={},
r,a){let s=e.duration||.3,l=new Map,g=new Map,A={},
v=new Map,E=0,S=0,O=0;
for(let n=0;
n<t.length;
n++){let l=t[n];
if("string"==typeof l){v.set(l,S);
continue}if(!Array.isArray(l)){v.set(l.name,w(S,l.at,E,v));
continue}let[d,k,N={}]=l;
void 0!==N.at&&(S=w(S,N.at,E,v));
let T=0,W=(t,n,r,l=0,p=0)=>{var g;
let d=Array.isArray(g=t)?g:[g],{delay:A=0,times:v=(0,o.Z)(d),type:b="keyframes",repeat:w,repeatType:k,repeatDelay:M=0,...C}=n,{ease:E=e.ease||"easeOut",duration:F}=n,I="function"==typeof A?A(l,p):A,N=d.length,W=(0,u.W)(b)?b:a?.[b||"keyframes"];
if(N<=2&&W){let t=100;
2===N&&V(d)&&(t=Math.abs(d[1]-d[0]));
let e={...C};
void 0!==F&&(e.duration=(0,c.f)(F));
let n=(0,h.X)(e,t,W);
E=n.ease,F=n.duration}F??(F=s);
let j=S+I;
1===v.length&&0===v[0]&&(v[1]=1);
let B=v.length-d.length;
if(B>0&&(0,f.f)(v,B),1===d.length&&d.unshift(null),w){(0,m.V)(w<20,"Repeat count too high, must be less than 20","repeat-count-high");
F*=w+1;
let t=[...d],e=[...v],n=[...E=Array.isArray(E)?[...E]:[E]];
for(let r=0;
r<w;
r++){d.push(...t);
for(let a=0;
a<t.length;
a++)v.push(e[a]+(r+1)),E.push(0===a?"linear":y(n,a-1))}for(let t=0;
t<v.length;
t++)v[t]=v[t]/(w+1)}let _=j+F;
!function(t,e,n,r,a,s){for(let e=0;
e<t.length;
e++){let n=t[e];
n.at>a&&n.at<s&&((0,i.Ai)(t,n),e--)}for(let i=0;
i<e.length;
i++)t.push({value:e[i],at:(0,x.k)(a,s,r[i]),easing:y(n,i)})}(r,d,E,v,j,_),T=Math.max(I+F,T),O=Math.max(_,O)};
if((0,p.S)(d))W(k,N,C("default",M(d,g)));
else{let t=b(d,k,r,A),e=t.length;
for(let n=0;
n<e;
n++){let r=M(t[n],g);
for(let t in k){var F,I;
W(k[t],(F=N,I=t,F&&F[I]?{...F,...F[I]}:{...F}),C(t,r),n,e)}}}E=S,S+=T}return g.forEach((t,r)=>{for(let a in t){let s=t[a];
s.sort(k);
let i=[],o=[],u=[];
for(let t=0;
t<s.length;
t++){let{at:e,value:n,easing:r}=s[t];
i.push(n),o.push((0,d.q)(0,O,e)),u.push(r||"easeOut")}0!==o[0]&&(o.unshift(0),i.unshift(i[0]),u.unshift("easeInOut")),1!==o[o.length-1]&&(o.push(1),i.push(null)),l.has(r)||l.set(r,{keyframes:{},
transition:{}});
let h=l.get(r);
h.keyframes[a]=i,h.transition[a]={...e,duration:O,ease:u,times:o,...n}}}),l})(e,n,t,{spring:l.o}).forEach(({keyframes:t,transition:e},
n)=>{r.push(...R(n,t,e))}),g=r}else{let{onComplete:s,...i}=r||{};
"function"==typeof s&&(a=s),g=R(e,n,i,t)}let A=new s(g);
return a&&A.finished.then(a),t&&(t.animations.push(A),A.finished.then(()=>{(0,i.Ai)(t.animations,A)})),A}}let z=q()}}]);


// ==== dependency module 16745 (chunk 39551-cb2a630a38d9b371.js) ====
16745:(t,e,i)=>{i.d(e,{X:()=>r});
var n=i(3264),s=i(98083);
function r(t,e=100,i){let a=i({...t,keyframes:[0,e]}),o=Math.min((0,s.t)(a),s.Y);
return{type:"keyframes",ease:t=>a.next(o*t).value/e,duration:(0,n.X)(o)}}},

// ==== dependency module 42860 (chunk 39551-cb2a630a38d9b371.js) ====
42860:(t,e,i)=>{i.d(e,{f:()=>r});
var n=i(59667),s=i(98611);
function r(t,e){let i=t[t.length-1];
for(let r=1;
r<=e;
r++){let a=(0,n.q)(0,e,r);
t.push((0,s.k)(i,1,a))}}},

// ==== dependency module 81779 (chunk 11633.0aa380361b2b0562.js) ====
81779:(e,r,t)=>{t.d(r,{A:()=>a});
let a=(0,t(1604).A)("arrow-up-right",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]])},

// ==== dependency module 30665 (chunk 56408-e9fae7e3e88db5e0.js) ====
30665:(e,t,a)=>{a.d(t,{A:()=>d});
let d=(0,a(1604).A)("arrow-down-left",[["path",{d:"M17 7 7 17",key:"15tmo1"}],["path",{d:"M17 17H7V7",key:"1org7z"}]])},