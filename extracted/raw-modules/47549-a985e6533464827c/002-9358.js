9358:(e,t,o)=>{
o.d(t,{
B8:()=>l,oL:()=>c
});
var i=o(30521);
let s=`
      /*
       * Outside text-editing mode the composition is a *diagram* of the page,
       * not a document: clicking selects a section and dragging moves it, so
       * letting the pointer smear a text selection across three blocks only
       * ever gets in the way. Text editing re-enables it, because a caret
       * needs selection to work.
       */
      html[data-rb-editing="false"] body {
 user-select: none;
 -webkit-user-select: none;
 
}
      html[data-rb-editing="true"] body {
 user-select: text;
 -webkit-user-select: text;
 
}
      [data-rb-section] {
 position: relative;
 
}
      /*
       * Some blocks are pure overlay chrome, every child is \`position: fixed\`
       * (navigation-4's dock rail, for instance), so the section contributes no
       * flow height at all. That is *correct* output, and the exported page must
       * keep it, but a 0px-tall section is impossible to hover, click or drag on
       * the canvas. The builder therefore gives it a minimum interactive strip.
       * This lives in the frame stylesheet, which the export never ships, so it
       * cannot leak into the user's page.
       */
      [data-rb-section][data-rb-overlay-chrome="true"] {

        min-height: 44px;

        background-image: repeating-linear-gradient(
          45deg,
          color-mix(in oklab, currentColor 6%, transparent) 0 6px,
          transparent 6px 12px
        );

      
}
      [data-rb-section][data-rb-overlay-chrome="true"]::before {

        content: attr(data-rb-overlay-label);

        position: absolute;

        inset: 0;

        display: flex;

        align-items: center;

        justify-content: center;

        font: 500 11px/1 ui-sans-serif, system-ui, sans-serif;

        letter-spacing: 0.02em;

        opacity: 0.55;

        pointer-events: none;

      
}
      [data-rb-section]::after {

        content: "";

        position: absolute;

        inset: 0;

        pointer-events: none;

        border: 2px solid transparent;

        transition: border-color 120ms ease;

        z-index: 2147483000;

      
}
      [data-rb-section][data-hovered="true"]::after {

        border-color: color-mix(in oklab, currentColor 25%, transparent);

      
}
      [data-rb-section][data-selected="true"]::after {

        border-color: #8b5cf6;

      
}
      /*
       * Only the innermost target highlights. Elements can now nest: a heading
       * owning "Build" around a span owning "faster", and without this both
       * would outline at once, suggesting the click would edit the whole thing.
       */
      [data-rb-editing="true"] [data-rb-text]:hover:not(:has([data-rb-text]:hover)) {

        outline: 2px dashed #8b5cf6;

        outline-offset: 2px;

        cursor: text;

      
}
      [data-rb-text][contenteditable="plaintext-only"] {

        outline: 2px solid #8b5cf6;

        outline-offset: 2px;

        /*
         * Without this a trailing space collapses and never renders, so typing
         * one looks like a no-op. This applies only while editing, so the
         * committed layout is unaffected.
         */
        white-space: pre-wrap;

      
}
      /* Frozen children keep the page's own text rendering while editing. */
      [data-rb-frozen] {
 white-space: normal;
 
}`,a=`
      body {
 pointer-events: none;
 overflow: hidden;
 
}
      * {
 scroll-behavior: auto !important;
 
}`,r="data-rb-synced-style";
function n(){
let e=[];
return document.querySelectorAll('link[rel="stylesheet"]').forEach(t=>{
let o=t.href;
o&&e.push(`<link rel="stylesheet" href="${
o
}" ${
r
}="">`)
}),document.querySelectorAll("style").forEach(t=>{
e.push(`<style ${
r
}="">${
t.innerHTML
}</style>`)
}),e.join("\n")
}function c(e){
let t=0,o=()=>{
t||(t=window.setTimeout(()=>{
t=0,function(e){
let t=e.head;
if(!t)return;
let o=Array.from(t.querySelectorAll(`[${
r
}]`)),i=o[0]??t.firstChild,s=e.createElement("template");
for(let e of(s.innerHTML=n(),Array.from(s.content.childNodes)))t.insertBefore(e,i);
for(let e of o)e.remove()
}(e)
},50))
},i=new MutationObserver(e=>{
for(let t of e){
let e=[...t.addedNodes,...t.removedNodes];
if("characterData"===t.type||"attributes"===t.type||e.some(e=>"STYLE"===e.nodeName||"LINK"===e.nodeName&&"stylesheet"===e.rel)){
o();
break
}
}
});
return i.observe(document.head,{
childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["href"]
}),()=>{
i.disconnect(),window.clearTimeout(t)
}
}function l({
dark:e,mode:t
}){
return`<!DOCTYPE html>
<html class="${
e?"dark":""
} scrollbar-thin">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    ${
n()
}
    <style>
      html, body {
 margin: 0;
 padding: 0;
 
}
      body {
 overflow-x: hidden;
 
}
      /*
       * The canvas scrollbar belongs to the frame's own document, so the app's
       * \`.scrollbar-thin\` utility, which is applied to elements, not to a
       * document root: never reached it, leaving the builder's one visible
       * scrollbar as the fat default while every panel around it had the slim
       * one. The utility is copied into the frame with the rest of the
       * stylesheet, so the root just opts in.
       *
       * \`color-scheme\` matters independently: without it the UA paints a light
       * scrollbar over the dark canvas regardless of any of this. It is keyed
       * off the class rather than interpolated, because the frame document is
       * written exactly once and the theme is synced afterwards by toggling
       * \`.dark\`: an interpolated value would be correct only until the user
       * hit the theme button.
       */
      html {
 color-scheme: light;
 
}
      html.dark {
 color-scheme: dark;
 
}
      /*
       * The app's global stylesheet is copied wholesale into the frame so
       * Tailwind resolves, which drags "html {
 scroll-behavior: smooth 
}" along
       * with it. In a page that is nice;
 in a canvas it means every programmatic
       * scroll (drag auto-scroll, revealing a newly added section) animates
       * from a stale position and fights the next one. The frame is a viewport
       * onto the page, not the page, so it scrolls instantly.
       */
      html {
 scroll-behavior: auto !important;
 
}
      /*
       * The composed-page contract: content sections collapse to their natural
       * height instead of each claiming a full viewport. The exported page
       * ships the identical declaration.
       */
      #composed-root {
 ${
i.g0
}: 0px;
 width: 100%;
 
}
${
"canvas"===t?s:a
}
    </style>
  </head>
  <body><div id="composed-root"></div></body>
</html>`
}
},