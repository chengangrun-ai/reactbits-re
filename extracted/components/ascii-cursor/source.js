/**
 * ascii-cursor
 * slug: ascii-cursor
 * Recovered from the public React Bits Pro docs bundle (offline copy).
 */
{
40859:(e,
t,
n)=>{
n.d(t,{
j:()=>a
});
var r=n(12115),
s=n(2253),
i=n(81712);
function a(e,
t,
n){
let a=(0,
i.C)(e=>e.size),
o=(0,
i.C)(e=>e.viewport),
l="number"==typeof e?e:a.width*o.dpr,
u="number"==typeof t?t:a.height*o.dpr,
f=("number"==typeof e?n:e)||{

},{
samples:c=0,
depth:d,...h
}=f,
p=null!=d?d:f.depthBuffer,
m=r.useMemo(()=>{
let e=new s.nWS(l,
u,{
minFilter:s.k6q,
magFilter:s.k6q,
type:s.ix0,...h
});
return p&&(e.depthTexture=new s.VCu(l,
u,
s.RQf)),
e.samples=c,
e
},
[]);
return r.useLayoutEffect(()=>{
m.setSize(l,
u),
c&&(m.samples=c)
},
[c,
m,
l,
u]),
r.useEffect(()=>()=>m.dispose(),
[]),
m
}
},

/* ---- */

44771:(e,
t,
n)=>{
let r;
n.d(t,{
mK:()=>S,
E8:()=>E,
s0:()=>j
});
var s=n(95155),
i=n(12115),
a=n(2253),
o=n(81712),
l=n(90745);
function u(e,
t,
n){
return t in e?Object.defineProperty(e,
t,{
value:n,
enumerable:!0,
configurable:!0,
writable:!0
}):e[t]=n,
e
}new a.I9Y,
new a.I9Y;
function f(e,
t){
if(!(e instanceof t))throw TypeError("Cannot call a class as a function")
}var c=function e(t,
n,
r){
var s=this;
f(this,
e),
u(this,
"dot2",
function(e,
t){
return s.x*e+s.y*t
}),
u(this,
"dot3",
function(e,
t,
n){
return s.x*e+s.y*t+s.z*n
}),
this.x=t,
this.y=n,
this.z=r
},
d=[new c(1,1,0),
new c(-1,1,0),
new c(1,-1,0),
new c(-1,-1,0),
new c(1,0,1),
new c(-1,0,1),
new c(1,0,-1),
new c(-1,0,-1),
new c(0,1,1),
new c(0,-1,1),
new c(0,1,-1),
new c(0,-1,-1)],
h=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180],
p=Array(512),
m=Array(512),
w=0;
(w=Math.floor(w))<256&&(w|=w<<8);
for(var b,
v=0;
v<256;
v++)b=1&v?h[v]^255&w:h[v]^w>>8&255,
p[v]=p[v+256]=b,
m[v]=m[v+256]=d[b%12];
function y(e){
var t=function(e){
if("number"==typeof e)e=Math.abs(e);
else if("string"==typeof e){
var t=e;
e=0;
for(var n=0;
n<t.length;
n++)e=(e+(n+1)*(t.charCodeAt(n)%96))%0x7fffffff
}return 0===e&&(e=311),
e
}(e);
return function(){
var e=48271*t%0x7fffffff;
return t=e,
e/0x7fffffff
}
}new function e(t){
var n=this;
f(this,
e),
u(this,
"seed",0),
u(this,
"init",
function(e){
n.seed=e,
n.value=y(e)
}),
u(this,
"value",
y(this.seed)),
this.init(t)
}(Math.random());
a.LoY;
n(77870);
let g=(0,
i.createContext)(null),
M=e=>(2&e.getAttributes())==2,
j=(0,
i.memo)((0,
i.forwardRef)(({
children:e,
camera:t,
scene:n,
resolutionScale:r,
enabled:u=!0,
renderPriority:f=1,
autoClear:c=!0,
depthBuffer:d,
enableNormalPass:h,
stencilBuffer:p,
multisampling:m=8,
frameBufferType:w=a.ix0
},
b)=>{
let{
gl:v,
scene:y,
camera:j,
size:x
}=(0,
o.C)(),
P=n||y,
C=t||j,
[S,
E,
k]=(0,
i.useMemo)(()=>{
let e=new l.s0(v,{
depthBuffer:d,
stencilBuffer:p,
multisampling:m,
frameBufferType:w
});
e.addPass(new l.AH(P,
C));
let t=null,
n=null;
return h&&((n=new l.Xe(P,
C)).enabled=!1,
e.addPass(n),
void 0!==r&&((t=new l.SP({
normalBuffer:n.texture,
resolutionScale:r
})).enabled=!1,
e.addPass(t))),
[e,
n,
t]
},
[C,
v,
d,
p,
m,
w,
P,
h,
r]);
(0,
i.useEffect)(()=>S?.setSize(x.width,
x.height),
[S,
x]),(0,
o.D)((e,
t)=>{
if(u){
let e=v.autoClear;
v.autoClear=c,
p&&!c&&v.clearStencil(),
S.render(t),
v.autoClear=e
}
},
u?f:0);
let B=(0,
i.useRef)(null);
(0,
i.useLayoutEffect)(()=>{
let e=[],
t=B.current.__r3f;
if(t&&S){
let n=t.children;
for(let t=0;
t<n.length;
t++){
let r=n[t].object;
if(r instanceof l.Mj){
let s=[r];
if(!M(r)){
let e=null;
for(;
(e=n[t+1]?.object)instanceof l.Mj&&!M(e);
)s.push(e),
t++
}let i=new l.Vu(C,...s);
e.push(i)
}else r instanceof l.oF&&e.push(r)
}for(let t of e)S?.addPass(t);
E&&(E.enabled=!0),
k&&(k.enabled=!0)
}return()=>{
for(let t of e)S?.removePass(t);
E&&(E.enabled=!1),
k&&(k.enabled=!1)
}
},
[S,
e,
C,
E,
k]),(0,
i.useEffect)(()=>{
let e=v.toneMapping;
return v.toneMapping=a.y_p,()=>{
v.toneMapping=e
}
},
[v]);
let L=(0,
i.useMemo)(()=>({
composer:S,
normalPass:E,
downSamplingPass:k,
resolutionScale:r,
camera:C,
scene:P
}),
[S,
E,
k,
r,
C,
P]);
return(0,
i.useImperativeHandle)(b,()=>S,
[S]),(0,
s.jsx)(g.Provider,{
value:L,
children:(0,
s.jsx)("group",{
ref:B,
children:e
})
})
})),
x=0,
P=new WeakMap,
C=(e,
t)=>function({
blendFunction:n=t?.blendFunction,
opacity:r=t?.opacity,...a
}){
let l=P.get(e);
if(!l){
let t=`@react-three/postprocessing/${
e.name
}-${
x++
}`;
(0,
o.e)({
[t]:e
}),
P.set(e,
l=t)
}let u=(0,
o.C)(e=>e.camera),
f=i.useMemo(()=>[...t?.args??[],...a.args??[{
...t,...a
}]],
[JSON.stringify(a)]);
return(0,
s.jsx)(l,{
camera:u,
"blendMode-blendFunction":n,
"blendMode-opacity-value":r,...a,
args:f
})
};
l.Mj;
let S=C(l.bv,{
blendFunction:0
}),
E=C(l.t$);
l.i,
l.hH;
var k=((r=k||{

})[r.Linear=0]="Linear",
r[r.Radial=1]="Radial",
r[r.MirroredLinear=2]="MirroredLinear",
r);
l.Mj,
l.To;
l.Mj;
l.Mj;
l.Mj
},

/* ---- */

90822:(e,
t,
n)=>{
n.d(t,{
b:()=>s
});
var r=n(2253);
function s(e,
t,
n,
s){
var i;
return(i=class extends r.BKk{
constructor(i){
for(const s in super({
vertexShader:t,
fragmentShader:n,...i
}),
e)this.uniforms[s]=new r.nc$(e[s]),
Object.defineProperty(this,
s,{
get(){
return this.uniforms[s].value
},
set(e){
this.uniforms[s].value=e
}
});
this.uniforms=r.LlO.clone(this.uniforms),
null==s||s(this)
}
}).key=r.cj9.generateUUID(),
i
}
},

/* ---- */

94907:(e,
t,
n)=>{
n.d(t,{
o:()=>s
});
var r=n(2253);
class s{
constructor(){
this.isPass=!0,
this.enabled=!0,
this.needsSwap=!0,
this.clear=!1,
this.renderToScreen=!1
}setSize(){

}render(){
console.error("THREE.Pass: .render() must be implemented in derived pass.")
}dispose(){

}
}new r.qUd(-1,1,1,-1,0,1);
class i extends r.LoY{
constructor(){
super(),
this.setAttribute("position",
new r.qtW([-1,3,0,-1,-1,0,3,-1,0],3)),
this.setAttribute("uv",
new r.qtW([0,2,0,0,2,0],2))
}
}new i
}
}]);

/* ---- */

{
55113:(e,
t,
r)=>{
r.r(t),
r.d(t,{
default:()=>g
});
var a=r(95155),
n=r(12115),
o=r(30701),
i=r(56388),
l=r(90761),
u=r(81712),
s=r(3907),
c=r(90822),
d=r(40859),
m=r(44771),
f=r(2253);
let h=(0,
c.b)({
uTime:0,
uMouse:new f.I9Y(0,0),
uPreviousState:null,
uResolution:new f.I9Y(0,0),
uDecay:.02,
uSpeed:0,
uRadius:.05
},`
    varying vec2 vUv;

    void main() {

      vUv = uv;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);

    
}
  `,`
    uniform float uTime;

    uniform vec2 uMouse;

    uniform sampler2D uPreviousState;

    uniform vec2 uResolution;

    uniform float uDecay;

    uniform float uSpeed;

    uniform float uRadius;

    varying vec2 vUv;

    void main() {

      vec2 uv = vUv;

      float prev = texture2D(uPreviousState, uv).r;

      float aspect = uResolution.x / uResolution.y;

      vec2 aspectCorrection = vec2(aspect, 1.0);

      vec2 mouseUV = uMouse;

      float dist = length((uv - mouseUV) * aspectCorrection);

      float radius = uRadius;

      float brush = smoothstep(radius, 0.0, dist);

      float speedFactor = smoothstep(0.0, 0.1, uSpeed);

      brush *= speedFactor;

      float value = max(prev, brush);

      value -= uDecay;

      gl_FragColor = vec4(vec3(max(0.0, value)), 1.0);

    
}
  `),
v=(0,
c.b)({
uSimulationState:null,
uFontTexture:null,
uResolution:new f.I9Y(0,0),
uColor:new f.Q1f(0,1,0),
uBackgroundColor:new f.Q1f(0,0,0),
uCharCount:10,
uGridSize:10,
uEnableFade:!0,
uOpacity:1
},`
    varying vec2 vUv;

    void main() {

      vUv = uv;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);

    
}
  `,`
    uniform sampler2D uSimulationState;

    uniform sampler2D uFontTexture;

    uniform vec2 uResolution;

    uniform vec3 uColor;

    uniform vec3 uBackgroundColor;

    uniform float uCharCount;

    uniform float uGridSize;

    uniform bool uEnableFade;

    uniform float uOpacity;

    varying vec2 vUv;

    float random(vec2 st) {

        return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);

    
}

    void main() {

      vec2 uv = vUv;

      vec2 gridDims = uResolution / uGridSize;

      vec2 cellUV = floor(uv * gridDims) / gridDims;

      float signal = texture2D(uSimulationState, cellUV + (0.5 / gridDims)).r;

      if (signal < 0.01) discard;

      float rnd = random(cellUV);

      float charIndex = floor(rnd * uCharCount);

      vec2 localUV = fract(uv * gridDims);

      vec2 atlasUV = vec2((localUV.x + charIndex) / uCharCount, localUV.y);

      float charMask = texture2D(uFontTexture, atlasUV).a;

      if (random(cellUV + 10.0) > 0.7) {

        charMask = 0.0;

      
}

      float opacity = uEnableFade ? signal : 1.0;

      vec3 finalColor = mix(uBackgroundColor, uColor, charMask);

      gl_FragColor = vec4(finalColor, opacity * uOpacity);

    
}
  `);
(0,
u.e)({
AsciiSimulationMaterial:h,
AsciiDisplayMaterial:v
});
let p=({
simulationScene:e,
characters:t,
size:r,
color:o,
backgroundColor:i,
enableFade:l,
spread:s,
persistence:c,
opacity:h,
enableBloom:v,
bloomStrength:p,
bloomRadius:x,
enableChromaticAberration:g,
chromaticAberrationOffset:b
})=>{
let{
size:C,
viewport:y,
gl:S
}=(0,
u.C)(),
j=(0,
n.useRef)(new f.I9Y(0,0)),
w=(0,
n.useRef)(new f.I9Y(0,0)),
R=(0,
n.useRef)(0),
F=(0,
n.useMemo)(()=>((e,
t=64)=>{
let r=document.createElement("canvas"),
a=r.getContext("2d");
if(!a)return new f.gPd;
let n=e.length;
r.width=n*t,
r.height=t,
a.font=`bold ${
t
}px monospace`,
a.fillStyle="white",
a.textAlign="center",
a.textBaseline="middle";
for(let r=0;
r<n;
r++){
let n=e[r],
o=r*t+t/2,
i=t/2;
a.fillText(n,
o,
i)
}let o=new f.GOR(r);
return o.minFilter=f.hxR,
o.magFilter=f.hxR,
o.needsUpdate=!0,
o
})(t),
[t]);
(0,
n.useEffect)(()=>{
let e=e=>{
let t=S.domElement;
if(t){
let r=t.getBoundingClientRect(),
a=(e.clientX-r.left)/r.width,
n=1-(e.clientY-r.top)/r.height;
j.current.set(a,
n)
}
};
return window.addEventListener("mousemove",
e),()=>window.removeEventListener("mousemove",
e)
},
[S.domElement]);
let k=(0,
d.j)({
minFilter:f.hxR,
magFilter:f.hxR
}),
U=(0,
d.j)({
minFilter:f.hxR,
magFilter:f.hxR
}),
D=(0,
n.useRef)(null),
E=(0,
n.useRef)(null),
M=(0,
n.useRef)(0);
return(0,
u.D)(a=>{
let{
gl:n,
clock:u
}=a,
d=M.current%2==0?k:U,
m=M.current%2==0?U:k;
if(D.current){
D.current.uTime=u.elapsedTime,
D.current.uMouse=j.current,
D.current.uPreviousState=m.texture,
D.current.uResolution=new f.I9Y(C.width,
C.height),
D.current.uRadius=.01*s,
D.current.uDecay=1/Math.max(.1,
c)*.02;
let e=j.current,
t=w.current,
r=e.distanceTo(t);
R.current=f.cj9.lerp(R.current,
r,.1),
D.current.uSpeed=R.current,
w.current.copy(e)
}n.setRenderTarget(d),
n.render(e,
a.camera),
n.setRenderTarget(null),
E.current&&(E.current.uSimulationState=d.texture,
E.current.uFontTexture=F,
E.current.uResolution=new f.I9Y(C.width,
C.height),
E.current.uColor=new f.Q1f(o),
E.current.uBackgroundColor=new f.Q1f(i),
E.current.uCharCount=t.length,
E.current.uGridSize=r,
E.current.uEnableFade=l,
E.current.uOpacity=h),
M.current++
}),(0,
a.jsxs)(a.Fragment,{
children:[(0,
u.o)((0,
a.jsxs)("mesh",{
children:[(0,
a.jsx)("planeGeometry",{
args:[y.width,
y.height]
}),(0,
a.jsx)("asciiSimulationMaterial",{
ref:D
})]
}),
e),(0,
a.jsxs)("mesh",{
children:[(0,
a.jsx)("planeGeometry",{
args:[y.width,
y.height]
}),(0,
a.jsx)("asciiDisplayMaterial",{
ref:E,
transparent:!0
})]
}),(v||g)&&(0,
a.jsxs)(m.s0,{
children:[v?(0,
a.jsx)(m.mK,{
luminanceThreshold:0,
mipmapBlur:!0,
intensity:p,
radius:x
}):(0,
a.jsx)(a.Fragment,{

}),
g?(0,
a.jsx)(m.E8,{
offset:new f.I9Y(b,
b),
radialModulation:!1,
modulationOffset:0
}):(0,
a.jsx)(a.Fragment,{

})]
})]
})
},
x=({
characters:e="✶✤↣⌧✷＄☺☉ϟ▵\uD83D\uDF4F*.;
.",
size:t=40,
color:r="#00ff00",
backgroundColor:o="#000000",
enableFade:i=!1,
spread:l=20,
persistence:u=2,
opacity:c=1,
enableBloom:d=!1,
bloomStrength:m=2,
bloomRadius:h=.4,
enableChromaticAberration:v=!1,
chromaticAberrationOffset:x=.005,
className:g
})=>{
let b=(0,
n.useMemo)(()=>new f.Z58,
[]);
return(0,
a.jsx)("div",{
className:`ascii-cursor-container absolute inset-0 overflow-hidden pointer-events-none z-50 ${
g||""
}`,
children:(0,
a.jsx)(s.Hl,{
orthographic:!0,
camera:{
zoom:1,
position:[0,0,1],
near:.1,
far:1e3
},
gl:{
alpha:!0,
antialias:!1
},
style:{
width:"100%",
height:"100%"
},
children:(0,
a.jsx)(p,{
simulationScene:b,
characters:e,
size:t,
color:r,
backgroundColor:o,
enableFade:i,
spread:l,
persistence:u,
opacity:c,
enableBloom:d,
bloomStrength:m,
bloomRadius:h,
enableChromaticAberration:v,
chromaticAberrationOffset:x
})
})
})
},
g=()=>{
let[e,
t]=(0,
l.I)(),{
resolvedTheme:r
}=(0,
o.D)(),
[u,
s]=(0,
n.useState)(40),
[c,
d]=(0,
n.useState)("#00ff00"),
[m,
f]=(0,
n.useState)(null),
h=(0,
n.useMemo)(()=>null!==m?m:"dark"===r?"#ffffff":"#000000",
[r,
m]),
[v,
p]=(0,
n.useState)("✶✷$☺✦☉∗ϟ▵.;
."),
[g,
b]=(0,
n.useState)(!1),
[C,
y]=(0,
n.useState)(20),
[S,
j]=(0,
n.useState)(2),
[w,
R]=(0,
n.useState)(1),
[F,
k]=(0,
n.useState)(!1),
[U,
D]=(0,
n.useState)(2),
[E,
M]=(0,
n.useState)(.4),
[T,
B]=(0,
n.useState)(!1),
[O,
I]=(0,
n.useState)(.005);
return(0,
a.jsxs)("div",{
children:[(0,
a.jsx)(i.Bg,{

}),(0,
a.jsxs)(i.VX,{
children:[(0,
a.jsxs)(i.Ec,{
children:[(0,
a.jsxs)(i.Ch,{
onRefresh:t,
children:[(0,
a.jsx)("div",{
className:"absolute inset-0 flex items-center justify-center text-4xl font-medium tracking-tighter text-gray-200 select-none pointer-events-none",
children:"MOVE CURSOR"
}),(0,
a.jsx)(x,{
size:u,
color:c,
backgroundColor:h,
characters:v,
enableFade:g,
spread:C,
persistence:S,
opacity:w,
enableBloom:F,
bloomStrength:U,
bloomRadius:E,
enableChromaticAberration:T,
chromaticAberrationOffset:O
},
e)]
}),(0,
a.jsxs)(i.IH,{
children:[(0,
a.jsx)(i.yt,{
title:"Grid Size",
value:u,
min:10,
max:100,
step:1,
onChange:s
}),(0,
a.jsx)(i.yt,{
title:"Spread",
value:C,
min:1,
max:20,
step:1,
onChange:y
}),(0,
a.jsx)(i.yt,{
title:"Persistence",
value:S,
min:.1,
max:5,
step:.1,
onChange:j
}),(0,
a.jsx)(i.yt,{
title:"Opacity",
value:w,
min:0,
max:1,
step:.1,
onChange:R
}),(0,
a.jsx)(i.tl,{
title:"Fade Out",
checked:g,
onChange:b
}),(0,
a.jsx)(i.UD,{
title:"Characters",
value:v,
onChange:p
}),(0,
a.jsx)(i.W7,{
title:"Color",
value:c,
onChange:d
}),(0,
a.jsx)(i.W7,{
title:"Background Color",
value:h,
onChange:f
}),(0,
a.jsx)(i.tl,{
title:"Bloom",
checked:F,
onChange:k
}),
F&&(0,
a.jsxs)(a.Fragment,{
children:[(0,
a.jsx)(i.yt,{
title:"Bloom Strength",
value:U,
min:0,
max:10,
step:.1,
onChange:D
}),(0,
a.jsx)(i.yt,{
title:"Bloom Radius",
value:E,
min:0,
max:1,
step:.01,
onChange:M
})]
}),(0,
a.jsx)(i.tl,{
title:"Chromatic Aberration",
checked:T,
onChange:B
}),
T&&(0,
a.jsx)(i.yt,{
title:"Aberration Offset",
value:O,
min:0,
max:.05,
step:.001,
onChange:I
})]
}),(0,
a.jsx)(i.Ub,{
data:[{
name:"size",
type:"number",
default:"20",
description:"Size of the grid cells in pixels"
},{
name:"color",
type:"string",
default:'"#00ff00"',
description:"Color of the characters"
},{
name:"backgroundColor",
type:"string",
default:'"#000000"',
description:"Background color of the active cells"
},{
name:"enableFade",
type:"boolean",
default:"true",
description:"Whether to fade out the characters or keep them solid"
},{
name:"spread",
type:"number",
default:"5",
description:"Spread of the cursor trail (brush size)"
},{
name:"persistence",
type:"number",
default:"1",
description:"Duration of the trail persistence"
},{
name:"opacity",
type:"number",
default:"1",
description:"Overall opacity of the cursor effect"
},{
name:"enableBloom",
type:"boolean",
default:"false",
description:"Enable bloom effect"
},{
name:"bloomStrength",
type:"number",
default:"2",
description:"Strength of the bloom effect"
},{
name:"bloomRadius",
type:"number",
default:"0.4",
description:"Radius of the bloom effect"
},{
name:"enableChromaticAberration",
type:"boolean",
default:"false",
description:"Enable chromatic aberration effect"
},{
name:"chromaticAberrationOffset",
type:"number",
default:"0.005",
description:"Offset of the chromatic aberration effect"
},{
name:"characters",
type:"string",
default:'" .:-+*=%@#"',
description:"String of characters to use for the cursor trail"
},{
name:"className",
type:"string",
default:'""',
description:"Additional CSS classes for the container"
}]
})]
}),(0,
a.jsx)(i.lT,{
children:(0,
a.jsx)(i.Gv,{

})
})]
})]
})
}
},

/* ---- */

56388:(e,
t,
r)=>{
r.d(t,{
Gv:()=>u.CodeExample,
lT:()=>a.CodeTab,
Bg:()=>s.ComponentHeader,
i8:()=>d.CopyButton,
IH:()=>o.Customize,
gI:()=>h,
Dn:()=>p,
pi:()=>v,
W7:()=>i.PreviewColor,
Ch:()=>n.PreviewContainer,
UD:()=>i.PreviewInput,
bg:()=>i.PreviewSelect,
yt:()=>i.PreviewSlider,
tl:()=>i.PreviewSwitch,
Ec:()=>a.PreviewTab,
Ub:()=>l.PropTable,
VX:()=>a.TabsLayout,
bs:()=>f
});
var a=r(55019);
r(27382);
var n=r(10236),
o=r(69485),
i=r(48543),
l=r(87552);
r(39260);
var u=r(52407),
s=r(79901);
r(24496);
var c=r(95155);
r(66729);
var d=r(28592),
m=r(90650);
let f="rounded-lg border bg-background";
function h({
className:e,
children:t,...r
}){
return(0,
c.jsx)("div",{
className:(0,
m.cn)("rounded-xl border bg-muted/50 p-1",
e),...r,
children:t
})
}function v({
className:e,
children:t,...r
}){
return(0,
c.jsx)("div",{
className:(0,
m.cn)(f,
e),...r,
children:t
})
}function p({
title:e,
description:t,
className:r,
children:a
}){
return(0,
c.jsxs)("section",{
className:r,
children:[(0,
c.jsx)("h2",{
className:"text-xl font-semibold tracking-tight md:text-2xl",
children:e
}),
t&&(0,
c.jsx)("p",{
className:"mt-1.5 text-sm text-muted-foreground",
children:t
}),(0,
c.jsx)("div",{
className:"mt-6",
children:a
})]
})
}
},

/* ---- */

90761:(e,
t,
r)=>{
r.d(t,{
I:()=>n
});
var a=r(12115);
function n(){
let[e,
t]=(0,
a.useState)(0),
r=(0,
a.useCallback)(()=>{
t(e=>e+1)
},
[]);
return(0,
a.useEffect)(()=>{
let e=new MutationObserver(()=>{
r()
});
return e.observe(document.documentElement,{
attributes:!0,
attributeFilter:["class"]
}),()=>{
e.disconnect()
}
},
[r]),
[e,
r]
}
}
}]);
