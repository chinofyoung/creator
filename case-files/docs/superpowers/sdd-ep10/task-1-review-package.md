# Ep10 Task 1 review package (other episodes excluded; Root.tsx may include Ep08/Ep09 lines — only KitSheetEp10 is this task)

## package.json diff
```diff
--- docs/superpowers/sdd-ep10/snap/base1/package.json	2026-12-08 11:10:13
+++ package.json	2026-12-08 11:15:27
@@ -17,6 +17,7 @@
     "still:kit07": "remotion still src/index.ts KitSheetEp07 docs/screenshots/kit-sheet-ep07.png",
     "still:kit08": "remotion still src/index.ts KitSheetEp08 docs/screenshots/kit-sheet-ep08.png",
     "still:kit09": "remotion still src/index.ts KitSheetEp09 docs/screenshots/kit-sheet-ep09.png",
+    "still:kit10": "remotion still src/index.ts KitSheetEp10 docs/screenshots/kit-sheet-ep10.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
```
## src diff
```diff
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base1/src/KitSheetEp10.tsx src/KitSheetEp10.tsx
--- docs/superpowers/sdd-ep10/snap/base1/src/KitSheetEp10.tsx	1970-01-01 08:00:00
+++ src/KitSheetEp10.tsx	2026-12-08 11:15:10
@@ -0,0 +1,92 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import {
+  CarvedStone,
+  Desk,
+  FloodedShaft,
+  Grain,
+  Headframe,
+  INK,
+  IslandFog,
+  LampAndVignette,
+  LogShaftSection,
+  MANILA,
+  MarkerCircle,
+  MarkerNote,
+  NS_MAP_POINTS,
+  NovaScotiaMap,
+  OAK_HOLLOW,
+  OakHollow,
+  PHOTO,
+  Print,
+  SinkholeSection,
+  StencilTitle,
+  Typed,
+  floodedWaterY,
+} from "./kit";
+
+export const KIT10_W = 2160;
+export const KIT10_H = 3360;
+
+const SCENES: [string, React.ReactNode][] = [
+  ["ISLAND FOG", <IslandFog drift={0.2} />],
+  ["NOVA SCOTIA MAP", <NovaScotiaMap />],
+  ["MAP · RING & LABELS OFF", <NovaScotiaMap highlight={false} labels={false} drift={0.5} />],
+  ["OAK HOLLOW", <OakHollow drift={0.3} />],
+  ["LOG SHAFT · LAYERS 0.4", <LogShaftSection layers={0.4} />],
+  ["LOG SHAFT · LAYERS 1", <LogShaftSection layers={1} />],
+  ["CARVED STONE", <CarvedStone />],
+  ["HEADFRAME", <Headframe drift={0.2} />],
+  ["SINKHOLE SECTION", <SinkholeSection drift={0.3} />],
+  ["FLOODED · WATER 0.15", <FloodedShaft water={0.15} drift={0.2} />],
+  ["FLOODED · WATER 1", <FloodedShaft water={1} drift={0.6} />],
+  ["LOG SHAFT · LABELS OFF", <LogShaftSection layers={1} labels={false} />],
+];
+
+const COLS = 3;
+const PW = 680;
+const PH = 540;
+const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });
+
+/** Ep10 (Oak Island) evidence art: every new scene, mid-states and three overlay-anchor checks. */
+export const KitSheetEp10: React.FC = () => {
+  const bw = 640;
+  const bh = (bw * 620) / 800;
+  const slot = (i: number) => ({ x: cell(i).x + 20, y: cell(i).y + 10 });
+  const a = slot(12);
+  const b = slot(13);
+  const c = slot(14);
+  const oak = NS_MAP_POINTS.oakIsland;
+  const hol = OAK_HOLLOW;
+  const wy = floodedWaterY(0.6) * bh;
+  return (
+    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
+      <Desk cx={1080} cy={1700} w={KIT10_W} h={KIT10_H * 1.15} />
+      <StencilTitle lines={["CASE 10 · THE MONEY PIT"]} x={60} y={70} size={100} />
+      <Typed text="EP10 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
+      {SCENES.map(([name, scene], i) => {
+        const { x, y } = cell(i);
+        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
+      })}
+      {/* anchor check 1: map ring and tags off, red loop on Oak Island, typed tag */}
+      <div style={{ position: "absolute", left: a.x, top: a.y, width: bw, height: bh, overflow: "hidden" }}>
+        <NovaScotiaMap w={bw} h={bh} highlight={false} labels={false} />
+        <MarkerCircle x={oak.x * bw} y={oak.y * bh} rx={oak.rx * bw} ry={oak.ry * bh} rot={-4} />
+        <Typed text="MAHONE BAY · NOVA SCOTIA" x={24} y={bh - 90} size={34} caret={false} style={{ background: PHOTO, padding: "4px 10px" }} />
+      </div>
+      {/* anchor check 2: flooded shaft at water 0.6, marker note beside the surface */}
+      <div style={{ position: "absolute", left: b.x, top: b.y, width: bw, height: bh, overflow: "hidden" }}>
+        <FloodedShaft w={bw} h={bh} water={0.6} />
+        <MarkerNote text="WHY?" x={30} y={wy - 40} size={64} rot={-8} />
+      </div>
+      {/* anchor check 3: red loop on the hollow, typed tag */}
+      <div style={{ position: "absolute", left: c.x, top: c.y, width: bw, height: bh, overflow: "hidden" }}>
+        <OakHollow w={bw} h={bh} />
+        <MarkerCircle x={hol.x * bw} y={hol.y * bh} rx={hol.rx * bw * 1.15} ry={hol.ry * bh * 1.8} rot={-3} />
+        <Typed text="THE STORY · 1795" x={bw - 330} y={40} size={34} caret={false} style={{ background: PHOTO, padding: "4px 10px" }} />
+      </div>
+      <LampAndVignette cx={1080} cy={1700} w={KIT10_W} h={KIT10_H * 1.15} />
+      <Grain seed={13} w={KIT10_W} h={KIT10_H} />
+    </AbsoluteFill>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep10/snap/base1/src/Root.tsx	2026-12-08 11:10:13
+++ src/Root.tsx	2026-12-08 11:15:23
@@ -27,11 +27,13 @@
 import { timeline as ep08Timeline } from "./episodes/ep08/timeline";
 import { KitSheetEp08, KIT08_W, KIT08_H } from "./KitSheetEp08";
 import { KitSheetEp09, KIT09_W, KIT09_H } from "./KitSheetEp09";
+import { KitSheetEp10, KIT10_W, KIT10_H } from "./KitSheetEp10";
 
 export const RemotionRoot: React.FC = () => (
   <>
     <Still id="KitSheetEp08" component={KitSheetEp08} width={KIT08_W} height={KIT08_H} />
     <Still id="KitSheetEp09" component={KitSheetEp09} width={KIT09_W} height={KIT09_H} />
+    <Still id="KitSheetEp10" component={KitSheetEp10} width={KIT10_W} height={KIT10_H} />
     <Still id="NoirHook" component={NoirHook} width={1080} height={1920} />
     <Still id="NoirBeat" component={NoirBeat} width={1080} height={1920} />
     <Still id="KitSheet" component={KitSheet} width={KIT_W} height={KIT_H} />
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base1/src/kit/scenes/index.ts src/kit/scenes/index.ts
--- docs/superpowers/sdd-ep10/snap/base1/src/kit/scenes/index.ts	2026-12-08 11:10:13
+++ src/kit/scenes/index.ts	2026-12-08 11:14:55
@@ -39,3 +39,7 @@
 export { CourtyardScreen, LetterTexture, randomLetters, COURTYARD_SCREEN, KRYPTOS_BANDS } from "./kryptos-screen";
 export { CipherDesk, BuriedSpade, TombDoorway, BURIED_SPADE, TOMB_CANDLE } from "./kryptos-objects";
 export { BerlinClock, ArchiveShelves, BERLIN_CLOCK, ARCHIVE_BOX } from "./kryptos-places";
+export { IslandFog, OakHollow, ISLAND_FOG, OAK_HOLLOW, OAK_BRANCH } from "./oakisland-island";
+export { NovaScotiaMap, NS_MAP_POINTS } from "./oakisland-map";
+export { Strata, LogShaftSection, FloodedShaft, LOG_SHAFT, LOG_SHAFT_TAGS, FLOODED_SHAFT, floodedWaterY } from "./oakisland-section";
+export { Headframe, CarvedStone, SinkholeSection, HEADFRAME, CARVED_STONE, SINKHOLE_CAVITY } from "./oakisland-dig";
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base1/src/kit/scenes/oakisland-dig.tsx src/kit/scenes/oakisland-dig.tsx
--- docs/superpowers/sdd-ep10/snap/base1/src/kit/scenes/oakisland-dig.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/oakisland-dig.tsx	2026-12-08 11:16:15
@@ -0,0 +1,240 @@
+import React from "react";
+import { rng } from "../inks";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { TreeLine } from "./wow-shapes";
+import { Strata } from "./oakisland-section";
+
+/** Headframe anchors: the pulley at the apex and the shaft mouth (fractions of the 800 x 620 box). */
+export const HEADFRAME = { top: { x: 400 / 800, y: 122 / 620 }, shaft: { x: 400 / 800, y: 446 / 620 } };
+
+/** A spoil heap centred at (0,0) on the ground line, width wd, height ht. */
+const Heap: React.FC<{ wd: number; ht: number; seed: number }> = ({ wd, ht, seed }) => {
+  const r = rng(seed);
+  return (
+    <g>
+      <path d={`M${-wd / 2},0 Q${-wd * 0.2},${-ht * 1.1} ${wd * 0.05},${-ht} Q${wd * 0.3},${-ht * 0.9} ${wd / 2},0 Z`} fill={D1} />
+      <g fill={D2}>
+        {Array.from({ length: 16 }).map((_, i) => (
+          <circle key={i} cx={(r() - 0.5) * wd * 0.7} cy={-r() * ht * 0.7} r={2 + r() * 4} />
+        ))}
+      </g>
+    </g>
+  );
+};
+
+/**
+ * Beat 6 / 8: a timber headframe (A-frame with braces and a pulley wheel) over a planked shaft mouth,
+ * spoil heaps either side, woods behind. drift 0..1 swings the bucket on its rope a little.
+ */
+export const Headframe: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("oakhead");
+  const g = 440;
+  const ax = HEADFRAME.top.x * 800;
+  const ay = HEADFRAME.top.y * 620;
+  const sw = 6 * Math.sin(drift * Math.PI * 2);
+  const leg = (x: number) => `M${x - 8},${g} L${ax - 6},${ay} L${ax + 6},${ay} L${x + 8},${g} Z`;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D5} />
+        </linearGradient>
+        <linearGradient id={id("gr")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <Blur id={id("b")} sd={8} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      <TreeLine seed={10061} x0={-20} x1={820} y={g - 20} hMin={60} hMax={140} fill={D2} />
+      <rect y={g - 20} width={800} height={640 - g} fill={`url(#${id("gr")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={2.4} minR={0.4} color={D0} opacity={0.35} dir="up" />
+      {/* spoil heaps */}
+      <g transform={`translate(150,${g + 10})`}>
+        <Heap wd={260} ht={90} seed={10062} />
+      </g>
+      <g transform={`translate(660,${g + 14})`}>
+        <Heap wd={220} ht={70} seed={10063} />
+      </g>
+      <ellipse cx={ax} cy={g + 10} rx={170} ry={16} fill={D0} opacity={0.4} filter={`url(#${id("b")})`} />
+      {/* back legs (darker, behind) */}
+      <g fill={D1}>
+        <path d={leg(ax - 70)} />
+        <path d={leg(ax + 70)} />
+      </g>
+      {/* front legs and braces */}
+      <g fill={D0}>
+        <path d={leg(ax - 120)} />
+        <path d={leg(ax + 120)} />
+      </g>
+      <g stroke={D0} strokeWidth={9} strokeLinecap="square">
+        <line x1={ax - 98} y1={g - 70} x2={ax + 98} y2={g - 70} />
+        <line x1={ax - 62} y1={g - 190} x2={ax + 62} y2={g - 190} />
+        <line x1={ax - 98} y1={g - 70} x2={ax + 62} y2={g - 190} />
+        <line x1={ax + 98} y1={g - 70} x2={ax - 62} y2={g - 190} />
+      </g>
+      {/* pulley wheel */}
+      <circle cx={ax} cy={ay} r={26} fill={D2} stroke={D0} strokeWidth={6} />
+      <g stroke={D0} strokeWidth={3}>
+        {[0, 60, 120].map((a) => (
+          <line key={a} x1={ax} y1={ay - 22} x2={ax} y2={ay + 22} transform={`rotate(${a} ${ax} ${ay})`} />
+        ))}
+      </g>
+      <circle cx={ax} cy={ay} r={6} fill={D5} />
+      {/* rope and bucket */}
+      <line x1={ax + 24} y1={ay} x2={ax + 24 + sw} y2={g - 120} stroke={D0} strokeWidth={3} />
+      <path d={`M${ax + 8 + sw},${g - 120} L${ax + 40 + sw},${g - 120} L${ax + 36 + sw},${g - 86} L${ax + 12 + sw},${g - 86} Z`} fill={D1} stroke={D0} strokeWidth={2} />
+      <line x1={ax - 24} y1={ay} x2={ax - 24} y2={g + 2} stroke={D0} strokeWidth={3} />
+      {/* shaft mouth with planks */}
+      <path d={`M${ax - 70},${g} L${ax + 70},${g} L${ax + 56},${g + 22} L${ax - 56},${g + 22} Z`} fill={D0} />
+      <rect x={ax - 86} y={g - 6} width={172} height={10} fill={D2} stroke={D0} strokeWidth={2} />
+      <rect x={ax - 70} y={g + 20} width={140} height={8} fill={D1} />
+    </svg>
+  );
+};
+
+/** CarvedStone: the marked face (centre and half-size, fractions of the 800 x 620 box). */
+export const CARVED_STONE = { x: 400 / 800, y: 316 / 620, rx: 200 / 800, ry: 104 / 620 };
+
+/**
+ * Beat 4: a rough stone slab lying on dark ground, its face pecked and scratched with worn, abstract
+ * marks - pits, gouges and nicks, half eroded and deliberately unreadable (not an alphabet, no "text").
+ */
+export const CarvedStone: React.FC<SceneProps> = ({ w, h }) => {
+  const id = useIds("oakstone");
+  const r = rng(10071);
+  const cx = CARVED_STONE.x * 800;
+  const cy = CARVED_STONE.y * 620;
+  const face = `M${cx - 250},${cy - 120} L${cx - 90},${cy - 148} L${cx + 140},${cy - 136} L${cx + 262},${cy - 104} L${cx + 252},${cy + 118} L${cx + 60},${cy + 146} L${cx - 170},${cy + 132} L${cx - 262},${cy + 96} Z`;
+  const marks: React.ReactNode[] = [];
+  for (let row = 0; row < 5; row++) {
+    for (let c = 0; c < 12; c++) {
+      if (r() < 0.22) continue;
+      const x = cx - 180 + c * 33 + (r() - 0.5) * 12;
+      const y = cy - 80 + row * 40 + (r() - 0.5) * 10;
+      const o = 0.45 + r() * 0.5;
+      const kind = r();
+      const a = r() * 180;
+      const k = `${row}-${c}`;
+      if (kind < 0.4) {
+        const len = 10 + r() * 14;
+        marks.push(<line key={k} x1={x} y1={y} x2={x + len} y2={y} transform={`rotate(${a} ${x} ${y})`} strokeWidth={4.5 + r() * 2.5} opacity={o} />);
+      } else if (kind < 0.7) {
+        marks.push(<ellipse key={k} cx={x} cy={y} rx={4 + r() * 4} ry={3 + r() * 3} fill={D1} stroke="none" opacity={o} />);
+      } else {
+        const n = 2 + Math.floor(r() * 3);
+        marks.push(
+          <g key={k} opacity={o} transform={`rotate(${a} ${x} ${y})`}>
+            {Array.from({ length: n }).map((_, j) => (
+              <line key={j} x1={x + j * 7} y1={y - 5 - r() * 4} x2={x + j * 7 + r() * 3} y2={y + 5 + r() * 4} strokeWidth={4} />
+            ))}
+          </g>,
+        );
+      }
+    }
+  }
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("lit")} cx="0.45" cy="0.4" r="0.6">
+          <stop offset="0" stopColor={D5} />
+          <stop offset="1" stopColor={D3} />
+        </radialGradient>
+        <clipPath id={id("face")}>
+          <path d={face} />
+        </clipPath>
+        <Blur id={id("b")} sd={12} />
+      </defs>
+      <rect width={800} height={620} fill={D1} />
+      <g fill={D2} opacity={0.6}>
+        {Array.from({ length: 90 }).map((_, i) => (
+          <circle key={i} cx={r() * 800} cy={r() * 620} r={2 + r() * 5} />
+        ))}
+      </g>
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.45} />
+      {/* shadow and thickness */}
+      <path d={face} fill={D0} opacity={0.6} transform="translate(14,26)" filter={`url(#${id("b")})`} />
+      <path d={face} fill={D2} transform="translate(0,18)" />
+      <path d={face} fill={`url(#${id("lit")})`} stroke={D0} strokeWidth={3} />
+      <g clipPath={`url(#${id("face")})`}>
+        {/* pitted texture */}
+        <g fill={D3} opacity={0.55}>
+          {Array.from({ length: 160 }).map((_, i) => (
+            <circle key={i} cx={cx - 260 + r() * 520} cy={cy - 150 + r() * 300} r={0.8 + r() * 2.4} />
+          ))}
+        </g>
+        {/* the marks, each with a pale lower lip so they read as cut */}
+        <g stroke={D6} strokeLinecap="round" transform="translate(1.5,2)" opacity={0.6}>
+          {marks}
+        </g>
+        <g stroke={D0} strokeLinecap="round">
+          {marks}
+        </g>
+        {/* weathered patches wipe parts of the face */}
+        <g fill={D4} filter={`url(#${id("b")})`} opacity={0.6}>
+          <ellipse cx={cx + 120} cy={cy - 50} rx={70} ry={34} />
+          <ellipse cx={cx - 130} cy={cy + 60} rx={80} ry={30} />
+          <ellipse cx={cx + 30} cy={cy + 90} rx={60} ry={22} />
+        </g>
+        <path d={`M${cx - 40},${cy - 150} L${cx - 20},${cy - 60} L${cx - 50},${cy + 10} L${cx - 30},${cy + 150}`} stroke={D0} strokeWidth={3} fill="none" opacity={0.7} />
+      </g>
+    </svg>
+  );
+};
+
+/** SinkholeSection: the cavity (centre and half-size, fractions of the 800 x 620 box). */
+export const SINKHOLE_CAVITY = { x: 380 / 800, y: 400 / 620, rx: 110 / 800, ry: 70 / 620 };
+
+/**
+ * Beat 9 (theory card): cross-section of layered bedrock under a slight dip in the ground, with a small
+ * natural cavity part-filled with water, a fissure running from it out to the sea on the right.
+ * drift 0..1 moves the ripples.
+ */
+export const SinkholeSection: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("oaksink");
+  const g = 150;
+  const sea = 200;
+  const cx = SINKHOLE_CAVITY.x * 800;
+  const cy = SINKHOLE_CAVITY.y * 620;
+  const ground = `M0,${g} L${cx - 90},${g} Q${cx},${g + 26} ${cx + 90},${g} L620,${g} Q660,${g + 8} 690,${sea} Q740,${sea + 70} 800,${sea + 90} L800,620 L0,620 Z`;
+  const cav = `M${cx - 110},${cy + 6} Q${cx - 100},${cy - 52} ${cx - 30},${cy - 66} Q${cx + 40},${cy - 76} ${cx + 92},${cy - 34} Q${cx + 118},${cy + 6} ${cx + 96},${cy + 46} Q${cx + 30},${cy + 76} ${cx - 50},${cy + 64} Q${cx - 104},${cy + 50} ${cx - 110},${cy + 6} Z`;
+  const wl = cy + 18;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <clipPath id={id("earth")}>
+          <path d={ground} />
+        </clipPath>
+        <clipPath id={id("cav")}>
+          <path d={cav} />
+        </clipPath>
+      </defs>
+      <rect width={800} height={620} fill={D4} />
+      <rect y={sea} width={800} height={620 - sea} fill={D3} />
+      <g clipPath={`url(#${id("earth")})`}>
+        <Strata y0={g} seed={10081} bands={7} />
+      </g>
+      <path d={ground} fill="none" stroke={D1} strokeWidth={6} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.4} />
+      {/* fissures: up toward the dip, out toward the sea */}
+      <g stroke={D0} fill="none" strokeLinecap="round">
+        <path d={`M${cx - 20},${cy - 64} L${cx - 6},${cy - 120} L${cx - 22},${cy - 170} L${cx - 4},${g + 20}`} strokeWidth={4} />
+        <path d={`M${cx + 104},${cy + 20} L${cx + 170},${cy + 4} L${cx + 220},${cy + 30} L${cx + 300},${cy + 10} L${cx + 380},${cy + 26}`} strokeWidth={6} />
+      </g>
+      <path d={`M${cx + 104},${cy + 22} L${cx + 170},${cy + 6} L${cx + 220},${cy + 32} L${cx + 300},${cy + 12} L${cx + 380},${cy + 28}`} stroke={D4} strokeWidth={2} fill="none" opacity={0.6} />
+      {/* the cavity, part flooded */}
+      <path d={cav} fill={D0} />
+      <g clipPath={`url(#${id("cav")})`}>
+        <rect x={cx - 120} y={wl} width={240} height={90} fill={D3} />
+        <rect x={cx - 120} y={wl - 2} width={240} height={4} fill={D6} />
+        <path d={`M${cx - 60 + drift * 30},${wl + 14} q8,-4 16,0 t16,0`} stroke={D5} strokeWidth={2} fill="none" />
+        <g fill={D2}>
+          <path d={`M${cx - 40},${cy - 70} l6,22 l6,-22 Z`} />
+          <path d={`M${cx + 30},${cy - 74} l5,18 l5,-18 Z`} />
+        </g>
+      </g>
+      <path d={cav} fill="none" stroke={D5} strokeWidth={2.5} opacity={0.6} />
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base1/src/kit/scenes/oakisland-island.tsx src/kit/scenes/oakisland-island.tsx
--- docs/superpowers/sdd-ep10/snap/base1/src/kit/scenes/oakisland-island.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/oakisland-island.tsx	2026-12-08 11:13:03
@@ -0,0 +1,149 @@
+import React from "react";
+import { rng } from "../inks";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { TreeLine } from "./wow-shapes";
+
+/** IslandFog: the island's crest (fractions of the 800 x 620 box). */
+export const ISLAND_FOG = { x: 400 / 800, y: 300 / 620 };
+
+/**
+ * Beat 1: a low wooded island across flat grey water, half swallowed by fog banks, its reflection
+ * broken in the swell. drift 0..1 slides the fog banks and the swell.
+ */
+export const IslandFog: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("oakfog");
+  const hz = 390;
+  const isl = `M110,${hz} Q170,${hz - 30} 250,${hz - 34} Q360,${hz - 44} 470,${hz - 38} Q590,${hz - 32} 690,${hz} Z`;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D5} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <clipPath id={id("isl")}>
+          <rect x={100} y={hz - 140} width={600} height={140} />
+        </clipPath>
+        <Blur id={id("b")} sd={14} />
+        <Blur id={id("b2")} sd={5} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
+      {/* far shore */}
+      <path d={`M0,${hz} L0,${hz - 14} Q120,${hz - 22} 220,${hz - 10} L220,${hz} Z`} fill={D3} opacity={0.6} />
+      {/* the island: a hump of trees */}
+      <g clipPath={`url(#${id("isl")})`}>
+        <TreeLine seed={10021} x0={150} x1={660} y={hz - 18} hMin={50} hMax={120} fill={D1} />
+      </g>
+      <path d={isl} fill={D1} />
+      <g fill={D0}>
+        <path d={`M300,${hz - 40} L312,${hz - 150} L324,${hz - 40} Z`} />
+        <path d={`M520,${hz - 34} L530,${hz - 128} L540,${hz - 34} Z`} />
+      </g>
+      {/* reflection */}
+      <g opacity={0.45} filter={`url(#${id("b2")})`}>
+        <path d={`M120,${hz + 4} L680,${hz + 4} L620,${hz + 60} L180,${hz + 60} Z`} fill={D1} />
+      </g>
+      <g stroke={D5} strokeWidth={2.5} opacity={0.55}>
+        {Array.from({ length: 12 }).map((_, i) => {
+          const y = hz + 12 + i * 18 + i * i * 0.8;
+          const x = ((i * 173 + drift * 90) % 760) - 20;
+          return <line key={i} x1={x} y1={y} x2={x + 60 + i * 6} y2={y} />;
+        })}
+      </g>
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={2.4} minR={0.4} color={D0} opacity={0.35} dir="up" />
+      {/* fog banks */}
+      <g fill={D5} filter={`url(#${id("b")})`}>
+        <rect x={-120 + drift * 120} y={hz - 70} width={420} height={44} rx={22} opacity={0.75} />
+        <rect x={380 - drift * 80} y={hz - 30} width={520} height={50} rx={25} opacity={0.8} />
+        <rect x={-60 + drift * 60} y={hz + 10} width={600} height={36} rx={18} opacity={0.55} />
+        <rect x={240 + drift * 40} y={hz - 150} width={360} height={30} rx={15} opacity={0.4} />
+      </g>
+      <rect width={800} height={620} fill={D6} opacity={0.08} />
+    </svg>
+  );
+};
+
+/** OakHollow: centre of the shallow depression, and the oak's lowest branch tip (fractions). */
+export const OAK_HOLLOW = { x: 440 / 800, y: 478 / 620, rx: 120 / 800, ry: 34 / 620 };
+export const OAK_BRANCH = { x: 396 / 800, y: 274 / 620 };
+
+/** A broad oak at (0,0), crown spreading wide, one long low limb reaching right. */
+const Oak: React.FC<{ h: number; seed: number }> = ({ h, seed }) => {
+  const r = rng(seed);
+  const blobs = Array.from({ length: 14 }).map(() => ({
+    x: (r() - 0.5) * h * 1.1,
+    y: -h * 0.62 - r() * h * 0.28,
+    r: h * (0.12 + r() * 0.1),
+  }));
+  return (
+    <g fill={D0}>
+      <path d={`M${-h * 0.05},0 Q${-h * 0.03},${-h * 0.3} ${-h * 0.02},${-h * 0.55} L${h * 0.04},${-h * 0.55} Q${h * 0.05},${-h * 0.3} ${h * 0.09},0 Z`} />
+      <path d={`M0,${-h * 0.42} Q${h * 0.2},${-h * 0.5} ${h * 0.42},${-h * 0.5}`} stroke={D0} strokeWidth={h * 0.03} fill="none" />
+      <path d={`M0,${-h * 0.5} Q${-h * 0.2},${-h * 0.6} ${-h * 0.36},${-h * 0.62}`} stroke={D0} strokeWidth={h * 0.025} fill="none" />
+      {blobs.map((b, i) => (
+        <circle key={i} cx={b.x} cy={b.y} r={b.r} />
+      ))}
+      <ellipse cx={h * 0.44} cy={-h * 0.54} rx={h * 0.12} ry={h * 0.07} />
+    </g>
+  );
+};
+
+/**
+ * Beat 3: a lone oak in a clearing at dusk, a long low limb reaching out over a shallow, saucer-shaped
+ * hollow in the ground; woods far behind. drift 0..1 slides the low clouds.
+ */
+export const OakHollow: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("oakhol");
+  const hz = 360;
+  const hx = OAK_HOLLOW.x * 800;
+  const hy = OAK_HOLLOW.y * 620;
+  const r = rng(10031);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D5} />
+        </linearGradient>
+        <linearGradient id={id("gr")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <radialGradient id={id("dip")} cx="0.5" cy="0.4" r="0.6">
+          <stop offset="0" stopColor={D0} stopOpacity={0.95} />
+          <stop offset="1" stopColor={D1} stopOpacity={0.3} />
+        </radialGradient>
+        <Blur id={id("b")} sd={10} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      <g fill={D3} opacity={0.5} filter={`url(#${id("b")})`}>
+        <rect x={-40 + drift * 60} y={110} width={360} height={18} rx={9} />
+        <rect x={460 - drift * 40} y={170} width={380} height={14} rx={7} />
+      </g>
+      <TreeLine seed={10032} x0={-20} x1={820} y={hz} hMin={30} hMax={80} fill={D2} />
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("gr")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={2.4} minR={0.4} color={D0} opacity={0.35} dir="up" />
+      {/* grass tufts */}
+      <g stroke={D0} strokeWidth={2} opacity={0.5}>
+        {Array.from({ length: 70 }).map((_, i) => {
+          const x = r() * 800;
+          const y = hz + 20 + r() * 240;
+          return <line key={i} x1={x} y1={y} x2={x + (r() - 0.5) * 6} y2={y - 6 - r() * 7} />;
+        })}
+      </g>
+      {/* the hollow: a lit rim, a dark saucer */}
+      <ellipse cx={hx} cy={hy + 4} rx={OAK_HOLLOW.rx * 800 + 16} ry={OAK_HOLLOW.ry * 620 + 8} fill={D4} opacity={0.6} />
+      <ellipse cx={hx} cy={hy} rx={OAK_HOLLOW.rx * 800} ry={OAK_HOLLOW.ry * 620} fill={`url(#${id("dip")})`} />
+      <path d={`M${hx - 110},${hy - 4} Q${hx},${hy - 30} ${hx + 110},${hy - 4}`} stroke={D1} strokeWidth={4} fill="none" opacity={0.6} />
+      <ellipse cx={250} cy={hz + 132} rx={150} ry={14} fill={D0} opacity={0.4} filter={`url(#${id("b")})`} />
+      <g transform={`translate(220,${hz + 130})`}>
+        <Oak h={400} seed={10033} />
+      </g>
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base1/src/kit/scenes/oakisland-map.tsx src/kit/scenes/oakisland-map.tsx
--- docs/superpowers/sdd-ep10/snap/base1/src/kit/scenes/oakisland-map.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/oakisland-map.tsx	2026-12-08 11:16:58
@@ -0,0 +1,131 @@
+import React from "react";
+import { INK, PHOTO, rng } from "../inks";
+import { TYPE } from "../fonts";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+// Window: lon -64.75..-63.45, lat 44.88..44.16, onto 800 x 620 (cos-lat corrected, ~0.71).
+const X = (lon: number) => (lon + 64.75) * 615;
+const Y = (lat: number) => (44.88 - lat) * 862;
+const pts = (p: [number, number][]) => p.map(([lo, la]) => `${X(lo).toFixed(1)},${Y(la).toFixed(1)}`).join(" L");
+
+// Simplified south shore of Nova Scotia, Lunenburg to Halifax; land is everything north of this line.
+const COAST: [number, number][] = [
+  [-64.8, 44.2], [-64.62, 44.22], [-64.5, 44.25], [-64.4, 44.28], [-64.33, 44.31], [-64.26, 44.33], [-64.2, 44.36],
+  [-64.27, 44.39], [-64.33, 44.42], [-64.38, 44.46], [-64.36, 44.5], [-64.33, 44.53], [-64.28, 44.55], [-64.22, 44.56],
+  [-64.15, 44.555], [-64.1, 44.52], [-64.05, 44.47], [-64.01, 44.52], [-63.98, 44.6], [-63.94, 44.66], [-63.88, 44.61],
+  [-63.9, 44.54], [-63.92, 44.49], [-63.84, 44.46], [-63.72, 44.46], [-63.62, 44.47], [-63.55, 44.5], [-63.57, 44.58],
+  [-63.62, 44.66], [-63.66, 44.71], [-63.62, 44.72], [-63.57, 44.66], [-63.53, 44.61], [-63.48, 44.6], [-63.4, 44.61],
+];
+const LAND = `M${pts(COAST)} L850,-30 L-30,-30 Z`;
+
+const OAK = { x: X(-64.29), y: Y(44.513) };
+const HALIFAX = { x: X(-63.58), y: Y(44.65) };
+const BAY = { x: X(-64.2), y: Y(44.47) };
+const RING = { rx: 46, ry: 34 };
+
+// A scatter of the small islands in Mahone Bay (positions only roughly placed).
+const ISLES: [number, number, number][] = [
+  [-64.25, 44.5, 6], [-64.22, 44.52, 5], [-64.27, 44.48, 4], [-64.2, 44.49, 5], [-64.24, 44.535, 4], [-64.17, 44.51, 4],
+  [-64.31, 44.47, 4], [-64.14, 44.53, 3], [-64.18, 44.46, 3],
+];
+
+/** NovaScotiaMap anchors as fractions of the 800 x 620 box (for MarkerCircle / string / tags). */
+export const NS_MAP_POINTS = {
+  oakIsland: { x: OAK.x / 800, y: OAK.y / 620, rx: RING.rx / 800, ry: RING.ry / 620 },
+  mahoneBay: { x: BAY.x / 800, y: BAY.y / 620 },
+  halifax: { x: HALIFAX.x / 800, y: HALIFAX.y / 620 },
+};
+
+const Tag: React.FC<{ x: number; y: number; text: string; size?: number }> = ({ x, y, text, size = 42 }) => {
+  const wpx = text.length * size * 0.62 + 20;
+  return (
+    <g>
+      <rect x={x} y={y} width={wpx} height={size * 1.35} fill={PHOTO} />
+      <text x={x + 10} y={y + size * 1.02} fontFamily={TYPE} fontSize={size} fill={INK} letterSpacing={1}>
+        {text}
+      </text>
+    </g>
+  );
+};
+
+/**
+ * Beat 2: Nova Scotia's south shore from Lunenburg to Halifax, the Atlantic below, the island-studded
+ * notch of Mahone Bay. Oak Island is drawn a little larger than true and lit. highlight shows the built-in
+ * dashed slate ring on the island (turn it off before overlaying a red MarkerCircle at
+ * NS_MAP_POINTS.oakIsland). labels shows the HALIFAX and ATLANTIC tags (42 px in the box).
+ */
+export const NovaScotiaMap: React.FC<SceneProps & { highlight?: boolean; labels?: boolean }> = ({
+  w,
+  h,
+  drift = 0,
+  highlight = true,
+  labels = true,
+}) => {
+  const id = useIds("nsmap");
+  const r = rng(10011);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <linearGradient id={id("land")} x1="0" y1="0" x2="1" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+        <Blur id={id("b")} sd={3} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
+      {/* swell lines offshore */}
+      <g stroke={D3} strokeWidth={2} fill="none" opacity={0.6}>
+        {Array.from({ length: 9 }).map((_, i) => {
+          const y = 420 + i * 22;
+          const x = ((i * 137 + drift * 60) % 700) - 40;
+          return <path key={i} d={`M${x},${y} q20,-6 40,0 t40,0`} />;
+        })}
+      </g>
+      <path d={LAND} fill={D0} opacity={0.5} transform="translate(4,6)" filter={`url(#${id("b")})`} />
+      <path d={LAND} fill={`url(#${id("land")})`} stroke={D6} strokeWidth={3} strokeLinejoin="round" />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.7} color={D0} opacity={0.5} />
+      {/* graticule every quarter degree */}
+      <g stroke={D3} strokeWidth={1.2} opacity={0.45}>
+        {[-64.5, -64.25, -64, -63.75, -63.5].map((lo) => (
+          <line key={lo} x1={X(lo)} y1={0} x2={X(lo)} y2={620} />
+        ))}
+        {[44.75, 44.5, 44.25].map((la) => (
+          <line key={la} x1={0} y1={Y(la)} x2={800} y2={Y(la)} />
+        ))}
+      </g>
+      {/* forest stipple inland */}
+      <g fill={D2} opacity={0.45}>
+        {Array.from({ length: 70 }).map((_, i) => (
+          <circle key={i} cx={r() * 800} cy={10 + r() * 150} r={2 + r() * 3} />
+        ))}
+      </g>
+      <g fill={D4} stroke={D6} strokeWidth={1.5}>
+        {ISLES.map(([lo, la, s], i) => (
+          <ellipse key={i} cx={X(lo)} cy={Y(la)} rx={s} ry={s * 0.6} transform={`rotate(${-20 + i * 9} ${X(lo)} ${Y(la)})`} />
+        ))}
+      </g>
+      {/* Oak Island, palest land on the map */}
+            <path
+        d={`M${OAK.x - 15},${OAK.y + 2} Q${OAK.x - 10},${OAK.y - 9} ${OAK.x + 2},${OAK.y - 7} Q${OAK.x + 15},${OAK.y - 6} ${OAK.x + 14},${OAK.y + 3} Q${OAK.x + 4},${OAK.y + 9} ${OAK.x - 15},${OAK.y + 2} Z`}
+        fill={D6}
+        stroke={D0}
+        strokeWidth={2.5}
+      />
+      {/* Halifax */}
+      <rect x={HALIFAX.x - 8} y={HALIFAX.y - 8} width={16} height={16} fill={D0} stroke={D5} strokeWidth={2} />
+      {highlight ? (
+        <ellipse cx={OAK.x} cy={OAK.y} rx={RING.rx} ry={RING.ry} fill="none" stroke={D0} strokeWidth={3.5} strokeDasharray="12 9" />
+      ) : null}
+      {labels ? (
+        <>
+          <Tag x={HALIFAX.x - 232} y={HALIFAX.y - 96} text="HALIFAX" />
+          <Tag x={360} y={530} text="ATLANTIC" />
+        </>
+      ) : null}
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base1/src/kit/scenes/oakisland-section.tsx src/kit/scenes/oakisland-section.tsx
--- docs/superpowers/sdd-ep10/snap/base1/src/kit/scenes/oakisland-section.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/oakisland-section.tsx	2026-12-08 11:16:15
@@ -0,0 +1,220 @@
+import React from "react";
+import { INK, PHOTO, rng } from "../inks";
+import { TYPE } from "../fonts";
+import { D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+/** Banded earth / rock below y0 (a cross-section backdrop), with pebble stipple. */
+export const Strata: React.FC<{ y0: number; seed: number; bands?: number }> = ({ y0, seed, bands = 6 }) => {
+  const r = rng(seed);
+  const bh = (620 - y0) / bands;
+  const tones = [D2, D1, D2, D1, D0, D1, D0];
+  return (
+    <g>
+      {Array.from({ length: bands }).map((_, i) => {
+        const y = y0 + i * bh;
+        const a = (r() - 0.5) * 16;
+        return <path key={i} d={`M0,${y + a} Q400,${y - a} 800,${y + a * 0.5} L800,620 L0,620 Z`} fill={tones[i % tones.length]} />;
+      })}
+      <g fill={D3} opacity={0.5}>
+        {Array.from({ length: 110 }).map((_, i) => (
+          <ellipse key={i} cx={r() * 800} cy={y0 + 10 + r() * (610 - y0)} rx={2 + r() * 5} ry={1.5 + r() * 3} />
+        ))}
+      </g>
+    </g>
+  );
+};
+
+const Tag: React.FC<{ x: number; y: number; text: string; size?: number }> = ({ x, y, text, size = 42 }) => {
+  const wpx = text.length * size * 0.62 + 20;
+  return (
+    <g>
+      <rect x={x} y={y} width={wpx} height={size * 1.35} fill={PHOTO} />
+      <text x={x + 10} y={y + size * 1.02} fontFamily={TYPE} fontSize={size} fill={INK} letterSpacing={1}>
+        {text}
+      </text>
+    </g>
+  );
+};
+
+const GROUND = 80;
+const FT = 5.0; // px per foot
+const SX0 = 330;
+const SX1 = 470;
+const depthY = (ft: number) => GROUND + ft * FT;
+
+/** LogShaftSection anchors (fractions of the 800 x 620 box). depth(ft) gives the y fraction at that depth. */
+export const LOG_SHAFT = {
+  x: (SX0 + SX1) / 1600,
+  top: GROUND / 620,
+  halfW: (SX1 - SX0) / 1600,
+  depth: (ft: number) => depthY(ft) / 620,
+  /** the pale slab at the bottom of the legend (90 ft) */
+  stone: { x: (SX0 + SX1) / 1600, y: depthY(90) / 620 },
+};
+/** Depths (ft) of the built-in depth tags, for overlays that replace them. */
+export const LOG_SHAFT_TAGS = [30, 60, 90];
+
+/**
+ * Beat 4: cross-section of the legendary shaft: a column of loose fill cut through banded earth, crossed
+ * by a log platform every ten feet (10-80 ft) and a pale slab at 90 ft. layers 0..1 reveals the
+ * platforms top-down (the slab last). labels shows depth tags 30 FT / 60 FT / 90 FT (42 px) on the left.
+ */
+export const LogShaftSection: React.FC<SceneProps & { layers?: number; labels?: boolean }> = ({ w, h, layers = 1, labels = true }) => {
+  const id = useIds("oaklog");
+  const r = rng(10041);
+  const n = 9;
+  const shown = layers * n;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <rect width={800} height={GROUND} fill={D4} />
+      <Strata y0={GROUND} seed={10042} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.4} />
+      {/* grass line and a sapling for scale */}
+      <rect y={GROUND - 6} width={800} height={10} fill={D1} />
+      <g stroke={D1} strokeWidth={2}>
+        {Array.from({ length: 50 }).map((_, i) => {
+          const x = r() * 800;
+          return <line key={i} x1={x} y1={GROUND - 4} x2={x + (r() - 0.5) * 6} y2={GROUND - 12 - r() * 8} />;
+        })}
+      </g>
+      {/* the shaft of loose fill */}
+      <rect x={SX0} y={GROUND - 4} width={SX1 - SX0} height={620 - GROUND} fill={D3} />
+      <g fill={D2} opacity={0.7}>
+        {Array.from({ length: 60 }).map((_, i) => (
+          <circle key={i} cx={SX0 + 6 + r() * (SX1 - SX0 - 12)} cy={GROUND + r() * 530} r={1.5 + r() * 3} />
+        ))}
+      </g>
+      <g stroke={D0} strokeWidth={4}>
+        <line x1={SX0} y1={GROUND - 4} x2={SX0} y2={620} />
+        <line x1={SX1} y1={GROUND - 4} x2={SX1} y2={620} />
+      </g>
+      {/* log platforms, 10-80 ft, then the slab at 90 */}
+      {Array.from({ length: n }).map((_, i) => {
+        const o = Math.max(0, Math.min(1, shown - i));
+        if (o <= 0) return null;
+        const y = depthY((i + 1) * 10);
+        if (i === n - 1) {
+          return (
+            <g key={i} opacity={o}>
+              <rect x={SX0 - 4} y={y - 12} width={SX1 - SX0 + 8} height={24} fill={D5} stroke={D0} strokeWidth={3} />
+              <rect x={SX0 - 4} y={y + 6} width={SX1 - SX0 + 8} height={6} fill={D4} />
+            </g>
+          );
+        }
+        return (
+          <g key={i} opacity={o}>
+            <rect x={SX0 - 14} y={y - 12} width={SX1 - SX0 + 28} height={24} fill={D0} />
+            {Array.from({ length: 6 }).map((_, k) => (
+              <g key={k}>
+                <circle cx={SX0 - 2 + k * 28.8} cy={y} r={12} fill={D4} stroke={D0} strokeWidth={2} />
+                <circle cx={SX0 - 2 + k * 28.8} cy={y} r={5} fill="none" stroke={D2} strokeWidth={2} />
+              </g>
+            ))}
+          </g>
+        );
+      })}
+      {/* depth ruler on the right wall */}
+      <g stroke={D5} strokeWidth={2} opacity={0.7}>
+        <line x1={SX1 + 40} y1={GROUND} x2={SX1 + 40} y2={depthY(90)} />
+        {Array.from({ length: 10 }).map((_, i) => (
+          <line key={i} x1={SX1 + 32} y1={depthY(i * 10)} x2={SX1 + 48} y2={depthY(i * 10)} />
+        ))}
+      </g>
+      {labels
+        ? LOG_SHAFT_TAGS.map((ft) => {
+            const y = depthY(ft);
+            return (
+              <g key={ft}>
+                <line x1={250} y1={y} x2={SX0 - 16} y2={y} stroke={PHOTO} strokeWidth={2.5} opacity={0.9} />
+                <Tag x={98} y={y - 28} text={`${ft} FT`} />
+              </g>
+            );
+          })
+        : null}
+    </svg>
+  );
+};
+
+const FS0 = 300;
+const FS1 = 420;
+const F_GROUND = 120;
+const SEA = 220;
+const F_BOTTOM = 590;
+
+/** FloodedShaft anchors (fractions of the 800 x 620 box). */
+export const FLOODED_SHAFT = { x: (FS0 + FS1) / 1600, top: F_GROUND / 620, bottom: F_BOTTOM / 620, seaLevel: SEA / 620 };
+/** Water surface in FloodedShaft for water 0..1 (fraction of the box height); water 1 = sea level. */
+export const floodedWaterY = (water: number) => (F_BOTTOM - Math.max(0, Math.min(1, water)) * (F_BOTTOM - SEA)) / 620;
+
+/**
+ * Beat 7: cross-section of an open, timbered shaft near the shore; the sea to the right, its level marked
+ * by a dashed line across the section. water 0..1 fills the shaft from the bottom up to that sea level.
+ * drift 0..1 moves the ripples.
+ */
+export const FloodedShaft: React.FC<SceneProps & { water?: number }> = ({ w, h, water = 0.5, drift = 0 }) => {
+  const id = useIds("oakfld");
+  const wy = floodedWaterY(water) * 620;
+  const r = rng(10051);
+  const shore = `M0,${F_GROUND} L560,${F_GROUND} Q620,${F_GROUND + 10} 660,${SEA} L700,${SEA + 60} Q760,${SEA + 110} 800,${SEA + 120} L800,620 L0,620 Z`;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <clipPath id={id("earth")}>
+          <path d={shore} />
+        </clipPath>
+        <linearGradient id={id("wat")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="1" stopColor={D2} />
+        </linearGradient>
+      </defs>
+      <rect width={800} height={620} fill={D4} />
+      <rect y={SEA} width={800} height={620 - SEA} fill={`url(#${id("wat")})`} />
+      <g clipPath={`url(#${id("earth")})`}>
+        <Strata y0={F_GROUND} seed={10052} bands={7} />
+      </g>
+      <path d={shore} fill="none" stroke={D1} strokeWidth={6} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.4} />
+      {/* sea level, dashed across the section */}
+      <line x1={0} y1={SEA} x2={800} y2={SEA} stroke={D5} strokeWidth={2.5} strokeDasharray="14 10" opacity={0.75} />
+      <g stroke={D6} strokeWidth={2.5} opacity={0.7}>
+        {[0, 1, 2].map((i) => {
+          const x = 680 + ((i * 47 + drift * 50) % 110);
+          return <path key={i} d={`M${x},${SEA + 8 + i * 10} q8,-5 16,0 t16,0`} fill="none" />;
+        })}
+      </g>
+      {/* the open shaft and its cribbing */}
+      <rect x={FS0} y={F_GROUND} width={FS1 - FS0} height={F_BOTTOM - F_GROUND} fill={D0} />
+      <rect x={FS0} y={F_BOTTOM} width={FS1 - FS0} height={620 - F_BOTTOM} fill={D1} />
+      <rect x={FS0} y={wy} width={FS1 - FS0} height={F_BOTTOM - wy} fill={`url(#${id("wat")})`} />
+      <rect x={FS0} y={wy - 2} width={FS1 - FS0} height={5} fill={D6} />
+      <g stroke={D6} strokeWidth={2} opacity={0.6} fill="none">
+        {[0, 1].map((i) => {
+          const x = FS0 + 10 + ((i * 50 + drift * 60) % 80);
+          return <path key={i} d={`M${x},${wy + 14 + i * 12} q7,-4 14,0 t14,0`} />;
+        })}
+      </g>
+      <g fill={D2} stroke={D0} strokeWidth={2}>
+        {Array.from({ length: 12 }).map((_, i) => {
+          const y = F_GROUND + 10 + i * 40;
+          return (
+            <g key={i}>
+              <rect x={FS0 - 14} y={y} width={14} height={30} />
+              <rect x={FS1} y={y} width={14} height={30} />
+            </g>
+          );
+        })}
+      </g>
+      {/* seepage in the wall below the sea line */}
+      <g stroke={D5} strokeWidth={2} opacity={0.6}>
+        {Array.from({ length: 10 }).map((_, i) => {
+          const x = FS1 + 18 + r() * 120;
+          const y = SEA + 40 + r() * 300;
+          return <line key={i} x1={x} y1={y} x2={x - 14 - r() * 16} y2={y + 4 + r() * 6} />;
+        })}
+      </g>
+      {/* collar planks at the surface */}
+      <rect x={FS0 - 40} y={F_GROUND - 10} width={40} height={12} fill={D1} />
+      <rect x={FS1} y={F_GROUND - 10} width={40} height={12} fill={D1} />
+    </svg>
+  );
+};
```
