"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[8774],{8774:(e,t,a)=>{a.r(t),a.d(t,{Hero3:()=>c,default:()=>d});var r=a(95155),i=a(12115),s=a(2253),n=a(12246),l=a(81779),o=a(39551);function c(){let e=(0,i.useRef)(null),[t,a]=(0,i.useState)({x:.5,y:.5});return(0,i.useEffect)(()=>{let a,r;if(!e.current)return;let i=new s.Z58,l=new s.ubm(75,window.innerWidth/window.innerHeight,.1,100);l.position.z=10;try{a=new n.WebGLRenderer({canvas:e.current,alpha:!0,antialias:!0})}catch{return}a.setSize(window.innerWidth,window.innerHeight),a.setPixelRatio(Math.min(2,window.devicePixelRatio));let o=l.fov*(Math.PI/180),c=l.position.z*Math.tan(o/2)*2,d=c*l.aspect,x=`
      varying vec2 vUv;

      void main() {
        vec4 modelPosition = modelMatrix * vec4(position, 1.0);
        vec4 viewPosition = viewMatrix * modelPosition;
        vec4 projectedPosition = projectionMatrix * viewPosition;
        gl_Position = projectedPosition;
        vUv = uv;
      }
    `,m=`
      varying vec2 vUv;
      uniform vec2 uViewportRes;
      uniform float uTime;
      uniform float uRedFactor;
      uniform float uGreenFactor;
      uniform float uBlueFactor;
      uniform vec2 uMouse;

      vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
      vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

      float snoise(vec3 v){
        const vec2  C = vec2(1.0/6.0, 1.0/3.0);
        const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

        vec3 i  = floor(v + dot(v, C.yyy));
        vec3 x0 = v - i + dot(i, C.xxx);

        vec3 g = step(x0.yzx, x0.xyz);
        vec3 l = 1.0 - g;
        vec3 i1 = min(g.xyz, l.zxy);
        vec3 i2 = max(g.xyz, l.zxy);

        vec3 x1 = x0 - i1 + 1.0 * C.xxx;
        vec3 x2 = x0 - i2 + 2.0 * C.xxx;
        vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;

        i = mod(i, 289.0);
        vec4 p = permute(permute(permute(
          i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));

        float n_ = 1.0/7.0;
        vec3  ns = n_ * D.wyz - D.xzx;

        vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

        vec4 x_ = floor(j * ns.z);
        vec4 y_ = floor(j - 7.0 * x_);

        vec4 x = x_ * ns.x + ns.yyyy;
        vec4 y = y_ * ns.x + ns.yyyy;
        vec4 h = 1.0 - abs(x) - abs(y);

        vec4 b0 = vec4(x.xy, y.xy);
        vec4 b1 = vec4(x.zw, y.zw);

        vec4 s0 = floor(b0)*2.0 + 1.0;
        vec4 s1 = floor(b1)*2.0 + 1.0;
        vec4 sh = -step(h, vec4(0.0));

        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
        vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;

        vec3 p0 = vec3(a0.xy,h.x);
        vec3 p1 = vec3(a0.zw,h.y);
        vec3 p2 = vec3(a1.xy,h.z);
        vec3 p3 = vec3(a1.zw,h.w);

        vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
        p0 *= norm.x;
        p1 *= norm.y;
        p2 *= norm.z;
        p3 *= norm.w;

        vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
        m = m * m;
        return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
      }

      vec2 coverUvs(vec2 imageRes, vec2 containerRes, vec2 vUv) {
        float imageAspectX = imageRes.x/imageRes.y;
        float imageAspectY = imageRes.y/imageRes.x;

        float containerAspectX = containerRes.x/containerRes.y;
        float containerAspectY = containerRes.y/containerRes.x;

        vec2 ratio = vec2(
          min(containerAspectX / imageAspectX, 1.0),
          min(containerAspectY / imageAspectY, 1.0)
        );

        vec2 newUvs = vec2(
          vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
          vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
        );

        return newUvs;
      }

      void main() {
        vec2 squareUvs = coverUvs(vec2(1.0), uViewportRes, vUv);

        vec2 mouseInfluence = squareUvs - uMouse;
        float mouseDistance = length(mouseInfluence);
        float mouseEffect = smoothstep(0.8, 0.0, mouseDistance) * 0.3;

        float noise1 = snoise(vec3(squareUvs * 2.0 + mouseInfluence * 0.1, uTime * 0.1));
        float noise2 = snoise(vec3(squareUvs * 3.0 - mouseInfluence * 0.15, uTime * 0.08));
        float noise3 = snoise(vec3(squareUvs * 1.5 + mouseInfluence * 0.05, uTime * 0.12));

        float combinedNoise = noise1 * 0.5 + noise2 * 0.3 + noise3 * 0.2;

        float waves = sin(combinedNoise * 8.0 + uTime * 0.5 + mouseEffect * 5.0) * 0.5 + 0.5;
        float radialGradient = length(squareUvs - 0.5) * 2.0;

        vec3 finalColor = vec3(
          0.2 + waves * uRedFactor * (1.0 - radialGradient * 0.3) + mouseEffect * 0.2,
          0.3 + waves * uGreenFactor + sin(squareUvs.x * 3.14) * 0.2 + mouseEffect * 0.3,
          0.6 + waves * uBlueFactor + cos(squareUvs.y * 3.14) * 0.3 + mouseEffect * 0.4
        );

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `,v=new s.BKk({vertexShader:x,fragmentShader:m,uniforms:{uTime:{value:0},uViewportRes:{value:new s.I9Y(window.innerWidth,window.innerHeight)},uRedFactor:{value:.4},uGreenFactor:{value:.5},uBlueFactor:{value:.9},uMouse:{value:new s.I9Y(.5,.5)}}}),u=new s.bdM(1,1),p=new s.eaF(u,v);p.scale.set(d,c,1),i.add(p);let h=new s.zD7,f=()=>{let e=h.getElapsedTime();v.uniforms.uTime.value=e,v.uniforms.uMouse.value.x=t.x,v.uniforms.uMouse.value.y=t.y,a.render(i,l),r=requestAnimationFrame(f)};f();let b=()=>{let e=window.innerWidth,t=window.innerHeight;l.aspect=e/t,l.updateProjectionMatrix(),a.setSize(e,t),a.setPixelRatio(Math.min(2,window.devicePixelRatio));let r=l.fov*(Math.PI/180),i=l.position.z*Math.tan(r/2)*2,s=i*l.aspect;p.scale.set(s,i,1),v.uniforms.uViewportRes.value.set(e,t)};return window.addEventListener("resize",b),()=>{cancelAnimationFrame(r),window.removeEventListener("resize",b),u.dispose(),v.dispose(),a.dispose()}},[t]),(0,r.jsxs)("section",{className:"relative w-full min-h-screen overflow-hidden bg-white dark:bg-neutral-950",onMouseMove:e=>{let t=e.currentTarget.getBoundingClientRect();a({x:(e.clientX-t.left)/t.width,y:1-(e.clientY-t.top)/t.height})},children:[(0,r.jsx)("canvas",{ref:e,className:"fixed inset-0 w-full h-full z-0",style:{position:"fixed",top:0,left:0}}),(0,r.jsxs)("div",{className:"bg-[rgba(0,0,0,0.3)] dark:bg-[rgba(0,0,0,0.5)] z-10 relative flex flex-col p-[4vmax] h-dvh overflow-hidden",children:[(0,r.jsxs)("div",{className:"flex-1 relative w-full overflow-hidden",children:[(0,r.jsxs)("div",{className:"p-[4vmax] text-[max(1.2rem,1.3vmax)] text-white flex justify-between",children:[(0,r.jsxs)("div",{className:"leading-tight",children:["Neural__Lab",(0,r.jsx)("br",{}),"Experiments"]}),(0,r.jsx)("div",{children:(0,r.jsx)("a",{className:"inline-flex items-center justify-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors duration-200 text-[max(0.9rem,1vmax)] font-medium",href:"#",target:"_blank",rel:"noopener noreferrer",children:"Get Started"})})]}),(0,r.jsx)("div",{className:"hidden md:block absolute bottom-0 right-0 h-12 w-12",style:{background:"radial-gradient(circle at top left, transparent 48px, white 48px)",transform:"translateZ(0)"},children:(0,r.jsx)("div",{className:"absolute inset-0 dark:block hidden",style:{background:"radial-gradient(circle at top left, transparent 48px, rgb(10, 10, 10) 48px)"}})}),(0,r.jsx)("div",{className:"absolute top-0 left-0 h-12 w-12",style:{background:"radial-gradient(circle at bottom right, transparent 48px, white 48px)",transform:"translateZ(0)"},children:(0,r.jsx)("div",{className:"absolute inset-0 dark:block hidden",style:{background:"radial-gradient(circle at bottom right, transparent 48px, rgb(10, 10, 10) 48px)"}})}),(0,r.jsx)("div",{className:"absolute top-0 right-0 h-12 w-12",style:{background:"radial-gradient(circle at bottom left, transparent 48px, white 48px)",transform:"translateZ(0)"},children:(0,r.jsx)("div",{className:"absolute inset-0 dark:block hidden",style:{background:"radial-gradient(circle at bottom left, transparent 48px, rgb(10, 10, 10) 48px)"}})})]}),(0,r.jsx)("div",{className:"block md:hidden absolute bottom-[4vmax] left-[4vmax] h-12 w-12",style:{background:"radial-gradient(circle at top right, transparent 48px, white 48px)",transform:"translateZ(0)"},children:(0,r.jsx)("div",{className:"absolute inset-0 dark:block hidden",style:{background:"radial-gradient(circle at top right, transparent 48px, rgb(10, 10, 10) 48px)"}})}),(0,r.jsxs)("div",{className:"flex flex-col items-start md:flex-row",children:[(0,r.jsxs)("h1",{className:"pb-[4vmax] pl-[4vmax] pr-[4vmax] text-white relative text-[5vmax] leading-tight",children:["Neural Network",(0,r.jsx)("br",{}),"Visualization Engine",(0,r.jsx)("div",{className:"hidden md:block absolute bottom-0 right-0 h-12 w-12",style:{background:"radial-gradient(circle at top left, transparent 48px, white 48px)",transform:"translateZ(0)"},children:(0,r.jsx)("div",{className:"absolute inset-0 dark:block hidden",style:{background:"radial-gradient(circle at top left, transparent 48px, rgb(10, 10, 10) 48px)"}})}),(0,r.jsx)("div",{className:"hidden md:block absolute bottom-0 left-0 h-12 w-12",style:{background:"radial-gradient(circle at top right, transparent 48px, white 48px)",transform:"translateZ(0)"},children:(0,r.jsx)("div",{className:"absolute inset-0 dark:block hidden",style:{background:"radial-gradient(circle at top right, transparent 48px, rgb(10, 10, 10) 48px)"}})})]}),(0,r.jsxs)("div",{className:"bg-white dark:bg-neutral-950 flex-1 h-full rounded-tl-[3vmax] relative font-light text-[max(1rem,1.4vmax)] flex items-end justify-end pt-[4vmax] self-end pl-[4vmax]",children:[(0,r.jsxs)("ul",{className:"flex flex-col gap-[max(0.7rem,0.8vmax)] opacity-50 hover:opacity-100 transition-opacity duration-300 items-end",children:[(0,r.jsx)(o.P.li,{initial:{opacity:0,x:20},animate:{opacity:1,x:0},transition:{duration:.5,delay:1.4},children:(0,r.jsxs)("a",{href:"#",target:"_blank",rel:"noreferrer",className:"group flex items-center gap-[max(0.6rem,0.8vmax)] pb-[max(0.1rem,0.2vmax)] relative text-neutral-900 dark:text-white",children:[(0,r.jsxs)("span",{className:"relative",children:["Documentation",(0,r.jsx)("span",{className:"absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-900 dark:bg-white group-hover:w-full transition-all duration-300 origin-left"})]}),(0,r.jsx)(l.A,{className:"w-[max(1rem,1.4vmax)] h-[max(1rem,1.4vmax)]"})]})}),(0,r.jsx)(o.P.li,{initial:{opacity:0,x:20},animate:{opacity:1,x:0},transition:{duration:.5,delay:1.5},children:(0,r.jsxs)("a",{href:"#",target:"_blank",rel:"noreferrer",className:"group flex items-center gap-[max(0.6rem,0.8vmax)] pb-[max(0.1rem,0.2vmax)] relative text-neutral-900 dark:text-white",children:[(0,r.jsxs)("span",{className:"relative",children:["API Reference",(0,r.jsx)("span",{className:"absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-900 dark:bg-white group-hover:w-full transition-all duration-300 origin-left"})]}),(0,r.jsx)(l.A,{className:"w-[max(1rem,1.4vmax)] h-[max(1rem,1.4vmax)]"})]})}),(0,r.jsx)(o.P.li,{initial:{opacity:0,x:20},animate:{opacity:1,x:0},transition:{duration:.5,delay:1.6},children:(0,r.jsxs)("a",{href:"#",target:"_blank",rel:"noreferrer",className:"group flex items-center gap-[max(0.6rem,0.8vmax)] pb-[max(0.1rem,0.2vmax)] relative text-neutral-900 dark:text-white",children:[(0,r.jsxs)("span",{className:"relative",children:["Get Started",(0,r.jsx)("span",{className:"absolute bottom-0 left-0 w-0 h-0.5 bg-neutral-900 dark:bg-white group-hover:w-full transition-all duration-300 origin-left"})]}),(0,r.jsx)(l.A,{className:"w-[max(1rem,1.4vmax)] h-[max(1rem,1.4vmax)]"})]})})]}),(0,r.jsx)("div",{className:"block md:hidden absolute bottom-0 left-0 h-12 w-12",style:{background:"radial-gradient(circle at top left, transparent 48px, white 48px)",transform:"translateX(-100%) translateZ(0)"},children:(0,r.jsx)("div",{className:"absolute inset-0 dark:block hidden",style:{background:"radial-gradient(circle at top left, transparent 48px, rgb(10, 10, 10) 48px)"}})}),(0,r.jsx)("div",{className:"block md:hidden absolute top-0 right-0 h-12 w-12",style:{background:"radial-gradient(circle at top left, transparent 48px, white 48px)",transform:"translateY(-100%) translateZ(0)"},children:(0,r.jsx)("div",{className:"absolute inset-0 dark:block hidden",style:{background:"radial-gradient(circle at top left, transparent 48px, rgb(10, 10, 10) 48px)"}})})]})]}),(0,r.jsxs)("div",{className:"absolute top-0 left-0 inset-0 pointer-events-none",children:[(0,r.jsx)("div",{className:"h-[4vmax] bg-white dark:bg-neutral-950 absolute bottom-0 left-0 w-full"}),(0,r.jsx)("div",{className:"h-[4vmax] bg-white dark:bg-neutral-950 absolute top-0 left-0 w-full"}),(0,r.jsx)("div",{className:"w-[4vmax] bg-white dark:bg-neutral-950 absolute bottom-0 left-0 h-full"}),(0,r.jsx)("div",{className:"w-[4vmax] bg-white dark:bg-neutral-950 absolute bottom-0 right-0 h-full"})]})]})]})}let d=c}}]);