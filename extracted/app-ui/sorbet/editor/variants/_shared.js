/**
 * editor
 * slug: editor
 * style: sorbet
 * Recovered from the public React Bits Pro docs bundle.
 */
// ==== main module 17043 (chunk 17043.31a3bfb1a21d2514.js) ====
{17043:(e,
r,
t)=>{t.r(r),
t.d(r,
{components:()=>eX,
heights:()=>eY});
var a=t(95155),
n=t(12115),
i=t(50969),
l=t(47962),
o=t(39551),
s=t(22728),
c=t(28547),
d=t(75794),
_=t(30322),
x=t(48240),
u=t(39425),
b=t(64132),
p=t(17771),
h=t(22244),
m=t(81320),
f=t(33786),
k=t(62955),
v=t(88353),
g=t(20148),
w=t(90987);
let y=(...e)=>e.filter(Boolean).join(" "),
j="text-neutral-900 dark:text-neutral-100",
N="text-neutral-900/62 dark:text-neutral-100/62",
S="border-r border-transparent",
z="rounded-[var(--rb-r-4xl,
18px)]",
A="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color-mix(in_oklab,
var(--rb-accent,
oklch(84%_0.15_165))_58%,
black)] dark:focus-visible:outline-[var(--rb-accent,
oklch(81%_0.16_163))]",
R="relative inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap select-none transition-[color,
background-color,
border-color,
box-shadow,
outline-color,
scale,
translate,
filter] duration-[240ms] ease-[cubic-bezier(0.34,
1.45,
0.64,
1)] active:duration-[90ms] motion-reduce:active:translate-y-0 disabled:cursor-not-allowed aria-busy:cursor-progress focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color-mix(in_oklab,
var(--rb-accent,
oklch(84%_0.15_165))_58%,
black)] dark:focus-visible:outline-[var(--rb-accent,
oklch(81%_0.16_163))] bg-transparent text-neutral-900 hover:not-disabled:bg-[color-mix(in_oklab,
var(--rb-n-200,
oklch(92.8%_0.009_76))_74%,
white)] active:not-disabled:bg-[var(--rb-n-200,
oklch(92.8%_0.009_76))] aria-pressed:bg-[color-mix(in_oklab,
var(--rb-accent,
oklch(84%_0.15_165))_22%,
transparent)] disabled:text-neutral-900/40 dark:text-neutral-100 dark:hover:not-disabled:bg-neutral-100/8 dark:active:not-disabled:bg-neutral-100/12 dark:aria-pressed:bg-[color-mix(in_oklab,
var(--rb-accent,
oklch(81%_0.16_163))_18%,
transparent)] dark:disabled:text-neutral-100/40",
E="size-8 rounded-[calc(var(--rb-r-full,
999px))]",
W=y("text-[26px]/[32px] font-extrabold tracking-[-0.015em]",
j),
C=y("text-[14px]/[20px] font-medium",
N),
D=y("text-[17px]/[26px] font-medium",
"text-neutral-900/78 dark:text-neutral-100/78"),
M=y("text-[13px]/[16px] font-semibold tabular-nums",
N),
O=[{id:"p",
label:"Paragraph",
icon:null},
{id:"h1",
label:"Heading 1",
icon:c.A},
{id:"h2",
label:"Heading 2",
icon:d.A},
{id:"quote",
label:"Quote",
icon:_.A},
{id:"ul",
label:"Bulleted list",
icon:x.A},
{id:"ol",
label:"Numbered list",
icon:u.A}],
$=[{id:"bold",
label:"Bold",
icon:b.A,
keys:"Ctrl B"},
{id:"italic",
label:"Italic",
icon:p.A,
keys:"Ctrl I"},
{id:"strike",
label:"Strikethrough",
icon:h.A,
keys:"Ctrl S"},
{id:"code",
label:"Inline code",
icon:m.A,
keys:"Ctrl E"},
{id:"link",
label:"Link",
icon:f.A,
keys:"Ctrl K"}],
I=[{label:"Undo",
icon:k.A},
{label:"Redo",
icon:v.A}],
T=`Halcyon writes every permission change to an append-only ledger. Each entry records the actor, the resource, the previous value and the reason supplied at the time of the change.

Entries are immutable. A correction is a new entry that supersedes the old one, which means the history of a resource can always be replayed exactly as it happened.

Retention follows the workspace plan: ninety days on Team, one year on Scale, and seven years on Enterprise.`;
var L=t(84831),
P=t(15304),
B=t(2301);
let U=(...e)=>e.filter(Boolean).join(" "),
H="text-neutral-900 dark:text-neutral-100",
q="text-neutral-900/78 dark:text-neutral-100/78",
F="text-neutral-900/62 dark:text-neutral-100/62",
V=U("text-[17px]/[22px] font-extrabold",
H),
K=U("text-[14px]/[20px] font-medium",
F),
J=U("text-[13px]/[16px] font-semibold tabular-nums",
F),
Q=U("font-mono text-[13px]/[20px] tabular-nums",
q),
G=[{id:"write",
label:"Write",
icon:L.A},
{id:"split",
label:"Split",
icon:P.A},
{id:"preview",
label:"Preview",
icon:B.A}],
X=`# Migrating to the streaming meter

The nightly aggregation job is being replaced by a streaming counter. This note covers what changes for existing workspaces and what to do if a number looks wrong.

## What changes

- Usage updates within about **ten seconds** instead of once per night.
- Historical rows are *unchanged*; only new events take the new path.
- The \`v1/usage\` endpoint keeps its shape and stays supported until March.

## Rollout

1. Enable the flag for internal workspaces.
2. Backfill the previous 30 days and compare against the old totals.
3. Move Scale customers, then everyone else.

> A drift of under 0.5% between the two systems is expected during the overlap window.

Reach out to Wei Chen if a workspace shows a larger gap.`;
function Y({text:e}){let r=e.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).filter(Boolean);
return(0,
a.jsx)(a.Fragment,
{children:r.map((e,
r)=>e.startsWith("**")&&e.endsWith("**")?(0,
a.jsx)("strong",
{className:"font-bold",
children:e.slice(2,
-2)},
r):e.startsWith("*")&&e.endsWith("*")?(0,
a.jsx)("em",
{className:"italic",
children:e.slice(1,
-1)},
r):e.startsWith("`")&&e.endsWith("`")?(0,
a.jsx)("code",
{className:"rounded-[calc(var(--rb-r-sm,
6px))] bg-[var(--rb-n-200,
oklch(92.8%_0.009_76))] px-1.5 py-px font-mono text-[0.88em] leading-none text-neutral-900 dark:text-neutral-100 [box-decoration-break:clone] dark:bg-neutral-100/10",
children:e.slice(1,
-1)},
r):(0,
a.jsx)("span",
{children:e},
r))})}var Z=t(80969),
ee=t(89289),
er=t(48318),
et=t(36474);
let ea=(...e)=>e.filter(Boolean).join(" "),
en="bg-white dark:bg-neutral-950",
ei="text-neutral-900 dark:text-neutral-100",
el="text-neutral-900/62 dark:text-neutral-100/62",
eo="border-r border-transparent",
es="text-neutral-900/78 dark:text-neutral-100/78",
ec="bg-linear-to-r from-white to-transparent transition-opacity duration-[180ms] ease-[cubic-bezier(0.22,
1,
0.36,
1)] dark:from-neutral-950",
ed="bg-linear-to-l from-white to-transparent transition-opacity duration-[180ms] ease-[cubic-bezier(0.22,
1,
0.36,
1)] dark:from-neutral-950",
e_=ea("text-[13px]/[16px] font-semibold tabular-nums",
el),
ex=[{id:"meter",
name:"meter.ts",
dirty:!0,
code:`import { ledger } from "./ledger";
import type { Event, Window } from "./types";

const WINDOW_MS = 10_000;

export function meter(events: Event[], window: Window) {
  const buckets = new Map<string, number>();

  for (const event of events) {
    if (event.ts < window.from) continue;
    if (event.ts >= window.to) break;

    const key = event.workspace;
    buckets.set(key, (buckets.get(key) ?? 0) + event.units);
  }

  return [...buckets].map(([workspace, units]) => ({
    workspace,
    units,
    window: WINDOW_MS,
  }));
}

export async function flush(window: Window) {
  const rows = meter(await ledger.since(window.from), window);
  await ledger.commit(rows);
  return rows.length;
}`},
{id:"ledger",
name:"ledger.ts",
dirty:!1,
code:`import { db } from "./db";

export const ledger = {
  async since(ts: number) {
    return db.events.where("ts").aboveOrEqual(ts).toArray();
  },

  async commit(rows: unknown[]) {
    return db.rollups.bulkPut(rows);
  },
};
`},
{id:"types",
name:"types.ts",
dirty:!1,
code:`export type Event = {
  ts: number;
  workspace: string;
  units: number;
};

export type Window = {
  from: number;
  to: number;
};
`}],
eu={name:"app-ui-ink",
type:"light",
settings:[]},
eb={keyword:"font-bold",
string:es,
comment:"text-neutral-900/62 dark:text-neutral-100/62",
punct:es,
plain:void 0};
function ep(e){let r=(0,
n.useRef)(null),
[t,
a]=(0,
n.useState)({start:!1,
end:!1}),
i=(0,
n.useCallback)(()=>{let e=r.current;
if(!e)return;
let{scrollLeft:t,
scrollWidth:n,
clientWidth:i}=e;
a({start:t>1,
end:Math.ceil(t+i)<n-1})},
[]);
return(0,
n.useEffect)(()=>{i();
let e=r.current,
t=e?.ownerDocument.defaultView;
if(!e||!t?.ResizeObserver)return;
let a=new t.ResizeObserver(i);
return a.observe(e),
()=>a.disconnect()},
[e,
i]),
{ref:r,
edges:t,
onScroll:i}}var eh=t(36586);
let em=(...e)=>e.filter(Boolean).join(" "),
ef="bg-[color-mix(in_oklab,
var(--rb-n-200,
oklch(92.8%_0.009_76))_58%,
white)] dark:bg-neutral-950 shadow-[inset_0_1px_2px_rgb(84_62_32/0.09),
inset_0_0_0_1px_rgb(84_62_32/0.035)] dark:shadow-[inset_0_1px_2px_rgb(0_0_0/0.6),
inset_0_0_0_1px_rgb(255_255_255/0.045)]",
ek="bg-[var(--rb-n-100,
oklch(97.7%_0.0055_80))] dark:bg-neutral-900",
ev="bg-[color-mix(in_oklab,
var(--rb-accent,
oklch(84%_0.15_165))_22%,
transparent)] dark:bg-[color-mix(in_oklab,
var(--rb-accent,
oklch(81%_0.16_163))_18%,
transparent)]",
eg="text-neutral-900 dark:text-neutral-100",
ew="text-neutral-900/78 dark:text-neutral-100/78",
ey="text-neutral-900/62 dark:text-neutral-100/62",
ej="rounded-[var(--rb-r-4xl,
18px)]",
eN="text-[14px]/[20px] font-medium",
eS="relative inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap select-none transition-[color,
background-color,
border-color,
box-shadow,
outline-color,
scale,
translate,
filter] duration-[240ms] ease-[cubic-bezier(0.34,
1.45,
0.64,
1)] active:duration-[90ms] motion-reduce:active:translate-y-0 disabled:cursor-not-allowed aria-busy:cursor-progress focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color-mix(in_oklab,
var(--rb-accent,
oklch(84%_0.15_165))_58%,
black)] dark:focus-visible:outline-[var(--rb-accent,
oklch(81%_0.16_163))] border border-transparent bg-[linear-gradient(180deg,#ffffff,
var(--rb-n-100,
oklch(97.7%_0.0055_80)))] dark:bg-[linear-gradient(180deg,
color-mix(in_oklab,
var(--color-neutral-700)_55%,
var(--color-neutral-800)),
var(--color-neutral-800))] shadow-[0_0_0_1px_rgb(84_62_32/0.10),
0_1px_1px_rgb(84_62_32/0.07),
0_2px_5px_-2px_rgb(84_62_32/0.14)] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.07),
0_0_0_1px_rgb(0_0_0/0.6),
0_2px_4px_-1px_rgb(0_0_0/0.5)] text-neutral-900 dark:text-neutral-100 hover:not-disabled:bg-[linear-gradient(180deg,#ffffff,
color-mix(in_oklab,
var(--rb-n-200,
oklch(92.8%_0.009_76))_74%,
white))] dark:hover:not-disabled:bg-[linear-gradient(180deg,
var(--color-neutral-700),
color-mix(in_oklab,
var(--color-neutral-700)_55%,
var(--color-neutral-800)))] active:not-disabled:translate-y-px active:not-disabled:shadow-[inset_0_1px_3px_rgb(84_62_32/0.16),
0_0_0_1px_rgb(84_62_32/0.10)] dark:active:not-disabled:shadow-[inset_0_1px_3px_rgb(0_0_0/0.6),
0_0_0_1px_rgb(0_0_0/0.6)] aria-expanded:bg-none aria-expanded:bg-[var(--rb-n-200,
oklch(92.8%_0.009_76))] aria-expanded:shadow-[inset_0_1px_3px_rgb(84_62_32/0.14),
0_0_0_1px_rgb(84_62_32/0.10)] dark:aria-expanded:bg-neutral-800 dark:aria-expanded:shadow-[inset_0_1px_3px_rgb(0_0_0/0.6),
0_0_0_1px_rgb(0_0_0/0.6)] disabled:bg-none disabled:bg-[color-mix(in_oklab,
var(--rb-n-200,
oklch(92.8%_0.009_76))_58%,
white)] disabled:text-neutral-900/40 disabled:shadow-none dark:disabled:bg-neutral-800/60 dark:disabled:text-neutral-100/40",
ez="h-8 gap-1.5 rounded-[calc(var(--rb-r-full,
999px))] px-3.5 text-[14px]/[18px] font-bold",
eA="flex min-h-12 min-w-0 shrink-0 items-center gap-2 px-4 has-[button]:pe-2.5",
eR="mx-1 mt-1 flex min-h-0 flex-1 flex-col overflow-y-auto rounded-[calc(var(--rb-r-5xl,
22px))] border border-transparent bg-white dark:bg-neutral-950 shadow-[0_0_0_1px_rgb(84_62_32/0.10),
0_1px_1px_rgb(84_62_32/0.07),
0_2px_5px_-2px_rgb(84_62_32/0.14)] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.07),
0_0_0_1px_rgb(0_0_0/0.6),
0_2px_4px_-1px_rgb(0_0_0/0.5)] [&:last-child]:mb-1",
eE="bg-linear-to-b from-white to-transparent transition-opacity duration-[180ms] ease-[cubic-bezier(0.22,
1,
0.36,
1)] dark:from-neutral-950",
eW="bg-linear-to-t from-white to-transparent transition-opacity duration-[180ms] ease-[cubic-bezier(0.22,
1,
0.36,
1)] dark:from-neutral-950",
eC=em("text-[17px]/[22px] font-extrabold",
eg),
eD=em(eN,
ey),
eM=em("text-[17px]/[26px] font-medium",
ew),
eO=em("text-[15px]/[20px] font-bold",
eg),
e$=em(eN,
ew),
eI=[{id:"s1",
author:"Priya Nandakumar",
kind:"edit",
before:"should probably be rolled out slowly",
after:"rolls out in three stages",
note:"Hedging. State the plan.",
time:"2h ago"},
{id:"s2",
author:"Marco Silva",
kind:"comment",
before:"a drift of under 0.5%",
note:"Where does 0.5% come from? Link the comparison run so support can quote it.",
time:"3h ago"},
{id:"s3",
author:"Wei Chen",
kind:"edit",
before:"customers on the bigger plans",
after:"Scale and Enterprise workspaces",
note:"Use the plan names we sell.",
time:"yesterday"}],
eT=[{text:"The nightly aggregation job is being replaced by a streaming counter. Usage updates within about ten seconds instead of once per night."},
{text:"The change {{s1}}, starting with internal workspaces and ending with everyone on a paid plan.",
mark:"s1"},
{text:"During the overlap window both systems run side by side. {{s2}} between them is expected and does not need a ticket.",
mark:"s2"},
{text:"We move {{s3}} first, because their invoices are generated from the same rollup table.",
mark:"s3"}];
function eL(e){let r=(0,
n.useRef)(null),
[t,
a]=(0,
n.useState)({start:!1,
end:!1}),
i=(0,
n.useCallback)(()=>{let e=r.current;
if(!e)return;
let{scrollTop:t,
scrollHeight:n,
clientHeight:i}=e;
a({start:t>1,
end:Math.ceil(t+i)<n-1})},
[]);
return(0,
n.useEffect)(()=>{i();
let e=r.current,
t=e?.ownerDocument.defaultView;
if(!e||!t?.ResizeObserver)return;
let a=new t.ResizeObserver(i);
return a.observe(e),
()=>a.disconnect()},
[e,
i]),
{ref:r,
edges:t,
onScroll:i}}var eP=t(97040),
eB=t(40279),
eU=t(53889);
let eH=(...e)=>e.filter(Boolean).join(" "),
eq="text-neutral-900 dark:text-neutral-100",
eF=eH("text-[13px]/[16px] font-semibold tabular-nums",
"text-neutral-900/62 dark:text-neutral-100/62"),
eV=eH("text-[26px]/[32px] font-extrabold tracking-[-0.015em]",
eq),
eK=eH("text-[22px]/[28px] font-extrabold tracking-[-0.01em]",
eq),
eJ=eH("text-[17px]/[26px] font-medium",
"text-neutral-900/78 dark:text-neutral-100/78"),
eQ=[{id:"overview",
level:1,
title:"Access ledger",
body:["Every permission change in Halcyon is written to an append-only ledger. Each entry records the actor, the resource, the previous value and the reason supplied at the time of the change."]},
{id:"immutability",
level:2,
title:"Immutability",
body:["Entries are never edited. A correction is a new entry that supersedes the old one, so the history of a resource can always be replayed exactly as it happened.",
"This is why the ledger is the only source support quotes from during an incident review."]},
{id:"retention",
level:2,
title:"Retention",
body:["Retention follows the workspace plan: ninety days on Team, one year on Scale and seven years on Enterprise. Expired entries are removed by a nightly sweep that itself writes a summary entry."]},
{id:"export",
level:2,
title:"Export",
body:["Workspace owners can export the ledger as newline-delimited JSON. Exports are generated asynchronously and expire after 24 hours.",
"Large workspaces are chunked at one million entries per file so the download survives a flaky connection."]},
{id:"api",
level:1,
title:"Reading the ledger",
body:["The read API is cursor paginated and ordered by sequence, not timestamp, because two entries can share a millisecond."]},
{id:"filters",
level:2,
title:"Filters",
body:["Filters compose with AND. Filtering by actor and resource together is the common case for support, and both are indexed."]},
{id:"limits",
level:2,
title:"Rate limits",
body:["Reads are limited to sixty requests per minute per token. A 429 carries a Retry-After header, and clients should honour it rather than backing off on their own schedule."]}];
function eG(){let e=(0,
n.useRef)(null),
[r,
t]=(0,
n.useState)({start:!1,
end:!1}),
a=(0,
n.useCallback)(()=>{let r=e.current;
if(!r)return;
let{scrollTop:a,
scrollHeight:n,
clientHeight:i}=r;
t({start:a>1,
end:Math.ceil(a+i)<n-1})},
[]);
return(0,
n.useEffect)(()=>{a();
let r=e.current,
t=r?.ownerDocument.defaultView;
if(!r||!t?.ResizeObserver)return;
let n=new t.ResizeObserver(a);
return n.observe(r),
()=>n.disconnect()},
[a]),
{ref:e,
edges:r,
onScroll:a}}let eX={