# Ep06 Task 1 review package (diff vs snap/base1; ep04/ep05 excluded)
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base1/src/KitSheetEp06.tsx src/KitSheetEp06.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/KitSheetEp06.tsx	1970-01-01 08:00:00
+++ src/KitSheetEp06.tsx	2026-12-08 09:09:45
@@ -0,0 +1,90 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import {
+  BigEarField,
+  BigEarNight,
+  Desk,
+  EMPTY_FIELD_TAG,
+  EmptyField,
+  Grain,
+  INK,
+  LampAndVignette,
+  MANILA,
+  MarkerCircle,
+  MarkerNote,
+  PHOTO,
+  Pin,
+  Print,
+  PrintoutStack,
+  SAGITTARIUS_POINTS,
+  SagittariusChart,
+  SkySweep,
+  StencilTitle,
+  Typed,
+  WOW_COLUMN,
+  WowPrintout,
+} from "./kit";
+
+export const KIT06_W = 2160;
+export const KIT06_H = 3360;
+
+const SCENES: [string, React.ReactNode][] = [
+  ["BIG EAR NIGHT", <BigEarNight />],
+  ["BIG EAR FIELD", <BigEarField />],
+  ["PRINTOUT STACK", <PrintoutStack />],
+  ["PRINTOUT · BLANK", <WowPrintout circle={0} note={0} />],
+  ["PRINTOUT · CIRCLE 0.5", <WowPrintout circle={0.5} note={0} />],
+  ["WOW PRINTOUT", <WowPrintout />],
+  ["SKY SWEEP · 0.2", <SkySweep sweep={0.2} />],
+  ["SKY SWEEP · 0.5", <SkySweep />],
+  ["SKY SWEEP · 1", <SkySweep sweep={1} />],
+  ["SAGITTARIUS CHART", <SagittariusChart />],
+  ["SGR · LINES 0.5, NO RING", <SagittariusChart lines={0.5} ring={false} drift={0.5} />],
+  ["EMPTY FIELD", <EmptyField />],
+];
+
+const COLS = 3;
+const PW = 680;
+const PH = 540;
+const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });
+
+/** Ep06 (the Wow! signal) evidence art: every new scene, mid-states and three overlay-anchor checks. */
+export const KitSheetEp06: React.FC = () => {
+  const bw = 640;
+  const bh = (bw * 620) / 800;
+  const slot = (i: number) => ({ x: 50 + (i % COLS) * 710 + 20, y: 300 + Math.floor(i / COLS) * 600 + 10 });
+  const a = slot(12);
+  const b = slot(13);
+  const c = slot(14);
+  const wc = WOW_COLUMN;
+  const src = SAGITTARIUS_POINTS.source;
+  return (
+    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
+      <Desk cx={1080} cy={1700} w={KIT06_W} h={KIT06_H * 1.15} />
+      <StencilTitle lines={["CASE 06 · THE WOW SIGNAL"]} x={60} y={70} size={110} />
+      <Typed text="EP06 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
+      {SCENES.map(([name, scene], i) => {
+        const { x, y } = cell(i);
+        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
+      })}
+      {/* anchor check 1: kit MarkerCircle and MarkerNote on the blank printout at WOW_COLUMN */}
+      <div style={{ position: "absolute", left: a.x, top: a.y, width: bw, height: bh, overflow: "hidden" }}>
+        <WowPrintout w={bw} h={bh} circle={0} note={0} />
+        <MarkerCircle x={wc.x * bw} y={wc.y * bh} rx={wc.rx * bw} ry={wc.ry * bh} rot={-3} />
+        <MarkerNote text="Wow!" x={wc.note.x * bw} y={wc.note.y * bh - 70} size={70} rot={-9} />
+      </div>
+      {/* anchor check 2: red pin at the signal's direction */}
+      <div style={{ position: "absolute", left: b.x, top: b.y, width: bw, height: bh, overflow: "hidden" }}>
+        <SagittariusChart w={bw} h={bh} />
+        <Pin x={src.x * bw} y={src.y * bh} />
+      </div>
+      {/* anchor check 3: typed tag on the empty field */}
+      <div style={{ position: "absolute", left: c.x, top: c.y, width: bw, height: bh, overflow: "hidden" }}>
+        <EmptyField w={bw} h={bh} />
+        <Typed text="DEMOLISHED 1998" x={EMPTY_FIELD_TAG.x * bw - 150} y={EMPTY_FIELD_TAG.y * bh - 20} size={34} caret={false} style={{ background: PHOTO, padding: "4px 10px" }} />
+      </div>
+      <LampAndVignette cx={1080} cy={1700} w={KIT06_W} h={KIT06_H * 1.15} />
+      <Grain seed={9} w={KIT06_W} h={KIT06_H} />
+    </AbsoluteFill>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/Root.tsx	2026-12-08 09:03:42
+++ src/Root.tsx	2026-12-08 09:09:42
@@ -7,6 +7,7 @@
 import { KitSheetEp03, KIT03_W, KIT03_H } from "./KitSheetEp03";
 import { KitSheetEp04, KIT04_W, KIT04_H } from "./KitSheetEp04";
 import { KitSheetEp05, KIT05_W, KIT05_H } from "./KitSheetEp05";
+import { KitSheetEp06, KIT06_W, KIT06_H } from "./KitSheetEp06";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 import { Ep02 } from "./episodes/ep02/Ep02";
@@ -27,6 +28,7 @@
     <Still id="KitSheetEp03" component={KitSheetEp03} width={KIT03_W} height={KIT03_H} />
     <Still id="KitSheetEp04" component={KitSheetEp04} width={KIT04_W} height={KIT04_H} />
     <Still id="KitSheetEp05" component={KitSheetEp05} width={KIT05_W} height={KIT05_H} />
+    <Still id="KitSheetEp06" component={KitSheetEp06} width={KIT06_W} height={KIT06_H} />
     <Composition
       id="Ep01"
       component={Ep01}
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base1/src/kit/scenes/index.ts src/kit/scenes/index.ts
--- docs/superpowers/sdd-ep06/snap/base1/src/kit/scenes/index.ts	2026-12-08 09:03:42
+++ src/kit/scenes/index.ts	2026-12-08 09:09:16
@@ -24,3 +24,7 @@
 export { JetNightStairs, TarmacFuelTruck, AirstairForest, AIRSTAIR_FIGURE } from "./cooper-air";
 export { TicketStub, BriefcaseSeat, MoneyParachutes, RiverbankBills, TICKET_FIELDS, RIVERBANK_BILLS } from "./cooper-objects";
 export { WashingtonSearchMap, WA_MAP_POINTS } from "./cooper-map";
+export { BigEar, StarField, RoundTree, TreeLine, DeskLamp, FanfoldEdge, markerLoopPath } from "./wow-shapes";
+export { BigEarNight, BigEarField, EmptyField, EMPTY_FIELD_TAG } from "./wow-site";
+export { PrintoutStack, WowPrintout, WOW_COLUMN } from "./wow-printout";
+export { SkySweep, SagittariusChart, SKY_SWEEP, SAGITTARIUS_POINTS, skySweepSource } from "./wow-sky";
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base1/src/kit/scenes/wow-printout.tsx src/kit/scenes/wow-printout.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/kit/scenes/wow-printout.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/wow-printout.tsx	2026-12-08 09:08:14
@@ -0,0 +1,229 @@
+import React from "react";
+import { RED, rng } from "../inks";
+import { MARKER, TYPE } from "../fonts";
+import { clamp01 } from "../anim";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { DeskLamp, FanfoldEdge, markerLoopPath } from "./wow-shapes";
+
+/**
+ * Beat 3: a stack of fanfold computer printout on a desk under a lamp, the continuous sheet still
+ * running up out of frame. No people. drift 0..1 moves the lamp glow a touch.
+ */
+export const PrintoutStack: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("wowstack");
+  // top face corners: back-left, back-right, front-right, front-left
+  const bl: [number, number] = [300, 300];
+  const br: [number, number] = [640, 276];
+  const fr: [number, number] = [720, 356];
+  const fl: [number, number] = [380, 384];
+  const th = 110; // stack height
+  const rows = Array.from({ length: 11 }).map((_, i) => i / 11);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("lamp")} cx={0.58 + drift * 0.02} cy="0.6" r="0.6">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D0} />
+        </radialGradient>
+        <linearGradient id={id("top")} x1="0" y1="0" x2="1" y2="1">
+          <stop offset="0" stopColor={D5} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <Blur id={id("b")} sd={12} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("lamp")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.4} />
+      {/* desk edge */}
+      <rect x={0} y={560} width={800} height={60} fill={D0} />
+      {/* the continuous sheet rising from the back of the stack out of frame */}
+      <path d={`M${bl[0]},${bl[1]} L${br[0]},${br[1]} L${br[0] + 70},-20 L${bl[0] + 40},-20 Z`} fill={D4} />
+      <g stroke={D2} strokeWidth={1.6} opacity={0.7}>
+        <line x1={bl[0] + 20} y1={160} x2={br[0] + 34} y2={150} />
+        <line x1={bl[0] + 30} y1={40} x2={br[0] + 58} y2={30} />
+      </g>
+      <g fill={D2}>
+        {Array.from({ length: 14 }).map((_, i) => (
+          <circle key={i} cx={bl[0] + 12 + i * 2.8} cy={290 - i * 22} r={3} />
+        ))}
+      </g>
+      {/* shadow */}
+      <path d={`M${fl[0] - 40},${fl[1] + th + 10} L${fr[0] + 40},${fr[1] + th + 6} L${fr[0] + 60},${fr[1] + th + 40} L${fl[0] - 20},${fl[1] + th + 48} Z`} fill={D0} opacity={0.6} filter={`url(#${id("b")})`} />
+      {/* left and front faces: folded layers */}
+      <path d={`M${bl[0]},${bl[1]} L${fl[0]},${fl[1]} L${fl[0]},${fl[1] + th} L${bl[0]},${bl[1] + th} Z`} fill={D3} />
+      <FanfoldEdge x={bl[0] + 4} y0={bl[1] + 4} y1={bl[1] + th - 4} d={8} pitch={7} stroke={D1} />
+      <FanfoldEdge x={fl[0] - 12} y0={fl[1] + 4} y1={fl[1] + th - 4} d={8} pitch={7} stroke={D1} />
+      <path d={`M${fl[0]},${fl[1]} L${fr[0]},${fr[1]} L${fr[0]},${fr[1] + th} L${fl[0]},${fl[1] + th} Z`} fill={D4} />
+      <g stroke={D2} strokeWidth={1.4} opacity={0.8}>
+        {Array.from({ length: 15 }).map((_, i) => {
+          const y = 6 + i * 7;
+          return <line key={i} x1={fl[0]} y1={fl[1] + y} x2={fr[0]} y2={fr[1] + y} />;
+        })}
+      </g>
+      {/* top sheet with greenbar bands, printed rows and tractor holes */}
+      <path d={`M${bl[0]},${bl[1]} L${br[0]},${br[1]} L${fr[0]},${fr[1]} L${fl[0]},${fl[1]} Z`} fill={`url(#${id("top")})`} />
+      <g>
+        {rows.map((t, i) => {
+          const a: [number, number] = [bl[0] + (fl[0] - bl[0]) * t, bl[1] + (fl[1] - bl[1]) * t];
+          const b: [number, number] = [br[0] + (fr[0] - br[0]) * t, br[1] + (fr[1] - br[1]) * t];
+          const k = 1 / 11;
+          return (
+            <g key={i}>
+              {i % 2 === 0 ? (
+                <path
+                  d={`M${a[0]},${a[1]} L${b[0]},${b[1]} L${b[0] + (fr[0] - br[0]) * k},${b[1] + (fr[1] - br[1]) * k} L${a[0] + (fl[0] - bl[0]) * k},${a[1] + (fl[1] - bl[1]) * k} Z`}
+                  fill={D4}
+                  opacity={0.45}
+                />
+              ) : null}
+              <line x1={a[0] + 30} y1={a[1] + 4} x2={a[0] + 30 + (b[0] - a[0]) * (0.5 + ((i * 37) % 40) / 100)} y2={a[1] + 4 + (b[1] - a[1]) * (0.5 + ((i * 37) % 40) / 100)} stroke={D2} strokeWidth={2} strokeDasharray="5 4" />
+            </g>
+          );
+        })}
+      </g>
+      <g fill={D2}>
+        {Array.from({ length: 9 }).map((_, i) => {
+          const t = (i + 0.5) / 9;
+          return (
+            <g key={i}>
+              <circle cx={bl[0] + 12 + (fl[0] - bl[0]) * t} cy={bl[1] + 2 + (fl[1] - bl[1]) * t} r={3} />
+              <circle cx={br[0] - 12 + (fr[0] - br[0]) * t} cy={br[1] + 2 + (fr[1] - br[1]) * t} r={3} />
+            </g>
+          );
+        })}
+      </g>
+      {/* pencil on the stack */}
+      <g transform="translate(520,350) rotate(-28)">
+        <rect x={-90} y={-5} width={170} height={10} fill={D0} />
+        <path d="M80,-5 L100,0 L80,5 Z" fill={D1} />
+      </g>
+      {/* the lamp, shining down onto the stack */}
+      <g transform="translate(120,560)">
+        <DeskLamp fill={D0} bulb={D6} />
+      </g>
+    </svg>
+  );
+};
+
+// Printout grid: 12 columns x 10 rows, char size 40, in the 800 x 620 box.
+const COL0 = 110;
+const COL_PITCH = 52;
+const ROW0 = 72;
+const ROW_PITCH = 56;
+const WOW_COL = 7;
+const WOW_ROW0 = 2;
+const WOW_CHARS = "6EQUJ5";
+const CHAR = 40;
+const colX = (c: number) => COL0 + c * COL_PITCH;
+const rowY = (r: number) => ROW0 + r * ROW_PITCH;
+const WOW_CX = colX(WOW_COL);
+const WOW_CY = (rowY(WOW_ROW0) + rowY(WOW_ROW0 + WOW_CHARS.length - 1)) / 2 - CHAR * 0.36;
+const WOW_RX = 46;
+const WOW_RY = ((WOW_CHARS.length - 1) * ROW_PITCH) / 2 + 52;
+const NOTE = { x: 158, y: 344 };
+
+/**
+ * Anchors in WowPrintout, fractions of the 800 x 620 box. column = the "6EQUJ5" column (centre and the
+ * radii of the red loop drawn round it); note = the left baseline of the "Wow!" written beside it.
+ */
+export const WOW_COLUMN = {
+  x: WOW_CX / 800,
+  y: WOW_CY / 620,
+  rx: WOW_RX / 800,
+  ry: WOW_RY / 620,
+  note: { x: NOTE.x / 800, y: NOTE.y / 620 },
+};
+
+const fillerGrid = () => {
+  const r = rng(621);
+  const grid: string[][] = [];
+  for (let row = 0; row < 10; row++) {
+    const line: string[] = [];
+    for (let c = 0; c < 12; c++) {
+      const v = r();
+      line.push(v < 0.42 ? " " : v < 0.86 ? "1" : v < 0.96 ? "2" : "3");
+    }
+    grid.push(line);
+  }
+  // the famous column
+  for (let i = 0; i < WOW_CHARS.length; i++) grid[WOW_ROW0 + i][WOW_COL] = WOW_CHARS[i];
+  // keep the margin under the handwritten note clear, as on the original
+  for (let row = 3; row <= 6; row++) for (let c = 1; c <= 5; c++) grid[row][c] = " ";
+  return grid;
+};
+
+/**
+ * Beat 4, the signature visual: a close-up of the fanfold printout, columns of typed characters with
+ * "6EQUJ5" running down one column. Our own recreation: only "6EQUJ5" is the real sequence.
+ * circle 0..1 draws the red marker loop round the column; note 0..1 writes "Wow!" beside it in red.
+ */
+export const WowPrintout: React.FC<SceneProps & { circle?: number; note?: number }> = ({ w, h, circle = 1, note = 1 }) => {
+  const id = useIds("wowprint");
+  const grid = fillerGrid();
+  const c = clamp01(circle);
+  const n = clamp01(note);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("paper")} x1="0" y1="0" x2="1" y2="1">
+          <stop offset="0" stopColor={D6} />
+          <stop offset="1" stopColor={D5} />
+        </linearGradient>
+        <clipPath id={id("note")}>
+          <rect x={NOTE.x - 30} y={NOTE.y - 140} width={(260 + 30) * n} height={220} />
+        </clipPath>
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("paper")})`} />
+      {/* greenbar bands, two rows each */}
+      <g fill={D4} opacity={0.32}>
+        {Array.from({ length: 6 }).map((_, i) => (
+          <rect key={i} x={60} y={rowY(i * 2) - CHAR * 0.95} width={680} height={ROW_PITCH} />
+        ))}
+      </g>
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={5} maxR={1.6} minR={0.3} color={D3} opacity={0.25} dir="up" />
+      {/* tractor-feed strips with perforation */}
+      {[30, 770].map((x) => (
+        <g key={x}>
+          <g fill={D2}>
+            {Array.from({ length: 13 }).map((_, i) => (
+              <circle key={i} cx={x} cy={22 + i * 48} r={9} />
+            ))}
+          </g>
+          <line x1={x < 400 ? 60 : 740} y1={0} x2={x < 400 ? 60 : 740} y2={620} stroke={D3} strokeWidth={2} strokeDasharray="4 6" />
+        </g>
+      ))}
+      {/* the typed columns */}
+      <g fontFamily={TYPE} fontSize={CHAR} textAnchor="middle">
+        {grid.map((line, row) =>
+          line.map((ch, col) =>
+            ch === " " ? null : (
+              <text key={`${row}-${col}`} x={colX(col)} y={rowY(row)} fill={col === WOW_COL && row >= WOW_ROW0 && row < WOW_ROW0 + WOW_CHARS.length ? D0 : D1} opacity={col === WOW_COL && row >= WOW_ROW0 && row < WOW_ROW0 + WOW_CHARS.length ? 1 : 0.78}>
+                {ch}
+              </text>
+            ),
+          ),
+        )}
+      </g>
+      {/* red pen: the loop, then the word */}
+      {c > 0 ? (
+        <path
+          d={markerLoopPath(WOW_CX, WOW_CY, WOW_RX, WOW_RY, 2)}
+          pathLength={1}
+          fill="none"
+          stroke={RED}
+          strokeWidth={7}
+          strokeLinecap="round"
+          strokeDasharray={`${c} 2`}
+          opacity={0.92}
+          transform={`rotate(-3 ${WOW_CX} ${WOW_CY})`}
+        />
+      ) : null}
+      {n > 0 ? (
+        <g clipPath={`url(#${id("note")})`}>
+          <text x={NOTE.x} y={NOTE.y} fontFamily={MARKER} fontSize={92} fill={RED} opacity={0.92} transform={`rotate(-9 ${NOTE.x} ${NOTE.y})`}>
+            Wow!
+          </text>
+        </g>
+      ) : null}
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base1/src/kit/scenes/wow-shapes.tsx src/kit/scenes/wow-shapes.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/kit/scenes/wow-shapes.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/wow-shapes.tsx	2026-12-08 09:10:55
@@ -0,0 +1,216 @@
+import React from "react";
+import { rng } from "../inks";
+import { D0, D2, D4, D5, D6 } from "./tones";
+
+type Pt = [number, number];
+
+/** Smooth path through points (Catmull-Rom -> cubic Bezier). Used for the hand-drawn marker loop. */
+export const smoothPath = (p: Pt[]) => {
+  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
+  for (let i = 0; i < p.length - 1; i++) {
+    const p0 = p[Math.max(0, i - 1)];
+    const p1 = p[i];
+    const p2 = p[i + 1];
+    const p3 = p[Math.min(p.length - 1, i + 2)];
+    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
+    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
+    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
+  }
+  return d;
+};
+
+/** Hand-drawn loop (overshooting its start) around (cx, cy) with radii rx/ry, as a path d. */
+export const markerLoopPath = (cx: number, cy: number, rx: number, ry: number, seed = 1) => {
+  const pts: Pt[] = [];
+  const n = 44;
+  const a0 = -Math.PI * 0.62;
+  for (let i = 0; i <= n; i++) {
+    const t = i / n;
+    const a = a0 + t * Math.PI * 2.18;
+    const k = 1 + 0.045 * Math.sin(3 * a + seed) - 0.06 * t;
+    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k * (1 + 0.03 * t)]);
+  }
+  return smoothPath(pts);
+};
+
+/** Scattered stars above y=yMax: small dots, a few brighter with a soft cross. twinkle 0..1 shifts brightness. */
+export const StarField: React.FC<{ seed: number; n?: number; yMax?: number; twinkle?: number; color?: string }> = ({
+  seed,
+  n = 140,
+  yMax = 620,
+  twinkle = 0,
+  color = D6,
+}) => {
+  const r = rng(seed);
+  const stars = Array.from({ length: n }).map(() => ({ x: r() * 800, y: r() * yMax, s: Math.pow(r(), 3), p: r() }));
+  return (
+    <g fill={color}>
+      {stars.map((s, i) => {
+        const o = 0.35 + 0.6 * s.s * (0.75 + 0.25 * Math.sin((twinkle + s.p) * Math.PI * 2));
+        const rad = 0.9 + s.s * 2.6;
+        return (
+          <g key={i} opacity={o}>
+            <circle cx={s.x} cy={s.y} r={rad} />
+            {s.s > 0.55 ? <path d={`M${s.x - rad * 3},${s.y} L${s.x + rad * 3},${s.y} M${s.x},${s.y - rad * 3} L${s.x},${s.y + rad * 3}`} stroke={color} strokeWidth={0.9} /> : null}
+          </g>
+        );
+      })}
+    </g>
+  );
+};
+
+/** Lattice lines across a quad a-b (bottom) / d-c (top): `cols` struts between, `rows` rails. */
+const Lattice: React.FC<{ a: Pt; b: Pt; c: Pt; d: Pt; cols: number; rows: number; stroke: string; width: number }> = ({ a, b, c, d, cols, rows, stroke, width }) => {
+  const mix = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
+  const lines: [Pt, Pt][] = [];
+  for (let i = 1; i < cols; i++) lines.push([mix(a, b, i / cols), mix(d, c, i / cols)]);
+  for (let j = 1; j < rows; j++) lines.push([mix(a, d, j / rows), mix(b, c, j / rows)]);
+  return (
+    <g stroke={stroke} strokeWidth={width}>
+      {lines.map(([p, q], i) => (
+        <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />
+      ))}
+    </g>
+  );
+};
+
+/**
+ * Big Ear in a 3/4 view, drawn straight into the 800 x 620 box (wrap in a transform to move it).
+ * Left: the tall flat reflector, leaning back on its trusses. Middle: the long pale ground plane.
+ * Right: the lower curved paraboloid wall. `plane` is the ground plane's tone (moonlit or overcast).
+ */
+export const BigEar: React.FC<{ fill?: string; edge?: string; plane?: string }> = ({ fill = D0, edge = D2, plane = D4 }) => {
+  // flat reflector: base A (front) - B (back), top A2 - B2 leaning back to the left
+  const A: Pt = [120, 498];
+  const B: Pt = [300, 440];
+  const A2: Pt = [70, 300];
+  const B2: Pt = [268, 296];
+  // paraboloid at the far right end of the ground plane
+  const C: Pt = [724, 466];
+  const D: Pt = [566, 520];
+  const C2: Pt = [748, 372];
+  const D2p: Pt = [592, 412];
+  const mixP = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
+  // the paraboloid's face bows toward the field: bottom and top edges are curves bulging left
+  const bow = (p: Pt, q: Pt, k: number) => `Q${(p[0] + q[0]) / 2 - k},${(p[1] + q[1]) / 2 + k * 0.15} ${q[0]},${q[1]}`;
+  return (
+    <g>
+      {/* ground plane: long aluminium sheet between the two walls */}
+      <path d={`M${A[0]},${A[1]} L${B[0]},${B[1]} L${C[0]},${C[1]} L${D[0]},${D[1]} Z`} fill={plane} />
+      <g stroke={edge} strokeWidth={1.4} opacity={0.55}>
+        {Array.from({ length: 9 }).map((_, i) => {
+          const t = (i + 1) / 10;
+          return <line key={i} x1={A[0] + (B[0] - A[0]) * t} y1={A[1] + (B[1] - A[1]) * t} x2={D[0] + (C[0] - D[0]) * t} y2={D[1] + (C[1] - D[1]) * t} />;
+        })}
+      </g>
+      {/* trusses behind the flat reflector */}
+      <g stroke={fill} strokeWidth={6} fill="none" strokeLinecap="round">
+        {[0, 0.33, 0.66, 1].map((t) => {
+          const top: Pt = [A2[0] + (B2[0] - A2[0]) * t, A2[1] + (B2[1] - A2[1]) * t];
+          const foot: Pt = [A[0] - 92 + (B[0] - A[0]) * t * 0.92, A[1] + 2 + (B[1] - A[1]) * t];
+          return <path key={t} d={`M${top[0]},${top[1]} L${foot[0]},${foot[1]} M${top[0] + (foot[0] - top[0]) * 0.5},${top[1] + (foot[1] - top[1]) * 0.5} L${A[0] + (B[0] - A[0]) * t},${A[1] + (B[1] - A[1]) * t}`} />;
+        })}
+      </g>
+      {/* flat reflector face */}
+      <path d={`M${A[0]},${A[1]} L${B[0]},${B[1]} L${B2[0]},${B2[1]} L${A2[0]},${A2[1]} Z`} fill={fill} />
+      <Lattice a={A} b={B} c={B2} d={A2} cols={9} rows={6} stroke={edge} width={2} />
+      <path d={`M${A[0]},${A[1]} L${B[0]},${B[1]} L${B2[0]},${B2[1]} L${A2[0]},${A2[1]} Z`} fill="none" stroke={fill} strokeWidth={5} />
+      {/* feed-horn house on its rails near the flat reflector */}
+      <g fill={fill}>
+        <rect x={318} y={452} width={34} height={24} />
+        <path d="M314,452 L335,440 L356,452 Z" />
+      </g>
+      {/* paraboloid supports behind, then the curved wall, concave face toward the field */}
+      <g stroke={fill} strokeWidth={5}>
+        {[0, 0.5, 1].map((t) => {
+          const top = mixP(D2p, C2, t);
+          const foot = mixP(D, C, t);
+          return <line key={t} x1={top[0]} y1={top[1]} x2={foot[0] + 46} y2={foot[1] + 2} />;
+        })}
+      </g>
+      <path d={`M${D[0]},${D[1]} ${bow(D, C, 18)} L${C2[0]},${C2[1]} ${bow(C2, D2p, 36)} Z`} fill={fill} />
+      <g stroke={edge} strokeWidth={2} fill="none">
+        {[0.33, 0.66].map((t) => {
+          const p = mixP(D, D2p, t);
+          const q = mixP(C, C2, t);
+          return <path key={t} d={`M${p[0]},${p[1]} ${bow(p, q, 18 + 18 * t)}`} />;
+        })}
+        {[0.2, 0.4, 0.6, 0.8].map((t) => {
+          const p = mixP(D, C, t);
+          const q = mixP(D2p, C2, t);
+          return <line key={t} x1={p[0] - 12} y1={p[1]} x2={q[0] - 18} y2={q[1]} />;
+        })}
+      </g>
+    </g>
+  );
+};
+
+/** A rounded deciduous tree on y=0, trunk at x=0, height h. bare = winter branches only. */
+export const RoundTree: React.FC<{ h: number; fill?: string; seed?: number; bare?: boolean }> = ({ h, fill = D0, seed = 1, bare = false }) => {
+  const r = rng(seed);
+  if (bare) {
+    const branch = (x: number, y: number, a: number, len: number, depth: number): React.ReactNode[] => {
+      if (depth === 0) return [];
+      const x2 = x + Math.cos(a) * len;
+      const y2 = y + Math.sin(a) * len;
+      return [
+        <line key={`${x}-${y}-${depth}-${a}`} x1={x} y1={y} x2={x2} y2={y2} strokeWidth={depth * 1.8} />,
+        ...branch(x2, y2, a - 0.42 - r() * 0.2, len * 0.72, depth - 1),
+        ...branch(x2, y2, a + 0.38 + r() * 0.2, len * 0.7, depth - 1),
+      ];
+    };
+    return (
+      <g stroke={fill} strokeLinecap="round">
+        <line x1={0} y1={0} x2={0} y2={-h * 0.38} strokeWidth={h * 0.06} />
+        {branch(0, -h * 0.36, -Math.PI / 2, h * 0.24, 5)}
+      </g>
+    );
+  }
+  const blobs = Array.from({ length: 7 }).map(() => ({ x: (r() - 0.5) * h * 0.6, y: -h * 0.55 - r() * h * 0.3, r: h * (0.18 + r() * 0.12) }));
+  return (
+    <g fill={fill}>
+      <rect x={-h * 0.03} y={-h * 0.45} width={h * 0.06} height={h * 0.45} />
+      {blobs.map((b, i) => (
+        <circle key={i} cx={b.x} cy={b.y} r={b.r} />
+      ))}
+    </g>
+  );
+};
+
+/** A ragged band of rounded tree tops on y from x0..x1. */
+export const TreeLine: React.FC<{ seed: number; x0: number; x1: number; y: number; hMin: number; hMax: number; fill?: string }> = ({ seed, x0, x1, y, hMin, hMax, fill = D0 }) => {
+  const r = rng(seed);
+  const trees: { x: number; h: number }[] = [];
+  for (let x = x0; x < x1; x += 14 + r() * 18) trees.push({ x, h: hMin + r() * (hMax - hMin) });
+  return (
+    <g fill={fill}>
+      {trees.map((t, i) => (
+        <ellipse key={i} cx={t.x} cy={y - t.h * 0.5} rx={t.h * 0.42} ry={t.h * 0.55} />
+      ))}
+      <rect x={x0 - 20} y={y - 4} width={x1 - x0 + 40} height={12} />
+    </g>
+  );
+};
+
+/** Desk lamp silhouette: weighted base at (0,0), two-part arm, cone shade pointing down-right to about (150,-210). */
+export const DeskLamp: React.FC<{ fill?: string; bulb?: string }> = ({ fill = D0, bulb = D5 }) => (
+  <g>
+    <ellipse cx={0} cy={0} rx={70} ry={16} fill={fill} />
+    <g stroke={fill} strokeWidth={10} strokeLinecap="round" fill="none">
+      <path d="M0,-6 L-36,-190 L120,-290" />
+    </g>
+    <circle cx={-36} cy={-190} r={11} fill={fill} />
+    <g transform="translate(120,-290) rotate(38)">
+      <path d="M-30,-14 L30,-14 L70,70 L-70,70 Z" fill={fill} />
+      <ellipse cx={0} cy={70} rx={70} ry={12} fill={bulb} />
+    </g>
+  </g>
+);
+
+/** Fanfold printout side edge: zig-zag folded layers from y0 to y1 at x, depth d. */
+export const FanfoldEdge: React.FC<{ x: number; y0: number; y1: number; d: number; pitch?: number; stroke?: string }> = ({ x, y0, y1, d, pitch = 9, stroke = D2 }) => {
+  let p = `M${x},${y0}`;
+  let k = 0;
+  for (let y = y0 + pitch; y <= y1; y += pitch, k++) p += ` L${x + (k % 2 ? 0 : d)},${y}`;
+  return <path d={p} fill="none" stroke={stroke} strokeWidth={1.6} />;
+};
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base1/src/kit/scenes/wow-site.tsx src/kit/scenes/wow-site.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/kit/scenes/wow-site.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/wow-site.tsx	2026-12-08 09:11:27
@@ -0,0 +1,179 @@
+import React from "react";
+import { rng } from "../inks";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { BigEar, RoundTree, StarField, TreeLine } from "./wow-shapes";
+
+/**
+ * Beat 1 hook: Big Ear at night in a 3/4 view, the flat reflector and paraboloid dark against a starry
+ * sky, the moonlit ground plane between them. drift 0..1 twinkles the stars and slides the haze.
+ */
+export const BigEarNight: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("wownight");
+  const hz = 470;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="0.7" stopColor={D1} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+        <Blur id={id("b")} sd={18} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      {/* faint band of the Milky Way, diagonal */}
+      <path d="M-40,40 Q300,200 840,240 L840,330 Q300,300 -40,140 Z" fill={D3} opacity={0.35} filter={`url(#${id("b")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={7} maxR={2.6} minR={0.5} color={D0} opacity={0.35} />
+      <StarField seed={601} n={170} yMax={hz - 20} twinkle={drift} />
+      {/* low horizon glow so the structures read as silhouettes */}
+      <ellipse cx={420 + drift * 30} cy={hz - 10} rx={520} ry={70} fill={D4} opacity={0.45} filter={`url(#${id("b")})`} />
+      {/* distant tree line */}
+      <TreeLine seed={602} x0={-20} x1={820} y={hz} hMin={14} hMax={30} fill={D1} />
+      {/* field */}
+      <rect y={hz} width={800} height={620 - hz} fill={D1} />
+      <HalftoneBands id={id("fht")} x={0} y={hz} w={800} h={620 - hz} bands={4} maxR={2.6} minR={1} color={D0} opacity={0.5} dir="up" />
+      <g transform="translate(-34,-40) scale(1.1)">
+        <BigEar fill={D0} edge={D2} plane={D4} />
+      </g>
+      <rect y={560} width={800} height={60} fill={D0} opacity={0.6} />
+    </svg>
+  );
+};
+
+/**
+ * Beat 2: standing on Big Ear's ground plane, the aluminium sheet running away in perspective to the
+ * huge tilted flat reflector wall, lattice and trusses dark against an overcast sky.
+ */
+export const BigEarField: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("wowfield");
+  const hz = 392;
+  const vx = 400;
+  // the flat reflector wall: base y=hz from 60..740, leaning back (top narrower)
+  const top = 150;
+  const xl = 60;
+  const xr = 740;
+  const tl = 96;
+  const tr = 704;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("plane")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D5} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+        <Blur id={id("b")} sd={14} />
+      </defs>
+      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={6} maxR={2.4} minR={0.4} color={D0} opacity={0.3} />
+      <ellipse cx={300 + drift * 60} cy={90} rx={300} ry={40} fill={D6} opacity={0.4} filter={`url(#${id("b")})`} />
+      {/* trusses behind the wall, seen past its ends and through its top */}
+      <g stroke={D0} strokeWidth={7} strokeLinecap="round">
+        <line x1={tl} y1={top} x2={xl - 50} y2={hz} />
+        <line x1={tr} y1={top} x2={xr + 50} y2={hz} />
+        <line x1={tl + 4} y1={top + 4} x2={xl - 70} y2={top + 110} />
+        <line x1={tr - 4} y1={top + 4} x2={xr + 70} y2={top + 110} />
+      </g>
+      {/* the wall */}
+      <path d={`M${xl},${hz} L${xr},${hz} L${tr},${top} L${tl},${top} Z`} fill={D0} />
+      <g stroke={D2} strokeWidth={2.4}>
+        {Array.from({ length: 15 }).map((_, i) => {
+          const t = (i + 1) / 16;
+          return <line key={`v${i}`} x1={xl + (xr - xl) * t} y1={hz} x2={tl + (tr - tl) * t} y2={top} />;
+        })}
+        {Array.from({ length: 7 }).map((_, j) => {
+          const t = (j + 1) / 8;
+          return <line key={`h${j}`} x1={xl + (tl - xl) * t} y1={hz + (top - hz) * t} x2={xr + (tr - xr) * t} y2={hz + (top - hz) * t} />;
+        })}
+      </g>
+      <path d={`M${xl},${hz} L${xr},${hz} L${tr},${top} L${tl},${top} Z`} fill="none" stroke={D0} strokeWidth={6} />
+      {/* ground plane in perspective */}
+      <path d={`M${xl},${hz} L${xr},${hz} L1000,620 L-200,620 Z`} fill={`url(#${id("plane")})`} />
+      <g stroke={D2} strokeWidth={1.8} opacity={0.75}>
+        {Array.from({ length: 13 }).map((_, i) => {
+          const x = xl + ((xr - xl) * i) / 12;
+          return <line key={i} x1={x} y1={hz} x2={vx + (x - vx) * 2.6} y2={620} />;
+        })}
+        {[0.04, 0.1, 0.19, 0.31, 0.47, 0.68, 0.94].map((t) => (
+          <line key={t} x1={-200} y1={hz + (620 - hz) * t} x2={1000} y2={hz + (620 - hz) * t} />
+        ))}
+      </g>
+      <HalftoneBands id={id("pht")} x={0} y={hz} w={800} h={620 - hz} bands={4} maxR={2.2} minR={0.5} color={D0} opacity={0.35} dir="up" />
+      {/* feed-horn house on rails at the foot of the wall (mid tone so it reads against the wall) */}
+      <g fill={D2} stroke={D0} strokeWidth={3}>
+        <rect x={360} y={hz - 34} width={80} height={36} />
+        <path d={`M352,${hz - 34} L400,${hz - 58} L448,${hz - 34} Z`} />
+        <rect x={300} y={hz} width={200} height={5} />
+      </g>
+    </svg>
+  );
+};
+
+/** Where to hang the "DEMOLISHED 1998" tag on EmptyField: the bare ground (fractions of 800 x 620). */
+export const EMPTY_FIELD_TAG = { x: 300 / 800, y: 470 / 620 };
+
+/**
+ * Beat 11: where Big Ear stood, today. A flat empty field under a pale overcast sky, a few broken
+ * concrete footings in a line, a tree line far off and one bare tree. drift 0..1 slides the clouds.
+ */
+export const EmptyField: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("wowempty");
+  const hz = 360;
+  const r = rng(611);
+  const grass = Array.from({ length: 160 }).map(() => {
+    const y = hz + 8 + Math.pow(r(), 1.6) * (620 - hz);
+    return { x: r() * 800, y, l: 3 + ((y - hz) / (620 - hz)) * 14 };
+  });
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("field")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D2} />
+        </linearGradient>
+        <Blur id={id("b")} sd={16} />
+      </defs>
+      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={6} maxR={2.2} minR={0.4} color={D2} opacity={0.3} />
+      <g fill={D5} opacity={0.7} filter={`url(#${id("b")})`}>
+        <ellipse cx={180 + drift * 60} cy={110} rx={200} ry={30} />
+        <ellipse cx={590 + drift * 40} cy={190} rx={240} ry={26} />
+      </g>
+      <TreeLine seed={612} x0={-20} x1={820} y={hz} hMin={20} hMax={44} fill={D2} />
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("field")})`} />
+      <HalftoneBands id={id("fht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.4} dir="up" />
+      <g stroke={D1} strokeWidth={1.6} opacity={0.6}>
+        {grass.map((g, i) => (
+          <line key={i} x1={g.x} y1={g.y} x2={g.x + g.l * 0.2} y2={g.y - g.l} />
+        ))}
+      </g>
+      {/* broken footings where the walls stood, receding toward the trees */}
+      <g fill={D1}>
+        {[0, 1, 2, 3, 4, 5].map((i) => {
+          const t = i / 5;
+          const x = 120 + t * 330;
+          const y = 560 - t * 170;
+          const s = 1.6 - t * 1.2;
+          return (
+            <g key={i}>
+              <rect x={x - 26 * s} y={y - 18 * s} width={52 * s} height={18 * s} />
+              <rect x={x - 26 * s} y={y - 18 * s} width={52 * s} height={4 * s} fill={D4} />
+            </g>
+          );
+        })}
+      </g>
+      {/* the one bare tree */}
+      <g transform="translate(640,500)">
+        <ellipse cx={0} cy={4} rx={70} ry={8} fill={D1} opacity={0.6} />
+        <RoundTree h={260} fill={D0} seed={613} bare />
+      </g>
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base1/src/kit/scenes/wow-sky.tsx src/kit/scenes/wow-sky.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/kit/scenes/wow-sky.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/wow-sky.tsx	2026-12-08 09:11:27
@@ -0,0 +1,213 @@
+import React from "react";
+import { rng } from "../inks";
+import { clamp01 } from "../anim";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+// SkySweep geometry in the 800 x 620 box.
+const GROUND = 540;
+const CX = 400;
+const DOME = 410;
+const PATH_R = 350;
+const A0 = 160; // source path start angle (deg, from +x, counter-clockwise)
+const A1 = 20;
+const deg = (a: number) => (a * Math.PI) / 180;
+const onArc = (r: number, a: number): [number, number] => [CX + r * Math.cos(deg(a)), GROUND - r * Math.sin(deg(a))];
+const BEAM_HALF = 6; // half-width of the fixed beam, degrees
+// intensity inset (top-left)
+const INSET = { x: 44, y: 40, w: 250, h: 130 };
+
+/** The source point in SkySweep for a given sweep 0..1 (fractions of the 800 x 620 box). 0.5 is mid-beam. */
+export const skySweepSource = (sweep: number) => {
+  const [x, y] = onArc(PATH_R, A0 + (A1 - A0) * clamp01(sweep));
+  return { x: x / 800, y: y / 620 };
+};
+
+/** SkySweep anchors: beamTop = where the fixed beam meets the sky dome; inset = the intensity graph box. */
+export const SKY_SWEEP = {
+  beamTop: { x: CX / 800, y: (GROUND - DOME) / 620 },
+  inset: { x: INSET.x / 800, y: INSET.y / 620, w: INSET.w / 800, h: INSET.h / 620 },
+};
+
+/**
+ * Beat 5: a small diagram print. Big Ear's beam points fixed up at the sky while a fixed source drifts
+ * across with Earth's rotation; an inset trace rises and falls as the source crosses the beam (72 s).
+ * sweep 0..1 moves the source along its path (0.5 = centre of the beam) and draws the trace that far.
+ */
+export const SkySweep: React.FC<SceneProps & { sweep?: number }> = ({ w, h, sweep = 0.5 }) => {
+  const id = useIds("wowsweep");
+  const s = clamp01(sweep);
+  const [sx, sy] = onArc(PATH_R, A0 + (A1 - A0) * s);
+  const inBeam = Math.abs(A0 + (A1 - A0) * s - 90) < BEAM_HALF + 2;
+  const [l1x, l1y] = onArc(DOME, 90 + BEAM_HALF);
+  const [r1x, r1y] = onArc(DOME, 90 - BEAM_HALF);
+  const arcD = (r: number, a: number, b: number) => {
+    const [x0, y0] = onArc(r, a);
+    const [x1, y1] = onArc(r, b);
+    return `M${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1}`;
+  };
+  const [ex, ey] = onArc(PATH_R, A1);
+  const [px, py] = onArc(PATH_R, A1 + 6);
+  const head = Math.atan2(ey - py, ex - px);
+  const gauss = (t: number) => Math.exp(-Math.pow((t - 0.5) / 0.13, 2));
+  const trace = (upTo: number) => {
+    const n = 60;
+    let d = "";
+    for (let i = 0; i <= n * upTo; i++) {
+      const t = i / n;
+      const x = INSET.x + 16 + t * (INSET.w - 32);
+      const y = INSET.y + INSET.h - 18 - gauss(t) * (INSET.h - 36);
+      d += `${i === 0 ? "M" : " L"}${x.toFixed(1)},${y.toFixed(1)}`;
+    }
+    return d;
+  };
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("paper")} x1="0" y1="0" x2="1" y2="1">
+          <stop offset="0" stopColor={D6} />
+          <stop offset="1" stopColor={D4} />
+        </linearGradient>
+        <linearGradient id={id("beam")} x1="0" y1="1" x2="0" y2="0">
+          <stop offset="0" stopColor={D2} stopOpacity={0.9} />
+          <stop offset="1" stopColor={D3} stopOpacity={0.35} />
+        </linearGradient>
+        <Blur id={id("b")} sd={8} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("paper")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={5} maxR={1.8} minR={0.4} color={D3} opacity={0.3} dir="up" />
+      {/* sky dome and the source's path across it */}
+      <path d={arcD(DOME, 178, 2)} fill="none" stroke={D3} strokeWidth={2.5} strokeDasharray="10 8" />
+      <path d={arcD(PATH_R, A0, A1)} fill="none" stroke={D2} strokeWidth={3} strokeDasharray="3 9" strokeLinecap="round" />
+      <path d={`M${ex - 20 * Math.cos(head - 0.5)},${ey - 20 * Math.sin(head - 0.5)} L${ex},${ey} L${ex - 20 * Math.cos(head + 0.5)},${ey - 20 * Math.sin(head + 0.5)}`} stroke={D2} strokeWidth={3} fill="none" />
+      {/* the fixed beam */}
+      <path d={`M${CX - 8},${GROUND - 34} L${l1x},${l1y} L${r1x},${r1y} L${CX + 8},${GROUND - 34} Z`} fill={`url(#${id("beam")})`} />
+      <path d={`M${CX - 8},${GROUND - 34} L${l1x},${l1y} M${CX + 8},${GROUND - 34} L${r1x},${r1y}`} stroke={D1} strokeWidth={2.5} />
+      {/* the source: a fixed point in the sky, glowing when inside the beam */}
+      {inBeam ? <circle cx={sx} cy={sy} r={30} fill={D6} opacity={0.9} filter={`url(#${id("b")})`} /> : null}
+      <circle cx={sx} cy={sy} r={16} fill="none" stroke={D0} strokeWidth={3} />
+      <circle cx={sx} cy={sy} r={7} fill={D0} />
+      {/* ground and a tiny Big Ear */}
+      <rect x={0} y={GROUND} width={800} height={620 - GROUND} fill={D2} />
+      <HalftoneBands id={id("ght")} x={0} y={GROUND} w={800} h={620 - GROUND} bands={3} maxR={2.2} minR={1} color={D0} opacity={0.45} />
+      <g fill={D0}>
+        <path d={`M${CX - 90},${GROUND} L${CX - 60},${GROUND} L${CX - 78},${GROUND - 56} L${CX - 106},${GROUND - 52} Z`} />
+        <rect x={CX - 60} y={GROUND - 6} width={150} height={6} />
+        <path d={`M${CX + 90},${GROUND} Q${CX + 80},${GROUND - 20} ${CX + 92},${GROUND - 38} L${CX + 104},${GROUND - 36} Q${CX + 94},${GROUND - 18} ${CX + 104},${GROUND} Z`} />
+        <rect x={CX - 12} y={GROUND - 34} width={24} height={28} />
+      </g>
+      {/* intensity inset: faint full trace, solid up to now */}
+      <rect x={INSET.x} y={INSET.y} width={INSET.w} height={INSET.h} fill={D6} stroke={D2} strokeWidth={3} />
+      <line x1={INSET.x + 12} y1={INSET.y + INSET.h - 18} x2={INSET.x + INSET.w - 12} y2={INSET.y + INSET.h - 18} stroke={D2} strokeWidth={2} />
+      <g stroke={D2} strokeWidth={2}>
+        {[0, 1].map((k) => {
+          const x = INSET.x + 16 + (0.5 + (k ? 0.36 : -0.36)) * (INSET.w - 32);
+          return <line key={k} x1={x} y1={INSET.y + INSET.h - 26} x2={x} y2={INSET.y + INSET.h - 10} />;
+        })}
+      </g>
+      <path d={trace(1)} fill="none" stroke={D3} strokeWidth={2.5} strokeDasharray="5 5" />
+      {s > 0 ? <path d={trace(s)} fill="none" stroke={D0} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" /> : null}
+    </svg>
+  );
+};
+
+// SagittariusChart: RA (hours) / Dec (deg) onto the 800 x 620 box, east (higher RA) to the left.
+const RA0 = 18.8;
+const DEC0 = -29.6;
+const SC = 31;
+const cosD = Math.cos(deg(-29.6));
+const SX = (ra: number) => 400 - (ra - RA0) * 15 * cosD * SC;
+const SY = (dec: number) => 310 - (dec - DEC0) * SC;
+// The teapot asterism (approximate J2000 positions and magnitudes).
+const STARS: Record<string, [number, number, number]> = {
+  gam: [18.097, -30.42, 2.98],
+  del: [18.35, -29.83, 2.7],
+  eps: [18.403, -34.38, 1.85],
+  lam: [18.466, -25.42, 2.81],
+  phi: [18.761, -26.99, 3.17],
+  sig: [18.921, -26.3, 2.05],
+  tau: [19.116, -27.67, 3.32],
+  zet: [19.044, -29.88, 2.6],
+  eta: [18.294, -36.76, 3.11],
+  mu: [18.229, -21.06, 3.86],
+  xi: [18.962, -21.11, 3.51],
+  omi: [19.078, -21.74, 3.77],
+  pi: [19.163, -21.02, 2.89],
+};
+const LINES: [string, string][] = [
+  ["gam", "del"], ["gam", "eps"], ["del", "eps"], ["del", "lam"], ["lam", "phi"], ["del", "phi"],
+  ["phi", "sig"], ["sig", "tau"], ["tau", "zet"], ["zet", "phi"], ["zet", "eps"],
+];
+// Direction of the Wow! signal (one of the two candidate beams, about RA 19h25m, Dec -27.0).
+const SOURCE = { x: SX(19.425), y: SY(-26.95) };
+
+/** SagittariusChart anchors (fractions of the 800 x 620 box): source = the signal's direction (red pin). */
+export const SAGITTARIUS_POINTS = {
+  source: { x: SOURCE.x / 800, y: SOURCE.y / 620 },
+  teapot: { x: SX(18.6) / 800, y: SY(-29.5) / 620 },
+};
+
+/**
+ * Beat 7: a star-chart print of Sagittarius, the "teapot" joined by lines, the Milky Way behind it, and a
+ * dashed ring at the direction of the signal (a red Pin goes on top at SAGITTARIUS_POINTS.source).
+ * lines 0..1 draws the constellation lines; ring toggles the dashed ring. drift 0..1 twinkles faint stars.
+ */
+export const SagittariusChart: React.FC<SceneProps & { lines?: number; ring?: boolean }> = ({ w, h, drift = 0, lines = 1, ring = true }) => {
+  const id = useIds("wowsgr");
+  const r = rng(631);
+  const faint = Array.from({ length: 220 }).map(() => ({ x: r() * 800, y: r() * 620, s: Math.pow(r(), 4), p: r() }));
+  const L = clamp01(lines);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("sky")} cx="0.5" cy="0.5" r="0.75">
+          <stop offset="0" stopColor={D1} />
+          <stop offset="1" stopColor={D0} />
+        </radialGradient>
+        <Blur id={id("b")} sd={26} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      {/* Milky Way, thickest toward the spout */}
+      <path d="M840,520 Q620,420 520,300 Q420,170 240,-30 L520,-30 Q600,160 700,260 Q780,340 840,360 Z" fill={D3} opacity={0.45} filter={`url(#${id("b")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.4} />
+      {/* graticule: RA hours and 5-degree dec circles */}
+      <g stroke={D2} strokeWidth={1.3} opacity={0.8} fill="none">
+        {[18, 18.5, 19, 19.5].map((ra) => (
+          <line key={ra} x1={SX(ra)} y1={0} x2={SX(ra)} y2={620} />
+        ))}
+        {[-20, -25, -30, -35].map((dec) => (
+          <line key={dec} x1={0} y1={SY(dec)} x2={800} y2={SY(dec)} />
+        ))}
+      </g>
+      <g fill={D5}>
+        {faint.map((f, i) => (
+          <circle key={i} cx={f.x} cy={f.y} r={0.7 + f.s * 1.8} opacity={0.3 + 0.4 * f.s + 0.15 * Math.sin((drift + f.p) * Math.PI * 2)} />
+        ))}
+      </g>
+      {/* constellation lines */}
+      {L > 0 ? (
+        <g stroke={D4} strokeWidth={3} strokeLinecap="round" opacity={0.85}>
+          {LINES.map(([a, b]) => (
+            <line
+              key={a + b}
+              x1={SX(STARS[a][0])}
+              y1={SY(STARS[a][1])}
+              x2={SX(STARS[a][0]) + (SX(STARS[b][0]) - SX(STARS[a][0])) * L}
+              y2={SY(STARS[a][1]) + (SY(STARS[b][1]) - SY(STARS[a][1])) * L}
+            />
+          ))}
+        </g>
+      ) : null}
+      {/* named stars, size by magnitude */}
+      {Object.entries(STARS).map(([k, [ra, dec, mag]]) => {
+        const rad = 5 + (4 - mag) * 4;
+        return (
+          <g key={k}>
+            <circle cx={SX(ra)} cy={SY(dec)} r={rad + 5} fill={D1} />
+            <circle cx={SX(ra)} cy={SY(dec)} r={rad} fill={D6} />
+          </g>
+        );
+      })}
+      {ring ? <circle cx={SOURCE.x} cy={SOURCE.y} r={34} fill="none" stroke={D5} strokeWidth={3} strokeDasharray="8 7" /> : null}
+    </svg>
+  );
+};
--- docs/superpowers/sdd-ep06/snap/base1/package.json	2026-12-08 09:03:42
+++ package.json	2026-12-08 09:09:42
@@ -13,6 +13,7 @@
     "still:kit03": "remotion still src/index.ts KitSheetEp03 docs/screenshots/kit-sheet-ep03.png",
     "still:kit04": "remotion still src/index.ts KitSheetEp04 docs/screenshots/kit-sheet-ep04.png",
     "still:kit05": "remotion still src/index.ts KitSheetEp05 docs/screenshots/kit-sheet-ep05.png",
+    "still:kit06": "remotion still src/index.ts KitSheetEp06 docs/screenshots/kit-sheet-ep06.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
