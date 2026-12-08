# Ep08 Task 1 review package (ep07 concurrent edits excluded; Root.tsx diff may include Ep07 T3 lines — Ep08 owns only KitSheetEp08 registration)

## package.json diff
```diff
--- docs/superpowers/sdd-ep08/snap/base1/package.json	2026-12-08 10:39:42
+++ package.json	2026-12-08 10:44:53
@@ -15,16 +15,20 @@
     "still:kit05": "remotion still src/index.ts KitSheetEp05 docs/screenshots/kit-sheet-ep05.png",
     "still:kit06": "remotion still src/index.ts KitSheetEp06 docs/screenshots/kit-sheet-ep06.png",
     "still:kit07": "remotion still src/index.ts KitSheetEp07 docs/screenshots/kit-sheet-ep07.png",
+    "still:kit08": "remotion still src/index.ts KitSheetEp08 docs/screenshots/kit-sheet-ep08.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
     "stills:ep04": "node scripts/render_beat_stills.mjs ep04",
     "stills:ep05": "node scripts/render_beat_stills.mjs ep05",
     "stills:ep06": "node scripts/render_beat_stills.mjs ep06",
+    "stills:ep07": "node scripts/render_beat_stills.mjs ep07",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-mary-celeste.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-roanoke.mp4 --codec=h264",
     "render:ep03": "remotion render src/index.ts Ep03 out/ep03-voynich.mp4 --codec=h264",
-    "render:ep04": "remotion render src/index.ts Ep04 out/ep04-flannan-isles.mp4 --codec=h264"
+    "render:ep04": "remotion render src/index.ts Ep04 out/ep04-flannan-isles.mp4 --codec=h264",
+    "render:ep05": "remotion render src/index.ts Ep05 out/ep05-db-cooper.mp4 --codec=h264",
+    "render:ep06": "remotion render src/index.ts Ep06 out/ep06-wow-signal.mp4 --codec=h264"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",
```

## src diff
```diff
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base1/src/KitSheetEp08.tsx src/KitSheetEp08.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/KitSheetEp08.tsx	1970-01-01 08:00:00
+++ src/KitSheetEp08.tsx	2026-12-08 10:44:20
@@ -0,0 +1,93 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import {
+  BLANK_FIGURE_HEAD,
+  BlankFigureTv,
+  BroadcastTower,
+  CHICAGO_ANTENNAS,
+  ChicagoTowers,
+  CrtStatic,
+  Desk,
+  Grain,
+  INK,
+  LampAndVignette,
+  LivingRoomTv,
+  MANILA,
+  MICROWAVE_DISH,
+  MarkerCircle,
+  MarkerNote,
+  MicrowaveDish,
+  NewsDeskTv,
+  PHOTO,
+  Print,
+  StencilTitle,
+  SwitchRack,
+  Typed,
+} from "./kit";
+
+export const KIT08_W = 2160;
+export const KIT08_H = 3360;
+
+const SCENES: [string, React.ReactNode][] = [
+  ["CRT STATIC", <CrtStatic drift={0.3} />],
+  ["CHICAGO TOWERS", <ChicagoTowers />],
+  ["NEWS DESK TV", <NewsDeskTv />],
+  ["NEWS DESK · BLACK 0.6", <NewsDeskTv black={0.6} />],
+  ["NEWS DESK · BLACK 1", <NewsDeskTv black={1} />],
+  ["BLANK FIGURE TV", <BlankFigureTv drift={0.2} />],
+  ["SWITCH RACK · FLIP 0", <SwitchRack drift={0.2} />],
+  ["SWITCH RACK · FLIP 0.5", <SwitchRack drift={0.4} flip={0.5} />],
+  ["SWITCH RACK · FLIP 1", <SwitchRack drift={0.6} flip={1} />],
+  ["LIVING ROOM TV", <LivingRoomTv drift={0.5} />],
+  ["BROADCAST TOWER", <BroadcastTower />],
+  ["MICROWAVE · BEAM 0.4", <MicrowaveDish beam={0.4} />],
+];
+
+const COLS = 3;
+const PW = 680;
+const PH = 540;
+const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });
+
+/** Ep08 (broadcast intrusion) evidence art: every new scene, mid-states and three overlay-anchor checks. */
+export const KitSheetEp08: React.FC = () => {
+  const bw = 640;
+  const bh = (bw * 620) / 800;
+  const slot = (i: number) => ({ x: cell(i).x + 20, y: cell(i).y + 10 });
+  const a = slot(12);
+  const b = slot(13);
+  const c = slot(14);
+  const hd = BLANK_FIGURE_HEAD;
+  const md = MICROWAVE_DISH;
+  const ca = CHICAGO_ANTENNAS;
+  return (
+    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
+      <Desk cx={1080} cy={1700} w={KIT08_W} h={KIT08_H * 1.15} />
+      <StencilTitle lines={["CASE 08 · THE NIGHT TV WAS HIJACKED"]} x={60} y={70} size={100} />
+      <Typed text="EP08 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
+      {SCENES.map(([name, scene], i) => {
+        const { x, y } = cell(i);
+        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
+      })}
+      {/* anchor check 1: red loop round the blank figure's head */}
+      <div style={{ position: "absolute", left: a.x, top: a.y, width: bw, height: bh, overflow: "hidden" }}>
+        <BlankFigureTv w={bw} h={bh} />
+        <MarkerCircle x={hd.x * bw} y={hd.y * bh} rx={hd.r * bw * 1.5} ry={hd.r * bw * 1.7} rot={-6} />
+      </div>
+      {/* anchor check 2: dish at full beam, red loop on the receiving tower, marker note */}
+      <div style={{ position: "absolute", left: b.x, top: b.y, width: bw, height: bh, overflow: "hidden" }}>
+        <MicrowaveDish w={bw} h={bh} />
+        <MarkerCircle x={md.tower.x * bw} y={md.tower.y * bh + 40} rx={46} ry={80} rot={-4} />
+        <MarkerNote text="WHO HAD THE GEAR?" x={30} y={30} size={52} rot={-5} />
+      </div>
+      {/* anchor check 3: skyline, built-in tag off, typed tag and red loops on the antenna tips */}
+      <div style={{ position: "absolute", left: c.x, top: c.y, width: bw, height: bh, overflow: "hidden" }}>
+        <ChicagoTowers w={bw} h={bh} labels={false} />
+        <MarkerCircle x={ca.left.x * bw - 6} y={ca.left.y * bh + 40} rx={34} ry={50} rot={-4} />
+        <MarkerCircle x={ca.right.x * bw - 6} y={ca.right.y * bh + 30} rx={30} ry={44} rot={4} />
+        <Typed text="WGN-TV · CHICAGO" x={30} y={bh - 90} size={34} caret={false} style={{ background: PHOTO, padding: "4px 10px" }} />
+      </div>
+      <LampAndVignette cx={1080} cy={1700} w={KIT08_W} h={KIT08_H * 1.15} />
+      <Grain seed={11} w={KIT08_W} h={KIT08_H} />
+    </AbsoluteFill>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/Root.tsx	2026-12-08 10:39:42
+++ src/Root.tsx	2026-12-08 10:44:46
@@ -21,9 +21,13 @@
 import { timeline as ep05Timeline } from "./episodes/ep05/timeline";
 import { Ep06 } from "./episodes/ep06/Ep06";
 import { timeline as ep06Timeline } from "./episodes/ep06/timeline";
+import { Ep07 } from "./episodes/ep07/Ep07";
+import { timeline as ep07Timeline } from "./episodes/ep07/timeline";
+import { KitSheetEp08, KIT08_W, KIT08_H } from "./KitSheetEp08";
 
 export const RemotionRoot: React.FC = () => (
   <>
+    <Still id="KitSheetEp08" component={KitSheetEp08} width={KIT08_W} height={KIT08_H} />
     <Still id="NoirHook" component={NoirHook} width={1080} height={1920} />
     <Still id="NoirBeat" component={NoirBeat} width={1080} height={1920} />
     <Still id="KitSheet" component={KitSheet} width={KIT_W} height={KIT_H} />
@@ -85,6 +89,15 @@
       fps={ep06Timeline.fps}
       width={ep06Timeline.width}
       height={ep06Timeline.height}
+      defaultProps={{ guides: false }}
+    />
+    <Composition
+      id="Ep07"
+      component={Ep07}
+      durationInFrames={ep07Timeline.totalFrames}
+      fps={ep07Timeline.fps}
+      width={ep07Timeline.width}
+      height={ep07Timeline.height}
       defaultProps={{ guides: false }}
     />
   </>
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base1/src/kit/scenes/index.ts src/kit/scenes/index.ts
--- docs/superpowers/sdd-ep08/snap/base1/src/kit/scenes/index.ts	2026-12-08 10:39:42
+++ src/kit/scenes/index.ts	2026-12-08 10:43:53
@@ -32,3 +32,7 @@
 export { ElectraOverSea, HowlandSpeck, SearchPlaneSea, HOWLAND_POINT } from "./earhart-sea";
 export { ItascaCutter, RadioSet, SonarStrip, SONAR_BLOB } from "./earhart-objects";
 export { WorldRouteMap, NikumaroroAtoll, WORLD_ROUTE_POINTS, NIKUMARORO_POINT } from "./earhart-map";
+export { TvSet, StaticNoise, LatticeTower, ArmchairBack, CityBlocks, MicrowaveDrum, TV_SCREEN } from "./intrusion-shapes";
+export { CrtStatic, NewsDeskTv, BlankFigureTv, LivingRoomTv, BLANK_FIGURE_HEAD } from "./intrusion-tv";
+export { ChicagoTowers, BroadcastTower, MicrowaveDish, CHICAGO_ANTENNAS, TOWER_BEACON, MICROWAVE_DISH } from "./intrusion-city";
+export { SwitchRack, SWITCH_PIVOT } from "./intrusion-rack";
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base1/src/kit/scenes/intrusion-city.tsx src/kit/scenes/intrusion-city.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/kit/scenes/intrusion-city.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/intrusion-city.tsx	2026-12-08 10:51:21
@@ -0,0 +1,222 @@
+import React from "react";
+import { INK, PHOTO, RED, rng } from "../inks";
+import { TYPE } from "../fonts";
+import { clamp01 } from "../anim";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { CityBlocks, LatticeTower, MicrowaveDrum } from "./intrusion-shapes";
+
+const Stars: React.FC<{ seed: number; n: number; yMax: number }> = ({ seed, n, yMax }) => {
+  const r = rng(seed);
+  return (
+    <g fill={D5}>
+      {Array.from({ length: n }).map((_, i) => (
+        <circle key={i} cx={r() * 800} cy={r() * yMax} r={0.6 + r() * 1.2} opacity={0.3 + r() * 0.5} />
+      ))}
+    </g>
+  );
+};
+
+/** Antenna tips on ChicagoTowers' two tallest towers (fractions of the 800 x 620 box). */
+export const CHICAGO_ANTENNAS = { left: { x: 382 / 800, y: 64 / 620 }, right: { x: 606 / 800, y: 92 / 620 } };
+
+/**
+ * Beat 2: the Chicago skyline at night under a city-glow sky, the two tallest towers carrying broadcast
+ * antennas (a stepped tube tower and a tapered, cross-braced tower). labels shows one built-in typed
+ * tag "TV ANTENNAS" (42 px in the box, top left) with leaders to both antenna tips. drift 0..1 slides the haze.
+ */
+export const ChicagoTowers: React.FC<SceneProps & { labels?: boolean }> = ({ w, h, drift = 0, labels = true }) => {
+  const id = useIds("intchi");
+  const hz = 500;
+  const L = { x: CHICAGO_ANTENNAS.left.x * 800, y: CHICAGO_ANTENNAS.left.y * 620 };
+  const R = { x: CHICAGO_ANTENNAS.right.x * 800, y: CHICAGO_ANTENNAS.right.y * 620 };
+  const tag = "TV ANTENNAS";
+  const ts = 42;
+  const tw = tag.length * ts * 0.62 + 20;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D1} />
+          <stop offset="0.55" stopColor={D2} />
+          <stop offset="1" stopColor={D4} />
+        </linearGradient>
+        <Blur id={id("b")} sd={14} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={7} maxR={2.6} minR={0.4} color={D0} opacity={0.4} />
+      <Stars seed={811} n={50} yMax={240} />
+      <ellipse cx={360 + drift * 50} cy={hz - 30} rx={480} ry={70} fill={D5} opacity={0.35} filter={`url(#${id("b")})`} />
+      <CityBlocks seed={812} x0={-20} x1={820} y={hz} hMin={50} hMax={150} fill={D1} lit={D3} />
+      {/* stepped tube tower, twin antennas */}
+      <g fill={D0}>
+        <rect x={340} y={200} width={90} height={hz - 198} />
+        <rect x={350} y={150} width={66} height={60} />
+        <rect x={356} y={120} width={40} height={40} />
+      </g>
+      <g stroke={D0} strokeWidth={5} strokeLinecap="round">
+        <line x1={L.x} y1={120} x2={L.x} y2={L.y} />
+        <line x1={370} y1={120} x2={370} y2={76} />
+      </g>
+      {/* tapered, cross-braced tower, twin antennas */}
+      <path d={`M556,${hz} L656,${hz} L630,170 L582,170 Z`} fill={D0} />
+      <g stroke={D2} strokeWidth={3} opacity={0.8}>
+        {[[hz, 380], [380, 270], [270, 170]].map(([y0, y1]) => {
+          const xl0 = 556 + ((hz - y0) / (hz - 170)) * 26;
+          const xr0 = 656 - ((hz - y0) / (hz - 170)) * 26;
+          const xl1 = 556 + ((hz - y1) / (hz - 170)) * 26;
+          const xr1 = 656 - ((hz - y1) / (hz - 170)) * 26;
+          return <path key={y0} d={`M${xl0},${y0} L${xr1},${y1} M${xr0},${y0} L${xl1},${y1} M${xl1},${y1} L${xr1},${y1}`} fill="none" />;
+        })}
+      </g>
+      <g stroke={D0} strokeWidth={5} strokeLinecap="round">
+        <line x1={592} y1={172} x2={592} y2={104} />
+        <line x1={R.x} y1={172} x2={R.x} y2={R.y} />
+      </g>
+      <CityBlocks seed={813} x0={-20} x1={820} y={hz + 10} hMin={20} hMax={70} fill={D0} lit={D4} />
+      {/* lakefront drive and water at the bottom */}
+      <rect y={hz + 8} width={800} height={620 - hz - 8} fill={D0} />
+      <g stroke={D3} strokeWidth={2} opacity={0.45}>
+        {[530, 556, 586].map((y, i) => (
+          <line key={y} x1={40 + i * 30 + drift * 20} y1={y} x2={360 + i * 60 + drift * 20} y2={y} />
+        ))}
+      </g>
+      {labels ? (
+        <g>
+          <g stroke={PHOTO} strokeWidth={2.5} opacity={0.85}>
+            <line x1={30 + tw} y1={172} x2={L.x - 8} y2={L.y + 24} />
+            <line x1={30 + tw} y1={184} x2={R.x - 8} y2={R.y + 20} />
+          </g>
+          <rect x={30} y={150} width={tw} height={ts * 1.35} fill={PHOTO} />
+          <text x={40} y={150 + ts * 1.02} fontFamily={TYPE} fontSize={ts} fill={INK} letterSpacing={1}>
+            {tag}
+          </text>
+        </g>
+      ) : null}
+    </svg>
+  );
+};
+
+/** BroadcastTower's beacon (fractions of the 800 x 620 box). */
+export const TOWER_BEACON = { x: 400 / 800, y: 96 / 620 };
+
+/**
+ * Beat 7: a lone guyed lattice transmitter tower at night over a dark field, a small transmitter hut
+ * at its foot, the red aircraft beacon at the top. beacon 0..1 is the beacon's brightness (blink it
+ * in the beat); drift 0..1 slides the clouds.
+ */
+export const BroadcastTower: React.FC<SceneProps & { beacon?: number }> = ({ w, h, drift = 0, beacon = 1 }) => {
+  const id = useIds("inttower");
+  const hz = 540;
+  const bx = TOWER_BEACON.x * 800;
+  const by = TOWER_BEACON.y * 620;
+  const k = clamp01(beacon);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="0.6" stopColor={D2} />
+          <stop offset="1" stopColor={D4} />
+        </linearGradient>
+        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={RED} stopOpacity={0.8} />
+          <stop offset="1" stopColor={RED} stopOpacity={0} />
+        </radialGradient>
+        <Blur id={id("b")} sd={12} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={7} maxR={2.6} minR={0.4} color={D0} opacity={0.4} />
+      <Stars seed={821} n={70} yMax={300} />
+      <g fill={D3} opacity={0.4} filter={`url(#${id("b")})`}>
+        <rect x={-80 + drift * 50} y={200} width={420} height={20} rx={10} />
+        <rect x={460 + drift * 30} y={260} width={420} height={16} rx={8} />
+      </g>
+      {/* guy wires */}
+      <g stroke={D1} strokeWidth={2}>
+        {[150, 300].map((y) => (
+          <g key={y}>
+            <line x1={bx} y1={y} x2={70} y2={hz} />
+            <line x1={bx} y1={y} x2={730} y2={hz} />
+          </g>
+        ))}
+      </g>
+      <g transform={`translate(${bx},${hz})`}>
+        <LatticeTower h={hz - by - 10} base={110} whip={0} stroke={4} />
+      </g>
+      <rect y={hz} width={800} height={620 - hz} fill={D0} />
+      <g transform={`translate(${bx + 70},${hz})`} fill={D0}>
+        <rect x={0} y={-34} width={90} height={36} />
+        <path d="M-6,-34 L45,-52 L96,-34 Z" />
+      </g>
+      <circle cx={bx} cy={by} r={60} fill={`url(#${id("glow")})`} opacity={k} />
+      <circle cx={bx} cy={by} r={9} fill={RED} opacity={0.35 + 0.65 * k} />
+    </svg>
+  );
+};
+
+/** MicrowaveDish anchors: the dish face and the receiving tower top (fractions of the 800 x 620 box). */
+export const MICROWAVE_DISH = { dish: { x: 262 / 800, y: 300 / 620 }, tower: { x: 670 / 800, y: 250 / 620 } };
+
+/**
+ * Beat 8: a drum microwave dish on a rooftop mast, aimed across the night city at a distant tower.
+ * beam 0..1 sends pale beam arcs out from the dish until they reach the tower. drift 0..1 slides the haze.
+ */
+export const MicrowaveDish: React.FC<SceneProps & { beam?: number }> = ({ w, h, drift = 0, beam = 1 }) => {
+  const id = useIds("intdish");
+  const roof = 470;
+  const dx = MICROWAVE_DISH.dish.x * 800;
+  const dy = MICROWAVE_DISH.dish.y * 620;
+  const tx = MICROWAVE_DISH.tower.x * 800;
+  const ty = MICROWAVE_DISH.tower.y * 620;
+  const ang = (Math.atan2(ty - dy, tx - dx) * 180) / Math.PI;
+  const reach = Math.hypot(tx - dx, ty - dy);
+  const arcs = 7;
+  const b = clamp01(beam);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D1} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+        <Blur id={id("b")} sd={12} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={roof} bands={6} maxR={2.6} minR={0.5} color={D0} opacity={0.4} />
+      <ellipse cx={500 + drift * 40} cy={420} rx={420} ry={50} fill={D4} opacity={0.35} filter={`url(#${id("b")})`} />
+      <CityBlocks seed={831} x0={-20} x1={820} y={430} hMin={20} hMax={90} fill={D2} lit={D4} />
+      <g transform={`translate(${tx},${ty + 180})`}>
+        <LatticeTower h={176} base={40} whip={0} stroke={2.6} fill={D1} />
+      </g>
+      {/* beam arcs */}
+      <g transform={`translate(${dx + 20},${dy}) rotate(${ang})`} fill="none" stroke={D6} strokeLinecap="round">
+        {Array.from({ length: arcs }).map((_, i) => {
+          const t = (i + 1) / arcs;
+          if (t > b + 1e-6) return null;
+          const r = 30 + (reach - 40) * t;
+          const half = 0.42 - 0.2 * t;
+          return (
+            <path
+              key={i}
+              d={`M${r * Math.cos(-half)},${r * Math.sin(-half)} A${r},${r} 0 0 1 ${r * Math.cos(half)},${r * Math.sin(half)}`}
+              strokeWidth={6 - 3 * t}
+              opacity={0.9 - 0.45 * t}
+            />
+          );
+        })}
+      </g>
+      {/* rooftop: parapet, mast and dish, a vent stack */}
+      <rect y={roof} width={800} height={620 - roof} fill={D0} />
+      <rect y={roof - 8} width={800} height={10} fill={D1} />
+      <g fill={D0}>
+        <rect x={dx - 38} y={dy + 60} width={14} height={roof - dy - 60} />
+        <path d={`M${dx - 76},${roof} L${dx - 31},${dy + 120} L${dx + 14},${roof}`} fill="none" stroke={D0} strokeWidth={6} />
+        <rect x={560} y={roof - 50} width={36} height={52} />
+        <rect x={552} y={roof - 58} width={52} height={10} />
+      </g>
+      <g transform={`translate(${dx},${dy}) rotate(${ang})`}>
+        <MicrowaveDrum fill={D0} face={D3} />
+      </g>
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base1/src/kit/scenes/intrusion-rack.tsx src/kit/scenes/intrusion-rack.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/kit/scenes/intrusion-rack.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/intrusion-rack.tsx	2026-12-08 10:43:43
@@ -0,0 +1,117 @@
+import React from "react";
+import { clamp01, easeInOutCubic } from "../anim";
+import { D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { StaticNoise } from "./intrusion-shapes";
+
+/** SwitchRack's big lever pivot (fractions of the 800 x 620 box). */
+export const SWITCH_PIVOT = { x: 400 / 800, y: 410 / 620 };
+
+/** Round panel meter with a needle at fraction v (0 left .. 1 right), centred on (x,y). */
+const Meter: React.FC<{ x: number; y: number; v: number }> = ({ x, y, v }) => {
+  const a = (-130 + v * 80) * (Math.PI / 180);
+  return (
+    <g>
+      <rect x={x - 34} y={y - 30} width={68} height={52} rx={6} fill={D1} />
+      <path d={`M${x - 26},${y + 12} A30,30 0 0 1 ${x + 26},${y + 12} Z`} fill={D5} />
+      <line x1={x} y1={y + 12} x2={x + Math.cos(a) * 28} y2={y + 12 + Math.sin(a) * 28} stroke={D0} strokeWidth={2.5} strokeLinecap="round" />
+    </g>
+  );
+};
+
+/**
+ * Beat 5: a control-room equipment rack: a small monitor on top, a row of panel meters, a big
+ * frequency-change lever on a plate with two indicator lamps, patch jacks with drooping cords below.
+ * flip 0..1 throws the lever from left to right; the left lamp goes dark, the right lamp lights,
+ * and the monitor's snow clears to a calm picture. drift 0..1 re-rolls the snow and nudges the meters.
+ */
+export const SwitchRack: React.FC<SceneProps & { flip?: number }> = ({ w, h, drift = 0, flip = 0 }) => {
+  const id = useIds("intrack");
+  const f = easeInOutCubic(clamp01(flip));
+  const px = SWITCH_PIVOT.x * 800;
+  const py = SWITCH_PIVOT.y * 620;
+  const lever = -48 + 96 * f; // degrees from vertical
+  const la = (lever * Math.PI) / 180;
+  const tip = { x: px + Math.sin(la) * 120, y: py - Math.cos(la) * 120 };
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("wall")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <clipPath id={id("mon")}>
+          <rect x={300} y={70} width={200} height={112} rx={10} />
+        </clipPath>
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("wall")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.4} />
+      {/* neighbouring racks, darker and out of the light */}
+      <g fill={D0} opacity={0.7}>
+        <rect x={20} y={30} width={170} height={600} />
+        <rect x={610} y={30} width={170} height={600} />
+      </g>
+      <g fill={D2} opacity={0.5}>
+        {[80, 150, 220, 290, 360, 430, 500].map((y) => (
+          <g key={y}>
+            <rect x={34} y={y} width={142} height={40} />
+            <rect x={624} y={y} width={142} height={40} />
+          </g>
+        ))}
+      </g>
+      {/* the rack frame */}
+      <rect x={230} y={30} width={340} height={600} fill={D0} />
+      <g fill={D2}>
+        {Array.from({ length: 28 }).map((_, i) => (
+          <g key={i}>
+            <rect x={240} y={44 + i * 21} width={6} height={6} />
+            <rect x={554} y={44 + i * 21} width={6} height={6} />
+          </g>
+        ))}
+      </g>
+      {/* monitor */}
+      <rect x={288} y={58} width={224} height={136} rx={14} fill={D1} />
+      <g clipPath={`url(#${id("mon")})`}>
+        <rect x={300} y={70} width={200} height={112} fill={D3} />
+        <rect x={300} y={140} width={200} height={42} fill={D2} />
+        <g opacity={1 - f}>
+          <StaticNoise x={300} y={70} w={200} h={112} seed={871 + Math.floor(drift * 24)} />
+        </g>
+      </g>
+      <rect x={300} y={70} width={200} height={112} rx={10} fill="none" stroke={D0} strokeWidth={4} />
+      {/* meters */}
+      <rect x={254} y={214} width={292} height={78} fill={D2} />
+      {[0, 1, 2].map((i) => (
+        <Meter key={i} x={306 + i * 94} y={256} v={0.3 + 0.4 * Math.abs(Math.sin(drift * 9 + i * 1.7)) * (i === 1 ? 1 - f * 0.6 : 1)} />
+      ))}
+      {/* switch plate, two lamps, the big lever */}
+      <rect x={254} y={306} width={292} height={168} fill={D3} />
+      <rect x={254} y={306} width={292} height={168} fill="none" stroke={D0} strokeWidth={4} />
+      <g stroke={D0} strokeWidth={4} strokeLinecap="round">
+        <line x1={px - 96} y1={py - 82} x2={px - 80} y2={py - 68} />
+        <line x1={px + 96} y1={py - 82} x2={px + 80} y2={py - 68} />
+      </g>
+      <circle cx={px - 106} cy={py - 2} r={14} fill={D0} />
+      <circle cx={px + 106} cy={py - 2} r={14} fill={D0} />
+      <circle cx={px - 106} cy={py - 2} r={10} fill={D6} opacity={1 - f} />
+      <circle cx={px + 106} cy={py - 2} r={10} fill={D6} opacity={f} />
+      <rect x={px - 50} y={py - 22} width={100} height={44} rx={8} fill={D1} />
+      <line x1={px} y1={py} x2={tip.x} y2={tip.y} stroke={D0} strokeWidth={22} strokeLinecap="round" />
+      <line x1={px} y1={py} x2={tip.x} y2={tip.y} stroke={D4} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
+      <circle cx={tip.x} cy={tip.y} r={22} fill={D0} />
+      <circle cx={tip.x - 6} cy={tip.y - 6} r={6} fill={D4} opacity={0.7} />
+      <circle cx={px} cy={py} r={18} fill={D0} />
+      {/* patch bay and cords */}
+      <rect x={254} y={490} width={292} height={90} fill={D2} />
+      <g fill={D0}>
+        {Array.from({ length: 24 }).map((_, i) => (
+          <circle key={i} cx={274 + (i % 12) * 23} cy={512 + Math.floor(i / 12) * 34} r={5} />
+        ))}
+      </g>
+      <g stroke={D0} strokeWidth={5} fill="none" strokeLinecap="round">
+        <path d="M297,512 Q330,600 412,546" />
+        <path d="M366,512 Q420,610 504,512" />
+        <path d="M458,546 Q470,620 530,600" />
+      </g>
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base1/src/kit/scenes/intrusion-shapes.tsx src/kit/scenes/intrusion-shapes.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/kit/scenes/intrusion-shapes.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/intrusion-shapes.tsx	2026-12-08 10:41:59
@@ -0,0 +1,205 @@
+import React from "react";
+import { rng } from "../inks";
+import { D0, D1, D2, D3, D4, D5, D6 } from "./tones";
+
+/** The picture tube's box in TvSet's local frame (cabinet centred on 0,0, feet on y=148). */
+export const TV_SCREEN = { x: -166, y: -106, w: 232, h: 202 };
+const S = TV_SCREEN;
+// slightly bulged tube face: straight-ish edges bowing outward, big rounded corners
+const SCREEN_D = `M${S.x + 34},${S.y} Q${S.x + S.w / 2},${S.y - 8} ${S.x + S.w - 34},${S.y} Q${S.x + S.w},${S.y} ${S.x + S.w},${S.y + 34}
+  Q${S.x + S.w + 7},${S.y + S.h / 2} ${S.x + S.w},${S.y + S.h - 34} Q${S.x + S.w},${S.y + S.h} ${S.x + S.w - 34},${S.y + S.h}
+  Q${S.x + S.w / 2},${S.y + S.h + 8} ${S.x + 34},${S.y + S.h} Q${S.x},${S.y + S.h} ${S.x},${S.y + S.h - 34}
+  Q${S.x - 7},${S.y + S.h / 2} ${S.x},${S.y + 34} Q${S.x},${S.y} ${S.x + 34},${S.y} Z`;
+
+/**
+ * A 1980s wood-cabinet CRT television, front view, centred on (0,0): cabinet x -200..200, y -140..130,
+ * feet to y=148. The tube sits left (TV_SCREEN), a knob-and-grille panel right. children are drawn
+ * in the same local frame, clipped to the tube face, with a curved-glass vignette and glint on top.
+ * ears adds a rabbit-ear aerial (tips about y=-262).
+ */
+export const TvSet: React.FC<{ id: string; fill?: string; trim?: string; ears?: boolean; children?: React.ReactNode }> = ({
+  id,
+  fill = D1,
+  trim = D3,
+  ears = true,
+  children,
+}) => (
+  <g>
+    <defs>
+      <clipPath id={`${id}clip`}>
+        <path d={SCREEN_D} />
+      </clipPath>
+      <radialGradient id={`${id}vig`} cx="0.5" cy="0.5" r="0.62">
+        <stop offset="0.55" stopColor={D0} stopOpacity={0} />
+        <stop offset="1" stopColor={D0} stopOpacity={0.85} />
+      </radialGradient>
+    </defs>
+    {ears ? (
+      <g stroke={fill} strokeLinecap="round">
+        <line x1={-30} y1={-150} x2={-118} y2={-262} strokeWidth={5} />
+        <line x1={-10} y1={-150} x2={62} y2={-258} strokeWidth={5} />
+        <circle cx={-118} cy={-262} r={5} fill={fill} />
+        <circle cx={62} cy={-258} r={5} fill={fill} />
+        <path d="M-56,-140 Q-20,-172 16,-140 Z" fill={fill} strokeWidth={2} />
+      </g>
+    ) : null}
+    {/* feet and cabinet */}
+    <g fill={D0}>
+      <rect x={-178} y={128} width={26} height={20} />
+      <rect x={152} y={128} width={26} height={20} />
+    </g>
+    <rect x={-200} y={-140} width={400} height={270} rx={22} fill={fill} />
+    <rect x={-200} y={-140} width={400} height={270} rx={22} fill="none" stroke={trim} strokeWidth={3} opacity={0.5} />
+    <path d="M-182,-138 L182,-138" stroke={trim} strokeWidth={4} opacity={0.6} strokeLinecap="round" />
+    <rect x={-182} y={-122} width={264} height={234} rx={30} fill={D0} />
+    {/* control panel: two big knobs, two small buttons, a slatted speaker grille */}
+    <g fill={D0} stroke={trim} strokeWidth={3}>
+      <circle cx={140} cy={-78} r={24} />
+      <circle cx={140} cy={-14} r={24} />
+    </g>
+    <g stroke={trim} strokeWidth={4} strokeLinecap="round">
+      <line x1={140} y1={-78} x2={150} y2={-96} />
+      <line x1={140} y1={-14} x2={124} y2={-26} />
+    </g>
+    <g fill={trim} opacity={0.7}>
+      <rect x={112} y={22} width={20} height={10} rx={3} />
+      <rect x={148} y={22} width={20} height={10} rx={3} />
+    </g>
+    <g stroke={D0} strokeWidth={5} strokeLinecap="round">
+      {[48, 62, 76, 90, 104].map((y) => (
+        <line key={y} x1={110} y1={y} x2={170} y2={y} />
+      ))}
+    </g>
+    {/* the tube */}
+    <g clipPath={`url(#${id}clip)`}>
+      <rect x={S.x - 10} y={S.y - 10} width={S.w + 20} height={S.h + 20} fill={D0} />
+      {children}
+      <g stroke={D0} strokeWidth={1.2} opacity={0.22}>
+        {Array.from({ length: Math.ceil(S.h / 5) + 2 }).map((_, i) => (
+          <line key={i} x1={S.x - 10} y1={S.y - 6 + i * 5} x2={S.x + S.w + 10} y2={S.y - 6 + i * 5} />
+        ))}
+      </g>
+      <rect x={S.x - 10} y={S.y - 10} width={S.w + 20} height={S.h + 20} fill={`url(#${id}vig)`} />
+      <path d={`M${S.x + 26},${S.y + 30} Q${S.x + 60},${S.y + 8} ${S.x + 120},${S.y + 12}`} stroke={D6} strokeWidth={6} fill="none" opacity={0.22} strokeLinecap="round" />
+    </g>
+    <path d={SCREEN_D} fill="none" stroke={D0} strokeWidth={5} />
+  </g>
+);
+
+/** Snow: random slate-and-fog speckle with a couple of rolling bright bands over a box. seed changes the frame. */
+export const StaticNoise: React.FC<{ x: number; y: number; w: number; h: number; seed: number; base?: string }> = ({ x, y, w, h, seed, base = D4 }) => {
+  const r = rng(seed);
+  const tones = [D2, D3, D5, D6, D3, D5];
+  const n = Math.round((w * h) / 70);
+  const bands = [r(), r()];
+  return (
+    <g>
+      <rect x={x} y={y} width={w} height={h} fill={base} />
+      {Array.from({ length: n }).map((_, i) => (
+        <rect key={i} x={x + r() * w} y={y + r() * h} width={2 + r() * 6} height={2 + r() * 2} fill={tones[Math.floor(r() * tones.length)]} />
+      ))}
+      {bands.map((b, i) => (
+        <rect key={i} x={x} y={y + b * h} width={w} height={6 + i * 8} fill={i ? D6 : D2} opacity={0.35} />
+      ))}
+    </g>
+  );
+};
+
+/**
+ * Tapering lattice transmission mast, foot centred on (0,0), top at (0,-h). base is the foot width.
+ * Zig-zag bracing between the legs, platforms at a third and two thirds, a thin antenna whip on top
+ * (the whip tip is at (0,-h-whip)).
+ */
+export const LatticeTower: React.FC<{ h: number; base: number; fill?: string; whip?: number; stroke?: number }> = ({ h, base, fill = D0, whip = 0, stroke = 4 }) => {
+  const top = Math.max(8, base * 0.08);
+  const half = (y: number) => top / 2 + (base / 2 - top / 2) * (y / h); // y measured up from the top
+  const n = Math.max(6, Math.round(h / 34));
+  const ys = Array.from({ length: n + 1 }).map((_, i) => -h + (h * i) / n);
+  return (
+    <g stroke={fill} strokeLinecap="round" fill="none">
+      <path d={`M${-base / 2},0 L${-top / 2},${-h} M${base / 2},0 L${top / 2},${-h}`} strokeWidth={stroke * 1.6} />
+      <path
+        d={ys
+          .slice(0, -1)
+          .map((y, i) => {
+            const y2 = ys[i + 1];
+            const a = half(y + h);
+            const b = half(y2 + h);
+            return `M${-a},${y} L${b},${y2} M${a},${y} L${-b},${y2} M${-a},${y} L${a},${y}`;
+          })
+          .join(" ")}
+        strokeWidth={stroke * 0.7}
+      />
+      {[1 / 3, 2 / 3].map((t) => {
+        const y = -h + h * t;
+        const a = half(h * t) + 10;
+        return <line key={t} x1={-a} y1={y} x2={a} y2={y} strokeWidth={stroke * 1.4} />;
+      })}
+      {whip ? <line x1={0} y1={-h} x2={0} y2={-h - whip} strokeWidth={stroke} /> : null}
+    </g>
+  );
+};
+
+/**
+ * Wingback armchair seen from behind, seat bottom on y=0, centred on x=0: tall back to y=-300,
+ * wings either side, rolled arms. rim is the edge light on the side toward the glow (right).
+ */
+export const ArmchairBack: React.FC<{ fill?: string; rim?: string }> = ({ fill = D0, rim = D3 }) => (
+  <g>
+    <g fill={fill}>
+      <path d="M-150,0 L-150,-150 Q-176,-160 -170,-190 Q-150,-210 -118,-196 L-112,-150 L112,-150 L118,-196 Q150,-210 170,-190 Q176,-160 150,-150 L150,0 Z" />
+      <path d="M-120,-150 L-130,-262 Q-128,-300 -80,-304 L80,-304 Q128,-300 130,-262 L120,-150 Z" />
+      <rect x={-136} y={-6} width={22} height={28} />
+      <rect x={114} y={-6} width={22} height={28} />
+    </g>
+    <path d="M80,-304 Q128,-300 130,-262 L120,-150 M150,-150 L150,0 M118,-196 Q150,-210 170,-190" fill="none" stroke={rim} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
+    <path d="M-60,-296 L-64,-160 M0,-298 L0,-160 M60,-296 L64,-160" stroke={D1} strokeWidth={3} opacity={0.8} />
+  </g>
+);
+
+/** Night-city skyline strip on baseline y, random blocks with a few lit windows. */
+export const CityBlocks: React.FC<{ seed: number; x0: number; x1: number; y: number; hMin: number; hMax: number; fill?: string; lit?: string }> = ({
+  seed,
+  x0,
+  x1,
+  y,
+  hMin,
+  hMax,
+  fill = D0,
+  lit = D4,
+}) => {
+  const r = rng(seed);
+  const blocks: { x: number; w: number; h: number }[] = [];
+  for (let x = x0; x < x1; ) {
+    const bw = 24 + r() * 46;
+    blocks.push({ x, w: bw, h: hMin + r() * (hMax - hMin) });
+    x += bw - 4;
+  }
+  return (
+    <g>
+      <g fill={fill}>
+        {blocks.map((b, i) => (
+          <rect key={i} x={b.x} y={y - b.h} width={b.w} height={b.h + 2} />
+        ))}
+      </g>
+      <g fill={lit}>
+        {blocks.flatMap((b, i) =>
+          Array.from({ length: Math.floor(b.h / 16) * 2 })
+            .map((_, k) => ({ k, on: r() > 0.78 }))
+            .filter((q) => q.on)
+            .map(({ k }) => <rect key={`${i}-${k}`} x={b.x + 6 + (k % 2) * (b.w / 2 - 4)} y={y - b.h + 8 + Math.floor(k / 2) * 16} width={5} height={6} opacity={0.6} />),
+        )}
+      </g>
+    </g>
+  );
+};
+
+/** Drum-style microwave relay dish, side view, its circular face toward +x, centred on (0,0); face rx 26 ry 78. */
+export const MicrowaveDrum: React.FC<{ fill?: string; face?: string }> = ({ fill = D0, face = D3 }) => (
+  <g>
+    <path d="M-60,-70 L0,-78 L0,78 L-60,70 Q-74,0 -60,-70 Z" fill={fill} />
+    <ellipse cx={0} cy={0} rx={26} ry={78} fill={face} stroke={fill} strokeWidth={6} />
+    <ellipse cx={6} cy={0} rx={12} ry={52} fill={D5} opacity={0.35} />
+    <rect x={-96} y={-12} width={40} height={24} fill={fill} />
+  </g>
+);
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base1/src/kit/scenes/intrusion-tv.tsx src/kit/scenes/intrusion-tv.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/kit/scenes/intrusion-tv.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/intrusion-tv.tsx	2026-12-08 10:51:21
@@ -0,0 +1,173 @@
+import React from "react";
+import { clamp01 } from "../anim";
+import { D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { ArmchairBack, StaticNoise, TV_SCREEN, TvSet } from "./intrusion-shapes";
+
+const S = TV_SCREEN;
+const frameSeed = (base: number, drift: number) => base + Math.floor(drift * 24);
+
+/** A dark room: wall, floor line and a soft screen-glow halo at (gx, gy). glow 0..1. */
+const DarkRoom: React.FC<{ id: (n: string) => string; floor: number; gx: number; gy: number; glow?: number; r?: number }> = ({ id, floor, gx, gy, glow = 1, r = 360 }) => (
+  <g>
+    <defs>
+      <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
+        <stop offset="0" stopColor={D4} stopOpacity={0.75} />
+        <stop offset="1" stopColor={D4} stopOpacity={0} />
+      </radialGradient>
+    </defs>
+    <rect width={800} height={620} fill={D0} />
+    <rect y={floor} width={800} height={620 - floor} fill={D1} />
+    <circle cx={gx} cy={gy} r={r} fill={`url(#${id("halo")})`} opacity={0.55 * glow} />
+    <ellipse cx={gx} cy={floor + 40} rx={r * 0.8} ry={50} fill={`url(#${id("halo")})`} opacity={0.6 * glow} />
+    <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.8} color={D0} opacity={0.4} />
+  </g>
+);
+
+/** Low wooden TV table, top centred on (0,0), 340 wide. */
+const TvTable: React.FC = () => (
+  <g fill={D0}>
+    <rect x={-180} y={0} width={360} height={18} />
+    <rect x={-166} y={18} width={14} height={90} />
+    <rect x={152} y={18} width={14} height={90} />
+    <rect x={-166} y={70} width={332} height={8} />
+  </g>
+);
+
+/**
+ * Beat 1 hook: an old CRT television glowing with snow in a dark room, rabbit ears up, on a low table.
+ * drift 0..1 re-rolls the static (a new speckle frame every 1/24).
+ */
+export const CrtStatic: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("intcrt");
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <DarkRoom id={id} floor={490} gx={360} gy={320} />
+      <g transform="translate(400,490)">
+        <TvTable />
+      </g>
+      <g transform="translate(400,342) scale(0.98)">
+        <TvSet id={id("tv")}>
+          <StaticNoise x={S.x} y={S.y} w={S.w} h={S.h} seed={frameSeed(801, drift)} />
+        </TvSet>
+      </g>
+    </svg>
+  );
+};
+
+/** Studio picture on the tube: backdrop panels, an empty anchor desk and an empty chair. */
+const EmptyNewsDesk: React.FC = () => (
+  <g>
+    <rect x={S.x} y={S.y} width={S.w} height={S.h} fill={D4} />
+    <g fill={D3}>
+      {[0, 1, 2, 3].map((i) => (
+        <rect key={i} x={S.x + 8 + i * 58} y={S.y + 14} width={50} height={110} />
+      ))}
+    </g>
+    <rect x={S.x + 66} y={S.y + 30} width={100} height={64} fill={D5} />
+    <rect x={S.x + 66} y={S.y + 30} width={100} height={64} fill="none" stroke={D2} strokeWidth={3} />
+    {/* empty chair back above the desk */}
+    <path d={`M${S.x + 86},${S.y + 128} L${S.x + 88},${S.y + 92} Q${S.x + 116},${S.y + 82} ${S.x + 144},${S.y + 92} L${S.x + 146},${S.y + 128} Z`} fill={D1} />
+    {/* the desk, front panel and lit top edge */}
+    <path d={`M${S.x - 6},${S.y + 124} L${S.x + S.w + 6},${S.y + 124} L${S.x + S.w + 6},${S.y + S.h + 6} L${S.x - 6},${S.y + S.h + 6} Z`} fill={D2} />
+    <rect x={S.x - 6} y={S.y + 120} width={S.w + 12} height={8} fill={D6} />
+    <rect x={S.x + 40} y={S.y + 140} width={S.w - 80} height={40} fill={D1} opacity={0.7} />
+  </g>
+);
+
+/**
+ * Beat 3: a TV showing an empty news desk. black 0..1 cuts the picture to black (the room glow dies
+ * with it; at black 1 the tube is dark slate with a faint dying line). drift 0..1 breathes the glow.
+ */
+export const NewsDeskTv: React.FC<SceneProps & { black?: number }> = ({ w, h, drift = 0, black = 0 }) => {
+  const id = useIds("intnews");
+  const b = clamp01(black);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <DarkRoom id={id} floor={500} gx={400} gy={300} glow={(1 - b) * (0.9 + drift * 0.1)} />
+      <g transform="translate(436,330) scale(1.3)">
+        <TvSet id={id("tv")} ears={false}>
+          <EmptyNewsDesk />
+          <rect x={S.x - 10} y={S.y - 10} width={S.w + 20} height={S.h + 20} fill={D0} opacity={b} />
+          <rect x={S.x + 30} y={S.y + S.h / 2 - 1} width={S.w - 60} height={3} fill={D5} opacity={b > 0.5 && b < 1 ? (1 - b) * 1.6 : 0} />
+        </TvSet>
+      </g>
+    </svg>
+  );
+};
+
+/** Where the blank figure's head sits in BlankFigureTv (fractions of the 800 x 620 box) and its radius. */
+export const BLANK_FIGURE_HEAD = { x: (400 + (S.x + S.w / 2 + 2) * 1.36) / 800, y: (300 + (S.y + 70) * 1.36) / 620, r: (58 * 1.36) / 800 };
+
+/**
+ * Beat 4: a TV showing a blank, featureless head-and-shoulders silhouette in front of a sheet of
+ * vertical corrugated metal. No face, no features of any kind: a plain dark shape (smooth oval head, no
+ * band or mark across it). drift 0..1 sways the figure a few degrees and re-rolls a faint interference
+ * strip that stays low, over the shoulders only.
+ */
+export const BlankFigureTv: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("intfig");
+  const cx = S.x + S.w / 2 + 2;
+  const sway = Math.sin(drift * Math.PI * 2) * 4;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("rib")} x1="0" y1="0" x2="1" y2="0">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="0.45" stopColor={D5} />
+          <stop offset="0.7" stopColor={D4} />
+          <stop offset="1" stopColor={D2} />
+        </linearGradient>
+        <pattern id={id("metal")} width={18} height={40} patternUnits="userSpaceOnUse">
+          <rect width={18} height={40} fill={`url(#${id("rib")})`} />
+        </pattern>
+      </defs>
+      <DarkRoom id={id} floor={530} gx={400} gy={300} r={400} />
+      <g transform="translate(400,300) scale(1.36)">
+        <TvSet id={id("tv")} ears={false}>
+          <rect x={S.x - 10} y={S.y - 10} width={S.w + 20} height={S.h + 20} fill={`url(#${id("metal")})`} />
+          <g transform={`rotate(${sway} ${cx} ${S.y + S.h})`} fill={D0}>
+            <path d={`M${cx - 120},${S.y + S.h + 10} Q${cx - 118},${S.y + 150} ${cx - 64},${S.y + 140} Q${cx - 30},${S.y + 134} ${cx - 22},${S.y + 118}
+              L${cx + 22},${S.y + 118} Q${cx + 30},${S.y + 134} ${cx + 64},${S.y + 140} Q${cx + 118},${S.y + 150} ${cx + 120},${S.y + S.h + 10} Z`} />
+            <rect x={cx - 22} y={S.y + 100} width={44} height={30} />
+            <ellipse cx={cx} cy={S.y + 70} rx={46} ry={56} />
+          </g>
+          <g opacity={0.3}>
+            <StaticNoise x={S.x} y={S.y + S.h - 30 - drift * 20} w={S.w} h={14} seed={frameSeed(841, drift)} base={D3} />
+          </g>
+        </TvSet>
+      </g>
+    </svg>
+  );
+};
+
+/**
+ * Beat 6: a dark living room, a wingback armchair seen from behind in the foreground facing a TV
+ * that glows with snow across the room. drift 0..1 re-rolls the static and flickers the glow.
+ */
+export const LivingRoomTv: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("intliving");
+  const flicker = 0.85 + 0.15 * Math.abs(Math.sin(drift * 37));
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <DarkRoom id={id} floor={420} gx={540} gy={300} glow={flicker} r={340} />
+      {/* skirting and a picture frame on the wall, caught in the glow */}
+      <rect y={414} width={800} height={6} fill={D2} opacity={0.6} />
+      <rect x={150} y={150} width={120} height={90} fill="none" stroke={D2} strokeWidth={6} opacity={0.7} />
+      <g transform="translate(560,400)">
+        <TvTable />
+      </g>
+      <g transform="translate(560,268) scale(0.66)">
+        <TvSet id={id("tv")}>
+          <StaticNoise x={S.x} y={S.y} w={S.w} h={S.h} seed={frameSeed(861, drift)} />
+        </TvSet>
+      </g>
+      {/* glow pooled on the floor between chair and set */}
+      <path d="M380,620 L470,430 L650,430 L760,620 Z" fill={D3} opacity={0.18 * flicker} />
+      <g transform="translate(270,620) scale(1.05)">
+        <ellipse cx={0} cy={0} rx={190} ry={20} fill={D0} opacity={0.6} />
+        <ArmchairBack />
+      </g>
+      <rect width={800} height={620} fill={D0} opacity={0.08} />
+    </svg>
+  );
+};
```
