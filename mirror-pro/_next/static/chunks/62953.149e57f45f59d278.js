"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[1149,2578,14483,19110,23530,24959,36864,47340,62953,69721,80197,92102,96729],{1604:(e,t,a)=>{a.d(t,{A:()=>n});var i=a(12115);let s=e=>{let t=e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,a)=>a?a.toUpperCase():t.toLowerCase());return t.charAt(0).toUpperCase()+t.slice(1)},r=(...e)=>e.filter((e,t,a)=>!!e&&""!==e.trim()&&a.indexOf(e)===t).join(" ").trim();var o={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let l=(0,i.forwardRef)(({color:e="currentColor",size:t=24,strokeWidth:a=2,absoluteStrokeWidth:s,className:l="",children:n,iconNode:c,...u},d)=>(0,i.createElement)("svg",{ref:d,...o,width:t,height:t,stroke:e,strokeWidth:s?24*Number(a)/Number(t):a,className:r("lucide",l),...!n&&!(e=>{for(let t in e)if(t.startsWith("aria-")||"role"===t||"title"===t)return!0})(u)&&{"aria-hidden":"true"},...u},[...c.map(([e,t])=>(0,i.createElement)(e,t)),...Array.isArray(n)?n:[n]])),n=(e,t)=>{let a=(0,i.forwardRef)(({className:a,...o},n)=>(0,i.createElement)(l,{ref:n,iconNode:t,className:r(`lucide-${s(e).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${e}`,a),...o}));return a.displayName=s(e),a}},19370:(e,t,a)=>{a.d(t,{EJ:()=>m});var i=a(12115),s=a(24030),r=a(17476),o=a(31614),l=a(17119),n=a(60297);let c=`#version 300 es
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

${n.ES}
${n.ZB}
${n.V2}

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
`;var u=a(95155);let d={name:"Default",params:{...o.J7,scale:.8,speed:1,frame:0,colorBack:"#909090",colorHighlight:"#ffffff",highlights:.07,layering:.5,edges:.8,waves:.3,caustic:.1,size:1}};o.J7,o.J7,o.J7;let m=(0,i.memo)(function({speed:e=d.params.speed,frame:t=d.params.frame,colorBack:a=d.params.colorBack,colorHighlight:i=d.params.colorHighlight,image:r="",highlights:n=d.params.highlights,layering:m=d.params.layering,waves:h=d.params.waves,edges:g=d.params.edges,caustic:f=d.params.caustic,effectScale:p,size:x=void 0===p?d.params.size:10/9/p-1/9,fit:v=d.params.fit,scale:w=d.params.scale,rotation:b=d.params.rotation,originX:_=d.params.originX,originY:k=d.params.originY,offsetX:y=d.params.offsetX,offsetY:N=d.params.offsetY,worldWidth:j=d.params.worldWidth,worldHeight:U=d.params.worldHeight,...V}){let C={u_image:r,u_colorBack:(0,l.G)(a),u_colorHighlight:(0,l.G)(i),u_highlights:n,u_layering:m,u_waves:h,u_edges:g,u_caustic:f,u_size:x,u_fit:o.Tk[v],u_rotation:b,u_scale:w,u_offsetX:y,u_offsetY:N,u_originX:_,u_originY:k,u_worldWidth:j,u_worldHeight:U};return(0,u.jsx)(s.f,{...V,speed:e,frame:t,fragmentShader:c,mipmaps:["u_image"],uniforms:C})},r.q)},39773:(e,t,a)=>{a.d(t,{A:()=>i});let i=(0,a(1604).A)("waves",[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]])},80197:(e,t,a)=>{a.d(t,{A:()=>i});let i=(0,a(1604).A)("arrow-right",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]])},85334:(e,t,a)=>{a.r(t),a.d(t,{Hero23:()=>g,default:()=>f});var i=a(95155),s=a(39773),r=a(80197),o=a(50969),l=a(39551),n=a(12115),c=a(19370);let u={hidden:{},show:{transition:{staggerChildren:.09,delayChildren:.06}}},d={hidden:{opacity:0,y:20},show:{opacity:1,y:0,transition:{duration:.7,ease:[.22,1,.36,1]}}},m={hidden:{opacity:0,y:26,filter:"blur(10px)"},show:{opacity:1,y:0,filter:"blur(0px)",transition:{duration:.85,ease:[.22,1,.36,1]}}},h={hidden:{opacity:0,y:40,scale:.98},show:{opacity:1,y:0,scale:1,transition:{duration:.95,ease:[.22,1,.36,1]}}};function g(){let e=function(){let[e,t]=(0,n.useState)(!0);return(0,n.useEffect)(()=>{let e=window.matchMedia("(prefers-color-scheme: dark)"),a=()=>{let a;return t(!!(a=document.documentElement.classList).contains("dark")||!a.contains("light")&&e.matches)};a();let i=new MutationObserver(a);return i.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),e.addEventListener("change",a),()=>{i.disconnect(),e.removeEventListener("change",a)}},[]),e}(),t=(0,o.I)(),a=e?{colorBack:"#0e2a5e",colorHighlight:"#6fb8ff"}:{colorBack:"#1f5fd0",colorHighlight:"#bfeeff"};return(0,i.jsx)("section",{className:"relative flex min-h-screen w-full items-start overflow-hidden bg-white px-4 py-16 dark:bg-neutral-950 sm:px-6 sm:py-20 lg:items-center lg:px-8",children:(0,i.jsxs)("div",{className:"relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center",children:[(0,i.jsxs)(l.P.div,{variants:u,initial:"hidden",whileInView:"show",viewport:{once:!0,margin:"-80px"},className:"flex flex-col items-center text-center",children:[(0,i.jsxs)(l.P.div,{variants:d,className:"inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 shadow-sm dark:border-white/10 dark:bg-white/5 dark:text-neutral-200",children:[(0,i.jsx)(s.A,{className:"h-3.5 w-3.5 text-sky-500 dark:text-sky-300"}),"Fluid, in real time"]}),(0,i.jsxs)(l.P.h1,{variants:m,className:"mt-7 max-w-3xl text-4xl font-medium leading-[1.03] tracking-[-0.04em] text-neutral-950 dark:text-white sm:text-6xl md:text-7xl",children:["Motion that feels",(0,i.jsx)("br",{}),(0,i.jsx)("span",{className:"text-neutral-500 dark:text-neutral-400",children:"like water."})]}),(0,i.jsx)(l.P.p,{variants:d,className:"mt-6 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-lg",children:"Tide is a rendering engine for interfaces that breathe. Ship living surfaces that respond to every scroll, hover, and gesture: at sixty frames a second."}),(0,i.jsxs)(l.P.div,{variants:d,className:"mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row",children:[(0,i.jsxs)("button",{className:"inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:ring-offset-neutral-950 sm:w-auto sm:px-8 sm:py-3.5 sm:text-base",children:["Explore the engine",(0,i.jsx)(r.A,{className:"ml-2 h-4 w-4"})]}),(0,i.jsx)("button",{className:"inline-flex w-full cursor-pointer items-center justify-center rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-medium text-neutral-900 transition-colors duration-200 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:focus-visible:ring-offset-neutral-950 sm:w-auto sm:px-8 sm:py-3.5 sm:text-base",children:"Watch the reel"})]})]}),(0,i.jsx)(l.P.div,{variants:h,initial:"hidden",whileInView:"show",viewport:{once:!0,margin:"-60px"},className:"relative mt-14 w-full sm:mt-16",children:(0,i.jsxs)("div",{className:"relative aspect-[16/11] w-full overflow-hidden rounded-[24px] border border-neutral-200 bg-neutral-100 shadow-2xl shadow-neutral-950/10 dark:border-white/10 dark:bg-neutral-900 dark:shadow-black/50 sm:aspect-[16/8] lg:aspect-[16/6.5] sm:rounded-[28px]",children:[(0,i.jsx)(c.EJ,{className:"absolute inset-0 h-full w-full",style:{width:"100%",height:"100%"},colorBack:a.colorBack,colorHighlight:a.colorHighlight,highlights:.5,layering:.55,edges:.5,caustic:.45,waves:.5,size:.7,fit:"cover",scale:1.2,speed:.42*!t},e?"dark":"light"),(0,i.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(255,255,255,0.28),rgba(255,255,255,0)_60%)] dark:bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(255,255,255,0.12),rgba(255,255,255,0)_60%)]"}),(0,i.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(4,10,30,0.5),rgba(4,10,30,0)_42%),linear-gradient(to_bottom,rgba(4,10,30,0.32),rgba(4,10,30,0)_30%)]"}),(0,i.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-white/25 dark:ring-white/10 sm:rounded-[28px]"}),(0,i.jsxs)("div",{className:"absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/30 bg-white/20 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md sm:left-6 sm:top-6",children:[(0,i.jsxs)("span",{className:"relative flex h-2 w-2",children:[(0,i.jsx)("span",{className:"absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"}),(0,i.jsx)("span",{className:"relative inline-flex h-2 w-2 rounded-full bg-white"})]}),"Live render"]}),(0,i.jsxs)("div",{className:"absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6",children:[(0,i.jsxs)("div",{className:"flex flex-col",children:[(0,i.jsx)("span",{className:"text-xs font-medium uppercase tracking-[0.18em] text-white/70",children:"Frame rate"}),(0,i.jsx)("span",{className:"mt-0.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl",children:"60 fps"})]}),(0,i.jsx)("div",{className:"flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md",children:"GPU-accelerated \xb7 WebGL"})]})]})})]})})}let f=g}}]);