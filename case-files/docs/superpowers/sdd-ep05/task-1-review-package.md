# Ep05 Task 1 review package (diff vs snap/base1)
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base1/src/KitSheetEp05.tsx src/KitSheetEp05.tsx
--- docs/superpowers/sdd-ep05/snap/base1/src/KitSheetEp05.tsx	1970-01-01 08:00:00
+++ src/KitSheetEp05.tsx	2026-12-08 08:46:55
@@ -0,0 +1,93 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import {
+  AirstairForest,
+  BriefcaseSeat,
+  Desk,
+  Grain,
+  INK,
+  JetNightStairs,
+  LampAndVignette,
+  MANILA,
+  MarkerCircle,
+  MarkerNote,
+  MoneyParachutes,
+  Print,
+  RIVERBANK_BILLS,
+  RiverbankBills,
+  StencilTitle,
+  TarmacFuelTruck,
+  TICKET_FIELDS,
+  TicketStub,
+  Typed,
+  WA_MAP_POINTS,
+  WashingtonSearchMap,
+} from "./kit";
+
+export const KIT05_W = 2160;
+export const KIT05_H = 3360;
+
+const SCENES: [string, React.ReactNode][] = [
+  ["JET NIGHT STAIRS", <JetNightStairs />],
+  ["JET · STAIRS 0.5", <JetNightStairs stairs={0.5} drift={0.5} />],
+  ["JET · STAIRS 0", <JetNightStairs stairs={0} />],
+  ["TICKET STUB", <TicketStub />],
+  ["BRIEFCASE SEAT", <BriefcaseSeat />],
+  ["MONEY PARACHUTES", <MoneyParachutes />],
+  ["TARMAC FUEL TRUCK", <TarmacFuelTruck />],
+  ["AIRSTAIR FOREST", <AirstairForest />],
+  ["AIRSTAIR · NO FIGURE", <AirstairForest figure={false} drift={0.5} />],
+  ["WA SEARCH MAP", <WashingtonSearchMap />],
+  ["WA MAP · TENA BAR", <WashingtonSearchMap tena />],
+  ["RIVERBANK BILLS", <RiverbankBills />],
+];
+
+const COLS = 3;
+const PW = 680;
+const PH = 540;
+const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });
+
+/** Ep05 (D.B. Cooper) evidence art: every new scene, mid-states and three overlay-anchor checks. */
+export const KitSheetEp05: React.FC = () => {
+  const bw = 640;
+  const bh = (bw * 620) / 800;
+  const slot = (i: number) => ({ x: 50 + (i % COLS) * 710 + 20, y: 300 + Math.floor(i / COLS) * 600 + 10 });
+  const a = slot(12);
+  const b = slot(13);
+  const c = slot(14);
+  const sa = WA_MAP_POINTS.search;
+  const tn = TICKET_FIELDS.name;
+  const tf = TICKET_FIELDS.from;
+  const tt = TICKET_FIELDS.to;
+  return (
+    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
+      <Desk cx={1080} cy={1700} w={KIT05_W} h={KIT05_H * 1.15} />
+      <StencilTitle lines={["CASE 05 · D.B. COOPER"]} x={60} y={70} size={110} />
+      <Typed text="EP05 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
+      {SCENES.map(([name, scene], i) => {
+        const { x, y } = cell(i);
+        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
+      })}
+      {/* anchor check 1: the search area ringed in red marker */}
+      <div style={{ position: "absolute", left: a.x, top: a.y, width: bw, height: bh, overflow: "hidden" }}>
+        <WashingtonSearchMap w={bw} h={bh} />
+        <MarkerCircle x={sa.x * bw} y={sa.y * bh} rx={sa.rx * bw + 10} ry={sa.ry * bh + 10} />
+      </div>
+      {/* anchor check 2: typed passenger and route in the blank ticket fields */}
+      <div style={{ position: "absolute", left: b.x, top: b.y, width: bw, height: bh, overflow: "hidden" }}>
+        <TicketStub w={bw} h={bh} />
+        <Typed text="DAN COOPER" x={tn.x * bw + 10} y={tn.y * bh + 6} size={34} caret={false} />
+        <Typed text="PORTLAND" x={tf.x * bw + 6} y={tf.y * bh + 6} size={26} caret={false} />
+        <Typed text="SEATTLE" x={tt.x * bw + 6} y={tt.y * bh + 6} size={26} caret={false} />
+      </div>
+      {/* anchor check 3: the bills circled, with "?" */}
+      <div style={{ position: "absolute", left: c.x, top: c.y, width: bw, height: bh, overflow: "hidden" }}>
+        <RiverbankBills w={bw} h={bh} />
+        <MarkerCircle x={RIVERBANK_BILLS.x * bw} y={RIVERBANK_BILLS.y * bh} rx={RIVERBANK_BILLS.r * bw} />
+        <MarkerNote text="?" x={RIVERBANK_BILLS.x * bw + 150} y={RIVERBANK_BILLS.y * bh - 230} size={90} />
+      </div>
+      <LampAndVignette cx={1080} cy={1700} w={KIT05_W} h={KIT05_H * 1.15} />
+      <Grain seed={8} w={KIT05_W} h={KIT05_H} />
+    </AbsoluteFill>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep05/snap/base1/src/Root.tsx	2026-12-08 08:41:36
+++ src/Root.tsx	2026-12-08 08:46:40
@@ -6,6 +6,7 @@
 import { KitSheetEp02, KIT02_W, KIT02_H } from "./KitSheetEp02";
 import { KitSheetEp03, KIT03_W, KIT03_H } from "./KitSheetEp03";
 import { KitSheetEp04, KIT04_W, KIT04_H } from "./KitSheetEp04";
+import { KitSheetEp05, KIT05_W, KIT05_H } from "./KitSheetEp05";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 import { Ep02 } from "./episodes/ep02/Ep02";
@@ -21,6 +22,7 @@
     <Still id="KitSheetEp02" component={KitSheetEp02} width={KIT02_W} height={KIT02_H} />
     <Still id="KitSheetEp03" component={KitSheetEp03} width={KIT03_W} height={KIT03_H} />
     <Still id="KitSheetEp04" component={KitSheetEp04} width={KIT04_W} height={KIT04_H} />
+    <Still id="KitSheetEp05" component={KitSheetEp05} width={KIT05_W} height={KIT05_H} />
     <Composition
       id="Ep01"
       component={Ep01}
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base1/src/kit/scenes/cooper-air.tsx src/kit/scenes/cooper-air.tsx
--- docs/superpowers/sdd-ep05/snap/base1/src/kit/scenes/cooper-air.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/cooper-air.tsx	2026-12-08 08:44:59
@@ -0,0 +1,161 @@
+import React from "react";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { Rain } from "./flannan-shapes";
+import { FacelessFigure, ForestLine, FuelTruck, JET_STAIR_HINGE, Jet727, jetStairFoot } from "./cooper-shapes";
+
+/**
+ * Beat 1 hook: the 727 in side view against a night sky in the rain, rear airstair lowered and lit.
+ * stairs 0..1 swings the stair down (default 1). drift 0..1 slides the cloud deck.
+ */
+export const JetNightStairs: React.FC<SceneProps & { stairs?: number }> = ({ w, h, drift = 0, stairs = 1 }) => {
+  const id = useIds("cpjet");
+  const dx = drift * 60;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="0.6" stopColor={D2} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+        <Blur id={id("b")} sd={14} />
+        <Blur id={id("b4")} sd={4} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={3} minR={0.6} color={D0} opacity={0.45} />
+      {/* pale break in the cloud behind the plane, so the silhouette reads */}
+      <ellipse cx={420} cy={300} rx={380} ry={120} fill={D4} opacity={0.75} filter={`url(#${id("b")})`} />
+      <ellipse cx={380} cy={300} rx={220} ry={60} fill={D5} opacity={0.5} filter={`url(#${id("b")})`} />
+      {/* cloud deck below */}
+      <g filter={`url(#${id("b4")})`} fill={D1}>
+        <path d={`M-60,520 Q${60 - dx},470 ${180 - dx},500 Q${300 - dx},450 ${430 - dx},494 Q${560 - dx},456 ${690 - dx},498 Q${780 - dx},470 900,500 L900,620 L-60,620 Z`} />
+      </g>
+      <path d="M0,560 Q200,530 400,556 Q600,580 800,550 L800,620 L0,620 Z" fill={D0} />
+      <g transform="translate(436,290) scale(1.08) rotate(-3)">
+        <Jet727 fill={D0} edge={D2} windows stairs={stairs} />
+      </g>
+      <Rain seed={501} n={110} opacity={0.32} slant={0.3} />
+    </svg>
+  );
+};
+
+/**
+ * Beat 5: Seattle–Tacoma at night. The 727 on its gear on wet tarmac under a floodlight, a fuel truck
+ * beside it with its hose up to the wing. drift 0..1 shimmers the reflections.
+ */
+export const TarmacFuelTruck: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("cptarmac");
+  const hz = 400;
+  const sh = drift * 8;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="1" stopColor={D2} />
+        </linearGradient>
+        <linearGradient id={id("tar")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <radialGradient id={id("flood")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={0.95} />
+          <stop offset="0.5" stopColor={D5} stopOpacity={0.45} />
+          <stop offset="1" stopColor={D5} stopOpacity={0} />
+        </radialGradient>
+        <Blur id={id("b")} sd={10} />
+        <Blur id={id("b3")} sd={3} />
+      </defs>
+      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.4} />
+      {/* floodlight haze behind the plane */}
+      <ellipse cx={470} cy={300} rx={420} ry={190} fill={`url(#${id("flood")})`} />
+      {/* terminal and light mast far off */}
+      <rect x={0} y={hz - 34} width={800} height={34} fill={D1} />
+      <g fill={D5} opacity={0.6}>
+        {Array.from({ length: 18 }).map((_, i) => (
+          <rect key={i} x={20 + i * 44} y={hz - 24} width={14} height={6} />
+        ))}
+      </g>
+      <rect x={714} y={110} width={6} height={hz - 110} fill={D0} />
+      <rect x={690} y={100} width={54} height={14} fill={D0} />
+      <circle cx={717} cy={118} r={22} fill={`url(#${id("flood")})`} />
+      {/* wet tarmac */}
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("tar")})`} />
+      <HalftoneBands id={id("tarht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
+      {/* reflections of the plane and the flood */}
+      <g opacity={0.35} filter={`url(#${id("b3")})`}>
+        <ellipse cx={470} cy={hz + 90 + sh} rx={280} ry={16} fill={D5} />
+        <rect x={190} y={hz + 30} width={560} height={10} fill={D0} />
+      </g>
+      <path d={`M0,${hz + 120} L800,${hz + 110}`} stroke={D4} strokeWidth={3} strokeDasharray="40 30" opacity={0.5} />
+      <g transform={`translate(470,${hz - 74 * 0.95 + 6}) scale(0.95)`}>
+        <Jet727 fill={D0} edge={D2} windows gear />
+      </g>
+      {/* fuel truck in the foreground, hose up to the wing */}
+      <path d={`M138,${hz + 118} Q200,${hz + 30} 360,${hz + 5}`} stroke={D0} strokeWidth={5} fill="none" />
+      <g transform={`translate(270,${hz + 150}) scale(0.82)`}>
+        <FuelTruck fill={D0} edge={D2} lamp={D6} />
+      </g>
+      <Rain seed={511} n={60} opacity={0.22} slant={0.2} />
+    </svg>
+  );
+};
+
+/** Where the faceless figure stands in AirstairForest (fractions of the 800 x 620 box). */
+export const AIRSTAIR_FIGURE = (() => {
+  const s = 2.4;
+  const tx = 780;
+  const ty = 170;
+  const [fx, fy] = jetStairFoot(1);
+  const k = 0.62;
+  const x = tx + s * (JET_STAIR_HINGE[0] + k * (fx - JET_STAIR_HINGE[0]));
+  const y = ty + s * (JET_STAIR_HINGE[1] + k * (fy - JET_STAIR_HINGE[1]));
+  return { x: x / 800, y: y / 620 };
+})();
+
+/**
+ * Beat 6, the reveal: close on the 727's tail, the rear airstair hanging open and lit above a dark
+ * rain-soaked forest. figure (default true) puts a tiny faceless silhouette on the stair; never larger.
+ * stairs 0..1 swings the stair down (default 1). drift 0..1 moves the rain and mist.
+ */
+export const AirstairForest: React.FC<SceneProps & { stairs?: number; figure?: boolean }> = ({ w, h, drift = 0, stairs = 1, figure = true }) => {
+  const id = useIds("cpstair");
+  const s = 2.4;
+  const tx = 780;
+  const ty = 170;
+  const mx = drift * 50;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D1} />
+          <stop offset="0.55" stopColor={D3} />
+          <stop offset="1" stopColor={D2} />
+        </linearGradient>
+        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={0.7} />
+          <stop offset="1" stopColor={D6} stopOpacity={0} />
+        </radialGradient>
+        <Blur id={id("b")} sd={12} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={3} minR={0.6} color={D0} opacity={0.42} />
+      {/* far ridges of forest, fading into mist */}
+      <ForestLine seed={521} x0={-20} x1={820} y={470} hMin={30} hMax={60} fill={D2} gap={18} />
+      <ellipse cx={400 + mx} cy={470} rx={520} ry={34} fill={D4} opacity={0.5} filter={`url(#${id("b")})`} />
+      <ForestLine seed={522} x0={-20} x1={820} y={540} hMin={60} hMax={110} fill={D0} gap={26} />
+      {/* light spilling from the open stair */}
+      <ellipse cx={tx + s * (JET_STAIR_HINGE[0] - 60)} cy={ty + s * 60} rx={230} ry={150} fill={`url(#${id("glow")})`} opacity={stairs} />
+      <g transform={`translate(${tx},${ty}) scale(${s})`}>
+        <Jet727 fill={D0} edge={D2} stairs={stairs} />
+      </g>
+      {figure && stairs >= 0.95 ? (
+        <g transform={`translate(${AIRSTAIR_FIGURE.x * 800},${AIRSTAIR_FIGURE.y * 620 - 10}) scale(1.25)`}>
+          <FacelessFigure fill={D0} />
+        </g>
+      ) : null}
+      <Rain seed={523} n={130} opacity={0.36} slant={0.42} />
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base1/src/kit/scenes/cooper-map.tsx src/kit/scenes/cooper-map.tsx
--- docs/superpowers/sdd-ep05/snap/base1/src/kit/scenes/cooper-map.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/cooper-map.tsx	2026-12-08 08:46:21
@@ -0,0 +1,122 @@
+import React from "react";
+import { INK, PHOTO } from "../inks";
+import { TYPE } from "../fonts";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+// Window: lon -123.3..-121.9, lat 46.2..45.45, onto 800 x 620 (cos-lat corrected, ~0.69).
+const X = (lon: number) => (lon + 123.3) * 571;
+const Y = (lat: number) => (46.2 - lat) * 822;
+const line = (pts: [number, number][]) => "M" + pts.map(([lo, la]) => `${X(lo).toFixed(1)},${Y(la).toFixed(1)}`).join(" L");
+
+// Simplified rivers of southwest Washington / northwest Oregon.
+const COLUMBIA: [number, number][] = [
+  [-121.88, 45.66], [-122.1, 45.58], [-122.35, 45.57], [-122.55, 45.6], [-122.68, 45.61], [-122.76, 45.66],
+  [-122.78, 45.74], [-122.8, 45.84], [-122.86, 45.94], [-122.88, 46.04], [-122.95, 46.1], [-123.1, 46.17], [-123.32, 46.19],
+];
+const WILLAMETTE: [number, number][] = [
+  [-122.62, 45.44], [-122.66, 45.5], [-122.68, 45.55], [-122.74, 45.6], [-122.77, 45.65],
+];
+const LEWIS: [number, number][] = [
+  [-121.92, 46.08], [-122.1, 46.03], [-122.28, 45.99], [-122.4, 45.97], [-122.52, 45.95], [-122.64, 45.9], [-122.78, 45.86],
+];
+const COWLITZ: [number, number][] = [
+  [-122.86, 46.22], [-122.9, 46.14], [-122.93, 46.1],
+];
+// Flight path southbound (approximate line, Seattle toward Reno), and the main search area.
+const ROUTE: [number, number][] = [[-122.42, 46.26], [-122.66, 45.42]];
+const SEARCH = { x: X(-122.5), y: Y(45.93), rx: 120, ry: 92 };
+const TENA = { x: X(-122.77), y: Y(45.72) };
+const PORTLAND = { x: X(-122.68), y: Y(45.52) };
+const VANCOUVER = { x: X(-122.66), y: Y(45.63) };
+
+/** Map anchors in WashingtonSearchMap as fractions of the 800 x 620 box (for MarkerCircle / string). */
+export const WA_MAP_POINTS = {
+  search: { x: SEARCH.x / 800, y: SEARCH.y / 620, rx: SEARCH.rx / 800, ry: SEARCH.ry / 620 },
+  tenaBar: { x: TENA.x / 800, y: TENA.y / 620 },
+  portland: { x: PORTLAND.x / 800, y: PORTLAND.y / 620 },
+};
+
+const Tag: React.FC<{ x: number; y: number; text: string; size?: number }> = ({ x, y, text, size = 34 }) => {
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
+ * Beat 7: southwest Washington. The Columbia and Lewis rivers through dark forest, the southbound flight
+ * line, and the search area ringed (dashed slate; a red MarkerCircle goes on top at WA_MAP_POINTS.search).
+ * tena marks Tena Bar on the Columbia (beat 8/9 string target). labels shows the PORTLAND and COLUMBIA R. tags.
+ */
+export const WashingtonSearchMap: React.FC<SceneProps & { ring?: boolean; tena?: boolean; labels?: boolean }> = ({
+  w,
+  h,
+  ring = true,
+  tena = false,
+  labels = true,
+}) => {
+  const id = useIds("wamap");
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("land")} x1="0" y1="0" x2="1" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D5} stopOpacity={0.85} />
+          <stop offset="0.65" stopColor={D4} stopOpacity={0.5} />
+          <stop offset="1" stopColor={D4} stopOpacity={0} />
+        </radialGradient>
+        <Blur id={id("b")} sd={4} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("land")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.8} color={D0} opacity={0.55} />
+      {/* graticule every quarter degree */}
+      <g stroke={D3} strokeWidth={1.2} opacity={0.5}>
+        {[-123.25, -123, -122.75, -122.5, -122.25, -122].map((lo) => (
+          <line key={lo} x1={X(lo)} y1={0} x2={X(lo)} y2={620} />
+        ))}
+        {[46, 45.75, 45.5].map((la) => (
+          <line key={la} x1={0} y1={Y(la)} x2={800} y2={Y(la)} />
+        ))}
+      </g>
+      {/* search area glow under everything else */}
+      {ring ? <ellipse cx={SEARCH.x} cy={SEARCH.y} rx={SEARCH.rx + 50} ry={SEARCH.ry + 40} fill={`url(#${id("halo")})`} /> : null}
+      {/* rivers */}
+      <g fill="none" stroke={D6} strokeLinecap="round" strokeLinejoin="round">
+        <path d={line(COLUMBIA)} strokeWidth={14} />
+        <path d={line(WILLAMETTE)} strokeWidth={7} />
+        <path d={line(LEWIS)} strokeWidth={5} />
+        <path d={line(COWLITZ)} strokeWidth={5} />
+      </g>
+      <ellipse cx={X(-122.42)} cy={Y(45.97)} rx={30} ry={8} fill={D6} transform={`rotate(-8 ${X(-122.42)} ${Y(45.97)})`} />
+      {/* cities */}
+      <g fill={D0} stroke={D5} strokeWidth={2}>
+        <rect x={PORTLAND.x - 9} y={PORTLAND.y - 9} width={18} height={18} />
+        <rect x={VANCOUVER.x - 6} y={VANCOUVER.y - 6} width={12} height={12} />
+      </g>
+      {/* the southbound flight line */}
+      <path d={line(ROUTE)} stroke={D0} strokeWidth={4} strokeDasharray="18 10" fill="none" />
+      <path d={`M${X(-122.62) - 12},${Y(45.6) - 20} L${X(-122.62)},${Y(45.6)} L${X(-122.62) + 12},${Y(45.6) - 18}`} stroke={D0} strokeWidth={4} fill="none" />
+      {ring ? <ellipse cx={SEARCH.x} cy={SEARCH.y} rx={SEARCH.rx} ry={SEARCH.ry} fill="none" stroke={D0} strokeWidth={3.5} strokeDasharray="12 9" /> : null}
+      {tena ? (
+        <g>
+          <circle cx={TENA.x} cy={TENA.y} r={14} fill="none" stroke={D0} strokeWidth={4} />
+          <circle cx={TENA.x} cy={TENA.y} r={5} fill={D0} />
+        </g>
+      ) : null}
+      {labels ? (
+        <>
+          <Tag x={PORTLAND.x + 22} y={PORTLAND.y - 20} text="PORTLAND" />
+          <Tag x={X(-123.25)} y={Y(46.1) + 20} text="COLUMBIA R." />
+        </>
+      ) : null}
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base1/src/kit/scenes/cooper-objects.tsx src/kit/scenes/cooper-objects.tsx
--- docs/superpowers/sdd-ep05/snap/base1/src/kit/scenes/cooper-objects.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/cooper-objects.tsx	2026-12-08 08:47:30
@@ -0,0 +1,234 @@
+import React from "react";
+import { rng } from "../inks";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { Rain } from "./flannan-shapes";
+import { Briefcase, Jet727, MoneySack, ParachutePack, Pine, RottedBill } from "./cooper-shapes";
+
+/**
+ * Blank fields on the TicketStub, as fractions of the 800 x 620 box, for typed overlays:
+ * name = the passenger line, from / to = the two route boxes.
+ */
+export const TICKET_FIELDS = {
+  name: { x: 260 / 800, y: 238 / 620, w: 430 / 800, h: 60 / 620 },
+  from: { x: 260 / 800, y: 336 / 620, w: 190 / 800, h: 56 / 620 },
+  to: { x: 500 / 800, y: 336 / 620, w: 190 / 800, h: 56 / 620 },
+};
+
+/**
+ * Beat 2: a 1971 airline passenger ticket coupon, close up under the lamp. Every field is left blank
+ * (no names printed) so the typed card can fill it. A perforated stub on the left carries a tiny 727 emblem.
+ */
+export const TicketStub: React.FC<SceneProps> = ({ w, h }) => {
+  const id = useIds("cpticket");
+  const r = rng(531);
+  const rows = (x: number, y: number, n: number, maxW: number) =>
+    Array.from({ length: n }).map((_, i) => <rect key={i} x={x} y={y + i * 14} width={maxW * (0.45 + r() * 0.55)} height={6} fill={D3} opacity={0.7} />);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("lamp")} cx="0.5" cy="0.42" r="0.65">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </radialGradient>
+        <linearGradient id={id("paper")} x1="0" y1="0" x2="1" y2="1">
+          <stop offset="0" stopColor={D6} />
+          <stop offset="1" stopColor={D4} />
+        </linearGradient>
+        <Blur id={id("b")} sd={10} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("lamp")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.4} />
+      {/* shadow, then the coupon */}
+      <rect x={92} y={176} width={640} height={310} rx={12} fill={D0} opacity={0.6} filter={`url(#${id("b")})`} />
+      <rect x={80} y={160} width={640} height={300} rx={10} fill={`url(#${id("paper")})`} />
+      <HalftoneBands id={id("pht")} x={80} y={160} w={640} h={300} bands={5} maxR={1.6} minR={0.4} color={D2} opacity={0.35} dir="up" />
+      {/* stub: perforation, emblem, punched hole */}
+      <g fill={D1}>
+        {Array.from({ length: 20 }).map((_, i) => (
+          <circle key={i} cx={232} cy={172 + i * 14.5} r={3} />
+        ))}
+      </g>
+      <circle cx={156} cy={210} r={36} fill="none" stroke={D1} strokeWidth={4} />
+      <g transform="translate(156,214) scale(0.1)">
+        <Jet727 fill={D1} edge={D1} />
+      </g>
+      {rows(104, 268, 5, 104)}
+      <circle cx={156} cy={418} r={14} fill={D0} />
+      {/* header band */}
+      <rect x={244} y={172} width={464} height={44} fill={D1} />
+      <rect x={260} y={186} width={150} height={14} fill={D4} opacity={0.8} />
+      <rect x={600} y={186} width={92} height={14} fill={D4} opacity={0.8} />
+      {/* passenger line (blank) */}
+      <rect x={260} y={230} width={64} height={6} fill={D2} />
+      <rect x={260} y={238} width={430} height={60} fill={D6} stroke={D2} strokeWidth={2.5} />
+      {/* from / to boxes (blank) with the arrow */}
+      <rect x={260} y={326} width={50} height={6} fill={D2} />
+      <rect x={500} y={326} width={36} height={6} fill={D2} />
+      <rect x={260} y={336} width={190} height={56} fill={D6} stroke={D2} strokeWidth={2.5} />
+      <rect x={500} y={336} width={190} height={56} fill={D6} stroke={D2} strokeWidth={2.5} />
+      <path d="M458,364 L490,364 M480,354 L492,364 L480,374" stroke={D1} strokeWidth={4} fill="none" />
+      {/* fare and coupon rows */}
+      {rows(260, 410, 3, 180)}
+      <rect x={560} y={408} width={130} height={34} fill="none" stroke={D2} strokeWidth={2.5} />
+      <rect x={572} y={420} width={70} height={10} fill={D3} />
+    </svg>
+  );
+};
+
+/** Beat 3: a closed briefcase standing on an airline seat, a dark rain-streaked window beside it. */
+export const BriefcaseSeat: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("cpcase");
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("wall")} x1="0" y1="0" x2="1" y2="0">
+          <stop offset="0" stopColor={D1} />
+          <stop offset="1" stopColor={D2} />
+        </linearGradient>
+        <linearGradient id={id("seat")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+        <clipPath id={id("win")}>
+          <rect x={606} y={110} width={120} height={170} rx={50} />
+        </clipPath>
+        <Blur id={id("b")} sd={10} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("wall")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.4} />
+      {/* cabin window: night and rain */}
+      <rect x={596} y={100} width={140} height={190} rx={58} fill={D3} />
+      <g clipPath={`url(#${id("win")})`}>
+        <rect x={600} y={100} width={140} height={190} fill={D0} />
+        <g transform={`translate(${560 - drift * 40},40) scale(0.3)`}>
+          <Rain seed={541} n={60} opacity={0.5} slant={0.1} />
+        </g>
+      </g>
+      {/* the seat: backrest, headrest cloth, cushion, armrest */}
+      <rect x={196} y={70} width={340} height={400} rx={46} fill={`url(#${id("seat")})`} />
+      <path d="M196,170 L536,170" stroke={D2} strokeWidth={3} opacity={0.6} />
+      <rect x={226} y={70} width={280} height={84} rx={18} fill={D6} />
+      <rect x={160} y={420} width={420} height={110} rx={30} fill={D3} />
+      <rect x={160} y={420} width={420} height={18} rx={9} fill={D4} />
+      <rect x={530} y={380} width={70} height={36} rx={12} fill={D1} />
+      <rect x={560} y={400} width={30} height={220} fill={D1} />
+      {/* floor */}
+      <rect x={0} y={530} width={800} height={90} fill={D0} />
+      {/* soft shadow and the briefcase */}
+      <ellipse cx={380} cy={432} rx={140} ry={16} fill={D0} opacity={0.5} filter={`url(#${id("b")})`} />
+      <g transform="translate(380,432) scale(1.2)">
+        <Briefcase fill={D0} edge={D2} shine={D5} />
+      </g>
+    </svg>
+  );
+};
+
+/** Beat 4: the ransom laid out under a lamp: a cinched money sack between four parachute packs. */
+export const MoneyParachutes: React.FC<SceneProps> = ({ w, h }) => {
+  const id = useIds("cpmoney");
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("lamp")} cx="0.5" cy="0.35" r="0.7">
+          <stop offset="0" stopColor={D5} />
+          <stop offset="0.6" stopColor={D3} />
+          <stop offset="1" stopColor={D1} />
+        </radialGradient>
+        <Blur id={id("b")} sd={10} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("lamp")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.4} />
+      {/* table top */}
+      <rect x={0} y={470} width={800} height={150} fill={D2} />
+      <HalftoneBands id={id("tht")} x={0} y={470} w={800} h={150} bands={4} maxR={2.6} minR={1} color={D0} opacity={0.5} dir="up" />
+      <ellipse cx={400} cy={520} rx={380} ry={30} fill={D0} opacity={0.45} filter={`url(#${id("b")})`} />
+      {/* four parachute packs, two each side */}
+      {[105, 235, 565, 695].map((x, i) => (
+        <g key={x} transform={`translate(${x},${508 - (i === 0 || i === 3 ? 0 : 14)}) scale(0.92)`}>
+          <ParachutePack fill={D1} edge={D3} ring={D5} />
+        </g>
+      ))}
+      {/* the money sack, front and centre */}
+      <g transform="translate(400,548) scale(1.32)">
+        <MoneySack fill={D0} edge={D2} />
+      </g>
+    </svg>
+  );
+};
+
+/** Where the bills lie in RiverbankBills (fractions of the 800 x 620 box) for a MarkerCircle. */
+export const RIVERBANK_BILLS = { x: 400 / 800, y: 478 / 620, r: 180 / 800 };
+
+/**
+ * Beat 8: February 1980, the sandy Columbia shore. Three rotted bundles of bills half-buried in the sand,
+ * the river and the far wooded bank behind. drift 0..1 moves the ripples on the water.
+ */
+export const RiverbankBills: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("cpriver");
+  const r = rng(551);
+  const hz = 250;
+  const dx = drift * 30;
+  const pebbles = Array.from({ length: 70 }).map(() => ({ x: r() * 800, y: 360 + r() * 260, rx: 2 + r() * 6 }));
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D5} />
+        </linearGradient>
+        <linearGradient id={id("water")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D2} />
+        </linearGradient>
+        <linearGradient id={id("sand")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="1" stopColor={D2} />
+        </linearGradient>
+        <Blur id={id("b")} sd={6} />
+      </defs>
+      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={5} maxR={2.4} minR={0.5} color={D0} opacity={0.35} />
+      {/* far wooded bank */}
+      <g>
+        {Array.from({ length: 40 }).map((_, i) => (
+          <g key={i} transform={`translate(${i * 21 - 10},${hz - 4})`}>
+            <Pine h={28 + ((i * 37) % 23)} fill={D1} seed={560 + i} />
+          </g>
+        ))}
+        <rect x={0} y={hz - 6} width={800} height={10} fill={D1} />
+      </g>
+      {/* the river */}
+      <rect y={hz + 4} width={800} height={130} fill={`url(#${id("water")})`} />
+      <g fill={D5} opacity={0.45}>
+        {Array.from({ length: 26 }).map((_, i) => (
+          <rect key={i} x={((i * 97) % 820) - 20 + dx * ((i % 3) + 1) * 0.4} y={hz + 14 + ((i * 41) % 110)} width={30 + ((i * 13) % 50)} height={2.5} rx={1} />
+        ))}
+      </g>
+      {/* wet edge, then the sand */}
+      <path d="M0,384 Q200,368 400,380 Q600,392 800,374 L800,620 L0,620 Z" fill={`url(#${id("sand")})`} />
+      <path d="M0,384 Q200,368 400,380 Q600,392 800,374" stroke={D5} strokeWidth={4} fill="none" opacity={0.6} />
+      <HalftoneBands id={id("sht")} x={0} y={370} w={800} h={250} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
+      <g fill={D1} opacity={0.5}>
+        {pebbles.map((p, i) => (
+          <ellipse key={i} cx={p.x} cy={p.y} rx={p.rx} ry={p.rx * 0.6} />
+        ))}
+      </g>
+      {/* the bundles, half buried */}
+      <ellipse cx={400} cy={490} rx={190} ry={40} fill={D0} opacity={0.35} filter={`url(#${id("b")})`} />
+      <g transform="translate(310,466) rotate(-12) scale(1.4)">
+        <RottedBill seed={571} fill={D5} ink={D1} />
+      </g>
+      <g transform="translate(490,446) rotate(9) scale(1.3)">
+        <RottedBill seed={572} fill={D6} ink={D1} />
+      </g>
+      <g transform="translate(405,508) rotate(-3) scale(1.45)">
+        <RottedBill seed={573} fill={D5} ink={D1} />
+      </g>
+      {/* sand drifted over their edges */}
+      <g filter={`url(#${id("b")})`}>
+        <path d="M150,620 L180,540 Q300,500 360,528 Q420,552 470,530 Q560,500 650,540 L680,620 Z" fill={D3} opacity={0.95} />
+        <path d="M470,474 Q510,470 560,484 L560,500 L470,498 Z" fill={D4} opacity={0.85} />
+      </g>
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base1/src/kit/scenes/cooper-shapes.tsx src/kit/scenes/cooper-shapes.tsx
--- docs/superpowers/sdd-ep05/snap/base1/src/kit/scenes/cooper-shapes.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/cooper-shapes.tsx	2026-12-08 08:47:55
@@ -0,0 +1,237 @@
+import React from "react";
+import { rng } from "../inks";
+import { D0, D1, D2, D5, D6 } from "./tones";
+
+// Shared shapes for the Ep05 (D.B. Cooper) evidence prints. All objects, no faces.
+
+/** Hinge of the ventral airstair on the Jet727 belly, in Jet727 local units. */
+export const JET_STAIR_HINGE: [number, number] = [-196, 22];
+export const JET_STAIR_LEN = 118;
+/** Max swing of the airstair below the belly, in degrees. */
+export const JET_STAIR_MAX = 34;
+
+/** Foot of the lowered airstair in Jet727 local units, for stairs 0..1. */
+export const jetStairFoot = (stairs: number): [number, number] => {
+  const a = (JET_STAIR_MAX * Math.max(0, Math.min(1, stairs)) * Math.PI) / 180;
+  return [JET_STAIR_HINGE[0] - JET_STAIR_LEN * Math.cos(a), JET_STAIR_HINGE[1] + JET_STAIR_LEN * Math.sin(a)];
+};
+
+/**
+ * Boeing 727 in side view, nose to the right. Local units: fuselage centreline y=0, nose tip x~312,
+ * tail cone x~-306, T-tail top y~-170, belly y=26. Three rear engines (two side pods, one in the tail),
+ * low swept wing. stairs 0..1 swings the rear ventral airstair down from the belly (hinge JET_STAIR_HINGE)
+ * and lights the opening. windows lights the cabin row; gear draws the undercarriage (wheels touch y=74).
+ */
+export const Jet727: React.FC<{ fill?: string; edge?: string; stairs?: number; windows?: boolean; gear?: boolean; glow?: string }> = ({
+  fill = D0,
+  edge = D2,
+  stairs = 0,
+  windows = false,
+  gear = false,
+  glow = D6,
+}) => {
+  const s = Math.max(0, Math.min(1, stairs));
+  const ang = JET_STAIR_MAX * s;
+  const [hx, hy] = JET_STAIR_HINGE;
+  return (
+    <g>
+      {gear ? (
+        <g fill={fill}>
+          <rect x={244} y={20} width={6} height={44} />
+          <circle cx={247} cy={64} r={10} />
+          <rect x={-34} y={20} width={9} height={40} />
+          <circle cx={-38} cy={60} r={14} />
+          <circle cx={-20} cy={60} r={14} />
+        </g>
+      ) : null}
+      {/* far wing, receding */}
+      <path d="M70,18 L-40,20 L-150,46 L-138,50 L-30,30 L84,26 Z" fill={fill} opacity={0.85} />
+      {/* fin and T-tail */}
+      <path d="M-150,-24 L-252,-166 L-300,-168 L-302,-16 Z" fill={fill} />
+      <path d="M-236,-164 L-346,-182 L-352,-174 L-290,-156 Z" fill={fill} />
+      {/* centre engine S-duct intake at the fin root */}
+      <path d="M-112,-24 Q-118,-46 -146,-46 L-176,-44 L-184,-24 Z" fill={fill} />
+      <path d="M-116,-30 Q-120,-42 -136,-42" stroke={edge} strokeWidth={3} fill="none" />
+      {/* fuselage */}
+      <path d="M312,4 Q306,-22 256,-26 L-196,-26 L-296,-15 L-306,-5 L-298,4 L-200,22 L-180,26 L238,26 Q298,24 312,4 Z" fill={fill} />
+      {/* side engine pod on the rear fuselage */}
+      <path d="M-126,-32 L-214,-30 L-246,-23 L-246,-9 L-214,-2 L-126,-2 Q-118,-17 -126,-32 Z" fill={fill} stroke={edge} strokeWidth={2.5} />
+      <path d="M-126,-30 Q-120,-17 -126,-4" stroke={edge} strokeWidth={4} fill="none" />
+      {/* near wing root */}
+      <path d="M96,22 L-30,24 L-120,40 L-108,44 L-20,34 L104,30 Z" fill={fill} stroke={edge} strokeWidth={2} />
+      {windows ? (
+        <g fill={glow} opacity={0.85}>
+          {Array.from({ length: 26 }).map((_, i) => (
+            <rect key={i} x={216 - i * 13} y={-10} width={6} height={7} rx={2} />
+          ))}
+          <path d="M268,-16 L292,-16 L298,-8 L268,-8 Z" />
+        </g>
+      ) : null}
+      {s > 0 ? (
+        <g>
+          {/* lit opening in the belly */}
+          <path d={`M${hx},${hy} L${hx - 104},${hy - 14} L${hx - 100},${hy - 4} L${hx - 4},${hy + 4} Z`} fill={glow} opacity={0.4 + 0.6 * s} />
+          <g transform={`rotate(${-ang} ${hx} ${hy})`}>
+            {/* the stair: stringer, treads and handrail */}
+            <rect x={hx - JET_STAIR_LEN} y={hy - 2} width={JET_STAIR_LEN} height={9} fill={fill} />
+            <g fill={fill}>
+              {Array.from({ length: 7 }).map((_, i) => (
+                <rect key={i} x={hx - 12 - i * 15} y={hy - 6} width={8} height={5} />
+              ))}
+            </g>
+            <path d={`M${hx - 4},${hy - 26} L${hx - JET_STAIR_LEN + 4},${hy - 26}`} stroke={fill} strokeWidth={3.5} />
+            {[0.05, 0.5, 0.95].map((k) => (
+              <line key={k} x1={hx - 4 - k * (JET_STAIR_LEN - 8)} y1={hy - 26} x2={hx - 4 - k * (JET_STAIR_LEN - 8)} y2={hy} stroke={fill} strokeWidth={3} />
+            ))}
+          </g>
+        </g>
+      ) : null}
+    </g>
+  );
+};
+
+/** Tiny faceless standing figure in a coat, feet at (0,0), about 40 units tall. Never shown close. */
+export const FacelessFigure: React.FC<{ fill?: string }> = ({ fill = D0 }) => (
+  <g fill={fill}>
+    <circle cx={0} cy={-36} r={5} />
+    <path d="M-6,-30 L6,-30 L8,-12 L5,-12 L4,0 L1,0 L0,-12 L-1,0 L-4,0 L-5,-12 L-8,-12 Z" />
+  </g>
+);
+
+/** Conifer silhouette, trunk foot at (0,0), height h. */
+export const Pine: React.FC<{ h: number; fill?: string; seed?: number }> = ({ h, fill = D0, seed = 1 }) => {
+  const r = rng(seed);
+  const tiers = 6;
+  const w = h * 0.34;
+  let d = `M0,${-h}`;
+  for (let i = 1; i <= tiers; i++) {
+    const y = -h + (h * 0.9 * i) / tiers;
+    const k = (i / tiers) * w * (0.85 + r() * 0.3);
+    d += ` L${k.toFixed(1)},${y.toFixed(1)} L${(k * 0.45).toFixed(1)},${(y - h * 0.03).toFixed(1)}`;
+  }
+  for (let i = tiers; i >= 1; i--) {
+    const y = -h + (h * 0.9 * i) / tiers;
+    const k = (i / tiers) * w * (0.85 + r() * 0.3);
+    d += ` L${(-k * 0.45).toFixed(1)},${(y - h * 0.03).toFixed(1)} L${(-k).toFixed(1)},${y.toFixed(1)}`;
+  }
+  d += " Z";
+  return (
+    <g fill={fill}>
+      <path d={d} />
+      <rect x={-2} y={-h * 0.12} width={4} height={h * 0.12} />
+    </g>
+  );
+};
+
+/** A ragged band of conifers from x0..x1 standing on y; heights between hMin..hMax. */
+export const ForestLine: React.FC<{ seed: number; x0: number; x1: number; y: number; hMin: number; hMax: number; fill?: string; gap?: number }> = ({
+  seed,
+  x0,
+  x1,
+  y,
+  hMin,
+  hMax,
+  fill = D0,
+  gap = 22,
+}) => {
+  const r = rng(seed);
+  const trees: { x: number; h: number; dy: number }[] = [];
+  for (let x = x0; x < x1; x += gap * (0.6 + r() * 0.7)) trees.push({ x, h: hMin + r() * (hMax - hMin), dy: r() * 10 });
+  return (
+    <g>
+      {trees.map((t, i) => (
+        <g key={i} transform={`translate(${t.x.toFixed(1)},${(y + t.dy).toFixed(1)})`}>
+          <Pine h={t.h} fill={fill} seed={seed * 31 + i} />
+        </g>
+      ))}
+      <rect x={x0 - 20} y={y + 4} width={x1 - x0 + 40} height={400} fill={fill} />
+    </g>
+  );
+};
+
+/** Early-70s cab-over fuel bowser, facing right, wheels on y=0. About 300 units long, 110 tall. */
+export const FuelTruck: React.FC<{ fill?: string; edge?: string; lamp?: string }> = ({ fill = D0, edge = D2, lamp = D5 }) => (
+  <g>
+    <g fill={fill}>
+      {/* tank, chassis and cab */}
+      <path d="M-150,-26 L-150,-86 Q-150,-100 -136,-100 L70,-100 Q84,-100 84,-86 L84,-26 Z" />
+      <rect x={-156} y={-30} width={300} height={14} />
+      <path d="M90,-18 L90,-112 L134,-112 Q150,-112 152,-96 L156,-40 L156,-18 Z" />
+      {/* hose reel and ladder */}
+      <rect x={-170} y={-70} width={22} height={40} />
+    </g>
+    <g stroke={edge} strokeWidth={3} fill="none">
+      <path d="M-150,-60 L84,-60" />
+      <path d="M-40,-100 L-40,-26 M40,-100 L40,-26" />
+      <path d="M100,-104 L140,-104 L146,-68 L100,-68 Z" />
+    </g>
+    <g fill={fill} stroke={edge} strokeWidth={3}>
+      <circle cx={-110} cy={-14} r={15} />
+      <circle cx={-74} cy={-14} r={15} />
+      <circle cx={120} cy={-14} r={15} />
+    </g>
+    <circle cx={152} cy={-34} r={5} fill={lamp} />
+  </g>
+);
+
+/** Hard-sided briefcase standing on its edge, foot at (0,0), 220 x 150. */
+export const Briefcase: React.FC<{ fill?: string; edge?: string; shine?: string }> = ({ fill = D0, edge = D2, shine = D5 }) => (
+  <g>
+    <path d="M-34,-150 L-34,-172 Q-34,-180 -26,-180 L26,-180 Q34,-180 34,-172 L34,-150 L22,-150 L22,-168 L-22,-168 L-22,-150 Z" fill={fill} />
+    <rect x={-110} y={-152} width={220} height={152} rx={12} fill={fill} />
+    <path d="M-110,-118 L110,-118" stroke={edge} strokeWidth={3} />
+    <rect x={-80} y={-128} width={22} height={18} rx={2} fill={edge} />
+    <rect x={58} y={-128} width={22} height={18} rx={2} fill={edge} />
+    <path d="M-100,-146 L100,-146" stroke={shine} strokeWidth={2.5} opacity={0.5} />
+    <rect x={-104} y={-4} width={16} height={6} fill={fill} />
+    <rect x={88} y={-4} width={16} height={6} fill={fill} />
+  </g>
+);
+
+/** Cinched canvas money sack, foot at (0,0), about 200 wide and 230 tall. */
+export const MoneySack: React.FC<{ fill?: string; edge?: string }> = ({ fill = D0, edge = D2 }) => (
+  <g>
+    <path d="M-24,-180 Q-60,-214 -46,-232 Q-20,-222 0,-236 Q20,-222 46,-232 Q60,-214 24,-180 Z" fill={fill} />
+    <path d="M-26,-178 Q-100,-140 -104,-70 Q-108,-8 -60,0 L60,0 Q108,-8 104,-70 Q100,-140 26,-178 Z" fill={fill} />
+    <rect x={-30} y={-186} width={60} height={12} rx={5} fill={edge} />
+    <path d="M30,-180 Q70,-160 64,-130" stroke={edge} strokeWidth={4} fill="none" />
+    <path d="M-60,-120 Q-80,-70 -70,-24 M20,-150 Q40,-90 30,-20" stroke={edge} strokeWidth={3} fill="none" opacity={0.7} />
+  </g>
+);
+
+/** Back-pack parachute container, foot at (0,0), 120 x 176: rounded pack, closing flap, two harness bands and a D-ring ripcord on the side. */
+export const ParachutePack: React.FC<{ fill?: string; edge?: string; ring?: string }> = ({ fill = D0, edge = D2, ring = D5 }) => (
+  <g>
+    <rect x={-60} y={-176} width={120} height={176} rx={22} fill={fill} />
+    <path d="M-60,-130 Q0,-112 60,-130" stroke={edge} strokeWidth={3.5} fill="none" />
+    <path d="M-60,-84 L60,-84 M-60,-48 L60,-48" stroke={edge} strokeWidth={6} />
+    <rect x={-36} y={-178} width={14} height={10} rx={3} fill={edge} />
+    <rect x={22} y={-178} width={14} height={10} rx={3} fill={edge} />
+    <path d="M44,-108 a10,10 0 1,1 0.1,0" stroke={ring} strokeWidth={4} fill="none" />
+  </g>
+);
+
+/** One rotted banknote, centred at (0,0), roughly 150 x 64, ragged at the ends. */
+export const RottedBill: React.FC<{ seed: number; fill?: string; ink?: string }> = ({ seed, fill = D5, ink = D1 }) => {
+  const r = rng(seed);
+  const top: string[] = [];
+  const bot: string[] = [];
+  for (let i = 0; i <= 10; i++) {
+    const x = -75 + i * 15;
+    const ragged = i <= 1 || i >= 9;
+    top.push(`${x},${(-32 + (ragged ? r() * 14 : r() * 3)).toFixed(1)}`);
+    bot.push(`${x},${(32 - (ragged ? r() * 14 : r() * 3)).toFixed(1)}`);
+  }
+  const left = -75 + r() * 10;
+  const d = `M${left},0 L${top.join(" L")} L${(72 + r() * 6).toFixed(1)},${(r() * 8 - 4).toFixed(1)} L${bot.reverse().join(" L")} Z`;
+  return (
+    <g>
+      <path d={d} fill={fill} />
+      <rect x={-58} y={-22} width={116} height={44} fill="none" stroke={ink} strokeWidth={2} opacity={0.6} />
+      <ellipse cx={0} cy={0} rx={16} ry={18} fill="none" stroke={ink} strokeWidth={2} opacity={0.5} />
+      <rect x={-52} y={-16} width={14} height={9} fill={ink} opacity={0.45} />
+      <rect x={38} y={7} width={14} height={9} fill={ink} opacity={0.45} />
+      <path d={`M${-30 + r() * 20},-28 L${-20 + r() * 20},28`} stroke={D2} strokeWidth={3} opacity={0.4} />
+    </g>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base1/src/kit/scenes/index.ts src/kit/scenes/index.ts
--- docs/superpowers/sdd-ep05/snap/base1/src/kit/scenes/index.ts	2026-12-08 08:41:36
+++ src/kit/scenes/index.ts	2026-12-08 08:46:32
@@ -20,3 +20,7 @@
 export { HebridesMap, HEBRIDES_POINTS } from "./flannan-map";
 export { KeepersKitchen, CoatHooks, KITCHEN_CLOCK, COAT_HOOKS, coatCentre } from "./flannan-interior";
 export { WestLanding, EmptySeaCliffs, WEST_LANDING_CREVICE } from "./flannan-island";
+export { Jet727, FacelessFigure, Pine, ForestLine, FuelTruck, Briefcase, MoneySack, ParachutePack, RottedBill, jetStairFoot, JET_STAIR_HINGE } from "./cooper-shapes";
+export { JetNightStairs, TarmacFuelTruck, AirstairForest, AIRSTAIR_FIGURE } from "./cooper-air";
+export { TicketStub, BriefcaseSeat, MoneyParachutes, RiverbankBills, TICKET_FIELDS, RIVERBANK_BILLS } from "./cooper-objects";
+export { WashingtonSearchMap, WA_MAP_POINTS } from "./cooper-map";
--- docs/superpowers/sdd-ep05/snap/base1/package.json	2026-12-08 08:41:36
+++ package.json	2026-12-08 08:46:40
@@ -12,6 +12,7 @@
     "still:kit02": "remotion still src/index.ts KitSheetEp02 docs/screenshots/kit-sheet-ep02.png",
     "still:kit03": "remotion still src/index.ts KitSheetEp03 docs/screenshots/kit-sheet-ep03.png",
     "still:kit04": "remotion still src/index.ts KitSheetEp04 docs/screenshots/kit-sheet-ep04.png",
+    "still:kit05": "remotion still src/index.ts KitSheetEp05 docs/screenshots/kit-sheet-ep05.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
