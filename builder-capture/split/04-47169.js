47169:(e,t,n)=>{"use strict";
n.d(t,{BuilderShell:()=>tr});
var r=n(95155),a=n(12115),s=n(31573),l=n(84689),i=n(21016),o=n(25468),c=n(55003),d=n(26981),u=n(26534),x=n(86087),m=n(77493),p=n(61509),h=n(6270),g=n(90650),b=n(51114),f=n(10413),v=n(56973);
function y(e){return JSON.stringify({name:e.meta.name,sections:e.sections})}function j(e){return{...e,meta:{...e.meta,updatedAt:new Date().toISOString()}}}function N(e,t){return{...e,composition:j(t),past:[...e.past,e.composition].slice(-100),future:[],pendingTextEditKey:null}}function k(e,t,n){return{...e,sections:e.sections.map(e=>e.instanceId===t?n(e):e)}}function w(e,t){switch(t.type){case"ADD_SECTION":{let n=(0,f.WI)(t.slug),r=[...e.composition.sections],a=t.index??r.length;
return r.splice(Math.max(0,Math.min(a,r.length)),0,n),{...N(e,{...e.composition,sections:r}),selectedInstanceId:n.instanceId}}case"ADD_BENTO_SECTION":{let n=(0,f.SN)((0,v.CN)(t.layout)),r=[...e.composition.sections],a=t.index??r.length;
return r.splice(Math.max(0,Math.min(a,r.length)),0,n),{...N(e,{...e.composition,sections:r}),selectedInstanceId:n.instanceId}}case"SET_BENTO_LAYOUT":{let n=(0,v.CN)(t.layout),r=k(e.composition,t.instanceId,e=>e.bento?{...e,bento:n}:e);
if(r===e.composition)return e;
return N(e,r)}case"REMOVE_SECTION":{let n=e.composition.sections.filter(e=>e.instanceId!==t.instanceId);
if(n.length===e.composition.sections.length)return e;
return{...N(e,{...e.composition,sections:n}),selectedInstanceId:e.selectedInstanceId===t.instanceId?null:e.selectedInstanceId}}case"DUPLICATE_SECTION":{let n=e.composition.sections.findIndex(e=>e.instanceId===t.instanceId);
if(-1===n)return e;
let r=e.composition.sections[n],a={...(0,f.WI)(r.slug),overrides:r.overrides.map(e=>({...e})),...r.bento?{bento:{...r.bento,placements:r.bento.placements.map(e=>({...e}))}}:{}},
s=[...e.composition.sections];
return s.splice(n+1,0,a),{...N(e,{...e.composition,sections:s}),selectedInstanceId:a.instanceId}}case"MOVE_SECTION":{let{from:n,to:r}=t,a=[...e.composition.sections];
if(n<0||n>=a.length||r<0||r>=a.length||n===r)return e;
let[s]=a.splice(n,1);
return a.splice(r,0,s),N(e,{...e.composition,sections:a})}case"TOGGLE_HIDDEN":return N(e,k(e.composition,t.instanceId,e=>({...e,hidden:!e.hidden})));
case"SELECT":return{...e,selectedInstanceId:t.instanceId};
case"SET_TEXT":{let n=`${t.instanceId}:${t.occurrence}:${t.original}`,r=k(e.composition,t.instanceId,e=>(0,f.p6)(e,t.original,t.occurrence,t.value));
if(e.pendingTextEditKey===n)return{...e,composition:j(r)};
return{...N(e,r),pendingTextEditKey:n}}case"COMMIT_TEXT":return{...e,pendingTextEditKey:null};
case"RENAME":return N(e,{...e.composition,meta:{...e.composition.meta,name:t.name}});
case"REPLACE":return{composition:t.composition,selectedInstanceId:null,past:[],future:[],savedSnapshot:t.markSaved?y(t.composition):e.savedSnapshot,pendingTextEditKey:null};
case"CLEAR":if(0===e.composition.sections.length)return e;
return{...N(e,{...e.composition,sections:[]}),selectedInstanceId:null};
case"UNDO":{let t=e.past[e.past.length-1];
if(!t)return e;
return{...e,composition:t,past:e.past.slice(0,-1),future:[e.composition,...e.future].slice(0,100),pendingTextEditKey:null}}case"REDO":{let t=e.future[0];
if(!t)return e;
return{...e,composition:t,past:[...e.past,e.composition].slice(-100),future:e.future.slice(1),pendingTextEditKey:null}}case"MARK_SAVED":return{...e,savedSnapshot:y(e.composition)};
default:return e}}function E(e){return{composition:e,selectedInstanceId:null,past:[],future:[],savedSnapshot:y(e),pendingTextEditKey:null}}var C=n(31473);
let A="rbp-builder-panels",S={library:!0,outline:!0},
I=null,z=new Set;
function T(){for(let e of z)e()}function D(e){(e.key===A||null===e.key)&&(I=null,T())}function O(e){return z.add(e),1===z.size&&window.addEventListener("storage",D),()=>{z.delete(e),0===z.size&&window.removeEventListener("storage",D)}}function P(){return null===I&&(I=function(){let e=(0,C.RW)();
if(!e)return S;
try{let t=e.getItem(A);
if(!t)return S;
let n=JSON.parse(t);
if(!n||"object"!=typeof n)return S;
return{library:"boolean"==typeof n.library?n.library:S.library,outline:"boolean"==typeof n.outline?n.outline:S.outline}}catch{return S}}()),I}function R(){return S}function _(e,t){let n=P();
if(n[e]===t)return;
I={...n,[e]:t};
let r=(0,C.RW)();
try{r?.setItem(A,JSON.stringify(I))}catch{}T()}var M=n(41794);
let L=new Map(p.sg.map(e=>[e.slug,e])),$={fit:null,desktop:1280,tablet:834,mobile:390},
B=(0,a.createContext)(null);
function U(){let e=(0,a.useContext)(B);
if(!e)throw Error("useBuilder must be used inside <BuilderProvider>");
return e}function q({children:e}){let{state:t,dispatch:n,isDirty:s,canUndo:l,canRedo:i,getState:o}=function(e){let[t,n]=(0,a.useReducer)(w,e,E),r=(0,a.useRef)(t);
(0,a.useEffect)(()=>{r.current=t},
[t]);
let s=(0,a.useMemo)(()=>y(t.composition)!==t.savedSnapshot,[t.composition,t.savedSnapshot]),l=(0,a.useCallback)(()=>r.current,[]);
return{state:t,dispatch:n,isDirty:s,canUndo:t.past.length>0,canRedo:t.future.length>0,getState:l}}((0,a.useMemo)(()=>(0,f.z3)(),[])),c=(0,a.useSyncExternalStore)(C.M8,C.fE,C.gr),d=(0,a.useSyncExternalStore)(()=>()=>{},
C.t1,()=>!0),[u,x]=(0,a.useState)("fit"),[m,p]=(0,a.useState)(null),[h,g]=(0,a.useState)(!1),v=(0,a.useSyncExternalStore)(O,P,R),j=(0,a.useRef)(null),N=(0,a.useCallback)((e,t)=>_(e,t),[]),k=(0,a.useCallback)(e=>_(e,!P()[e]),[]),A=(0,a.useCallback)(e=>L.get(e),[]),S=(0,a.useCallback)((e,{silent:t=!1}={})=>{let r=(0,C.J1)(e);
if(r.ok){n({type:"MARK_SAVED"}),t||b.oR.success("Draft saved");
return}"quota"===r.reason?b.oR.error("Storage full",{description:"Delete an older draft to free space. This draft was not saved."}):t||b.oR.error("Saving is unavailable",{description:"Your browser is blocking local storage, likely private browsing."})},
[n]),I=(0,a.useCallback)(({silent:e=!1}={})=>{S(o().composition,{silent:e})},
[o,S]),z=(0,a.useCallback)(()=>{let e=new URL(window.location.href),t=e.searchParams.getAll("add").flatMap(e=>e.split(",")),n=t.map(e=>e.trim()).filter(e=>L.has(e)),r=e.searchParams.getAll("bento").map(M.TM).filter(e=>null!==e&&e.placements.length>0);
return(t.length>0||e.searchParams.has("bento"))&&(e.searchParams.delete("add"),e.searchParams.delete("bento"),window.history.replaceState({},
"",e.toString())),{slugs:n,bento:r}},
[]);
(0,a.useEffect)(()=>{let e=z(),t=()=>{for(let t of e.slugs)n({type:"ADD_SECTION",slug:t});
for(let t of e.bento)n({type:"ADD_BENTO_SECTION",layout:t});
let t=e.slugs.length+e.bento.length;
t>0&&b.oR.success(e.bento.length>0&&0===e.slugs.length?"Added your bento grid as a section":`Added ${t} section${1===t?"":"s"} from the docs`)},
r=(0,C.w1)();
if(!r)return void t();
let a=(0,C.C_)(r);
if(!a)return void t();
let{composition:s,removed:l}=(0,f.Dw)(a,e=>L.has(e));
n({type:"REPLACE",composition:s,markSaved:!0}),t(),l.length>0&&b.oR.warning(`${l.length} section${1===l.length?"":"s"} no longer available`,{description:`Removed: ${l.join(", ")}`})},
[n,z]),(0,a.useEffect)(()=>{if(s&&d)return j.current&&clearTimeout(j.current),j.current=setTimeout(()=>{S(o().composition,{silent:!0})},
1200),()=>{j.current&&clearTimeout(j.current)}},
[s,d,o,S,t.composition]),(0,a.useEffect)(()=>{if(!s)return;
let e=e=>{e.preventDefault(),e.returnValue=""};
return window.addEventListener("beforeunload",e),()=>window.removeEventListener("beforeunload",e)},
[s]),(0,a.useEffect)(()=>{let e=e=>{if(!(e.metaKey||e.ctrlKey))return;
let t=e.key.toLowerCase(),r="Backslash"===e.code,a=e.target;
(!(a?.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(a?.tagName??""))||"s"===t||r)&&(r?(e.preventDefault(),k(e.shiftKey?"outline":"library")):"z"!==t||e.shiftKey?"z"===t&&e.shiftKey||"y"===t?(e.preventDefault(),n({type:"REDO"})):"s"===t&&(e.preventDefault(),I()):(e.preventDefault(),n({type:"UNDO"})))};
return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},
[n,I,k]);
let T=(0,a.useCallback)(e=>{let t=(0,C.C_)(e);
if(!t)return void b.oR.error("Draft could not be opened");
let{composition:r,removed:a}=(0,f.Dw)(t,e=>L.has(e));
n({type:"REPLACE",composition:r,markSaved:!0}),a.length>0&&b.oR.warning(`${a.length} unavailable section(s) removed`)},
[n]),D=(0,a.useCallback)(e=>{(0,C.Tn)(e),b.oR.success("Draft deleted")},
[]),$=(0,a.useCallback)(e=>{let t=(0,f.z3)(e);
n({type:"REPLACE",composition:t}),S(t,{silent:!0})},
[n,S]),U=(0,a.useMemo)(()=>({state:t,dispatch:n,composition:t.composition,isDirty:s,canUndo:l,canRedo:i,drafts:c,persistenceAvailable:d,save:I,open:T,remove:D,startNew:$,viewport:u,setViewport:x,panels:v,togglePanel:k,setPanel:N,textEditing:h,setTextEditing:g,bentoTile:m,setBentoTile:p,getBlock:A}),[t,n,s,l,i,c,d,I,T,D,$,u,v,k,N,h,m,A]);
return(0,r.jsx)(B.Provider,{value:U,children:e})}var F=n(45828),K=n(22922),V=n(18273);
let G="Bento grid";
function H(e){if((0,f.eh)(e)){let t=e.bento?.placements.length??0;
return`${G} \xb7 ${t} tile${1===t?"":"s"}`}return(0,p.gd)(e.slug)?.name??e.slug}var Y=n(28044),X=n(21311),J=n(18210),W=n(8928),Q=n(12637),Z=n(91064),ee=n(99018),et=n(11246);
let en=(0,a.createContext)(null);
function er({children:e}){let t=(0,a.useRef)(null),n=(0,a.useRef)(null),[s,l]=(0,a.useState)(null),i=(0,a.useCallback)((e,r)=>{let a=function(e,t){let n=e.defaultView?.frameElement;
if(!n)return null;
let r=n.getBoundingClientRect();
if(t<r.top||t>r.bottom)return null;
let a=Array.from(e.querySelectorAll("[data-rb-section]"));
if(0===a.length)return{index:0,y:r.top+1};
let s=e=>Math.min(Math.max(e,r.top+1),r.bottom-2);
for(let e=0;
e<a.length;
e++){let n=a[e].getBoundingClientRect(),l=r.top+n.top;
if(t<l+n.height/2)return{index:e,y:s(l)}}let l=a[a.length-1].getBoundingClientRect();
return{index:a.length,y:s(r.top+l.bottom)}}(e,r);
t.current=a?.index??null;
let s=n.current?.getBoundingClientRect().top??0;
return l(a?a.y-s:null),t.current},
[]),o=(0,a.useMemo)(()=>({indexRef:t,containerRef:n,indicatorY:s,setIndicatorY:l,trackPointer:i}),[s,i]);
return(0,r.jsx)(en.Provider,{value:o,children:e})}function ea(){let e=(0,a.useContext)(en);
if(!e)throw Error("useDropPosition must be used within a DropPositionProvider");
return e}function es({instanceId:e,label:t,visible:n}){let{dispatch:s,composition:l}=U(),{dragging:i,onPointerDown:o}=function(e){let{composition:t,dispatch:n}=U(),{trackPointer:r,indexRef:s,setIndicatorY:l}=ea(),[i,o]=(0,a.useState)(!1),c=(0,a.useRef)(0);
return{dragging:i,onPointerDown:(0,a.useCallback)(a=>{if(0!==a.button)return;
a.preventDefault(),a.stopPropagation();
let i=a.currentTarget,d=i.ownerDocument,u=d.defaultView?.frameElement,x=d.scrollingElement;
if(!u)return;
let m=t.sections.findIndex(t=>t.instanceId===e);
if(-1===m)return;
try{i.setPointerCapture(a.pointerId)}catch{}o(!0);
let p=a.clientY,h=()=>{let e=u.getBoundingClientRect();
if(x){let t=p,n=e.height-p;
t<72?x.scrollTop-=18*(1-Math.max(t,0)/72):n<72&&(x.scrollTop+=18*(1-Math.max(n,0)/72))}r(d,e.top+p),c.current=requestAnimationFrame(h)},
g=e=>{p=e.clientY},
b=()=>{cancelAnimationFrame(c.current),d.removeEventListener("pointermove",g),d.removeEventListener("pointerup",b),d.removeEventListener("pointercancel",b),o(!1),l(null);
let e=s.current;
if(s.current=null,null===e)return;
let t=e-(e>m);
t!==m&&t>=0&&n({type:"MOVE_SECTION",from:m,to:t})};
d.addEventListener("pointermove",g),d.addEventListener("pointerup",b),d.addEventListener("pointercancel",b),c.current=requestAnimationFrame(h)},
[t.sections,n,s,e,l,r])}}(e),c=l.sections.findIndex(t=>t.instanceId===e),d=c===l.sections.length-1;
return(0,r.jsxs)("div",{"aria-hidden":!n,"data-rb-overlay":"true",className:"pointer-events-none absolute top-0 right-0 z-[2147483001] flex select-none items-start gap-2 p-3 opacity-0 transition-opacity duration-150 data-[visible=true]:pointer-events-auto data-[visible=true]:opacity-100","data-visible":n,children:[(0,r.jsxs)("button",{type:"button",title:`Drag to move ${t}`,"aria-label":`Drag to move ${t}`,onPointerDown:o,onClick:e=>e.stopPropagation(),className:`flex touch-none items-center gap-1.5 rounded-full bg-violet-600 px-3 py-1.5 text-xs font-medium text-white shadow-lg ${i?"cursor-grabbing opacity-80":"cursor-grab"}`,children:[(0,r.jsx)(J.A,{className:"size-3.5 opacity-70"}),t]}),(0,r.jsxs)("div",{className:"flex items-center gap-0.5 rounded-full bg-white p-1 shadow-lg ring-1 ring-black/5 dark:bg-neutral-800 dark:ring-white/10",children:[(0,r.jsx)(el,{title:"Move up",disabled:c<=0,onClick:()=>s({type:"MOVE_SECTION",from:c,to:c-1}),children:(0,r.jsx)(W.A,{className:"size-4"})}),(0,r.jsx)(el,{title:"Move down",disabled:d,onClick:()=>s({type:"MOVE_SECTION",from:c,to:c+1}),children:(0,r.jsx)(Q.A,{className:"size-4"})}),(0,r.jsx)(el,{title:"Duplicate",onClick:()=>s({type:"DUPLICATE_SECTION",instanceId:e}),children:(0,r.jsx)(Z.A,{className:"size-4"})}),(0,r.jsx)(el,{title:"Hide",onClick:()=>s({type:"TOGGLE_HIDDEN",instanceId:e}),children:(0,r.jsx)(ee.A,{className:"size-4"})}),(0,r.jsx)(el,{title:"Delete",destructive:!0,onClick:()=>s({type:"REMOVE_SECTION",instanceId:e}),children:(0,r.jsx)(et.A,{className:"size-4"})})]})]})}function el({title:e,onClick:t,disabled:n,destructive:a,children:s}){return(0,r.jsx)("button",{type:"button",title:e,"aria-label":e,disabled:n,onClick:e=>{e.stopPropagation(),t()},
className:`flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors select-none disabled:cursor-not-allowed disabled:opacity-30 ${a?"text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40":"text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-700"}`,children:s})}var ei=n(11620);
function eo(){return(0,r.jsxs)("div",{className:"flex min-h-screen w-full flex-col items-center justify-center gap-8 bg-white px-6 py-16 text-center dark:bg-neutral-950",children:[(0,r.jsx)("div",{className:"flex size-14 items-center justify-center rounded-2xl bg-neutral-100 dark:bg-neutral-900",children:(0,r.jsx)(ei.A,{className:"size-7 text-neutral-400"})}),(0,r.jsxs)("div",{className:"space-y-2",children:[(0,r.jsx)("h2",{className:"text-xl font-semibold text-neutral-900 dark:text-white",children:"Start building your page"}),(0,r.jsx)("p",{className:"max-w-md text-sm text-neutral-600 dark:text-neutral-400",children:"Pick a block from the library on the left. Hover any block to see a live preview of it before you add it."})]})]})}function ec(){let{state:e,dispatch:t,composition:n,viewport:l,textEditing:i}=U(),[o,c]=(0,a.useState)(null),{setNodeRef:d,isOver:u}=(0,s.zM)({id:"canvas-dropzone"}),{indexRef:x,containerRef:m,indicatorY:p,setIndicatorY:h,trackPointer:g}=ea(),b=(0,a.useCallback)(e=>{let t=m.current?.querySelector("iframe");
t&&(t.style.pointerEvents=e?"":"none")},
[m]);
(0,a.useEffect)(()=>()=>b(!0),[b]);
let f=(0,a.useCallback)((e,t)=>{let n=e instanceof MouseEvent||"undefined"!=typeof PointerEvent&&e instanceof PointerEvent?e.clientY:null;
if(null===n||!o){x.current=null,h(null);
return}g(o,n+t)},
[o,x,h,g]);
(0,s.E5)({onDragStart:()=>{x.current=null,b(!1)},
onDragMove:e=>f(e.activatorEvent,e.delta.y),onDragEnd:()=>{b(!0),h(null)},
onDragCancel:()=>{b(!0),x.current=null,h(null)}});
let{reindex:v}=function({doc:e,enabled:t,onChange:n,onCommit:r}){let s=(0,a.useRef)(n),l=(0,a.useRef)(r);
(0,a.useEffect)(()=>{s.current=n,l.current=r},
[n,r]);
let i=(0,a.useCallback)(t=>{e&&e.querySelectorAll("[data-rb-section]").forEach(e=>{void 0===e.dataset.rbGenerated&&(0,Y.gM)(e,t.get(e.dataset.rbSection??""))})},
[e]);
return(0,a.useEffect)(()=>{e&&e.documentElement.setAttribute("data-rb-editing",String(t))},
[e,t]),(0,a.useEffect)(()=>{if(!e||!t)return;
let n=e=>{e.removeAttribute("contenteditable"),e.querySelectorAll("[data-rb-frozen]").forEach(e=>{e.removeAttribute("data-rb-frozen"),e.removeAttribute("contenteditable")}),l.current()},
r=t=>{let r=t.target?.closest?.("[data-rb-text]");
if(r&&(t.preventDefault(),t.stopPropagation(),"plaintext-only"!==r.getAttribute("contenteditable"))){var a,s;
let l;
e.querySelectorAll("[data-rb-text][contenteditable='plaintext-only']").forEach(e=>{e!==r&&n(e)}),a=t.clientX,s=t.clientY,r.querySelectorAll("*").forEach(e=>{e.setAttribute("data-rb-frozen",""),e.setAttribute("contenteditable","false")}),r.setAttribute("contenteditable","plaintext-only"),r.focus({preventScroll:!0}),l=e.getSelection(),l?.removeAllRanges(),l?.addRange(function(e,t,n,r){let a=e.caretRangeFromPoint?.(n,r)??(()=>{let t=e.caretPositionFromPoint?.(n,r);
if(!t)return null;
let a=e.createRange();
return a.setStart(t.offsetNode,t.offset),a.collapse(!0),a})();
if(a&&a.startContainer.parentElement===t)return a;
let s=e.createRange(),l=Array.from(t.childNodes).reverse().find(e=>e.nodeType===Node.TEXT_NODE);
return l?s.setStart(l,(l.nodeValue??"").length):s.selectNodeContents(t),s.collapse(!0),s}(e,r,a,s))}},
a=e=>{let t=e.target;
if(!t?.hasAttribute("data-rb-text"))return;
let n=t.closest("[data-rb-section]"),r=n?.dataset.rbSection,a=t.getAttribute("data-rb-original"),l=Number(t.getAttribute("data-rb-occurrence"));
!r||null===a||Number.isNaN(l)||s.current({instanceId:r,original:a,occurrence:l,value:(0,Y.jC)(t)})},
i=e=>{let t=e.target;
t?.hasAttribute("data-rb-text")&&n(t)},
o=t=>{let n=t.target;
if(n?.hasAttribute("data-rb-text")){if(" "===t.key&&!t.metaKey&&!t.ctrlKey&&!t.altKey){e.execCommand("insertText",!1," ")&&t.preventDefault();
return}"Escape"===t.key?(t.preventDefault(),n.blur()):"Enter"!==t.key||t.shiftKey||(t.preventDefault(),n.blur())}};
return e.addEventListener("click",r,!0),e.addEventListener("input",a,!0),e.addEventListener("focusout",i,!0),e.addEventListener("keydown",o,!0),()=>{e.removeEventListener("click",r,!0),e.removeEventListener("input",a,!0),e.removeEventListener("focusout",i,!0),e.removeEventListener("keydown",o,!0),e.querySelectorAll("[data-rb-text][contenteditable]").forEach(e=>e.removeAttribute("contenteditable")),e.querySelectorAll("[data-rb-frozen]").forEach(e=>{e.removeAttribute("data-rb-frozen"),e.removeAttribute("contenteditable")})}},
[e,t]),{reindex:i}}({doc:o,enabled:i,onChange:(0,a.useCallback)(e=>t({type:"SET_TEXT",...e}),[t]),onCommit:(0,a.useCallback)(()=>t({type:"COMMIT_TEXT"}),[t])}),y=(0,a.useMemo)(()=>n.sections.filter(e=>!e.hidden),[n.sections]),j=(0,a.useCallback)(()=>{if(!(!o||o.querySelector("[data-rb-text][contenteditable]")))for(let e of(v(new Map(y.map(e=>[e.instanceId,e.overrides]))),y)){if(0===e.overrides.length)continue;
let t=o.querySelector(`[data-rb-section="${CSS.escape(e.instanceId)}"]`);
t&&(0,Y.iu)(t,e.overrides)}},
[o,v,y]);
return(0,a.useEffect)(()=>{let e;
if(!o)return;
let t=o.getElementById("composed-root");
if(!t)return;
let n=0,r=new MutationObserver(()=>{clearTimeout(e),e=setTimeout(a,Date.now()-n>600?0:120)});
function a(){n=Date.now(),j(),r.takeRecords()}return r.observe(t,{childList:!0,subtree:!0,characterData:!0}),a(),()=>{clearTimeout(e),r.disconnect()}},
[o,j]),(0,a.useEffect)(()=>{if(!o)return;
let e=o.getElementById("composed-root"),t=o.defaultView;
if(!e||!t)return;
let n=()=>{e.querySelectorAll("[data-rb-section]").forEach(e=>{let n=0;
for(let r of Array.from(e.children)){if(!(r instanceof t.HTMLElement)||"true"===r.dataset.rbOverlay)continue;
let e=t.getComputedStyle(r).position;
"fixed"!==e&&"absolute"!==e&&(n+=r.getBoundingClientRect().height)}let r=n<24;
"true"===e.dataset.rbOverlayChrome!==r&&(e.dataset.rbOverlayChrome=String(r))})},
r=new t.ResizeObserver(n);
return r.observe(e),e.querySelectorAll("[data-rb-section]").forEach(e=>r.observe(e)),n(),()=>r.disconnect()},
[o,y]),(0,a.useEffect)(()=>{if(!o)return;
let e=e=>{if(i)return;
let n=e.target?.closest?.("[data-rb-section]");
t({type:"SELECT",instanceId:n?.dataset.rbSection??null})};
return o.addEventListener("click",e),()=>o.removeEventListener("click",e)},
[o,t,i]),(0,r.jsxs)("div",{ref:e=>{m.current=e,d(e)},
"data-over":u,className:"relative flex h-full w-full items-stretch overflow-x-auto overflow-y-hidden bg-neutral-200/60 transition-colors data-[over=true]:bg-violet-100 dark:bg-neutral-900 dark:data-[over=true]:bg-violet-950/30",children:[(0,r.jsx)(X.g,{width:$[l],constrainWidth:!1,onDocumentReady:c,children:0===y.length?(0,r.jsx)(eo,{}):y.map(t=>(0,r.jsx)(eu,{section:t,selected:e.selectedInstanceId===t.instanceId,label:H(t),interactive:!i},
t.instanceId))}),null!==p&&(0,r.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-x-0 z-50 -translate-y-1/2",style:{top:p},
children:(0,r.jsxs)("div",{className:"relative h-0.5 bg-violet-500",children:[(0,r.jsx)("span",{className:"absolute -top-[3px] left-0 h-2 w-2 rounded-full bg-violet-500"}),(0,r.jsx)("span",{className:"absolute -top-[3px] right-0 h-2 w-2 rounded-full bg-violet-500"})]})})]})}function ed({section:e,selected:t,label:n,interactive:s}){let{dispatch:l,bentoTile:i,setBentoTile:o}=U(),c=e.bento,d=(0,a.useCallback)(t=>l({type:"SET_BENTO_LAYOUT",instanceId:e.instanceId,layout:t}),[l,e.instanceId]),u=t?i:null;
return(0,r.jsxs)("div",{"data-rb-section":e.instanceId,"data-rb-generated":"","data-selected":t,className:"w-full",onMouseEnter:e=>{e.currentTarget.dataset.hovered="true"},
onMouseLeave:e=>{e.currentTarget.dataset.hovered="false"},
children:[s&&(0,r.jsx)(es,{instanceId:e.instanceId,label:n,visible:t}),s?(0,r.jsx)(V.Of,{layout:c,onChange:d,selectedId:u,onSelect:o,onUndo:t?()=>l({type:"UNDO"}):void 0,onRedo:t?()=>l({type:"REDO"}):void 0,emptyState:(0,r.jsxs)("div",{className:"max-w-xs text-center",children:[(0,r.jsx)("p",{className:"text-sm font-medium text-neutral-900 dark:text-white",children:"Empty bento grid"}),(0,r.jsx)("p",{className:"mt-1 text-sm text-neutral-500 dark:text-neutral-400",children:"Pick tiles in the panel on the right. Drag to reorder, pull an edge to resize."})]})}):(0,r.jsx)(K.D,{layout:c})]})}let eu=(0,a.memo)(function({section:e,selected:t,label:n,interactive:s}){let l=F.ht[e.slug],i=(0,a.useRef)(null);
return e.bento?(0,r.jsx)(ed,{section:e,selected:t,label:n,interactive:s}):l?(0,r.jsxs)("div",{ref:i,"data-rb-section":e.instanceId,"data-selected":t,"data-rb-overlay-label":`${n}: overlay chrome, no height on the page`,className:"w-full",onMouseEnter:e=>{e.currentTarget.dataset.hovered="true"},
onMouseLeave:e=>{e.currentTarget.dataset.hovered="false"},
children:[s&&(0,r.jsx)(es,{instanceId:e.instanceId,label:n,visible:t}),(0,r.jsx)(l,{})]}):(0,r.jsxs)("div",{"data-rb-section":e.instanceId,"data-selected":t,className:"flex w-full items-center justify-center bg-neutral-100 p-16 text-sm text-neutral-500 dark:bg-neutral-900 dark:text-neutral-400",children:["Block “",e.slug,"” is no longer available."]})});
var ex=n(47885),em=n(31823),ep=n(65977),eh=n(93547),eg=n(36917);
let eb=(()=>{let e=new Map;
for(let t of p.sg){let n=e.get(t.categoryDir);
n||(n={dir:t.categoryDir,name:t.categoryName,slug:t.categorySlug,blocks:[]},
e.set(t.categoryDir,n)),n.blocks.push(t)}return[...e.values()].sort((e,t)=>e.name.localeCompare(t.name))})();
function ef({action:e}){let[t,n]=(0,a.useState)(""),[l,i]=(0,a.useState)(()=>new Set),[o,c]=(0,a.useState)(null),d=(0,a.useRef)(null),u=(0,a.useRef)(null),x=null!==(0,s.fF)().active,m=(0,a.useCallback)(()=>{null!==d.current&&window.clearTimeout(d.current),null!==u.current&&window.clearTimeout(u.current),d.current=null,u.current=null},
[]);
(0,a.useEffect)(()=>m,[m]);
let h=(0,a.useCallback)(e=>{m(),x||(d.current=window.setTimeout(()=>c(e),260))},
[m,x]),b=(0,a.useCallback)(()=>{m(),u.current=window.setTimeout(()=>c(null),120)},
[m]),f=t.trim().toLowerCase(),v=(0,a.useMemo)(()=>f?eb.map(e=>({...e,blocks:e.blocks.filter(e=>e.name.toLowerCase().includes(f)||e.slug.includes(f)||e.description.toLowerCase().includes(f)||e.categoryName.toLowerCase().includes(f))})).filter(e=>e.blocks.length>0):eb,[f]),y=v.reduce((e,t)=>e+t.blocks.length,0);
return(0,r.jsxs)("div",{className:"flex h-full select-none flex-col [&_input]:select-text",children:[(0,r.jsxs)("div",{className:"border-b border-neutral-200 px-4 py-3 lg:px-8 dark:border-neutral-800",children:[(0,r.jsxs)("div",{className:"flex items-center gap-2",children:[(0,r.jsxs)("div",{className:"relative min-w-0 flex-1",children:[(0,r.jsx)(ex.A,{className:"pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-neutral-400"}),(0,r.jsx)(eh.p,{value:t,onChange:e=>n(e.target.value),placeholder:`Search ${p.sg.length} blocks`,className:"h-9 pl-9","aria-label":"Search blocks"})]}),e]}),f&&(0,r.jsxs)("p",{className:"mt-2 text-xs text-neutral-500",children:[y," result",1===y?"":"s"]})]}),(0,r.jsxs)("div",{className:"scrollbar-thin min-h-0 flex-1 overflow-y-auto p-2 lg:px-6",onScroll:b,onPointerLeave:b,children:[(!f||"bento grid tiles composite".includes(f))&&(0,r.jsxs)("section",{className:"mb-3",children:[(0,r.jsx)("p",{className:"px-2 pb-1.5 pt-1 text-[11px] font-medium uppercase tracking-wider text-neutral-400",children:"Composers"}),(0,r.jsx)(ey,{})]}),v.length>0&&!f&&(0,r.jsx)("p",{className:"px-2 pb-1.5 pt-1 text-[11px] font-medium uppercase tracking-wider text-neutral-400",children:"Blocks"}),0===v.length?(0,r.jsxs)("p",{className:"px-2 py-8 text-center text-sm text-neutral-500",children:["No blocks match “",t,"”."]}):v.map(e=>{let t=!!f||l.has(e.dir);
return(0,r.jsxs)("section",{className:"mb-1",children:[(0,r.jsxs)("button",{type:"button",onClick:()=>{let t;
return t=e.dir,i(e=>{let n=new Set(e);
return n.has(t)?n.delete(t):n.add(t),n})},
"aria-expanded":t,className:"flex w-full cursor-pointer items-center gap-1.5 rounded-lg px-2 py-2 text-left transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-800",children:[(0,r.jsx)(em.A,{className:(0,g.cn)("size-3.5 text-neutral-400 transition-transform duration-200",t&&"rotate-90")}),(0,r.jsx)("span",{className:"flex-1 text-sm font-medium text-neutral-900 dark:text-neutral-100",children:e.name}),(0,r.jsx)("span",{className:"text-xs text-neutral-400",children:e.blocks.length})]}),t&&(0,r.jsx)("div",{className:"grid grid-cols-2 gap-2 px-1 pt-1 pb-2",children:e.blocks.map(e=>(0,r.jsx)(ev,{block:e,onPreview:h,onDismiss:b},
e.slug))})]},
e.dir)})]}),o&&!x&&(0,r.jsx)(eg.A,{target:o,onDismiss:b})]})}function ev({block:e,onPreview:t,onDismiss:n}){let{dispatch:l}=U(),{attributes:i,listeners:o,setNodeRef:c,isDragging:d}=(0,s.PM)({id:`library:${e.slug}`,data:{type:"library-block",slug:e.slug}}),u=(0,a.useRef)(null),x=()=>{let n=u.current;
n&&t({slug:e.slug,name:e.name,description:e.description,rect:n.getBoundingClientRect()})},
m=e.slug.slice(e.slug.lastIndexOf("-")+1);
return(0,r.jsxs)("div",{ref:e=>{u.current=e,c(e)},
...o,...i,onPointerDown:e=>{o?.onPointerDown?.(e),n()},
onPointerEnter:x,onFocus:x,onBlur:n,className:(0,g.cn)("group relative flex aspect-[4/3] cursor-grab flex-col items-center justify-center rounded-lg border border-neutral-200 bg-white transition-colors hover:border-neutral-300 hover:bg-neutral-50 active:cursor-grabbing dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-neutral-700 dark:hover:bg-neutral-900",d&&"opacity-40"),children:[(0,r.jsx)("span",{className:"text-lg font-semibold text-neutral-300 tabular-nums transition-colors group-hover:text-neutral-400 dark:text-neutral-700 dark:group-hover:text-neutral-600",children:m}),(0,r.jsx)("span",{className:"mt-0.5 max-w-full truncate px-2 text-[11px] text-neutral-600 dark:text-neutral-400",children:e.name}),(0,r.jsx)("button",{type:"button","aria-label":`Add ${e.name}`,title:`Add ${e.name}`,onPointerDown:e=>e.stopPropagation(),onClick:()=>l({type:"ADD_SECTION",slug:e.slug}),className:"absolute top-1 right-1 flex size-6 cursor-pointer items-center justify-center rounded-md text-neutral-400 opacity-0 transition-[color,background-color,opacity] group-hover:opacity-100 hover:bg-neutral-200 hover:text-neutral-900 focus-visible:opacity-100 dark:hover:bg-neutral-700 dark:hover:text-white",children:(0,r.jsx)(ep.A,{className:"size-3.5"})})]})}function ey(){let{dispatch:e,setPanel:t}=U(),{attributes:n,listeners:a,setNodeRef:l,isDragging:i}=(0,s.PM)({id:"library:bento-grid",data:{type:"library-bento"}});
return(0,r.jsxs)("div",{ref:l,...a,...n,className:(0,g.cn)("group flex w-full cursor-grab items-center gap-1.5 rounded-lg px-2 py-2 text-left transition-colors hover:bg-neutral-100 active:cursor-grabbing dark:hover:bg-neutral-800",i&&"opacity-40"),children:[(0,r.jsx)(u.A,{className:"size-3.5 text-neutral-400"}),(0,r.jsx)("span",{className:"flex-1 text-sm font-medium text-neutral-900 dark:text-neutral-100",children:"Bento grid"}),(0,r.jsx)("button",{type:"button","aria-label":"Add bento grid",title:"Add an empty bento grid",onPointerDown:e=>e.stopPropagation(),onClick:()=>{e({type:"ADD_BENTO_SECTION",layout:(0,M.xO)()}),t("outline",!0)},
className:"flex size-6 cursor-pointer items-center justify-center rounded-md text-neutral-400 opacity-0 transition-[color,background-color,opacity] group-hover:opacity-100 hover:bg-neutral-200 hover:text-neutral-900 focus-visible:opacity-100 dark:hover:bg-neutral-700 dark:hover:text-white",children:(0,r.jsx)(ep.A,{className:"size-3.5"})})]})}var ej=n(99729),eN=n(11430),ek=n(92783),ew=n(25054);
let eE={navigation:"Navigation",hero:"Hero",section:"Section",footer:"Footer",page:"Full page"};
function eC({action:e}){let{composition:t,state:n}=U(),a=t.sections.map(e=>e.instanceId);
return(0,r.jsxs)("div",{className:"flex h-full select-none flex-col [&_input]:select-text",children:[(0,r.jsxs)("header",{className:"flex h-[3.75rem] items-center gap-2 border-b border-neutral-200 px-4 xl:px-8 dark:border-neutral-800",children:[(0,r.jsx)("h2",{className:"min-w-0 flex-1 truncate text-sm font-medium text-neutral-900 dark:text-neutral-100",children:"Page outline"}),(0,r.jsx)("span",{className:"shrink-0 text-xs text-neutral-400",children:t.sections.length}),e]}),0===t.sections.length?(0,r.jsx)("p",{className:"px-4 py-8 text-center text-xs leading-relaxed text-neutral-500",children:"Sections you add appear here. Drag to reorder."}):(0,r.jsx)("div",{className:"scrollbar-thin min-h-0 flex-1 space-y-1 overflow-y-auto px-2 py-2 xl:px-6",children:(0,r.jsx)(l.gB,{items:a,strategy:l._G,children:t.sections.map((e,t)=>(0,r.jsx)(eA,{instanceId:e.instanceId,index:t,label:H(e),role:(0,f.eh)(e)?"section":(0,p.gd)(e.slug)?.role??"section",hidden:!!e.hidden,overrideCount:e.overrides.length,selected:n.selectedInstanceId===e.instanceId,total:n.composition.sections.length},
e.instanceId))})})]})}function eA({instanceId:e,index:t,label:n,role:a,hidden:s,overrideCount:i,selected:o,total:c}){let{dispatch:d}=U(),{attributes:u,listeners:x,setNodeRef:m,transform:p,transition:h,isDragging:b}=(0,l.gl)({id:e,data:{type:"section",instanceId:e}});
return(0,r.jsxs)("div",{ref:m,style:{transform:ej.Ks.Transform.toString(p),transition:h},
onClick:()=>d({type:"SELECT",instanceId:e}),className:(0,g.cn)("group relative flex cursor-pointer items-center gap-1.5 rounded-lg border px-1.5 py-2 transition-colors",o?"border-violet-500 bg-violet-50 dark:bg-violet-950/30":"border-transparent hover:bg-neutral-100 dark:hover:bg-neutral-800",b&&"z-10 opacity-80 shadow-lg",s&&"opacity-50"),children:[(0,r.jsx)("button",{type:"button","aria-label":`Reorder ${n}`,...x,...u,className:"flex size-6 shrink-0 cursor-grab items-center justify-center rounded text-neutral-400 hover:text-neutral-700 active:cursor-grabbing dark:hover:text-neutral-200",children:(0,r.jsx)(J.A,{className:"size-4"})}),(0,r.jsx)("span",{className:"w-4 shrink-0 text-center text-[10px] tabular-nums text-neutral-400",children:t+1}),(0,r.jsxs)("div",{className:"min-w-0 flex-1",children:[(0,r.jsx)("p",{className:"truncate text-xs font-medium text-neutral-900 dark:text-neutral-100",children:n}),(0,r.jsxs)("p",{className:"truncate text-[10px] text-neutral-500",children:[eE[a]??a,i>0&&` \xb7 ${i} edit${1===i?"":"s"}`]})]}),(0,r.jsxs)("div",{className:"absolute inset-y-0 right-0 flex items-center gap-0.5 rounded-r-lg bg-linear-to-l from-white via-white to-transparent pl-6 pr-1 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 dark:from-neutral-900 dark:via-neutral-900",children:[(0,r.jsx)("button",{type:"button","aria-label":`Move ${n} up`,title:"Move up",disabled:0===t,onClick:e=>{e.stopPropagation(),d({type:"MOVE_SECTION",from:t,to:t-1})},
className:"flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-neutral-400 hover:text-neutral-900 disabled:pointer-events-none disabled:opacity-20 dark:hover:text-white",children:(0,r.jsx)(eN.A,{className:"size-3.5"})}),(0,r.jsx)("button",{type:"button","aria-label":`Move ${n} down`,title:"Move down",disabled:t===c-1,onClick:e=>{e.stopPropagation(),d({type:"MOVE_SECTION",from:t,to:t+1})},
className:"flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-neutral-400 hover:text-neutral-900 disabled:pointer-events-none disabled:opacity-20 dark:hover:text-white",children:(0,r.jsx)(ek.A,{className:"size-3.5"})}),(0,r.jsx)("button",{type:"button","aria-label":`Duplicate ${n}`,title:"Duplicate",onClick:t=>{t.stopPropagation(),d({type:"DUPLICATE_SECTION",instanceId:e})},
className:"flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-neutral-400 hover:text-neutral-900 dark:hover:text-white",children:(0,r.jsx)(Z.A,{className:"size-3.5"})}),(0,r.jsx)("button",{type:"button","aria-label":s?`Show ${n}`:`Hide ${n}`,title:s?"Show":"Hide",onClick:t=>{t.stopPropagation(),d({type:"TOGGLE_HIDDEN",instanceId:e})},
className:"flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-neutral-400 hover:text-neutral-900 dark:hover:text-white",children:s?(0,r.jsx)(ee.A,{className:"size-3.5"}):(0,r.jsx)(ew.A,{className:"size-3.5"})}),(0,r.jsx)("button",{type:"button","aria-label":`Delete ${n}`,title:"Delete",onClick:t=>{t.stopPropagation(),d({type:"REMOVE_SECTION",instanceId:e})},
className:"flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-neutral-400 hover:text-red-600",children:(0,r.jsx)(et.A,{className:"size-3.5"})})]})]})}var eS=n(64924),eI=n(31314);
function ez({section:e,action:t}){let{dispatch:n,bentoTile:a,setBentoTile:s}=U(),l=e.bento;
return(0,r.jsxs)("div",{className:"flex h-full select-none flex-col [&_input]:select-text",children:[(0,r.jsxs)("header",{className:"flex h-[3.75rem] items-center gap-2 border-b border-neutral-200 px-3 xl:px-4 dark:border-neutral-800",children:[(0,r.jsx)("button",{type:"button",onClick:()=>n({type:"SELECT",instanceId:null}),"aria-label":"Back to page outline",title:"Back to page outline",className:"flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-white",children:(0,r.jsx)(eS.A,{className:"size-4"})}),(0,r.jsx)("h2",{className:"min-w-0 flex-1 truncate text-sm font-medium text-neutral-900 dark:text-neutral-100",children:"Bento grid"}),(0,r.jsx)("span",{className:"shrink-0 text-xs text-neutral-400",children:l.placements.length}),t]}),(0,r.jsx)("div",{className:"scrollbar-thin min-h-0 flex-1 overflow-y-auto px-3 py-4 xl:px-4",children:(0,r.jsx)(eI.u,{layout:l,onChange:t=>n({type:"SET_BENTO_LAYOUT",instanceId:e.instanceId,layout:t}),selectedId:a,canvasSectionId:e.instanceId,onSelect:s,dense:!0})})]})}function eT({label:e,shortcut:t,className:n,children:a,...s}){return(0,r.jsx)("button",{type:"button","aria-label":e,title:t?`${e} (${t})`:e,className:(0,g.cn)("flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:outline-none dark:hover:bg-neutral-800 dark:hover:text-white",n),...s,children:a})}function eD({label:e,action:t,shortcut:n,badge:a,onExpand:s,children:l}){return(0,r.jsxs)("div",{className:"flex h-full w-10 flex-col items-center gap-3 py-2.5",children:[(0,r.jsx)(eT,{label:t,shortcut:n,onClick:s,children:l}),a,(0,r.jsx)("button",{type:"button",onClick:s,tabIndex:-1,"aria-hidden":"true",className:"min-h-0 flex-1 cursor-pointer overflow-hidden text-[11px] font-medium tracking-wide whitespace-nowrap text-neutral-400 transition-colors [writing-mode:vertical-rl] hover:text-neutral-900 dark:hover:text-white",children:e})]})}var eO=n(26672),eP=n(61037),eR=n(67325),e_=n(92130),eM=n(55644),eL=n(32478),e$=n(87277),eB=n(93802),eU=n(90018),eq=n(35136),eF=n(47538),eK=n(97169),eV=n(48203),eG=n(30701),eH=n(5597),eY=n(30503),eX=n(18140),eJ=n(78108),eW=n(46518);
function eQ(){let{drafts:e,open:t,remove:n,startNew:a,composition:s}=U();
return(0,r.jsxs)(eW.rI,{children:[(0,r.jsxs)(eW.ty,{className:"-ml-2 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white",children:[(0,r.jsx)(eX.A,{className:"size-4"}),(0,r.jsx)("span",{className:"sr-only",children:"Drafts"})]}),(0,r.jsxs)(eW.SQ,{align:"start",className:"w-72",children:[(0,r.jsxs)(eW._2,{onSelect:()=>a(),children:[(0,r.jsx)(eJ.A,{className:"size-4"}),"New blank page"]}),(0,r.jsx)(eW.mB,{}),(0,r.jsx)(eW.lp,{className:"text-xs text-neutral-500",children:"Saved in this browser"}),0===e.length?(0,r.jsx)("p",{className:"px-2 py-3 text-xs text-neutral-500",children:"No saved drafts."}):(0,r.jsx)(eW.I,{className:"scrollbar-thin max-h-64 overflow-y-auto",children:e.map(e=>(0,r.jsxs)(eW._2,{onSelect:()=>t(e.id),className:"group justify-between gap-2",children:[(0,r.jsxs)("span",{className:"min-w-0 flex-1",children:[(0,r.jsxs)("span",{className:"block truncate text-sm",children:[e.name,e.id===s.id&&(0,r.jsx)("span",{className:"ml-1.5 text-xs text-violet-600 dark:text-violet-400",children:"current"})]}),(0,r.jsxs)("span",{className:"block text-xs text-neutral-500",children:[e.sectionCount," sections \xb7"," ",function(e){let t=Math.round((Date.now()-new Date(e).getTime())/6e4);
if(t<1)return"just now";
if(t<60)return`${t}m ago`;
let n=Math.round(t/60);
return n<24?`${n}h ago`:`${Math.round(n/24)}d ago`}(e.updatedAt)]})]}),(0,r.jsx)("button",{type:"button","aria-label":`Delete ${e.name}`,onClick:t=>{t.preventDefault(),t.stopPropagation(),n(e.id)},
className:"flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-neutral-400 opacity-0 transition-opacity group-hover:opacity-100 hover:text-red-600",children:(0,r.jsx)(et.A,{className:"size-3.5"})})]},
e.id))})]})]})}let eZ=[{id:"fit",icon:eO.A,label:"Fit available space"},
{id:"desktop",icon:eP.A,label:"Desktop"},
{id:"tablet",icon:eR.A,label:"Tablet"},
{id:"mobile",icon:e_.A,label:"Mobile"}];
function e0({onExport:e}){let{composition:t,dispatch:n,canUndo:s,canRedo:l,isDirty:i,viewport:o,setViewport:c,textEditing:d,setTextEditing:u,persistenceAvailable:x,save:m}=U(),{resolvedTheme:p,setTheme:h}=(0,eG.D)(),[b,f]=(0,a.useState)(!1),v=t.sections.length;
return(0,r.jsxs)("header",{className:"flex shrink-0 flex-col gap-1.5 border-b border-neutral-200 bg-white px-3 py-2 lg:h-14 lg:flex-row lg:items-center lg:gap-2 lg:px-8 lg:py-0 dark:border-neutral-800 dark:bg-neutral-950",children:[(0,r.jsxs)("div",{className:"flex w-full min-w-0 items-center gap-2 lg:contents",children:[(0,r.jsx)(eQ,{}),(0,r.jsx)(eY.qR,{className:"hidden shrink-0 lg:inline-flex"}),(0,r.jsx)("div",{className:"min-w-0 flex-1",children:b?(0,r.jsx)(eh.p,{autoFocus:!0,defaultValue:t.meta.name,onBlur:e=>{n({type:"RENAME",name:e.target.value.trim()||"Untitled landing page"}),f(!1)},
onKeyDown:e=>{"Enter"===e.key&&e.currentTarget.blur(),"Escape"===e.key&&f(!1)},
className:"h-8 max-w-xs text-sm","aria-label":"Page name"}):(0,r.jsxs)("button",{type:"button",onClick:()=>f(!0),title:t.meta.name,className:"flex w-full min-w-0 max-w-full cursor-pointer items-baseline gap-2 rounded px-1.5 py-1 text-left transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-900",children:[(0,r.jsx)("span",{className:"min-w-0 truncate text-sm font-medium text-neutral-900 dark:text-white",children:t.meta.name}),(0,r.jsxs)("span",{className:"hidden shrink-0 text-xs text-neutral-400 sm:inline",children:[v," section",1===v?"":"s"]})]})}),(0,r.jsx)(e2,{dirty:i,available:x}),(0,r.jsx)(eH.$,{size:"sm",onClick:e,disabled:0===v,className:"shrink-0 lg:order-last lg:ml-1",children:"Export"})]}),(0,r.jsxs)("div",{className:"flex w-full min-w-0 items-center justify-between gap-1 overflow-x-auto lg:contents",children:[(0,r.jsx)("div",{className:"mx-1 hidden h-6 w-px shrink-0 bg-neutral-200 lg:block dark:bg-neutral-800"}),(0,r.jsx)(e1,{label:"Undo",shortcut:"⌘Z",disabled:!s,onClick:()=>n({type:"UNDO"}),children:(0,r.jsx)(eM.A,{className:"size-4"})}),(0,r.jsx)(e1,{label:"Redo",shortcut:"⇧⌘Z",disabled:!l,onClick:()=>n({type:"REDO"}),children:(0,r.jsx)(eL.A,{className:"size-4"})}),(0,r.jsx)("div",{className:"mx-1 h-6 w-px shrink-0 bg-neutral-200 dark:bg-neutral-800"}),(0,r.jsx)("div",{className:"flex shrink-0 items-center rounded-lg bg-neutral-100 p-0.5 dark:bg-neutral-900",children:eZ.map(({id:e,icon:t,label:n})=>(0,r.jsx)("button",{type:"button",title:n,"aria-label":n,"aria-pressed":o===e,onClick:()=>c(e),className:(0,g.cn)("flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors",o===e?"bg-white text-neutral-900 shadow-sm dark:bg-neutral-700 dark:text-white":"text-neutral-500 hover:text-neutral-900 dark:hover:text-white"),children:(0,r.jsx)(t,{className:"size-4"})},
e))}),(0,r.jsx)("span",{className:"hidden shrink-0 text-[11px] tabular-nums text-neutral-500 lg:inline",children:$[o]?`${$[o]} px`:"Auto"}),(0,r.jsx)(e1,{label:"Open full preview in a new tab",disabled:0===v,onClick:()=>{m({silent:!0}),window.open(`/builder/preview?draft=${encodeURIComponent(t.id)}`,"_blank","noopener,noreferrer")},
children:(0,r.jsx)(e$.A,{className:"size-4"})}),(0,r.jsx)(e1,{label:d?"Exit text editing":"Edit text",active:d,onClick:()=>u(!d),children:(0,r.jsx)(eB.A,{className:"size-4"})}),(0,r.jsxs)(e1,{label:"Toggle theme",onClick:()=>h("dark"===p?"light":"dark"),children:[(0,r.jsx)(eU.A,{className:"hidden size-4 dark:block"}),(0,r.jsx)(eq.A,{className:"size-4 dark:hidden"})]})]})]})}function e1({label:e,shortcut:t,disabled:n,active:a,onClick:s,children:l}){return(0,r.jsx)("button",{type:"button",title:t?`${e} (${t})`:e,"aria-label":e,"aria-pressed":a,disabled:n,onClick:s,className:(0,g.cn)("flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors disabled:cursor-not-allowed disabled:opacity-30",a?"bg-violet-100 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300":"text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-white"),children:l})}function e2({dirty:e,available:t}){return t?(0,r.jsx)("span",{className:"flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs text-neutral-500",children:e?(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(eK.A,{className:"size-3.5 animate-spin"}),"Saving"]}):(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(eV.A,{className:"size-3.5"}),"Saved"]})}):(0,r.jsxs)("span",{title:"Your browser is blocking local storage, so drafts cannot be saved.",className:"flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs text-amber-600 dark:text-amber-500",children:[(0,r.jsx)(eF.A,{className:"size-3.5"}),"Not saving"]})}var e5=n(98790),e4=n(65953),e3=n(27451),e9=n(15825);
async function e7(e,t){let{zip:r}=await n.e(17193).then(n.bind(n,17193)),a=new TextEncoder,s=e.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"landing-page",l={};
for(let e of t)l[`${s}/${e.path}`]="base64"===e.encoding?function(e){let t=atob(e),n=new Uint8Array(t.length);
for(let e=0;
e<t.length;
e+=1)n[e]=t.charCodeAt(e);
return n}(e.contents):a.encode(e.contents);
let i=await new Promise((e,t)=>{r(l,{level:6},
(n,r)=>n?t(n):e(r))}),o=new ArrayBuffer(i.byteLength);
new Uint8Array(o).set(i);
let c=new Blob([o],{type:"application/zip"}),d=URL.createObjectURL(c),u=document.createElement("a");
u.href=d,u.download=`${s}.zip`,document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>URL.revokeObjectURL(d),1e3)}function e6({open:e,onOpenChange:t}){let{composition:n}=U(),[s,l]=(0,a.useState)(null),[i,o]=(0,a.useState)("idle"),[c,d]=(0,a.useState)(null),[u,x]=(0,a.useState)(!1),m=(0,a.useCallback)(async()=>{o("loading"),d(null);
try{let e=await fetch("/api/builder/export",{method:"POST",headers:{"Content-Type":"application/json"},
body:JSON.stringify({composition:n})}),t=await e.json();
if(!e.ok){d(t.error??"Export failed"),o("error");
return}l(t),o("idle")}catch{d("Could not reach the server. Check your connection."),o("error")}},
[n]);
(0,a.useEffect)(()=>{e?m():l(null)},
[e,m]);
let p=async()=>{if(s){x(!0);
try{await e7(s.name,s.files),b.oR.success("Project downloaded")}catch{b.oR.error("Could not create the zip file")}finally{x(!1)}}};
return(0,r.jsx)(h.cj,{open:e,onOpenChange:t,children:(0,r.jsxs)(h.h,{side:"right",className:"flex w-full flex-col gap-0 p-0 sm:max-w-2xl",children:[(0,r.jsxs)(h.Fm,{className:"border-b border-neutral-200 dark:border-neutral-800",children:[(0,r.jsxs)(h.qp,{children:["Export ",n.meta.name]}),(0,r.jsxs)(h.Qs,{children:[n.sections.filter(e=>!e.hidden).length," sections \xb7 ready to run"]})]}),"loading"===i&&(0,r.jsxs)("div",{className:"flex flex-1 items-center justify-center gap-2 text-sm text-neutral-500",children:[(0,r.jsx)(eK.A,{className:"size-4 animate-spin"}),"Generating your project…"]}),"error"===i&&(0,r.jsxs)("div",{className:"flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center",children:[(0,r.jsx)(e5.A,{className:"size-8 text-amber-500"}),(0,r.jsx)("p",{className:"text-sm text-neutral-600 dark:text-neutral-400",children:c}),(0,r.jsx)(eH.$,{variant:"outline",size:"sm",onClick:m,children:"Try again"})]}),s&&"idle"===i&&(0,r.jsxs)(e9.tU,{defaultValue:"project",className:"flex min-h-0 flex-1 flex-col gap-0",children:[(0,r.jsxs)(e9.j7,{className:"mx-4 mt-4 w-auto self-start",children:[(0,r.jsx)(e9.Xi,{value:"project",children:"Project"}),(0,r.jsx)(e9.Xi,{value:"existing",children:"Existing project"}),(0,r.jsx)(e9.Xi,{value:"files",children:"Files"}),(0,r.jsx)(e9.Xi,{value:"agent",children:"AI prompt"})]}),s.warnings.length>0&&(0,r.jsxs)("div",{className:"mx-4 mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3 dark:border-amber-900 dark:bg-amber-950/30",children:[(0,r.jsxs)("p",{className:"flex items-center gap-1.5 text-xs font-medium text-amber-900 dark:text-amber-300",children:[(0,r.jsx)(e5.A,{className:"size-3.5"}),s.warnings.length," warning",1===s.warnings.length?"":"s"]}),(0,r.jsx)("ul",{className:"mt-1.5 space-y-1",children:s.warnings.map((e,t)=>(0,r.jsxs)("li",{className:"text-xs text-amber-800 dark:text-amber-400",children:[(0,r.jsx)("span",{className:"font-mono",children:e.slug}),": ",e.message]},
t))})]}),(0,r.jsx)(e9.av,{value:"project",className:"scrollbar-thin min-h-0 flex-1 overflow-y-auto p-4",children:(0,r.jsxs)("div",{className:"space-y-4",children:[(0,r.jsx)("p",{className:"text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"A complete Next.js project: every block, every asset, the right dependencies, and configuration. Unzip, install, run."}),(0,r.jsx)("pre",{className:"overflow-x-auto rounded-lg bg-neutral-100 p-3 font-mono text-xs text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200",children:`npm install
npm run dev`}),(0,r.jsxs)(eH.$,{onClick:p,disabled:u,className:"w-full",children:[u?(0,r.jsx)(eK.A,{className:"size-4 animate-spin"}):(0,r.jsx)(e4.A,{className:"size-4"}),"Download project (",s.files.length," files)"]}),(0,r.jsxs)("div",{className:"rounded-lg border border-neutral-200 dark:border-neutral-800",children:[(0,r.jsx)("p",{className:"border-b border-neutral-200 px-3 py-2 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:text-neutral-300",children:"Included"}),(0,r.jsx)("ul",{className:"scrollbar-thin max-h-60 overflow-y-auto p-2",children:s.files.map(e=>(0,r.jsx)("li",{className:"px-1 py-0.5 font-mono text-xs text-neutral-600 dark:text-neutral-400",children:e.path},
e.path))})]})]})}),(0,r.jsxs)(e9.av,{value:"existing",className:"scrollbar-thin min-h-0 flex-1 overflow-y-auto p-4",children:[(0,r.jsx)(e8,{label:"Copy instructions",text:s.integrationGuide}),(0,r.jsx)("pre",{className:"mt-3 overflow-x-auto rounded-lg bg-neutral-100 p-4 text-xs leading-relaxed whitespace-pre-wrap text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200",children:s.integrationGuide})]}),(0,r.jsx)(e9.av,{value:"files",className:"scrollbar-thin min-h-0 flex-1 overflow-y-auto p-4",children:(0,r.jsx)(te,{files:s.files})}),(0,r.jsxs)(e9.av,{value:"agent",className:"scrollbar-thin min-h-0 flex-1 overflow-y-auto p-4",children:[(0,r.jsx)("p",{className:"mb-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Paste this into Claude Code, Cursor, Copilot or any coding agent. It contains the full source plus instructions to harmonize the sections into one cohesive design without replacing them."}),(0,r.jsx)(e8,{label:"Copy prompt",text:s.agentPrompt}),(0,r.jsx)("pre",{className:"mt-3 overflow-x-auto rounded-lg bg-neutral-100 p-4 text-xs leading-relaxed whitespace-pre-wrap text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200",children:s.agentPrompt})]})]})]})})}function e8({label:e,text:t}){let[n,s]=(0,a.useState)(!1);
return(0,r.jsxs)(eH.$,{variant:"outline",size:"sm",className:"w-full",onClick:async()=>{await navigator.clipboard.writeText(t),s(!0),setTimeout(()=>s(!1),2e3)},
children:[n?(0,r.jsx)(eV.A,{className:"size-4"}):(0,r.jsx)(Z.A,{className:"size-4"}),n?"Copied":e]})}function te({files:e}){let[t,n]=(0,a.useState)(e[0]?.path??null),s=e.find(e=>e.path===t);
return(0,r.jsxs)("div",{className:"space-y-3",children:[(0,r.jsx)("div",{className:"flex flex-wrap gap-1.5",children:e.filter(e=>"base64"!==e.encoding).map(e=>(0,r.jsx)("button",{type:"button",onClick:()=>n(e.path),className:(0,g.cn)("cursor-pointer rounded-md px-2 py-1 font-mono text-xs transition-colors",t===e.path?"bg-neutral-900 text-white dark:bg-white dark:text-neutral-900":"bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800"),children:e.path},
e.path))}),s&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)("div",{className:"flex items-center gap-2",children:[(0,r.jsx)(e3.A,{className:"size-4 shrink-0 text-neutral-400"}),(0,r.jsx)("span",{className:"flex-1 truncate font-mono text-xs text-neutral-600 dark:text-neutral-400",children:s.path}),(0,r.jsx)(tt,{text:s.contents})]}),(0,r.jsx)("pre",{className:"scrollbar-thin max-h-[50vh] overflow-auto rounded-lg bg-neutral-100 p-4 font-mono text-xs leading-relaxed text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200",children:s.contents})]})]})}function tt({text:e}){let[t,n]=(0,a.useState)(!1);
return(0,r.jsx)("button",{type:"button","aria-label":"Copy file contents",onClick:async()=>{await navigator.clipboard.writeText(e),n(!0),setTimeout(()=>n(!1),2e3)},
className:"flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-white",children:t?(0,r.jsx)(eV.A,{className:"size-4"}):(0,r.jsx)(Z.A,{className:"size-4"})})}let tn=new Map(p.sg.map(e=>[e.slug,e]));
function tr(){return(0,r.jsx)(q,{children:(0,r.jsx)(er,{children:(0,r.jsx)(ta,{})})})}function ta(){let{composition:e,dispatch:t,panels:n,togglePanel:p,setPanel:b,state:f}=U(),v=e.sections.find(e=>e.instanceId===f.selectedInstanceId&&e.bento),[y,j]=(0,a.useState)(null),[N,k]=(0,a.useState)(!1),{indexRef:w}=ea(),E=e.sections.length,C=(0,s.FR)((0,s.MS)(s.AN,{activationConstraint:{distance:4}}),(0,s.MS)(s.uN,{coordinateGetter:l.JR}));
return(0,r.jsxs)(s.Mp,{sensors:C,collisionDetection:s.fp,onDragStart:t=>{let n=t.active.data.current;
if(n?.type==="library-bento")j(G);
else if(n?.type==="library-block")j(tn.get(n.slug)?.name??null);
else if(n?.type==="section"){let t=e.sections.find(e=>e.instanceId===n.instanceId);
j(t?H(t):null)}},
onDragEnd:n=>{j(null);
let{active:r,over:a}=n;
if(!a)return;
let s=r.data.current,l=a.data.current;
if(s?.type==="library-bento"){let n=l?.type==="section"?e.sections.findIndex(e=>e.instanceId===l.instanceId):w.current??void 0;
t({type:"ADD_BENTO_SECTION",layout:(0,M.xO)(),index:n}),b("outline",!0);
return}if(s?.type==="library-block")return void t({type:"ADD_SECTION",slug:s.slug,index:l?.type==="section"?e.sections.findIndex(e=>e.instanceId===l.instanceId):w.current??void 0});
if(s?.type==="section"){let n=e.sections.findIndex(e=>e.instanceId===s.instanceId),r=l?.type==="section"?e.sections.findIndex(e=>e.instanceId===l.instanceId):null!==w.current?w.current-(w.current>n):-1;
-1!==n&&-1!==r&&n!==r&&t({type:"MOVE_SECTION",from:n,to:r})}},
onDragCancel:()=>j(null),children:[(0,r.jsxs)("div",{className:"flex h-[calc(100dvh-var(--nav-height,73px))] w-full flex-col overflow-hidden bg-neutral-50 select-none [&_input]:select-text [&_textarea]:select-text dark:bg-neutral-950",children:[(0,r.jsx)(e0,{onExport:()=>k(!0)}),(0,r.jsxs)("div",{className:"flex min-h-0 flex-1",children:[(0,r.jsxs)("aside",{className:(0,g.cn)("relative hidden shrink-0 overflow-hidden border-r border-neutral-200 bg-white transition-[width] duration-200 ease-out lg:block dark:border-neutral-800 dark:bg-neutral-950",n.library?"w-72":"w-10"),children:[(0,r.jsx)("div",{inert:!n.library,className:(0,g.cn)("absolute inset-y-0 left-0 w-72 transition-opacity duration-150",n.library?"opacity-100":"opacity-0"),children:(0,r.jsx)(ef,{action:(0,r.jsx)(eT,{label:"Collapse block library",shortcut:"⌘\\",onClick:()=>p("library"),children:(0,r.jsx)(i.A,{className:"size-4"})})})}),(0,r.jsx)("div",{inert:n.library,className:(0,g.cn)("absolute inset-y-0 left-0 transition-opacity duration-150",n.library?"opacity-0":"opacity-100 delay-75"),children:(0,r.jsx)(eD,{label:"Blocks",action:"Show block library",shortcut:"⌘\\",onExpand:()=>p("library"),children:(0,r.jsx)(o.A,{className:"size-4"})})})]}),(0,r.jsx)("main",{className:"min-w-0 flex-1",children:(0,r.jsx)(ec,{})}),(0,r.jsxs)("aside",{className:(0,g.cn)("relative hidden shrink-0 overflow-hidden border-l border-neutral-200 bg-white transition-[width] duration-200 ease-out xl:block dark:border-neutral-800 dark:bg-neutral-950",n.outline?"w-64":"w-10"),children:[(0,r.jsx)("div",{inert:!n.outline,className:(0,g.cn)("absolute inset-y-0 right-0 w-64 transition-opacity duration-150",n.outline?"opacity-100":"opacity-0"),children:v?(0,r.jsx)(ez,{section:v,action:(0,r.jsx)(eT,{label:"Collapse panel",shortcut:"⇧⌘\\",onClick:()=>p("outline"),children:(0,r.jsx)(c.A,{className:"size-4"})})},
v.instanceId):(0,r.jsx)(eC,{action:(0,r.jsx)(eT,{label:"Collapse page outline",shortcut:"⇧⌘\\",onClick:()=>p("outline"),children:(0,r.jsx)(c.A,{className:"size-4"})})})}),(0,r.jsx)("div",{inert:n.outline,className:(0,g.cn)("absolute inset-y-0 right-0 transition-opacity duration-150",n.outline?"opacity-0":"opacity-100 delay-75"),children:(0,r.jsx)(eD,{label:"Outline",action:"Show page outline",shortcut:"⇧⌘\\",onExpand:()=>p("outline"),badge:E>0?(0,r.jsx)("span",{className:"text-[11px] tabular-nums text-neutral-400",children:E}):void 0,children:(0,r.jsx)(d.A,{className:"size-4"})})})]})]}),(0,r.jsxs)("div",{className:"flex items-center justify-center gap-2 border-t border-neutral-200 bg-white p-2 xl:hidden dark:border-neutral-800 dark:bg-neutral-950",children:[(0,r.jsxs)(h.cj,{children:[(0,r.jsxs)(h.CG,{className:"flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-neutral-100 px-4 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-200 lg:hidden dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800",children:[(0,r.jsx)(u.A,{className:"h-4 w-4"}),"Add section"]}),(0,r.jsxs)(h.h,{side:"left",showClose:!1,className:"w-[min(22rem,90vw)] gap-0 p-0",children:[(0,r.jsx)(h.Fm,{className:"sr-only",children:(0,r.jsx)(h.qp,{children:"Block library"})}),(0,r.jsx)(ef,{action:(0,r.jsx)(h.kN,{asChild:!0,children:(0,r.jsx)(eT,{label:"Close block library",children:(0,r.jsx)(x.A,{className:"size-4"})})})})]})]}),(0,r.jsxs)(h.cj,{children:[(0,r.jsxs)(h.CG,{className:"flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg bg-neutral-100 px-4 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-200 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800",children:[(0,r.jsx)(m.A,{className:"h-4 w-4"}),"Outline"]}),(0,r.jsxs)(h.h,{side:"right",showClose:!1,className:"w-[min(20rem,90vw)] gap-0 p-0",children:[(0,r.jsx)(h.Fm,{className:"sr-only",children:(0,r.jsx)(h.qp,{children:"Page outline"})}),v?(0,r.jsx)(ez,{section:v,action:(0,r.jsx)(h.kN,{asChild:!0,children:(0,r.jsx)(eT,{label:"Close panel",children:(0,r.jsx)(x.A,{className:"size-4"})})})},
v.instanceId):(0,r.jsx)(eC,{action:(0,r.jsx)(h.kN,{asChild:!0,children:(0,r.jsx)(eT,{label:"Close page outline",children:(0,r.jsx)(x.A,{className:"size-4"})})})})]})]})]})]}),(0,r.jsx)(s.Hd,{dropAnimation:null,children:y&&(0,r.jsx)("div",{className:"pointer-events-none rounded-lg bg-violet-600 px-3 py-2 text-xs font-medium text-white shadow-xl",children:y})}),(0,r.jsx)(e6,{open:N,onOpenChange:k})]})}},
