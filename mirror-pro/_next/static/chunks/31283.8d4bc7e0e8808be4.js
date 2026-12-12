"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[1149,2578,14483,19110,23530,24959,31283,36864,47340,69721,80197,92102,96729],{1604:(e,t,r)=>{r.d(t,{A:()=>s});var i=r(12115);let a=e=>{let t=e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,r)=>r?r.toUpperCase():t.toLowerCase());return t.charAt(0).toUpperCase()+t.slice(1)},o=(...e)=>e.filter((e,t,r)=>!!e&&""!==e.trim()&&r.indexOf(e)===t).join(" ").trim();var l={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let n=(0,i.forwardRef)(({color:e="currentColor",size:t=24,strokeWidth:r=2,absoluteStrokeWidth:a,className:n="",children:s,iconNode:c,...d},u)=>(0,i.createElement)("svg",{ref:u,...l,width:t,height:t,stroke:e,strokeWidth:a?24*Number(r)/Number(t):r,className:o("lucide",n),...!s&&!(e=>{for(let t in e)if(t.startsWith("aria-")||"role"===t||"title"===t)return!0})(d)&&{"aria-hidden":"true"},...d},[...c.map(([e,t])=>(0,i.createElement)(e,t)),...Array.isArray(s)?s:[s]])),s=(e,t)=>{let r=(0,i.forwardRef)(({className:r,...l},s)=>(0,i.createElement)(n,{ref:s,iconNode:t,className:o(`lucide-${a(e).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${e}`,r),...l}));return r.displayName=a(e),r}},53664:(e,t,r)=>{r.r(t),r.d(t,{Hero21:()=>g,default:()=>b});var i=r(95155),a=r(80197),o=r(96559),l=r(50969),n=r(39551),s=r(12115),c=r(2253),d=r(12246);let u=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,v=`
  precision highp float;

  varying vec2 vUv;
  uniform vec2 uResolution;
  uniform float uTime;
  uniform float uTheme;

  vec3 mod289(vec3 x) {
    return x - floor(x * (1.0 / 289.0)) * 289.0;
  }

  vec4 mod289(vec4 x) {
    return x - floor(x * (1.0 / 289.0)) * 289.0;
  }

  vec4 permute(vec4 x) {
    return mod289(((x * 34.0) + 10.0) * x);
  }

  vec4 taylorInvSqrt(vec4 r) {
    return 1.79284291400159 - 0.85373472095314 * r;
  }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float fbm(vec3 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
      value += amplitude * snoise(p);
      p = p * 2.03 + vec3(13.7, 7.3, 3.1);
      amplitude *= 0.5;
    }
    return value;
  }

  float grain(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 p = (vUv - 0.5) * aspect;
    float t = uTime * 0.05;

    vec2 flow = p;
    flow.x += sin(flow.y * 2.1 + t * 1.3) * 0.17;
    flow.y += cos(flow.x * 2.5 - t * 1.1) * 0.12;

    float cloud = fbm(vec3(flow * 1.4, t * 0.8));
    float veil = fbm(vec3(flow * 2.3 + vec2(cloud * 0.2, -cloud * 0.14), t * 0.6 + 4.0));
    float ribbon = sin((flow.y + cloud * 0.38) * 6.4 + flow.x * 2.4 - uTime * 0.2);
    float aurora = smoothstep(0.06, 0.9, ribbon * 0.5 + 0.5) * smoothstep(-0.3, 0.8, veil);
    float drift = smoothstep(0.08, 0.82, cloud * 0.5 + 0.5);
    float glowCore = pow(smoothstep(0.92, 0.06, length(p + vec2(0.0, 0.08))), 2.6);
    float vign = smoothstep(1.18, 0.24, length(p * vec2(0.86, 1.22)));

    vec3 darkColor = vec3(0.014, 0.016, 0.026);
    darkColor += vec3(0.30, 0.19, 0.54) * aurora * 0.38 * vign;
    darkColor += vec3(0.09, 0.40, 0.48) * drift * 0.2 * vign;
    darkColor += vec3(0.74, 0.77, 0.9) * glowCore * 0.12;
    darkColor *= 0.5 + vign * 0.68;

    vec3 lightColor = vec3(0.976, 0.976, 0.985);
    lightColor = mix(lightColor, vec3(0.84, 0.82, 0.94), aurora * 0.4 * vign);
    lightColor = mix(lightColor, vec3(0.83, 0.9, 0.94), drift * 0.32 * vign);
    lightColor = mix(lightColor, vec3(1.0), glowCore * 0.5);

    vec3 color = mix(lightColor, darkColor, uTheme);
    color += (grain(gl_FragCoord.xy) - 0.5) * mix(0.007, 0.02, uTheme);

    gl_FragColor = vec4(color, 1.0);
  }
`,m={hidden:{},show:{transition:{staggerChildren:.1,delayChildren:.1}}},x={hidden:{opacity:0,y:18},show:{opacity:1,y:0,transition:{duration:.65,ease:[.22,1,.36,1]}}},f={hidden:{opacity:0,y:26,filter:"blur(10px)"},show:{opacity:1,y:0,filter:"blur(0px)",transition:{duration:.8,ease:[.22,1,.36,1]}}},h={hidden:{opacity:0,scale:.8,filter:"blur(12px)"},show:{opacity:1,scale:1,filter:"blur(0px)",transition:{duration:.9,ease:[.22,1,.36,1]}}};function p(){let e=(0,s.useRef)(null),t=(0,l.I)();return(0,s.useEffect)(()=>{let r,i=e.current;if(!i)return;let a=new c.Z58,o=new c.qUd(-1,1,1,-1,0,1),l=new c.bdM(2,2),n=new c.BKk({vertexShader:u,fragmentShader:v,uniforms:{uResolution:{value:new c.I9Y(1,1)},uTime:{value:0},uTheme:{value:1}},depthWrite:!1,depthTest:!1}),s=new c.eaF(l,n);a.add(s);try{r=new d.WebGLRenderer({antialias:!1,powerPreference:"high-performance"})}catch{l.dispose(),n.dispose();return}r.domElement.className="absolute inset-0 h-full w-full",i.appendChild(r.domElement);let m=window.matchMedia("(prefers-color-scheme: dark)"),x=()=>{let e=document.documentElement.classList;return e.contains("dark")?1:e.contains("light")?0:+!!m.matches},f=x();n.uniforms.uTheme.value=f;let h=new c.zD7,p=0,g=()=>{n.uniforms.uTime.value=t?26:h.getElapsedTime();let e=n.uniforms.uTheme.value;n.uniforms.uTheme.value=t?f:e+(f-e)*.06,r.render(a,o)},b=()=>{g(),p=requestAnimationFrame(b)},w=()=>{let e=i.getBoundingClientRect(),t=Math.max(1,e.width),a=Math.max(1,e.height);r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.setSize(t,a,!1),n.uniforms.uResolution.value.set(t,a),g()},y=()=>{f=x(),t&&g()},k=new MutationObserver(y);k.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),m.addEventListener("change",y);let C=new ResizeObserver(w);return C.observe(i),w(),t||(p=requestAnimationFrame(b)),()=>{cancelAnimationFrame(p),k.disconnect(),m.removeEventListener("change",y),C.disconnect(),a.remove(s),l.dispose(),n.dispose(),r.dispose(),r.domElement.parentElement===i&&i.removeChild(r.domElement)}},[t]),(0,i.jsx)("div",{ref:e,"aria-hidden":"true",className:"pointer-events-none absolute inset-0"})}function g(){let e=(0,l.I)();return(0,i.jsxs)("section",{className:"relative flex min-h-screen w-full items-start overflow-hidden bg-white px-4 py-16 dark:bg-neutral-950 sm:px-6 sm:py-20 lg:items-center lg:px-8",children:[(0,i.jsx)(p,{}),(0,i.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_46%_at_50%_48%,rgba(255,255,255,0.72),rgba(255,255,255,0)_100%),linear-gradient(to_bottom,rgba(255,255,255,0)_58%,rgba(255,255,255,0.8))] dark:hidden"}),(0,i.jsx)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_78%_66%_at_50%_50%,rgba(5,6,12,0)_32%,rgba(5,6,12,0.58)_100%),linear-gradient(to_bottom,rgba(5,6,12,0.08)_52%,rgba(5,6,12,0.82))] dark:block"}),(0,i.jsxs)(n.P.div,{variants:m,initial:"hidden",whileInView:"show",viewport:{once:!0,margin:"-80px"},className:"relative z-10 mx-auto flex w-full max-w-[1400px] flex-col items-center text-center",children:[(0,i.jsxs)(n.P.div,{variants:h,className:"relative h-24 w-24",children:[(0,i.jsx)("div",{"aria-hidden":"true",className:"absolute -inset-8 rounded-full bg-indigo-300/40 blur-2xl dark:bg-indigo-400/25"}),(0,i.jsx)(n.P.div,{"aria-hidden":"true",className:"absolute inset-0 rounded-full bg-[conic-gradient(from_120deg,#c7d2fe,#f5d0fe,#a5f3fc,#c7d2fe)] blur-[6px]",animate:e?void 0:{rotate:360,scale:[1,1.05,1]},transition:{rotate:{duration:26,repeat:1/0,ease:"linear"},scale:{duration:5,repeat:1/0,ease:"easeInOut"}}}),(0,i.jsx)("div",{className:"absolute inset-[13px] rounded-full border border-white/70 bg-white/85 backdrop-blur-sm dark:border-white/10 dark:bg-neutral-950/85"}),(0,i.jsx)("div",{className:"absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-950 dark:bg-white"})]}),(0,i.jsx)(n.P.p,{variants:x,className:"mt-6 text-sm font-medium text-neutral-950 dark:text-white",children:"Halo Intelligence"}),(0,i.jsxs)(n.P.h1,{variants:f,className:"mt-5 max-w-4xl text-4xl font-medium leading-[1.02] tracking-[-0.04em] text-neutral-950 dark:text-white sm:text-6xl md:text-7xl",children:["One calm intelligence",(0,i.jsx)("br",{}),(0,i.jsx)("span",{className:"text-neutral-500 dark:text-neutral-400",children:"across every tool."})]}),(0,i.jsx)(n.P.p,{variants:x,className:"mt-6 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300 sm:text-lg",children:"Halo reads context from mail, docs, and tickets, then quietly preps the next step so nobody chases status again."}),(0,i.jsxs)(n.P.div,{variants:x,className:"mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row",children:[(0,i.jsxs)("button",{className:"inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200 dark:focus-visible:ring-neutral-400 dark:focus-visible:ring-offset-neutral-950 sm:w-auto sm:px-8 sm:py-3.5 sm:text-base",children:["Try Halo today",(0,i.jsx)(a.A,{className:"ml-2 h-4 w-4"})]}),(0,i.jsxs)("button",{className:"inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white/60 px-6 py-3 text-sm font-medium text-neutral-900 backdrop-blur transition-colors duration-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:focus-visible:ring-neutral-400 dark:focus-visible:ring-offset-neutral-950 sm:w-auto sm:px-8 sm:py-3.5 sm:text-base",children:[(0,i.jsx)(o.A,{className:"h-4 w-4 fill-current"}),"Watch it work"]})]}),(0,i.jsx)(n.P.p,{variants:x,className:"mt-8 text-xs text-neutral-500 dark:text-neutral-400",children:"Free for teams of five \xb7 No credit card required"})]})]})}let b=g},80197:(e,t,r)=>{r.d(t,{A:()=>i});let i=(0,r(1604).A)("arrow-right",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]])},96559:(e,t,r)=>{r.d(t,{A:()=>i});let i=(0,r(1604).A)("play",[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]])}}]);