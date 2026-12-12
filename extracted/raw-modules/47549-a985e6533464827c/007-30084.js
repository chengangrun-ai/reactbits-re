30084:(e,t,o)=>{
o.d(t,{
I:()=>w
});
let i=new Set(["dark","light","block-scale-preview","rb-theme-scope"]),s=Math.random().toString(36).slice(2,10),a=null,r=0,n=new Set,c=!1;
function l(e){
let t=0x811c9dc5,o=`${
s
}:${
e
}`;
for(let e=0;
e<o.length;
e++)t^=o.charCodeAt(e),t=Math.imul(t,0x1000193);
return`rb${
(t>>>0).toString(36)
}`
}let d=new Set([" ","	","\n",",",">","+","~",":",".","#","[","]","(",")","{
","
}","*","|","=",'"',"'","!","/"]);
function g(e){
let t=[],o=!1,i=null;
for(let s=0;
s<e.length;
s++){
let a=e[s];
if(i){
"\\"===a?s+=1:a===i&&(i=null);
continue
}if('"'===a||"'"===a){
i=a;
continue
}if("["===a){
o=!0;
continue
}if("]"===a){
o=!1;
continue
}if(o||"."!==a)continue;
let r=s+1,n="";
for(;
r<e.length;
){
let t=e[r];
if("\\"===t){
let t=/^\\([0-9a-fA-F]{
1,6
})[ \t\n]?/.exec(e.slice(r));
if(t){
n+=t[0],r+=t[0].length;
continue
}n+=e.slice(r,r+2),r+=2;
continue
}if(d.has(t))break;
n+=t,r+=1
}n&&t.push({
start:s,end:r,token:function(e){
let t="";
for(let o=0;
o<e.length;
o++){
let i=e[o];
if("\\"!==i){
t+=i;
continue
}let s=e.slice(o+1),a=/^([0-9a-fA-F]{
1,6
})[ \t\n]?/.exec(s);
if(a){
t+=String.fromCodePoint(parseInt(a[1],16)),o+=a[0].length;
continue
}o+1<e.length&&(t+=e[o+1],o+=1)
}return t
}(n)
}),s=r-1
}return t
}function u(e){
return"undefined"!=typeof CSSMediaRule&&e instanceof CSSMediaRule?`@media ${
e.conditionText
}`:"undefined"!=typeof CSSSupportsRule&&e instanceof CSSSupportsRule?`@supports ${
e.conditionText
}`:"undefined"!=typeof CSSContainerRule&&e instanceof CSSContainerRule?`@container ${
e.conditionText
}`:"undefined"!=typeof CSSLayerBlockRule&&e instanceof CSSLayerBlockRule?`@layer ${
e.name
}`:null
}function m(e){
return"undefined"!=typeof CSSStyleRule&&e instanceof CSSStyleRule
}function h(){
if(!function(){
if(c||"undefined"==typeof document)return;
c=!0;
let e=()=>{
for(let e of(a=null,n))e()
},t=e=>"STYLE"===e.nodeName||"LINK"===e.nodeName&&"stylesheet"===e.rel;
new MutationObserver(o=>{
for(let i of o)if("childList"!==i.type||[...i.addedNodes,...i.removedNodes].some(t))return void e()
}).observe(document.head,{
childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["href"]
}),document.addEventListener("load",t=>{
t.target?.nodeName==="LINK"&&e()
},!0)
}(),a)return a;
let e=new Map,t={
value:r
};
for(let o of Array.from(document.styleSheets)){
let i=null;
try{
i=o.cssRules
}catch{
continue
}i&&function e(t,o,i,s){
for(let a=0;
a<t.length;
a++){
let r=t[a],n=u(r);
if(null!==n){
r.cssRules&&e(r.cssRules,[...o,n],i,s);
continue
}if(!m(r))continue;
let c=new Set;
if(!function e(t,o){
if(m(t))for(let e of g(t.selectorText))o.add(e.token);
let i=t.cssRules;
if(i)for(let t=0;
t<i.length;
t++)e(i[t],o)
}(r,c),0===c.size)continue;
let l={
order:s.value++,chain:o,rule:r
};
for(let e of c){
let t=i.get(e);
t?t.push(l):i.set(e,[l])
}
}
}(i,[],e,t)
}return r=t.value,a=e,e
}let p=new WeakMap;
function w(e,t){
let o=function(e){
let t=p.get(e);
if(t)return t;
let o={
mapping:new Map,usedNames:new Set,emittedRules:new Map,styleEl:null,emittedOrders:[]
};
return p.set(e,o),o
}(e),{
mapping:s,usedNames:a,emittedRules:r
}=o,c=new WeakMap,d=[],w=!1,x=new Set;
function y(){
if(w)return;
let e=h();
for(let t of Array.from(s.keys())){
let o=e.get(t);
o&&(x.delete(t),d.push(...o))
}b()
}function b(){
if(0===d.length)return;
let t=[];
for(let e of d){
let o=function e(t,o){
if(m(t)){
let i=t.style.cssText,s=t.cssRules;
if(s)for(let t=0;
t<s.length;
t++)i+=e(s[t],o);
return`${
function(e,t){
let o=g(e),i="",s=0;
for(let a of o){
let o=t.get(a.token);
o&&(i+=e.slice(s,a.start+1)+o,s=a.end)
}return i+e.slice(s)
}(t.selectorText,o)
}{
${
i
}
}`
}let i=u(t);
if(null!==i){
let s=t.cssRules,a="";
if(s)for(let t=0;
t<s.length;
t++)a+=e(s[t],o);
return`${
i
}{
${
a
}
}`
}return t.cssText
}(e.rule,s);
r.get(e.order)!==o&&(r.set(e.order,o),t.push({
entry:e,serialized:o
}))
}if(d=[],0===t.length)return;
let i=function(){
if(o.styleEl&&o.styleEl.isConnected)return o.styleEl;
let t=e.createElement("style");
return t.setAttribute("data-preview-obfuscation",""),e.head.appendChild(t),o.styleEl=t,t
}().sheet;
if(i)for(let{
entry:e,serialized:s
}of t){
if(s===e.rule.cssText)continue;
let t=function(e,t){
let o=t;
for(let t=e.length-1;
t>=0;
t--)o=`${
e[t]
}{
${
o
}
}`;
return o
}(e.chain,s),a=function(e,t){
let o=0,i=e.length;
for(;
o<i;
){
let s=o+i>>1;
e[s]<=t?o=s+1:i=s
}return o
}(o.emittedOrders,e.order);
try{
i.insertRule(t,a),o.emittedOrders.splice(a,0,e.order)
}catch{

}
}
}function f(e){
let t=e.getAttribute("class");
if(t)for(let e of t.split(/\s+/))!e||i.has(e)||s.has(e)||a.has(e)||function(e){
if(s.get(e))return;
let t=l(e),o=0;
for(;
a.has(t);
)o+=1,t=`${
l(e)
}x${
o.toString(36)
}`;
a.add(t),s.set(e,t);
let i=h().get(e);
i?d.push(...i):x.add(e)
}(e)
}function N(e){
let t=e.getAttribute("class");
if(!t||c.get(e)===t)return;
let o=t.split(/\s+/).filter(Boolean).map(e=>i.has(e)?e:s.get(e)??e).join(" ");
o!==t&&e.setAttribute("class",o),c.set(e,o)
}function v(e){
f(e);
let t=e.querySelectorAll("[class]");
for(let e of Array.from(t))f(e);
for(let o of(b(),N(e),Array.from(t)))N(o)
}n.add(y);
let F=new MutationObserver(e=>{
if(!w)try{
for(let t of e){
if("attributes"===t.type){
let e=t.target;
if(1!==e.nodeType)continue;
f(e),b(),N(e);
continue
}for(let e of Array.from(t.addedNodes))1===e.nodeType&&v(e)
}
}catch{

}
});
try{
v(t),F.observe(t,{
subtree:!0,childList:!0,attributes:!0,attributeFilter:["class"]
})
}catch{
F.disconnect(),w=!0,n.delete(y)
}return{
disconnect:()=>{
w=!0,F.disconnect(),n.delete(y)
}
}
}
},