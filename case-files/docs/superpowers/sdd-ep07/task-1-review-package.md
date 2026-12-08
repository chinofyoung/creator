# Ep07 Task 1 review package (diff vs snap/base1; ep06 excluded)
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base1/src/KitSheetEp07.tsx src/KitSheetEp07.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/KitSheetEp07.tsx	1970-01-01 08:00:00
+++ src/KitSheetEp07.tsx	2026-12-08 10:18:28
@@ -0,0 +1,94 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import {
+  Desk,
+  ElectraOverSea,
+  Grain,
+  HOWLAND_POINT,
+  HowlandSpeck,
+  INK,
+  ItascaCutter,
+  LampAndVignette,
+  MANILA,
+  MarkerCircle,
+  MarkerNote,
+  NikumaroroAtoll,
+  PHOTO,
+  Print,
+  RadioSet,
+  SONAR_BLOB,
+  SearchPlaneSea,
+  SonarStrip,
+  StencilTitle,
+  Typed,
+  WORLD_ROUTE_POINTS,
+  WorldRouteMap,
+} from "./kit";
+
+export const KIT07_W = 2160;
+export const KIT07_H = 3360;
+
+const SCENES: [string, React.ReactNode][] = [
+  ["ELECTRA OVER SEA", <ElectraOverSea />],
+  ["WORLD ROUTE · 0.4", <WorldRouteMap progress={0.4} />],
+  ["WORLD ROUTE · TO LAE", <WorldRouteMap />],
+  ["HOWLAND SPECK", <HowlandSpeck />],
+  ["ITASCA CUTTER", <ItascaCutter />],
+  ["RADIO SET", <RadioSet />],
+  ["RADIO SET · DIM 0.5", <RadioSet dim={0.5} />],
+  ["RADIO SET · DIM 1", <RadioSet dim={1} />],
+  ["SEARCH PLANE SEA", <SearchPlaneSea />],
+  ["NIKUMARORO ATOLL", <NikumaroroAtoll />],
+  ["SONAR STRIP", <SonarStrip />],
+  ["ROUTE · NO TAGS, NO RING", <WorldRouteMap labels={false} ring={false} planned={false} />],
+];
+
+const COLS = 3;
+const PW = 680;
+const PH = 540;
+const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });
+
+/** Ep07 (Amelia Earhart) evidence art: every new scene, mid-states and three overlay-anchor checks. */
+export const KitSheetEp07: React.FC = () => {
+  const bw = 640;
+  const bh = (bw * 620) / 800;
+  const slot = (i: number) => ({ x: cell(i).x + 20, y: cell(i).y + 10 });
+  const a = slot(12);
+  const b = slot(13);
+  const c = slot(14);
+  const hp = HOWLAND_POINT;
+  const hw = WORLD_ROUTE_POINTS.howland;
+  const lae = WORLD_ROUTE_POINTS.lae;
+  const sb = SONAR_BLOB;
+  return (
+    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
+      <Desk cx={1080} cy={1700} w={KIT07_W} h={KIT07_H * 1.15} />
+      <StencilTitle lines={["CASE 07 · AMELIA EARHART"]} x={60} y={70} size={110} />
+      <Typed text="EP07 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
+      {SCENES.map(([name, scene], i) => {
+        const { x, y } = cell(i);
+        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
+      })}
+      {/* anchor check 1: red MarkerCircle on the speck at HOWLAND_POINT */}
+      <div style={{ position: "absolute", left: a.x, top: a.y, width: bw, height: bh, overflow: "hidden" }}>
+        <HowlandSpeck w={bw} h={bh} />
+        <MarkerCircle x={hp.x * bw} y={hp.y * bh} rx={hp.r * bw * 1.6} ry={hp.r * bw * 1.6} rot={-6} />
+        <MarkerNote text="Howland" x={hp.x * bw - 250} y={hp.y * bh + 60} size={56} rot={-6} />
+      </div>
+      {/* anchor check 2: route map, built-ins off, red loop at Howland and a typed tag at Lae */}
+      <div style={{ position: "absolute", left: b.x, top: b.y, width: bw, height: bh, overflow: "hidden" }}>
+        <WorldRouteMap w={bw} h={bh} labels={false} ring={false} />
+        <MarkerCircle x={hw.x * bw} y={hw.y * bh} rx={30} ry={26} rot={-6} />
+        <Typed text="7,000 MI TO GO" x={lae.x * bw - 330} y={lae.y * bh + 40} size={34} caret={false} style={{ background: PHOTO, padding: "4px 10px" }} />
+      </div>
+      {/* anchor check 3: red loop on the sonar blob, typed tag above */}
+      <div style={{ position: "absolute", left: c.x, top: c.y, width: bw, height: bh, overflow: "hidden" }}>
+        <SonarStrip w={bw} h={bh} />
+        <MarkerCircle x={sb.x * bw} y={sb.y * bh} rx={sb.rx * bw * 1.25} ry={sb.ry * bh * 1.3} rot={-4} />
+        <Typed text="2024 SONAR TARGET" x={40} y={30} size={34} caret={false} style={{ background: PHOTO, padding: "4px 10px" }} />
+      </div>
+      <LampAndVignette cx={1080} cy={1700} w={KIT07_W} h={KIT07_H * 1.15} />
+      <Grain seed={10} w={KIT07_W} h={KIT07_H} />
+    </AbsoluteFill>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/Root.tsx	2026-12-08 10:12:55
+++ src/Root.tsx	2026-12-08 10:18:29
@@ -8,6 +8,7 @@
 import { KitSheetEp04, KIT04_W, KIT04_H } from "./KitSheetEp04";
 import { KitSheetEp05, KIT05_W, KIT05_H } from "./KitSheetEp05";
 import { KitSheetEp06, KIT06_W, KIT06_H } from "./KitSheetEp06";
+import { KitSheetEp07, KIT07_W, KIT07_H } from "./KitSheetEp07";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 import { Ep02 } from "./episodes/ep02/Ep02";
@@ -31,6 +32,7 @@
     <Still id="KitSheetEp04" component={KitSheetEp04} width={KIT04_W} height={KIT04_H} />
     <Still id="KitSheetEp05" component={KitSheetEp05} width={KIT05_W} height={KIT05_H} />
     <Still id="KitSheetEp06" component={KitSheetEp06} width={KIT06_W} height={KIT06_H} />
+    <Still id="KitSheetEp07" component={KitSheetEp07} width={KIT07_W} height={KIT07_H} />
     <Composition
       id="Ep01"
       component={Ep01}
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base1/src/kit/scenes/earhart-map.tsx src/kit/scenes/earhart-map.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/kit/scenes/earhart-map.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/earhart-map.tsx	2026-12-08 10:22:09
@@ -0,0 +1,199 @@
+import React from "react";
+import { INK, PHOTO, RED } from "../inks";
+import { TYPE } from "../fonts";
+import { clamp01 } from "../anim";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+// Equirectangular window: lon -122.2 (Oakland) at x=48, 2.3 px/deg; lat 0 at y=322.
+// Longitudes east of 180 are written as lon+360 (Howland = 183.4).
+type LL = [number, number];
+const X = (lon: number) => 48 + (lon + 122.2) * 2.3;
+const Y = (lat: number) => 322 - lat * 2.3;
+const pt = ([lo, la]: LL): [number, number] => [X(lo), Y(la)];
+const poly = (pts: LL[]) => "M" + pts.map((p) => pt(p).map((v) => v.toFixed(1)).join(",")).join(" L") + " Z";
+
+// Very simplified coastlines.
+const LAND: LL[][] = [
+  // North America (with Central America)
+  [[-168, 66], [-140, 70], [-120, 70], [-95, 72], [-80, 68], [-62, 58], [-55, 50], [-66, 44], [-70, 41], [-76, 35], [-81, 31], [-80, 25], [-82, 28], [-85, 30], [-90, 29], [-97, 27], [-97, 22], [-92, 18], [-87, 21], [-88, 15], [-83, 10], [-79, 9], [-78, 7], [-82, 8], [-86, 11], [-92, 14], [-105, 20], [-110, 24], [-114, 31], [-117, 32], [-124, 40], [-124, 48], [-130, 55], [-140, 60], [-152, 58], [-165, 62]],
+  // Greenland
+  [[-55, 60], [-43, 60], [-22, 70], [-18, 78], [-60, 78], [-70, 76]],
+  // South America
+  [[-78, 8], [-72, 12], [-62, 10], [-52, 5], [-50, 0], [-35, -5], [-39, -13], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-65, -42], [-68, -50], [-72, -52], [-74, -42], [-71, -30], [-70, -18], [-76, -14], [-81, -6], [-80, 0]],
+  // Africa
+  [[-17, 15], [-17, 21], [-13, 28], [-6, 35], [10, 37], [20, 32], [32, 31], [34, 27], [43, 12], [51, 11], [48, 3], [40, -5], [40, -15], [35, -24], [32, -29], [27, -34], [19, -35], [15, -28], [12, -17], [13, -8], [9, -1], [9, 4], [4, 6], [-5, 5], [-8, 4], [-13, 8]],
+  // Eurasia
+  [[-9, 37], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 54], [10, 57], [5, 58], [5, 62], [14, 68], [25, 71], [40, 68], [60, 70], [80, 73], [100, 76], [130, 72], [160, 70], [180, 68], [200, 66], [200, 64], [180, 62], [163, 60], [156, 52], [142, 59], [135, 54], [141, 48], [132, 43], [129, 35], [126, 37], [121, 40], [122, 31], [120, 23], [110, 20], [109, 12], [105, 9], [100, 13], [101, 7], [103, 1], [100, 4], [98, 9], [98, 16], [94, 17], [92, 22], [88, 22], [80, 15], [77, 8], [73, 17], [70, 22], [66, 25], [57, 26], [59, 22], [52, 16], [43, 13], [39, 21], [35, 28], [34, 31], [36, 36], [27, 37], [26, 40], [23, 38], [19, 42], [13, 45], [16, 41], [18, 40], [16, 38], [12, 42], [9, 44], [3, 43], [-1, 37], [-6, 36]],
+  // Britain, Japan, Madagascar
+  [[-5, 50], [1, 51], [0, 53], [-3, 56], [-5, 58], [-6, 56], [-4, 53]],
+  [[130, 31], [135, 34], [140, 35], [142, 39], [141, 43], [145, 44], [141, 45], [139, 40], [136, 36], [131, 34]],
+  [[44, -25], [49, -14], [50, -16], [47, -25]],
+  // Sumatra, Borneo, Java, Philippines, New Guinea
+  [[95, 5], [98, 4], [106, -6], [104, -6], [100, -1]],
+  [[109, 2], [115, 5], [119, 5], [118, 1], [116, -4], [111, -3]],
+  [[105, -6], [114, -7], [114, -8.5], [106, -7.5]],
+  [[120, 18], [122, 18], [126, 7], [122, 7]],
+  [[131, -1], [138, -2], [145, -5], [150, -10], [143, -9], [138, -8], [132, -4]],
+  // Australia, New Zealand
+  [[114, -22], [122, -18], [130, -12], [136, -12], [137, -16], [142, -11], [146, -19], [153, -25], [151, -34], [146, -39], [138, -35], [131, -31], [115, -34], [113, -26]],
+  [[172, -34], [178, -38], [174, -41], [167, -46], [173, -41]],
+];
+
+// The 1937 eastbound route (main stops), Oakland to Lae; then the unflown legs.
+const FLOWN: LL[] = [
+  [-122.2, 37.8], [-111, 32.2], [-90, 30], [-80.2, 25.8], [-66, 18.4], [-63, 10.2], [-55.2, 5.8], [-38.5, -3.7], [-35.2, -5.8],
+  [-16.5, 16], [-17.4, 14.7], [0, 16.3], [15, 12.1], [25.3, 13.6], [32.5, 15.6], [39.4, 15.6], [42.7, 13], [67, 24.9],
+  [88.4, 22.6], [92.9, 20.1], [96.2, 16.8], [100.5, 13.8], [103.8, 1.3], [107.6, -6.9], [112.7, -7.3], [123.6, -10.2],
+  [130.8, -12.5], [147, -6.7],
+];
+const LAE: LL = [147, -6.7];
+const HOWLAND: LL = [183.4, 0.8];
+const PLANNED: LL[] = [LAE, HOWLAND, [212, 14]];
+
+const lengths = (pts: [number, number][]) => pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
+const partial = (pts: [number, number][], t: number) => {
+  const ls = lengths(pts);
+  let left = clamp01(t) * ls.reduce((a, b) => a + b, 0);
+  const out: [number, number][] = [pts[0]];
+  for (let i = 0; i < ls.length; i++) {
+    if (left >= ls[i]) {
+      out.push(pts[i + 1]);
+      left -= ls[i];
+    } else {
+      const k = ls[i] ? left / ls[i] : 0;
+      out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]);
+      break;
+    }
+  }
+  return out;
+};
+const path = (pts: [number, number][]) => "M" + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L");
+
+/** Route anchors in WorldRouteMap as fractions of the 800 x 620 box (for pins, tags, MarkerCircle). */
+export const WORLD_ROUTE_POINTS = {
+  oakland: { x: X(-122.2) / 800, y: Y(37.8) / 620 },
+  lae: { x: X(LAE[0]) / 800, y: Y(LAE[1]) / 620 },
+  howland: { x: X(HOWLAND[0]) / 800, y: Y(HOWLAND[1]) / 620 },
+};
+
+const Tag: React.FC<{ x: number; y: number; text: string; size?: number }> = ({ x, y, text, size = 38 }) => {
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
+ * Beats 2-3: a world map print, Americas to the mid-Pacific, the equator dashed. progress 0..1 draws
+ * the flown route (red dashes) from Oakland east to Lae, New Guinea; planned shows the unflown legs
+ * Lae - Howland - home as faint slate dashes. labels shows the LAE and HOWLAND tags (38 px in the box);
+ * ring draws the small slate ring round Howland (turn it off under a red MarkerCircle).
+ */
+export const WorldRouteMap: React.FC<SceneProps & { progress?: number; planned?: boolean; labels?: boolean; ring?: boolean }> = ({
+  w,
+  h,
+  progress = 1,
+  planned = true,
+  labels = true,
+  ring = true,
+}) => {
+  const id = useIds("eaworld");
+  const flown = FLOWN.map(pt);
+  const drawn = partial(flown, progress);
+  const head = drawn[drawn.length - 1];
+  const [lx, ly] = pt(LAE);
+  const [hx, hy] = pt(HOWLAND);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D1} />
+          <stop offset="0.5" stopColor={D2} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.8} color={D0} opacity={0.5} />
+      {/* graticule every 30 degrees */}
+      <g stroke={D3} strokeWidth={1.2} opacity={0.45}>
+        {[-90, -60, -30, 0, 30, 60, 90, 120, 150, 180].map((lo) => (
+          <line key={lo} x1={X(lo)} y1={0} x2={X(lo)} y2={620} />
+        ))}
+        {[60, 30, -30].map((la) => (
+          <line key={la} x1={0} y1={Y(la)} x2={800} y2={Y(la)} />
+        ))}
+      </g>
+      <line x1={0} y1={Y(0)} x2={800} y2={Y(0)} stroke={D4} strokeWidth={2} strokeDasharray="14 8" opacity={0.7} />
+      <g fill={D4} stroke={D5} strokeWidth={1.5} strokeLinejoin="round">
+        {LAND.map((p, i) => (
+          <path key={i} d={poly(p)} />
+        ))}
+      </g>
+      {/* unflown legs */}
+      {planned ? <path d={path(PLANNED.map(pt))} fill="none" stroke={D0} strokeWidth={4} strokeDasharray="10 9" opacity={0.85} /> : null}
+      {/* Howland: a tiny dot ringed in dark slate */}
+      <circle cx={hx} cy={hy} r={4} fill={D6} />
+      {ring ? <circle cx={hx} cy={hy} r={9} fill="none" stroke={D0} strokeWidth={3} /> : null}
+      {/* the flown route */}
+      {progress > 0 ? (
+        <>
+          <path d={path(drawn)} fill="none" stroke={D6} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" opacity={0.35} />
+          <path d={path(drawn)} fill="none" stroke={RED} strokeWidth={5} strokeDasharray="14 8" strokeLinejoin="round" strokeLinecap="round" />
+          <circle cx={head[0]} cy={head[1]} r={7} fill={RED} />
+        </>
+      ) : null}
+      <circle cx={lx} cy={ly} r={5} fill={D0} opacity={progress >= 1 ? 0 : 0.8} />
+      {labels ? (
+        <>
+          <Tag x={lx - 110} y={ly + 22} text="LAE" />
+          <Tag x={hx - 196} y={hy - 92} text="HOWLAND" />
+        </>
+      ) : null}
+    </svg>
+  );
+};
+
+/** Nikumaroro anchors in NikumaroroAtoll (fractions of the 800 x 620 box): the atoll centre and size. */
+export const NIKUMARORO_POINT = { x: 400 / 800, y: 310 / 620, rx: 250 / 800, ry: 130 / 620 };
+
+/**
+ * Beat 9 theory card: Nikumaroro (Gardner Island) from above, a narrow ring of land round a pale lagoon,
+ * surf on the reef edge, deep water all round. Built to read at small print sizes. drift 0..1 slides the swell.
+ */
+export const NikumaroroAtoll: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("eaniku");
+  const cx = NIKUMARORO_POINT.x * 800;
+  const cy = NIKUMARORO_POINT.y * 620;
+  const rim = "M-240,10 Q-250,-60 -170,-96 Q-40,-140 120,-118 Q236,-100 250,-30 Q258,40 170,84 Q40,130 -110,108 Q-226,84 -240,10 Z";
+  const lagoon = "M-196,8 Q-200,-44 -140,-70 Q-30,-104 110,-86 Q200,-72 208,-24 Q212,30 140,60 Q30,94 -96,78 Q-186,60 -196,8 Z";
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("sea")} cx="0.5" cy="0.5" r="0.7">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D0} />
+        </radialGradient>
+        <Blur id={id("b")} sd={10} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={1} color={D0} opacity={0.45} />
+      <g transform={`translate(${cx + drift * 6},${cy}) rotate(-14)`}>
+        {/* shallow reef halo and the surf line */}
+        <path d={rim} fill={D4} opacity={0.7} transform="scale(1.16)" filter={`url(#${id("b")})`} />
+        <path d={rim} fill="none" stroke={D6} strokeWidth={10} transform="scale(1.06)" opacity={0.85} />
+        {/* the land ring, dark with scrub */}
+        <path d={rim} fill={D0} />
+        <path d={lagoon} fill={D5} />
+        <path d={lagoon} fill="none" stroke={D2} strokeWidth={6} transform="scale(0.9)" opacity={0.5} />
+        {/* channels through the rim */}
+        <rect x={-40} y={86} width={22} height={34} fill={D5} transform="rotate(8)" />
+        <rect x={150} y={60} width={18} height={30} fill={D5} transform="rotate(-24 159 75)" />
+      </g>
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base1/src/kit/scenes/earhart-objects.tsx src/kit/scenes/earhart-objects.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/kit/scenes/earhart-objects.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/earhart-objects.tsx	2026-12-08 10:22:26
@@ -0,0 +1,188 @@
+import React from "react";
+import { rng } from "../inks";
+import { clamp01 } from "../anim";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { Cutter, Headphones, Receiver, SwellLines } from "./earhart-shapes";
+
+/**
+ * Beat 5: the cutter Itasca lying offshore at dawn, masts and radio aerials dark against a pale
+ * band of first light, calm sea. drift 0..1 slides the swell and the cloud bands.
+ */
+export const ItascaCutter: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("eaitasca");
+  const hz = 400;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D1} />
+          <stop offset="0.6" stopColor={D3} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <Blur id={id("b")} sd={10} />
+      </defs>
+      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={7} maxR={2.8} minR={0.4} color={D0} opacity={0.4} />
+      <g fill={D2} opacity={0.6} filter={`url(#${id("b")})`}>
+        <rect x={-60 + drift * 40} y={250} width={520} height={18} rx={9} />
+        <rect x={380 + drift * 30} y={300} width={500} height={14} rx={7} />
+      </g>
+      <ellipse cx={560} cy={hz} rx={300} ry={40} fill={D6} opacity={0.7} filter={`url(#${id("b")})`} />
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("sht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
+      <path d={`M470,${hz} L650,${hz} L720,620 L400,620 Z`} fill={D5} opacity={0.2} />
+      <SwellLines seed={731} y0={hz + 4} y1={620} n={80} dx={drift * 30} color={D5} />
+      <g transform={`translate(390,${hz + 6}) scale(1.05)`}>
+        <ellipse cx={0} cy={4} rx={250} ry={6} fill={D0} opacity={0.5} />
+        <Cutter fill={D0} />
+      </g>
+    </svg>
+  );
+};
+
+/**
+ * Beats 6-7: a 1930s receiver on the radio-room desk under a lamp, its dial lit, headphones lying in
+ * front. dim 0..1 darkens the room and kills the dial glow (beat 7, "heard nothing").
+ * drift 0..1 breathes the lamp light.
+ */
+export const RadioSet: React.FC<SceneProps & { dim?: number }> = ({ w, h, drift = 0, dim = 0 }) => {
+  const id = useIds("earadio");
+  const d = clamp01(dim);
+  const desk = 470;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("lamp")} cx={0.5 + drift * 0.02} cy="0.4" r="0.65">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="1" stopColor={D0} />
+        </radialGradient>
+        <linearGradient id={id("desk")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={0.6} />
+          <stop offset="1" stopColor={D6} stopOpacity={0} />
+        </radialGradient>
+      </defs>
+      <rect width={800} height={desk} fill={`url(#${id("lamp")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={desk} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.4} />
+      {/* wall panel seams */}
+      <g stroke={D1} strokeWidth={3} opacity={0.5}>
+        <line x1={120} y1={0} x2={120} y2={desk} />
+        <line x1={680} y1={0} x2={680} y2={desk} />
+      </g>
+      <rect y={desk} width={800} height={620 - desk} fill={`url(#${id("desk")})`} />
+      <rect y={desk} width={800} height={5} fill={D4} opacity={0.6} />
+      <HalftoneBands id={id("dht")} x={0} y={desk} w={800} h={620 - desk} bands={3} maxR={2.4} minR={0.8} color={D0} opacity={0.4} dir="up" />
+      {/* glow of the dial on the wall behind */}
+      <circle cx={330} cy={280} r={150} fill={`url(#${id("halo")})`} opacity={1 - d} />
+      <g transform={`translate(380,${desk + 2}) scale(0.84)`}>
+        <Receiver id={id("rx")} fill={D0} face={D2} glow={1 - d} />
+      </g>
+      {/* headphones lying on the desk, cord back to the set */}
+      <g transform={`translate(662,${desk + 66}) scale(0.78)`}>
+        <Headphones fill={D0} cord={[-80, -70]} />
+      </g>
+      <rect width={800} height={620} fill={D0} opacity={0.62 * d} />
+    </svg>
+  );
+};
+
+/** The plane-shaped return in SonarStrip (fractions of the 800 x 620 box): centre and half-size. */
+export const SONAR_BLOB = { x: 470 / 800, y: 420 / 620, rx: 90 / 800, ry: 60 / 620 };
+
+/**
+ * Beat 10: a strip of side-scan sonar printout. Dark water column along the track, speckled seabed
+ * either side, and one bright plane-shaped return with its acoustic shadow (it proved to be rock).
+ * Paper margins carry range ticks only, no type. drift 0..1 scrolls the speckle a little.
+ */
+export const SonarStrip: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("easonar");
+  const top = 80;
+  const bot = 540;
+  const nadir = 300;
+  const bx = SONAR_BLOB.x * 800;
+  const by = SONAR_BLOB.y * 620;
+  const r = rng(741);
+  const speck = Array.from({ length: 900 }).map(() => {
+    const y = top + r() * (bot - top);
+    const near = 1 - Math.min(1, Math.abs(y - nadir) / 240);
+    return { x: r() * 820 - 10, y, rr: 0.8 + r() * 2.2, o: 0.15 + near * 0.45 * r(), c: r() > 0.5 ? D5 : D3 };
+  });
+  const sx = drift * 30;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("bed")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D1} />
+          <stop offset="0.45" stopColor={D3} />
+          <stop offset="0.5" stopColor={D0} />
+          <stop offset="0.55" stopColor={D3} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <Blur id={id("b3")} sd={4.5} />
+        <Blur id={id("b6")} sd={6} />
+        <clipPath id={id("clip")}>
+          <rect x={0} y={top} width={800} height={bot - top} />
+        </clipPath>
+      </defs>
+      {/* the paper strip */}
+      <rect width={800} height={620} fill={D5} />
+      <g stroke={D1} strokeWidth={2}>
+        {Array.from({ length: 21 }).map((_, i) => (
+          <g key={i}>
+            <line x1={i * 40} y1={top - (i % 5 === 0 ? 30 : 14)} x2={i * 40} y2={top} />
+            <line x1={i * 40} y1={bot} x2={i * 40} y2={bot + (i % 5 === 0 ? 30 : 14)} />
+          </g>
+        ))}
+      </g>
+      <g fill={D2}>
+        {Array.from({ length: 27 }).map((_, i) => (
+          <g key={i}>
+            <circle cx={15 + i * 30} cy={22} r={6} />
+            <circle cx={15 + i * 30} cy={598} r={6} />
+          </g>
+        ))}
+      </g>
+      <g clipPath={`url(#${id("clip")})`}>
+        <rect x={0} y={top} width={800} height={bot - top} fill={`url(#${id("bed")})`} />
+        <g>
+          {speck.map((s, i) => (
+            <circle key={i} cx={((s.x + sx) % 820) - 10} cy={s.y} r={s.rr} fill={s.c} opacity={s.o} />
+          ))}
+        </g>
+        {/* water column along the track */}
+        <rect x={0} y={nadir - 22} width={800} height={44} fill={D0} />
+        <g stroke={D4} strokeWidth={1.4} strokeDasharray="10 8" opacity={0.45}>
+          {[nadir - 120, nadir - 220, nadir + 120, nadir + 220].map((y) => (
+            <line key={y} x1={0} y1={y} x2={800} y2={y} />
+          ))}
+        </g>
+        {/* acoustic shadow behind the target, away from the track */}
+        <path d={`M${bx - 92},${by + 14} L${bx + 92},${by + 14} L${bx + 120},${bot} L${bx - 120},${bot} Z`} fill={D0} opacity={0.75} filter={`url(#${id("b6")})`} />
+        {/* the bright, plane-shaped return */}
+        <g fill={D6} filter={`url(#${id("b3")})`}>
+          <path d={`M${bx - 90},${by - 2} L${bx + 90},${by - 8} L${bx + 86},${by + 10} L${bx - 86},${by + 14} Z`} />
+          <path d={`M${bx - 12},${by - 54} L${bx + 12},${by - 54} L${bx + 8},${by + 58} L${bx - 8},${by + 58} Z`} />
+          <path d={`M${bx - 36},${by + 44} L${bx + 34},${by + 42} L${bx + 32},${by + 54} L${bx - 34},${by + 56} Z`} />
+          {/* lumpy edges: a natural return, not a clean outline */}
+          <ellipse cx={bx - 60} cy={by + 10} rx={20} ry={11} opacity={0.8} />
+          <ellipse cx={bx + 52} cy={by - 10} rx={18} ry={10} opacity={0.8} />
+          <ellipse cx={bx + 6} cy={by - 30} rx={14} ry={18} opacity={0.7} />
+        </g>
+        <g fill={D2}>
+          {Array.from({ length: 40 }).map((_, i) => (
+            <circle key={i} cx={bx - 80 + ((i * 37) % 160)} cy={by - 40 + ((i * 53) % 96)} r={1.6} opacity={0.6} />
+          ))}
+        </g>
+      </g>
+      <rect x={0} y={top} width={800} height={2} fill={D0} />
+      <rect x={0} y={bot - 2} width={800} height={2} fill={D0} />
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base1/src/kit/scenes/earhart-sea.tsx src/kit/scenes/earhart-sea.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/kit/scenes/earhart-sea.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/earhart-sea.tsx	2026-12-08 10:28:16
@@ -0,0 +1,127 @@
+import React from "react";
+import { rng } from "../inks";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { ElectraPlan, Floatplane, SwellLines } from "./earhart-shapes";
+
+/**
+ * Beat 1 hook: the twin-engine Electra in plan view, small and high against a pale overcast sky,
+ * open ocean to the horizon below and nothing else in sight. drift 0..1 moves the plane and swell.
+ */
+export const ElectraOverSea: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("eaover");
+  const hz = 420;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="0.55" stopColor={D4} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <Blur id={id("b")} sd={14} />
+      </defs>
+      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={7} maxR={2.8} minR={0.4} color={D0} opacity={0.38} />
+      <g fill={D5} opacity={0.6} filter={`url(#${id("b")})`}>
+        <ellipse cx={170 + drift * 40} cy={330} rx={260} ry={30} />
+        <ellipse cx={640 + drift * 30} cy={370} rx={240} ry={22} />
+      </g>
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
+      <rect y={hz} width={800} height={4} fill={D5} opacity={0.5} />
+      <HalftoneBands id={id("sht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.8} minR={0.6} color={D0} opacity={0.45} dir="up" />
+      <SwellLines seed={701} y0={hz + 4} y1={620} dx={drift * 40} color={D4} />
+      {/* the Electra, banking a touch, seen from below, climbing away across the sky */}
+      <g transform={`translate(${420 + drift * 40},${210 - drift * 20}) rotate(18) scale(0.6)`}>
+        <ElectraPlan fill={D0} prop={D1} />
+      </g>
+    </svg>
+  );
+};
+
+/** Where Howland sits in HowlandSpeck (fractions of the 800 x 620 box): centre and a ring radius. */
+export const HOWLAND_POINT = { x: 520 / 800, y: 300 / 620, r: 40 / 800 };
+
+/**
+ * Beat 4: straight down on the open Pacific. Swell and cloud shadows everywhere, and one tiny flat
+ * island with a pale reef ring, small enough to miss. drift 0..1 slides the cloud shadows and swell.
+ */
+export const HowlandSpeck: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("eahowl");
+  const cx = HOWLAND_POINT.x * 800;
+  const cy = HOWLAND_POINT.y * 620;
+  const r = rng(711);
+  const clouds = Array.from({ length: 9 }).map(() => ({ x: r() * 900 - 50, y: r() * 680 - 30, rx: 50 + r() * 80, ry: 26 + r() * 40 }));
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("sea")} cx="0.55" cy="0.45" r="0.75">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D1} />
+        </radialGradient>
+        <Blur id={id("b")} sd={16} />
+        <Blur id={id("b3")} sd={3} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={1} color={D0} opacity={0.4} />
+      <SwellLines seed={712} y0={0} y1={620} n={120} dx={drift * 30} color={D4} persp={false} />
+      {/* cloud shadows drifting over the water */}
+      <g fill={D0} opacity={0.35} filter={`url(#${id("b")})`}>
+        {clouds.map((c, i) => (
+          <ellipse key={i} cx={c.x + drift * 50} cy={c.y} rx={c.rx} ry={c.ry} />
+        ))}
+      </g>
+      {/* the island: pale shallows, surf ring, flat sandy oval */}
+      <ellipse cx={cx} cy={cy} rx={30} ry={46} fill={D4} opacity={0.65} filter={`url(#${id("b3")})`} transform={`rotate(-8 ${cx} ${cy})`} />
+      <ellipse cx={cx} cy={cy} rx={17} ry={32} fill="none" stroke={D6} strokeWidth={4} opacity={0.9} transform={`rotate(-8 ${cx} ${cy})`} />
+      <ellipse cx={cx} cy={cy} rx={12} ry={26} fill={D6} transform={`rotate(-8 ${cx} ${cy})`} />
+      <ellipse cx={cx + 2} cy={cy - 4} rx={5} ry={13} fill={D5} transform={`rotate(-8 ${cx} ${cy})`} />
+    </svg>
+  );
+};
+
+/**
+ * Beat 8: a Navy scout floatplane, small and low over an empty grey swell under a hazy sun,
+ * nothing on the water. drift 0..1 flies the plane across and slides the swell.
+ */
+export const SearchPlaneSea: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("easearch");
+  const hz = 330;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D5} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="0.5" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <radialGradient id={id("sun")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
+          <stop offset="1" stopColor={D6} stopOpacity={0} />
+        </radialGradient>
+        <Blur id={id("b")} sd={12} />
+      </defs>
+      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={6} maxR={2.6} minR={0.4} color={D0} opacity={0.3} />
+      <circle cx={600} cy={120} r={140} fill={`url(#${id("sun")})`} />
+      <rect x={-40} y={hz - 50} width={880} height={36} rx={18} fill={D5} opacity={0.5} filter={`url(#${id("b")})`} />
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("sht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.8} minR={0.6} color={D0} opacity={0.45} dir="up" />
+      {/* sun glitter path on the water */}
+      <path d={`M560,${hz} L640,${hz} L760,620 L440,620 Z`} fill={D5} opacity={0.18} />
+      <SwellLines seed={721} y0={hz + 4} y1={620} n={90} dx={drift * 40} color={D5} />
+      {/* the floatplane and its faint shadow on the sea */}
+      <ellipse cx={280 + drift * 120} cy={470} rx={70} ry={7} fill={D0} opacity={0.3} filter={`url(#${id("b")})`} />
+      <g transform={`translate(${280 + drift * 120},210) rotate(-3) scale(1.15)`}>
+        <Floatplane fill={D0} />
+      </g>
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base1/src/kit/scenes/earhart-shapes.tsx src/kit/scenes/earhart-shapes.tsx
--- docs/superpowers/sdd-ep07/snap/base1/src/kit/scenes/earhart-shapes.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/earhart-shapes.tsx	2026-12-08 10:15:59
@@ -0,0 +1,193 @@
+import React from "react";
+import { rng } from "../inks";
+import { D0, D2, D5, D6 } from "./tones";
+
+/**
+ * Lockheed Electra 10E in plan view (seen from below or above), centred on (0,0), nose up (-y).
+ * Span about 440 (x -220..220), nose y=-152, tail y=150. Twin engines on the wing at x=+-78,
+ * twin fins on the tailplane tips. `prop` (default true) draws faint spinning-prop discs.
+ */
+export const ElectraPlan: React.FC<{ fill?: string; prop?: string }> = ({ fill = D0, prop }) => (
+  <g>
+    <g fill={fill}>
+      {/* wing, straight taper with rounded tips */}
+      <path d="M-18,-50 L-200,-40 Q-222,-37 -222,-22 L-216,-4 L-18,30 Z" />
+      <path d="M18,-50 L200,-40 Q222,-37 222,-22 L216,-4 L18,30 Z" />
+      {/* fuselage */}
+      <path d="M0,-152 C14,-150 20,-122 20,-82 L17,40 L6,150 L-6,150 L-17,40 L-20,-82 C-20,-122 -14,-150 0,-152 Z" />
+      {/* engine nacelles, ahead of and behind the wing */}
+      <path d="M-78,-104 C-66,-104 -64,-88 -64,-70 L-66,36 Q-78,48 -90,36 L-92,-70 C-92,-88 -90,-104 -78,-104 Z" />
+      <path d="M78,-104 C90,-104 92,-88 92,-70 L90,36 Q78,48 66,36 L64,-70 C64,-88 66,-104 78,-104 Z" />
+      {/* tailplane and the two fins at its tips */}
+      <path d="M-6,118 L-80,122 Q-88,126 -84,138 L-6,142 Z" />
+      <path d="M6,118 L80,122 Q88,126 84,138 L6,142 Z" />
+      <rect x={-86} y={106} width={9} height={48} rx={4} />
+      <rect x={77} y={106} width={9} height={48} rx={4} />
+    </g>
+    {prop ? (
+      <g fill={prop} opacity={0.4}>
+        <ellipse cx={-78} cy={-108} rx={40} ry={4} />
+        <ellipse cx={78} cy={-108} rx={40} ry={4} />
+      </g>
+    ) : null}
+  </g>
+);
+
+/**
+ * 1930s Navy scout biplane on a single main float (O3U-style), side view, flying right.
+ * Centred about (0,0): nose x~110, tail x~-120; float bottom y~62, upper wing y~-44.
+ */
+export const Floatplane: React.FC<{ fill?: string }> = ({ fill = D0 }) => (
+  <g fill={fill}>
+    {/* fuselage, radial cowl at the nose, tapering to the tail */}
+    <path d="M112,-14 L112,12 L84,16 L-96,4 L-122,0 L-122,-6 L-90,-12 L60,-20 L84,-18 Z" />
+    {/* cockpits and tail fin/rudder */}
+    <path d="M-104,-6 L-126,-44 L-110,-46 L-86,-10 Z" />
+    <rect x={-128} y={-4} width={40} height={6} />
+    {/* wings: upper and lower, struts between */}
+    <rect x={-6} y={-48} width={92} height={9} rx={4} />
+    <rect x={-2} y={10} width={84} height={8} rx={4} />
+    <g stroke={fill} strokeWidth={4}>
+      <line x1={10} y1={-40} x2={14} y2={12} />
+      <line x1={70} y1={-40} x2={72} y2={12} />
+      <line x1={36} y1={-40} x2={30} y2={-18} />
+      {/* float struts */}
+      <line x1={20} y1={16} x2={14} y2={48} />
+      <line x1={70} y1={16} x2={72} y2={48} />
+    </g>
+    {/* the main float */}
+    <path d="M-30,50 L96,48 Q114,50 116,56 L100,62 L-20,62 Z" />
+    {/* propeller blur */}
+    <ellipse cx={116} cy={0} rx={4} ry={34} opacity={0.5} />
+  </g>
+);
+
+/**
+ * Lake-class Coast Guard cutter in profile, waterline at y=0, bow to the right (x~250), stern x~-230.
+ * Two tall masts (tops at (-120,-238) and (120,-252)) with radio aerials slung between them,
+ * one funnel amidships. `aerial` colours the aerial wires.
+ */
+export const Cutter: React.FC<{ fill?: string; aerial?: string }> = ({ fill = D0, aerial }) => (
+  <g>
+    <g stroke={aerial ?? fill} strokeWidth={2} fill="none">
+      {/* aerials between the mastheads, with lead-in down to the radio room */}
+      <path d="M-120,-232 L120,-246" />
+      <path d="M-120,-220 L120,-234" />
+      <path d="M-40,-226 L-30,-118 M-20,-228 L-10,-118" />
+      {/* stays */}
+      <path d="M120,-250 L246,-60 M-120,-236 L-226,-50" />
+    </g>
+    <g fill={fill}>
+      <rect x={117} y={-252} width={7} height={190} />
+      <rect x={-123} y={-238} width={6} height={170} />
+      <rect x={110} y={-200} width={22} height={4} />
+      <rect x={-130} y={-190} width={20} height={4} />
+      {/* funnel */}
+      <path d="M-14,-90 L-8,-160 L24,-160 L28,-90 Z" />
+      <rect x={-12} y={-166} width={38} height={8} />
+      {/* bridge, deckhouse, radio room */}
+      <rect x={40} y={-122} width={70} height={36} />
+      <rect x={34} y={-130} width={84} height={10} />
+      <rect x={-90} y={-90} width={190} height={30} />
+      <rect x={-60} y={-118} width={44} height={30} />
+      {/* deck gun forward */}
+      <rect x={160} y={-80} width={20} height={14} />
+      <rect x={176} y={-76} width={34} height={4} />
+      {/* hull: raised fo'c'sle, flared bow, cruiser stern */}
+      <path d="M-230,-44 L-120,-50 L120,-54 L140,-66 L256,-74 L240,0 L-206,0 Q-226,-16 -230,-44 Z" />
+    </g>
+  </g>
+);
+
+/**
+ * 1930s communications receiver, front view, base centre at (0,0): cabinet x -220..220, y -280..0.
+ * A big tuning dial window (centre (-60,-170), r 62) lit by `glow` 0..1, knobs, a meter and switches.
+ */
+export const Receiver: React.FC<{ fill?: string; face?: string; glow?: number; id: string }> = ({ fill = D0, face = D2, glow = 1, id }) => (
+  <g>
+    <defs>
+      <radialGradient id={`${id}dial`} cx="0.5" cy="0.5" r="0.5">
+        <stop offset="0" stopColor={D6} />
+        <stop offset="1" stopColor={D5} />
+      </radialGradient>
+    </defs>
+    {/* cabinet and front panel */}
+    <rect x={-226} y={-288} width={452} height={288} rx={10} fill={fill} />
+    <rect x={-206} y={-268} width={412} height={250} rx={6} fill={face} />
+    {/* dial window, lit */}
+    <circle cx={-60} cy={-170} r={70} fill={fill} />
+    <circle cx={-60} cy={-170} r={62} fill={`url(#${id}dial)`} opacity={0.15 + 0.85 * glow} />
+    <g stroke={fill} strokeWidth={3} opacity={0.75}>
+      {Array.from({ length: 13 }).map((_, i) => {
+        const a = Math.PI * (0.85 + (i / 12) * 1.3);
+        return <line key={i} x1={-60 + Math.cos(a) * 46} y1={-170 + Math.sin(a) * 46} x2={-60 + Math.cos(a) * 58} y2={-170 + Math.sin(a) * 58} />;
+      })}
+    </g>
+    <line x1={-60} y1={-170} x2={-26} y2={-216} stroke={fill} strokeWidth={4} />
+    <circle cx={-60} cy={-170} r={8} fill={fill} />
+    {/* signal meter */}
+    <rect x={70} y={-236} width={104} height={64} rx={4} fill={fill} />
+    <rect x={78} y={-228} width={88} height={48} rx={3} fill={D5} opacity={0.15 + 0.7 * glow} />
+    <line x1={122} y1={-182} x2={146} y2={-220} stroke={fill} strokeWidth={3} />
+    {/* knobs and switches */}
+    <g fill={fill}>
+      {[-170, -60, 50, 160].map((x) => (
+        <g key={x}>
+          <circle cx={x} cy={-58} r={x === -60 ? 30 : 22} />
+          <rect x={x - 3} y={-58 - (x === -60 ? 26 : 18)} width={6} height={12} fill={face} />
+        </g>
+      ))}
+      {[80, 112, 144].map((x) => (
+        <rect key={x} x={x - 6} y={-142} width={12} height={26} rx={3} />
+      ))}
+    </g>
+    {/* phone jack */}
+    <circle cx={186} cy={-130} r={8} fill={fill} />
+    {/* cabinet feet */}
+    <rect x={-210} y={0} width={30} height={10} fill={fill} />
+    <rect x={180} y={0} width={30} height={10} fill={fill} />
+  </g>
+);
+
+/** Old over-ear headphones lying flat, band centre at (0,0); cups at x=+-80. cord runs off to `cord`. */
+export const Headphones: React.FC<{ fill?: string; cord: [number, number] }> = ({ fill = D0, cord }) => (
+  <g>
+    <path d="M-80,0 Q-90,-80 0,-92 Q90,-80 80,0" fill="none" stroke={fill} strokeWidth={12} strokeLinecap="round" />
+    <path d={`M-80,26 Q-140,70 ${(cord[0] - 80) / 2},${cord[1] + 30} T${cord[0]},${cord[1]}`} fill="none" stroke={fill} strokeWidth={5} />
+    <g fill={fill}>
+      <ellipse cx={-82} cy={12} rx={40} ry={26} />
+      <ellipse cx={82} cy={12} rx={40} ry={26} />
+    </g>
+    <g fill={D2}>
+      <ellipse cx={-82} cy={8} rx={22} ry={13} />
+      <ellipse cx={82} cy={8} rx={22} ry={13} />
+    </g>
+  </g>
+);
+
+/** Broken swell lines over a sea band (aerial or oblique), drifting by dx. */
+export const SwellLines: React.FC<{ seed: number; y0: number; y1: number; n?: number; dx?: number; color?: string; persp?: boolean }> = ({
+  seed,
+  y0,
+  y1,
+  n = 70,
+  dx = 0,
+  color = D5,
+  persp = true,
+}) => {
+  const r = rng(seed);
+  const lines = Array.from({ length: n }).map(() => {
+    const t = persp ? Math.pow(r(), 1.4) : r();
+    const y = y0 + t * (y1 - y0);
+    const k = persp ? t : 0.6;
+    return { x: r() * 860 - 30, y, w: 14 + k * 80 + r() * 30, c: 6 + k * 10, o: 0.12 + k * 0.28 };
+  });
+  return (
+    <g fill="none" stroke={color} strokeLinecap="round">
+      {lines.map((v, i) => {
+        const x = v.x + dx * (0.4 + (i % 3) * 0.3);
+        return <path key={i} d={`M${x},${v.y} Q${x + v.w / 2},${v.y - v.c * 0.4} ${x + v.w},${v.y}`} strokeWidth={1.4 + v.o * 3} opacity={v.o} />;
+      })}
+    </g>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base1/src/kit/scenes/index.ts src/kit/scenes/index.ts
--- docs/superpowers/sdd-ep07/snap/base1/src/kit/scenes/index.ts	2026-12-08 10:12:55
+++ src/kit/scenes/index.ts	2026-12-08 10:18:01
@@ -28,3 +28,7 @@
 export { BigEarNight, BigEarField, EmptyField, EMPTY_FIELD_TAG } from "./wow-site";
 export { PrintoutStack, WowPrintout, WOW_COLUMN } from "./wow-printout";
 export { SkySweep, SagittariusChart, SKY_SWEEP, SAGITTARIUS_POINTS, skySweepSource } from "./wow-sky";
+export { ElectraPlan, Floatplane, Cutter, Receiver, Headphones, SwellLines } from "./earhart-shapes";
+export { ElectraOverSea, HowlandSpeck, SearchPlaneSea, HOWLAND_POINT } from "./earhart-sea";
+export { ItascaCutter, RadioSet, SonarStrip, SONAR_BLOB } from "./earhart-objects";
+export { WorldRouteMap, NikumaroroAtoll, WORLD_ROUTE_POINTS, NIKUMARORO_POINT } from "./earhart-map";
--- docs/superpowers/sdd-ep07/snap/base1/package.json	2026-12-08 10:12:55
+++ package.json	2026-12-08 10:18:29
@@ -14,6 +14,7 @@
     "still:kit04": "remotion still src/index.ts KitSheetEp04 docs/screenshots/kit-sheet-ep04.png",
     "still:kit05": "remotion still src/index.ts KitSheetEp05 docs/screenshots/kit-sheet-ep05.png",
     "still:kit06": "remotion still src/index.ts KitSheetEp06 docs/screenshots/kit-sheet-ep06.png",
+    "still:kit07": "remotion still src/index.ts KitSheetEp07 docs/screenshots/kit-sheet-ep07.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
