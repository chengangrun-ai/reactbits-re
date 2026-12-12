"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[1149,2578,3382,14483,19110,23530,24959,36864,47340,69721,80197,92102,96729],{1604:(e,t,r)=>{r.d(t,{A:()=>l});var a=r(12115);let o=e=>{let t=e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,r)=>r?r.toUpperCase():t.toLowerCase());return t.charAt(0).toUpperCase()+t.slice(1)},s=(...e)=>e.filter((e,t,r)=>!!e&&""!==e.trim()&&r.indexOf(e)===t).join(" ").trim();var i={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let n=(0,a.forwardRef)(({color:e="currentColor",size:t=24,strokeWidth:r=2,absoluteStrokeWidth:o,className:n="",children:l,iconNode:c,...d},u)=>(0,a.createElement)("svg",{ref:u,...i,width:t,height:t,stroke:e,strokeWidth:o?24*Number(r)/Number(t):r,className:s("lucide",n),...!l&&!(e=>{for(let t in e)if(t.startsWith("aria-")||"role"===t||"title"===t)return!0})(d)&&{"aria-hidden":"true"},...d},[...c.map(([e,t])=>(0,a.createElement)(e,t)),...Array.isArray(l)?l:[l]])),l=(e,t)=>{let r=(0,a.forwardRef)(({className:r,...i},l)=>(0,a.createElement)(n,{ref:l,iconNode:t,className:s(`lucide-${o(e).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${e}`,r),...i}));return r.displayName=o(e),r}},4688:(e,t,r)=>{r.d(t,{uz:()=>f});var a=r(12115),o=r(24030),s=r(17476),i=r(31614),n=r(17119),l=r(60297);let c=`#version 300 es
precision mediump float;

uniform float u_time;
uniform vec2 u_resolution;
uniform float u_pixelRatio;

uniform vec4 u_colorFront;
uniform vec4 u_colorMid;
uniform vec4 u_colorBack;
uniform float u_brightness;
uniform float u_contrast;

in vec2 v_patternUV;

out vec4 fragColor;

${l.ZB}

float neuroShape(vec2 uv, float t) {
  vec2 sine_acc = vec2(0.);
  vec2 res = vec2(0.);
  float scale = 8.;

  for (int j = 0; j < 15; j++) {
    uv = rotate(uv, 1.);
    sine_acc = rotate(sine_acc, 1.);
    vec2 layer = uv * scale + float(j) + sine_acc - t;
    sine_acc += sin(layer);
    res += (.5 + .5 * cos(layer)) / scale;
    scale *= (1.2);
  }
  return res.x + res.y;
}

void main() {
  vec2 shape_uv = v_patternUV;
  shape_uv *= .13;

  float t = .5 * u_time;

  float noise = neuroShape(shape_uv, t);

  noise = (1. + u_brightness) * noise * noise;
  noise = pow(noise, .7 + 6. * u_contrast);
  noise = min(1.4, noise);

  float blend = smoothstep(0.7, 1.4, noise);

  vec4 frontC = u_colorFront;
  frontC.rgb *= frontC.a;
  vec4 midC = u_colorMid;
  midC.rgb *= midC.a;
  vec4 blendFront = mix(midC, frontC, blend);

  float safeNoise = max(noise, 0.0);
  vec3 color = blendFront.rgb * safeNoise;
  float opacity = clamp(blendFront.a * safeNoise, 0., 1.);

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${l.Km}

  fragColor = vec4(color, opacity);
}
`;var d=r(95155);let u={name:"Default",params:{...i.OZ,speed:1,frame:0,colorFront:"#ffffff",colorMid:"#47a6ff",colorBack:"#000000",brightness:.05,contrast:.3}};i.OZ,i.OZ,i.OZ;let f=(0,a.memo)(function({speed:e=u.params.speed,frame:t=u.params.frame,colorFront:r=u.params.colorFront,colorMid:a=u.params.colorMid,colorBack:s=u.params.colorBack,brightness:l=u.params.brightness,contrast:f=u.params.contrast,fit:m=u.params.fit,scale:h=u.params.scale,rotation:p=u.params.rotation,originX:g=u.params.originX,originY:b=u.params.originY,offsetX:x=u.params.offsetX,offsetY:v=u.params.offsetY,worldWidth:w=u.params.worldWidth,worldHeight:k=u.params.worldHeight,..._}){let y={u_colorFront:(0,n.G)(r),u_colorMid:(0,n.G)(a),u_colorBack:(0,n.G)(s),u_brightness:l,u_contrast:f,u_fit:i.Tk[m],u_scale:h,u_rotation:p,u_offsetX:x,u_offsetY:v,u_originX:g,u_originY:b,u_worldWidth:w,u_worldHeight:k};return(0,d.jsx)(o.f,{..._,speed:e,frame:t,fragmentShader:c,uniforms:y})},s.q)},80197:(e,t,r)=>{r.d(t,{A:()=>a});let a=(0,r(1604).A)("arrow-right",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]])},81001:(e,t,r)=>{r.r(t),r.d(t,{Hero24:()=>m,default:()=>h});var a=r(95155),o=r(80197),s=r(50969),i=r(39551),n=r(12115),l=r(4688);let c={hidden:{},show:{transition:{staggerChildren:.09,delayChildren:.08}}},d={hidden:{opacity:0,y:20},show:{opacity:1,y:0,transition:{duration:.7,ease:[.22,1,.36,1]}}},u={hidden:{opacity:0,y:26,filter:"blur(10px)"},show:{opacity:1,y:0,filter:"blur(0px)",transition:{duration:.85,ease:[.22,1,.36,1]}}},f=["Northwind","Vela","Cortex","Odyssey","Lumen"];function m(){let e=function(){let[e,t]=(0,n.useState)(!0);return(0,n.useEffect)(()=>{let e=window.matchMedia("(prefers-color-scheme: dark)"),r=()=>{let r;return t(!!(r=document.documentElement.classList).contains("dark")||!r.contains("light")&&e.matches)};r();let a=new MutationObserver(r);return a.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),e.addEventListener("change",r),()=>{a.disconnect(),e.removeEventListener("change",r)}},[]),e}(),t=(0,s.I)(),r=e?{colorBack:"#0a0a0a",colorMid:"#5b7bff",colorFront:"#c9b8ff",brightness:.22,contrast:.42}:{colorBack:"#ffffff",colorMid:"#aebcff",colorFront:"#6b57ff",brightness:.62,contrast:.42};return(0,a.jsxs)("section",{className:"relative flex min-h-screen w-full items-start overflow-hidden bg-white px-4 py-16 dark:bg-neutral-950 sm:px-6 sm:py-20 lg:items-center lg:px-8",children:[(0,a.jsx)(l.uz,{className:"absolute inset-0 h-full w-full",style:{width:"100%",height:"100%"},colorBack:r.colorBack,colorMid:r.colorMid,colorFront:r.colorFront,brightness:r.brightness,contrast:r.contrast,scale:1.15,offsetX:.42,speed:.55*!t},e?"dark":"light"),(0,a.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.96)_18%,rgba(255,255,255,0.72)_46%,rgba(255,255,255,0)_82%)] dark:hidden"}),(0,a.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 hidden bg-[linear-gradient(to_right,rgba(10,10,10,0.94)_18%,rgba(10,10,10,0.62)_46%,rgba(10,10,10,0)_82%)] dark:block"}),(0,a.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0)_60%,rgba(255,255,255,0.9))] dark:bg-[linear-gradient(to_bottom,rgba(10,10,10,0)_60%,rgba(10,10,10,0.9))]"}),(0,a.jsx)("div",{className:"relative z-10 mx-auto w-full max-w-[1400px]",children:(0,a.jsxs)(i.P.div,{variants:c,initial:"hidden",whileInView:"show",viewport:{once:!0,margin:"-80px"},className:"flex max-w-2xl flex-col items-start text-left",children:[(0,a.jsxs)(i.P.div,{variants:d,className:"inline-flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-neutral-700 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-white/5 dark:text-neutral-200",children:[(0,a.jsxs)("span",{className:"relative flex h-2 w-2",children:[(0,a.jsx)("span",{className:"absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-70"}),(0,a.jsx)("span",{className:"relative inline-flex h-2 w-2 rounded-full bg-indigo-500"})]}),"Synaptics: inference platform"]}),(0,a.jsxs)(i.P.h1,{variants:u,className:"mt-7 text-4xl font-medium leading-[1.02] tracking-[-0.04em] text-neutral-950 dark:text-white sm:text-6xl md:text-7xl",children:["Models that think",(0,a.jsx)("br",{}),(0,a.jsx)("span",{className:"text-neutral-500 dark:text-neutral-400",children:"in real time."})]}),(0,a.jsx)(i.P.p,{variants:d,className:"mt-6 max-w-lg text-base leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-lg",children:"Deploy, route, and scale inference across any model with a single endpoint. Sub-second responses, streamed from the edge, priced by the token."}),(0,a.jsxs)(i.P.div,{variants:d,className:"mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row",children:[(0,a.jsxs)("button",{className:"inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:ring-offset-neutral-950 sm:w-auto sm:px-8 sm:py-3.5 sm:text-base",children:["Deploy a model",(0,a.jsx)(o.A,{className:"ml-2 h-4 w-4"})]}),(0,a.jsx)("button",{className:"inline-flex w-full cursor-pointer items-center justify-center rounded-full border border-neutral-300 bg-white/60 px-6 py-3 text-sm font-medium text-neutral-900 backdrop-blur transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:focus-visible:ring-offset-neutral-950 sm:w-auto sm:px-8 sm:py-3.5 sm:text-base",children:"View pricing"})]}),(0,a.jsxs)(i.P.div,{variants:d,className:"mt-14 w-full",children:[(0,a.jsx)("p",{className:"text-xs font-medium uppercase tracking-[0.18em] text-neutral-400 dark:text-neutral-500",children:"Powering inference for"}),(0,a.jsx)("div",{className:"mt-4 flex flex-wrap items-center gap-x-7 gap-y-3",children:f.map(e=>(0,a.jsx)("span",{className:"text-sm font-semibold tracking-tight text-neutral-400 transition-colors duration-200 hover:text-neutral-700 dark:text-neutral-600 dark:hover:text-neutral-300",children:e},e))})]})]})})]})}let h=m}}]);