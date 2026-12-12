/**
 * Hero 23
 * Product hero with a framed water effect
 * slug: hero-23
 * category: Hero Section
 * export: Hero23
 * deps: @paper-design/shaders-react, lucide-react, motion
 * original: ts-tailwind/blocks/hero/hero-23.tsx
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 85334 (chunk 21784-74580224dbd57f8d.js) ====
85334:(e,
t,
a)=>{a.r(t),
a.d(t,
{Hero23:()=>h,
default:()=>p});
var s=a(95155),
r=a(39773),
i=a(80197),
l=a(50969),
n=a(39551),
o=a(12115),
d=a(19370);
let c={hidden:{},
show:{transition:{staggerChildren:.09,
delayChildren:.06}}},
m={hidden:{opacity:0,
y:20},
show:{opacity:1,
y:0,
transition:{duration:.7,
ease:[.22,
1,.36,
1]}}},
x={hidden:{opacity:0,
y:26,
filter:"blur(10px)"},
show:{opacity:1,
y:0,
filter:"blur(0px)",
transition:{duration:.85,
ease:[.22,
1,.36,
1]}}},
u={hidden:{opacity:0,
y:40,
scale:.98},
show:{opacity:1,
y:0,
scale:1,
transition:{duration:.95,
ease:[.22,
1,.36,
1]}}};
function h(){let e=function(){let[e,
t]=(0,
o.useState)(!0);
return(0,
o.useEffect)(()=>{let e=window.matchMedia("(prefers-color-scheme: dark)"),
a=()=>{let a;
return t(!!(a=document.documentElement.classList).contains("dark")||!a.contains("light")&&e.matches)};
a();
let s=new MutationObserver(a);
return s.observe(document.documentElement,
{attributes:!0,
attributeFilter:["class"]}),
e.addEventListener("change",
a),
()=>{s.disconnect(),
e.removeEventListener("change",
a)}},
[]),
e}(),
t=(0,
l.I)(),
a=e?{colorBack:"#0e2a5e",
colorHighlight:"#6fb8ff"}:{colorBack:"#1f5fd0",
colorHighlight:"#bfeeff"};
return(0,
s.jsx)("section",
{className:"relative flex min-h-screen w-full items-start overflow-hidden bg-white px-4 py-16 dark:bg-neutral-950 sm:px-6 sm:py-20 lg:items-center lg:px-8",
children:(0,
s.jsxs)("div",
{className:"relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center",
children:[(0,
s.jsxs)(n.P.div,
{variants:c,
initial:"hidden",
whileInView:"show",
viewport:{once:!0,
margin:"-80px"},
className:"flex flex-col items-center text-center",
children:[(0,
s.jsxs)(n.P.div,
{variants:m,
className:"inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-neutral-200",
children:[(0,
s.jsx)(r.A,
{className:"h-3.5 w-3.5 text-sky-500 dark:text-sky-300"}),
"Fluid, in real time"]}),
(0,
s.jsxs)(n.P.h1,
{variants:x,
className:"mt-7 max-w-3xl text-4xl font-medium leading-[1.03] tracking-[-0.04em] text-neutral-950 dark:text-white sm:text-6xl md:text-7xl",
children:["Motion that feels",
(0,
s.jsx)("br",
{}),
(0,
s.jsx)("span",
{className:"text-neutral-500 dark:text-neutral-400",
children:"like water."})]}),
(0,
s.jsx)(n.P.p,
{variants:m,
className:"mt-6 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-lg",
children:"Tide is a rendering engine for interfaces that breathe. Ship living surfaces that respond to every scroll, hover, and gesture: at sixty frames a second."}),
(0,
s.jsxs)(n.P.div,
{variants:m,
className:"mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row",
children:[(0,
s.jsxs)("button",
{className:"inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:ring-offset-neutral-950 sm:w-auto sm:px-8 sm:py-3.5 sm:text-base",
children:["Explore the engine",
(0,
s.jsx)(i.A,
{className:"ml-2 h-4 w-4"})]}),
(0,
s.jsx)("button",
{className:"inline-flex w-full cursor-pointer items-center justify-center rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-medium text-neutral-900 transition-colors duration-200 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:focus-visible:ring-offset-neutral-950 sm:w-auto sm:px-8 sm:py-3.5 sm:text-base",
children:"Watch the reel"})]})]}),
(0,
s.jsx)(n.P.div,
{variants:u,
initial:"hidden",
whileInView:"show",
viewport:{once:!0,
margin:"-60px"},
className:"relative mt-14 w-full sm:mt-16",
children:(0,
s.jsxs)("div",
{className:"relative aspect-[16/11] w-full overflow-hidden rounded-[24px] border border-neutral-200 bg-neutral-100 shadow-2xl shadow-neutral-950/10 dark:border-white/10 dark:bg-neutral-900 dark:shadow-black/50 sm:aspect-[16/8] lg:aspect-[16/6.5] sm:rounded-[28px]",
children:[(0,
s.jsx)(d.EJ,
{className:"absolute inset-0 h-full w-full",
style:{width:"100%",
height:"100%"},
colorBack:a.colorBack,
colorHighlight:a.colorHighlight,
highlights:.5,
layering:.55,
edges:.5,
caustic:.45,
waves:.5,
size:.7,
fit:"cover",
scale:1.2,
speed:.42*!t},
e?"dark":"light"),
(0,
s.jsx)("div",
{"aria-hidden":"true",
className:"pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,
rgba(255,
255,
255,
0.28),
rgba(255,
255,
255,
0)_60%)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,
rgba(255,
255,
255,
0.12),
rgba(255,
255,
255,
0)_60%)]"}),
(0,
s.jsx)("div",
{"aria-hidden":"true",
className:"pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,
rgba(4,
10,
30,
0.5),
rgba(4,
10,
30,
0)_42%),
linear-gradient(to_bottom,
rgba(4,
10,
30,
0.32),
rgba(4,
10,
30,
0)_30%)]"}),
(0,
s.jsx)("div",
{"aria-hidden":"true",
className:"pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-white/25 dark:ring-white/10 sm:rounded-[28px]"}),
(0,
s.jsxs)("div",
{className:"absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md sm:left-6 sm:top-6",
children:[(0,
s.jsxs)("span",
{className:"relative flex h-2 w-2",
children:[(0,
s.jsx)("span",
{className:"absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"}),
(0,
s.jsx)("span",
{className:"relative inline-flex h-2 w-2 rounded-full bg-white"})]}),
"Live render"]}),
(0,
s.jsxs)("div",
{className:"absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6",
children:[(0,
s.jsxs)("div",
{className:"flex flex-col",
children:[(0,
s.jsx)("span",
{className:"text-xs font-medium uppercase tracking-[0.18em] text-white/70",
children:"Frame rate"}),
(0,
s.jsx)("span",
{className:"mt-0.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl",
children:"60 fps"})]}),
(0,
s.jsx)("div",
{className:"flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md",
children:"GPU-accelerated \xb7 WebGL"})]})]})})]})})}let p=h},

// ==== dep module 95155 (chunk 8732-c5e15bec09cf81d7.js) ====
95155:(e,
t,
r)=>{"use strict";
e.exports=r(86897)},

// ==== dep module 86897 (chunk 8732-c5e15bec09cf81d7.js) ====
86897:(e,
t)=>{"use strict";
var r=Symbol.for("react.transitional.element");
function n(e,
t,
n){var u=null;
if(void 0!==n&&(u=""+n),
void 0!==t.key&&(u=""+t.key),
"key"in t)for(var l in n={},
t)"key"!==l&&(n[l]=t[l]);
else n=t;
return{$$typeof:r,
type:e,
key:u,
ref:void 0!==(t=n.ref)?t:null,
props:n}}t.Fragment=Symbol.for("react.fragment"),
t.jsx=n,
t.jsxs=n},

// ==== dep module 39773 (chunk 17148-d0d9a68470bc904d.js) ====
39773:(e,
t,
a)=>{"use strict";
a.d(t,
{A:()=>r});
let r=(0,
a(1604).A)("waves",
[["path",
{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
key:"knzxuh"}],
["path",
{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
key:"2jd2cc"}],
["path",
{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
key:"rd2r6e"}]])},

// ==== dep module 1604 (chunk 1118.40d1bdbf60276241.js) ====
{1604:(e,
t,
a)=>{a.d(t,
{A:()=>s});
var r=a(12115);
let n=e=>{let t=e.replace(/^([A-Z])|[\s-_]+(\w)/g,
(e,
t,
a)=>a?a.toUpperCase():t.toLowerCase());
return t.charAt(0).toUpperCase()+t.slice(1)},
i=(...e)=>e.filter((e,
t,
a)=>!!e&&""!==e.trim()&&a.indexOf(e)===t).join(" ").trim();
var l={xmlns:"http://www.w3.org/2000/svg",
width:24,
height:24,
viewBox:"0 0 24 24",
fill:"none",
stroke:"currentColor",
strokeWidth:2,
strokeLinecap:"round",
strokeLinejoin:"round"};
let o=(0,
r.forwardRef)(({color:e="currentColor",
size:t=24,
strokeWidth:a=2,
absoluteStrokeWidth:n,
className:o="",
children:s,
iconNode:d,...c},
h)=>(0,
r.createElement)("svg",
{ref:h,...l,
width:t,
height:t,
stroke:e,
strokeWidth:n?24*Number(a)/Number(t):a,
className:i("lucide",
o),...!s&&!(e=>{for(let t in e)if(t.startsWith("aria-")||"role"===t||"title"===t)return!0})(c)&&{"aria-hidden":"true"},...c},
[...d.map(([e,
t])=>(0,
r.createElement)(e,
t)),...Array.isArray(s)?s:[s]])),
s=(e,
t)=>{let a=(0,
r.forwardRef)(({className:a,...l},
s)=>(0,
r.createElement)(o,
{ref:s,
iconNode:t,
className:i(`lucide-${n(e).replace(/([a-z0-9])([A-Z])/g,
"$1-$2").toLowerCase()}`,
`lucide-${e}`,
a),...l}));
return a.displayName=n(e),
a}},

// ==== dep module 12115 (chunk 8732-c5e15bec09cf81d7.js) ====
12115:(e,
t,
r)=>{"use strict";
e.exports=r(61426)},

// ==== dep module 61426 (chunk 8732-c5e15bec09cf81d7.js) ====
61426:(e,
t,
r)=>{"use strict";
var n=r(52474),
u=Symbol.for("react.transitional.element"),
l=Symbol.for("react.portal"),
a=Symbol.for("react.fragment"),
o=Symbol.for("react.strict_mode"),
i=Symbol.for("react.profiler"),
s=Symbol.for("react.consumer"),
c=Symbol.for("react.context"),
f=Symbol.for("react.forward_ref"),
d=Symbol.for("react.suspense"),
p=Symbol.for("react.memo"),
h=Symbol.for("react.lazy"),
y=Symbol.for("react.activity"),
_=Symbol.for("react.view_transition"),
g=Symbol.iterator,
v={isMounted:function(){return!1},
enqueueForceUpdate:function(){},
enqueueReplaceState:function(){},
enqueueSetState:function(){}},
b=Object.assign,
m={};
function R(e,
t,
r){this.props=e,
this.context=t,
this.refs=m,
this.updater=r||v}function E(){}function P(e,
t,
r){this.props=e,
this.context=t,
this.refs=m,
this.updater=r||v}R.prototype.isReactComponent={},
R.prototype.setState=function(e,
t){if("object"!=typeof e&&"function"!=typeof e&&null!=e)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
this.updater.enqueueSetState(this,
e,
t,
"setState")},
R.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,
e,
"forceUpdate")},
E.prototype=R.prototype;
var O=P.prototype=new E;
O.constructor=P,
b(O,
R.prototype),
O.isPureReactComponent=!0;
var S=Array.isArray;
function j(){}var T={H:null,
A:null,
T:null,
S:null},
M=Object.prototype.hasOwnProperty;
function w(e,
t,
r){var n=r.ref;
return{$$typeof:u,
type:e,
key:t,
ref:void 0!==n?n:null,
props:r}}function x(e){return"object"==typeof e&&null!==e&&e.$$typeof===u}var C=/\/+/g;
function A(e,
t){var r,
n;
return"object"==typeof e&&null!==e&&null!=e.key?(r=""+e.key,
n={"=":"=0",
":":"=2"},
"$"+r.replace(/[=:]/g,
function(e){return n[e]})):t.toString(36)}function N(e,
t,
r){if(null==e)return e;
var n=[],
a=0;
return!function e(t,
r,
n,
a,
o){var i,
s,
c,
f=typeof t;
("undefined"===f||"boolean"===f)&&(t=null);
var d=!1;
if(null===t)d=!0;
else switch(f){case"bigint":case"string":case"number":d=!0;
break;
case"object":switch(t.$$typeof){case u:case l:d=!0;
break;
case h:return e((d=t._init)(t._payload),
r,
n,
a,
o)}}if(d)return o=o(t),
d=""===a?"."+A(t,
0):a,
S(o)?(n="",
null!=d&&(n=d.replace(C,
"$&/")+"/"),
e(o,
r,
n,
"",
function(e){return e})):null!=o&&(x(o)&&(i=o,
s=n+(null==o.key||t&&t.key===o.key?"":(""+o.key).replace(C,
"$&/")+"/")+d,
o=w(i.type,
s,
i.props)),
r.push(o)),
1;
d=0;
var p=""===a?".":a+":";
if(S(t))for(var y=0;
y<t.length;
y++)f=p+A(a=t[y],
y),
d+=e(a,
r,
n,
f,
o);
else if("function"==typeof(y=null===(c=t)||"object"!=typeof c?null:"function"==typeof(c=g&&c[g]||c["@@iterator"])?c:null))for(t=y.call(t),
y=0;
!(a=t.next()).done;)f=p+A(a=a.value,
y++),
d+=e(a,
r,
n,
f,
o);
else if("object"===f){if("function"==typeof t.then)return e(function(e){switch(e.status){case"fulfilled":return e.value;
case"rejected":throw e.reason;
default:switch("string"==typeof e.status?e.then(j,
j):(e.status="pending",
e.then(function(t){"pending"===e.status&&(e.status="fulfilled",
e.value=t)},
function(t){"pending"===e.status&&(e.status="rejected",
e.reason=t)})),
e.status){case"fulfilled":return e.value;
case"rejected":throw e.reason}}throw e}(t),
r,
n,
a,
o);
throw Error("Objects are not valid as a React child (found: "+("[object Object]"===(r=String(t))?"object with keys {"+Object.keys(t).join(", ")+"}":r)+"). If you meant to render a collection of children, use an array instead.")}return d}(e,
n,
"",
"",
function(e){return t.call(r,
e,
a++)}),
n}function U(e){if(-1===e._status){var t=e._result;
(t=t()).then(function(t){(0===e._status||-1===e._status)&&(e._status=1,
e._result=t)},
function(t){(0===e._status||-1===e._status)&&(e._status=2,
e._result=t)}),
-1===e._status&&(e._status=0,
e._result=t)}if(1===e._status)return e._result.default;
throw e._result}var L="function"==typeof reportError?reportError:function(e){if("object"==typeof window&&"function"==typeof window.ErrorEvent){var t=new window.ErrorEvent("error",
{bubbles:!0,
cancelable:!0,
message:"object"==typeof e&&null!==e&&"string"==typeof e.message?String(e.message):String(e),
error:e});
if(!window.dispatchEvent(t))return}else if("object"==typeof n&&"function"==typeof n.emit)return void n.emit("uncaughtException",
e);
console.error(e)};
function I(e){var t=T.T,
r={};
r.types=null!==t?t.types:null,
T.T=r;
try{var n=e(),
u=T.S;
null!==u&&u(r,
n),
"object"==typeof n&&null!==n&&"function"==typeof n.then&&n.then(j,
L)}catch(e){L(e)}finally{null!==t&&null!==r.types&&(t.types=r.types),
T.T=t}}function D(e){var t=T.T;
if(null!==t){var r=t.types;
null===r?t.types=[e]:-1===r.indexOf(e)&&r.push(e)}else I(D.bind(null,
e))}t.Activity=y,
t.Children={map:N,
forEach:function(e,
t,
r){N(e,
function(){t.apply(this,
arguments)},
r)},
count:function(e){var t=0;
return N(e,
function(){t++}),
t},
toArray:function(e){return N(e,
function(e){return e})||[]},
only:function(e){if(!x(e))throw Error("React.Children.only expected to receive a single React element child.");
return e}},
t.Component=R,
t.Fragment=a,
t.Profiler=i,
t.PureComponent=P,
t.StrictMode=o,
t.Suspense=d,
t.ViewTransition=_,
t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,
t.__COMPILER_RUNTIME={__proto__:null,
c:function(e){return T.H.useMemoCache(e)}},
t.addTransitionType=D,
t.cache=function(e){return function(){return e.apply(null,
arguments)}},
t.cacheSignal=function(){return null},
t.cloneElement=function(e,
t,
r){if(null==e)throw Error("The argument must be a React element, but you passed "+e+".");
var n=b({},
e.props),
u=e.key;
if(null!=t)for(l in void 0!==t.key&&(u=""+t.key),
t)M.call(t,
l)&&"key"!==l&&"__self"!==l&&"__source"!==l&&("ref"!==l||void 0!==t.ref)&&(n[l]=t[l]);
var l=arguments.length-2;
if(1===l)n.children=r;
else if(1<l){for(var a=Array(l),
o=0;
o<l;
o++)a[o]=arguments[o+2];
n.children=a}return w(e.type,
u,
n)},
t.createContext=function(e){return(e={$$typeof:c,
_currentValue:e,
_currentValue2:e,
_threadCount:0,
Provider:null,
Consumer:null}).Provider=e,
e.Consumer={$$typeof:s,
_context:e},
e},
t.createElement=function(e,
t,
r){var n,
u={},
l=null;
if(null!=t)for(n in void 0!==t.key&&(l=""+t.key),
t)M.call(t,
n)&&"key"!==n&&"__self"!==n&&"__source"!==n&&(u[n]=t[n]);
var a=arguments.length-2;
if(1===a)u.children=r;
else if(1<a){for(var o=Array(a),
i=0;
i<a;
i++)o[i]=arguments[i+2];
u.children=o}if(e&&e.defaultProps)for(n in a=e.defaultProps)void 0===u[n]&&(u[n]=a[n]);
return w(e,
l,
u)},
t.createRef=function(){return{current:null}},
t.forwardRef=function(e){return{$$typeof:f,
render:e}},
t.isValidElement=x,
t.lazy=function(e){return{$$typeof:h,
_payload:{_status:-1,
_result:e},
_init:U}},
t.memo=function(e,
t){return{$$typeof:p,
type:e,
compare:void 0===t?null:t}},
t.startTransition=I,
t.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},
t.use=function(e){return T.H.use(e)},
t.useActionState=function(e,
t,
r){return T.H.useActionState(e,
t,
r)},
t.useCallback=function(e,
t){return T.H.useCallback(e,
t)},
t.useContext=function(e){return T.H.useContext(e)},
t.useDebugValue=function(){},
t.useDeferredValue=function(e,
t){return T.H.useDeferredValue(e,
t)},
t.useEffect=function(e,
t){return T.H.useEffect(e,
t)},
t.useEffectEvent=function(e){return T.H.useEffectEvent(e)},
t.useId=function(){return T.H.useId()},
t.useImperativeHandle=function(e,
t,
r){return T.H.useImperativeHandle(e,
t,
r)},
t.useInsertionEffect=function(e,
t){return T.H.useInsertionEffect(e,
t)},
t.useLayoutEffect=function(e,
t){return T.H.useLayoutEffect(e,
t)},
t.useMemo=function(e,
t){return T.H.useMemo(e,
t)},
t.useOptimistic=function(e,
t){return T.H.useOptimistic(e,
t)},
t.useReducer=function(e,
t,
r){return T.H.useReducer(e,
t,
r)},
t.useRef=function(e){return T.H.useRef(e)},
t.useState=function(e){return T.H.useState(e)},
t.useSyncExternalStore=function(e,
t,
r){return T.H.useSyncExternalStore(e,
t,
r)},
t.useTransition=function(){return T.H.useTransition()},
t.version="19.3.0-canary-52684925-20251110"},

// ==== dep module 52474 (chunk 8732-c5e15bec09cf81d7.js) ====
52474:(e,
t,
r)=>{"use strict";
var n,
u;
e.exports=(null==(n=r.g.process)?void 0:n.env)&&"object"==typeof(null==(u=r.g.process)?void 0:u.env)?r.g.process:r(10483)},

// ==== dep module 80197 (chunk 1149.851c3dc6ce4274d9.js) ====
80197:(e,
r,
t)=>{t.d(r,
{A:()=>a});
let a=(0,
t(1604).A)("arrow-right",
[["path",
{d:"M5 12h14",
key:"1ays0h"}],
["path",
{d:"m12 5 7 7-7 7",
key:"xquz4c"}]])}}]);

// ==== dep module 50969 (chunk 23629.19160e90e5f564e7.js) ====
50969:(r,
o,
e)=>{e.d(o,
{I:()=>k});
var t=e(12115),
C=e(91600),
n=e(95135);
function k(){n.r.current||(0,
C.U)();
let[r]=(0,
t.useState)(n.O.current);
return r}},

// ==== dep module 91600 (chunk 39551-cb2a630a38d9b371.js) ====
91600:(t,
e,
i)=>{i.d(e,
{U:()=>r});
var n=i(98875),
s=i(95135);
function r(){if(s.r.current=!0,
n.B)if(window.matchMedia){let t=window.matchMedia("(prefers-reduced-motion)"),
e=()=>s.O.current=t.matches;
t.addEventListener("change",
e),
e()}else s.O.current=!1}},

// ==== dep module 98875 (chunk 39551-cb2a630a38d9b371.js) ====
98875:(t,
e,
i)=>{i.d(e,
{B:()=>n});
let n="undefined"!=typeof window}}]);

// ==== dep module 95135 (chunk 39551-cb2a630a38d9b371.js) ====
95135:(t,
e,
i)=>{i.d(e,
{O:()=>n,
r:()=>s});
let n={current:null},
s={current:!1}},

// ==== dep module 39551 (chunk 39551-cb2a630a38d9b371.js) ====
39551:(t,
e,
i)=>{i.d(e,
{P:()=>ix});
var n=i(12115),
s=i(70084),
r=i(36884);
let a=["animate",
"circle",
"defs",
"desc",
"ellipse",
"g",
"image",
"line",
"filter",
"marker",
"mask",
"metadata",
"path",
"pattern",
"polygon",
"polyline",
"rect",
"stop",
"switch",
"symbol",
"svg",
"text",
"tspan",
"use",
"view"];
function o(t){if("string"!=typeof t||t.includes("-"));
else if(a.indexOf(t)>-1||/[A-Z]/u.test(t))return!0;
return!1}var l=i(95155),
h=i(28410);
let u=(0,
n.createContext)({strict:!1});
var d=i(22013);
let c=(0,
n.createContext)({});
var p=i(41490),
m=i(46532);
function f(t){return Array.isArray(t)?t.join(" "):t}var v=i(74288),
g=i(97706),
y=i(14604);
let x=()=>({style:{},
transform:{},
transformOrigin:{},
vars:{}});
function w(t,
e,
i){for(let n in e)(0,
v.S)(e[n])||(0,
g.z)(n,
i)||(t[n]=e[n])}var T=i(16942);
let P=()=>({...x(),
attrs:{}});
var b=i(24782),
S=i(77067),
A=i(60693),
V=i(70044),
k=i(62630),
M=i(24694);
function E(t){return(0,
v.S)(t)?t.get():t}let C=t=>(e,
i)=>{let s=(0,
n.useContext)(c),
r=(0,
n.useContext)(V.t),
a=()=>(function({scrapeMotionValuesFromProps:t,
createRenderState:e},
i,
n,
s){return{latestValues:function(t,
e,
i,
n){let s={},
r=n(t,
{});
for(let t in r)s[t]=E(r[t]);
let{initial:a,
animate:o}=t,
l=(0,
p.e)(t),
h=(0,
p.O)(t);
e&&h&&!l&&!1!==t.inherit&&(void 0===a&&(a=e.initial),
void 0===o&&(o=e.animate));
let u=!!i&&!1===i.initial,
d=(u=u||!1===a)?o:a;
if(d&&"boolean"!=typeof d&&!(0,
A.N)(d)){let e=Array.isArray(d)?d:[d];
for(let i=0;
i<e.length;
i++){let n=(0,
k.a)(t,
e[i]);
if(n){let{transitionEnd:t,
transition:e,...i}=n;
for(let t in i){let e=i[t];
if(Array.isArray(e)){let t=u?e.length-1:0;
e=e[t]}null!==e&&(s[t]=e)}for(let e in t)s[e]=t[e]}}}return s}(i,
n,
s,
t),
renderState:e()}})(t,
e,
s,
r);
return i?a():(0,
M.M)(a)},
D=C({scrapeMotionValuesFromProps:i(14137).x,
createRenderState:x}),
R=C({scrapeMotionValuesFromProps:i(65898).x,
createRenderState:P});
var j=i(98875),
B=i(13195);
let L=Symbol.for("motionComponentSymbol");
function F(t){return t&&"object"==typeof t&&Object.prototype.hasOwnProperty.call(t,
"current")}function O(t,
e){if("function"==typeof t)return t(e);
F(t)&&(t.current=e)}var I=i(54375);
let U=(0,
n.createContext)({});
var W=i(50855);
function $(t,
{forwardMotionProps:e=!1,
type:i}={},
s,
r){s&&function(t){for(let e in t)B.B[e]={...B.B[e],...t[e]}}(s);
let a=i?"svg"===i:o(t),
g=a?R:D;
function A(i,
s){var A;
let k,
M,
E={...(0,
n.useContext)(d.Q),...i,
layoutId:function({layoutId:t}){let e=(0,
n.useContext)(h.L).id;
return e&&void 0!==t?e+"-"+t:t}(i)},
{isStatic:C}=E,
D=function(t){let{initial:e,
animate:i}=function(t,
e){if((0,
p.e)(t)){let{initial:e,
animate:i}=t;
return{initial:!1===e||(0,
m.w)(e)?e:void 0,
animate:(0,
m.w)(i)?i:void 0}}return!1!==t.inherit?e:{}}(t,
(0,
n.useContext)(c));
return(0,
n.useMemo)(()=>({initial:e,
animate:i}),
[f(e),
f(i)])}(i),
R=g(i,
C);
if(!C&&j.B){(0,
n.useContext)(u).strict;
let e=function(t){let{drag:e,
layout:i}=B.B;
if(!e&&!i)return{};
let n={...e,...i};
return{MeasureLayout:e?.isEnabled(t)||i?.isEnabled(t)?n.MeasureLayout:void 0,
ProjectionNode:n.ProjectionNode}}(E);
k=e.MeasureLayout,
D.visualElement=function(t,
e,
i,
s,
r,
a){let{visualElement:o}=(0,
n.useContext)(c),
l=(0,
n.useContext)(u),
h=(0,
n.useContext)(V.t),
p=(0,
n.useContext)(d.Q).reducedMotion,
m=(0,
n.useRef)(null);
s=s||l.renderer,
!m.current&&s&&(m.current=s(t,
{visualState:e,
parent:o,
props:i,
presenceContext:h,
blockInitialAnimation:!!h&&!1===h.initial,
reducedMotionConfig:p,
isSVG:a}));
let f=m.current,
v=(0,
n.useContext)(U);
f&&!f.projection&&r&&("html"===f.type||"svg"===f.type)&&function(t,
e,
i,
n){let{layoutId:s,
layout:r,
drag:a,
dragConstraints:o,
layoutScroll:l,
layoutRoot:h,
layoutCrossfade:u}=e;
t.projection=new i(t.latestValues,
e["data-framer-portal-id"]?void 0:function t(e){if(e)return!1!==e.options.allowProjection?e.projection:t(e.parent)}(t.parent)),
t.projection.setOptions({layoutId:s,
layout:r,
alwaysMeasureLayout:!!a||o&&F(o),
visualElement:t,
animationType:"string"==typeof r?r:"both",
initialPromotionConfig:n,
crossfade:u,
layoutScroll:l,
layoutRoot:h})}(m.current,
i,
r,
v);
let g=(0,
n.useRef)(!1);
(0,
n.useInsertionEffect)(()=>{f&&g.current&&f.update(i,
h)});
let y=i[I.n],
x=(0,
n.useRef)(!!y&&!window.MotionHandoffIsComplete?.(y)&&window.MotionHasOptimisedAnimation?.(y));
return(0,
W.E)(()=>{f&&(g.current=!0,
window.MotionIsMounted=!0,
f.updateFeatures(),
f.scheduleRenderMicrotask(),
x.current&&f.animationState&&f.animationState.animateChanges())}),
(0,
n.useEffect)(()=>{f&&(!x.current&&f.animationState&&f.animationState.animateChanges(),
x.current&&(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(y)}),
x.current=!1),
f.enteringChildren=void 0)}),
f}(t,
R,
E,
r,
e.ProjectionNode,
a)}return(0,
l.jsxs)(c.Provider,
{value:D,
children:[k&&D.visualElement?(0,
l.jsx)(k,
{visualElement:D.visualElement,...E}):null,
function(t,
e,
i,
{latestValues:s},
r,
a=!1,
l){let h=(l??o(t)?function(t,
e,
i,
s){let r=(0,
n.useMemo)(()=>{let i=P();
return(0,
T.B)(i,
e,
(0,
b.n)(s),
t.transformTemplate,
t.style),
{...i.attrs,
style:{...i.style}}},
[e]);
if(t.style){let e={};
w(e,
t.style,
t),
r.style={...e,...r.style}}return r}:function(t,
e){let i,
s,
r={},
a=(i=t.style||{},
w(s={},
i,
t),
Object.assign(s,
function({transformTemplate:t},
e){return(0,
n.useMemo)(()=>{let i=x();
return(0,
y.O)(i,
e,
t),
Object.assign({},
i.vars,
i.style)},
[e])}(t,
e)),
s);
return t.drag&&!1!==t.dragListener&&(r.draggable=!1,
a.userSelect=a.WebkitUserSelect=a.WebkitTouchCallout="none",
a.touchAction=!0===t.drag?"none":`pan-${"x"===t.drag?"y":"x"}`),
void 0===t.tabIndex&&(t.onTap||t.onTapStart||t.whileTap)&&(r.tabIndex=0),
r.style=a,
r})(e,
s,
r,
t),
u=(0,
S.J)(e,
"string"==typeof t,
a),
d=t!==n.Fragment?{...u,...h,
ref:i}:{},
{children:c}=e,
p=(0,
n.useMemo)(()=>(0,
v.S)(c)?c.get():c,
[c]);
return(0,
n.createElement)(t,
{...d,
children:p})}(t,
i,
(A=D.visualElement,
M=(0,
n.useRef)(null),
(0,
n.useCallback)(t=>{if(t&&R.onMount&&R.onMount(t),
A&&(t?A.mount(t):A.unmount()),
s)if(t){let e=O(s,
t);
"function"==typeof e&&(M.current=e)}else M.current?(M.current(),
M.current=null):O(s,
t)},
[A,
R,
s])),
R,
C,
e,
a)]})}A.displayName=`motion.${"string"==typeof t?t:`create(${t.displayName??t.name??""})`}`;
let k=(0,
n.forwardRef)(A);
return k[L]=t,
k}var N=i(5098),
G=i(9278);
function q(t,
e,
i,
n=0,
s=1){let r=Array.from(t).sort((t,
e)=>t.sortNodePosition(e)).indexOf(e),
a=t.size,
o=(a-1)*n;
return"function"==typeof i?i(r,
a):1===s?r*n:o-r*n}function X(t,
e,
i={}){let n=(0,
N.K)(t,
e,
"exit"===i.type?t.presenceContext?.custom:void 0),
{transition:s=t.getDefaultTransition()||{}}=n||{};
i.transitionOverride&&(s=i.transitionOverride);
let r=n?()=>Promise.all((0,
G.$)(t,
n,
i)):()=>Promise.resolve(),
a=t.variantChildren&&t.variantChildren.size?(n=0)=>{let{delayChildren:r=0,
staggerChildren:a,
staggerDirection:o}=s;
return function(t,
e,
i=0,
n=0,
s=0,
r=1,
a){let o=[];
for(let l of t.variantChildren)l.notify("AnimationStart",
e),
o.push(X(l,
e,
{...a,
delay:i+("function"==typeof n?0:n)+q(t.variantChildren,
l,
n,
s,
r)}).then(()=>l.notify("AnimationComplete",
e)));
return Promise.all(o)}(t,
e,
n,
r,
a,
o,
i)}:()=>Promise.resolve(),
{when:o}=s;
if(!o)return Promise.all([r(),
a(i.delay)]);
{let[t,
e]="beforeChildren"===o?[r,
a]:[a,
r];
return t().then(()=>e())}}var K=i(10567);
function H(t,
e){if(!Array.isArray(e))return!1;
let i=e.length;
if(i!==t.length)return!1;
for(let n=0;
n<i;
n++)if(e[n]!==t[n])return!1;
return!0}var Y=i(49635);
let z=Y._.length,
Q=[...Y.U].reverse(),
Z=Y.U.length;
function _(t=!1){return{isActive:t,
protectedKeys:{},
needsAnimating:{},
prevResolvedValues:{}}}function J(){return{animate:_(!0),
whileInView:_(),
whileHover:_(),
whileTap:_(),
whileDrag:_(),
whileFocus:_(),
exit:_()}}class tt{constructor(t){this.isMounted=!1,
this.node=t}update(){}}class te extends tt{constructor(t){super(t),
t.animationState||(t.animationState=function(t){let e=e=>Promise.all(e.map(({animation:e,
options:i})=>(function(t,
e,
i={}){let n;
if(t.notify("AnimationStart",
e),
Array.isArray(e))n=Promise.all(e.map(e=>X(t,
e,
i)));
else if("string"==typeof e)n=X(t,
e,
i);
else{let s="function"==typeof e?(0,
N.K)(t,
e,
i.custom):e;
n=Promise.all((0,
G.$)(t,
s,
i))}return n.then(()=>{t.notify("AnimationComplete",
e)})})(t,
e,
i))),
i=J(),
n=!0,
s=e=>(i,
n)=>{let s=(0,
N.K)(t,
n,
"exit"===e?t.presenceContext?.custom:void 0);
if(s){let{transition:t,
transitionEnd:e,...n}=s;
i={...i,...n,...e}}return i};
function r(r){let{props:a}=t,
o=function t(e){if(!e)return;
if(!e.isControllingVariants){let i=e.parent&&t(e.parent)||{};
return void 0!==e.props.initial&&(i.initial=e.props.initial),
i}let i={};
for(let t=0;
t<z;
t++){let n=Y._[t],
s=e.props[n];
((0,
m.w)(s)||!1===s)&&(i[n]=s)}return i}(t.parent)||{},
l=[],
h=new Set,
u={},
d=1/0;
for(let e=0;
e<Z;
e++){var c,
p;
let f=Q[e],
v=i[f],
g=void 0!==a[f]?a[f]:o[f],
y=(0,
m.w)(g),
x=f===r?v.isActive:null;
!1===x&&(d=e);
let w=g===o[f]&&g!==a[f]&&y;
if(w&&n&&t.manuallyAnimateOnMount&&(w=!1),
v.protectedKeys={...u},
!v.isActive&&null===x||!g&&!v.prevProp||(0,
A.N)(g)||"boolean"==typeof g)continue;
let T=(c=v.prevProp,
"string"==typeof(p=g)?p!==c:!!Array.isArray(p)&&!H(p,
c)),
P=T||f===r&&v.isActive&&!w&&y||e>d&&y,
b=!1,
S=Array.isArray(g)?g:[g],
V=S.reduce(s(f),
{});
!1===x&&(V={});
let{prevResolvedValues:k={}}=v,
M={...k,...V},
E=e=>{P=!0,
h.has(e)&&(b=!0,
h.delete(e)),
v.needsAnimating[e]=!0;
let i=t.getValue(e);
i&&(i.liveStyle=!1)};
for(let t in M){let e=V[t],
i=k[t];
if(!u.hasOwnProperty(t))((0,
K.p)(e)&&(0,
K.p)(i)?H(e,
i):e===i)?void 0!==e&&h.has(t)?E(t):v.protectedKeys[t]=!0:null!=e?E(t):h.add(t)}v.prevProp=g,
v.prevResolvedValues=V,
v.isActive&&(u={...u,...V}),
n&&t.blockInitialAnimation&&(P=!1);
let C=w&&T,
D=!C||b;
P&&D&&l.push(...S.map(e=>{let i={type:f};
if("string"==typeof e&&n&&!C&&t.manuallyAnimateOnMount&&t.parent){let{parent:n}=t,
s=(0,
N.K)(n,
e);
if(n.enteringChildren&&s){let{delayChildren:e}=s.transition||{};
i.delay=q(n.enteringChildren,
t,
e)}}return{animation:e,
options:i}}))}if(h.size){let e={};
if("boolean"!=typeof a.initial){let i=(0,
N.K)(t,
Array.isArray(a.initial)?a.initial[0]:a.initial);
i&&i.transition&&(e.transition=i.transition)}h.forEach(i=>{let n=t.getBaseTarget(i),
s=t.getValue(i);
s&&(s.liveStyle=!0),
e[i]=n??null}),
l.push({animation:e})}let f=!!l.length;
return n&&(!1===a.initial||a.initial===a.animate)&&!t.manuallyAnimateOnMount&&(f=!1),
n=!1,
f?e(l):Promise.resolve()}return{animateChanges:r,
setActive:function(e,
n){if(i[e].isActive===n)return Promise.resolve();
t.variantChildren?.forEach(t=>t.animationState?.setActive(e,
n)),
i[e].isActive=n;
let s=r(e);
for(let t in i)i[t].protectedKeys={};
return s},
setAnimateFunction:function(i){e=i(t)},
getState:()=>i,
reset:()=>{i=J()}}}(t))}updateAnimationControlsSubscription(){let{animate:t}=this.node.getProps();
(0,
A.N)(t)&&(this.unmountControls=t.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){let{animate:t}=this.node.getProps(),
{animate:e}=this.node.prevProps||{};
t!==e&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),
this.unmountControls?.()}}let ti=0;
class tn extends tt{constructor(){super(...arguments),
this.id=ti++}update(){if(!this.node.presenceContext)return;
let{isPresent:t,
onExitComplete:e}=this.node.presenceContext,
{isPresent:i}=this.node.prevPresenceContext||{};
if(!this.node.animationState||t===i)return;
let n=this.node.animationState.setActive("exit",
!t);
e&&!t&&n.then(()=>{e(this.id)})}mount(){let{register:t,
onExitComplete:e}=this.node.presenceContext||{};
e&&e(this.id),
t&&(this.unmount=t(this.id))}unmount(){}}var ts=i(46314);
let tr={x:!1,
y:!1};
var ta=i(29653),
to=i(54656),
tl=i(98611),
th=i(62879),
tu=i(78086);
function td(t,
e,
i,
n={passive:!0}){return t.addEventListener(e,
i,
n),
()=>t.removeEventListener(e,
i)}let tc=t=>"mouse"===t.pointerType?"number"!=typeof t.button||t.button<=0:!1!==t.isPrimary;
function tp(t){return{point:{x:t.pageX,
y:t.pageY}}}function tm(t,
e,
i,
n){return td(t,
e,
t=>tc(t)&&i(t,
tp(t)),
n)}var tf=i(96827);
function tv(t){return t.max-t.min}function tg(t,
e,
i,
n=.5){t.origin=n,
t.originPoint=(0,
tl.k)(e.min,
e.max,
t.origin),
t.scale=tv(i)/tv(e),
t.translate=(0,
tl.k)(i.min,
i.max,
t.origin)-t.originPoint,
(t.scale>=.9999&&t.scale<=1.0001||isNaN(t.scale))&&(t.scale=1),
(t.translate>=-.01&&t.translate<=.01||isNaN(t.translate))&&(t.translate=0)}function ty(t,
e,
i,
n){tg(t.x,
e.x,
i.x,
n?n.originX:void 0),
tg(t.y,
e.y,
i.y,
n?n.originY:void 0)}function tx(t,
e,
i){t.min=i.min+e.min,
t.max=t.min+tv(e)}function tw(t,
e,
i){t.min=e.min-i.min,
t.max=t.min+tv(e)}function tT(t,
e,
i){tw(t.x,
e.x,
i.x),
tw(t.y,
e.y,
i.y)}var tP=i(26941);
function tb(t){return[t("x"),
t("y")]}var tS=i(51894);
let tA=({current:t})=>t?t.ownerDocument.defaultView:null;
var tV=i(55512),
tk=i(22506),
tM=i(3264);
let tE=(t,
e)=>Math.abs(t-e);
class tC{constructor(t,
e,
{transformPagePoint:i,
contextWindow:n=window,
dragSnapToOrigin:s=!1,
distanceThreshold:r=3}={}){if(this.startEvent=null,
this.lastMoveEvent=null,
this.lastMoveEventInfo=null,
this.handlers={},
this.contextWindow=window,
this.updatePoint=()=>{var t,
e;
if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;
let i=tj(this.lastMoveEventInfo,
this.history),
n=null!==this.startEvent,
s=(t=i.offset,
e={x:0,
y:0},
Math.sqrt(tE(t.x,
e.x)**2+tE(t.y,
e.y)**2)>=this.distanceThreshold);
if(!n&&!s)return;
let{point:r}=i,
{timestamp:a}=to.uv;
this.history.push({...r,
timestamp:a});
let{onStart:o,
onMove:l}=this.handlers;
n||(o&&o(this.lastMoveEvent,
i),
this.startEvent=this.lastMoveEvent),
l&&l(this.lastMoveEvent,
i)},
this.handlePointerMove=(t,
e)=>{this.lastMoveEvent=t,
this.lastMoveEventInfo=tD(e,
this.transformPagePoint),
to.Gt.update(this.updatePoint,
!0)},
this.handlePointerUp=(t,
e)=>{this.end();
let{onEnd:i,
onSessionEnd:n,
resumeAnimation:s}=this.handlers;
if(this.dragSnapToOrigin&&s&&s(),
!(this.lastMoveEvent&&this.lastMoveEventInfo))return;
let r=tj("pointercancel"===t.type?this.lastMoveEventInfo:tD(e,
this.transformPagePoint),
this.history);
this.startEvent&&i&&i(t,
r),
n&&n(t,
r)},
!tc(t))return;
this.dragSnapToOrigin=s,
this.handlers=e,
this.transformPagePoint=i,
this.distanceThreshold=r,
this.contextWindow=n||window;
const a=tD(tp(t),
this.transformPagePoint),
{point:o}=a,
{timestamp:l}=to.uv;
this.history=[{...o,
timestamp:l}];
const{onSessionStart:h}=e;
h&&h(t,
tj(a,
this.history)),
this.removeListeners=(0,
tk.F)(tm(this.contextWindow,
"pointermove",
this.handlePointerMove),
tm(this.contextWindow,
"pointerup",
this.handlePointerUp),
tm(this.contextWindow,
"pointercancel",
this.handlePointerUp))}updateHandlers(t){this.handlers=t}end(){this.removeListeners&&this.removeListeners(),
(0,
to.WG)(this.updatePoint)}}function tD(t,
e){return e?{point:e(t.point)}:t}function tR(t,
e){return{x:t.x-e.x,
y:t.y-e.y}}function tj({point:t},
e){return{point:t,
delta:tR(t,
tB(e)),
offset:tR(t,
e[0]),
velocity:function(t,
e){if(t.length<2)return{x:0,
y:0};
let i=t.length-1,
n=null,
s=tB(t);
for(;
i>=0&&(n=t[i],
!(s.timestamp-n.timestamp>(0,
tM.f)(.1)));)i--;
if(!n)return{x:0,
y:0};
let r=(0,
tM.X)(s.timestamp-n.timestamp);
if(0===r)return{x:0,
y:0};
let a={x:(s.x-n.x)/r,
y:(s.y-n.y)/r};
return a.x===1/0&&(a.x=0),
a.y===1/0&&(a.y=0),
a}(e,.1)}}function tB(t){return t[t.length-1]}var tL=i(59667),
tF=i(62369);
function tO(t,
e,
i){return{min:void 0!==e?t.min+e:void 0,
max:void 0!==i?t.max+i-(t.max-t.min):void 0}}function tI(t,
e){let i=e.min-t.min,
n=e.max-t.max;
return e.max-e.min<t.max-t.min&&([i,
n]=[n,
i]),
{min:i,
max:n}}function tU(t,
e,
i){return{min:tW(t,
e),
max:tW(t,
i)}}function tW(t,
e){return"number"==typeof t?t:t[e]||0}let t$=new WeakMap;
class tN{constructor(t){this.openDragLock=null,
this.isDragging=!1,
this.currentDirection=null,
this.originPoint={x:0,
y:0},
this.constraints=!1,
this.hasMutatedConstraints=!1,
this.elastic=(0,
tP.ge)(),
this.latestPointerEvent=null,
this.latestPanInfo=null,
this.visualElement=t}start(t,
{snapToCursor:e=!1,
distanceThreshold:i}={}){let{presenceContext:n}=this.visualElement;
if(n&&!1===n.isPresent)return;
let s=t=>{let{dragSnapToOrigin:i}=this.getProps();
i?this.pauseAnimation():this.stopAnimation(),
e&&this.snapToCursor(tp(t).point)},
r=(t,
e)=>{let{drag:i,
dragPropagation:n,
onDragStart:s}=this.getProps();
if(i&&!n&&(this.openDragLock&&this.openDragLock(),
this.openDragLock=function(t){if("x"===t||"y"===t)if(tr[t])return null;
else return tr[t]=!0,
()=>{tr[t]=!1};
return tr.x||tr.y?null:(tr.x=tr.y=!0,
()=>{tr.x=tr.y=!1})}(i),
!this.openDragLock))return;
this.latestPointerEvent=t,
this.latestPanInfo=e,
this.isDragging=!0,
this.currentDirection=null,
this.resolveConstraints(),
this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,
this.visualElement.projection.target=void 0),
tb(t=>{let e=this.getAxisMotionValue(t).get()||0;
if(ta.KN.test(e)){let{projection:i}=this.visualElement;
if(i&&i.layout){let n=i.layout.layoutBox[t];
n&&(e=tv(n)*(parseFloat(e)/100))}}this.originPoint[t]=e}),
s&&to.Gt.postRender(()=>s(t,
e)),
(0,
tV.g)(this.visualElement,
"transform");
let{animationState:r}=this.visualElement;
r&&r.setActive("whileDrag",
!0)},
a=(t,
e)=>{this.latestPointerEvent=t,
this.latestPanInfo=e;
let{dragPropagation:i,
dragDirectionLock:n,
onDirectionLock:s,
onDrag:r}=this.getProps();
if(!i&&!this.openDragLock)return;
let{offset:a}=e;
if(n&&null===this.currentDirection){this.currentDirection=function(t,
e=10){let i=null;
return Math.abs(t.y)>e?i="y":Math.abs(t.x)>e&&(i="x"),
i}(a),
null!==this.currentDirection&&s&&s(this.currentDirection);
return}this.updateAxis("x",
e.point,
a),
this.updateAxis("y",
e.point,
a),
this.visualElement.render(),
r&&r(t,
e)},
o=(t,
e)=>{this.latestPointerEvent=t,
this.latestPanInfo=e,
this.stop(t,
e),
this.latestPointerEvent=null,
this.latestPanInfo=null},
l=()=>tb(t=>"paused"===this.getAnimationState(t)&&this.getAxisMotionValue(t).animation?.play()),
{dragSnapToOrigin:h}=this.getProps();
this.panSession=new tC(t,
{onSessionStart:s,
onStart:r,
onMove:a,
onSessionEnd:o,
resumeAnimation:l},
{transformPagePoint:this.visualElement.getTransformPagePoint(),
dragSnapToOrigin:h,
distanceThreshold:i,
contextWindow:tA(this.visualElement)})}stop(t,
e){let i=t||this.latestPointerEvent,
n=e||this.latestPanInfo,
s=this.isDragging;
if(this.cancel(),
!s||!n||!i)return;
let{velocity:r}=n;
this.startAnimation(r);
let{onDragEnd:a}=this.getProps();
a&&to.Gt.postRender(()=>a(i,
n))}cancel(){this.isDragging=!1;
let{projection:t,
animationState:e}=this.visualElement;
t&&(t.isAnimationBlocked=!1),
this.panSession&&this.panSession.end(),
this.panSession=void 0;
let{dragPropagation:i}=this.getProps();
!i&&this.openDragLock&&(this.openDragLock(),
this.openDragLock=null),
e&&e.setActive("whileDrag",
!1)}updateAxis(t,
e,
i){let{drag:n}=this.getProps();
if(!i||!tG(t,
n,
this.currentDirection))return;
let s=this.getAxisMotionValue(t),
r=this.originPoint[t]+i[t];
this.constraints&&this.constraints[t]&&(r=function(t,
{min:e,
max:i},
n){return void 0!==e&&t<e?t=n?(0,
tl.k)(e,
t,
n.min):Math.max(t,
e):void 0!==i&&t>i&&(t=n?(0,
tl.k)(i,
t,
n.max):Math.min(t,
i)),
t}(r,
this.constraints[t],
this.elastic[t])),
s.set(r)}resolveConstraints(){let{dragConstraints:t,
dragElastic:e}=this.getProps(),
i=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,
n=this.constraints;
t&&F(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&i?this.constraints=function(t,
{top:e,
left:i,
bottom:n,
right:s}){return{x:tO(t.x,
i,
s),
y:tO(t.y,
e,
n)}}(i.layoutBox,
t):this.constraints=!1,
this.elastic=function(t=.35){return!1===t?t=0:!0===t&&(t=.35),
{x:tU(t,
"left",
"right"),
y:tU(t,
"top",
"bottom")}}(e),
n!==this.constraints&&i&&this.constraints&&!this.hasMutatedConstraints&&tb(t=>{var e,
n;
let s;
!1!==this.constraints&&this.getAxisMotionValue(t)&&(this.constraints[t]=(e=i.layoutBox[t],
n=this.constraints[t],
s={},
void 0!==n.min&&(s.min=n.min-e.min),
void 0!==n.max&&(s.max=n.max-e.min),
s))})}resolveRefConstraints(){var t;
let{dragConstraints:e,
onMeasureDragConstraints:i}=this.getProps();
if(!e||!F(e))return!1;
let n=e.current;
(0,
th.V)(null!==n,
"If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.",
"drag-constraints-ref");
let{projection:s}=this.visualElement;
if(!s||!s.layout)return!1;
let r=(0,
tS.L)(n,
s.root,
this.visualElement.getTransformPagePoint()),
a=(t=s.layout.layoutBox,
{x:tI(t.x,
r.x),
y:tI(t.y,
r.y)});
if(i){let t=i((0,
tf.pA)(a));
this.hasMutatedConstraints=!!t,
t&&(a=(0,
tf.FY)(t))}return a}startAnimation(t){let{drag:e,
dragMomentum:i,
dragElastic:n,
dragTransition:s,
dragSnapToOrigin:r,
onDragTransitionEnd:a}=this.getProps(),
o=this.constraints||{};
return Promise.all(tb(a=>{if(!tG(a,
e,
this.currentDirection))return;
let l=o&&o[a]||{};
r&&(l={min:0,
max:0});
let h={type:"inertia",
velocity:i?t[a]:0,
bounceStiffness:n?200:1e6,
bounceDamping:n?40:1e7,
timeConstant:750,
restDelta:1,
restSpeed:10,...s,...l};
return this.startAxisValueAnimation(a,
h)})).then(a)}startAxisValueAnimation(t,
e){let i=this.getAxisMotionValue(t);
return(0,
tV.g)(this.visualElement,
t),
i.start((0,
tu.f)(t,
i,
0,
e,
this.visualElement,
!1))}stopAnimation(){tb(t=>this.getAxisMotionValue(t).stop())}pauseAnimation(){tb(t=>this.getAxisMotionValue(t).animation?.pause())}getAnimationState(t){return this.getAxisMotionValue(t).animation?.state}getAxisMotionValue(t){let e=`_drag${t.toUpperCase()}`,
i=this.visualElement.getProps();
return i[e]||this.visualElement.getValue(t,
(i.initial?i.initial[t]:void 0)||0)}snapToCursor(t){tb(e=>{let{drag:i}=this.getProps();
if(!tG(e,
i,
this.currentDirection))return;
let{projection:n}=this.visualElement,
s=this.getAxisMotionValue(e);
if(n&&n.layout){let{min:i,
max:r}=n.layout.layoutBox[e],
a=s.get()||0;
s.set(t[e]-(0,
tl.k)(i,
r,.5)+a)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;
let{drag:t,
dragConstraints:e}=this.getProps(),
{projection:i}=this.visualElement;
if(!F(e)||!i||!this.constraints)return;
this.stopAnimation();
let n={x:0,
y:0};
tb(t=>{let e=this.getAxisMotionValue(t);
if(e&&!1!==this.constraints){var i,
s;
let r,
a,
o,
l=e.get();
n[t]=(i={min:l,
max:l},
s=this.constraints[t],
r=.5,
a=tv(i),
(o=tv(s))>a?r=(0,
tL.q)(s.min,
s.max-a,
i.min):a>o&&(r=(0,
tL.q)(i.min,
i.max-o,
s.min)),
(0,
tF.q)(0,
1,
r))}});
let{transformTemplate:s}=this.visualElement.getProps();
this.visualElement.current.style.transform=s?s({},
""):"none",
i.root&&i.root.updateScroll(),
i.updateLayout(),
this.resolveConstraints(),
tb(e=>{if(!tG(e,
t,
null))return;
let i=this.getAxisMotionValue(e),
{min:s,
max:r}=this.constraints[e];
i.set((0,
tl.k)(s,
r,
n[e]))})}addListeners(){if(!this.visualElement.current)return;
t$.set(this.visualElement,
this);
let t=tm(this.visualElement.current,
"pointerdown",
t=>{let{drag:e,
dragListener:i=!0}=this.getProps();
e&&i&&this.start(t)}),
e=()=>{let{dragConstraints:t}=this.getProps();
F(t)&&t.current&&(this.constraints=this.resolveRefConstraints())},
{projection:i}=this.visualElement,
n=i.addEventListener("measure",
e);
i&&!i.layout&&(i.root&&i.root.updateScroll(),
i.updateLayout()),
to.Gt.read(e);
let s=td(window,
"resize",
()=>this.scalePositionWithinConstraints()),
r=i.addEventListener("didUpdate",
({delta:t,
hasLayoutChanged:e})=>{this.isDragging&&e&&(tb(e=>{let i=this.getAxisMotionValue(e);
i&&(this.originPoint[e]+=t[e].translate,
i.set(i.get()+t[e].translate))}),
this.visualElement.render())});
return()=>{s(),
t(),
n(),
r&&r()}}getProps(){let t=this.visualElement.getProps(),
{drag:e=!1,
dragDirectionLock:i=!1,
dragPropagation:n=!1,
dragConstraints:s=!1,
dragElastic:r=.35,
dragMomentum:a=!0}=t;
return{...t,
drag:e,
dragDirectionLock:i,
dragPropagation:n,
dragConstraints:s,
dragElastic:r,
dragMomentum:a}}}function tG(t,
e,
i){return(!0===e||e===t)&&(null===i||i===t)}class tq extends tt{constructor(t){super(t),
this.removeGroupControls=ts.l,
this.removeListeners=ts.l,
this.controls=new tN(t)}mount(){let{dragControls:t}=this.node.getProps();
t&&(this.removeGroupControls=t.subscribe(this.controls)),
this.removeListeners=this.controls.addListeners()||ts.l}update(){let{dragControls:t}=this.node.getProps(),
{dragControls:e}=this.node.prevProps||{};
t!==e&&(this.removeGroupControls(),
t&&(this.removeGroupControls=t.subscribe(this.controls)))}unmount(){this.removeGroupControls(),
this.removeListeners()}}let tX=t=>(e,
i)=>{t&&to.Gt.postRender(()=>t(e,
i))};
class tK extends tt{constructor(){super(...arguments),
this.removePointerDownListener=ts.l}onPointerDown(t){this.session=new tC(t,
this.createPanHandlers(),
{transformPagePoint:this.node.getTransformPagePoint(),
contextWindow:tA(this.node)})}createPanHandlers(){let{onPanSessionStart:t,
onPanStart:e,
onPan:i,
onPanEnd:n}=this.node.getProps();
return{onSessionStart:tX(t),
onStart:tX(e),
onMove:i,
onEnd:(t,
e)=>{delete this.session,
n&&to.Gt.postRender(()=>n(t,
e))}}}mount(){this.removePointerDownListener=tm(this.node.current,
"pointerdown",
t=>this.onPointerDown(t))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),
this.session&&this.session.end()}}var tH=i(2980),
tY=i(39003);
let tz={hasAnimatedSinceResize:!0,
hasEverUpdated:!1},
tQ=!1;
class tZ extends n.Component{componentDidMount(){let{visualElement:t,
layoutGroup:e,
switchLayoutGroup:i,
layoutId:n}=this.props,
{projection:s}=t;
s&&(e.group&&e.group.add(s),
i&&i.register&&n&&i.register(s),
tQ&&s.root.didUpdate(),
s.addEventListener("animationComplete",
()=>{this.safeToRemove()}),
s.setOptions({...s.options,
onExitComplete:()=>this.safeToRemove()})),
tz.hasEverUpdated=!0}getSnapshotBeforeUpdate(t){let{layoutDependency:e,
visualElement:i,
drag:n,
isPresent:s}=this.props,
{projection:r}=i;
return r&&(r.isPresent=s,
tQ=!0,
n||t.layoutDependency!==e||void 0===e||t.isPresent!==s?r.willUpdate():this.safeToRemove(),
t.isPresent!==s&&(s?r.promote():r.relegate()||to.Gt.postRender(()=>{let t=r.getStack();
t&&t.members.length||this.safeToRemove()}))),
null}componentDidUpdate(){let{projection:t}=this.props.visualElement;
t&&(t.root.didUpdate(),
tH.k.postRender(()=>{!t.currentAnimation&&t.isLead()&&this.safeToRemove()}))}componentWillUnmount(){let{visualElement:t,
layoutGroup:e,
switchLayoutGroup:i}=this.props,
{projection:n}=t;
tQ=!0,
n&&(n.scheduleCheckAfterUnmount(),
e&&e.group&&e.group.remove(n),
i&&i.deregister&&i.deregister(n))}safeToRemove(){let{safeToRemove:t}=this.props;
t&&t()}render(){return null}}function t_(t){let[e,
i]=(0,
tY.xQ)(),
s=(0,
n.useContext)(h.L);
return(0,
l.jsx)(tZ,
{...t,
layoutGroup:s,
switchLayoutGroup:(0,
n.useContext)(U),
isPresent:e,
safeToRemove:i})}var tJ=i(75441),
t0=i(76399),
t1=i(4270),
t9=i(79088),
t2=i(96830),
t5=i(69295),
t6=i(37377),
t4=i(8671),
t3=i(73915),
t7=i(85905),
t8=i(14727);
let et=(t,
e)=>t.depth-e.depth;
class ee{constructor(){this.children=[],
this.isDirty=!1}add(t){(0,
t8.Kq)(this.children,
t),
this.isDirty=!0}remove(t){(0,
t8.Ai)(this.children,
t),
this.isDirty=!0}forEach(t){this.isDirty&&this.children.sort(et),
this.isDirty=!1,
this.children.forEach(t)}}var ei=i(40611);
let en=["TopLeft",
"TopRight",
"BottomLeft",
"BottomRight"],
es=en.length,
er=t=>"string"==typeof t?parseFloat(t):t,
ea=t=>"number"==typeof t||ta.px.test(t);
function eo(t,
e){return void 0!==t[e]?t[e]:t.borderRadius}let el=eu(0,.5,
ei.yT),
eh=eu(.5,.95,
ts.l);
function eu(t,
e,
i){return n=>n<t?0:n>e?1:i((0,
tL.q)(t,
e,
n))}function ed(t,
e){t.min=e.min,
t.max=e.max}function ec(t,
e){ed(t.x,
e.x),
ed(t.y,
e.y)}function ep(t,
e){t.translate=e.translate,
t.scale=e.scale,
t.originPoint=e.originPoint,
t.origin=e.origin}var em=i(9798);
function ef(t,
e,
i,
n,
s){return t-=e,
t=(0,
em.hq)(t,
1/i,
n),
void 0!==s&&(t=(0,
em.hq)(t,
1/s,
n)),
t}function ev(t,
e,
[i,
n,
s],
r,
a){!function(t,
e=0,
i=1,
n=.5,
s,
r=t,
a=t){if(ta.KN.test(e)&&(e=parseFloat(e),
e=(0,
tl.k)(a.min,
a.max,
e/100)-a.min),
"number"!=typeof e)return;
let o=(0,
tl.k)(r.min,
r.max,
n);
t===r&&(o-=e),
t.min=ef(t.min,
e,
i,
o,
s),
t.max=ef(t.max,
e,
i,
o,
s)}(t,
e[i],
e[n],
e[s],
e.scale,
r,
a)}let eg=["x",
"scaleX",
"originX"],
ey=["y",
"scaleY",
"originY"];
function ex(t,
e,
i,
n){ev(t.x,
e,
eg,
i?i.x:void 0,
n?n.x:void 0),
ev(t.y,
e,
ey,
i?i.y:void 0,
n?n.y:void 0)}function ew(t){return 0===t.translate&&1===t.scale}function eT(t){return ew(t.x)&&ew(t.y)}function eP(t,
e){return t.min===e.min&&t.max===e.max}function eb(t,
e){return Math.round(t.min)===Math.round(e.min)&&Math.round(t.max)===Math.round(e.max)}function eS(t,
e){return eb(t.x,
e.x)&&eb(t.y,
e.y)}function eA(t){return tv(t.x)/tv(t.y)}function eV(t,
e){return t.translate===e.translate&&t.scale===e.scale&&t.originPoint===e.originPoint}class ek{constructor(){this.members=[]}add(t){(0,
t8.Kq)(this.members,
t),
t.scheduleRender()}remove(t){if((0,
t8.Ai)(this.members,
t),
t===this.prevLead&&(this.prevLead=void 0),
t===this.lead){let t=this.members[this.members.length-1];
t&&this.promote(t)}}relegate(t){let e,
i=this.members.findIndex(e=>t===e);
if(0===i)return!1;
for(let t=i;
t>=0;
t--){let i=this.members[t];
if(!1!==i.isPresent){e=i;
break}}return!!e&&(this.promote(e),
!0)}promote(t,
e){let i=this.lead;
if(t!==i&&(this.prevLead=i,
this.lead=t,
t.show(),
i)){i.instance&&i.scheduleRender(),
t.scheduleRender(),
t.resumeFrom=i,
e&&(t.resumeFrom.preserveOpacity=!0),
i.snapshot&&(t.snapshot=i.snapshot,
t.snapshot.latestValues=i.animationValues||i.latestValues),
t.root&&t.root.isUpdating&&(t.isLayoutDirty=!0);
let{crossfade:n}=t.options;
!1===n&&i.hide()}}exitAnimationComplete(){this.members.forEach(t=>{let{options:e,
resumingFrom:i}=t;
e.onExitComplete&&e.onExitComplete(),
i&&i.options.onExitComplete&&i.options.onExitComplete()})}scheduleRender(){this.members.forEach(t=>{t.instance&&t.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}var eM=i(17574),
eE=i(96893);
let eC={nodes:0,
calculatedTargetDeltas:0,
calculatedProjections:0},
eD=["",
"X",
"Y",
"Z"],
eR=0;
function ej(t,
e,
i,
n){let{latestValues:s}=e;
s[t]&&(i[t]=s[t],
e.setStaticValue(t,
0),
n&&(n[t]=0))}function eB({attachResizeListener:t,
defaultParent:e,
measureScroll:i,
checkIsScrollRoot:n,
resetTransform:s}){return class{constructor(t={},
i=e?.()){this.id=eR++,
this.animationId=0,
this.animationCommitId=0,
this.children=new Set,
this.options={},
this.isTreeAnimating=!1,
this.isAnimationBlocked=!1,
this.isLayoutDirty=!1,
this.isProjectionDirty=!1,
this.isSharedProjectionDirty=!1,
this.isTransformDirty=!1,
this.updateManuallyBlocked=!1,
this.updateBlockedByResize=!1,
this.isUpdating=!1,
this.isSVG=!1,
this.needsReset=!1,
this.shouldResetTransform=!1,
this.hasCheckedOptimisedAppear=!1,
this.treeScale={x:1,
y:1},
this.eventHandlers=new Map,
this.hasTreeAnimated=!1,
this.layoutVersion=0,
this.updateScheduled=!1,
this.scheduleUpdate=()=>this.update(),
this.projectionUpdateScheduled=!1,
this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,
this.clearAllSnapshots())},
this.updateProjection=()=>{this.projectionUpdateScheduled=!1,
tJ.Q.value&&(eC.nodes=eC.calculatedTargetDeltas=eC.calculatedProjections=0),
this.nodes.forEach(eO),
this.nodes.forEach(eq),
this.nodes.forEach(eX),
this.nodes.forEach(eI),
tJ.Q.addProjectionMetrics&&tJ.Q.addProjectionMetrics(eC)},
this.resolvedRelativeTargetAt=0,
this.linkedParentVersion=0,
this.hasProjected=!1,
this.isVisible=!0,
this.animationProgress=0,
this.sharedNodes=new Map,
this.latestValues=t,
this.root=i?i.root||i:this,
this.path=i?[...i.path,
i]:[],
this.parent=i,
this.depth=i?i.depth+1:0;
for(let t=0;
t<this.path.length;
t++)this.path[t].shouldResetTransform=!0;
this.root===this&&(this.nodes=new ee)}addEventListener(t,
e){return this.eventHandlers.has(t)||this.eventHandlers.set(t,
new t4.v),
this.eventHandlers.get(t).add(e)}notifyListeners(t,...e){let i=this.eventHandlers.get(t);
i&&i.notify(...e)}hasListeners(t){return this.eventHandlers.has(t)}mount(e){if(this.instance)return;
this.isSVG=(0,
t0.x)(e)&&!(0,
t1.h)(e),
this.instance=e;
let{layoutId:i,
layout:n,
visualElement:s}=this.options;
if(s&&!s.current&&s.mount(e),
this.root.nodes.add(this),
this.parent&&this.parent.children.add(this),
this.root.hasTreeAnimated&&(n||i)&&(this.isLayoutDirty=!0),
t){let i,
n=0,
s=()=>this.root.updateBlockedByResize=!1;
to.Gt.read(()=>{n=window.innerWidth}),
t(e,
()=>{let t=window.innerWidth;
if(t!==n){let e,
r;
n=t,
this.root.updateBlockedByResize=!0,
i&&i(),
e=t2.k.now(),
r=({timestamp:t})=>{let i=t-e;
i>=250&&((0,
to.WG)(r),
s(i-250))},
to.Gt.setup(r,
!0),
i=()=>(0,
to.WG)(r),
tz.hasAnimatedSinceResize&&(tz.hasAnimatedSinceResize=!1,
this.nodes.forEach(eG))}})}i&&this.root.registerSharedNode(i,
this),
!1!==this.options.animate&&s&&(i||n)&&this.addEventListener("didUpdate",
({delta:t,
hasLayoutChanged:e,
hasRelativeLayoutChanged:i,
layout:n})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,
this.relativeTarget=void 0;
return}let r=this.options.transition||s.getDefaultTransition()||eZ,
{onLayoutAnimationStart:a,
onLayoutAnimationComplete:o}=s.getProps(),
l=!this.targetLayout||!eS(this.targetLayout,
n),
h=!e&&i;
if(this.options.layoutRoot||this.resumeFrom||h||e&&(l||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,
this.resumingFrom.resumingFrom=void 0);
let e={...(0,
t9.r)(r,
"layout"),
onPlay:a,
onComplete:o};
(s.shouldReduceMotion||this.options.layoutRoot)&&(e.delay=0,
e.type=!1),
this.startAnimation(e),
this.setAnimationOrigin(t,
h)}else e||eG(this),
this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();
this.targetLayout=n})}unmount(){this.options.layoutId&&this.willUpdate(),
this.root.nodes.remove(this);
let t=this.getStack();
t&&t.remove(this),
this.parent&&this.parent.children.delete(this),
this.instance=void 0,
this.eventHandlers.clear(),
(0,
to.WG)(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){!this.isUpdateBlocked()&&(this.isUpdating=!0,
this.nodes&&this.nodes.forEach(eK),
this.animationId++)}getTransformTemplate(){let{visualElement:t}=this.options;
return t&&t.getProps().transformTemplate}willUpdate(t=!0){if(this.root.hasTreeAnimated=!0,
this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();
return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&function t(e){if(e.hasCheckedOptimisedAppear=!0,
e.root===e)return;
let{visualElement:i}=e.options;
if(!i)return;
let n=(0,
t7.P)(i);
if(window.MotionHasOptimisedAnimation(n,
"transform")){let{layout:t,
layoutId:i}=e.options;
window.MotionCancelOptimisedAnimation(n,
"transform",
to.Gt,
!(t||i))}let{parent:s}=e;
s&&!s.hasCheckedOptimisedAppear&&t(s)}(this),
this.root.isUpdating||this.root.startUpdate(),
this.isLayoutDirty)return;
this.isLayoutDirty=!0;
for(let t=0;
t<this.path.length;
t++){let e=this.path[t];
e.shouldResetTransform=!0,
e.updateScroll("snapshot"),
e.options.layoutRoot&&e.willUpdate(!1)}let{layoutId:e,
layout:i}=this.options;
if(void 0===e&&!i)return;
let n=this.getTransformTemplate();
this.prevTransformTemplateValue=n?n(this.latestValues,
""):void 0,
this.updateSnapshot(),
t&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,
this.isUpdateBlocked()){this.unblockUpdate(),
this.clearAllSnapshots(),
this.nodes.forEach(eW);
return}if(this.animationId<=this.animationCommitId)return void this.nodes.forEach(e$);
this.animationCommitId=this.animationId,
this.isUpdating?(this.isUpdating=!1,
this.nodes.forEach(eN),
this.nodes.forEach(eL),
this.nodes.forEach(eF)):this.nodes.forEach(e$),
this.clearAllSnapshots();
let t=t2.k.now();
to.uv.delta=(0,
tF.q)(0,
1e3/60,
t-to.uv.timestamp),
to.uv.timestamp=t,
to.uv.isProcessing=!0,
to.PP.update.process(to.uv),
to.PP.preRender.process(to.uv),
to.PP.render.process(to.uv),
to.uv.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,
tH.k.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(eU),
this.sharedNodes.forEach(eH)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,
to.Gt.preRender(this.updateProjection,
!1,
!0))}scheduleCheckAfterUnmount(){to.Gt.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){!this.snapshot&&this.instance&&(this.snapshot=this.measure(),
!this.snapshot||tv(this.snapshot.measuredBox.x)||tv(this.snapshot.measuredBox.y)||(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),
!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;
if(this.resumeFrom&&!this.resumeFrom.instance)for(let t=0;
t<this.path.length;
t++)this.path[t].updateScroll();
let t=this.layout;
this.layout=this.measure(!1),
this.layoutVersion++,
this.layoutCorrected=(0,
tP.ge)(),
this.isLayoutDirty=!1,
this.projectionDelta=void 0,
this.notifyListeners("measure",
this.layout.layoutBox);
let{visualElement:e}=this.options;
e&&e.notify("LayoutMeasure",
this.layout.layoutBox,
t?t.layoutBox:void 0)}updateScroll(t="measure"){let e=!!(this.options.layoutScroll&&this.instance);
if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===t&&(e=!1),
e&&this.instance){let e=n(this.instance);
this.scroll={animationId:this.root.animationId,
phase:t,
isRoot:e,
offset:i(this.instance),
wasRoot:this.scroll?this.scroll.isRoot:e}}}resetTransform(){if(!s)return;
let t=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,
e=this.projectionDelta&&!eT(this.projectionDelta),
i=this.getTransformTemplate(),
n=i?i(this.latestValues,
""):void 0,
r=n!==this.prevTransformTemplateValue;
t&&this.instance&&(e||(0,
eE.HD)(this.latestValues)||r)&&(s(this.instance,
n),
this.shouldResetTransform=!1,
this.scheduleRender())}measure(t=!0){var e;
let i=this.measurePageBox(),
n=this.removeElementScroll(i);
return t&&(n=this.removeTransform(n)),
e0((e=n).x),
e0(e.y),
{animationId:this.root.animationId,
measuredBox:i,
layoutBox:n,
latestValues:{},
source:this.id}}measurePageBox(){let{visualElement:t}=this.options;
if(!t)return(0,
tP.ge)();
let e=t.measureViewportBox();
if(!(this.scroll?.wasRoot||this.path.some(e9))){let{scroll:t}=this.root;
t&&((0,
em.Ql)(e.x,
t.offset.x),
(0,
em.Ql)(e.y,
t.offset.y))}return e}removeElementScroll(t){let e=(0,
tP.ge)();
if(ec(e,
t),
this.scroll?.wasRoot)return e;
for(let i=0;
i<this.path.length;
i++){let n=this.path[i],
{scroll:s,
options:r}=n;
n!==this.root&&s&&r.layoutScroll&&(s.wasRoot&&ec(e,
t),
(0,
em.Ql)(e.x,
s.offset.x),
(0,
em.Ql)(e.y,
s.offset.y))}return e}applyTransform(t,
e=!1){let i=(0,
tP.ge)();
ec(i,
t);
for(let t=0;
t<this.path.length;
t++){let n=this.path[t];
!e&&n.options.layoutScroll&&n.scroll&&n!==n.root&&(0,
em.Ww)(i,
{x:-n.scroll.offset.x,
y:-n.scroll.offset.y}),
(0,
eE.HD)(n.latestValues)&&(0,
em.Ww)(i,
n.latestValues)}return(0,
eE.HD)(this.latestValues)&&(0,
em.Ww)(i,
this.latestValues),
i}removeTransform(t){let e=(0,
tP.ge)();
ec(e,
t);
for(let t=0;
t<this.path.length;
t++){let i=this.path[t];
if(!i.instance||!(0,
eE.HD)(i.latestValues))continue;
(0,
eE.vk)(i.latestValues)&&i.updateSnapshot();
let n=(0,
tP.ge)();
ec(n,
i.measurePageBox()),
ex(e,
i.latestValues,
i.snapshot?i.snapshot.layoutBox:void 0,
n)}return(0,
eE.HD)(this.latestValues)&&ex(e,
this.latestValues),
e}setTargetDelta(t){this.targetDelta=t,
this.root.scheduleUpdateProjection(),
this.isProjectionDirty=!0}setOptions(t){this.options={...this.options,...t,
crossfade:void 0===t.crossfade||t.crossfade}}clearMeasurements(){this.scroll=void 0,
this.layout=void 0,
this.snapshot=void 0,
this.prevTransformTemplateValue=void 0,
this.targetDelta=void 0,
this.target=void 0,
this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==to.uv.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(t=!1){let e=this.getLead();
this.isProjectionDirty||(this.isProjectionDirty=e.isProjectionDirty),
this.isTransformDirty||(this.isTransformDirty=e.isTransformDirty),
this.isSharedProjectionDirty||(this.isSharedProjectionDirty=e.isSharedProjectionDirty);
let i=!!this.resumingFrom||this!==e;
if(!(t||i&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;
let{layout:n,
layoutId:s}=this.options;
if(!this.layout||!(n||s))return;
this.resolvedRelativeTargetAt=to.uv.timestamp;
let r=this.getClosestProjectingParent();
if(r&&this.linkedParentVersion!==r.layoutVersion&&!r.options.layoutRoot&&this.removeRelativeTarget(),
this.targetDelta||this.relativeTarget||(r&&r.layout?this.createRelativeTarget(r,
this.layout.layoutBox,
r.layout.layoutBox):this.removeRelativeTarget()),
this.relativeTarget||this.targetDelta){if(this.target||(this.target=(0,
tP.ge)(),
this.targetWithTransforms=(0,
tP.ge)()),
this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target){var a,
o,
l;
this.forceRelativeParentToResolveTarget(),
a=this.target,
o=this.relativeTarget,
l=this.relativeParent.target,
tx(a.x,
o.x,
l.x),
tx(a.y,
o.y,
l.y)}else this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):ec(this.target,
this.layout.layoutBox),
(0,
em.o4)(this.target,
this.targetDelta)):ec(this.target,
this.layout.layoutBox);
this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,
r&&!!r.resumingFrom==!!this.resumingFrom&&!r.options.layoutScroll&&r.target&&1!==this.animationProgress?this.createRelativeTarget(r,
this.target,
r.target):this.relativeParent=this.relativeTarget=void 0),
tJ.Q.value&&eC.calculatedTargetDeltas++}}getClosestProjectingParent(){if(!(!this.parent||(0,
eE.vk)(this.parent.latestValues)||(0,
eE.vF)(this.parent.latestValues)))if(this.parent.isProjecting())return this.parent;
else return this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(t,
e,
i){this.relativeParent=t,
this.linkedParentVersion=t.layoutVersion,
this.forceRelativeParentToResolveTarget(),
this.relativeTarget=(0,
tP.ge)(),
this.relativeTargetOrigin=(0,
tP.ge)(),
tT(this.relativeTargetOrigin,
e,
i),
ec(this.relativeTarget,
this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){let t=this.getLead(),
e=!!this.resumingFrom||this!==t,
i=!0;
if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(i=!1),
e&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(i=!1),
this.resolvedRelativeTargetAt===to.uv.timestamp&&(i=!1),
i)return;
let{layout:n,
layoutId:s}=this.options;
if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),
this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),
!this.layout||!(n||s))return;
ec(this.layoutCorrected,
this.layout.layoutBox);
let r=this.treeScale.x,
a=this.treeScale.y;
(0,
em.OU)(this.layoutCorrected,
this.treeScale,
this.path,
e),
t.layout&&!t.target&&(1!==this.treeScale.x||1!==this.treeScale.y)&&(t.target=t.layout.layoutBox,
t.targetWithTransforms=(0,
tP.ge)());
let{target:o}=t;
if(!o){this.prevProjectionDelta&&(this.createProjectionDeltas(),
this.scheduleRender());
return}this.projectionDelta&&this.prevProjectionDelta?(ep(this.prevProjectionDelta.x,
this.projectionDelta.x),
ep(this.prevProjectionDelta.y,
this.projectionDelta.y)):this.createProjectionDeltas(),
ty(this.projectionDelta,
this.layoutCorrected,
o,
this.latestValues),
this.treeScale.x===r&&this.treeScale.y===a&&eV(this.projectionDelta.x,
this.prevProjectionDelta.x)&&eV(this.projectionDelta.y,
this.prevProjectionDelta.y)||(this.hasProjected=!0,
this.scheduleRender(),
this.notifyListeners("projectionUpdate",
o)),
tJ.Q.value&&eC.calculatedProjections++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(t=!0){if(this.options.visualElement?.scheduleRender(),
t){let t=this.getStack();
t&&t.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=(0,
tP.xU)(),
this.projectionDelta=(0,
tP.xU)(),
this.projectionDeltaWithTransform=(0,
tP.xU)()}setAnimationOrigin(t,
e=!1){let i,
n=this.snapshot,
s=n?n.latestValues:{},
r={...this.latestValues},
a=(0,
tP.xU)();
this.relativeParent&&this.relativeParent.options.layoutRoot||(this.relativeTarget=this.relativeTargetOrigin=void 0),
this.attemptToResolveRelativeTarget=!e;
let o=(0,
tP.ge)(),
l=(n?n.source:void 0)!==(this.layout?this.layout.source:void 0),
h=this.getStack(),
u=!h||h.members.length<=1,
d=!!(l&&!u&&!0===this.options.crossfade&&!this.path.some(eQ));
this.animationProgress=0,
this.mixTargetDelta=e=>{let n=e/1e3;
if(eY(a.x,
t.x,
n),
eY(a.y,
t.y,
n),
this.setTargetDelta(a),
this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout){var h,
c,
p,
m,
f,
v;
tT(o,
this.layout.layoutBox,
this.relativeParent.layout.layoutBox),
p=this.relativeTarget,
m=this.relativeTargetOrigin,
f=o,
v=n,
ez(p.x,
m.x,
f.x,
v),
ez(p.y,
m.y,
f.y,
v),
i&&(h=this.relativeTarget,
c=i,
eP(h.x,
c.x)&&eP(h.y,
c.y))&&(this.isProjectionDirty=!1),
i||(i=(0,
tP.ge)()),
ec(i,
this.relativeTarget)}l&&(this.animationValues=r,
function(t,
e,
i,
n,
s,
r){s?(t.opacity=(0,
tl.k)(0,
i.opacity??1,
el(n)),
t.opacityExit=(0,
tl.k)(e.opacity??1,
0,
eh(n))):r&&(t.opacity=(0,
tl.k)(e.opacity??1,
i.opacity??1,
n));
for(let s=0;
s<es;
s++){let r=`border${en[s]}Radius`,
a=eo(e,
r),
o=eo(i,
r);
(void 0!==a||void 0!==o)&&(a||(a=0),
o||(o=0),
0===a||0===o||ea(a)===ea(o)?(t[r]=Math.max((0,
tl.k)(er(a),
er(o),
n),
0),
(ta.KN.test(o)||ta.KN.test(a))&&(t[r]+="%")):t[r]=o)}(e.rotate||i.rotate)&&(t.rotate=(0,
tl.k)(e.rotate||0,
i.rotate||0,
n))}(r,
s,
this.latestValues,
n,
d,
u)),
this.root.scheduleUpdateProjection(),
this.scheduleRender(),
this.animationProgress=n},
this.mixTargetDelta(1e3*!!this.options.layoutRoot)}startAnimation(t){this.notifyListeners("animationStart"),
this.currentAnimation?.stop(),
this.resumingFrom?.currentAnimation?.stop(),
this.pendingAnimation&&((0,
to.WG)(this.pendingAnimation),
this.pendingAnimation=void 0),
this.pendingAnimation=to.Gt.update(()=>{tz.hasAnimatedSinceResize=!0,
t5.q.layout++,
this.motionValue||(this.motionValue=(0,
t6.OQ)(0)),
this.currentAnimation=(0,
t3.z)(this.motionValue,
[0,
1e3],
{...t,
velocity:0,
isSync:!0,
onUpdate:e=>{this.mixTargetDelta(e),
t.onUpdate&&t.onUpdate(e)},
onStop:()=>{t5.q.layout--},
onComplete:()=>{t5.q.layout--,
t.onComplete&&t.onComplete(),
this.completeAnimation()}}),
this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),
this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,
this.resumingFrom.preserveOpacity=void 0);
let t=this.getStack();
t&&t.exitAnimationComplete(),
this.resumingFrom=this.currentAnimation=this.animationValues=void 0,
this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(1e3),
this.currentAnimation.stop()),
this.completeAnimation()}applyTransformsToTarget(){let t=this.getLead(),
{targetWithTransforms:e,
target:i,
layout:n,
latestValues:s}=t;
if(e&&i&&n){if(this!==t&&this.layout&&n&&e1(this.options.animationType,
this.layout.layoutBox,
n.layoutBox)){i=this.target||(0,
tP.ge)();
let e=tv(this.layout.layoutBox.x);
i.x.min=t.target.x.min,
i.x.max=i.x.min+e;
let n=tv(this.layout.layoutBox.y);
i.y.min=t.target.y.min,
i.y.max=i.y.min+n}ec(e,
i),
(0,
em.Ww)(e,
s),
ty(this.projectionDeltaWithTransform,
this.layoutCorrected,
e,
s)}}registerSharedNode(t,
e){this.sharedNodes.has(t)||this.sharedNodes.set(t,
new ek),
this.sharedNodes.get(t).add(e);
let i=e.options.initialPromotionConfig;
e.promote({transition:i?i.transition:void 0,
preserveFollowOpacity:i&&i.shouldPreserveFollowOpacity?i.shouldPreserveFollowOpacity(e):void 0})}isLead(){let t=this.getStack();
return!t||t.lead===this}getLead(){let{layoutId:t}=this.options;
return t&&this.getStack()?.lead||this}getPrevLead(){let{layoutId:t}=this.options;
return t?this.getStack()?.prevLead:void 0}getStack(){let{layoutId:t}=this.options;
if(t)return this.root.sharedNodes.get(t)}promote({needsReset:t,
transition:e,
preserveFollowOpacity:i}={}){let n=this.getStack();
n&&n.promote(this,
i),
t&&(this.projectionDelta=void 0,
this.needsReset=!0),
e&&this.setOptions({transition:e})}relegate(){let t=this.getStack();
return!!t&&t.relegate(this)}resetSkewAndRotation(){let{visualElement:t}=this.options;
if(!t)return;
let e=!1,
{latestValues:i}=t;
if((i.z||i.rotate||i.rotateX||i.rotateY||i.rotateZ||i.skewX||i.skewY)&&(e=!0),
!e)return;
let n={};
i.z&&ej("z",
t,
n,
this.animationValues);
for(let e=0;
e<eD.length;
e++)ej(`rotate${eD[e]}`,
t,
n,
this.animationValues),
ej(`skew${eD[e]}`,
t,
n,
this.animationValues);
for(let e in t.render(),
n)t.setStaticValue(e,
n[e]),
this.animationValues&&(this.animationValues[e]=n[e]);
t.scheduleRender()}applyProjectionStyles(t,
e){if(!this.instance||this.isSVG)return;
if(!this.isVisible){t.visibility="hidden";
return}let i=this.getTransformTemplate();
if(this.needsReset){this.needsReset=!1,
t.visibility="",
t.opacity="",
t.pointerEvents=E(e?.pointerEvents)||"",
t.transform=i?i(this.latestValues,
""):"none";
return}let n=this.getLead();
if(!this.projectionDelta||!this.layout||!n.target){this.options.layoutId&&(t.opacity=void 0!==this.latestValues.opacity?this.latestValues.opacity:1,
t.pointerEvents=E(e?.pointerEvents)||""),
this.hasProjected&&!(0,
eE.HD)(this.latestValues)&&(t.transform=i?i({},
""):"none",
this.hasProjected=!1);
return}t.visibility="";
let s=n.animationValues||n.latestValues;
this.applyTransformsToTarget();
let r=function(t,
e,
i){let n="",
s=t.x.translate/e.x,
r=t.y.translate/e.y,
a=i?.z||0;
if((s||r||a)&&(n=`translate3d(${s}px, ${r}px, ${a}px) `),
(1!==e.x||1!==e.y)&&(n+=`scale(${1/e.x}, ${1/e.y}) `),
i){let{transformPerspective:t,
rotate:e,
rotateX:s,
rotateY:r,
skewX:a,
skewY:o}=i;
t&&(n=`perspective(${t}px) ${n}`),
e&&(n+=`rotate(${e}deg) `),
s&&(n+=`rotateX(${s}deg) `),
r&&(n+=`rotateY(${r}deg) `),
a&&(n+=`skewX(${a}deg) `),
o&&(n+=`skewY(${o}deg) `)}let o=t.x.scale*e.x,
l=t.y.scale*e.y;
return(1!==o||1!==l)&&(n+=`scale(${o}, ${l})`),
n||"none"}(this.projectionDeltaWithTransform,
this.treeScale,
s);
i&&(r=i(s,
r)),
t.transform=r;
let{x:a,
y:o}=this.projectionDelta;
for(let e in t.transformOrigin=`${100*a.origin}% ${100*o.origin}% 0`,
n.animationValues?t.opacity=n===this?s.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:s.opacityExit:t.opacity=n===this?void 0!==s.opacity?s.opacity:"":void 0!==s.opacityExit?s.opacityExit:0,
eM.H){if(void 0===s[e])continue;
let{correct:i,
applyTo:a,
isCSSVariable:o}=eM.H[e],
l="none"===r?s[e]:i(s[e],
n);
if(a){let e=a.length;
for(let i=0;
i<e;
i++)t[a[i]]=l}else o?this.options.visualElement.renderState.vars[e]=l:t[e]=l}this.options.layoutId&&(t.pointerEvents=n===this?E(e?.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(t=>t.currentAnimation?.stop()),
this.root.nodes.forEach(eW),
this.root.sharedNodes.clear()}}}function eL(t){t.updateLayout()}function eF(t){let e=t.resumeFrom?.snapshot||t.snapshot;
if(t.isLead()&&t.layout&&e&&t.hasListeners("didUpdate")){let{layoutBox:i,
measuredBox:n}=t.layout,
{animationType:s}=t.options,
r=e.source!==t.layout.source;
"size"===s?tb(t=>{let n=r?e.measuredBox[t]:e.layoutBox[t],
s=tv(n);
n.min=i[t].min,
n.max=n.min+s}):e1(s,
e.layoutBox,
i)&&tb(n=>{let s=r?e.measuredBox[n]:e.layoutBox[n],
a=tv(i[n]);
s.max=s.min+a,
t.relativeTarget&&!t.currentAnimation&&(t.isProjectionDirty=!0,
t.relativeTarget[n].max=t.relativeTarget[n].min+a)});
let a=(0,
tP.xU)();
ty(a,
i,
e.layoutBox);
let o=(0,
tP.xU)();
r?ty(o,
t.applyTransform(n,
!0),
e.measuredBox):ty(o,
i,
e.layoutBox);
let l=!eT(a),
h=!1;
if(!t.resumeFrom){let n=t.getClosestProjectingParent();
if(n&&!n.resumeFrom){let{snapshot:s,
layout:r}=n;
if(s&&r){let a=(0,
tP.ge)();
tT(a,
e.layoutBox,
s.layoutBox);
let o=(0,
tP.ge)();
tT(o,
i,
r.layoutBox),
eS(a,
o)||(h=!0),
n.options.layoutRoot&&(t.relativeTarget=o,
t.relativeTargetOrigin=a,
t.relativeParent=n)}}}t.notifyListeners("didUpdate",
{layout:i,
snapshot:e,
delta:o,
layoutDelta:a,
hasLayoutChanged:l,
hasRelativeLayoutChanged:h})}else if(t.isLead()){let{onExitComplete:e}=t.options;
e&&e()}t.options.transition=void 0}function eO(t){tJ.Q.value&&eC.nodes++,
t.parent&&(t.isProjecting()||(t.isProjectionDirty=t.parent.isProjectionDirty),
t.isSharedProjectionDirty||(t.isSharedProjectionDirty=!!(t.isProjectionDirty||t.parent.isProjectionDirty||t.parent.isSharedProjectionDirty)),
t.isTransformDirty||(t.isTransformDirty=t.parent.isTransformDirty))}function eI(t){t.isProjectionDirty=t.isSharedProjectionDirty=t.isTransformDirty=!1}function eU(t){t.clearSnapshot()}function eW(t){t.clearMeasurements()}function e$(t){t.isLayoutDirty=!1}function eN(t){let{visualElement:e}=t.options;
e&&e.getProps().onBeforeLayoutMeasure&&e.notify("BeforeLayoutMeasure"),
t.resetTransform()}function eG(t){t.finishAnimation(),
t.targetDelta=t.relativeTarget=t.target=void 0,
t.isProjectionDirty=!0}function eq(t){t.resolveTargetDelta()}function eX(t){t.calcProjection()}function eK(t){t.resetSkewAndRotation()}function eH(t){t.removeLeadSnapshot()}function eY(t,
e,
i){t.translate=(0,
tl.k)(e.translate,
0,
i),
t.scale=(0,
tl.k)(e.scale,
1,
i),
t.origin=e.origin,
t.originPoint=e.originPoint}function ez(t,
e,
i,
n){t.min=(0,
tl.k)(e.min,
i.min,
n),
t.max=(0,
tl.k)(e.max,
i.max,
n)}function eQ(t){return t.animationValues&&void 0!==t.animationValues.opacityExit}let eZ={duration:.45,
ease:[.4,
0,.1,
1]},
e_=t=>"undefined"!=typeof navigator&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(t),
eJ=e_("applewebkit/")&&!e_("chrome/")?Math.round:ts.l;
function e0(t){t.min=eJ(t.min),
t.max=eJ(t.max)}function e1(t,
e,
i){return"position"===t||"preserve-aspect"===t&&!(.2>=Math.abs(eA(e)-eA(i)))}function e9(t){return t!==t.root&&t.scroll?.wasRoot}let e2=eB({attachResizeListener:(t,
e)=>td(t,
"resize",
e),
measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,
y:document.documentElement.scrollTop||document.body.scrollTop}),
checkIsScrollRoot:()=>!0}),
e5={current:void 0},
e6=eB({measureScroll:t=>({x:t.scrollLeft,
y:t.scrollTop}),
defaultParent:()=>{if(!e5.current){let t=new e2({});
t.mount(window),
t.setOptions({layoutScroll:!0}),
e5.current=t}return e5.current},
resetTransform:(t,
e)=>{t.style.transform=void 0!==e?e:"none"},
checkIsScrollRoot:t=>"fixed"===window.getComputedStyle(t).position});
var e4=i(57147);
function e3(t,
e){let i=(0,
e4.K)(t),
n=new AbortController;
return[i,
{passive:!0,...e,
signal:n.signal},
()=>n.abort()]}function e7(t){return!("touch"===t.pointerType||tr.x||tr.y)}function e8(t,
e,
i){let{props:n}=t;
t.animationState&&n.whileHover&&t.animationState.setActive("whileHover",
"Start"===i);
let s=n["onHover"+i];
s&&to.Gt.postRender(()=>s(e,
tp(e)))}class it extends tt{mount(){let{current:t}=this.node;
t&&(this.unmount=function(t,
e,
i={}){let[n,
s,
r]=e3(t,
i),
a=t=>{if(!e7(t))return;
let{target:i}=t,
n=e(i,
t);
if("function"!=typeof n||!i)return;
let r=t=>{e7(t)&&(n(t),
i.removeEventListener("pointerleave",
r))};
i.addEventListener("pointerleave",
r,
s)};
return n.forEach(t=>{t.addEventListener("pointerenter",
a,
s)}),
r}(t,
(t,
e)=>(e8(this.node,
e,
"Start"),
t=>e8(this.node,
t,
"End"))))}unmount(){}}class ie extends tt{constructor(){super(...arguments),
this.isActive=!1}onFocus(){let t=!1;
try{t=this.node.current.matches(":focus-visible")}catch(e){t=!0}t&&this.node.animationState&&(this.node.animationState.setActive("whileFocus",
!0),
this.isActive=!0)}onBlur(){this.isActive&&this.node.animationState&&(this.node.animationState.setActive("whileFocus",
!1),
this.isActive=!1)}mount(){this.unmount=(0,
tk.F)(td(this.node.current,
"focus",
()=>this.onFocus()),
td(this.node.current,
"blur",
()=>this.onBlur()))}unmount(){}}var ii=i(62616);
let is=(t,
e)=>!!e&&(t===e||is(t,
e.parentElement)),
ir=new Set(["BUTTON",
"INPUT",
"SELECT",
"TEXTAREA",
"A"]),
ia=new WeakSet;
function io(t){return e=>{"Enter"===e.key&&t(e)}}function il(t,
e){t.dispatchEvent(new PointerEvent("pointer"+e,
{isPrimary:!0,
bubbles:!0}))}function ih(t){return tc(t)&&!(tr.x||tr.y)}function iu(t,
e,
i){let{props:n}=t;
if(t.current instanceof HTMLButtonElement&&t.current.disabled)return;
t.animationState&&n.whileTap&&t.animationState.setActive("whileTap",
"Start"===i);
let s=n["onTap"+("End"===i?"":i)];
s&&to.Gt.postRender(()=>s(e,
tp(e)))}class id extends tt{mount(){let{current:t}=this.node;
t&&(this.unmount=function(t,
e,
i={}){let[n,
s,
r]=e3(t,
i),
a=t=>{let n=t.currentTarget;
if(!ih(t))return;
ia.add(n);
let r=e(n,
t),
a=(t,
e)=>{window.removeEventListener("pointerup",
o),
window.removeEventListener("pointercancel",
l),
ia.has(n)&&ia.delete(n),
ih(t)&&"function"==typeof r&&r(t,
{success:e})},
o=t=>{a(t,
n===window||n===document||i.useGlobalTarget||is(n,
t.target))},
l=t=>{a(t,
!1)};
window.addEventListener("pointerup",
o,
s),
window.addEventListener("pointercancel",
l,
s)};
return n.forEach(t=>{((i.useGlobalTarget?window:t).addEventListener("pointerdown",
a,
s),
(0,
ii.s)(t))&&(t.addEventListener("focus",
t=>((t,
e)=>{let i=t.currentTarget;
if(!i)return;
let n=io(()=>{if(ia.has(i))return;
il(i,
"down");
let t=io(()=>{il(i,
"up")});
i.addEventListener("keyup",
t,
e),
i.addEventListener("blur",
()=>il(i,
"cancel"),
e)});
i.addEventListener("keydown",
n,
e),
i.addEventListener("blur",
()=>i.removeEventListener("keydown",
n),
e)})(t,
s)),
ir.has(t.tagName)||-1!==t.tabIndex||t.hasAttribute("tabindex")||(t.tabIndex=0))}),
r}(t,
(t,
e)=>(iu(this.node,
e,
"Start"),
(t,
{success:e})=>iu(this.node,
t,
e?"End":"Cancel")),
{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}let ic=new WeakMap,
ip=new WeakMap,
im=t=>{let e=ic.get(t.target);
e&&e(t)},
iv=t=>{t.forEach(im)},
ig={some:0,
all:1};
class iy extends tt{constructor(){super(...arguments),
this.hasEnteredView=!1,
this.isInView=!1}startObserver(){var t;
let e;
this.unmount();
let{viewport:i={}}=this.node.getProps(),
{root:n,
margin:s,
amount:r="some",
once:a}=i,
o={root:n?n.current:void 0,
rootMargin:s,
threshold:"number"==typeof r?r:ig[r]},
l=t=>{let{isIntersecting:e}=t;
if(this.isInView===e||(this.isInView=e,
a&&!e&&this.hasEnteredView))return;
e&&(this.hasEnteredView=!0),
this.node.animationState&&this.node.animationState.setActive("whileInView",
e);
let{onViewportEnter:i,
onViewportLeave:n}=this.node.getProps(),
s=e?i:n;
s&&s(t)};
return t=this.node.current,
e=function({root:t,...e}){let i=t||document;
ip.has(i)||ip.set(i,
{});
let n=ip.get(i),
s=JSON.stringify(e);
return n[s]||(n[s]=new IntersectionObserver(iv,
{root:t,...e})),
n[s]}(o),
ic.set(t,
l),
e.observe(t),
()=>{ic.delete(t),
e.unobserve(t)}}mount(){this.startObserver()}update(){if("undefined"==typeof IntersectionObserver)return;
let{props:t,
prevProps:e}=this.node;
["amount",
"margin",
"root"].some(function({viewport:t={}},
{viewport:e={}}={}){return i=>t[i]!==e[i]}(t,
e))&&this.startObserver()}unmount(){}}let ix=function(t,
e){if("undefined"==typeof Proxy)return $;
let i=new Map,
n=(i,
n)=>$(i,
n,
t,
e);
return new Proxy((t,
e)=>n(t,
e),
{get:(s,
r)=>"create"===r?n:(i.has(r)||i.set(r,
$(r,
void 0,
t,
e)),
i.get(r))})}({animation:{Feature:te},
exit:{Feature:tn},
inView:{Feature:iy},
tap:{Feature:id},
focus:{Feature:ie},
hover:{Feature:it},
pan:{Feature:tK},
drag:{Feature:tq,
ProjectionNode:e6,
MeasureLayout:t_},
layout:{ProjectionNode:e6,
MeasureLayout:t_}},
(t,
e)=>e.isSVG??o(t)?new r.l(e):new s.M(e,
{allowProjection:t!==n.Fragment}))},

// ==== dep module 70084 (chunk 39551-cb2a630a38d9b371.js) ====
70084:(t,
e,
i)=>{i.d(e,
{M:()=>d});
var n=i(14029),
s=i(5149),
r=i(39017),
a=i(51894),
o=i(72237),
l=i(14604),
h=i(51827),
u=i(14137);
class d extends o.b{constructor(){super(...arguments),
this.type="html",
this.renderInstance=h.e}readValueFromInstance(t,
e){if(n.f.has(e))return this.projection?.isProjecting?(0,
s.zs)(e):(0,
s.Ib)(t,
e);
{let i=window.getComputedStyle(t),
n=((0,
r.j)(e)?i.getPropertyValue(e):i[e])||0;
return"string"==typeof n?n.trim():n}}measureInstanceViewportBox(t,
{transformPagePoint:e}){return(0,
a.m)(t,
e)}build(t,
e,
i){(0,
l.O)(t,
e,
i.transformTemplate)}scrapeMotionValuesFromProps(t,
e,
i){return(0,
u.x)(t,
e,
i)}}},

// ==== dep module 14029 (chunk 39551-cb2a630a38d9b371.js) ====
14029:(t,
e,
i)=>{i.d(e,
{U:()=>n,
f:()=>s});
let n=["transformPerspective",
"x",
"y",
"z",
"translateX",
"translateY",
"translateZ",
"scale",
"scaleX",
"scaleY",
"rotate",
"rotateX",
"rotateY",
"rotateZ",
"skew",
"skewX",
"skewY"],
s=new Set(n)},

// ==== dep module 5149 (chunk 39551-cb2a630a38d9b371.js) ====
5149:(t,
e,
i)=>{i.d(e,
{Ib:()=>c,
ry:()=>d,
zs:()=>u});
let n=t=>180*t/Math.PI,
s=t=>a(n(Math.atan2(t[1],
t[0]))),
r={x:4,
y:5,
translateX:4,
translateY:5,
scaleX:0,
scaleY:3,
scale:t=>(Math.abs(t[0])+Math.abs(t[3]))/2,
rotate:s,
rotateZ:s,
skewX:t=>n(Math.atan(t[1])),
skewY:t=>n(Math.atan(t[2])),
skew:t=>(Math.abs(t[1])+Math.abs(t[2]))/2},
a=t=>((t%=360)<0&&(t+=360),
t),
o=t=>Math.sqrt(t[0]*t[0]+t[1]*t[1]),
l=t=>Math.sqrt(t[4]*t[4]+t[5]*t[5]),
h={x:12,
y:13,
z:14,
translateX:12,
translateY:13,
translateZ:14,
scaleX:o,
scaleY:l,
scale:t=>(o(t)+l(t))/2,
rotateX:t=>a(n(Math.atan2(t[6],
t[5]))),
rotateY:t=>a(n(Math.atan2(-t[2],
t[0]))),
rotateZ:s,
rotate:s,
skewX:t=>n(Math.atan(t[4])),
skewY:t=>n(Math.atan(t[1])),
skew:t=>(Math.abs(t[1])+Math.abs(t[4]))/2};
function u(t){return+!!t.includes("scale")}function d(t,
e){let i,
n;
if(!t||"none"===t)return u(e);
let s=t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
if(s)i=h,
n=s;
else{let e=t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
i=r,
n=e}if(!n)return u(e);
let a=i[e],
o=n[1].split(",
").map(p);
return"function"==typeof a?a(o):o[a]}let c=(t,
e)=>{let{transform:i="none"}=getComputedStyle(t);
return d(i,
e)};
function p(t){return parseFloat(t.trim())}},

// ==== dep module 39017 (chunk 39551-cb2a630a38d9b371.js) ====
39017:(t,
e,
i)=>{i.d(e,
{j:()=>s,
p:()=>a});
let n=t=>e=>"string"==typeof e&&e.startsWith(t),
s=n("--"),
r=n("var(--"),
a=t=>!!r(t)&&o.test(t.split("/*")[0].trim()),
o=/var\(--(?:[\w-]+\s*|[\w-]+\s*,
(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu},

// ==== dep module 51894 (chunk 39551-cb2a630a38d9b371.js) ====
51894:(t,
e,
i)=>{i.d(e,
{L:()=>a,
m:()=>r});
var n=i(96827),
s=i(9798);
function r(t,
e){return(0,
n.FY)((0,
n.bS)(t.getBoundingClientRect(),
e))}function a(t,
e,
i){let n=r(t,
i),
{scroll:a}=e;
return a&&((0,
s.Ql)(n.x,
a.offset.x),
(0,
s.Ql)(n.y,
a.offset.y)),
n}},

// ==== dep module 96827 (chunk 39551-cb2a630a38d9b371.js) ====
96827:(t,
e,
i)=>{function n({top:t,
left:e,
right:i,
bottom:n}){return{x:{min:e,
max:i},
y:{min:t,
max:n}}}function s({x:t,
y:e}){return{top:e.min,
right:t.max,
bottom:e.max,
left:t.min}}function r(t,
e){if(!e)return t;
let i=e({x:t.left,
y:t.top}),
n=e({x:t.right,
y:t.bottom});
return{top:i.y,
left:i.x,
bottom:n.y,
right:n.x}}i.d(e,
{FY:()=>n,
bS:()=>r,
pA:()=>s})},

// ==== dep module 9798 (chunk 39551-cb2a630a38d9b371.js) ====
9798:(t,
e,
i)=>{i.d(e,
{OU:()=>h,
Ql:()=>u,
Ww:()=>c,
hq:()=>r,
o4:()=>l});
var n=i(98611),
s=i(96893);
function r(t,
e,
i){return i+e*(t-i)}function a(t,
e,
i,
n,
s){return void 0!==s&&(t=n+s*(t-n)),
n+i*(t-n)+e}function o(t,
e=0,
i=1,
n,
s){t.min=a(t.min,
e,
i,
n,
s),
t.max=a(t.max,
e,
i,
n,
s)}function l(t,
{x:e,
y:i}){o(t.x,
e.translate,
e.scale,
e.originPoint),
o(t.y,
i.translate,
i.scale,
i.originPoint)}function h(t,
e,
i,
n=!1){let r,
a,
o=i.length;
if(o){e.x=e.y=1;
for(let h=0;
h<o;
h++){a=(r=i[h]).projectionDelta;
let{visualElement:o}=r.options;
(!o||!o.props.style||"contents"!==o.props.style.display)&&(n&&r.options.layoutScroll&&r.scroll&&r!==r.root&&c(t,
{x:-r.scroll.offset.x,
y:-r.scroll.offset.y}),
a&&(e.x*=a.x.scale,
e.y*=a.y.scale,
l(t,
a)),
n&&(0,
s.HD)(r.latestValues)&&c(t,
r.latestValues))}e.x<1.0000000000001&&e.x>.999999999999&&(e.x=1),
e.y<1.0000000000001&&e.y>.999999999999&&(e.y=1)}}function u(t,
e){t.min=t.min+e,
t.max=t.max+e}function d(t,
e,
i,
s,
r=.5){let a=(0,
n.k)(t.min,
t.max,
r);
o(t,
e,
i,
a,
s)}function c(t,
e){d(t.x,
e.x,
e.scaleX,
e.scale,
e.originX),
d(t.y,
e.y,
e.scaleY,
e.scale,
e.originY)}},

// ==== dep module 98611 (chunk 39551-cb2a630a38d9b371.js) ====
98611:(t,
e,
i)=>{i.d(e,
{k:()=>n});
let n=(t,
e,
i)=>t+(e-t)*i},

// ==== dep module 96893 (chunk 39551-cb2a630a38d9b371.js) ====
96893:(t,
e,
i)=>{function n(t){return void 0===t||1===t}function s({scale:t,
scaleX:e,
scaleY:i}){return!n(t)||!n(e)||!n(i)}function r(t){return s(t)||a(t)||t.z||t.rotate||t.rotateX||t.rotateY||t.skewX||t.skewY}function a(t){var e,
i;
return(e=t.x)&&"0%"!==e||(i=t.y)&&"0%"!==i}i.d(e,
{HD:()=>r,
vF:()=>a,
vk:()=>s})},

// ==== dep module 72237 (chunk 39551-cb2a630a38d9b371.js) ====
72237:(t,
e,
i)=>{i.d(e,
{b:()=>y});
var n=i(38956),
s=i(63065),
r=i(62879),
a=i(68133),
o=i(39017);
let l=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,
-]+))\)/u;
var h=i(57793),
u=i(20969),
d=i(9779),
c=i(82802);
let p=new Set(["auto",
"none",
"0"]);
var m=i(43959);
class f extends h.h{constructor(t,
e,
i,
n,
s){super(t,
e,
i,
n,
s,
!0)}readKeyframes(){let{unresolvedKeyframes:t,
element:e,
name:i}=this;
if(!e||!e.current)return;
super.readKeyframes();
for(let i=0;
i<t.length;
i++){let n=t[i];
if("string"==typeof n&&(n=n.trim(),
(0,
o.p)(n))){let s=function t(e,
i,
n=1){(0,
r.V)(n<=4,
`Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`,
"max-css-var-depth");
let[s,
h]=function(t){let e=l.exec(t);
if(!e)return[,];
let[,
i,
n,
s]=e;
return[`--${i??n}`,
s]}(e);
if(!s)return;
let u=window.getComputedStyle(i).getPropertyValue(s);
if(u){let t=u.trim();
return(0,
a.i)(t)?parseFloat(t):t}return(0,
o.p)(h)?t(h,
i,
n+1):h}(n,
e.current);
void 0!==s&&(t[i]=s),
i===t.length-1&&(this.finalKeyframe=n)}}if(this.resolveNoneKeyframes(),
!n.$.has(i)||2!==t.length)return;
let[h,
u]=t,
d=(0,
s.n)(h),
c=(0,
s.n)(u);
if(d!==c)if((0,
m.E4)(d)&&(0,
m.E4)(c))for(let e=0;
e<t.length;
e++){let i=t[e];
"string"==typeof i&&(t[e]=parseFloat(i))}else m.Hr[i]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:t,
name:e}=this,
i=[];
for(let e=0;
e<t.length;
e++){var n;
(null===t[e]||("number"==typeof(n=t[e])?0===n:null===n||"none"===n||"0"===n||(0,
u.$)(n)))&&i.push(e)}i.length&&function(t,
e,
i){let n,
s=0;
for(;
s<t.length&&!n;){let e=t[s];
"string"==typeof e&&!p.has(e)&&(0,
d.V)(e).values.length&&(n=t[s]),
s++}if(n&&i)for(let s of e)t[s]=(0,
c.J)(i,
n)}(t,
i,
e)}measureInitialState(){let{element:t,
unresolvedKeyframes:e,
name:i}=this;
if(!t||!t.current)return;
"height"===i&&(this.suspendedScrollY=window.pageYOffset),
this.measuredOrigin=m.Hr[i](t.measureViewportBox(),
window.getComputedStyle(t.current)),
e[0]=this.measuredOrigin;
let n=e[e.length-1];
void 0!==n&&t.getValue(i,
n).jump(n,
!1)}measureEndState(){let{element:t,
name:e,
unresolvedKeyframes:i}=this;
if(!t||!t.current)return;
let n=t.getValue(e);
n&&n.jump(this.measuredOrigin,
!1);
let s=i.length-1,
r=i[s];
i[s]=m.Hr[e](t.measureViewportBox(),
window.getComputedStyle(t.current)),
null!==r&&void 0===this.finalKeyframe&&(this.finalKeyframe=r),
this.removedTransforms?.length&&this.removedTransforms.forEach(([e,
i])=>{t.getValue(e).set(i)}),
this.resolveNoneKeyframes()}}var v=i(74288),
g=i(29963);
class y extends g.B{constructor(){super(...arguments),
this.KeyframeResolver=f}sortInstanceNodePosition(t,
e){return 2&t.compareDocumentPosition(e)?1:-1}getBaseTargetFromProps(t,
e){return t.style?t.style[e]:void 0}removeValueFromRenderState(t,
{vars:e,
style:i}){delete e[t],
delete i[t]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),
delete this.childSubscription);
let{children:t}=this.props;
(0,
v.S)(t)&&(this.childSubscription=t.on("change",
t=>{this.current&&(this.current.textContent=`${t}`)}))}}},

// ==== dep module 38956 (chunk 39551-cb2a630a38d9b371.js) ====
38956:(t,
e,
i)=>{i.d(e,
{$:()=>n});
let n=new Set(["width",
"height",
"top",
"left",
"right",
"bottom",...i(14029).U])},

// ==== dep module 63065 (chunk 39551-cb2a630a38d9b371.js) ====
63065:(t,
e,
i)=>{i.d(e,
{T:()=>a,
n:()=>o});
var n=i(812),
s=i(29653),
r=i(44627);
let a=[n.ai,
s.px,
s.KN,
s.uj,
s.vw,
s.vh,
{test:t=>"auto"===t,
parse:t=>t}],
o=t=>a.find((0,
r.w)(t))},

// ==== dep module 812 (chunk 39551-cb2a630a38d9b371.js) ====
{812:(t,
e,
i)=>{i.d(e,
{X4:()=>r,
ai:()=>s,
hs:()=>a});
var n=i(62369);
let s={test:t=>"number"==typeof t,
parse:parseFloat,
transform:t=>t},
r={...s,
transform:t=>(0,
n.q)(0,
1,
t)},
a={...s,
default:1}},

// ==== dep module 62369 (chunk 39551-cb2a630a38d9b371.js) ====
62369:(t,
e,
i)=>{i.d(e,
{q:()=>n});
let n=(t,
e,
i)=>i>e?e:i<t?t:i},

// ==== dep module 29653 (chunk 39551-cb2a630a38d9b371.js) ====
29653:(t,
e,
i)=>{i.d(e,
{KN:()=>r,
gQ:()=>h,
px:()=>a,
uj:()=>s,
vh:()=>o,
vw:()=>l});
let n=t=>({test:e=>"string"==typeof e&&e.endsWith(t)&&1===e.split(" ").length,
parse:parseFloat,
transform:e=>`${e}${t}`}),
s=n("deg"),
r=n("%"),
a=n("px"),
o=n("vh"),
l=n("vw"),
h={...r,
parse:t=>r.parse(t)/100,
transform:t=>r.transform(100*t)}},

// ==== dep module 44627 (chunk 39551-cb2a630a38d9b371.js) ====
44627:(t,
e,
i)=>{i.d(e,
{w:()=>n});
let n=t=>e=>e.test(t)},

// ==== dep module 62879 (chunk 39551-cb2a630a38d9b371.js) ====
62879:(t,
e,
i)=>{i.d(e,
{$:()=>n,
V:()=>s}),
i(52474);
let n=()=>{},
s=()=>{}},

// ==== dep module 68133 (chunk 39551-cb2a630a38d9b371.js) ====
68133:(t,
e,
i)=>{i.d(e,
{i:()=>n});
let n=t=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t)},

// ==== dep module 57793 (chunk 39551-cb2a630a38d9b371.js) ====
57793:(t,
e,
i)=>{i.d(e,
{h:()=>c,
q:()=>d});
var n=i(43959),
s=i(54656);
let r=new Set,
a=!1,
o=!1,
l=!1;
function h(){if(o){let t=Array.from(r).filter(t=>t.needsMeasurement),
e=new Set(t.map(t=>t.element)),
i=new Map;
e.forEach(t=>{let e=(0,
n.W9)(t);
e.length&&(i.set(t,
e),
t.render())}),
t.forEach(t=>t.measureInitialState()),
e.forEach(t=>{t.render();
let e=i.get(t);
e&&e.forEach(([e,
i])=>{t.getValue(e)?.set(i)})}),
t.forEach(t=>t.measureEndState()),
t.forEach(t=>{void 0!==t.suspendedScrollY&&window.scrollTo(0,
t.suspendedScrollY)})}o=!1,
a=!1,
r.forEach(t=>t.complete(l)),
r.clear()}function u(){r.forEach(t=>{t.readKeyframes(),
t.needsMeasurement&&(o=!0)})}function d(){l=!0,
u(),
h(),
l=!1}class c{constructor(t,
e,
i,
n,
s,
r=!1){this.state="pending",
this.isAsync=!1,
this.needsMeasurement=!1,
this.unresolvedKeyframes=[...t],
this.onComplete=e,
this.name=i,
this.motionValue=n,
this.element=s,
this.isAsync=r}scheduleResolve(){this.state="scheduled",
this.isAsync?(r.add(this),
a||(a=!0,
s.Gt.read(u),
s.Gt.resolveKeyframes(h))):(this.readKeyframes(),
this.complete())}readKeyframes(){let{unresolvedKeyframes:t,
name:e,
element:i,
motionValue:n}=this;
if(null===t[0]){let s=n?.get(),
r=t[t.length-1];
if(void 0!==s)t[0]=s;
else if(i&&e){let n=i.readValue(e,
r);
null!=n&&(t[0]=n)}void 0===t[0]&&(t[0]=r),
n&&void 0===s&&n.set(t[0])}for(let e=1;
e<t.length;
e++)t[e]??(t[e]=t[e-1])}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(t=!1){this.state="complete",
this.onComplete(this.unresolvedKeyframes,
this.finalKeyframe,
t),
r.delete(this)}cancel(){"scheduled"===this.state&&(r.delete(this),
this.state="pending")}resume(){"pending"===this.state&&this.scheduleResolve()}}},

// ==== dep module 43959 (chunk 39551-cb2a630a38d9b371.js) ====
43959:(t,
e,
i)=>{i.d(e,
{E4:()=>o,
Hr:()=>d,
W9:()=>u});
var n=i(5149),
s=i(14029),
r=i(812),
a=i(29653);
let o=t=>t===r.ai||t===a.px,
l=new Set(["x",
"y",
"z"]),
h=s.U.filter(t=>!l.has(t));
function u(t){let e=[];
return h.forEach(i=>{let n=t.getValue(i);
void 0!==n&&(e.push([i,
n.get()]),
n.set(+!!i.startsWith("scale")))}),
e}let d={width:({x:t},
{paddingLeft:e="0",
paddingRight:i="0"})=>t.max-t.min-parseFloat(e)-parseFloat(i),
height:({y:t},
{paddingTop:e="0",
paddingBottom:i="0"})=>t.max-t.min-parseFloat(e)-parseFloat(i),
top:(t,
{top:e})=>parseFloat(e),
left:(t,
{left:e})=>parseFloat(e),
bottom:({y:t},
{top:e})=>parseFloat(e)+(t.max-t.min),
right:({x:t},
{left:e})=>parseFloat(e)+(t.max-t.min),
x:(t,
{transform:e})=>(0,
n.ry)(e,
"x"),
y:(t,
{transform:e})=>(0,
n.ry)(e,
"y")};
d.translateX=d.x,
d.translateY=d.y},

// ==== dep module 54656 (chunk 39551-cb2a630a38d9b371.js) ====
54656:(t,
e,
i)=>{i.d(e,
{Gt:()=>s,
PP:()=>o,
WG:()=>r,
uv:()=>a});
var n=i(46314);
let{schedule:s,
cancel:r,
state:a,
steps:o}=(0,
i(24674).I)("undefined"!=typeof requestAnimationFrame?requestAnimationFrame:n.l,
!0)},

// ==== dep module 46314 (chunk 39551-cb2a630a38d9b371.js) ====
46314:(t,
e,
i)=>{i.d(e,
{l:()=>n});
let n=t=>t},

// ==== dep module 24674 (chunk 39551-cb2a630a38d9b371.js) ====
24674:(t,
e,
i)=>{i.d(e,
{I:()=>a});
var n=i(47952);
let s=["setup",
"read",
"resolveKeyframes",
"preUpdate",
"update",
"preRender",
"render",
"postRender"];
var r=i(75441);
function a(t,
e){let i=!1,
a=!0,
o={delta:0,
timestamp:0,
isProcessing:!1},
l=()=>i=!0,
h=s.reduce((t,
i)=>(t[i]=function(t,
e){let i=new Set,
n=new Set,
s=!1,
a=!1,
o=new WeakSet,
l={delta:0,
timestamp:0,
isProcessing:!1},
h=0;
function u(e){o.has(e)&&(d.schedule(e),
t()),
h++,
e(l)}let d={schedule:(t,
e=!1,
r=!1)=>{let a=r&&s?i:n;
return e&&o.add(t),
a.has(t)||a.add(t),
t},
cancel:t=>{n.delete(t),
o.delete(t)},
process:t=>{if(l=t,
s){a=!0;
return}s=!0,
[i,
n]=[n,
i],
i.forEach(u),
e&&r.Q.value&&r.Q.value.frameloop[e].push(h),
h=0,
i.clear(),
s=!1,
a&&(a=!1,
d.process(t))}};
return d}(l,
e?i:void 0),
t),
{}),
{setup:u,
read:d,
resolveKeyframes:c,
preUpdate:p,
update:m,
preRender:f,
render:v,
postRender:g}=h,
y=()=>{let s=n.W.useManualTiming?o.timestamp:performance.now();
i=!1,
n.W.useManualTiming||(o.delta=a?1e3/60:Math.max(Math.min(s-o.timestamp,
40),
1)),
o.timestamp=s,
o.isProcessing=!0,
u.process(o),
d.process(o),
c.process(o),
p.process(o),
m.process(o),
f.process(o),
v.process(o),
g.process(o),
o.isProcessing=!1,
i&&e&&(a=!1,
t(y))};
return{schedule:s.reduce((e,
n)=>{let s=h[n];
return e[n]=(e,
n=!1,
r=!1)=>(!i&&(i=!0,
a=!0,
o.isProcessing||t(y)),
s.schedule(e,
n,
r)),
e},
{}),
cancel:t=>{for(let e=0;
e<s.length;
e++)h[s[e]].cancel(t)},
state:o,
steps:h}}},

// ==== dep module 47952 (chunk 39551-cb2a630a38d9b371.js) ====
47952:(t,
e,
i)=>{i.d(e,
{W:()=>n});
let n={}},

// ==== dep module 75441 (chunk 39551-cb2a630a38d9b371.js) ====
75441:(t,
e,
i)=>{i.d(e,
{Q:()=>n});
let n={value:null,
addProjectionMetrics:null}},

// ==== dep module 20969 (chunk 39551-cb2a630a38d9b371.js) ====
20969:(t,
e,
i)=>{i.d(e,
{$:()=>n});
let n=t=>/^0[^.\s]+$/u.test(t)},

// ==== dep module 9779 (chunk 39551-cb2a630a38d9b371.js) ====
9779:(t,
e,
i)=>{i.d(e,
{V:()=>u,
f:()=>m});
var n=i(60091);
let s=/(?:#[\da-f]{3,
8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
var r=i(26441),
a=i(3940);
let o="number",
l="color",
h=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,
(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,
8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function u(t){let e=t.toString(),
i=[],
s={color:[],
number:[],
var:[]},
r=[],
a=0,
u=e.replace(h,
t=>(n.y.test(t)?(s.color.push(a),
r.push(l),
i.push(n.y.parse(t))):t.startsWith("var(")?(s.var.push(a),
r.push("var"),
i.push(t)):(s.number.push(a),
r.push(o),
i.push(parseFloat(t))),
++a,
"${}")).split("${}");
return{values:i,
split:u,
indexes:s,
types:r}}function d(t){return u(t).values}function c(t){let{split:e,
types:i}=u(t),
s=e.length;
return t=>{let r="";
for(let h=0;
h<s;
h++)if(r+=e[h],
void 0!==t[h]){let e=i[h];
e===o?r+=(0,
a.a)(t[h]):e===l?r+=n.y.transform(t[h]):r+=t[h]}return r}}let p=t=>"number"==typeof t?0:n.y.test(t)?n.y.getAnimatableNone(t):t,
m={test:function(t){return isNaN(t)&&"string"==typeof t&&(t.match(r.S)?.length||0)+(t.match(s)?.length||0)>0},
parse:d,
createTransformer:c,
getAnimatableNone:function(t){let e=d(t);
return c(t)(e.map(p))}}},

// ==== dep module 60091 (chunk 39551-cb2a630a38d9b371.js) ====
60091:(t,
e,
i)=>{i.d(e,
{y:()=>a});
var n=i(32544),
s=i(84017),
r=i(33293);
let a={test:t=>r.B.test(t)||n.u.test(t)||s.V.test(t),
parse:t=>r.B.test(t)?r.B.parse(t):s.V.test(t)?s.V.parse(t):n.u.parse(t),
transform:t=>"string"==typeof t?t:t.hasOwnProperty("red")?r.B.transform(t):s.V.transform(t),
getAnimatableNone:t=>{let e=a.parse(t);
return e.alpha=0,
a.transform(e)}}},

// ==== dep module 32544 (chunk 39551-cb2a630a38d9b371.js) ====
32544:(t,
e,
i)=>{i.d(e,
{u:()=>s});
var n=i(33293);
let s={test:(0,
i(91206).$)("#"),
parse:function(t){let e="",
i="",
n="",
s="";
return t.length>5?(e=t.substring(1,
3),
i=t.substring(3,
5),
n=t.substring(5,
7),
s=t.substring(7,
9)):(e=t.substring(1,
2),
i=t.substring(2,
3),
n=t.substring(3,
4),
s=t.substring(4,
5),
e+=e,
i+=i,
n+=n,
s+=s),
{red:parseInt(e,
16),
green:parseInt(i,
16),
blue:parseInt(n,
16),
alpha:s?parseInt(s,
16)/255:1}},
transform:n.B.transform}},

// ==== dep module 33293 (chunk 39551-cb2a630a38d9b371.js) ====
33293:(t,
e,
i)=>{i.d(e,
{B:()=>l});
var n=i(62369),
s=i(812),
r=i(3940),
a=i(91206);
let o={...s.ai,
transform:t=>Math.round((0,
n.q)(0,
255,
t))},
l={test:(0,
a.$)("rgb",
"red"),
parse:(0,
a.q)("red",
"green",
"blue"),
transform:({red:t,
green:e,
blue:i,
alpha:n=1})=>"rgba("+o.transform(t)+", "+o.transform(e)+", "+o.transform(i)+", "+(0,
r.a)(s.X4.transform(n))+")"}},

// ==== dep module 3940 (chunk 39551-cb2a630a38d9b371.js) ====
3940:(t,
e,
i)=>{i.d(e,
{a:()=>n});
let n=t=>Math.round(1e5*t)/1e5},

// ==== dep module 91206 (chunk 39551-cb2a630a38d9b371.js) ====
91206:(t,
e,
i)=>{i.d(e,
{$:()=>r,
q:()=>a});
var n=i(26441);
let s=/^(?:#[\da-f]{3,
8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
r=(t,
e)=>i=>!!("string"==typeof i&&s.test(i)&&i.startsWith(t)||e&&null!=i&&Object.prototype.hasOwnProperty.call(i,
e)),
a=(t,
e,
i)=>s=>{if("string"!=typeof s)return s;
let[r,
a,
o,
l]=s.match(n.S);
return{[t]:parseFloat(r),
[e]:parseFloat(a),
[i]:parseFloat(o),
alpha:void 0!==l?parseFloat(l):1}}},

// ==== dep module 84017 (chunk 39551-cb2a630a38d9b371.js) ====
84017:(t,
e,
i)=>{i.d(e,
{V:()=>o});
var n=i(812),
s=i(29653),
r=i(3940),
a=i(91206);
let o={test:(0,
a.$)("hsl",
"hue"),
parse:(0,
a.q)("hue",
"saturation",
"lightness"),
transform:({hue:t,
saturation:e,
lightness:i,
alpha:a=1})=>"hsla("+Math.round(t)+", "+s.KN.transform((0,
r.a)(e))+", "+s.KN.transform((0,
r.a)(i))+", "+(0,
r.a)(n.X4.transform(a))+")"}},

// ==== dep module 26441 (chunk 39551-cb2a630a38d9b371.js) ====
26441:(t,
e,
i)=>{i.d(e,
{S:()=>n});
let n=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu},

// ==== dep module 82802 (chunk 39551-cb2a630a38d9b371.js) ====
82802:(t,
e,
i)=>{i.d(e,
{J:()=>a});
var n=i(9779),
s=i(87142),
r=i(48129);
function a(t,
e){let i=(0,
r.D)(t);
return i!==s.p&&(i=n.f),
i.getAnimatableNone?i.getAnimatableNone(e):void 0}},

// ==== dep module 87142 (chunk 39551-cb2a630a38d9b371.js) ====
87142:(t,
e,
i)=>{i.d(e,
{p:()=>l});
var n=i(9779),
s=i(26441);
let r=new Set(["brightness",
"contrast",
"saturate",
"opacity"]);
function a(t){let[e,
i]=t.slice(0,
-1).split("(");
if("drop-shadow"===e)return t;
let[n]=i.match(s.S)||[];
if(!n)return t;
let a=i.replace(n,
""),
o=+!!r.has(e);
return n!==i&&(o*=100),
e+"("+o+a+")"}let o=/\b([a-z-]*)\(.*?\)/gu,
l={...n.f,
getAnimatableNone:t=>{let e=t.match(o);
return e?e.map(a).join(" "):t}}},

// ==== dep module 48129 (chunk 39551-cb2a630a38d9b371.js) ====
48129:(t,
e,
i)=>{i.d(e,
{D:()=>a});
var n=i(60091),
s=i(87142);
let r={...i(33361).W,
color:n.y,
backgroundColor:n.y,
outlineColor:n.y,
fill:n.y,
stroke:n.y,
borderColor:n.y,
borderTopColor:n.y,
borderRightColor:n.y,
borderBottomColor:n.y,
borderLeftColor:n.y,
filter:s.p,
WebkitFilter:s.p},
a=t=>r[t]},

// ==== dep module 33361 (chunk 39551-cb2a630a38d9b371.js) ====
33361:(t,
e,
i)=>{i.d(e,
{W:()=>o});
var n=i(812);
let s={...n.ai,
transform:Math.round};
var r=i(29653);
let a={rotate:r.uj,
rotateX:r.uj,
rotateY:r.uj,
rotateZ:r.uj,
scale:n.hs,
scaleX:n.hs,
scaleY:n.hs,
scaleZ:n.hs,
skew:r.uj,
skewX:r.uj,
skewY:r.uj,
distance:r.px,
translateX:r.px,
translateY:r.px,
translateZ:r.px,
x:r.px,
y:r.px,
z:r.px,
perspective:r.px,
transformPerspective:r.px,
opacity:n.X4,
originX:r.gQ,
originY:r.gQ,
originZ:r.px},
o={borderWidth:r.px,
borderTopWidth:r.px,
borderRightWidth:r.px,
borderBottomWidth:r.px,
borderLeftWidth:r.px,
borderRadius:r.px,
radius:r.px,
borderTopLeftRadius:r.px,
borderTopRightRadius:r.px,
borderBottomRightRadius:r.px,
borderBottomLeftRadius:r.px,
width:r.px,
maxWidth:r.px,
height:r.px,
maxHeight:r.px,
top:r.px,
right:r.px,
bottom:r.px,
left:r.px,
inset:r.px,
insetBlock:r.px,
insetBlockStart:r.px,
insetBlockEnd:r.px,
insetInline:r.px,
insetInlineStart:r.px,
insetInlineEnd:r.px,
padding:r.px,
paddingTop:r.px,
paddingRight:r.px,
paddingBottom:r.px,
paddingLeft:r.px,
paddingBlock:r.px,
paddingBlockStart:r.px,
paddingBlockEnd:r.px,
paddingInline:r.px,
paddingInlineStart:r.px,
paddingInlineEnd:r.px,
margin:r.px,
marginTop:r.px,
marginRight:r.px,
marginBottom:r.px,
marginLeft:r.px,
marginBlock:r.px,
marginBlockStart:r.px,
marginBlockEnd:r.px,
marginInline:r.px,
marginInlineStart:r.px,
marginInlineEnd:r.px,
backgroundPositionX:r.px,
backgroundPositionY:r.px,...a,
zIndex:s,
fillOpacity:n.X4,
strokeOpacity:n.X4,
numOctaves:s}},

// ==== dep module 74288 (chunk 39551-cb2a630a38d9b371.js) ====
74288:(t,
e,
i)=>{i.d(e,
{S:()=>n});
let n=t=>!!(t&&t.getVelocity)},

// ==== dep module 29963 (chunk 39551-cb2a630a38d9b371.js) ====
29963:(t,
e,
i)=>{i.d(e,
{B:()=>k});
var n=i(57793),
s=i(96830),
r=i(54656),
a=i(74288),
o=i(14029),
l=i(37377),
h=i(60091),
u=i(9779),
d=i(63065),
c=i(44627);
let p=[...d.T,
h.y,
u.f];
var m=i(82802),
f=i(2980),
v=i(68133),
g=i(20969),
y=i(8671),
x=i(13195),
w=i(26941),
T=i(91600),
P=i(95135),
b=i(42108),
S=i(41490),
A=i(62630);
let V=["AnimationStart",
"AnimationComplete",
"Update",
"BeforeLayoutMeasure",
"LayoutMeasure",
"LayoutAnimationStart",
"LayoutAnimationComplete"];
class k{scrapeMotionValuesFromProps(t,
e,
i){return{}}constructor({parent:t,
props:e,
presenceContext:i,
reducedMotionConfig:o,
blockInitialAnimation:l,
visualState:h},
u={}){this.current=null,
this.children=new Set,
this.isVariantNode=!1,
this.isControllingVariants=!1,
this.shouldReduceMotion=null,
this.values=new Map,
this.KeyframeResolver=n.h,
this.features={},
this.valueSubscriptions=new Map,
this.prevMotionValues={},
this.events={},
this.propEventSubscriptions={},
this.notifyUpdate=()=>this.notify("Update",
this.latestValues),
this.render=()=>{this.current&&(this.triggerBuild(),
this.renderInstance(this.current,
this.renderState,
this.props.style,
this.projection))},
this.renderScheduledAt=0,
this.scheduleRender=()=>{let t=s.k.now();
this.renderScheduledAt<t&&(this.renderScheduledAt=t,
r.Gt.render(this.render,
!1,
!0))};
const{latestValues:d,
renderState:c}=h;
this.latestValues=d,
this.baseTarget={...d},
this.initialValues=e.initial?{...d}:{},
this.renderState=c,
this.parent=t,
this.props=e,
this.presenceContext=i,
this.depth=t?t.depth+1:0,
this.reducedMotionConfig=o,
this.options=u,
this.blockInitialAnimation=!!l,
this.isControllingVariants=(0,
S.e)(e),
this.isVariantNode=(0,
S.O)(e),
this.isVariantNode&&(this.variantChildren=new Set),
this.manuallyAnimateOnMount=!!(t&&t.current);
const{willChange:p,...m}=this.scrapeMotionValuesFromProps(e,
{},
this);
for(const t in m){const e=m[t];
void 0!==d[t]&&(0,
a.S)(e)&&e.set(d[t])}}mount(t){this.current=t,
b.C.set(t,
this),
this.projection&&!this.projection.instance&&this.projection.mount(t),
this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),
this.values.forEach((t,
e)=>this.bindToMotionValue(e,
t)),
"never"===this.reducedMotionConfig?this.shouldReduceMotion=!1:"always"===this.reducedMotionConfig?this.shouldReduceMotion=!0:(P.r.current||(0,
T.U)(),
this.shouldReduceMotion=P.O.current),
this.parent?.addChild(this),
this.update(this.props,
this.presenceContext)}unmount(){for(let t in this.projection&&this.projection.unmount(),
(0,
r.WG)(this.notifyUpdate),
(0,
r.WG)(this.render),
this.valueSubscriptions.forEach(t=>t()),
this.valueSubscriptions.clear(),
this.removeFromVariantTree&&this.removeFromVariantTree(),
this.parent?.removeChild(this),
this.events)this.events[t].clear();
for(let t in this.features){let e=this.features[t];
e&&(e.unmount(),
e.isMounted=!1)}this.current=null}addChild(t){this.children.add(t),
this.enteringChildren??(this.enteringChildren=new Set),
this.enteringChildren.add(t)}removeChild(t){this.children.delete(t),
this.enteringChildren&&this.enteringChildren.delete(t)}bindToMotionValue(t,
e){let i;
this.valueSubscriptions.has(t)&&this.valueSubscriptions.get(t)();
let n=o.f.has(t);
n&&this.onBindTransform&&this.onBindTransform();
let s=e.on("change",
e=>{this.latestValues[t]=e,
this.props.onUpdate&&r.Gt.preRender(this.notifyUpdate),
n&&this.projection&&(this.projection.isTransformDirty=!0),
this.scheduleRender()});
window.MotionCheckAppearSync&&(i=window.MotionCheckAppearSync(this,
t,
e)),
this.valueSubscriptions.set(t,
()=>{s(),
i&&i(),
e.owner&&e.stop()})}sortNodePosition(t){return this.current&&this.sortInstanceNodePosition&&this.type===t.type?this.sortInstanceNodePosition(this.current,
t.current):0}updateFeatures(){let t="animation";
for(t in x.B){let e=x.B[t];
if(!e)continue;
let{isEnabled:i,
Feature:n}=e;
if(!this.features[t]&&n&&i(this.props)&&(this.features[t]=new n(this)),
this.features[t]){let e=this.features[t];
e.isMounted?e.update():(e.mount(),
e.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,
this.latestValues,
this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,
this.props):(0,
w.ge)()}getStaticValue(t){return this.latestValues[t]}setStaticValue(t,
e){this.latestValues[t]=e}update(t,
e){(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),
this.prevProps=this.props,
this.props=t,
this.prevPresenceContext=this.presenceContext,
this.presenceContext=e;
for(let e=0;
e<V.length;
e++){let i=V[e];
this.propEventSubscriptions[i]&&(this.propEventSubscriptions[i](),
delete this.propEventSubscriptions[i]);
let n=t["on"+i];
n&&(this.propEventSubscriptions[i]=this.on(i,
n))}this.prevMotionValues=function(t,
e,
i){for(let n in e){let s=e[n],
r=i[n];
if((0,
a.S)(s))t.addValue(n,
s);
else if((0,
a.S)(r))t.addValue(n,
(0,
l.OQ)(s,
{owner:t}));
else if(r!==s)if(t.hasValue(n)){let e=t.getValue(n);
!0===e.liveStyle?e.jump(s):e.hasAnimated||e.set(s)}else{let e=t.getStaticValue(n);
t.addValue(n,
(0,
l.OQ)(void 0!==e?e:s,
{owner:t}))}}for(let n in i)void 0===e[n]&&t.removeValue(n);
return e}(this,
this.scrapeMotionValuesFromProps(t,
this.prevProps,
this),
this.prevMotionValues),
this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(t){return this.props.variants?this.props.variants[t]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(t){let e=this.getClosestVariantNode();
if(e)return e.variantChildren&&e.variantChildren.add(t),
()=>e.variantChildren.delete(t)}addValue(t,
e){let i=this.values.get(t);
e!==i&&(i&&this.removeValue(t),
this.bindToMotionValue(t,
e),
this.values.set(t,
e),
this.latestValues[t]=e.get())}removeValue(t){this.values.delete(t);
let e=this.valueSubscriptions.get(t);
e&&(e(),
this.valueSubscriptions.delete(t)),
delete this.latestValues[t],
this.removeValueFromRenderState(t,
this.renderState)}hasValue(t){return this.values.has(t)}getValue(t,
e){if(this.props.values&&this.props.values[t])return this.props.values[t];
let i=this.values.get(t);
return void 0===i&&void 0!==e&&(i=(0,
l.OQ)(null===e?void 0:e,
{owner:this}),
this.addValue(t,
i)),
i}readValue(t,
e){let i=void 0===this.latestValues[t]&&this.current?this.getBaseTargetFromProps(this.props,
t)??this.readValueFromInstance(this.current,
t,
this.options):this.latestValues[t];
if(null!=i){if("string"==typeof i&&((0,
v.i)(i)||(0,
g.$)(i)))i=parseFloat(i);
else{let n;
n=i,
!p.find((0,
c.w)(n))&&u.f.test(e)&&(i=(0,
m.J)(t,
e))}this.setBaseTarget(t,
(0,
a.S)(i)?i.get():i)}return(0,
a.S)(i)?i.get():i}setBaseTarget(t,
e){this.baseTarget[t]=e}getBaseTarget(t){let e,
{initial:i}=this.props;
if("string"==typeof i||"object"==typeof i){let n=(0,
A.a)(this.props,
i,
this.presenceContext?.custom);
n&&(e=n[t])}if(i&&void 0!==e)return e;
let n=this.getBaseTargetFromProps(this.props,
t);
return void 0===n||(0,
a.S)(n)?void 0!==this.initialValues[t]&&void 0===e?void 0:this.baseTarget[t]:n}on(t,
e){return this.events[t]||(this.events[t]=new y.v),
this.events[t].add(e)}notify(t,...e){this.events[t]&&this.events[t].notify(...e)}scheduleRenderMicrotask(){f.k.render(this.render)}}},

// ==== dep module 96830 (chunk 39551-cb2a630a38d9b371.js) ====
96830:(t,
e,
i)=>{let n;
i.d(e,
{k:()=>o});
var s=i(47952),
r=i(54656);
function a(){n=void 0}let o={now:()=>(void 0===n&&o.set(r.uv.isProcessing||s.W.useManualTiming?r.uv.timestamp:performance.now()),
n),
set:t=>{n=t,
queueMicrotask(a)}}},

// ==== dep module 37377 (chunk 39551-cb2a630a38d9b371.js) ====
37377:(t,
e,
i)=>{i.d(e,
{OQ:()=>h,
bt:()=>o});
var n=i(8671),
s=i(53288),
r=i(96830),
a=i(54656);
let o={current:void 0};
class l{constructor(t,
e={}){this.canTrackVelocity=null,
this.events={},
this.updateAndNotify=t=>{let e=r.k.now();
if(this.updatedAt!==e&&this.setPrevFrameValue(),
this.prev=this.current,
this.setCurrent(t),
this.current!==this.prev&&(this.events.change?.notify(this.current),
this.dependents))for(let t of this.dependents)t.dirty()},
this.hasAnimated=!1,
this.setCurrent(t),
this.owner=e.owner}setCurrent(t){this.current=t,
this.updatedAt=r.k.now(),
null===this.canTrackVelocity&&void 0!==t&&(this.canTrackVelocity=!isNaN(parseFloat(this.current)))}setPrevFrameValue(t=this.current){this.prevFrameValue=t,
this.prevUpdatedAt=this.updatedAt}onChange(t){return this.on("change",
t)}on(t,
e){this.events[t]||(this.events[t]=new n.v);
let i=this.events[t].add(e);
return"change"===t?()=>{i(),
a.Gt.read(()=>{this.events.change.getSize()||this.stop()})}:i}clearListeners(){for(let t in this.events)this.events[t].clear()}attach(t,
e){this.passiveEffect=t,
this.stopPassiveEffect=e}set(t){this.passiveEffect?this.passiveEffect(t,
this.updateAndNotify):this.updateAndNotify(t)}setWithVelocity(t,
e,
i){this.set(e),
this.prev=void 0,
this.prevFrameValue=t,
this.prevUpdatedAt=this.updatedAt-i}jump(t,
e=!0){this.updateAndNotify(t),
this.prev=t,
this.prevUpdatedAt=this.prevFrameValue=void 0,
e&&this.stop(),
this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(t){this.dependents||(this.dependents=new Set),
this.dependents.add(t)}removeDependent(t){this.dependents&&this.dependents.delete(t)}get(){return o.current&&o.current.push(this),
this.current}getPrevious(){return this.prev}getVelocity(){let t=r.k.now();
if(!this.canTrackVelocity||void 0===this.prevFrameValue||t-this.updatedAt>30)return 0;
let e=Math.min(this.updatedAt-this.prevUpdatedAt,
30);
return(0,
s.f)(parseFloat(this.current)-parseFloat(this.prevFrameValue),
e)}start(t){return this.stop(),
new Promise(e=>{this.hasAnimated=!0,
this.animation=t(e),
this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),
this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),
this.events.animationCancel&&this.events.animationCancel.notify()),
this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),
this.events.destroy?.notify(),
this.clearListeners(),
this.stop(),
this.stopPassiveEffect&&this.stopPassiveEffect()}}function h(t,
e){return new l(t,
e)}},

// ==== dep module 8671 (chunk 39551-cb2a630a38d9b371.js) ====
8671:(t,
e,
i)=>{i.d(e,
{v:()=>s});
var n=i(14727);
class s{constructor(){this.subscriptions=[]}add(t){return(0,
n.Kq)(this.subscriptions,
t),
()=>(0,
n.Ai)(this.subscriptions,
t)}notify(t,
e,
i){let n=this.subscriptions.length;
if(n)if(1===n)this.subscriptions[0](t,
e,
i);
else for(let s=0;
s<n;
s++){let n=this.subscriptions[s];
n&&n(t,
e,
i)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}},

// ==== dep module 14727 (chunk 39551-cb2a630a38d9b371.js) ====
14727:(t,
e,
i)=>{function n(t,
e){-1===t.indexOf(e)&&t.push(e)}function s(t,
e){let i=t.indexOf(e);
i>-1&&t.splice(i,
1)}i.d(e,
{Ai:()=>s,
Kq:()=>n})},

// ==== dep module 53288 (chunk 39551-cb2a630a38d9b371.js) ====
53288:(t,
e,
i)=>{i.d(e,
{f:()=>n});
function n(t,
e){return e?1e3/e*t:0}},

// ==== dep module 2980 (chunk 39551-cb2a630a38d9b371.js) ====
2980:(t,
e,
i)=>{i.d(e,
{k:()=>n});
let{schedule:n}=(0,
i(24674).I)(queueMicrotask,
!1)},

// ==== dep module 13195 (chunk 39551-cb2a630a38d9b371.js) ====
13195:(t,
e,
i)=>{i.d(e,
{B:()=>s});
let n={animation:["animate",
"variants",
"whileHover",
"whileTap",
"exit",
"whileInView",
"whileFocus",
"whileDrag"],
exit:["exit"],
drag:["drag",
"dragControls"],
focus:["whileFocus"],
hover:["whileHover",
"onHoverStart",
"onHoverEnd"],
tap:["whileTap",
"onTap",
"onTapStart",
"onTapCancel"],
pan:["onPan",
"onPanStart",
"onPanSessionStart",
"onPanEnd"],
inView:["whileInView",
"onViewportEnter",
"onViewportLeave"],
layout:["layout",
"layoutId"]},
s={};
for(let t in n)s[t]={isEnabled:e=>n[t].some(t=>!!e[t])}},

// ==== dep module 26941 (chunk 39551-cb2a630a38d9b371.js) ====
26941:(t,
e,
i)=>{i.d(e,
{ge:()=>a,
xU:()=>s});
let n=()=>({translate:0,
scale:1,
origin:0,
originPoint:0}),
s=()=>({x:n(),
y:n()}),
r=()=>({min:0,
max:0}),
a=()=>({x:r(),
y:r()})},

// ==== dep module 42108 (chunk 39551-cb2a630a38d9b371.js) ====
42108:(t,
e,
i)=>{i.d(e,
{C:()=>n});
let n=new WeakMap},

// ==== dep module 41490 (chunk 39551-cb2a630a38d9b371.js) ====
41490:(t,
e,
i)=>{i.d(e,
{O:()=>o,
e:()=>a});
var n=i(60693),
s=i(46532),
r=i(49635);
function a(t){return(0,
n.N)(t.animate)||r._.some(e=>(0,
s.w)(t[e]))}function o(t){return!!(a(t)||t.variants)}},

// ==== dep module 60693 (chunk 39551-cb2a630a38d9b371.js) ====
60693:(t,
e,
i)=>{i.d(e,
{N:()=>n});
function n(t){return null!==t&&"object"==typeof t&&"function"==typeof t.start}},

// ==== dep module 46532 (chunk 39551-cb2a630a38d9b371.js) ====
46532:(t,
e,
i)=>{i.d(e,
{w:()=>n});
function n(t){return"string"==typeof t||Array.isArray(t)}},

// ==== dep module 49635 (chunk 39551-cb2a630a38d9b371.js) ====
49635:(t,
e,
i)=>{i.d(e,
{U:()=>n,
_:()=>s});
let n=["animate",
"whileInView",
"whileFocus",
"whileHover",
"whileTap",
"whileDrag",
"exit"],
s=["initial",...n]},

// ==== dep module 62630 (chunk 39551-cb2a630a38d9b371.js) ====
62630:(t,
e,
i)=>{function n(t){let e=[{},
{}];
return t?.values.forEach((t,
i)=>{e[0][i]=t.get(),
e[1][i]=t.getVelocity()}),
e}function s(t,
e,
i,
s){if("function"==typeof e){let[r,
a]=n(s);
e=e(void 0!==i?i:t.custom,
r,
a)}if("string"==typeof e&&(e=t.variants&&t.variants[e]),
"function"==typeof e){let[r,
a]=n(s);
e=e(void 0!==i?i:t.custom,
r,
a)}return e}i.d(e,
{a:()=>s})},

// ==== dep module 14604 (chunk 39551-cb2a630a38d9b371.js) ====
14604:(t,
e,
i)=>{i.d(e,
{O:()=>h});
var n=i(14029),
s=i(39017);
let r=(t,
e)=>e&&"number"==typeof t?e.transform(t):t;
var a=i(33361);
let o={x:"translateX",
y:"translateY",
z:"translateZ",
transformPerspective:"perspective"},
l=n.U.length;
function h(t,
e,
i){let{style:h,
vars:u,
transformOrigin:d}=t,
c=!1,
p=!1;
for(let t in e){let i=e[t];
if(n.f.has(t)){c=!0;
continue}if((0,
s.j)(t)){u[t]=i;
continue}{let e=r(i,
a.W[t]);
t.startsWith("origin")?(p=!0,
d[t]=e):h[t]=e}}if(!e.transform&&(c||i?h.transform=function(t,
e,
i){let s="",
h=!0;
for(let u=0;
u<l;
u++){let l=n.U[u],
d=t[l];
if(void 0===d)continue;
let c=!0;
if(!(c="number"==typeof d?d===+!!l.startsWith("scale"):0===parseFloat(d))||i){let t=r(d,
a.W[l]);
if(!c){h=!1;
let e=o[l]||l;
s+=`${e}(${t}) `}i&&(e[l]=t)}}return s=s.trim(),
i?s=i(e,
h?"":s):h&&(s="none"),
s}(e,
t.transform,
i):h.transform&&(h.transform="none")),
p){let{originX:t="50%",
originY:e="50%",
originZ:i=0}=d;
h.transformOrigin=`${t} ${e} ${i}`}}},

// ==== dep module 51827 (chunk 39551-cb2a630a38d9b371.js) ====
51827:(t,
e,
i)=>{i.d(e,
{e:()=>n});
function n(t,
{style:e,
vars:i},
n,
s){let r,
a=t.style;
for(r in e)a[r]=e[r];
for(r in s?.applyProjectionStyles(a,
n),
i)a.setProperty(r,
i[r])}},

// ==== dep module 14137 (chunk 39551-cb2a630a38d9b371.js) ====
14137:(t,
e,
i)=>{i.d(e,
{x:()=>r});
var n=i(74288),
s=i(97706);
function r(t,
e,
i){let{style:r}=t,
a={};
for(let o in r)((0,
n.S)(r[o])||e.style&&(0,
n.S)(e.style[o])||(0,
s.z)(o,
t)||i?.getValue(o)?.liveStyle!==void 0)&&(a[o]=r[o]);
return a}},

// ==== dep module 97706 (chunk 39551-cb2a630a38d9b371.js) ====
97706:(t,
e,
i)=>{i.d(e,
{z:()=>r});
var n=i(14029),
s=i(17574);
function r(t,
{layout:e,
layoutId:i}){return n.f.has(t)||t.startsWith("origin")||(e||void 0!==i)&&(!!s.H[t]||"opacity"===t)}},

// ==== dep module 17574 (chunk 39551-cb2a630a38d9b371.js) ====
17574:(t,
e,
i)=>{i.d(e,
{H:()=>l});
var n=i(29653);
function s(t,
e){return e.max===e.min?0:t/(e.max-e.min)*100}let r={correct:(t,
e)=>{if(!e.target)return t;
if("string"==typeof t)if(!n.px.test(t))return t;
else t=parseFloat(t);
let i=s(t,
e.target.x),
r=s(t,
e.target.y);
return`${i}% ${r}%`}};
var a=i(9779),
o=i(98611);
let l={borderRadius:{...r,
applyTo:["borderTopLeftRadius",
"borderTopRightRadius",
"borderBottomLeftRadius",
"borderBottomRightRadius"]},
borderTopLeftRadius:r,
borderTopRightRadius:r,
borderBottomLeftRadius:r,
borderBottomRightRadius:r,
boxShadow:{correct:(t,
{treeScale:e,
projectionDelta:i})=>{let n=a.f.parse(t);
if(n.length>5)return t;
let s=a.f.createTransformer(t),
r=+("number"!=typeof n[0]),
l=i.x.scale*e.x,
h=i.y.scale*e.y;
n[0+r]/=l,
n[1+r]/=h;
let u=(0,
o.k)(l,
h,.5);
return"number"==typeof n[2+r]&&(n[2+r]/=u),
"number"==typeof n[3+r]&&(n[3+r]/=u),
s(n)}}}},

// ==== dep module 36884 (chunk 39551-cb2a630a38d9b371.js) ====
36884:(t,
e,
i)=>{i.d(e,
{l:()=>p});
var n=i(14029),
s=i(48129),
r=i(26941),
a=i(72237),
o=i(78297),
l=i(16942);
let h=new Set(["baseFrequency",
"diffuseConstant",
"kernelMatrix",
"kernelUnitLength",
"keySplines",
"keyTimes",
"limitingConeAngle",
"markerHeight",
"markerWidth",
"numOctaves",
"targetX",
"targetY",
"surfaceScale",
"specularConstant",
"specularExponent",
"stdDeviation",
"tableValues",
"viewBox",
"gradientTransform",
"pathLength",
"startOffset",
"textLength",
"lengthAdjust"]);
var u=i(24782),
d=i(51827),
c=i(65898);
class p extends a.b{constructor(){super(...arguments),
this.type="svg",
this.isSVGTag=!1,
this.measureInstanceViewportBox=r.ge}getBaseTargetFromProps(t,
e){return t[e]}readValueFromInstance(t,
e){if(n.f.has(e)){let t=(0,
s.D)(e);
return t&&t.default||0}return e=h.has(e)?e:(0,
o.I)(e),
t.getAttribute(e)}scrapeMotionValuesFromProps(t,
e,
i){return(0,
c.x)(t,
e,
i)}build(t,
e,
i){(0,
l.B)(t,
e,
this.isSVGTag,
i.transformTemplate,
i.style)}renderInstance(t,
e,
i,
n){for(let i in(0,
d.e)(t,
e,
void 0,
n),
e.attrs)t.setAttribute(h.has(i)?i:(0,
o.I)(i),
e.attrs[i])}mount(t){this.isSVGTag=(0,
u.n)(t.tagName),
super.mount(t)}}},

// ==== dep module 78297 (chunk 39551-cb2a630a38d9b371.js) ====
78297:(t,
e,
i)=>{i.d(e,
{I:()=>n});
let n=t=>t.replace(/([a-z])([A-Z])/gu,
"$1-$2").toLowerCase()},

// ==== dep module 16942 (chunk 39551-cb2a630a38d9b371.js) ====
16942:(t,
e,
i)=>{i.d(e,
{B:()=>l});
var n=i(14604),
s=i(29653);
let r={offset:"stroke-dashoffset",
array:"stroke-dasharray"},
a={offset:"strokeDashoffset",
array:"strokeDasharray"},
o=["offsetDistance",
"offsetPath",
"offsetRotate",
"offsetAnchor"];
function l(t,
{attrX:e,
attrY:i,
attrScale:l,
pathLength:h,
pathSpacing:u=1,
pathOffset:d=0,...c},
p,
m,
f){if((0,
n.O)(t,
c,
m),
p){t.style.viewBox&&(t.attrs.viewBox=t.style.viewBox);
return}t.attrs=t.style,
t.style={};
let{attrs:v,
style:g}=t;
for(let t of(v.transform&&(g.transform=v.transform,
delete v.transform),
(g.transform||v.transformOrigin)&&(g.transformOrigin=v.transformOrigin??"50% 50%",
delete v.transformOrigin),
g.transform&&(g.transformBox=f?.transformBox??"fill-box",
delete v.transformBox),
o))void 0!==v[t]&&(g[t]=v[t],
delete v[t]);
void 0!==e&&(v.x=e),
void 0!==i&&(v.y=i),
void 0!==l&&(v.scale=l),
void 0!==h&&function(t,
e,
i=1,
n=0,
o=!0){t.pathLength=1;
let l=o?r:a;
t[l.offset]=s.px.transform(-n);
let h=s.px.transform(e),
u=s.px.transform(i);
t[l.array]=`${h} ${u}`}(v,
h,
u,
d,
!1)}},

// ==== dep module 24782 (chunk 39551-cb2a630a38d9b371.js) ====
24782:(t,
e,
i)=>{i.d(e,
{n:()=>n});
let n=t=>"string"==typeof t&&"svg"===t.toLowerCase()},

// ==== dep module 65898 (chunk 39551-cb2a630a38d9b371.js) ====
65898:(t,
e,
i)=>{i.d(e,
{x:()=>a});
var n=i(74288),
s=i(14029),
r=i(14137);
function a(t,
e,
i){let a=(0,
r.x)(t,
e,
i);
for(let i in t)((0,
n.S)(t[i])||(0,
n.S)(e[i]))&&(a[-1!==s.U.indexOf(i)?"attr"+i.charAt(0).toUpperCase()+i.substring(1):i]=t[i]);
return a}},

// ==== dep module 28410 (chunk 39551-cb2a630a38d9b371.js) ====
28410:(t,
e,
i)=>{i.d(e,
{L:()=>n});
let n=(0,
i(12115).createContext)({})},

// ==== dep module 22013 (chunk 39551-cb2a630a38d9b371.js) ====
22013:(t,
e,
i)=>{i.d(e,
{Q:()=>n});
let n=(0,
i(12115).createContext)({transformPagePoint:t=>t,
isStatic:!1,
reducedMotion:"never"})},

// ==== dep module 77067 (chunk 39551-cb2a630a38d9b371.js) ====
77067:(t,
e,
i)=>{i.d(e,
{J:()=>o,
D:()=>a});
let n=new Set(["animate",
"exit",
"variants",
"initial",
"style",
"values",
"variants",
"transition",
"transformTemplate",
"custom",
"inherit",
"onBeforeLayoutMeasure",
"onAnimationStart",
"onAnimationComplete",
"onUpdate",
"onDragStart",
"onDrag",
"onDragEnd",
"onMeasureDragConstraints",
"onDirectionLock",
"onDragTransitionEnd",
"_dragX",
"_dragY",
"onHoverStart",
"onHoverEnd",
"onViewportEnter",
"onViewportLeave",
"globalTapTarget",
"ignoreStrict",
"viewport"]);
function s(t){return t.startsWith("while")||t.startsWith("drag")&&"draggable"!==t||t.startsWith("layout")||t.startsWith("onTap")||t.startsWith("onPan")||t.startsWith("onLayout")||n.has(t)}let r=t=>!s(t);
function a(t){"function"==typeof t&&(r=e=>e.startsWith("on")?!s(e):t(e))}try{a(require("@emotion/is-prop-valid").default)}catch{}function o(t,
e,
i){let n={};
for(let a in t)("values"!==a||"object"!=typeof t.values)&&(r(a)||!0===i&&s(a)||!e&&!s(a)||t.draggable&&a.startsWith("onDrag"))&&(n[a]=t[a]);
return n}},

// ==== dep module 70044 (chunk 39551-cb2a630a38d9b371.js) ====
70044:(t,
e,
i)=>{i.d(e,
{t:()=>n});
let n=(0,
i(12115).createContext)(null)},

// ==== dep module 24694 (chunk 39551-cb2a630a38d9b371.js) ====
24694:(t,
e,
i)=>{i.d(e,
{M:()=>s});
var n=i(12115);
function s(t){let e=(0,
n.useRef)(null);
return null===e.current&&(e.current=t()),
e.current}},

// ==== dep module 54375 (chunk 39551-cb2a630a38d9b371.js) ====
54375:(t,
e,
i)=>{i.d(e,
{n:()=>n});
let n="data-"+(0,
i(78297).I)("framerAppearId")},

// ==== dep module 50855 (chunk 39551-cb2a630a38d9b371.js) ====
50855:(t,
e,
i)=>{i.d(e,
{E:()=>s});
var n=i(12115);
let s=i(98875).B?n.useLayoutEffect:n.useEffect},

// ==== dep module 5098 (chunk 39551-cb2a630a38d9b371.js) ====
5098:(t,
e,
i)=>{i.d(e,
{K:()=>s});
var n=i(62630);
function s(t,
e,
i){let s=t.getProps();
return(0,
n.a)(s,
e,
void 0!==i?i:s.custom,
t)}},

// ==== dep module 9278 (chunk 39551-cb2a630a38d9b371.js) ====
9278:(t,
e,
i)=>{i.d(e,
{$:()=>c});
var n=i(79088),
s=i(54656),
r=i(38956),
a=i(37377),
o=i(10567),
l=i(5098),
h=i(55512),
u=i(85905),
d=i(78086);
function c(t,
e,
{delay:i=0,
transitionOverride:p,
type:m}={}){let{transition:f=t.getDefaultTransition(),
transitionEnd:v,...g}=e;
p&&(f=p);
let y=[],
x=m&&t.animationState&&t.animationState.getState()[m];
for(let e in g){let a=t.getValue(e,
t.latestValues[e]??null),
o=g[e];
if(void 0===o||x&&function({protectedKeys:t,
needsAnimating:e},
i){let n=t.hasOwnProperty(i)&&!0!==e[i];
return e[i]=!1,
n}(x,
e))continue;
let l={delay:i,...(0,
n.r)(f||{},
e)},
c=a.get();
if(void 0!==c&&!a.isAnimating&&!Array.isArray(o)&&o===c&&!l.velocity)continue;
let p=!1;
if(window.MotionHandoffAnimation){let i=(0,
u.P)(t);
if(i){let t=window.MotionHandoffAnimation(i,
e,
s.Gt);
null!==t&&(l.startTime=t,
p=!0)}}(0,
h.g)(t,
e),
a.start((0,
d.f)(e,
a,
o,
t.shouldReduceMotion&&r.$.has(e)?{type:!1}:l,
t,
p));
let m=a.animation;
m&&y.push(m)}return v&&Promise.all(y).then(()=>{s.Gt.update(()=>{v&&function(t,
e){let{transitionEnd:i={},
transition:n={},...s}=(0,
l.K)(t,
e)||{};
for(let e in s={...s,...i}){var r;
let i=(r=s[e],
(0,
o.p)(r)?r[r.length-1]||0:r);
t.hasValue(e)?t.getValue(e).set(i):t.addValue(e,
(0,
a.OQ)(i))}}(t,
v)})}),
y}},

// ==== dep module 79088 (chunk 39551-cb2a630a38d9b371.js) ====
79088:(t,
e,
i)=>{i.d(e,
{r:()=>n});
function n(t,
e){return t?.[e]??t?.default??t}},

// ==== dep module 10567 (chunk 39551-cb2a630a38d9b371.js) ====
10567:(t,
e,
i)=>{i.d(e,
{p:()=>n});
let n=t=>Array.isArray(t)},

// ==== dep module 55512 (chunk 39551-cb2a630a38d9b371.js) ====
55512:(t,
e,
i)=>{i.d(e,
{g:()=>r});
var n=i(47952),
s=i(74288);
function r(t,
e){let i=t.getValue("willChange");
if((0,
s.S)(i)&&i.add)return i.add(e);
if(!i&&n.W.WillChange){let i=new n.W.WillChange("auto");
t.addValue("willChange",
i),
i.add(e)}}},

// ==== dep module 85905 (chunk 39551-cb2a630a38d9b371.js) ====
85905:(t,
e,
i)=>{i.d(e,
{P:()=>s});
var n=i(54375);
function s(t){return t.props[n.n]}},

// ==== dep module 78086 (chunk 39551-cb2a630a38d9b371.js) ====
78086:(t,
e,
i)=>{let n;
i.d(e,
{f:()=>X});
var s,
r=i(79088);
function a(t){t.duration=0,
t.type="keyframes"}var o=i(54656),
l=i(39790),
h=i(47952),
u=i(46314),
d=i(96830),
c=i(88965),
p=i(57793),
m=i(3264),
f=i(62879),
v=i(97821),
g=i(85365),
y=i(69295),
x=i(75441),
w=i(73178),
T=i(79120);
let P={},
b=(s=()=>{try{document.createElement("div").animate({opacity:0},
{easing:"linear(0, 1)"})}catch(t){return!1}return!0},
n=(0,
T.p)(s),
()=>P.linearEasing??n());
var S=i(46140);
let A=([t,
e,
i,
n])=>`cubic-bezier(${t}, ${e}, ${i}, ${n})`,
V={linear:"linear",
ease:"ease",
easeIn:"ease-in",
easeOut:"ease-out",
easeInOut:"ease-in-out",
circIn:A([0,.65,.55,
1]),
circOut:A([.55,
0,
1,.45]),
backIn:A([.31,.01,.66,
-.59]),
backOut:A([.33,
1.53,.69,.99])};
var k=i(61335);
class M extends g.q{constructor(t){if(super(),
this.finishedTime=null,
this.isStopped=!1,
!t)return;
const{element:e,
name:i,
keyframes:n,
pseudoElement:s,
allowFlatten:r=!1,
finalKeyframe:a,
onComplete:o}=t;
this.isPseudoElement=!!s,
this.allowFlatten=r,
this.options=t,
(0,
f.V)("string"!=typeof t.type,
'Mini animate() doesn\'t support "type" as a string.',
"mini-spring");
const l=function({type:t,...e}){return(0,
k.W)(t)&&b()?t.applyToOptions(e):(e.duration??(e.duration=300),
e.ease??(e.ease="easeOut"),
e)}(t);
this.animation=function(t,
e,
i,
{delay:n=0,
duration:s=300,
repeat:r=0,
repeatType:a="loop",
ease:o="easeOut",
times:l}={},
h){let u={[e]:i};
l&&(u.offset=l);
let d=function t(e,
i){if(e)return"function"==typeof e?b()?(0,
S.K)(e,
i):"ease-out":(0,
w.D)(e)?A(e):Array.isArray(e)?e.map(e=>t(e,
i)||V.easeOut):V[e]}(o,
s);
Array.isArray(d)&&(u.easing=d),
x.Q.value&&y.q.waapi++;
let c={delay:n,
duration:s,
easing:Array.isArray(d)?"linear":d,
fill:"both",
iterations:r+1,
direction:"reverse"===a?"alternate":"normal"};
h&&(c.pseudoElement=h);
let p=t.animate(u,
c);
return x.Q.value&&p.finished.finally(()=>{y.q.waapi--}),
p}(e,
i,
n,
l,
s),
!1===l.autoplay&&this.animation.pause(),
this.animation.onfinish=()=>{if(this.finishedTime=this.time,
!s){let t=(0,
c.X)(n,
this.options,
a,
this.speed);
this.updateMotionValue?this.updateMotionValue(t):i.startsWith("--")?e.style.setProperty(i,
t):e.style[i]=t,
this.animation.cancel()}o?.(),
this.notifyFinished()}}play(){this.isStopped||(this.animation.play(),
"finished"===this.state&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch(t){}}stop(){if(this.isStopped)return;
this.isStopped=!0;
let{state:t}=this;
"idle"!==t&&"finished"!==t&&(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),
this.isPseudoElement||this.cancel())}commitStyles(){this.isPseudoElement||this.animation.commitStyles?.()}get duration(){let t=this.animation.effect?.getComputedTiming?.().duration||0;
return(0,
m.X)(Number(t))}get iterationDuration(){let{delay:t=0}=this.options||{};
return this.duration+(0,
m.X)(t)}get time(){return(0,
m.X)(Number(this.animation.currentTime)||0)}set time(t){this.finishedTime=null,
this.animation.currentTime=(0,
m.f)(t)}get speed(){return this.animation.playbackRate}set speed(t){t<0&&(this.finishedTime=null),
this.animation.playbackRate=t}get state(){return null!==this.finishedTime?"finished":this.animation.playState}get startTime(){return Number(this.animation.startTime)}set startTime(t){this.animation.startTime=t}attachTimeline({timeline:t,
observe:e}){return(this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),
this.animation.onfinish=null,
t&&(0,
v.J)())?(this.animation.timeline=t,
u.l):e(this)}}var E=i(67723),
C=i(93814),
D=i(11839),
R=i(40611);
let j={anticipate:C.b,
backInOut:D.ZZ,
circInOut:R.tn};
class B extends M{constructor(t){!function(t){"string"==typeof t.ease&&t.ease in j&&(t.ease=j[t.ease])}(t),
(0,
E.E)(t),
super(t),
t.startTime&&(this.startTime=t.startTime),
this.options=t}updateMotionValue(t){let{motionValue:e,
onUpdate:i,
onComplete:n,
element:s,...r}=this.options;
if(!e)return;
if(void 0!==t)return void e.set(t);
let a=new l.s({...r,
autoplay:!1}),
o=(0,
m.f)(this.finishedTime??this.time);
e.setWithVelocity(a.sample(o-10).value,
a.sample(o).value,
10),
a.stop()}}var L=i(9779);
let F=(t,
e)=>"zIndex"!==e&&!!("number"==typeof t||Array.isArray(t)||"string"==typeof t&&(L.f.test(t)||"0"===t)&&!t.startsWith("url(")),
O=new Set(["opacity",
"clipPath",
"filter",
"transform"]),
I=(0,
T.p)(()=>Object.hasOwnProperty.call(Element.prototype,
"animate"));
class U extends g.q{constructor({autoplay:t=!0,
delay:e=0,
type:i="keyframes",
repeat:n=0,
repeatDelay:s=0,
repeatType:r="loop",
keyframes:a,
name:o,
motionValue:l,
element:h,...u}){super(),
this.stop=()=>{this._animation&&(this._animation.stop(),
this.stopTimeline?.()),
this.keyframeResolver?.cancel()},
this.createdAt=d.k.now();
const c={autoplay:t,
delay:e,
type:i,
repeat:n,
repeatDelay:s,
repeatType:r,
name:o,
motionValue:l,
element:h,...u},
m=h?.KeyframeResolver||p.h;
this.keyframeResolver=new m(a,
(t,
e,
i)=>this.onKeyframesResolved(t,
e,
c,
!i),
o,
l,
h),
this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(t,
e,
i,
n){this.keyframeResolver=void 0;
let{name:s,
type:r,
velocity:o,
delay:p,
isHandoff:m,
onUpdate:v}=i;
this.resolvedAt=d.k.now(),
!function(t,
e,
i,
n){let s=t[0];
if(null===s)return!1;
if("display"===e||"visibility"===e)return!0;
let r=t[t.length-1],
a=F(s,
e),
o=F(r,
e);
return(0,
f.$)(a===o,
`You are trying to animate ${e} from "${s}" to "${r}". "${a?r:s}" is not an animatable value.`,
"value-not-animatable"),
!!a&&!!o&&(function(t){let e=t[0];
if(1===t.length)return!0;
for(let i=0;
i<t.length;
i++)if(t[i]!==e)return!0}(t)||("spring"===i||(0,
k.W)(i))&&n)}(t,
s,
r,
o)&&((h.W.instantAnimations||!p)&&v?.((0,
c.X)(t,
i,
e)),
t[0]=t[t.length-1],
a(i),
i.repeat=0);
let g={startTime:n?this.resolvedAt&&this.resolvedAt-this.createdAt>40?this.resolvedAt:this.createdAt:void 0,
finalKeyframe:e,...i,
keyframes:t},
y=!m&&function(t){let{motionValue:e,
name:i,
repeatDelay:n,
repeatType:s,
damping:r,
type:a}=t;
if(!(e?.owner?.current instanceof HTMLElement))return!1;
let{onUpdate:o,
transformTemplate:l}=e.owner.getProps();
return I()&&i&&O.has(i)&&("transform"!==i||!l)&&!o&&!n&&"mirror"!==s&&0!==r&&"inertia"!==a}(g)?new B({...g,
element:g.motionValue.owner.current}):new l.s(g);
y.finished.then(()=>this.notifyFinished()).catch(u.l),
this.pendingTimeline&&(this.stopTimeline=y.attachTimeline(this.pendingTimeline),
this.pendingTimeline=void 0),
this._animation=y}get finished(){return this._animation?this.animation.finished:this._finished}then(t,
e){return this.finished.finally(t).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),
(0,
p.q)()),
this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(t){this.animation.time=t}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(t){this.animation.speed=t}get startTime(){return this.animation.startTime}attachTimeline(t){return this._animation?this.stopTimeline=this.animation.attachTimeline(t):this.pendingTimeline=t,
()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),
this.keyframeResolver?.cancel()}}let W=t=>null!==t;
var $=i(14029);
let N={type:"spring",
stiffness:500,
damping:25,
restSpeed:10},
G={type:"keyframes",
duration:.8},
q={type:"keyframes",
ease:[.25,.1,.35,
1],
duration:.3},
X=(t,
e,
i,
n={},
s,
u)=>d=>{let c=(0,
r.r)(n,
t)||{},
p=c.delay||n.delay||0,
{elapsed:f=0}=n;
f-=(0,
m.f)(p);
let v={keyframes:Array.isArray(i)?i:[null,
i],
ease:"easeOut",
velocity:e.getVelocity(),...c,
delay:-f,
onUpdate:t=>{e.set(t),
c.onUpdate&&c.onUpdate(t)},
onComplete:()=>{d(),
c.onComplete&&c.onComplete()},
name:t,
motionValue:e,
element:u?void 0:s};
!function({when:t,
delay:e,
delayChildren:i,
staggerChildren:n,
staggerDirection:s,
repeat:r,
repeatType:a,
repeatDelay:o,
from:l,
elapsed:h,...u}){return!!Object.keys(u).length}(c)&&Object.assign(v,
((t,
{keyframes:e})=>e.length>2?G:$.f.has(t)?t.startsWith("scale")?{type:"spring",
stiffness:550,
damping:0===e[1]?2*Math.sqrt(550):30,
restSpeed:10}:N:q)(t,
v)),
v.duration&&(v.duration=(0,
m.f)(v.duration)),
v.repeatDelay&&(v.repeatDelay=(0,
m.f)(v.repeatDelay)),
void 0!==v.from&&(v.keyframes[0]=v.from);
let g=!1;
if(!1!==v.type&&(0!==v.duration||v.repeatDelay)||(a(v),
0===v.delay&&(g=!0)),
(h.W.instantAnimations||h.W.skipAnimations)&&(g=!0,
a(v),
v.delay=0),
v.allowFlatten=!c.type&&!c.ease,
g&&!u&&void 0!==e.get()){let t=function(t,
{repeat:e,
repeatType:i="loop"},
n){let s=t.filter(W),
r=e&&"loop"!==i&&e%2==1?0:s.length-1;
return s[r]}(v.keyframes,
c);
if(void 0!==t)return void o.Gt.update(()=>{v.onUpdate(t),
v.onComplete()})}return c.isSync?new l.s(v):new U(v)}},

// ==== dep module 39790 (chunk 39551-cb2a630a38d9b371.js) ====
39790:(t,
e,
i)=>{i.d(e,
{s:()=>y});
var n=i(22506),
s=i(62369),
r=i(3264),
a=i(96830),
o=i(69295),
l=i(93858),
h=i(54656);
let u=t=>{let e=({timestamp:e})=>t(e);
return{start:(t=!0)=>h.Gt.update(e,
t),
stop:()=>(0,
h.WG)(e),
now:()=>h.uv.isProcessing?h.uv.timestamp:a.k.now()}};
var d=i(1479),
c=i(41073),
p=i(98083),
m=i(88965),
f=i(67723),
v=i(85365);
let g=t=>t/100;
class y extends v.q{constructor(t){super(),
this.state="idle",
this.startTime=null,
this.isStopped=!1,
this.currentTime=0,
this.holdTime=null,
this.playbackSpeed=1,
this.stop=()=>{let{motionValue:t}=this.options;
t&&t.updatedAt!==a.k.now()&&this.tick(a.k.now()),
this.isStopped=!0,
"idle"!==this.state&&(this.teardown(),
this.options.onStop?.())},
o.q.mainThread++,
this.options=t,
this.initAnimation(),
this.play(),
!1===t.autoplay&&this.pause()}initAnimation(){let{options:t}=this;
(0,
f.E)(t);
let{type:e=c.i,
repeat:i=0,
repeatDelay:s=0,
repeatType:r,
velocity:a=0}=t,
{keyframes:o}=t,
h=e||c.i;
h!==c.i&&"number"!=typeof o[0]&&(this.mixKeyframes=(0,
n.F)(g,
(0,
l.j)(o[0],
o[1])),
o=[0,
100]);
let u=h({...t,
keyframes:o});
"mirror"===r&&(this.mirroredGenerator=h({...t,
keyframes:[...o].reverse(),
velocity:-a})),
null===u.calculatedDuration&&(u.calculatedDuration=(0,
p.t)(u));
let{calculatedDuration:d}=u;
this.calculatedDuration=d,
this.resolvedDuration=d+s,
this.totalDuration=this.resolvedDuration*(i+1)-s,
this.generator=u}updateTime(t){let e=Math.round(t-this.startTime)*this.playbackSpeed;
null!==this.holdTime?this.currentTime=this.holdTime:this.currentTime=e}tick(t,
e=!1){let{generator:i,
totalDuration:n,
mixKeyframes:r,
mirroredGenerator:a,
resolvedDuration:o,
calculatedDuration:l}=this;
if(null===this.startTime)return i.next(0);
let{delay:h=0,
keyframes:u,
repeat:c,
repeatType:p,
repeatDelay:f,
type:v,
onUpdate:g,
finalKeyframe:y}=this.options;
this.speed>0?this.startTime=Math.min(this.startTime,
t):this.speed<0&&(this.startTime=Math.min(t-n/this.speed,
this.startTime)),
e?this.currentTime=t:this.updateTime(t);
let x=this.currentTime-h*(this.playbackSpeed>=0?1:-1),
w=this.playbackSpeed>=0?x<0:x>n;
this.currentTime=Math.max(x,
0),
"finished"===this.state&&null===this.holdTime&&(this.currentTime=n);
let T=this.currentTime,
P=i;
if(c){let t=Math.min(this.currentTime,
n)/o,
e=Math.floor(t),
i=t%1;
!i&&t>=1&&(i=1),
1===i&&e--,
(e=Math.min(e,
c+1))%2&&("reverse"===p?(i=1-i,
f&&(i-=f/o)):"mirror"===p&&(P=a)),
T=(0,
s.q)(0,
1,
i)*o}let b=w?{done:!1,
value:u[0]}:P.next(T);
r&&(b.value=r(b.value));
let{done:S}=b;
w||null===l||(S=this.playbackSpeed>=0?this.currentTime>=n:this.currentTime<=0);
let A=null===this.holdTime&&("finished"===this.state||"running"===this.state&&S);
return A&&v!==d.B&&(b.value=(0,
m.X)(u,
this.options,
y,
this.speed)),
g&&g(b.value),
A&&this.finish(),
b}then(t,
e){return this.finished.then(t,
e)}get duration(){return(0,
r.X)(this.calculatedDuration)}get iterationDuration(){let{delay:t=0}=this.options||{};
return this.duration+(0,
r.X)(t)}get time(){return(0,
r.X)(this.currentTime)}set time(t){t=(0,
r.f)(t),
this.currentTime=t,
null===this.startTime||null!==this.holdTime||0===this.playbackSpeed?this.holdTime=t:this.driver&&(this.startTime=this.driver.now()-t/this.playbackSpeed),
this.driver?.start(!1)}get speed(){return this.playbackSpeed}set speed(t){this.updateTime(a.k.now());
let e=this.playbackSpeed!==t;
this.playbackSpeed=t,
e&&(this.time=(0,
r.X)(this.currentTime))}play(){if(this.isStopped)return;
let{driver:t=u,
startTime:e}=this.options;
this.driver||(this.driver=t(t=>this.tick(t))),
this.options.onPlay?.();
let i=this.driver.now();
"finished"===this.state?(this.updateFinished(),
this.startTime=i):null!==this.holdTime?this.startTime=i-this.holdTime:this.startTime||(this.startTime=e??i),
"finished"===this.state&&this.speed<0&&(this.startTime+=this.calculatedDuration),
this.holdTime=null,
this.state="running",
this.driver.start()}pause(){this.state="paused",
this.updateTime(a.k.now()),
this.holdTime=this.currentTime}complete(){"running"!==this.state&&this.play(),
this.state="finished",
this.holdTime=null}finish(){this.notifyFinished(),
this.teardown(),
this.state="finished",
this.options.onComplete?.()}cancel(){this.holdTime=null,
this.startTime=0,
this.tick(0),
this.teardown(),
this.options.onCancel?.()}teardown(){this.state="idle",
this.stopDriver(),
this.startTime=this.holdTime=null,
o.q.mainThread--}stopDriver(){this.driver&&(this.driver.stop(),
this.driver=void 0)}sample(t){return this.startTime=0,
this.tick(t,
!0)}attachTimeline(t){return this.options.allowFlatten&&(this.options.type="keyframes",
this.options.ease="linear",
this.initAnimation()),
this.driver?.stop(),
t.observe(this)}}},

// ==== dep module 22506 (chunk 39551-cb2a630a38d9b371.js) ====
22506:(t,
e,
i)=>{i.d(e,
{F:()=>s});
let n=(t,
e)=>i=>e(t(i)),
s=(...t)=>t.reduce(n)},

// ==== dep module 3264 (chunk 39551-cb2a630a38d9b371.js) ====
3264:(t,
e,
i)=>{i.d(e,
{X:()=>s,
f:()=>n});
let n=t=>1e3*t,
s=t=>t/1e3},

// ==== dep module 69295 (chunk 39551-cb2a630a38d9b371.js) ====
69295:(t,
e,
i)=>{i.d(e,
{q:()=>n});
let n={layout:0,
mainThread:0,
waapi:0}},

// ==== dep module 93858 (chunk 39551-cb2a630a38d9b371.js) ====
93858:(t,
e,
i)=>{i.d(e,
{j:()=>S});
var n=i(22506),
s=i(62879),
r=i(39017),
a=i(60091),
o=i(9779),
l=i(32544),
h=i(84017);
function u(t,
e,
i){return(i<0&&(i+=1),
i>1&&(i-=1),
i<1/6)?t+(e-t)*6*i:i<.5?e:i<2/3?t+(e-t)*(2/3-i)*6:t}var d=i(33293);
function c(t,
e){return i=>i>0?e:t}var p=i(98611);
let m=(t,
e,
i)=>{let n=t*t,
s=i*(e*e-n)+n;
return s<0?0:Math.sqrt(s)},
f=[l.u,
d.B,
h.V];
function v(t){let e=f.find(e=>e.test(t));
if((0,
s.$)(!!e,
`'${t}' is not an animatable color. Use the equivalent color code instead.`,
"color-not-animatable"),
!e)return!1;
let i=e.parse(t);
return e===h.V&&(i=function({hue:t,
saturation:e,
lightness:i,
alpha:n}){t/=360,
i/=100;
let s=0,
r=0,
a=0;
if(e/=100){let n=i<.5?i*(1+e):i+e-i*e,
o=2*i-n;
s=u(o,
n,
t+1/3),
r=u(o,
n,
t),
a=u(o,
n,
t-1/3)}else s=r=a=i;
return{red:Math.round(255*s),
green:Math.round(255*r),
blue:Math.round(255*a),
alpha:n}}(i)),
i}let g=(t,
e)=>{let i=v(t),
n=v(e);
if(!i||!n)return c(t,
e);
let s={...i};
return t=>(s.red=m(i.red,
n.red,
t),
s.green=m(i.green,
n.green,
t),
s.blue=m(i.blue,
n.blue,
t),
s.alpha=(0,
p.k)(i.alpha,
n.alpha,
t),
d.B.transform(s))},
y=new Set(["none",
"hidden"]);
function x(t,
e){return i=>(0,
p.k)(t,
e,
i)}function w(t){return"number"==typeof t?x:"string"==typeof t?(0,
r.p)(t)?c:a.y.test(t)?g:b:Array.isArray(t)?T:"object"==typeof t?a.y.test(t)?g:P:c}function T(t,
e){let i=[...t],
n=i.length,
s=t.map((t,
i)=>w(t)(t,
e[i]));
return t=>{for(let e=0;
e<n;
e++)i[e]=s[e](t);
return i}}function P(t,
e){let i={...t,...e},
n={};
for(let s in i)void 0!==t[s]&&void 0!==e[s]&&(n[s]=w(t[s])(t[s],
e[s]));
return t=>{for(let e in n)i[e]=n[e](t);
return i}}let b=(t,
e)=>{let i=o.f.createTransformer(e),
r=(0,
o.V)(t),
a=(0,
o.V)(e);
if(!(r.indexes.var.length===a.indexes.var.length&&r.indexes.color.length===a.indexes.color.length&&r.indexes.number.length>=a.indexes.number.length))return(0,
s.$)(!0,
`Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,
"complex-values-different"),
c(t,
e);
if(y.has(t)&&!a.values.length||y.has(e)&&!r.values.length)return y.has(t)?i=>i<=0?t:e:i=>i>=1?e:t;
return(0,
n.F)(T(function(t,
e){let i=[],
n={color:0,
var:0,
number:0};
for(let s=0;
s<e.values.length;
s++){let r=e.types[s],
a=t.indexes[r][n[r]],
o=t.values[a]??0;
i[s]=o,
n[r]++}return i}(r,
a),
a.values),
i)};
function S(t,
e,
i){return"number"==typeof t&&"number"==typeof e&&"number"==typeof i?(0,
p.k)(t,
e,
i):w(t)(t,
e)}},

// ==== dep module 1479 (chunk 39551-cb2a630a38d9b371.js) ====
1479:(t,
e,
i)=>{i.d(e,
{B:()=>r});
var n=i(7505),
s=i(54730);
function r({keyframes:t,
velocity:e=0,
power:i=.8,
timeConstant:r=325,
bounceDamping:a=10,
bounceStiffness:o=500,
modifyTarget:l,
min:h,
max:u,
restDelta:d=.5,
restSpeed:c}){let p,
m,
f=t[0],
v={done:!1,
value:f},
g=i*e,
y=f+g,
x=void 0===l?y:l(y);
x!==y&&(g=x-f);
let w=t=>-g*Math.exp(-t/r),
T=t=>x+w(t),
P=t=>{let e=w(t),
i=T(t);
v.done=Math.abs(e)<=d,
v.value=v.done?x:i},
b=t=>{let e;
if(e=v.value,
void 0!==h&&e<h||void 0!==u&&e>u){var i;
p=t,
m=(0,
n.o)({keyframes:[v.value,
(i=v.value,
void 0===h?u:void 0===u||Math.abs(h-i)<Math.abs(u-i)?h:u)],
velocity:(0,
s.Y)(T,
t,
v.value),
damping:a,
stiffness:o,
restDelta:d,
restSpeed:c})}};
return b(0),
{calculatedDuration:null,
next:t=>{let e=!1;
return(m||void 0!==p||(e=!0,
P(t),
b(t)),
void 0!==p&&t>=p)?m.next(t-p):(e||P(t),
v)}}}},

// ==== dep module 7505 (chunk 39551-cb2a630a38d9b371.js) ====
7505:(t,
e,
i)=>{i.d(e,
{o:()=>y});
var n=i(62369),
s=i(3264),
r=i(46140),
a=i(98083),
o=i(16745),
l=i(54730);
let h=.01,
u=2,
d=.005,
c=.5;
var p=i(62879);
function m(t,
e){return t*Math.sqrt(1-e*e)}let f=["duration",
"bounce"],
v=["stiffness",
"damping",
"mass"];
function g(t,
e){return e.some(e=>void 0!==t[e])}function y(t=.3,
e=.3){let i,
o="object"!=typeof t?{visualDuration:t,
keyframes:[0,
1],
bounce:e}:t,
{restSpeed:x,
restDelta:w}=o,
T=o.keyframes[0],
P=o.keyframes[o.keyframes.length-1],
b={done:!1,
value:T},
{stiffness:S,
damping:A,
mass:V,
duration:k,
velocity:M,
isResolvedFromDuration:E}=function(t){let e={velocity:0,
stiffness:100,
damping:10,
mass:1,
isResolvedFromDuration:!1,...t};
if(!g(t,
v)&&g(t,
f))if(t.visualDuration){let i=2*Math.PI/(1.2*t.visualDuration),
s=i*i,
r=2*(0,
n.q)(.05,
1,
1-(t.bounce||0))*Math.sqrt(s);
e={...e,
mass:1,
stiffness:s,
damping:r}}else{let i=function({duration:t=800,
bounce:e=.3,
velocity:i=0,
mass:r=1}){let a,
o;
(0,
p.$)(t<=(0,
s.f)(10),
"Spring duration must be 10 seconds or less",
"spring-duration-limit");
let l=1-e;
l=(0,
n.q)(.05,
1,
l),
t=(0,
n.q)(.01,
10,
(0,
s.X)(t)),
l<1?(a=e=>{let n=e*l,
s=n*t;
return .001-(n-i)/m(e,
l)*Math.exp(-s)},
o=e=>{let n=e*l*t,
s=Math.pow(l,
2)*Math.pow(e,
2)*t,
r=Math.exp(-n),
o=m(Math.pow(e,
2),
l);
return(n*i+i-s)*r*(-a(e)+.001>0?-1:1)/o}):(a=e=>-.001+Math.exp(-e*t)*((e-i)*t+1),
o=e=>t*t*(i-e)*Math.exp(-e*t));
let h=function(t,
e,
i){let n=i;
for(let i=1;
i<12;
i++)n-=t(n)/e(n);
return n}(a,
o,
5/t);
if(t=(0,
s.f)(t),
isNaN(h))return{stiffness:100,
damping:10,
duration:t};
{let e=Math.pow(h,
2)*r;
return{stiffness:e,
damping:2*l*Math.sqrt(r*e),
duration:t}}}(t);
(e={...e,...i,
mass:1}).isResolvedFromDuration=!0}return e}({...o,
velocity:-(0,
s.X)(o.velocity||0)}),
C=M||0,
D=A/(2*Math.sqrt(S*V)),
R=P-T,
j=(0,
s.X)(Math.sqrt(S/V)),
B=5>Math.abs(R);
if(x||(x=B?h:u),
w||(w=B?d:c),
D<1){let t=m(j,
D);
i=e=>P-Math.exp(-D*j*e)*((C+D*j*R)/t*Math.sin(t*e)+R*Math.cos(t*e))}else if(1===D)i=t=>P-Math.exp(-j*t)*(R+(C+j*R)*t);
else{let t=j*Math.sqrt(D*D-1);
i=e=>{let i=Math.exp(-D*j*e),
n=Math.min(t*e,
300);
return P-i*((C+D*j*R)*Math.sinh(n)+t*R*Math.cosh(n))/t}}let L={calculatedDuration:E&&k||null,
next:t=>{let e=i(t);
if(E)b.done=t>=k;
else{let n=0===t?C:0;
D<1&&(n=0===t?(0,
s.f)(C):(0,
l.Y)(i,
t,
e));
let r=Math.abs(P-e)<=w;
b.done=Math.abs(n)<=x&&r}return b.value=b.done?P:e,
b},
toString:()=>{let t=Math.min((0,
a.t)(L),
a.Y),
e=(0,
r.K)(e=>L.next(t*e).value,
t,
30);
return t+"ms "+e},
toTransition:()=>{}};
return L}y.applyToOptions=t=>{let e=(0,
o.X)(t,
100,
y);
return t.ease=e.ease,
t.duration=(0,
s.f)(e.duration),
t.type="keyframes",
t}},

// ==== dep module 46140 (chunk 39551-cb2a630a38d9b371.js) ====
46140:(t,
e,
i)=>{i.d(e,
{K:()=>n});
let n=(t,
e,
i=10)=>{let n="",
s=Math.max(Math.round(e/i),
2);
for(let e=0;
e<s;
e++)n+=Math.round(1e4*t(e/(s-1)))/1e4+", ";
return`linear(${n.substring(0,
n.length-2)})`}},

// ==== dep module 98083 (chunk 39551-cb2a630a38d9b371.js) ====
98083:(t,
e,
i)=>{i.d(e,
{Y:()=>n,
t:()=>s});
let n=2e4;
function s(t){let e=0,
i=t.next(e);
for(;
!i.done&&e<n;)e+=50,
i=t.next(e);
return e>=n?1/0:e}},

// ==== dep module 16745 (chunk 39551-cb2a630a38d9b371.js) ====
16745:(t,
e,
i)=>{i.d(e,
{X:()=>r});
var n=i(3264),
s=i(98083);
function r(t,
e=100,
i){let a=i({...t,
keyframes:[0,
e]}),
o=Math.min((0,
s.t)(a),
s.Y);
return{type:"keyframes",
ease:t=>a.next(o*t).value/e,
duration:(0,
n.X)(o)}}},

// ==== dep module 54730 (chunk 39551-cb2a630a38d9b371.js) ====
54730:(t,
e,
i)=>{i.d(e,
{Y:()=>s});
var n=i(53288);
function s(t,
e,
i){let s=Math.max(e-5,
0);
return(0,
n.f)(i-t(s),
e-s)}},

// ==== dep module 41073 (chunk 39551-cb2a630a38d9b371.js) ====
41073:(t,
e,
i)=>{i.d(e,
{i:()=>y});
var n=i(44428);
let s=(0,
n.A)(.42,
0,
1,
1),
r=(0,
n.A)(0,
0,.58,
1),
a=(0,
n.A)(.42,
0,.58,
1);
var o=i(44936),
l=i(62879),
h=i(46314),
u=i(93814),
d=i(11839),
c=i(40611),
p=i(73178);
let m={linear:h.l,
easeIn:s,
easeInOut:a,
easeOut:r,
circIn:c.po,
circInOut:c.tn,
circOut:c.yT,
backIn:d.dg,
backInOut:d.ZZ,
backOut:d.Sz,
anticipate:u.b},
f=t=>{if((0,
p.D)(t)){(0,
l.V)(4===t.length,
"Cubic bezier arrays must contain four numerical values.",
"cubic-bezier-length");
let[e,
i,
s,
r]=t;
return(0,
n.A)(e,
i,
s,
r)}return"string"==typeof t?((0,
l.V)(void 0!==m[t],
`Invalid easing type '${t}'`,
"invalid-easing-type"),
m[t]):t};
var v=i(83548),
g=i(75616);
function y({duration:t=300,
keyframes:e,
times:i,
ease:n="easeInOut"}){var s;
let r=(0,
o.h)(n)?n.map(f):f(n),
l={done:!1,
value:e[0]},
h=(s=i&&i.length===e.length?i:(0,
g.Z)(e),
s.map(e=>e*t)),
u=(0,
v.G)(h,
e,
{ease:Array.isArray(r)?r:e.map(()=>r||a).splice(0,
e.length-1)});
return{calculatedDuration:t,
next:e=>(l.value=u(e),
l.done=e>=t,
l)}}},

// ==== dep module 44428 (chunk 39551-cb2a630a38d9b371.js) ====
44428:(t,
e,
i)=>{i.d(e,
{A:()=>r});
var n=i(46314);
let s=(t,
e,
i)=>(((1-3*i+3*e)*t+(3*i-6*e))*t+3*e)*t;
function r(t,
e,
i,
r){return t===e&&i===r?n.l:n=>0===n||1===n?n:s(function(t,
e,
i,
n,
r){let a,
o,
l=0;
do(a=s(o=e+(i-e)/2,
n,
r)-t)>0?i=o:e=o;
while(Math.abs(a)>1e-7&&++l<12);
return o}(n,
0,
1,
t,
i),
e,
r)}},

// ==== dep module 44936 (chunk 39551-cb2a630a38d9b371.js) ====
44936:(t,
e,
i)=>{i.d(e,
{h:()=>n});
let n=t=>Array.isArray(t)&&"number"!=typeof t[0]},

// ==== dep module 93814 (chunk 39551-cb2a630a38d9b371.js) ====
93814:(t,
e,
i)=>{i.d(e,
{b:()=>s});
var n=i(11839);
let s=t=>(t*=2)<1?.5*(0,
n.dg)(t):.5*(2-Math.pow(2,
-10*(t-1)))},

// ==== dep module 11839 (chunk 39551-cb2a630a38d9b371.js) ====
11839:(t,
e,
i)=>{i.d(e,
{Sz:()=>a,
ZZ:()=>l,
dg:()=>o});
var n=i(44428),
s=i(36878),
r=i(72861);
let a=(0,
n.A)(.33,
1.53,.69,.99),
o=(0,
r.G)(a),
l=(0,
s.V)(o)},

// ==== dep module 36878 (chunk 39551-cb2a630a38d9b371.js) ====
36878:(t,
e,
i)=>{i.d(e,
{V:()=>n});
let n=t=>e=>e<=.5?t(2*e)/2:(2-t(2*(1-e)))/2},

// ==== dep module 72861 (chunk 39551-cb2a630a38d9b371.js) ====
72861:(t,
e,
i)=>{i.d(e,
{G:()=>n});
let n=t=>e=>1-t(1-e)},

// ==== dep module 40611 (chunk 39551-cb2a630a38d9b371.js) ====
40611:(t,
e,
i)=>{i.d(e,
{po:()=>r,
tn:()=>o,
yT:()=>a});
var n=i(36878),
s=i(72861);
let r=t=>1-Math.sin(Math.acos(t)),
a=(0,
s.G)(r),
o=(0,
n.V)(r)},

// ==== dep module 73178 (chunk 39551-cb2a630a38d9b371.js) ====
73178:(t,
e,
i)=>{i.d(e,
{D:()=>n});
let n=t=>Array.isArray(t)&&"number"==typeof t[0]},

// ==== dep module 83548 (chunk 39551-cb2a630a38d9b371.js) ====
83548:(t,
e,
i)=>{i.d(e,
{G:()=>u});
var n=i(47952),
s=i(46314),
r=i(22506),
a=i(62879),
o=i(59667),
l=i(62369),
h=i(93858);
function u(t,
e,
{clamp:i=!0,
ease:d,
mixer:c}={}){let p=t.length;
if((0,
a.V)(p===e.length,
"Both input and output ranges must be the same length",
"range-length"),
1===p)return()=>e[0];
if(2===p&&e[0]===e[1])return()=>e[1];
let m=t[0]===t[1];
t[0]>t[p-1]&&(t=[...t].reverse(),
e=[...e].reverse());
let f=function(t,
e,
i){let a=[],
o=i||n.W.mix||h.j,
l=t.length-1;
for(let i=0;
i<l;
i++){let n=o(t[i],
t[i+1]);
if(e){let t=Array.isArray(e)?e[i]||s.l:e;
n=(0,
r.F)(t,
n)}a.push(n)}return a}(e,
d,
c),
v=f.length,
g=i=>{if(m&&i<t[0])return e[0];
let n=0;
if(v>1)for(;
n<t.length-2&&!(i<t[n+1]);
n++);
let s=(0,
o.q)(t[n],
t[n+1],
i);
return f[n](s)};
return i?e=>g((0,
l.q)(t[0],
t[p-1],
e)):g}},

// ==== dep module 59667 (chunk 39551-cb2a630a38d9b371.js) ====
59667:(t,
e,
i)=>{i.d(e,
{q:()=>n});
let n=(t,
e,
i)=>{let n=e-t;
return 0===n?1:(i-t)/n}},

// ==== dep module 75616 (chunk 39551-cb2a630a38d9b371.js) ====
75616:(t,
e,
i)=>{i.d(e,
{Z:()=>s});
var n=i(42860);
function s(t){let e=[0];
return(0,
n.f)(e,
t.length-1),
e}},

// ==== dep module 42860 (chunk 39551-cb2a630a38d9b371.js) ====
42860:(t,
e,
i)=>{i.d(e,
{f:()=>r});
var n=i(59667),
s=i(98611);
function r(t,
e){let i=t[t.length-1];
for(let r=1;
r<=e;
r++){let a=(0,
n.q)(0,
e,
r);
t.push((0,
s.k)(i,
1,
a))}}},

// ==== dep module 88965 (chunk 39551-cb2a630a38d9b371.js) ====
88965:(t,
e,
i)=>{i.d(e,
{X:()=>s});
let n=t=>null!==t;
function s(t,
{repeat:e,
repeatType:i="loop"},
r,
a=1){let o=t.filter(n),
l=a<0||e&&"loop"!==i&&e%2==1?0:o.length-1;
return l&&void 0!==r?r:o[l]}},

// ==== dep module 67723 (chunk 39551-cb2a630a38d9b371.js) ====
67723:(t,
e,
i)=>{i.d(e,
{E:()=>o});
var n=i(1479),
s=i(41073),
r=i(7505);
let a={decay:n.B,
inertia:n.B,
tween:s.i,
keyframes:s.i,
spring:r.o};
function o(t){"string"==typeof t.type&&(t.type=a[t.type])}},

// ==== dep module 85365 (chunk 39551-cb2a630a38d9b371.js) ====
85365:(t,
e,
i)=>{i.d(e,
{q:()=>n});
class n{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(t=>{this.resolve=t})}notifyFinished(){this.resolve()}then(t,
e){return this.finished.then(t,
e)}}},

// ==== dep module 97821 (chunk 39551-cb2a630a38d9b371.js) ====
97821:(t,
e,
i)=>{i.d(e,
{J:()=>n});
let n=(0,
i(79120).p)(()=>void 0!==window.ScrollTimeline)},

// ==== dep module 79120 (chunk 39551-cb2a630a38d9b371.js) ====
79120:(t,
e,
i)=>{i.d(e,
{p:()=>n});
function n(t){let e;
return()=>(void 0===e&&(e=t()),
e)}},

// ==== dep module 61335 (chunk 39551-cb2a630a38d9b371.js) ====
61335:(t,
e,
i)=>{i.d(e,
{W:()=>n});
function n(t){return"function"==typeof t&&"applyToOptions"in t}},

// ==== dep module 39003 (chunk 39551-cb2a630a38d9b371.js) ====
39003:(t,
e,
i)=>{i.d(e,
{xQ:()=>r});
var n=i(12115),
s=i(70044);
function r(t=!0){let e=(0,
n.useContext)(s.t);
if(null===e)return[!0,
null];
let{isPresent:i,
onExitComplete:a,
register:o}=e,
l=(0,
n.useId)();
(0,
n.useEffect)(()=>{if(t)return o(l)},
[t]);
let h=(0,
n.useCallback)(()=>t&&a&&a(l),
[l,
a,
t]);
return!i&&a?[!1,
h]:[!0]}},

// ==== dep module 76399 (chunk 39551-cb2a630a38d9b371.js) ====
76399:(t,
e,
i)=>{i.d(e,
{x:()=>s});
var n=i(2200);
function s(t){return(0,
n.G)(t)&&"ownerSVGElement"in t}},

// ==== dep module 2200 (chunk 39551-cb2a630a38d9b371.js) ====
2200:(t,
e,
i)=>{i.d(e,
{G:()=>n});
function n(t){return"object"==typeof t&&null!==t}},

// ==== dep module 4270 (chunk 39551-cb2a630a38d9b371.js) ====
4270:(t,
e,
i)=>{i.d(e,
{h:()=>s});
var n=i(76399);
function s(t){return(0,
n.x)(t)&&"svg"===t.tagName}},

// ==== dep module 73915 (chunk 39551-cb2a630a38d9b371.js) ====
73915:(t,
e,
i)=>{i.d(e,
{z:()=>a});
var n=i(74288),
s=i(37377),
r=i(78086);
function a(t,
e,
i){let a=(0,
n.S)(t)?t:(0,
s.OQ)(t);
return a.start((0,
r.f)("",
a,
e,
i)),
a.animation}},

// ==== dep module 57147 (chunk 39551-cb2a630a38d9b371.js) ====
57147:(t,
e,
i)=>{i.d(e,
{K:()=>n});
function n(t,
e,
i){if(t instanceof EventTarget)return[t];
if("string"==typeof t){let n=document;
e&&(n=e.current);
let s=i?.[t]??n.querySelectorAll(t);
return s?Array.from(s):[]}return Array.from(t)}},

// ==== dep module 62616 (chunk 39551-cb2a630a38d9b371.js) ====
62616:(t,
e,
i)=>{i.d(e,
{s:()=>s});
var n=i(2200);
function s(t){return(0,
n.G)(t)&&"offsetHeight"in t}},

// ==== dep module 19370 (chunk 17148-d0d9a68470bc904d.js) ====
19370:(e,
t,
a)=>{"use strict";
a.d(t,
{EJ:()=>d});
var r=a(12115),
i=a(24030),
s=a(17476),
o=a(31614),
c=a(17119),
l=a(60297);
let n=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorHighlight;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_size;
uniform float u_highlights;
uniform float u_layering;
uniform float u_edges;
uniform float u_caustic;
uniform float u_waves;

in vec2 v_imageUV;

out vec4 fragColor;

${l.ES}
${l.ZB}
${l.V2}

float getUvFrame(vec2 uv) {
  float aax = 2. * fwidth(uv.x);
  float aay = 2. * fwidth(uv.y);

  float left   = smoothstep(0., aax, uv.x);
  float right = 1.0 - smoothstep(1. - aax, 1., uv.x);
  float bottom = smoothstep(0., aay, uv.y);
  float top = 1.0 - smoothstep(1. - aay, 1., uv.y);

  return left * right * bottom * top;
}

mat2 rotate2D(float r) {
  return mat2(cos(r), sin(r), -sin(r), cos(r));
}

float getCausticNoise(vec2 uv, float t, float scale) {
  vec2 n = vec2(.1);
  vec2 N = vec2(.1);
  mat2 m = rotate2D(.5);
  for (int j = 0; j < 6; j++) {
    uv *= m;
    n *= m;
    vec2 q = uv * scale + float(j) + n + (.5 + .5 * float(j)) * (mod(float(j), 2.) - 1.) * t;
    n += sin(q);
    N += cos(q) / scale;
    scale *= 1.1;
  }
  return (N.x + N.y + 1.);
}

void main() {
  vec2 imageUV = v_imageUV;
  vec2 patternUV = v_imageUV - .5;
  patternUV = (patternUV * vec2(u_imageAspectRatio, 1.));
  patternUV /= (.01 + .09 * u_size);

  float t = u_time;

  float wavesNoise = snoise((.3 + .1 * sin(t)) * .1 * patternUV + vec2(0., .4 * t));

  float causticNoise = getCausticNoise(patternUV + u_waves * vec2(1., -1.) * wavesNoise, 2. * t, 1.5);

  causticNoise += u_layering * getCausticNoise(patternUV + 2. * u_waves * vec2(1., -1.) * wavesNoise, 1.5 * t, 2.);
  causticNoise = causticNoise * causticNoise;

  float edgesDistortion = smoothstep(0., .1, imageUV.x);
  edgesDistortion *= smoothstep(0., .1, imageUV.y);
  edgesDistortion *= (smoothstep(1., 1.1, imageUV.x) + (1.0 - smoothstep(.8, .95, imageUV.x)));
  edgesDistortion *= (1.0 - smoothstep(.9, 1., imageUV.y));
  edgesDistortion = mix(edgesDistortion, 1., u_edges);

  float causticNoiseDistortion = .02 * causticNoise * edgesDistortion;

  float wavesDistortion = .1 * u_waves * wavesNoise;

  imageUV += vec2(wavesDistortion, -wavesDistortion);
  imageUV += (u_caustic * causticNoiseDistortion);

  float frame = getUvFrame(imageUV);

  vec4 image = texture(u_image, imageUV);
  vec4 backColor = u_colorBack;
  backColor.rgb *= backColor.a;

  vec3 color = mix(backColor.rgb, image.rgb, image.a * frame);
  float opacity = backColor.a + image.a * frame;

  causticNoise = max(-.2, causticNoise);

  float hightlight = .025 * u_highlights * causticNoise;
  hightlight *= u_colorHighlight.a;
  color = mix(color, u_colorHighlight.rgb, .05 * u_highlights * causticNoise);
  opacity += hightlight;

  color += hightlight * (.5 + .5 * wavesNoise);
  opacity += hightlight * (.5 + .5 * wavesNoise);

  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`;
var h=a(95155);
let u={name:"Default",
params:{...o.J7,
scale:.8,
speed:1,
frame:0,
colorBack:"#909090",
colorHighlight:"#ffffff",
highlights:.07,
layering:.5,
edges:.8,
waves:.3,
caustic:.1,
size:1}};
o.J7,
o.J7,
o.J7;
let d=(0,
r.memo)(function({speed:e=u.params.speed,
frame:t=u.params.frame,
colorBack:a=u.params.colorBack,
colorHighlight:r=u.params.colorHighlight,
image:s="",
highlights:l=u.params.highlights,
layering:d=u.params.layering,
waves:y=u.params.waves,
edges:p=u.params.edges,
caustic:f=u.params.caustic,
effectScale:m,
size:v=void 0===m?u.params.size:10/9/m-1/9,
fit:k=u.params.fit,
scale:g=u.params.scale,
rotation:A=u.params.rotation,
originX:_=u.params.originX,
originY:x=u.params.originY,
offsetX:M=u.params.offsetX,
offsetY:w=u.params.offsetY,
worldWidth:b=u.params.worldWidth,
worldHeight:S=u.params.worldHeight,...z}){let j={u_image:s,
u_colorBack:(0,
c.G)(a),
u_colorHighlight:(0,
c.G)(r),
u_highlights:l,
u_layering:d,
u_waves:y,
u_edges:p,
u_caustic:f,
u_size:v,
u_fit:o.Tk[k],
u_rotation:A,
u_scale:g,
u_offsetX:M,
u_offsetY:w,
u_originX:_,
u_originY:x,
u_worldWidth:b,
u_worldHeight:S};
return(0,
h.jsx)(i.f,
{...z,
speed:e,
frame:t,
fragmentShader:n,
mipmaps:["u_image"],
uniforms:j})},
s.q)},

// ==== dep module 24030 (chunk 23024-08596595e86f54be.js) ====
24030:(e,
t,
i)=>{i.d(t,
{f:()=>g});
var r=i(12115);
let o=`#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);

  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  #ifdef ADD_HELPERS
  v_responsiveHelperBox = uv;
  v_responsiveHelperBox *= responsiveBoxScale;
  v_responsiveHelperBox += boxOrigin * (responsiveBoxScale - 1.);
  #endif

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`,
n=8294400;
class s{parentElement;
canvasElement;
gl;
program=null;
uniformLocations={};
fragmentShader;
rafId=null;
lastRenderTime=0;
currentFrame=0;
speed=0;
currentSpeed=0;
providedUniforms;
mipmaps=[];
hasBeenDisposed=!1;
resolutionChanged=!0;
textures=new Map;
minPixelRatio;
maxPixelCount;
isSafari=(function(){let e=navigator.userAgent.toLowerCase();
return e.includes("safari")&&!e.includes("chrome")&&!e.includes("android")})();
uniformCache={};
textureUnitMap=new Map;
ownerDocument;
constructor(e,
t,
i,
r,
o=0,
s=0,
a=2,
h=n,
u=[]){if(e?.nodeType===1)this.parentElement=e;
else throw Error("Paper Shaders: parent element must be an HTMLElement");
if(this.ownerDocument=e.ownerDocument,
!this.ownerDocument.querySelector("style[data-paper-shader]")){const e=this.ownerDocument.createElement("style");
e.innerHTML=l,
e.setAttribute("data-paper-shader",
""),
this.ownerDocument.head.prepend(e)}const c=this.ownerDocument.createElement("canvas");
this.canvasElement=c,
this.parentElement.prepend(c),
this.fragmentShader=t,
this.providedUniforms=i,
this.mipmaps=u,
this.currentFrame=s,
this.minPixelRatio=a,
this.maxPixelCount=h;
const g=c.getContext("webgl2",
r);
if(!g)throw Error("Paper Shaders: WebGL is not supported in this browser");
this.gl=g,
this.initProgram(),
this.setupPositionAttribute(),
this.setupUniforms(),
this.setUniformValues(this.providedUniforms),
this.setupResizeObserver(),
visualViewport?.addEventListener("resize",
this.handleVisualViewportChange),
this.setSpeed(o),
this.parentElement.setAttribute("data-paper-shader",
""),
this.parentElement.paperShaderMount=this,
this.ownerDocument.addEventListener("visibilitychange",
this.handleDocumentVisibilityChange)}initProgram=()=>{let e=function(e,
t,
i){let r=e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,
e.MEDIUM_FLOAT),
o=r?r.precision:null;
o&&o<23&&(t=t.replace(/precision\s+(lowp|mediump)\s+float;/g,
"precision highp float;
"),
i=i.replace(/precision\s+(lowp|mediump)\s+float/g,
"precision highp float").replace(/\b(uniform|varying|attribute)\s+(lowp|mediump)\s+(\w+)/g,
"$1 highp $3"));
let n=a(e,
e.VERTEX_SHADER,
t),
s=a(e,
e.FRAGMENT_SHADER,
i);
if(!n||!s)return null;
let l=e.createProgram();
return l?(e.attachShader(l,
n),
e.attachShader(l,
s),
e.linkProgram(l),
e.getProgramParameter(l,
e.LINK_STATUS))?(e.detachShader(l,
n),
e.detachShader(l,
s),
e.deleteShader(n),
e.deleteShader(s),
l):(console.error("Unable to initialize the shader program: "+e.getProgramInfoLog(l)),
e.deleteProgram(l),
e.deleteShader(n),
e.deleteShader(s),
null):null}(this.gl,
o,
this.fragmentShader);
e&&(this.program=e)};
setupPositionAttribute=()=>{let e=this.gl.getAttribLocation(this.program,
"a_position"),
t=this.gl.createBuffer();
this.gl.bindBuffer(this.gl.ARRAY_BUFFER,
t),
this.gl.bufferData(this.gl.ARRAY_BUFFER,
new Float32Array([-1,
-1,
1,
-1,
-1,
1,
-1,
1,
1,
-1,
1,
1]),
this.gl.STATIC_DRAW),
this.gl.enableVertexAttribArray(e),
this.gl.vertexAttribPointer(e,
2,
this.gl.FLOAT,
!1,
0,
0)};
setupUniforms=()=>{let e={u_time:this.gl.getUniformLocation(this.program,
"u_time"),
u_pixelRatio:this.gl.getUniformLocation(this.program,
"u_pixelRatio"),
u_resolution:this.gl.getUniformLocation(this.program,
"u_resolution")};
Object.entries(this.providedUniforms).forEach(([t,
i])=>{if(e[t]=this.gl.getUniformLocation(this.program,
t),
i instanceof HTMLImageElement){let i=`${t}AspectRatio`;
e[i]=this.gl.getUniformLocation(this.program,
i)}}),
this.uniformLocations=e};
renderScale=1;
parentWidth=0;
parentHeight=0;
parentDevicePixelWidth=0;
parentDevicePixelHeight=0;
devicePixelsSupported=!1;
resizeObserver=null;
setupResizeObserver=()=>{this.resizeObserver=new ResizeObserver(([e])=>{if(e?.borderBoxSize[0]){let t=e.devicePixelContentBoxSize?.[0];
void 0!==t&&(this.devicePixelsSupported=!0,
this.parentDevicePixelWidth=t.inlineSize,
this.parentDevicePixelHeight=t.blockSize),
this.parentWidth=e.borderBoxSize[0].inlineSize,
this.parentHeight=e.borderBoxSize[0].blockSize}this.handleResize()}),
this.resizeObserver.observe(this.parentElement)};
handleVisualViewportChange=()=>{this.resizeObserver?.disconnect(),
this.setupResizeObserver()};
handleResize=()=>{let e=0,
t=0,
i=Math.max(1,
window.devicePixelRatio),
r=visualViewport?.scale??1;
if(this.devicePixelsSupported){let o=Math.max(1,
this.minPixelRatio/i);
e=this.parentDevicePixelWidth*o*r,
t=this.parentDevicePixelHeight*o*r}else{var o;
let n,
s,
a=Math.max(i,
this.minPixelRatio)*r;
this.isSafari&&(a*=Math.max(1,
(o=this.ownerDocument,
(s=Math.round(100*(n=outerWidth/((visualViewport?.scale??1)*(visualViewport?.width??window.innerWidth)+(window.innerWidth-o.documentElement.clientWidth)))))%5==0?s/100:33===s?1/3:67===s?2/3:133===s?4/3:n))),
e=Math.round(this.parentWidth)*a,
t=Math.round(this.parentHeight)*a}let n=Math.min(1,
Math.sqrt(this.maxPixelCount)/Math.sqrt(e*t)),
s=Math.round(e*n),
a=Math.round(t*n),
l=s/Math.round(this.parentWidth);
(this.canvasElement.width!==s||this.canvasElement.height!==a||this.renderScale!==l)&&(this.renderScale=l,
this.canvasElement.width=s,
this.canvasElement.height=a,
this.resolutionChanged=!0,
this.gl.viewport(0,
0,
this.gl.canvas.width,
this.gl.canvas.height),
this.render(performance.now()))};
render=e=>{if(this.hasBeenDisposed)return;
if(null===this.program)return void console.warn("Tried to render before program or gl was initialized");
let t=e-this.lastRenderTime;
this.lastRenderTime=e,
0!==this.currentSpeed&&(this.currentFrame+=t*this.currentSpeed),
this.gl.clear(this.gl.COLOR_BUFFER_BIT),
this.gl.useProgram(this.program),
this.gl.uniform1f(this.uniformLocations.u_time,.001*this.currentFrame),
this.resolutionChanged&&(this.gl.uniform2f(this.uniformLocations.u_resolution,
this.gl.canvas.width,
this.gl.canvas.height),
this.gl.uniform1f(this.uniformLocations.u_pixelRatio,
this.renderScale),
this.resolutionChanged=!1),
this.gl.drawArrays(this.gl.TRIANGLES,
0,
6),
0!==this.currentSpeed?this.requestRender():this.rafId=null};
requestRender=()=>{null!==this.rafId&&cancelAnimationFrame(this.rafId),
this.rafId=requestAnimationFrame(this.render)};
setTextureUniform=(e,
t)=>{if(!t.complete||0===t.naturalWidth)throw Error(`Paper Shaders: image for uniform ${e} must be fully loaded`);
let i=this.textures.get(e);
i&&this.gl.deleteTexture(i),
this.textureUnitMap.has(e)||this.textureUnitMap.set(e,
this.textureUnitMap.size);
let r=this.textureUnitMap.get(e);
this.gl.activeTexture(this.gl.TEXTURE0+r);
let o=this.gl.createTexture();
this.gl.bindTexture(this.gl.TEXTURE_2D,
o),
this.gl.texParameteri(this.gl.TEXTURE_2D,
this.gl.TEXTURE_WRAP_S,
this.gl.CLAMP_TO_EDGE),
this.gl.texParameteri(this.gl.TEXTURE_2D,
this.gl.TEXTURE_WRAP_T,
this.gl.CLAMP_TO_EDGE),
this.gl.texParameteri(this.gl.TEXTURE_2D,
this.gl.TEXTURE_MIN_FILTER,
this.gl.LINEAR),
this.gl.texParameteri(this.gl.TEXTURE_2D,
this.gl.TEXTURE_MAG_FILTER,
this.gl.LINEAR),
this.gl.texImage2D(this.gl.TEXTURE_2D,
0,
this.gl.RGBA,
this.gl.RGBA,
this.gl.UNSIGNED_BYTE,
t),
this.mipmaps.includes(e)&&(this.gl.generateMipmap(this.gl.TEXTURE_2D),
this.gl.texParameteri(this.gl.TEXTURE_2D,
this.gl.TEXTURE_MIN_FILTER,
this.gl.LINEAR_MIPMAP_LINEAR));
let n=this.gl.getError();
if(n!==this.gl.NO_ERROR||null===o)return void console.error("Paper Shaders: WebGL error when uploading texture:",
n);
this.textures.set(e,
o);
let s=this.uniformLocations[e];
if(s){this.gl.uniform1i(s,
r);
let i=`${e}AspectRatio`,
o=this.uniformLocations[i];
if(o){let e=t.naturalWidth/t.naturalHeight;
this.gl.uniform1f(o,
e)}}};
areUniformValuesEqual=(e,
t)=>e===t||!!(Array.isArray(e)&&Array.isArray(t))&&e.length===t.length&&e.every((e,
i)=>this.areUniformValuesEqual(e,
t[i]));
setUniformValues=e=>{this.gl.useProgram(this.program),
Object.entries(e).forEach(([e,
t])=>{let i=t;
if(t instanceof HTMLImageElement&&(i=`${t.src.slice(0,
200)}|${t.naturalWidth}x${t.naturalHeight}`),
this.areUniformValuesEqual(this.uniformCache[e],
i))return;
this.uniformCache[e]=i;
let r=this.uniformLocations[e];
if(!r)return void console.warn(`Uniform location for ${e} not found`);
if(t instanceof HTMLImageElement)this.setTextureUniform(e,
t);
else if(Array.isArray(t)){let i=null,
o=null;
if(void 0!==t[0]&&Array.isArray(t[0])){let r=t[0].length;
if(!t.every(e=>e.length===r))return void console.warn(`All child arrays must be the same length for ${e}`);
i=t.flat(),
o=r}else o=(i=t).length;
switch(o){case 2:this.gl.uniform2fv(r,
i);
break;
case 3:this.gl.uniform3fv(r,
i);
break;
case 4:this.gl.uniform4fv(r,
i);
break;
case 9:this.gl.uniformMatrix3fv(r,
!1,
i);
break;
case 16:this.gl.uniformMatrix4fv(r,
!1,
i);
break;
default:console.warn(`Unsupported uniform array length: ${o}`)}}else"number"==typeof t?this.gl.uniform1f(r,
t):"boolean"==typeof t?this.gl.uniform1i(r,
+!!t):console.warn(`Unsupported uniform type for ${e}: ${typeof t}`)})};
getCurrentFrame=()=>this.currentFrame;
setFrame=e=>{this.currentFrame=e,
this.lastRenderTime=performance.now(),
this.render(performance.now())};
setSpeed=(e=1)=>{this.speed=e,
this.setCurrentSpeed(this.ownerDocument.hidden?0:e)};
setCurrentSpeed=e=>{this.currentSpeed=e,
null===this.rafId&&0!==e&&(this.lastRenderTime=performance.now(),
this.rafId=requestAnimationFrame(this.render)),
null!==this.rafId&&0===e&&(cancelAnimationFrame(this.rafId),
this.rafId=null)};
setMaxPixelCount=(e=n)=>{this.maxPixelCount=e,
this.handleResize()};
setMinPixelRatio=(e=2)=>{this.minPixelRatio=e,
this.handleResize()};
setUniforms=e=>{this.setUniformValues(e),
this.providedUniforms={...this.providedUniforms,...e},
this.render(performance.now())};
handleDocumentVisibilityChange=()=>{this.setCurrentSpeed(this.ownerDocument.hidden?0:this.speed)};
dispose=()=>{this.hasBeenDisposed=!0,
null!==this.rafId&&(cancelAnimationFrame(this.rafId),
this.rafId=null),
this.gl&&this.program&&(this.textures.forEach(e=>{this.gl.deleteTexture(e)}),
this.textures.clear(),
this.gl.deleteProgram(this.program),
this.program=null,
this.gl.bindBuffer(this.gl.ARRAY_BUFFER,
null),
this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,
null),
this.gl.bindRenderbuffer(this.gl.RENDERBUFFER,
null),
this.gl.bindFramebuffer(this.gl.FRAMEBUFFER,
null),
this.gl.getError()),
this.resizeObserver&&(this.resizeObserver.disconnect(),
this.resizeObserver=null),
visualViewport?.removeEventListener("resize",
this.handleVisualViewportChange),
this.ownerDocument.removeEventListener("visibilitychange",
this.handleDocumentVisibilityChange),
this.uniformLocations={},
this.canvasElement.remove(),
delete this.parentElement.paperShaderMount}}function a(e,
t,
i){let r=e.createShader(t);
return r?(e.shaderSource(r,
i),
e.compileShader(r),
e.getShaderParameter(r,
e.COMPILE_STATUS))?r:(console.error("An error occurred compiling the shaders: "+e.getShaderInfoLog(r)),
e.deleteShader(r),
null):null}let l=`@layer paper-shaders {
  :where([data-paper-shader]) {
    isolation: isolate;
    position: relative;

    & canvas {
      contain: strict;
      display: block;
      position: absolute;
      inset: 0;
      z-index: -1;
      width: 100%;
      height: 100%;
      border-radius: inherit;
      corner-shape: inherit;
    }
  }
}`;
function h(e){if(e.naturalWidth<1024&&e.naturalHeight<1024){if(e.naturalWidth<1||e.naturalHeight<1)return;
let t=e.naturalWidth/e.naturalHeight;
e.width=Math.round(t>1?1024*t:1024),
e.height=Math.round(t>1?1024:1024/t)}}var u=i(95155);
async function c(e){let t={},
i=[];
return Object.entries(e).forEach(([e,
r])=>{if("string"==typeof r){let o=r||"data:image/gif;
base64,
R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
if(!(e=>{try{if(e.startsWith("/"))return!0;
return new URL(e),
!0}catch{return!1}})(o))return void console.warn(`Uniform "${e}" has invalid URL "${o}". Skipping image loading.`);
let n=new Promise((i,
r)=>{let n=new Image;
(e=>{try{if(e.startsWith("/"))return!1;
return new URL(e,
window.location.origin).origin!==window.location.origin}catch{return!1}})(o)&&(n.crossOrigin="anonymous"),
n.onload=()=>{h(n),
t[e]=n,
i()},
n.onerror=()=>{console.error(`Could not set uniforms. Failed to load image at ${o}`),
r()},
n.src=o});
i.push(n)}else r instanceof HTMLImageElement&&h(r),
t[e]=r}),
await Promise.all(i),
t}let g=(0,
r.forwardRef)(function({fragmentShader:e,
uniforms:t,
webGlContextAttributes:i,
speed:o=0,
frame:n=0,
width:a,
height:l,
minPixelRatio:h,
maxPixelCount:g,
mipmaps:d,
style:f,...p},
m){var v;
let x,
_,
[S,
R]=(0,
r.useState)(!1),
E=(0,
r.useRef)(null),
b=(0,
r.useRef)(null),
U=(0,
r.useRef)(i);
(0,
r.useEffect)(()=>((async()=>{let i=await c(t);
E.current&&!b.current&&(b.current=new s(E.current,
e,
i,
U.current,
o,
n,
h,
g,
d),
R(!0))})(),
()=>{b.current?.dispose(),
b.current=null}),
[e]),
(0,
r.useEffect)(()=>{let e=!1;
return(async()=>{let i=await c(t);
e||b.current?.setUniforms(i)})(),
()=>{e=!0}},
[t,
S]),
(0,
r.useEffect)(()=>{b.current?.setSpeed(o)},
[o,
S]),
(0,
r.useEffect)(()=>{b.current?.setMaxPixelCount(g)},
[g,
S]),
(0,
r.useEffect)(()=>{b.current?.setMinPixelRatio(h)},
[h,
S]),
(0,
r.useEffect)(()=>{b.current?.setFrame(n)},
[n,
S]);
let w=(v=[E,
m],
x=r.useRef(void 0),
_=r.useCallback(e=>{let t=v.map(t=>{if(null!=t){if("function"==typeof t){let i=t(e);
return"function"==typeof i?i:()=>{t(null)}}return t.current=e,
()=>{t.current=null}}});
return()=>{t.forEach(e=>e?.())}},
v),
r.useMemo(()=>v.every(e=>null==e)?null:e=>{x.current&&(x.current(),
x.current=void 0),
null!=e&&(x.current=_(e))},
v));
return(0,
u.jsx)("div",
{ref:w,
style:void 0!==a||void 0!==l?{width:"string"==typeof a&&!1===isNaN(+a)?+a:a,
height:"string"==typeof l&&!1===isNaN(+l)?+l:l,...f}:f,...p})});
g.displayName="ShaderMount"},

// ==== dep module 17476 (chunk 23024-08596595e86f54be.js) ====
17476:(e,
t,
i)=>{i.d(t,
{q:()=>r});
function r(e,
t){for(let i in e){if("colors"===i){let i=Array.isArray(e.colors),
r=Array.isArray(t.colors);
if(!i||!r){if(!1===Object.is(e.colors,
t.colors))return!1;
continue}if(e.colors?.length!==t.colors?.length||!e.colors?.every((e,
i)=>e===t.colors?.[i]))return!1;
continue}if(!1===Object.is(e[i],
t[i]))return!1}return!0}},

// ==== dep module 31614 (chunk 23024-08596595e86f54be.js) ====
31614:(e,
t,
i)=>{i.d(t,
{J7:()=>r,
OZ:()=>o,
Tk:()=>n});
let r={fit:"contain",
scale:1,
rotation:0,
offsetX:0,
offsetY:0,
originX:.5,
originY:.5,
worldWidth:0,
worldHeight:0},
o={fit:"none",
scale:1,
rotation:0,
offsetX:0,
offsetY:0,
originX:.5,
originY:.5,
worldWidth:0,
worldHeight:0},
n={none:0,
contain:1,
cover:2}},

// ==== dep module 17119 (chunk 23024-08596595e86f54be.js) ====
{17119:(e,
t,
i)=>{function r(e){if(Array.isArray(e))return 4===e.length?e:3===e.length?[...e,
1]:n;
if("string"!=typeof e)return n;
let t,
i,
r,
s=1;
if(e.startsWith("#")){var a;
[t,
i,
r,
s]=(3===(a=(a=e).replace(/^#/,
"")).length&&(a=a.split("").map(e=>e+e).join("")),
6===a.length&&(a+="ff"),
[parseInt(a.slice(0,
2),
16)/255,
parseInt(a.slice(2,
4),
16)/255,
parseInt(a.slice(4,
6),
16)/255,
parseInt(a.slice(6,
8),
16)/255])}else if(e.startsWith("rgb")){let o;
[t,
i,
r,
s]=(o=e.match(/^rgba?\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([0-9.]+))?\s*\)$/i))?[parseInt(o[1]??"0")/255,
parseInt(o[2]??"0")/255,
parseInt(o[3]??"0")/255,
void 0===o[4]?1:parseFloat(o[4])]:[0,
0,
0,
1]}else{let o;
if(!e.startsWith("hsl"))return console.error("Unsupported color format",
e),
n;
[t,
i,
r,
s]=function(e){let t,
i,
r,
[o,
n,
s,
a]=e,
l=o/360,
h=n/100,
u=s/100;
if(0===n)t=i=r=u;
else{let e=(e,
t,
i)=>(i<0&&(i+=1),
i>1&&(i-=1),
i<1/6)?e+(t-e)*6*i:i<.5?t:i<2/3?e+(t-e)*(2/3-i)*6:e,
o=u<.5?u*(1+h):u+h-u*h,
n=2*u-o;
t=e(n,
o,
l+1/3),
i=e(n,
o,
l),
r=e(n,
o,
l-1/3)}return[t,
i,
r,
a]}((o=e.match(/^hsla?\s*\(\s*(\d+)\s*,\s*(\d+)%\s*,\s*(\d+)%\s*(?:,\s*([0-9.]+))?\s*\)$/i))?[parseInt(o[1]??"0"),
parseInt(o[2]??"0"),
parseInt(o[3]??"0"),
void 0===o[4]?1:parseFloat(o[4])]:[0,
0,
0,
1])}return[o(t,
0,
1),
o(i,
0,
1),
o(r,
0,
1),
o(s,
0,
1)]}i.d(t,
{G:()=>r});
let o=(e,
t,
i)=>Math.min(Math.max(e,
t),
i),
n=[0,
0,
0,
1]},

// ==== dep module 60297 (chunk 23024-08596595e86f54be.js) ====
60297:(e,
t,
i)=>{i.d(t,
{ES:()=>r,
Km:()=>s,
V2:()=>a,
ZB:()=>o,
tZ:()=>n});
let r=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,
o=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,
n=`
  float hash21(vec2 p) {
    p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }
`,
s=`
  color += 1. / 256. * (fract(sin(dot(.014 * gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453123) - .5);
`,
a=`
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`}}]);