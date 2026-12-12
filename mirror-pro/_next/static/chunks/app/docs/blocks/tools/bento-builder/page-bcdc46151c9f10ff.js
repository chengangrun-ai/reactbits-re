(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[44822],{15427:(e,t,n)=>{"use strict";n.d(t,{BentoBuilder:()=>Q});var s=n(95155),l=n(12115),a=n(26672),r=n(61037),o=n(67325),i=n(92130),c=n(55644),d=n(32478),u=n(62268),p=n(55003),m=n(26981),h=n(65953),x=n(51114),f=n(5597),g=n(21311),b=n(30084),y=n(18273),v=n(31314),w=n(41794),j=n(56973);let N="rb-bento-builder:layout",k={layout:(0,w.xO)(),past:[],future:[],selectedId:null,hydrated:!1},$=k,C=new Set,I=!1;function A(){for(let e of C)e()}function E(){try{let e=window.localStorage.getItem(N);if(!e)return null;return(0,w.uj)(JSON.parse(e))}catch{return null}}function S(e){try{window.localStorage.setItem(N,JSON.stringify(e))}catch{}}function z(e){return C.add(e),$.hydrated||(!function(){if($.hydrated)return;let e=E();$={...$,layout:e?(0,j.CN)(e):$.layout,hydrated:!0},I||(I=!0,window.addEventListener("storage",e=>{if(e.key!==N)return;let t=E();t&&($={...$,layout:(0,j.CN)(t),past:[],future:[],selectedId:null},A())}))}(),queueMicrotask(A)),()=>{C.delete(e)}}function B(){return $}function R(){return k}function D(e){let t=(0,j.CN)(e);t!==$.layout&&JSON.stringify(t)!==JSON.stringify($.layout)&&($={...$,layout:t,selectedId:t.placements.some(e=>e.id===$.selectedId)?$.selectedId:null,past:[...$.past,$.layout].slice(-60),future:[]},S(t),A())}function L(){let e=$.past[$.past.length-1];e&&($={...$,layout:e,selectedId:e.placements.some(e=>e.id===$.selectedId)?$.selectedId:null,past:$.past.slice(0,-1),future:[$.layout,...$.future]},S(e),A())}function O(){let[e,...t]=$.future;e&&($={...$,layout:e,selectedId:e.placements.some(e=>e.id===$.selectedId)?$.selectedId:null,past:[...$.past,$.layout],future:t},S(e),A())}function P(e){$.selectedId!==e&&($={...$,selectedId:e},A())}var T=n(90650),U=n(6270),q=n(15825),_=n(28592);function M(e){return e.split("-").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join("")}function K(e){return e.replace(/&/g,"&amp;").replace(/[{}]/g,e=>`{"${e}"}`).replace(/</g,"&lt;")}function J(e){return[...new Set(e.placements.map(e=>e.slug))]}function F(e,t={}){let n=(0,j.CN)(e),s=t.componentName??"BentoGrid",l=t.tileImportPrefix??"./",a=J(n).map(e=>`import ${M(e)} from "${l}${e}";`).join("\n"),r=n.placements.map(e=>{let t=(0,w.$7)(e.span,n.columns,e.col,e.row),s=t?`<div className="${t}">`:"<div>";return`          ${s}
            <${M(e.slug)} />
          </div>`}).join("\n"),o=n.heading?`        <div className="${w.b9.wrap}">
${n.heading.eyebrow?`          <p className="${w.b9.eyebrow}">
            ${K(n.heading.eyebrow)}
          </p>
`:""}          <h2 className="${w.b9.title}">
            ${K(n.heading.title)}
          </h2>
${n.heading.description?`          <p className="${w.b9.description}">
            ${K(n.heading.description)}
          </p>
`:""}        </div>
`:"",i=t.banner??`/**
 * Bento grid composed with the React Bits Bento Builder.
 *
 * The span classes live on the wrappers, never on the tiles, so any tile can
 * be moved to any cell by editing this file alone. The grid uses dense
 * auto-flow: reorder the wrappers or change a span and the browser re-packs
 * the layout at every breakpoint.
 */`;return`${a}

${i}
export default function ${s}() {
  return (
    <section className="${w.es}">
      <div className="${w.r6}">
${o}        <div className="${(0,w.Fq)(n)}">
${r}
        </div>
      </div>
    </section>
  );
}
`}function G(e,t="@reactbits-pro"){let n=J(e).map(e=>`${t}/${e}`);return`npx shadcn@latest add ${n.join(" ")}`}function H({title:e,code:t}){return(0,s.jsxs)("div",{className:"rounded-lg bg-muted/50",children:[(0,s.jsxs)("div",{className:"flex h-9 items-center justify-between pl-3 pr-1",children:[(0,s.jsx)("span",{className:"font-mono text-xs text-neutral-600 dark:text-neutral-400",children:e}),(0,s.jsx)(_.CopyButton,{value:t,label:`Copy ${e}`})]}),(0,s.jsx)("pre",{className:"scrollbar-thin max-h-[480px] overflow-auto px-3 pb-3 font-mono text-xs leading-relaxed text-neutral-800 dark:text-neutral-200",children:t})]})}function X({open:e,onOpenChange:t,layout:n}){let l,a,r=J(n),o=F(n,{tileImportPrefix:"@/components/blocks/"}),i=G(n),c=(l=J(n),a=n.placements.map((e,t)=>`  ${t+1}. \`${e.slug}\` (${M(e.slug)}), span ${e.span}`).join("\n"),`# Add a bento grid section

I composed a bento grid with the React Bits Pro Bento Builder. Add it to my
project as one section, exactly as configured below. Do not redesign the
tiles or change their order or spans.

## Steps

1. Install the tiles from the React Bits Pro registry (it is already
   configured in \`components.json\`; if not, tell me before continuing):

   \`\`\`bash
   ${G(n)}
   \`\`\`

   This writes \`components/blocks/${l.join(".tsx`, `components/blocks/")}.tsx\`.

2. Create \`components/blocks/bento-grid.tsx\` with the source below, unchanged.

3. Render \`<BentoGrid />\` where the section belongs on the page. If the page
   is composed of stacked sections, set \`--rb-section-min-h: 0px\` on the page
   root so the section takes its natural height instead of the viewport.

## Layout

- ${n.columns} columns on desktop, 2 on tablet, 1 on mobile
- Dense auto-flow: ${n.dense?"on (later tiles back-fill gaps)":"off (strict order)"}
- Tiles, in order:
${a}

## \`components/blocks/bento-grid.tsx\`

\`\`\`tsx
${F(n,{tileImportPrefix:"@/components/blocks/"})}\`\`\`

## Rules

- Tailwind CSS v4 and \`motion/react\` are required; the tiles import
  \`lucide-react\` too. Do not swap any of these.
- Keep the span classes on the wrapper \`div\`s, never on the tiles.
- Every tile is self-contained. Edit copy inside a tile file if I ask, but do
  not restructure it.
`);return(0,s.jsx)(U.cj,{open:e,onOpenChange:t,children:(0,s.jsxs)(U.h,{side:"right",className:"flex w-full flex-col gap-0 p-0 sm:max-w-2xl",children:[(0,s.jsxs)(U.Fm,{className:"border-b border-neutral-200 dark:border-neutral-800",children:[(0,s.jsx)(U.qp,{children:"Export bento grid"}),(0,s.jsxs)(U.Qs,{children:[n.placements.length," tile",1===n.placements.length?"":"s"," \xb7 ",r.length," unique \xb7 ",n.columns," columns"]})]}),(0,s.jsxs)(q.tU,{defaultValue:"code",className:"flex min-h-0 flex-1 flex-col gap-0",children:[(0,s.jsxs)(q.j7,{className:"mx-4 mt-4 w-auto self-start",children:[(0,s.jsx)(q.Xi,{value:"code",children:"Code"}),(0,s.jsx)(q.Xi,{value:"agent",children:"Agent prompt"})]}),(0,s.jsxs)(q.av,{value:"code",className:"scrollbar-thin min-h-0 flex-1 space-y-4 overflow-y-auto p-4",children:[(0,s.jsx)("p",{className:"text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Install the tiles from the registry, then drop the grid section into your page. The spans live on the wrappers, so you can keep rearranging in code."}),(0,s.jsx)(H,{title:"Install tiles",code:i}),(0,s.jsx)(H,{title:"components/blocks/bento-grid.tsx",code:o})]}),(0,s.jsxs)(q.av,{value:"agent",className:"scrollbar-thin min-h-0 flex-1 space-y-4 overflow-y-auto p-4",children:[(0,s.jsx)("p",{className:"text-sm leading-relaxed text-neutral-600 dark:text-neutral-400",children:"Paste this into Claude Code, Cursor, Copilot or any coding agent. It installs the tiles, adds the grid exactly as configured here, and wires it into your page."}),(0,s.jsx)(H,{title:"Prompt",code:c})]})]})]})})}let V={fit:null,desktop:1280,tablet:834,mobile:390},Z=[{value:"fit",label:"Fit available space",Icon:a.A},{value:"desktop",label:"Desktop",Icon:r.A},{value:"tablet",label:"Tablet",Icon:o.A},{value:"mobile",label:"Mobile",Icon:i.A}];function Q(){let{layout:e,selectedId:t,past:n,future:a}=(0,l.useSyncExternalStore)(z,B,R),[r,o]=(0,l.useState)("fit"),[i,g]=(0,l.useState)(!1),[b,y]=(0,l.useState)(!0),j=(0,l.useCallback)(e=>{D(e)},[]);return(0,l.useEffect)(()=>{let e=e=>{if(e.defaultPrevented||e.isComposing||i)return;let t=e.target;if(!t||"INPUT"!==t.tagName&&"TEXTAREA"!==t.tagName&&!t.isContentEditable)if((e.metaKey||e.ctrlKey)&&("z"===e.key.toLowerCase()||"y"===e.key.toLowerCase()))e.preventDefault(),e.shiftKey||"y"===e.key.toLowerCase()?O():L();else if(("Backspace"===e.key||"Delete"===e.key)&&B().selectedId){let t;e.preventDefault();let n=B().selectedId;D({...t=$.layout,placements:t.placements.filter(e=>e.id!==n)}),P(null)}else"Escape"===e.key&&P(null)};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[i]),(0,l.useEffect)(()=>{let e=e=>{let t=e.target;!t||t.closest("[data-rb-bento-canvas],[data-rb-bento-panel]")||t.closest("[data-slot='sheet-content'],[role='dialog']")||P(null)};return document.addEventListener("pointerdown",e),()=>document.removeEventListener("pointerdown",e)},[]),(0,s.jsxs)("div",{className:"flex flex-col gap-4",children:[(0,s.jsxs)("div",{className:"flex flex-wrap items-center gap-3",children:[(0,s.jsx)("div",{role:"radiogroup","aria-label":"Preview width",className:"inline-flex h-8 items-center gap-1 rounded-lg bg-muted/60 p-1",children:Z.map(({value:e,label:t,Icon:n},l)=>{let a=e===r;return(0,s.jsx)("button",{type:"button",role:"radio","aria-checked":a,tabIndex:a?0:-1,"aria-label":t,title:t,onClick:()=>o(e),onKeyDown:e=>{let t="ArrowRight"===e.key||"ArrowDown"===e.key?1:"ArrowLeft"===e.key||"ArrowUp"===e.key?-1:0;if(!t)return;e.preventDefault();let n=(l+t+Z.length)%Z.length;o(Z[n].value),e.currentTarget.parentElement?.querySelectorAll("button")[n]?.focus()},className:(0,T.cn)("flex h-6 w-7 cursor-pointer items-center justify-center rounded-md transition-colors",a?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"),children:(0,s.jsx)(n,{className:"size-3.5"})},e)})}),(0,s.jsx)("span",{className:"text-[11px] tabular-nums text-neutral-500",children:V[r]?`${V[r]} px`:"Auto"}),(0,s.jsx)("p",{className:"hidden text-xs text-neutral-500 sm:block",children:0===e.placements.length?"Add tiles from the panel":"Drag to move \xb7 select to resize"}),(0,s.jsxs)("div",{className:"ml-auto flex items-center gap-1",children:[(0,s.jsx)(f.$,{variant:"ghost",size:"icon",className:"size-8",onClick:L,disabled:0===n.length,"aria-label":"Undo",title:"Undo (⌘Z)",children:(0,s.jsx)(c.A,{className:"size-4"})}),(0,s.jsx)(f.$,{variant:"ghost",size:"icon",className:"size-8",onClick:O,disabled:0===a.length,"aria-label":"Redo",title:"Redo (⇧⌘Z)",children:(0,s.jsx)(d.A,{className:"size-4"})}),(0,s.jsx)(f.$,{variant:"ghost",size:"icon",className:"size-8",onClick:()=>{0!==e.placements.length&&(D((0,w.xO)([],$.layout.columns)),P(null),(0,x.oR)("Grid cleared",{action:{label:"Undo",onClick:()=>L()}}))},disabled:0===e.placements.length,"aria-label":"Clear grid",title:"Clear grid",children:(0,s.jsx)(u.A,{className:"size-4"})}),(0,s.jsx)(f.$,{variant:"ghost",size:"icon",className:"size-8",onClick:()=>y(e=>!e),"aria-label":b?"Hide panel":"Show panel",title:b?"Hide panel":"Show panel",children:b?(0,s.jsx)(p.A,{className:"size-4"}):(0,s.jsx)(m.A,{className:"size-4"})}),(0,s.jsxs)(f.$,{size:"sm",className:"ml-1",onClick:()=>g(!0),disabled:0===e.placements.length,children:[(0,s.jsx)(h.A,{className:"size-4"}),"Export"]})]})]}),(0,s.jsxs)("div",{className:(0,T.cn)("grid gap-4",b&&"lg:grid-cols-[minmax(0,1fr)_300px]"),children:[(0,s.jsx)(W,{layout:e,selectedId:t,viewport:r,onChange:j,onSelect:P}),b&&(0,s.jsx)("aside",{"data-rb-bento-panel":"",className:"scrollbar-thin min-w-0 lg:sticky lg:top-[calc(var(--nav-height,73px)+1rem)] lg:max-h-[calc(100dvh-var(--nav-height,73px)-2rem)] lg:self-start lg:overflow-y-auto lg:pr-1",children:(0,s.jsx)(v.u,{layout:e,onChange:j,selectedId:t,onSelect:P})})]}),(0,s.jsx)(X,{open:i,onOpenChange:g,layout:e})]})}function W({layout:e,selectedId:t,viewport:n,onChange:a,onSelect:r}){let[o,i]=(0,l.useState)(null),[c,d]=(0,l.useState)(520),u=V[n];return(0,l.useEffect)(()=>{if(!o)return;let e=o.getElementById("composed-root"),t=o.defaultView;if(!e||!t)return;let n=new(t.ResizeObserver??ResizeObserver)(()=>{d(Math.max(420,Math.ceil(e.offsetHeight)))});return n.observe(e),()=>n.disconnect()},[o]),(0,l.useEffect)(()=>{if(!o)return;let e=o.getElementById("composed-root");if(!e)return;let t=(0,b.I)(o,e);return()=>t.disconnect()},[o]),(0,l.useEffect)(()=>{if(!o)return;let e=e=>{let t=e.target;t?.closest?.("[data-rb-tile],[data-rb-toolbar]")||r(null)};return o.addEventListener("pointerdown",e),()=>o.removeEventListener("pointerdown",e)},[o,r]),(0,s.jsx)("div",{className:"-mx-3 min-w-0 overflow-x-auto pb-2","data-rb-bento-canvas":"",children:(0,s.jsx)("div",{className:"mx-auto overflow-hidden rounded-2xl bg-white transition-[width] duration-300 dark:bg-neutral-950",style:{width:u??"100%",height:c},children:(0,s.jsx)(g.g,{width:u,onDocumentReady:i,children:0===e.placements.length?(0,s.jsx)("div",{"data-rb-bento-drop":"",className:"m-3 flex min-h-[420px] items-center justify-center rounded-2xl bg-neutral-100/70 p-8 dark:bg-neutral-900/50",children:(0,s.jsx)("p",{className:"max-w-xs text-center text-sm text-neutral-500 dark:text-neutral-400",children:"Pick tiles from the panel. Drag to reorder, pull an edge to resize."})}):(0,s.jsx)("div",{className:"max-w-[1424px] p-3",children:(0,s.jsx)(y.Of,{layout:e,onChange:a,selectedId:t,onSelect:r,onUndo:L,onRedo:O,withShell:!1})})})})})}},28592:(e,t,n)=>{"use strict";n.d(t,{CopyButton:()=>i});var s=n(95155),l=n(48203),a=n(91064),r=n(12115),o=n(90650);function i({value:e,label:t="Copy",size:n="sm",className:i}){let[c,d]=(0,r.useState)(!1),u=async()=>{try{await navigator.clipboard.writeText(e),d(!0),setTimeout(()=>d(!1),2e3)}catch(e){console.error("CopyButton: clipboard write failed",e)}},p="sm"===n?"h-3.5 w-3.5":"h-4 w-4";return(0,s.jsx)("button",{type:"button",onClick:u,"aria-label":c?"Copied":t,title:c?"Copied":t,className:(0,o.cn)("inline-flex items-center justify-center rounded-md text-sm font-medium shrink-0 cursor-pointer","transition-colors hover:bg-accent hover:text-accent-foreground","focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2","sm"===n?"h-7 w-7":"h-9 w-9",i),children:c?(0,s.jsx)(l.A,{className:(0,o.cn)(p,"text-green-500")}):(0,s.jsx)(a.A,{className:p})})}},62268:(e,t,n)=>{"use strict";n.d(t,{A:()=>s});let s=(0,n(1604).A)("rotate-ccw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]])},86044:(e,t,n)=>{Promise.resolve().then(n.bind(n,15427)),Promise.resolve().then(n.t.bind(n,3077,23))}},e=>{e.O(0,[39551,20137,78388,11358,36019,3077,72307,63918,22922,47549,28441,8732,77358],()=>e(e.s=86044)),_N_E=e.O()}]);