# Task 1 review package (diff vs snap/base1)
```diff
diff --color -ruN docs/superpowers/sdd-ep04/snap/base1/src/CastSheetEp04.tsx src/CastSheetEp04.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/CastSheetEp04.tsx	1970-01-01 08:00:00
+++ src/CastSheetEp04.tsx	2026-12-07 14:48:42
@@ -0,0 +1,121 @@
+import React from "react";
+import { Paper } from "./kit/Paper";
+import { HalftoneDefs } from "./kit/Halftone";
+import { SafeAreaGuide } from "./kit/SafeAreaGuide";
+import { bodyFont, titleFont } from "./kit/fonts";
+import { ink } from "./kit/palette";
+import { MolassesTank } from "./kit/figures/MolassesTank";
+import { MolassesPool, MolassesWave } from "./kit/figures/MolassesWave";
+import { ElevatedRailway, Tenements, Wagon, WoodenBuilding } from "./kit/figures/Boston1919";
+import { Rescuer, RESCUER_KNEE_Y } from "./kit/figures/Rescuer";
+import { Bostonian } from "./kit/figures/Bostonian";
+import { BENCH_TOP, Blueprint, Judge, JudgeBench } from "./kit/figures/Courtroom";
+import { Gentleman } from "./kit/figures/Gentleman";
+
+const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number }> = ({ x, y, children, size = 20 }) => (
+  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={ink.outline}>
+    {children}
+  </text>
+);
+
+const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
+  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
+);
+
+const R1A = 430;
+const R1B = 700;
+const R2A = 975;
+const R2B = 1215;
+const R3 = 1505;
+const R4 = 1838;
+
+/** Ep 4 design-review sheet: Boston, January 1919. */
+export const CastSheetEp04: React.FC = () => {
+  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
+  const benchX = 180;
+  const benchS = 0.38;
+  const fS = 0.6;
+  return (
+    <Paper>
+      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
+        <HalftoneDefs />
+        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
+          CAST SHEET
+        </text>
+        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
+          WEIRD HISTORY · EP04
+        </text>
+
+        {/* Row 1a: the tank leaking, being painted, bursting */}
+        <Ground x0={50} x1={1030} y={R1A} />
+        <MolassesTank x={col(0, 3)} y={R1A} scale={0.5} leak={0.85} />
+        <Label x={col(0, 3)} y={R1A + 32}>TANK · LEAK 0.85</Label>
+        <MolassesTank x={col(1, 3)} y={R1A} scale={0.5} leak={0.85} paint={0.55} />
+        <Label x={col(1, 3)} y={R1A + 32}>TANK · PAINT 0.55</Label>
+        <MolassesTank x={col(2, 3)} y={R1A} scale={0.5} paint={1} burst={0.8} />
+        <Label x={col(2, 3)} y={R1A + 32}>TANK · BURST 0.8</Label>
+
+        {/* Row 1b: the wave rolling */}
+        <Ground x0={50} x1={1030} y={R1B} />
+        {[0, 0.5, 1].map((p, i) => (
+          <g key={p}>
+            <MolassesWave x={col(i, 3) - 10} y={R1B} scale={0.33} progress={p} />
+            <Label x={col(i, 3)} y={R1B + 32}>{`WAVE · PROGRESS ${p}`}</Label>
+          </g>
+        ))}
+
+        {/* Row 2a: tenements, elevated railway straight and bent */}
+        <Ground x0={50} x1={1030} y={R2A} />
+        <Tenements x={col(0, 3)} y={R2A} scale={0.34} variant={0} />
+        <Label x={col(0, 3)} y={R2A + 32}>TENEMENTS · V0</Label>
+        <ElevatedRailway x={col(1, 3)} y={R2A} scale={0.34} span={820} train />
+        <Label x={col(1, 3)} y={R2A + 32}>ELEVATED · TRAIN</Label>
+        <ElevatedRailway x={col(2, 3)} y={R2A} scale={0.34} span={820} bend={1} train />
+        <Label x={col(2, 3)} y={R2A + 32}>ELEVATED · BEND 1</Label>
+
+        {/* Row 2b: wooden building whole and flattened, wagon, flooded street */}
+        <Ground x0={50} x1={1030} y={R2B} />
+        <WoodenBuilding x={col(0, 4)} y={R2B} scale={0.4} />
+        <Label x={col(0, 4)} y={R2B + 32}>WOODEN · WHOLE</Label>
+        <WoodenBuilding x={col(1, 4)} y={R2B} scale={0.4} collapse={1} />
+        <WoodenBuilding x={col(1, 4) + 70} y={R2B - 118} scale={0.18} collapse={0.4} />
+        <Ground x0={col(1, 4) + 30} x1={col(1, 4) + 110} y={R2B - 118} />
+        <Label x={col(1, 4)} y={R2B + 32}>COLLAPSE 1 · (0.4)</Label>
+        <Wagon x={col(2, 4) - 20} y={R2B} scale={0.42} />
+        <Label x={col(2, 4)} y={R2B + 32}>WAGON</Label>
+        <Tenements x={col(3, 4)} y={R2B} scale={0.3} variant={1} />
+        <MolassesPool x={col(3, 4)} y={R2B + 4} width={230} level={34} />
+        <Label x={col(3, 4)} y={R2B + 32}>POOL · LEVEL 34</Label>
+
+        {/* Row 3: rescuers, runners at 25%, a stroller */}
+        <Ground x0={50} x1={1030} y={R3} />
+        <Rescuer x={140} y={R3} scale={fS} variant="firefighter" pose="wade" phase={0.25} />
+        <MolassesPool x={150} y={R3 + 4} width={200} level={-RESCUER_KNEE_Y * fS + 4} />
+        <Label x={140} y={R3 + 32}>FIREFIGHTER · WADE</Label>
+        <Rescuer x={340} y={R3} scale={fS} variant="sailor" pose="pullRope" phase={0.5} ropeLength={180} />
+        <Label x={360} y={R3 + 32}>SAILOR · PULLROPE</Label>
+        <Rescuer x={560} y={R3} scale={fS} variant="sailor" pose="stand" facing="left" />
+        <Label x={560} y={R3 + 32}>SAILOR · STAND</Label>
+        {[0, 0.33, 0.66].map((ph, i) => (
+          <Bostonian key={ph} x={680 + i * 52} y={R3} scale={0.25} variant={i === 1 ? "woman" : "man"} tint={i === 2 ? "khaki" : undefined} pose="run" phase={ph} />
+        ))}
+        <Label x={732} y={R3 + 32}>RUNNERS · 25%</Label>
+        <Bostonian x={920} y={R3} scale={0.6} variant="woman" pose="stroll" phase={0.2} facing="left" tint="navy2" />
+        <Label x={920} y={R3 + 32}>STROLL</Label>
+
+        {/* Row 4: the court */}
+        <Ground x0={50} x1={1030} y={R4} />
+        <JudgeBench x={benchX} y={R4} scale={benchS} />
+        <Judge x={benchX} y={R4 - BENCH_TOP * benchS} scale={benchS} gavel={0.2} />
+        <Label x={benchX + 90} y={R4 + 32}>JUDGE · GAVEL 0.2 / 1</Label>
+        <JudgeBench x={benchX + 190} y={R4} scale={0.22} />
+        <Judge x={benchX + 190} y={R4 - BENCH_TOP * 0.22} scale={0.22} gavel={1} />
+        <Gentleman x={560} y={R4} scale={0.55} variant="dealer" tint="navy2" pose="point" expression="smug" />
+        <Label x={580} y={R4 + 32}>COMPANY MAN · POINT</Label>
+        <Blueprint x={860} y={R4 - 20} scale={0.56} stamp />
+        <Label x={860} y={R4 + 32}>BLUEPRINT · UNSAFE</Label>
+      </svg>
+      <SafeAreaGuide />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/Root.tsx	2026-12-07 14:35:44
+++ src/Root.tsx	2026-12-07 14:46:08
@@ -5,6 +5,7 @@
 import { CastSheet } from "./CastSheet";
 import { CastSheetEp02 } from "./CastSheetEp02";
 import { CastSheetEp03 } from "./CastSheetEp03";
+import { CastSheetEp04 } from "./CastSheetEp04";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 import { Ep02 } from "./episodes/ep02/Ep02";
@@ -20,6 +21,7 @@
       <Still id="CastSheet" component={CastSheet} width={1080} height={1920} />
       <Still id="CastSheetEp02" component={CastSheetEp02} width={1080} height={1920} />
       <Still id="CastSheetEp03" component={CastSheetEp03} width={1080} height={1920} />
+      <Still id="CastSheetEp04" component={CastSheetEp04} width={1080} height={1920} />
       <Composition
         id="Ep01"
         component={Ep01}
diff --color -ruN docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/Boston1919.tsx src/kit/figures/Boston1919.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/Boston1919.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Boston1919.tsx	2026-12-07 14:42:06
@@ -0,0 +1,312 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, offFor, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
+
+export { ElevatedRailway, EL_DECK } from "./ElevatedRailway";
+export type { ElevatedRailwayProps } from "./ElevatedRailway";
+
+/**
+ * Ep 4 street props for the North End, January 1919: a row of brick tenements, a clapboard
+ * wooden building that can be slammed flat, and a delivery wagon. The elevated railway lives in
+ * ElevatedRailway.tsx and is re-exported here.
+ */
+
+// ---- Tenements ---------------------------------------------------------------------------------
+
+export type TenementsProps = {
+  /** Ground point under the middle of the row, in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 620 px wide and up to 560 px tall. */
+  scale?: number;
+  /** 0, 1 or 2: changes the rooflines, colours and which building has the fire escape. */
+  variant?: 0 | 1 | 2;
+};
+
+type Bldg = { w: number; floors: number; fill: string; ht?: string; escape?: boolean; awning?: string };
+
+const ROWS: Bldg[][] = [
+  [
+    { w: 200, floors: 4, fill: ink.brick, ht: "ht-brick", awning: ink.mustard },
+    { w: 190, floors: 5, fill: ink.khaki, ht: "ht-khaki", escape: true },
+    { w: 230, floors: 4, fill: ink.brick, ht: "ht-navy", awning: ink.navy2 },
+  ],
+  [
+    { w: 220, floors: 5, fill: ink.brick, ht: "ht-navy", escape: true },
+    { w: 180, floors: 4, fill: ink.mustard, ht: "ht-brick", awning: ink.brick },
+    { w: 220, floors: 5, fill: ink.brick, ht: "ht-brick" },
+  ],
+  [
+    { w: 210, floors: 4, fill: ink.khaki, ht: "ht-khaki", awning: ink.brick },
+    { w: 210, floors: 5, fill: ink.brick, ht: "ht-brick", escape: true },
+    { w: 200, floors: 3, fill: ink.brick, ht: "ht-navy", awning: ink.mustard },
+  ],
+];
+
+const FLOOR = 96;
+const GROUND = 110;
+
+/** A row of three attached North End brick tenements with cornices, shopfronts and stoops. */
+export const Tenements: React.FC<TenementsProps> = ({ x, y, scale = 1, variant = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const row = ROWS[variant] ?? ROWS[0];
+  const total = row.reduce((s, b) => s + b.w, 0);
+  let cursor = -total / 2;
+  const sw = Math.max(1.4, 2 * Math.sqrt(screen)) / Math.abs(scale);
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {row.map((b, bi) => {
+        const x0 = cursor;
+        cursor += b.w;
+        const x1 = x0 + b.w;
+        const top = -(GROUND + b.floors * FLOOR);
+        const facade = `M${x0},0 L${x0},${top} L${x1},${top} L${x1},0 Z`;
+        const cols = b.w > 205 ? 4 : 3;
+        const winW = (b.w - 30) / cols - 16;
+        const windows: React.ReactNode[] = [];
+        for (let f = 0; f < b.floors; f++) {
+          const fy = -GROUND - f * FLOOR - FLOOR + 18;
+          for (let c = 0; c < cols; c++) {
+            const wx = x0 + 15 + 8 + c * ((b.w - 30) / cols);
+            const lit = (f * 7 + c * 3 + bi + variant) % 5 === 0;
+            windows.push(
+              <g key={`${f}-${c}`}>
+                <Plate d={`M${fmt(wx)},${fmt(fy)} L${fmt(wx + winW)},${fmt(fy)} L${fmt(wx + winW)},${fmt(fy + 58)} L${fmt(wx)},${fmt(fy + 58)} Z`} fill={lit ? ink.mustard : ink.navy} w={w * 0.6} off={off * 0.3} />
+                {!lod && <path d={`M${fmt(wx + winW / 2)},${fmt(fy)} L${fmt(wx + winW / 2)},${fmt(fy + 58)} M${fmt(wx)},${fmt(fy + 29)} L${fmt(wx + winW)},${fmt(fy + 29)}`} stroke={ink.paper} strokeWidth={sw * 1.2} opacity={0.7} />}
+                {/* stone lintel and sill */}
+                <path d={`M${fmt(wx - 5)},${fmt(fy - 4)} L${fmt(wx + winW + 5)},${fmt(fy - 4)}`} stroke={ink.paper} strokeWidth={7} />
+                <path d={`M${fmt(wx - 5)},${fmt(fy - 4)} L${fmt(wx + winW + 5)},${fmt(fy - 4)}`} stroke={ink.outline} strokeWidth={sw} transform="translate(0,4)" />
+                <path d={`M${fmt(wx - 4)},${fmt(fy + 62)} L${fmt(wx + winW + 4)},${fmt(fy + 62)}`} stroke={ink.outline} strokeWidth={sw * 2.2} />
+              </g>,
+            );
+          }
+        }
+        const doorX = x0 + b.w * (bi % 2 ? 0.7 : 0.3);
+        return (
+          <g key={bi}>
+            <Plate d={facade} fill={b.fill} w={w} off={off} ht={b.ht} htOpacity={0.35} />
+            {/* brick coursing */}
+            {!lod && (
+              <g stroke={ink.outline} strokeWidth={sw * 0.7} opacity={0.22}>
+                {Array.from({ length: Math.floor((-top - GROUND) / 14) }).map((_, i) => (
+                  <path key={i} d={`M${x0 + 2},${top + 14 * (i + 1)} L${x1 - 2},${top + 14 * (i + 1)}`} />
+                ))}
+              </g>
+            )}
+            {/* cornice */}
+            <Plate d={`M${x0 - 10},${top} L${x1 + 10},${top} L${x1 + 10},${top - 22} L${x0 - 10},${top - 22} Z`} fill={ink.navy} w={w * 0.8} off={off * 0.5} />
+            {!lod && (
+              <g fill={ink.paper}>
+                {Array.from({ length: Math.floor(b.w / 18) }).map((_, i) => (
+                  <rect key={i} x={x0 + 4 + i * 18} y={top - 2} width={8} height={8} stroke={ink.outline} strokeWidth={sw * 0.6} />
+                ))}
+              </g>
+            )}
+            {windows}
+            {/* shopfront band */}
+            <path d={`M${x0},${-GROUND} L${x1},${-GROUND}`} stroke={ink.outline} strokeWidth={w * 0.8} />
+            {b.awning ? (
+              <g>
+                <Plate d={`M${x0 + 8},${-GROUND + 6} L${x1 - 8},${-GROUND + 6} L${x1 + 4},${-GROUND + 40} L${x0 - 4},${-GROUND + 40} Z`} fill={b.awning} w={w * 0.8} off={off * 0.5} />
+                {!lod &&
+                  Array.from({ length: Math.floor(b.w / 28) }).map((_, i) => (
+                    <path key={i} d={`M${x0 + 18 + i * 28},${-GROUND + 6} L${x0 + 14 + i * 28},${-GROUND + 40}`} stroke={ink.paper} strokeWidth={8} opacity={0.6} />
+                  ))}
+                <Plate d={`M${x0 + 14},${-GROUND + 48} L${x1 - 14},${-GROUND + 48} L${x1 - 14},-14 L${x0 + 14},-14 Z`} fill={ink.navy2} w={w * 0.7} off={off * 0.4} ht="ht-navy" htOpacity={0.5} />
+              </g>
+            ) : (
+              <g>
+                {[0.18, 0.82].map((f) => (
+                  <Plate key={f} d={`M${fmt(x0 + b.w * f - 22)},${-GROUND + 24} L${fmt(x0 + b.w * f + 22)},${-GROUND + 24} L${fmt(x0 + b.w * f + 22)},-30 L${fmt(x0 + b.w * f - 22)},-30 Z`} fill={ink.navy} w={w * 0.6} off={off * 0.3} />
+                ))}
+              </g>
+            )}
+            {/* door and stoop */}
+            <Plate d={`M${fmt(doorX - 20)},-14 L${fmt(doorX - 20)},${-GROUND + 30} Q${fmt(doorX)},${-GROUND + 14} ${fmt(doorX + 20)},${-GROUND + 30} L${fmt(doorX + 20)},-14 Z`} fill={ink.outline} w={w * 0.6} off={0} />
+            <Plate d={`M${fmt(doorX - 30)},0 L${fmt(doorX + 30)},0 L${fmt(doorX + 30)},-7 L${fmt(doorX + 24)},-7 L${fmt(doorX + 24)},-14 L${fmt(doorX - 24)},-14 L${fmt(doorX - 24)},-7 L${fmt(doorX - 30)},-7 Z`} fill={ink.paper} w={w * 0.6} off={off * 0.3} />
+            {/* fire escape */}
+            {b.escape && (
+              <g stroke={ink.outline} fill="none" strokeLinecap="round">
+                {Array.from({ length: b.floors - 1 }).map((_, f) => {
+                  const by = -GROUND - (f + 1) * FLOOR + 14;
+                  const ex0 = x0 + 16;
+                  const ex1 = x1 - 16;
+                  return (
+                    <g key={f}>
+                      <path d={`M${ex0},${by} L${ex1},${by}`} strokeWidth={w * 0.9} />
+                      <path d={`M${ex0},${by - 26} L${ex1},${by - 26}`} strokeWidth={sw * 1.3} />
+                      {!lod &&
+                        Array.from({ length: 8 }).map((_, i) => (
+                          <path key={i} d={`M${fmt(ex0 + ((ex1 - ex0) * i) / 7)},${by} L${fmt(ex0 + ((ex1 - ex0) * i) / 7)},${by - 26}`} strokeWidth={sw} />
+                        ))}
+                      <path d={`M${f % 2 ? ex0 + 20 : ex1 - 20},${by} L${f % 2 ? ex1 - 40 : ex0 + 40},${by + FLOOR}`} strokeWidth={sw * 1.6} />
+                    </g>
+                  );
+                })}
+              </g>
+            )}
+          </g>
+        );
+      })}
+      {/* party-wall lines between buildings */}
+      <path d={`M${-total / 2},0 L${total / 2},0`} stroke={ink.outline} strokeWidth={w} />
+    </g>
+  );
+};
+
+// ---- Wooden building ---------------------------------------------------------------------------
+
+export type WoodenBuildingProps = {
+  /** Ground point under the middle, in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 340 px wide and 400 px tall to the gable peak. */
+  scale?: number;
+  /**
+   * 0..1: the frame racks over to the right (away from a wave coming from the left), sags and,
+   * past ~0.6, lies flat as a heap of planks.
+   */
+  collapse?: number;
+};
+
+// Loose planks for the collapsed heap: [x, y, length, angle].
+const PLANKS: [number, number, number, number][] = [
+  [-150, -18, 130, -8],
+  [-40, -30, 160, 12],
+  [90, -22, 140, -14],
+  [160, -10, 110, 6],
+  [-100, -46, 120, 28],
+  [30, -54, 150, -22],
+  [-190, -6, 90, 3],
+  [120, -44, 100, 34],
+];
+
+/** A two-storey clapboard warehouse with a gable roof (the kind the wave flattened). */
+export const WoodenBuilding: React.FC<WoodenBuildingProps> = ({ x, y, scale = 1, collapse = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("wood");
+  const c = Math.max(0, Math.min(1, collapse));
+  const rack = Math.min(1, c / 0.6); // racking phase
+  const flat = Math.max(0, (c - 0.45) / 0.55); // falling flat
+  const skew = -38 * rack - 14 * flat;
+  const sy = 1 - 0.25 * rack - 0.68 * flat;
+  const bodyOpacity = 1 - Math.max(0, (c - 0.8) / 0.2) * 0.85;
+  const sw = Math.max(1.4, 2 * Math.sqrt(screen)) / Math.abs(scale);
+  const W = 170;
+  const wall = `M${-W},0 L${-W},-270 L${W},-270 L${W},0 Z`;
+  const roof = `M${-W - 22},-262 L0,-400 L${W + 22},-262 Z`;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <defs>
+        <clipPath id={`${id}-wall`}>
+          <path d={wall} />
+        </clipPath>
+      </defs>
+      <g opacity={bodyOpacity} transform={`scale(1,${fmt(sy)}) skewX(${fmt(skew)})`}>
+        <Plate d={roof} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.5} />
+        <path d={wall} fill={ink.khaki} transform={`translate(${off},${off * 0.7})`} />
+        <g clipPath={`url(#${id}-wall)`}>
+          <g stroke={ink.outline} strokeWidth={sw} opacity={0.55}>
+            {Array.from({ length: lod ? 9 : 18 }).map((_, i) => (
+              <path key={i} d={`M${-W},${fmt(-((i + 1) * 270) / (lod ? 9 : 18))} L${W},${fmt(-((i + 1) * 270) / (lod ? 9 : 18))}`} />
+            ))}
+          </g>
+          <rect x={W * 0.45} y={-280} width={W} height={290} fill="url(#ht-navy)" opacity={0.4} />
+        </g>
+        <path d={wall} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+        {/* corner boards */}
+        <path d={`M${-W + 8},0 L${-W + 8},-270 M${W - 8},0 L${W - 8},-270`} stroke={ink.paper} strokeWidth={8} />
+        {/* windows */}
+        {[-100, 0, 100].map((wx) => (
+          <g key={wx}>
+            <Plate d={`M${wx - 26},-236 L${wx + 26},-236 L${wx + 26},-172 L${wx - 26},-172 Z`} fill={ink.navy2} w={w * 0.7} off={off * 0.4} />
+            {!lod && <path d={`M${wx},-236 L${wx},-172 M${wx - 26},-204 L${wx + 26},-204`} stroke={ink.paper} strokeWidth={sw * 1.4} />}
+          </g>
+        ))}
+        {/* big loading door and a small one */}
+        <Plate d="M-130,0 L-130,-120 L-40,-120 L-40,0 Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-brick" htOpacity={0.4} />
+        {!lod && <path d="M-130,-120 L-40,0 M-40,-120 L-130,0" stroke={ink.outline} strokeWidth={sw * 1.6} />}
+        <Plate d="M60,0 L60,-104 L110,-104 L110,0 Z" fill={ink.navy} w={w * 0.7} off={off * 0.4} />
+        {/* sign board */}
+        <Plate d="M-90,-150 L90,-150 L90,-130 L-90,-130 Z" fill={ink.paper} w={w * 0.6} off={off * 0.3} />
+      </g>
+      {/* the heap of planks once it is down */}
+      {flat > 0 &&
+        PLANKS.map(([px, py, len, a], i) => {
+          const t = Math.max(0, Math.min(1, flat * 1.6 - i * 0.08));
+          if (t <= 0) return null;
+          return (
+            <g key={i} transform={`translate(${fmt(px)},${fmt(py * t)}) rotate(${fmt(a * t)})`} opacity={Math.min(1, t * 1.5)}>
+              <Plate d={`M${-len / 2},-8 L${len / 2},-8 L${len / 2},8 L${-len / 2},8 Z`} fill={i % 3 === 2 ? ink.navy : ink.khaki} w={w * 0.7} off={off * 0.4} />
+              {!lod && <path d={`M${-len / 2 + 6},0 L${len / 2 - 6},0`} stroke={ink.outline} strokeWidth={sw * 0.8} opacity={0.5} />}
+            </g>
+          );
+        })}
+    </g>
+  );
+};
+
+// ---- Wagon -------------------------------------------------------------------------------------
+
+export type WagonProps = {
+  /** Ground point under the middle, in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 330 px long. */
+  scale?: number;
+  /** Shafts point this way. Default "right". */
+  facing?: "left" | "right";
+  /** 0..1 tips the wagon over onto its side (pushed by the wave). Default 0. */
+  tip?: number;
+};
+
+/** An empty horse-drawn delivery wagon (no horse) loaded with three barrels. */
+export const Wagon: React.FC<WagonProps> = ({ x, y, scale = 1, facing = "right", tip = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = facing === "left" ? -1 : 1;
+  const sw = Math.max(1.4, 2 * Math.sqrt(screen)) / Math.abs(scale);
+  const t = Math.max(0, Math.min(1, tip));
+  const wheel = (cx: number, r: number) => (
+    <g>
+      <circle cx={cx} cy={-r} r={r} fill={ink.brick} stroke={ink.outline} strokeWidth={w} />
+      <circle cx={cx} cy={-r} r={r - 9} fill={ink.paper} stroke={ink.outline} strokeWidth={sw} />
+      {Array.from({ length: lod ? 6 : 12 }).map((_, i) => {
+        const a = (i * Math.PI * 2) / (lod ? 6 : 12);
+        return <path key={i} d={`M${cx},${-r} L${fmt(cx + Math.cos(a) * (r - 9))},${fmt(-r + Math.sin(a) * (r - 9))}`} stroke={ink.outline} strokeWidth={sw * 1.4} />;
+      })}
+      <circle cx={cx} cy={-r} r={9} fill={ink.mustard} stroke={ink.outline} strokeWidth={sw} />
+    </g>
+  );
+  const barrel = (bx: number, by: number) => (
+    <g key={bx}>
+      <Plate d={`M${bx - 30},${by} Q${bx - 38},${by - 40} ${bx - 30},${by - 80} L${bx + 30},${by - 80} Q${bx + 38},${by - 40} ${bx + 30},${by} Z`} fill={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.5} />
+      <path d={`M${bx - 34},${by - 18} L${bx + 34},${by - 18} M${bx - 34},${by - 62} L${bx + 34},${by - 62}`} stroke={ink.outline} strokeWidth={sw * 2.4} />
+      {!lod && <path d={`M${bx - 10},${by - 4} L${bx - 12},${by - 76} M${bx + 12},${by - 4} L${bx + 12},${by - 76}`} stroke={ink.outline} strokeWidth={sw} opacity={0.5} />}
+    </g>
+  );
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale}) rotate(${fmt(t * 72)} 150 0)`}>
+      {/* shafts resting on the ground */}
+      <path d="M110,-92 L230,-6" stroke={ink.outline} strokeWidth={14 + 2 * w} strokeLinecap="round" />
+      <path d="M110,-92 L230,-6" stroke={ink.khaki} strokeWidth={10} strokeLinecap="round" />
+      {wheel(-100, 64)}
+      {/* bed */}
+      <Plate d="M-150,-96 L130,-96 L130,-150 L-150,-150 Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
+      {!lod && <path d="M-150,-123 L130,-123" stroke={ink.outline} strokeWidth={sw * 1.2} />}
+      <Plate d="M-150,-150 L-150,-170 L-140,-170 L-140,-150 Z M120,-150 L120,-170 L130,-170 L130,-150 Z" fill={ink.navy2} w={w * 0.6} off={off * 0.3} />
+      {[-90, -14, 62].map((bx) => barrel(bx, -150))}
+      {wheel(80, 50)}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/Bostonian.tsx src/kit/figures/Bostonian.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/Bostonian.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Bostonian.tsx	2026-12-07 14:49:24
@@ -0,0 +1,163 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+import { Arm, Shoe } from "./human";
+import { HairSides, HeadShape, ik, MedFace, Neck, SoftCap } from "./medieval";
+
+export type BostonianVariant = "man" | "woman";
+export type BostonianPose = "run" | "stroll" | "stand";
+export type BostonianTint = "navy" | "khaki" | "brick" | "navy2";
+
+export type BostonianProps = {
+  /** Foot centre (ground point under the hips), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 300 px tall to the hat top. Built to read as a distant runner at 0.2–0.3. */
+  scale?: number;
+  /** Direction of travel. Default "right". */
+  facing?: "left" | "right";
+  /** "man": 1919 overcoat and flat cap; "woman": long belted coat and a brimmed hat. */
+  variant?: BostonianVariant;
+  pose?: BostonianPose;
+  /** 0..1 loop phase for "run" and "stroll". Use (frame / 14) % 1 for a run, (frame / 30) % 1 for a stroll. */
+  phase?: number;
+  /** Coat colour. Default navy for the man, brick for the woman. */
+  tint?: BostonianTint;
+};
+
+const HIP_Y = -140;
+const SH_Y = -232;
+const SH_X = 30;
+const HEAD: Pt = [0, -270];
+const RX = 26;
+const RY = 30;
+const THIGH = 72;
+const SHIN = 70;
+const UPPER = 46;
+const FORE = 44;
+
+type Gait = { stride: number; lift: number; lean: number; bob: number; armSwing: number; elbowBend: number };
+const GAITS: Record<BostonianPose, Gait> = {
+  run: { stride: 82, lift: 62, lean: 16, bob: 8, armSwing: 50, elbowBend: 1 },
+  stroll: { stride: 28, lift: 12, lean: 2, bob: 2, armSwing: 18, elbowBend: 0.2 },
+  stand: { stride: 0, lift: 0, lean: 0, bob: 0, armSwing: 0, elbowBend: 0 },
+};
+
+/** A 1919 Bostonian in a winter coat: running from far away, strolling, or standing. */
+export const Bostonian: React.FC<BostonianProps> = ({ x, y, scale = 1, facing = "right", variant = "man", pose = "stand", phase = 0, tint }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = facing === "left" ? -1 : 1;
+  const g = GAITS[pose];
+  const man = variant === "man";
+  const coat = ink[tint ?? (man ? "navy" : "brick")];
+  const coatHt = coat === ink.brick ? "ht-brick" : coat === ink.khaki ? "ht-khaki" : "ht-navy";
+  const a = phase * Math.PI * 2;
+  const bob = pose === "stand" ? 0 : -Math.abs(Math.cos(a)) * g.bob;
+  const hipY = HIP_Y + bob + (pose === "run" ? 2 : 0);
+
+  // legs: front (+) and back (−) half a cycle apart
+  const foot = (o: number): Pt => {
+    if (pose === "stand") return [o > 0 ? 12 : -12, 0];
+    const s = Math.sin(a + o);
+    const c = Math.cos(a + o);
+    const fx = g.stride * s;
+    const fy = c > 0 ? -c * g.lift : 0; // the swinging leg lifts as it comes forward
+    return [fx, fy];
+  };
+  const fF = foot(0);
+  const fB = foot(Math.PI);
+  const hipF: Pt = [8, hipY];
+  const hipB: Pt = [-8, hipY];
+  const ankleF: Pt = [fF[0] - 2, fF[1] - 12];
+  const ankleB: Pt = [fB[0] - 2, fB[1] - 12];
+  const kneeF = ik(hipF, ankleF, THIGH, SHIN, -1);
+  const kneeB = ik(hipB, ankleB, THIGH, SHIN, -1);
+
+  // arms counter-swing
+  const lean = g.lean;
+  const arm = (s: Pt, o: number) => {
+    const sw = pose === "stand" ? 0 : Math.sin(a + o);
+    const hand: Pt =
+      pose === "run"
+        ? [s[0] - sw * g.armSwing + 10, s[1] + 52 - Math.abs(sw) * 16]
+        : [s[0] - sw * g.armSwing + (o ? -4 : 4), s[1] + UPPER + FORE - 6];
+    const elbow = ik(s, hand, UPPER, FORE, pose === "run" ? 1 : 1);
+    return { elbow, hand, shape: "fist" as const };
+  };
+  const SB: Pt = [-SH_X + 8, SH_Y + bob];
+  const SF: Pt = [SH_X - 8, SH_Y + bob];
+  const armB = arm(SB, 0); // back arm swings with the front leg
+  const armF = arm(SF, Math.PI);
+
+  const legW = man ? 24 : 18;
+  const legColor = man ? (coat === ink.navy ? ink.khaki : ink.navy) : ink.outline;
+  const leg = (hip: Pt, knee: Pt, ankle: Pt, f: Pt, back: boolean) => (
+    <g>
+      <Limb d={`M${fmt(hip[0])},${fmt(hip[1])} L${fmt(knee[0])},${fmt(knee[1])} L${fmt(ankle[0])},${fmt(ankle[1])}`} width={legW} color={back && man ? ink.navy : legColor} w={w} off={off} />
+      <Shoe f={f} t={1} kind="boot" w={w} off={off} />
+    </g>
+  );
+
+  // coat: hem flares back when running
+  const flap = pose === "run" ? 22 + 6 * Math.sin(a * 2) : pose === "stroll" ? 4 * Math.sin(a) : 0;
+  const hemY = man ? -70 : -42;
+  const hemX = man ? 44 : 58;
+  const top = SH_Y + bob - 4;
+  const coatD = `M-34,${top} L34,${top} Q46,${top + 50} 40,${hipY} L${fmt(hemX - flap * 0.4)},${fmt(hemY + bob * 0.5)} Q0,${fmt(hemY + 8 + bob * 0.5)} ${fmt(-hemX - flap)},${fmt(hemY + bob * 0.5 - flap * 0.3)} L-40,${hipY} Q-46,${top + 50} -34,${top} Z`;
+
+  const upper = `rotate(${lean} 0 ${hipY})`;
+  const armNode = (s: Pt, sp: { elbow: Pt; hand: Pt; shape: "fist" }) => (
+    <Arm sh={s} a={sp} width={20} color={coat} w={w} off={off} ht={coatHt} cuff={null} handR={10} />
+  );
+  const headY = HEAD[1] + bob;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {leg(hipB, kneeB, ankleB, fB, true)}
+      <g transform={upper}>{armNode(SB, armB)}</g>
+      {leg(hipF, kneeF, ankleF, fF, false)}
+      <g transform={upper}>
+        <Neck headY={headY} ry={RY} collarY={top + 6} hw={12} w={w} off={off} />
+        <Plate d={coatD} fill={coat} w={w} off={off} ht={coatHt} htOpacity={0.35} />
+        {/* collar and buttons / belt */}
+        <path d={`M-20,${top} L0,${top + 44} L20,${top} L12,${top + 22} L0,${top + 30} L-12,${top + 22} Z`} fill={man ? ink.khaki : ink.navy} stroke={ink.outline} strokeWidth={w * 0.55} strokeLinejoin="round" />
+        {man ? (
+          !lod && [top + 58, top + 82, top + 106].map((by) => <circle key={by} cx={4} cy={by} r={3.2} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.35} />)
+        ) : (
+          <Plate d={`M-41,${hipY - 34} L41,${hipY - 34} L41,${hipY - 22} L-41,${hipY - 22} Z`} fill={ink.navy} w={w * 0.5} off={0} />
+        )}
+        {/* head */}
+        <g transform={`translate(${HEAD[0]},${headY})`}>
+          {!man && <Plate d={ell(-24, 4, 11, 10)} fill={ink.outline} w={w * 0.6} off={0} />}
+          <HeadShape rx={RX} ry={RY} w={w} off={off} ears={man} />
+          {man ? <HairSides rx={RX} w={w} /> : <path d={`M${-RX},6 Q${-RX - 4},-24 0,-26 Q${RX + 4},-24 ${RX},6 Q${RX - 6},-12 0,-14 Q${-RX + 6},-12 ${-RX},6Z`} fill={ink.outline} />}
+          {!lod && (
+            <g transform="scale(0.85)">
+              <MedFace ex={pose === "run" ? "dazed" : "neutral"} w={w / 0.85} lod={lod} rx={RX / 0.85} />
+            </g>
+          )}
+          {lod && <circle cx={14} cy={0} r={4} fill={ink.outline} />}
+          {man ? (
+            <g transform="translate(2,-4) scale(0.88)">
+              <SoftCap color={ink.khaki} w={w / 0.88} off={off / 0.88} />
+            </g>
+          ) : (
+            <g>
+              <Plate d="M-22,-20 Q-24,-50 0,-52 Q24,-50 22,-20 Z" fill={ink.navy} w={w} off={off * 0.6} />
+              <path d="M-23,-24 L23,-24 L23,-32 L-23,-32 Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.5} />
+              <Plate d="M-50,-16 Q-48,-26 -22,-24 L22,-24 Q48,-26 52,-18 Q40,-12 0,-14 Q-40,-12 -50,-16 Z" fill={ink.navy} w={w} off={off * 0.5} />
+            </g>
+          )}
+        </g>
+        {armNode(SF, armF)}
+      </g>
+      {/* speed ticks behind a runner */}
+      {pose === "run" && (
+        <path d={`M-70,${hipY - 70} L-110,${hipY - 70} M-62,${hipY - 30} L-96,${hipY - 30} M-74,${hipY + 10} L-104,${hipY + 10}`} stroke={ink.outline} strokeWidth={w * 0.8} strokeLinecap="round" />
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/Courtroom.tsx src/kit/figures/Courtroom.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/Courtroom.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Courtroom.tsx	2026-12-07 14:47:51
@@ -0,0 +1,237 @@
+import React from "react";
+import { ink } from "../palette";
+import { bodyFont } from "../fonts";
+import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { Arm, ArmSpec } from "./human";
+import { HeadShape, ik, MedFace, Neck } from "./medieval";
+
+/**
+ * Ep 4 courtroom props: the judge's bench, the judge with a falling gavel, and the tank blueprint.
+ *
+ * Layering: draw <JudgeBench/> first, then <Judge/> on the bench top:
+ *   <JudgeBench x={bx} y={by} scale={s} />
+ *   <Judge x={bx} y={by - BENCH_TOP * s} scale={s} gavel={g} />
+ * The judge's robe ends flat at the desk line, so he reads as seated behind it; the gavel and
+ * sound block sit on the desk.
+ */
+
+/** Height of the bench's desk top above its base, in bench-local units. */
+export const BENCH_TOP = 300;
+
+export type JudgeBenchProps = {
+  /** Base centre (floor point), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 560 px wide and 300 px tall. */
+  scale?: number;
+};
+
+/** A raised courtroom bench: dark panelled wood, a desk ledge and a seal. */
+export const JudgeBench: React.FC<JudgeBenchProps> = ({ x, y, scale = 1 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const sw = Math.max(1.4, 2 * Math.sqrt(screen)) / Math.abs(scale);
+  const W = 270;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {/* back wall panel and the flag-less wainscot behind */}
+      <Plate d={`M${-W},0 L${-W},${-BENCH_TOP + 10} L${W},${-BENCH_TOP + 10} L${W},0 Z`} fill={ink.brick} w={w} off={off} ht="ht-navy" htOpacity={0.55} />
+      {/* recessed panels */}
+      {[-180, -60, 60, 180].map((px) => (
+        <g key={px}>
+          <Plate d={`M${px - 48},-30 L${px + 48},-30 L${px + 48},-230 L${px - 48},-230 Z`} fill={ink.brick} w={w * 0.6} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
+          {!lod && <path d={`M${px - 40},-38 L${px - 40},-222 L${px + 40},-222`} stroke={ink.mustard} strokeWidth={sw * 1.4} fill="none" opacity={0.6} />}
+        </g>
+      ))}
+      {/* seal */}
+      <circle cx={0} cy={-140} r={44} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.8} />
+      <circle cx={0} cy={-140} r={32} fill="none" stroke={ink.outline} strokeWidth={sw * 1.4} />
+      <path d="M0,-162 L6,-146 L22,-146 L9,-136 L14,-120 L0,-130 L-14,-120 L-9,-136 L-22,-146 L-6,-146 Z" fill={ink.brick} stroke={ink.outline} strokeWidth={sw} strokeLinejoin="round" />
+      {/* plinth */}
+      <Plate d={`M${-W - 12},0 L${W + 12},0 L${W + 12},-22 L${-W - 12},-22 Z`} fill={ink.navy} w={w * 0.8} off={off * 0.5} />
+      {/* desk ledge */}
+      <Plate d={`M${-W - 20},${-BENCH_TOP + 16} L${W + 20},${-BENCH_TOP + 16} L${W + 20},${-BENCH_TOP} L${-W - 20},${-BENCH_TOP} Z`} fill={ink.navy} w={w * 0.9} off={off * 0.5} />
+      {!lod && <path d={`M${-W - 12},${-BENCH_TOP + 4} L${W + 12},${-BENCH_TOP + 4}`} stroke={ink.paper} strokeWidth={3} opacity={0.4} />}
+    </g>
+  );
+};
+
+export type JudgeProps = {
+  /** Centre of the desk line he sits behind (his robe ends here), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 300 px from the desk to the top of his chair (match the bench scale). */
+  scale?: number;
+  /** Which way he faces / strikes. Default "right". */
+  facing?: "left" | "right";
+  /** 0 = gavel raised high, 1 = struck down on the sound block (impact lines from 0.9). */
+  gavel?: number;
+};
+
+/** The judge is drawn 1.3× his local units so he fills a bench of the same scale. */
+const JUDGE_K = 1.3;
+const J_SH: Pt = [44, -130];
+const J_HEAD: Pt = [0, -186];
+
+/** An elderly judge in a black robe with white bands, gavel in hand. */
+export const Judge: React.FC<JudgeProps> = ({ x, y, scale = 1, facing = "right", gavel = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen * JUDGE_K, Math.abs(scale) * JUDGE_K);
+  const off = offFor(screen * JUDGE_K, Math.abs(scale) * JUDGE_K);
+  const lod = screen * JUDGE_K < 0.45;
+  const dir = facing === "left" ? -1 : 1;
+  const g = Math.max(0, Math.min(1, gavel));
+  const ease = g * g; // accelerates into the strike
+  const SB: Pt = [-J_SH[0], J_SH[1]];
+  const SF: Pt = J_SH;
+  // front hand swings from raised (up and back) to the block
+  const th = ((-62 + 112 * ease) * Math.PI) / 180;
+  const reach = 96;
+  const hand: Pt = [SF[0] + 18 + Math.cos(th) * reach, SF[1] + Math.sin(th) * reach];
+  const elbow = ik(SF, hand, 56, 52, th < -0.4 ? -1 : 1);
+  const armF: ArmSpec = { elbow, hand, shape: "grip", handDeg: (th * 180) / Math.PI + 90 };
+  const armB: ArmSpec = { elbow: [SB[0] + 6, -40], hand: [SB[0] + 46, -10], shape: "open", handDeg: 10 };
+  // gavel along the hand's grip direction (perpendicular to the swing radius)
+  const gd = th + Math.PI / 2;
+  const gEnd: Pt = [hand[0] + Math.cos(gd) * 46, hand[1] + Math.sin(gd) * 46];
+  const block: Pt = [SF[0] + 18 + Math.cos((50 * Math.PI) / 180) * reach + Math.cos((140 * Math.PI) / 180) * 46, -2];
+  const robe = "M-58,0 L-60,-110 Q-56,-142 -32,-146 L32,-146 Q56,-142 60,-110 L58,0 Z";
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir * JUDGE_K},${scale * JUDGE_K})`}>
+      {/* high-backed chair */}
+      <Plate d="M-74,0 L-74,-210 Q0,-246 74,-210 L74,0 Z" fill={ink.brick} w={w} off={off} ht="ht-navy" htOpacity={0.6} />
+      <Arm sh={SB} a={armB} width={30} color={ink.outline} w={w} off={off} cuff={ink.paper} handR={12} />
+      <Neck headY={J_HEAD[1]} ry={34} collarY={-144} hw={15} w={w} off={off} />
+      <Plate d={robe} fill={ink.outline} w={w} off={0} />
+      {!lod && <path d="M-30,-130 Q-38,-60 -34,-4 M30,-130 Q38,-60 34,-4" stroke={ink.navy2} strokeWidth={4} fill="none" opacity={0.8} />}
+      {/* white bands */}
+      <path d="M-24,-148 L0,-118 L24,-148 Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+      <path d="M-8,-124 L-10,-92 L-1,-92 L-1,-120 Z M8,-124 L10,-92 L1,-92 L1,-120 Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinejoin="round" />
+      <g transform={`translate(${J_HEAD[0]},${J_HEAD[1]})`}>
+        <HeadShape rx={30} ry={34} w={w} off={off} />
+        {/* white hair at the sides, bald crown, white brows */}
+        <path d="M-32,10 Q-38,-22 -20,-28 L-20,-6 Q-26,0 -32,10Z M32,10 Q38,-22 20,-28 L20,-6 Q26,0 32,10Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+        {!lod ? <MedFace ex="stern" w={w} lod={lod} rx={30} sweat={false} /> : <circle cx={14} cy={0} r={4} fill={ink.outline} />}
+        {!lod && <path d="M-18,-12 L-4,-8 M18,-12 L4,-8" stroke={ink.paper} strokeWidth={4} strokeLinecap="round" />}
+        {!lod && <circle cx={-12} cy={0} r={10} fill="none" stroke={ink.outline} strokeWidth={w * 0.5} />}
+        {!lod && <circle cx={12} cy={0} r={10} fill="none" stroke={ink.outline} strokeWidth={w * 0.5} />}
+      </g>
+      {/* sound block on the desk */}
+      <Plate d={ell(block[0], -8, 26, 9)} fill={ink.khaki} w={w * 0.7} off={off * 0.4} />
+      <Plate d={`M${fmt(block[0] - 26)},-8 L${fmt(block[0] + 26)},-8 L${fmt(block[0] + 26)},0 L${fmt(block[0] - 26)},0 Z`} fill={ink.khaki} w={w * 0.6} off={off * 0.3} />
+      {/* front arm with gavel */}
+      <Arm sh={SF} a={armF} width={30} color={ink.outline} w={w} off={off} cuff={ink.paper} handR={12} />
+      <Limb d={`M${fmt(hand[0])},${fmt(hand[1])} L${fmt(gEnd[0])},${fmt(gEnd[1])}`} width={8} color={ink.mustard} w={w * 0.7} off={off * 0.3} />
+      <g transform={`translate(${fmt(gEnd[0])},${fmt(gEnd[1])}) rotate(${fmt((gd * 180) / Math.PI)})`}>
+        <Plate d="M-6,-24 L16,-24 L16,24 L-6,24 Z" fill={ink.brick} w={w * 0.8} off={off * 0.4} />
+        <path d="M-6,-14 L16,-14 M-6,14 L16,14" stroke={ink.mustard} strokeWidth={4} />
+      </g>
+      {g > 0.9 && (
+        <g stroke={ink.outline} strokeWidth={w * 0.8} strokeLinecap="round" opacity={Math.min(1, (g - 0.9) * 10)}>
+          <path d={`M${fmt(block[0] - 44)},-22 L${fmt(block[0] - 66)},-40 M${fmt(block[0])},-30 L${fmt(block[0])},-56 M${fmt(block[0] + 44)},-22 L${fmt(block[0] + 66)},-40`} />
+        </g>
+      )}
+    </g>
+  );
+};
+
+export type BlueprintProps = {
+  /** Bottom centre of the sheet, in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 400 × 290 px. */
+  scale?: number;
+  /** Stamp text across the drawing (true = "UNSAFE"). Omit for a clean sheet. */
+  stamp?: string | boolean;
+  /** 0..1 stamp slam: grows from 1.5× to 1× and fades in. Default 1. */
+  stampProgress?: number;
+  /** Small caption in the title block. Default "MOLASSES TANK · 1915". */
+  title?: string;
+};
+
+/** A blueprint of the tank: navy sheet, paper line drawing, a title block and an optional stamp. */
+export const Blueprint: React.FC<BlueprintProps> = ({ x, y, scale = 1, stamp, stampProgress = 1, title = "MOLASSES TANK · 1915" }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("bp");
+  const lw = Math.max(1.4, 2.2 * Math.sqrt(screen)) / Math.abs(scale);
+  const W = 200;
+  const H = 290;
+  const sheet = `M${-W},0 L${-W},${-H} L${W},${-H} L${W},0 Z`;
+  const text = stamp === true ? "UNSAFE" : typeof stamp === "string" ? stamp : "";
+  const sp = Math.max(0, Math.min(1, stampProgress));
+  const sScale = 1.5 - 0.5 * sp;
+  const sw = text.length * 34 + 50;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <defs>
+        <clipPath id={`${id}-sheet`}>
+          <path d={sheet} />
+        </clipPath>
+      </defs>
+      <Plate d={sheet} fill={ink.navy2} w={w} off={off} />
+      <g clipPath={`url(#${id}-sheet)`}>
+        {/* grid */}
+        <g stroke={ink.paper} strokeWidth={lw * 0.5} opacity={0.22}>
+          {Array.from({ length: 20 }).map((_, i) => (
+            <path key={`v${i}`} d={`M${-W + i * 20},${-H} L${-W + i * 20},0`} />
+          ))}
+          {Array.from({ length: 15 }).map((_, i) => (
+            <path key={`h${i}`} d={`M${-W},${-H + i * 20} L${W},${-H + i * 20}`} />
+          ))}
+        </g>
+        {/* tank elevation */}
+        <g stroke={ink.paper} fill="none" strokeWidth={lw * 1.3} strokeLinejoin="round">
+          <path d="M-130,-50 L-130,-200 Q-60,-188 10,-200 L10,-50 Q-60,-38 -130,-50 Z" />
+          <path d="M-136,-200 L-66,-236 L16,-200" />
+          {[-80, -110, -140, -170].map((yy) => (
+            <path key={yy} d={`M-130,${yy} Q-60,${yy + 10} 10,${yy}`} strokeWidth={lw * 0.7} />
+          ))}
+          {!lod &&
+            [-100, -60, -20].map((xx) => <path key={xx} d={`M${xx},-200 L${xx},-50`} strokeWidth={lw * 0.5} strokeDasharray="4 4" />)}
+          {/* dimension lines */}
+          <path d="M-130,-30 L10,-30 M-130,-36 L-130,-24 M10,-36 L10,-24" strokeWidth={lw * 0.7} />
+          <path d="M30,-50 L30,-200 M24,-50 L36,-50 M24,-200 L36,-200" strokeWidth={lw * 0.7} />
+        </g>
+        {!lod && (
+          <g fontFamily={bodyFont} fontWeight={500} fill={ink.paper}>
+            <text x={-60} y={-14} textAnchor="middle" fontSize={15}>
+              90 FT
+            </text>
+            <text x={42} y={-120} fontSize={15}>
+              50 FT
+            </text>
+          </g>
+        )}
+        {/* title block */}
+        <path d={`M60,-70 L${W - 14},-70 L${W - 14},-14 L60,-14 Z M60,-42 L${W - 14},-42`} stroke={ink.paper} strokeWidth={lw} fill="none" />
+        {!lod && (
+          <text x={(60 + W - 14) / 2} y={-50} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={13} fill={ink.paper}>
+            {title}
+          </text>
+        )}
+        {!lod && <path d={`M70,-28 L${W - 30},-28`} stroke={ink.paper} strokeWidth={lw * 0.7} strokeDasharray="10 4" />}
+        {/* curled corner shadow */}
+        <path d={`M${W - 40},${-H} L${W},${-H} L${W},${-H + 40} Z`} fill="url(#ht-navy)" opacity={0.8} />
+      </g>
+      <path d={`M${W - 34},${-H} L${W},${-H + 34} L${W - 34},${-H + 34} Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.7} strokeLinejoin="round" />
+      {/* drawing pins */}
+      {[[-W + 16, -H + 16], [W - 50, -H + 16], [-W + 16, -16], [W - 16, -16]].map(([px, py]) => (
+        <circle key={`${px}${py}`} cx={px} cy={py} r={7} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.5} />
+      ))}
+      {text && sp > 0 && (
+        <g transform={`translate(0,${-H / 2}) rotate(-12) scale(${fmt(sScale)})`} opacity={Math.min(0.95, sp * 2)}>
+          <rect x={-sw / 2} y={-42} width={sw} height={84} fill="none" stroke={ink.brick} strokeWidth={9} />
+          <rect x={-sw / 2 + 10} y={-32} width={sw - 20} height={64} fill="none" stroke={ink.brick} strokeWidth={3} />
+          <text x={0} y={22} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={60} letterSpacing={3} fill={ink.brick}>
+            {text}
+          </text>
+        </g>
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/ElevatedRailway.tsx src/kit/figures/ElevatedRailway.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/ElevatedRailway.tsx	1970-01-01 08:00:00
+++ src/kit/figures/ElevatedRailway.tsx	2026-12-07 14:41:05
@@ -0,0 +1,194 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+
+export type ElevatedRailwayProps = {
+  /** Ground point under the middle of the span, in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = deck top about 375 px above the ground. */
+  scale?: number;
+  /** Length of the trestle in local units (default 900, i.e. 900 px at scale 1). Columns every 220. */
+  span?: number;
+  /** 0..1: the middle column buckles and the girder above it sags into a kink. */
+  bend?: number;
+  /** Draw a stopped elevated-railway car on the track (left of the kink). */
+  train?: boolean;
+  /** Local x of the car's centre. Default -span * 0.28. */
+  trainX?: number;
+};
+
+/** Local heights: bottom chord, top chord and rail top of the deck girder. */
+export const EL_DECK = { bottom: -300, top: -356, rail: -374 };
+const COL_SP = 220;
+const PANEL = 44;
+
+/**
+ * The Atlantic Avenue elevated railway: a riveted steel lattice girder on steel columns with knee
+ * braces. Everything is drawn through one deformation so `bend` buckles it as a single structure.
+ */
+export const ElevatedRailway: React.FC<ElevatedRailwayProps> = ({ x, y, scale = 1, span = 900, bend = 0, train = false, trainX }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const b = Math.max(0, Math.min(1, bend));
+  const half = span / 2;
+  const sag = (xx: number) => b * 110 * Math.max(0, 1 - Math.abs(xx) / COL_SP);
+  // The deck droops; the far side of the kink also twists down a touch more for a torn look.
+  const def = (p: Pt): Pt => [p[0] + (p[1] < -200 ? b * 6 * Math.sign(p[0]) * Math.max(0, 1 - Math.abs(p[0]) / COL_SP) : 0), p[1] + (p[1] < -200 ? sag(p[0]) * (p[0] > 0 ? 1.08 : 1) : 0)];
+  const P = (p: Pt) => {
+    const q = def(p);
+    return `${fmt(q[0])},${fmt(q[1])}`;
+  };
+  const line = (list: Pt[]) => list.map((p, i) => `${i ? "L" : "M"}${P(p)}`).join(" ");
+  const lw = Math.max(1.6, 2.4 * Math.sqrt(screen)) / Math.abs(scale);
+
+  // Panel points along the deck (always include x = 0, the kink).
+  const xs: number[] = [];
+  for (let xx = 0; xx <= half; xx += PANEL) xs.push(xx);
+  for (let xx = -PANEL; xx >= -half; xx -= PANEL) xs.unshift(xx);
+  if (xs[0] > -half) xs.unshift(-half);
+  if (xs[xs.length - 1] < half) xs.push(half);
+  const { bottom: yb, top: yt, rail: yr } = EL_DECK;
+
+  const girder = `${line(xs.map((xx) => [xx, yt] as Pt))} ${xs
+    .slice()
+    .reverse()
+    .map((xx) => `L${P([xx, yb])}`)
+    .join(" ")} Z`;
+  const web: string[] = [];
+  for (let i = 0; i < xs.length - 1; i++) {
+    const a = xs[i];
+    const c = xs[i + 1];
+    web.push(line([[a, yb + 6], [c, yt - 6]]));
+    web.push(line([[a, yt - 6], [c, yb + 6]]));
+  }
+  const ties: string[] = [];
+  for (let xx = -half + 10; xx < half; xx += lod ? 30 : 20) ties.push(line([[xx, yt - 2], [xx, yt - 12]]));
+
+  // Columns
+  const cols: number[] = [];
+  for (let xx = 0; xx <= half - 30; xx += COL_SP) cols.push(xx);
+  for (let xx = -COL_SP; xx >= -half + 30; xx -= COL_SP) cols.unshift(xx);
+
+  const column = (cx: number) => {
+    const topY = yb + sag(cx) + 2;
+    const buckled = cx === 0 && b > 0;
+    const kink: Pt = [cx + b * 52, -130 + b * 30];
+    const pathPts: Pt[] = buckled ? [[cx, 0], kink, [cx + b * 8, topY]] : [[cx, 0], [cx, topY]];
+    const d = pathPts.map((p, i) => `${i ? "L" : "M"}${fmt(p[0])},${fmt(p[1])}`).join(" ");
+    return (
+      <g key={cx}>
+        <path d={d} stroke={ink.outline} strokeWidth={30 + 2 * w} fill="none" strokeLinejoin="miter" />
+        <path d={d} stroke={ink.navy2} strokeWidth={30} fill="none" strokeLinejoin="miter" transform={`translate(${off * 0.6},${off * 0.4})`} />
+        <path d={d} stroke="url(#ht-navy)" strokeWidth={14} fill="none" strokeLinejoin="miter" transform={`translate(${off * 0.6 + 6},${off * 0.4})`} opacity={0.8} />
+        {/* flange line down the web */}
+        <path d={d} stroke={ink.outline} strokeWidth={lw} fill="none" transform="translate(-6,0)" />
+        {!lod &&
+          pathPts.slice(0, -1).map((p, i) => {
+            const q = pathPts[i + 1];
+            const n = 6;
+            return Array.from({ length: n }).map((_, j) => {
+              const t = (j + 0.5) / n;
+              return <circle key={`${i}-${j}`} cx={fmt(p[0] + (q[0] - p[0]) * t + 8)} cy={fmt(p[1] + (q[1] - p[1]) * t)} r={3} fill={ink.paper} stroke={ink.outline} strokeWidth={lw * 0.6} />;
+            });
+          })}
+        {/* base plate */}
+        <Plate d={`M${cx - 28},2 L${cx + 28},2 L${cx + 22},-12 L${cx - 22},-12 Z`} fill={ink.paper} w={w * 0.7} off={off * 0.4} />
+        {/* knee braces */}
+        {(!buckled || b < 0.5) && (
+          <path d={`${line([[cx - 56, yb], [cx - 6, yb + 64]])} ${line([[cx + 56, yb], [cx + 6, yb + 64]])}`} stroke={ink.outline} strokeWidth={w * 1.4} fill="none" strokeLinecap="round" />
+        )}
+        {buckled && b >= 0.5 && (
+          <path d={`M${P([cx - 56, yb])} L${fmt(cx - 10)},${fmt(yb + 64 + sag(cx) * 0.6)} M${P([cx + 56, yb])} L${fmt(cx + 40)},${fmt(yb + 96 + sag(cx) * 0.7)}`} stroke={ink.outline} strokeWidth={w * 1.4} fill="none" strokeLinecap="round" />
+        )}
+      </g>
+    );
+  };
+
+  // Train car, sitting on the rail, tilted with the local slope of the deck.
+  const tx = trainX ?? -span * 0.28;
+  const carW = 300;
+  const a0 = def([tx - carW / 2, yr]);
+  const a1 = def([tx + carW / 2, yr]);
+  const tilt = (Math.atan2(a1[1] - a0[1], a1[0] - a0[0]) * 180) / Math.PI;
+  const mid: Pt = [(a0[0] + a1[0]) / 2, (a0[1] + a1[1]) / 2];
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {cols.map(column)}
+      {/* deck girder */}
+      <path d={girder} fill={ink.navy2} transform={`translate(${off},${off * 0.7})`} />
+      <path d={girder} fill="url(#ht-navy)" opacity={0.5} transform={`translate(${off},${off * 0.7})`} />
+      <g stroke={ink.outline} strokeWidth={lw * 1.2} fill="none">
+        {web.map((d, i) => (
+          <path key={i} d={d} />
+        ))}
+      </g>
+      {/* chords */}
+      <path d={line(xs.map((xx) => [xx, yt + 8] as Pt))} stroke={ink.outline} strokeWidth={lw * 1.4} fill="none" />
+      <path d={line(xs.map((xx) => [xx, yb - 8] as Pt))} stroke={ink.outline} strokeWidth={lw * 1.4} fill="none" />
+      {!lod && (
+        <g fill={ink.paper} stroke={ink.outline} strokeWidth={lw * 0.5}>
+          {xs.map((xx) => {
+            const q1 = def([xx, yt + 4]);
+            const q2 = def([xx, yb - 4]);
+            return (
+              <g key={xx}>
+                <circle cx={fmt(q1[0])} cy={fmt(q1[1])} r={3.2} />
+                <circle cx={fmt(q2[0])} cy={fmt(q2[1])} r={3.2} />
+              </g>
+            );
+          })}
+        </g>
+      )}
+      <path d={girder} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+      {/* ties and rail */}
+      <g stroke={ink.outline} strokeWidth={lw * 2.2} strokeLinecap="butt">
+        {ties.map((d, i) => (
+          <path key={i} d={d} />
+        ))}
+      </g>
+      <path d={line(xs.map((xx) => [xx, yr + 4] as Pt))} stroke={ink.outline} strokeWidth={w * 1.6} fill="none" strokeLinejoin="round" />
+      <path d={line(xs.map((xx) => [xx, yr + 2] as Pt))} stroke={ink.paper} strokeWidth={w * 0.4} fill="none" opacity={0.6} />
+      {/* torn rivet pop at the kink */}
+      {b > 0.3 && (
+        <path
+          d={`M${P([0, yt - 30])} l6,-22 l5,18 l18,-8 l-10,16 l20,8 l-22,4`}
+          fill="none"
+          stroke={ink.outline}
+          strokeWidth={w * 0.6}
+          strokeLinejoin="round"
+          strokeLinecap="round"
+          opacity={Math.min(1, (b - 0.3) * 3)}
+        />
+      )}
+
+      {train && (
+        <g transform={`translate(${fmt(mid[0])},${fmt(mid[1])}) rotate(${fmt(tilt)})`}>
+          {/* trucks */}
+          {[-carW * 0.32, carW * 0.32].map((wx) => (
+            <g key={wx}>
+              <Plate d={`M${wx - 36},-22 L${wx + 36},-22 L${wx + 30},-6 L${wx - 30},-6 Z`} fill={ink.outline} w={w * 0.6} off={0} />
+              <circle cx={wx - 20} cy={-8} r={11} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.7} />
+              <circle cx={wx + 20} cy={-8} r={11} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.7} />
+            </g>
+          ))}
+          {/* body */}
+          <Plate d={`M${-carW / 2},-24 L${carW / 2},-24 L${carW / 2},-128 L${-carW / 2},-128 Z`} fill={ink.mustard} w={w} off={off} />
+          <path d={`M${carW * 0.15},-26 L${carW / 2 - 2},-26 L${carW / 2 - 2},-126 L${carW * 0.15},-126 Z`} fill="url(#ht-brick)" opacity={0.5} />
+          <Plate d={`M${-carW / 2 - 8},-128 Q0,-150 ${carW / 2 + 8},-128 L${carW / 2 + 8},-138 Q0,-162 ${-carW / 2 - 8},-138 Z`} fill={ink.navy} w={w * 0.9} off={off * 0.5} />
+          <path d={`M${-carW / 2},-44 L${carW / 2},-44`} stroke={ink.outline} strokeWidth={w * 0.6} />
+          {/* windows */}
+          {Array.from({ length: 6 }).map((_, i) => {
+            const wx = -carW / 2 + 22 + i * ((carW - 44) / 6);
+            return <Plate key={i} d={`M${fmt(wx)},-112 L${fmt(wx + 30)},-112 L${fmt(wx + 30)},-70 L${fmt(wx)},-70 Z`} fill={ink.navy2} w={w * 0.6} off={off * 0.3} />;
+          })}
+          {/* end doors */}
+          <path d={`M${-carW / 2 + 4},-30 L${-carW / 2 + 4},-120 M${carW / 2 - 4},-30 L${carW / 2 - 4},-120`} stroke={ink.outline} strokeWidth={w * 0.6} />
+        </g>
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/MolassesTank.tsx src/kit/figures/MolassesTank.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/MolassesTank.tsx	1970-01-01 08:00:00
+++ src/kit/figures/MolassesTank.tsx	2026-12-07 14:48:42
@@ -0,0 +1,337 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, offFor, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { dripPath, Gloss, MolassesDefs, MolassesPlate } from "./molasses";
+
+export type MolassesTankProps = {
+  /** Base centre (ground point under the middle of the tank), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 450 px wide and 490 px tall to the roof vent. */
+  scale?: number;
+  /** 0..1: dark drips ooze from the seams and a little puddle forms at the foot. */
+  leak?: number;
+  /** 0..1: a brown coat (brick + outline overprint) sweeps left to right over the wall, hiding the drips. */
+  paint?: number;
+  /** Draw a paint roller riding the wet edge while 0 < paint < 1. Default true. */
+  roller?: boolean;
+  /**
+   * 0..1: rivets pop one by one up the burst seam (0..0.55), then the wall splits open along it and
+   * molasses gushes from the gap (0.55..1).
+   */
+  burst?: number;
+};
+
+const R = 210;
+const T = -438; // top of the wall
+const B = -58; // bottom of the wall (top of the footing; the footing's front edge touches y = 0)
+const E = 22; // front bulge of the ellipse edges
+/** x of the seam that fails. */
+export const TANK_BURST_SEAM_X = 34;
+/** Tank-local roof apex (useful for placing a gauge or a tag). */
+export const TANK_TOP: [number, number] = [0, T - 92];
+export const TANK_RADIUS = R;
+
+const COURSES = [-134, -210, -286, -362];
+/** y on a front-bulged edge whose ends sit at y0. */
+const curveY = (y0: number, x: number) => {
+  const t = (x + R) / (2 * R);
+  return y0 + 4 * E * t * (1 - t);
+};
+const edge = (y0: number, r = R) => `M${-r},${y0} Q0,${y0 + 2 * E} ${r},${y0}`;
+const WALL = `M${-R},${T} L${-R},${B} Q0,${B + 2 * E} ${R},${B} L${R},${T} Q0,${T + 2 * E} ${-R},${T} Z`;
+
+// Vertical seams per course (bottom course first), staggered like real plate courses.
+const VSEAMS: number[][] = [
+  [-140, -50, 120],
+  [-100, 100, 170],
+  [-150, -40, 130],
+  [-90, 110, 175],
+  [-130, -30, 140],
+];
+const COURSE_EDGES = [B, ...COURSES, T];
+
+// Drips: [x, y on the seam, max length], in reveal order.
+const DRIPS: [number, number, number][] = [
+  [-50, -134, 70],
+  [120, -210, 92],
+  [TANK_BURST_SEAM_X, -286, 84],
+  [-140, -210, 60],
+  [100, -362, 110],
+  [-100, -286, 74],
+  [170, -134, 52],
+  [-30, -362, 96],
+  [140, -286, 64],
+  [-160, -134, 46],
+];
+
+/** The 1919 Purity Distilling molasses tank: a riveted steel cylinder with a shallow cone roof. */
+export const MolassesTank: React.FC<MolassesTankProps> = ({ x, y, scale = 1, leak = 0, paint = 0, roller = true, burst = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("tank");
+  const lk = Math.max(0, Math.min(1, leak));
+  const pt = Math.max(0, Math.min(1, paint));
+  const bs = Math.max(0, Math.min(1, burst));
+
+  const rivR = Math.max(4.2, 2.2 / screen);
+  const rivStep = Math.max(24, 9 / screen);
+  const sw = Math.max(1.4, 2 * Math.sqrt(screen)) / Math.abs(scale);
+
+  // ---- rivets ----
+  const rivets: [number, number][] = [];
+  for (const cy of COURSE_EDGES.slice(1, -1)) {
+    for (let rx = -R + 14; rx <= R - 14; rx += rivStep) rivets.push([rx, curveY(cy, rx) - 6], [rx, curveY(cy, rx) + 6]);
+  }
+  for (let rx = -R + 14; rx <= R - 14; rx += rivStep) rivets.push([rx, curveY(T, rx) + 8]);
+  const vseams: string[] = [];
+  VSEAMS.forEach((xs, i) => {
+    const y0 = COURSE_EDGES[i];
+    const y1 = COURSE_EDGES[i + 1];
+    for (const sx of xs) {
+      const a = curveY(y0, sx);
+      const b = curveY(y1, sx);
+      vseams.push(`M${sx},${fmt(a)} L${sx},${fmt(b)}`);
+      for (let ry = a - 12; ry > b + 6; ry -= rivStep) rivets.push([sx - 5, ry], [sx + 5, ry]);
+    }
+  });
+  // The burst seam runs the full height; its rivets are tracked separately so they can pop.
+  const bx = TANK_BURST_SEAM_X;
+  const seamTop = curveY(T, bx);
+  const seamBot = curveY(B, bx);
+  const seamRivets: [number, number][] = [];
+  for (let ry = seamBot - 14; ry > seamTop + 10; ry -= rivStep * 0.9) seamRivets.push([bx, ry]);
+  const popT = (i: number) => (bs / 0.55) * seamRivets.length - i; // > 0 once rivet i has popped
+  const split = Math.max(0, (bs - 0.55) / 0.45);
+  const gap = split * 140;
+
+  // ---- drips ----
+  const nDrip = Math.ceil(lk * DRIPS.length);
+  const drips = DRIPS.slice(0, nDrip).map(([dx, dy, len], i) => {
+    const grow = Math.max(0, Math.min(1, lk * DRIPS.length - i));
+    const yy = curveY(dy, dx) + 2;
+    const L = Math.max(12, len * (0.35 + 0.65 * lk) * grow);
+    return { d: dripPath(dx, yy, L, 12), dx, yy, L };
+  });
+
+  // ---- paint sweep ----
+  const paintX = -R - 8 + pt * (2 * R + 16);
+  const ragged = (() => {
+    // wet, slightly ragged leading edge
+    let d = `M${-R - 12},${T - 4}`;
+    const n = 12;
+    for (let i = 0; i <= n; i++) {
+      const yy = T - 4 + ((B + 2 * E + 8 - T) * i) / n;
+      d += ` L${fmt(paintX + (i % 2 ? 7 : -5) + Math.sin(i * 1.7) * 4)},${fmt(yy)}`;
+    }
+    return `${d} L${-R - 12},${B + 2 * E + 8} Z`;
+  })();
+
+  // ---- burst gap (a jagged lens, widest low down) ----
+  const gapPath = (() => {
+    if (gap <= 0) return "";
+    const n = 10;
+    const left: string[] = [];
+    const right: string[] = [];
+    for (let i = 0; i <= n; i++) {
+      const t = i / n;
+      const yy = seamTop + (seamBot - seamTop) * t;
+      const half = (gap / 2) * Math.sin(Math.PI * Math.min(1, 0.15 + t * 0.95)) * (0.5 + 0.5 * t) + (i % 2 ? 6 : 0) * split;
+      left.push(`${fmt(bx - half - (i % 3 === 1 ? 7 * split : 0))},${fmt(yy)}`);
+      right.push(`${fmt(bx + half + (i % 3 === 2 ? 8 * split : 0))},${fmt(yy)}`);
+    }
+    return `M${left.join(" L")} L${right.reverse().join(" L")} Z`;
+  })();
+
+  const rivet = ([rx, ry]: [number, number], k: string | number) => (
+    <circle key={k} cx={fmt(rx)} cy={fmt(ry)} r={rivR} fill={ink.paper} stroke={ink.outline} strokeWidth={sw} />
+  );
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <MolassesDefs id={id} screen={screen} />
+      <defs>
+        <clipPath id={`${id}-wall`}>
+          <path d={WALL} />
+        </clipPath>
+        <clipPath id={`${id}-paint`}>
+          <path d={ragged} />
+        </clipPath>
+      </defs>
+
+      {/* concrete footing */}
+      <Plate d={`M${-R - 22},${B - 6} L${R + 22},${B - 6} L${R + 22},${B + 2 * E - 2} Q0,${B + 2 * E + 14} ${-R - 22},${B + 2 * E - 2} Z`} fill={ink.paper} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.5} />
+      {/* outflow pipe and valve, low on the left */}
+      <Plate d={`M${-R - 70},${B - 54} L${-R + 4},${B - 54} L${-R + 4},${B - 30} L${-R - 70},${B - 30} Z`} fill={ink.navy} w={w * 0.8} off={off * 0.5} />
+      <Plate d={`M${-R - 52},${B - 66} L${-R - 36},${B - 66} L${-R - 36},${B - 18} L${-R - 52},${B - 18} Z`} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+
+      {/* wall */}
+      <path d={WALL} fill={ink.navy2} transform={`translate(${off},${off * 0.7})`} />
+      <g clipPath={`url(#${id}-wall)`}>
+        {/* cylinder shading: dark right flank, a pale streak on the left */}
+        <rect x={R * 0.38} y={T - 10} width={R} height={-T + 80} fill="url(#ht-navy)" opacity={0.85} />
+        <rect x={R * 0.72} y={T - 10} width={R} height={-T + 80} fill={ink.navy} opacity={0.55} />
+        {!lod && <rect x={-R * 0.72} y={T - 10} width={R * 0.12} height={-T + 80} fill={ink.paper} opacity={0.14} />}
+        {/* plate seams */}
+        <g stroke={ink.outline} strokeWidth={w * 0.55} fill="none" strokeLinecap="round">
+          {COURSES.map((cy) => (
+            <path key={cy} d={edge(cy)} />
+          ))}
+          {vseams.map((d, i) => (
+            <path key={i} d={d} />
+          ))}
+          <path d={`M${bx},${fmt(seamBot)} L${bx},${fmt(seamTop)}`} />
+        </g>
+        {/* leaking drips */}
+        {drips.map((dr, i) => (
+          <g key={i}>
+            <MolassesPlate d={dr.d} id={id} w={w * 0.55} off={off * 0.4} />
+            {!lod && <path d={`M${dr.dx - 2},${fmt(dr.yy + 4)} L${dr.dx - 2},${fmt(dr.yy + dr.L * 0.6)}`} stroke={ink.mustard} strokeWidth={2.4} strokeLinecap="round" />}
+          </g>
+        ))}
+        {/* the brown coat */}
+        {pt > 0 && (
+          <g clipPath={`url(#${id}-paint)`}>
+            <MolassesPlate d={WALL} id={id} w={0} off={0} stroke={false} />
+            <rect x={-R * 0.62} y={T - 10} width={2 * R} height={-T + 80} fill={ink.outline} opacity={0.28} />
+            <rect x={R * 0.4} y={T - 10} width={R} height={-T + 80} fill={ink.outline} opacity={0.3} />
+            {!lod && (
+              <g stroke={ink.outline} strokeWidth={w * 0.3} opacity={0.5}>
+                {[-170, -110, -40, 30, 100, 160].map((sx) => (
+                  <path key={sx} d={`M${sx},${T + 20} L${sx + 4},${B + 10}`} />
+                ))}
+              </g>
+            )}
+          </g>
+        )}
+        {pt > 0 && pt < 1 && <path d={ragged} fill="none" stroke={ink.outline} strokeWidth={w * 0.45} />}
+      </g>
+      <path d={WALL} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+
+      {/* rivets */}
+      {rivets.map(rivet)}
+      {seamRivets.map((rv, i) => {
+        const t = popT(i);
+        if (t <= 0) return rivet(rv, `s${i}`);
+        return <circle key={`h${i}`} cx={rv[0]} cy={fmt(rv[1])} r={rivR * 0.8} fill={ink.outline} />;
+      })}
+
+      {/* roof */}
+      <Plate d={`M${-R - 8},${T + 2} L-16,${T - 80} L16,${T - 80} L${R + 8},${T + 2} Q0,${T + 2 * E + 4} ${-R - 8},${T + 2} Z`} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.5} />
+      <path d={edge(T + 2, R + 8)} fill="none" stroke={ink.outline} strokeWidth={w * 0.8} />
+      <Plate d={`M-16,${T - 80} L16,${T - 80} L12,${T - 94} L-12,${T - 94} Z`} fill={ink.navy2} w={w * 0.7} off={off * 0.4} />
+      {/* rim railing */}
+      <g stroke={ink.outline} strokeWidth={w * 0.5} strokeLinecap="round" fill="none">
+        <path d={`M${-R - 4},${T - 22} Q0,${T + 2 * E - 22} ${R + 4},${T - 22}`} />
+        {(lod ? [-200, -100, 0, 100, 200] : [-200, -150, -100, -50, 0, 50, 100, 150, 200]).map((px) => (
+          <path key={px} d={`M${px},${fmt(curveY(T, px) - 22)} L${px},${fmt(curveY(T, px))}`} />
+        ))}
+      </g>
+      {/* ladder up the right flank */}
+      <g stroke={ink.outline} strokeWidth={w * 0.55} strokeLinecap="round">
+        <path d={`M${R - 40},${B + 18} L${R - 40},${T + 10} M${R - 18},${B + 14} L${R - 18},${T + 8}`} />
+        {Array.from({ length: lod ? 9 : 17 }).map((_, i) => {
+          const yy = B + 4 - (i + 0.5) * ((B - T) / (lod ? 9 : 17));
+          return <path key={i} d={`M${R - 40},${fmt(yy)} L${R - 18},${fmt(yy - 1)}`} />;
+        })}
+      </g>
+
+      {/* burst: molasses through the split seam, a gush at the foot */}
+      {gap > 0 && (
+        <g>
+          {/* bare steel showing along the torn lips, then the dark void of pouring molasses */}
+          <path d={gapPath} fill="none" stroke={ink.outline} strokeWidth={22 + 2 * w} strokeLinejoin="round" />
+          <path d={gapPath} fill="none" stroke={ink.navy2} strokeWidth={22} strokeLinejoin="round" />
+          <path d={gapPath} fill={ink.outline} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+          <path d={gapPath} fill={ink.brick} opacity={0.35} />
+          {/* crack running on up the seam past the opening */}
+          <path
+            d={`M${bx},${fmt(seamTop + 8)} l-6,18 l8,14 l-7,20 l6,16`}
+            fill="none"
+            stroke={ink.outline}
+            strokeWidth={w * 0.9}
+            strokeLinecap="round"
+            strokeLinejoin="round"
+          />
+          {/* jagged torn steel along both lips */}
+          {[0.2, 0.42, 0.64, 0.86].map((t, i) => {
+            const yy = seamTop + (seamBot - seamTop) * t;
+            const hw = (gap / 2) * (0.55 + 0.45 * t);
+            const s = i % 2 ? 1 : -1;
+            return (
+              <path
+                key={t}
+                d={`M${fmt(bx + s * hw)},${fmt(yy - 22)} L${fmt(bx + s * (hw + 26))},${fmt(yy - 6)} L${fmt(bx + s * hw)},${fmt(yy + 14)} Z`}
+                fill={ink.navy2}
+                stroke={ink.outline}
+                strokeWidth={w * 0.7}
+                strokeLinejoin="round"
+              />
+            );
+          })}
+          {/* torn plate lips peeled outward */}
+          <path d={`M${bx - gap * 0.45},${fmt(seamBot - 40)} l${-14 - split * 20},${10} M${bx + gap * 0.5},${fmt(seamBot - 70)} l${16 + split * 22},${6}`} stroke={ink.outline} strokeWidth={w * 0.8} strokeLinecap="round" />
+          <Gloss d={`M${bx - gap * 0.12},${fmt(seamTop + 70)} Q${bx - gap * 0.2},${fmt((seamTop + seamBot) / 2)} ${bx - gap * 0.16},${fmt(seamBot - 20)}`} width={Math.max(5, gap * 0.09)} />
+          <Gloss d={`M${bx + gap * 0.14},${fmt(seamTop + 120)} Q${bx + gap * 0.2},${fmt((seamTop + seamBot) / 2 + 30)} ${bx + gap * 0.18},${fmt(seamBot - 20)}`} width={Math.max(3, gap * 0.05)} glint={false} />
+          <MolassesPlate
+            d={`M${bx - gap * 0.5},${fmt(seamBot - 30)} Q${bx - gap * 2.2},${fmt(seamBot + 6)} ${bx - gap * 3.4},${B + 2 * E + 14} L${bx + gap * 3.6},${B + 2 * E + 14} Q${bx + gap * 2.4},${fmt(seamBot + 6)} ${bx + gap * 0.5},${fmt(seamBot - 30)} Z`}
+            id={id}
+            w={w * 0.9}
+            off={off * 0.6}
+          />
+          <Gloss d={`M${bx - gap * 1.6},${fmt(seamBot + 10)} Q${bx},${fmt(seamBot - 8)} ${bx + gap * 1.8},${fmt(seamBot + 12)}`} width={Math.max(4, gap * 0.12)} />
+        </g>
+      )}
+
+      {/* popped rivets flying off, with a spark where each one left */}
+      {seamRivets.map((rv, i) => {
+        const t = popT(i);
+        if (t <= 0 || t > 1.6) return null;
+        const s = i % 2 ? 1 : -1;
+        const px = rv[0] + s * (40 + (i % 3) * 18) * t;
+        const py = rv[1] - 54 * t + 40 * t * t;
+        return (
+          <g key={`f${i}`} opacity={Math.max(0, 1 - t / 1.6)}>
+            {t < 0.6 && (
+              <path
+                d={`M${rv[0]},${fmt(rv[1] - 16)} L${rv[0] + 4},${fmt(rv[1] - 4)} L${rv[0] + 16},${fmt(rv[1])} L${rv[0] + 4},${fmt(rv[1] + 4)} L${rv[0]},${fmt(rv[1] + 16)} L${rv[0] - 4},${fmt(rv[1] + 4)} L${rv[0] - 16},${fmt(rv[1])} L${rv[0] - 4},${fmt(rv[1] - 4)} Z`}
+                fill={ink.mustard}
+                stroke={ink.outline}
+                strokeWidth={w * 0.4}
+                strokeLinejoin="round"
+              />
+            )}
+            <circle cx={fmt(px)} cy={fmt(py)} r={rivR * 1.2} fill={ink.paper} stroke={ink.outline} strokeWidth={sw * 1.2} />
+            <path d={`M${fmt(px - s * 10)},${fmt(py + 6)} L${fmt(px - s * 28)},${fmt(py + 14)}`} stroke={ink.outline} strokeWidth={w * 0.4} strokeLinecap="round" />
+          </g>
+        );
+      })}
+
+      {/* leak puddle at the foot */}
+      {lk > 0.3 && gap <= 0 && (
+        <g>
+          <MolassesPlate
+            d={`M${-90 - lk * 60},${B + 2 * E + 10} Q${-40},${B + 2 * E - 2} ${40},${B + 2 * E + 2} Q${90 + lk * 50},${B + 2 * E + 4} ${100 + lk * 60},${B + 2 * E + 12} Q0,${B + 2 * E + 22} ${-90 - lk * 60},${B + 2 * E + 10} Z`}
+            id={id}
+            w={w * 0.6}
+            off={off * 0.4}
+          />
+          <Gloss d={`M${-40},${B + 2 * E + 8} Q0,${B + 2 * E + 4} ${50},${B + 2 * E + 8}`} width={3.4} glint={false} />
+        </g>
+      )}
+
+      {/* paint roller on the wet edge: a vertical roller, wire frame, long wooden pole */}
+      {roller && pt > 0 && pt < 1 && (
+        <g transform={`translate(${fmt(paintX)},${T + 190})`}>
+          <path d="M6,-62 L44,-62 L44,70 L120,240" stroke={ink.outline} strokeWidth={w * 1.1} fill="none" strokeLinecap="round" strokeLinejoin="round" />
+          <path d="M44,70 L120,240" stroke={ink.outline} strokeWidth={22 + 2 * w} strokeLinecap="round" />
+          <path d="M44,70 L120,240" stroke={ink.khaki} strokeWidth={22} strokeLinecap="round" />
+          <MolassesPlate d="M-22,-56 Q-22,-66 -12,-66 L14,-66 Q24,-66 24,-56 L24,56 Q24,66 14,66 L-12,66 Q-22,66 -22,56 Z" id={id} w={w * 0.9} off={off * 0.5} />
+          <path d="M-10,-52 L-10,52" stroke={ink.mustard} strokeWidth={5} strokeLinecap="round" />
+        </g>
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/MolassesWave.tsx src/kit/figures/MolassesWave.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/MolassesWave.tsx	1970-01-01 08:00:00
+++ src/kit/figures/MolassesWave.tsx	2026-12-07 14:47:51
@@ -0,0 +1,213 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, offFor, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { Gloss, MolassesDefs, MolassesPlate } from "./molasses";
+
+export type MolassesWaveProps = {
+  /** Ground point under the middle of the wave body, in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 850 px long; the crest is 520 px high at height 1. */
+  scale?: number;
+  /** 0..1: the crest rolls from a steep peak (0) into a heavy, plunging curl (1). Flow streaks drift with it. */
+  progress?: number;
+  /** Height multiplier for the crest (stretches the wave vertically only). Default 1. */
+  height?: number;
+  /** Direction of travel. Default "right". */
+  facing?: "left" | "right";
+};
+
+/** Wave-local crest height at height 1, and the front toe x at progress 0 / 1 (facing right). */
+export const WAVE_CREST = 520;
+export const WAVE_TOE: [number, number] = [330, 380];
+
+type K = [number, number];
+// Two keyframes of the same path structure: M a Q b c Q d e C f g h Q i j Q k l Q m n Z
+// (y in units of the crest height). 0 = steep peak, 1 = plunging curl.
+const KA: K[] = [
+  [-470, 0],
+  [-300, -0.22], [-160, -0.6],
+  [-50, -0.98], [60, -1.0],
+  [150, -1.0], [214, -0.93], [232, -0.82],
+  [228, -0.75], [206, -0.78],
+  [182, -0.62], [198, -0.34],
+  [220, -0.05], [320, 0],
+];
+const KB: K[] = [
+  [-470, 0],
+  [-300, -0.28], [-140, -0.66],
+  [-20, -1.04], [130, -1.02],
+  [300, -1.0], [410, -0.8], [372, -0.5],
+  [344, -0.34], [300, -0.48],
+  [240, -0.64], [228, -0.34],
+  [244, -0.05], [380, 0],
+];
+
+// Globs flung ahead of the lip: [dx from tip, dy (crest units), r, phase].
+const GLOBS: [number, number, number, number][] = [
+  [40, 0.02, 15, 0.0],
+  [78, 0.16, 10, 0.35],
+  [22, 0.26, 12, 0.7],
+  [100, 0.34, 8, 0.15],
+  [60, 0.44, 11, 0.55],
+];
+
+/** A wall of molasses in poster style: glossy, dark, heavy, curling forward. */
+export const MolassesWave: React.FC<MolassesWaveProps> = ({ x, y, scale = 1, progress = 0, height = 1, facing = "right" }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("wave");
+  const dir = facing === "left" ? -1 : 1;
+  const p = Math.max(0, Math.min(1, progress));
+  const ease = p * p * (3 - 2 * p);
+  const H = WAVE_CREST * height;
+  const k = KA.map((a, i): K => [a[0] + (KB[i][0] - a[0]) * ease, (a[1] + (KB[i][1] - a[1]) * ease) * H]);
+  const P = (i: number, dx = 0, dy = 0) => `${fmt(k[i][0] + dx)},${fmt(k[i][1] + dy)}`;
+  const body = `M${P(0)} Q${P(1)} ${P(2)} Q${P(3)} ${P(4)} C${P(5)} ${P(6)} ${P(7)} Q${P(8)} ${P(9)} Q${P(10)} ${P(11)} Q${P(12)} ${P(13)} Z`;
+  const tip = k[7];
+  const crest = k[4];
+
+  // Highlight bands riding just inside the back of the crest.
+  const g1 = `M${P(2, 6, 26)} Q${P(3, 4, 22)} ${P(4, 0, 20)} C${P(5, -10, 22)} ${P(6, -22, 20)} ${P(7, -20, 2)}`;
+  const g2 = `M${P(1, 30, 30)} Q${fmt(k[2][0] - 20)},${fmt(k[2][1] + 70)} ${fmt(crest[0] - 30)},${fmt(crest[1] + 66)}`;
+
+  // Flow streaks: arcs that slide up the back slope as the wave rolls (seamless loop on progress).
+  const streaks: string[] = [];
+  const nS = lod ? 4 : 7;
+  for (let i = 0; i < nS; i++) {
+    const f = (((i / nS + p * 1.5) % 1) + 1) % 1; // 0 at the foot, 1 at the crest
+    const sx = -400 + f * (crest[0] + 340);
+    const sy = -H * (0.08 + f * 0.78);
+    const len = 70 + 40 * Math.sin(i * 2.1);
+    streaks.push(`M${fmt(sx - len)},${fmt(sy + len * 0.55)} Q${fmt(sx - len * 0.2)},${fmt(sy - 4)} ${fmt(sx + len * 0.6)},${fmt(sy - len * 0.25)}`);
+  }
+
+  // Amber edge: the thin lip lets a little light through.
+  const lipLens = `M${P(4, -20, 30)} C${P(5, -8, 26)} ${P(6, -16, 22)} ${P(7, -8, -4)} Q${P(8, -4, -6)} ${P(9, 2, -10)} Q${fmt((tip[0] + crest[0]) / 2)},${fmt(crest[1] + H * 0.26)} ${P(4, -20, 30)} Z`;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <MolassesDefs id={id} screen={screen} />
+      <defs>
+        <clipPath id={`${id}-body`}>
+          <path d={body} />
+        </clipPath>
+      </defs>
+
+      <MolassesPlate d={body} id={id} w={w * 1.1} off={off} />
+      <g clipPath={`url(#${id}-body)`}>
+        {/* shadowed front face under the curl */}
+        <path d={`M${P(9)} Q${P(10)} ${P(11)} Q${P(12)} ${P(13)} L${fmt(k[13][0] - 120)},0 Q${fmt(k[11][0] - 90)},${fmt(k[11][1])} ${fmt(k[9][0] - 60)},${fmt(k[9][1] + 10)} Z`} fill={ink.outline} opacity={0.5} />
+        {/* translucent amber lip */}
+        <path d={lipLens} fill={ink.brick} opacity={0.9} />
+        <path d={lipLens} fill={`url(#${id}-molLite)`} />
+        {/* flow streaks */}
+        <g fill="none" strokeLinecap="round">
+          {streaks.map((d, i) => (
+            <path key={`o${i}`} d={d} stroke={ink.outline} strokeWidth={w * 0.55} />
+          ))}
+          {!lod &&
+            streaks.map((d, i) => (i % 2 ? <path key={`m${i}`} d={d} stroke={ink.mustard} strokeWidth={w * 0.4} transform="translate(6,-10)" opacity={0.85} /> : null))}
+        </g>
+        {/* glossy highlights */}
+        <Gloss d={g1} width={Math.max(14, 7 / screen)} />
+        <Gloss d={g2} width={Math.max(6, 3.4 / screen)} glint={false} opacity={0.9} />
+        {/* foot of the wave: a darker churn line */}
+        <path d={`M-470,-14 Q-200,-30 ${fmt(k[13][0] - 40)},-12`} stroke={ink.outline} strokeWidth={w * 0.6} fill="none" opacity={0.7} />
+      </g>
+      <path d={body} fill="none" stroke={ink.outline} strokeWidth={w * 1.1} strokeLinejoin="round" />
+      {/* glint on the very lip */}
+      <path d={`M${P(6, -26, 6)} Q${P(7, -10, -14)} ${P(7, -2, 10)}`} stroke={ink.paper} strokeWidth={Math.max(4, 2.4 / screen)} fill="none" strokeLinecap="round" />
+
+      {/* viscous strands hanging off the lip */}
+      {[0, 1].map((i) => {
+        const sx = tip[0] - 8 - i * 26;
+        const sy = tip[1] - 4 - i * 10;
+        const len = H * (0.14 + 0.12 * ease) * (i ? 0.6 : 1) * (0.85 + 0.15 * Math.sin(p * Math.PI * 4 + i));
+        const r = 11 - i * 3;
+        const st = r * 0.45;
+        const by = sy + len;
+        const d = `M${fmt(sx - st * 2)},${fmt(sy)} Q${fmt(sx - st)},${fmt(sy + len * 0.5)} ${fmt(sx - st * 0.9)},${fmt(by - r * 0.9)} A${r},${r} 0 1,0 ${fmt(sx + st * 0.9)},${fmt(by - r * 0.9)} Q${fmt(sx + st)},${fmt(sy + len * 0.5)} ${fmt(sx + st * 2)},${fmt(sy)} Z`;
+        return (
+          <g key={`s${i}`}>
+            <MolassesPlate d={d} id={id} w={w * 0.6} off={off * 0.4} />
+            <path d={`M${fmt(sx - 2)},${fmt(sy + 6)} L${fmt(sx - 2)},${fmt(by - r)}`} stroke={ink.mustard} strokeWidth={3} strokeLinecap="round" />
+          </g>
+        );
+      })}
+      {/* globs flung ahead of the lip */}
+      {GLOBS.map(([dx, dy, r, ph], i) => {
+        const t = (((p * 2 + ph) % 1) + 1) % 1;
+        const gx = tip[0] + dx + t * 50;
+        const gy = tip[1] + dy * H + t * t * 90;
+        const rr = r * (1 + 0.6 * ease) * (1 - t * 0.4);
+        const d = `M${fmt(gx)},${fmt(gy - rr * 1.5)} Q${fmt(gx + rr)},${fmt(gy - rr * 0.2)} ${fmt(gx + rr)},${fmt(gy + rr * 0.3)} A${fmt(rr)},${fmt(rr)} 0 1,1 ${fmt(gx - rr)},${fmt(gy + rr * 0.3)} Q${fmt(gx - rr)},${fmt(gy - rr * 0.2)} ${fmt(gx)},${fmt(gy - rr * 1.5)} Z`;
+        return (
+          <g key={i}>
+            <MolassesPlate d={d} id={id} w={w * 0.6} off={off * 0.4} />
+            <circle cx={fmt(gx - rr * 0.35)} cy={fmt(gy)} r={fmt(rr * 0.28)} fill={ink.mustard} />
+          </g>
+        );
+      })}
+    </g>
+  );
+};
+
+export type MolassesPoolProps = {
+  /** Centre of the pool's bottom edge (street level), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** Width of the pool, in parent units. */
+  width: number;
+  /** Depth: the still surface sits this many parent units above y. */
+  level: number;
+  /** Optional slow drift of the glints, 0..1 loop. */
+  phase?: number;
+};
+
+/** A still, flooded street: a flat sheet of dark molasses with long glossy reflections. */
+export const MolassesPool: React.FC<MolassesPoolProps> = ({ x, y, width, level, phase = 0 }) => {
+  const screen = useScreenScale(1);
+  const w = strokeFor(screen, 1);
+  const off = offFor(screen, 1);
+  const id = useFigureId("pool");
+  const x0 = x - width / 2;
+  const x1 = x + width / 2;
+  const top = y - level;
+  // a gently uneven top edge: thick liquid, barely moving
+  const n = Math.max(4, Math.round(width / 120));
+  let edgeD = `M${fmt(x0)},${fmt(top + 3)}`;
+  for (let i = 1; i <= n; i++) {
+    const xa = x0 + (width * (i - 0.5)) / n;
+    const xb = x0 + (width * i) / n;
+    edgeD += ` Q${fmt(xa)},${fmt(top + (i % 2 ? -3 : 4))} ${fmt(xb)},${fmt(top + (i % 3 ? 1 : -2))}`;
+  }
+  const d = `${edgeD} L${fmt(x1)},${fmt(y)} L${fmt(x0)},${fmt(y)} Z`;
+  const rows = Math.max(1, Math.floor(level / 26));
+  const glints: React.ReactNode[] = [];
+  for (let r = 0; r < rows + 1; r++) {
+    const yy = top + 10 + r * 24;
+    if (yy > y - 6) break;
+    const cnt = Math.max(2, Math.round(width / 260));
+    for (let i = 0; i < cnt; i++) {
+      const f = (((i / cnt + r * 0.37 + phase) % 1) + 1) % 1;
+      const gx = x0 + 30 + f * (width - 60);
+      const len = 40 + ((i * 53 + r * 31) % 70);
+      glints.push(
+        <path key={`${r}-${i}`} d={`M${fmt(gx - len / 2)},${fmt(yy)} L${fmt(gx + len / 2)},${fmt(yy)}`} stroke={ink.mustard} strokeWidth={r === 0 ? 5 : 3.2} strokeLinecap="round" opacity={r === 0 ? 1 : 0.75} />,
+      );
+    }
+  }
+  return (
+    <g>
+      <MolassesDefs id={id} screen={screen} />
+      <MolassesPlate d={d} id={id} w={w * 0.8} off={off * 0.5} />
+      {/* long glossy line along the surface */}
+      <path d={edgeD} transform="translate(0,6)" stroke={ink.mustard} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.9} strokeDasharray={`${width * 0.18} ${width * 0.07}`} />
+      {glints}
+      <path d={edgeD} transform="translate(0,6)" stroke={ink.paper} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeDasharray={`14 ${width * 0.2}`} opacity={0.9} />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/Rescuer.tsx src/kit/figures/Rescuer.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/Rescuer.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Rescuer.tsx	2026-12-07 14:44:07
@@ -0,0 +1,233 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+import { Arm, ArmSpec, lerp, Shoe } from "./human";
+import { HairSides, HeadShape, ik, MedFace, Neck } from "./medieval";
+
+export type RescuerVariant = "firefighter" | "sailor";
+export type RescuerPose = "stand" | "wade" | "pullRope";
+
+export type RescuerProps = {
+  /** Foot centre (ground point under the hips), in the parent SVG's units. For "wade", put a MolassesPool in front at knee height. */
+  x: number;
+  y: number;
+  /** 1 = about 330 px tall to the hat top. */
+  scale?: number;
+  /** Direction he works toward (lantern / rope end). Default "right". */
+  facing?: "left" | "right";
+  /** "firefighter": leather helmet, rubber slicker, lantern. "sailor": white cap, navy peacoat, coiled rope. */
+  variant?: RescuerVariant;
+  pose?: RescuerPose;
+  /** 0..1 loop phase: slow wading steps, or the heave of a rope pull. Use (frame / 48) % 1. */
+  phase?: number;
+  /** "pullRope": how far the rope runs out ahead of his front hand, in local units. Default 300. */
+  ropeLength?: number;
+};
+
+const HIP_Y = -150;
+const SH_Y = -242;
+const SH_X = 38;
+const HEAD: Pt = [0, -284];
+const RX = 28;
+const RY = 31;
+const THIGH = 76;
+const SHIN = 76;
+/** Knee height above the ground at scale 1: the depth a "wade" pool should reach. */
+export const RESCUER_KNEE_Y = -74;
+
+type Spec = { lean: number; footB: Pt; footF: Pt; hipDrop: number; armB: ArmSpec; armF: ArmSpec };
+
+const spec = (pose: RescuerPose, phase: number): Spec => {
+  const a = phase * Math.PI * 2;
+  const SB: Pt = [-SH_X + 10, SH_Y];
+  const SF: Pt = [SH_X - 10, SH_Y];
+  if (pose === "wade") {
+    // slow, high, effortful steps: one knee hauled up at a time
+    const s = Math.sin(a);
+    return {
+      lean: 9,
+      hipDrop: 6,
+      footF: [34 + 18 * s, -Math.max(0, s) * 46],
+      footB: [-30 - 14 * s, -Math.max(0, -s) * 40],
+      armB: { elbow: [SB[0] - 34, SB[1] + 40], hand: [SB[0] - 50, SB[1] + 72 - 10 * s], shape: "open" },
+      armF: { elbow: [SF[0] + 34, SF[1] + 30], hand: [SF[0] + 70, SF[1] + 24 + 6 * s], shape: "grip", handDeg: 0 },
+    };
+  }
+  if (pose === "pullRope") {
+    const heave = (1 - Math.cos(a)) / 2; // 0 reach → 1 hauled back
+    return {
+      lean: -10 - 10 * heave,
+      hipDrop: 14 + 8 * heave,
+      footF: [58, 0],
+      footB: [-46, 0],
+      armB: { elbow: [SB[0] + 18, SB[1] + 60], hand: [SB[0] + 62 - 18 * heave, SB[1] + 52], shape: "grip", handDeg: 0 },
+      armF: { elbow: [SF[0] + 30, SF[1] + 48], hand: [SF[0] + 84 - 22 * heave, SF[1] + 44], shape: "grip", handDeg: 0 },
+    };
+  }
+  return {
+    lean: 0,
+    hipDrop: 0,
+    footF: [16, 0],
+    footB: [-16, 0],
+    armB: { elbow: [SB[0] - 12, SB[1] + 48], hand: [SB[0] - 8, SB[1] + 94], shape: "fist" },
+    armF: { elbow: [SF[0] + 14, SF[1] + 46], hand: [SF[0] + 18, SF[1] + 90], shape: "grip", handDeg: 90 },
+  };
+};
+
+const Helmet: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
+  <g>
+    {/* long back brim, crown, front shield */}
+    <Plate d="M-78,0 Q-52,-22 -28,-20 L32,-20 Q46,-18 46,-8 Q14,-12 -12,-10 Q-46,-8 -78,0 Z" fill={ink.navy} w={w} off={off * 0.5} />
+    <Plate d="M-28,-16 Q-32,-58 0,-60 Q32,-58 28,-16 Z" fill={ink.navy} w={w} off={off * 0.5} ht="ht-navy" htOpacity={0.4} />
+    {!lod && <path d="M-12,-58 Q-16,-36 -14,-18 M10,-58 Q14,-36 12,-18" stroke={ink.outline} strokeWidth={w * 0.5} fill="none" />}
+    <Plate d="M14,-64 L38,-60 L40,-34 Q30,-22 18,-28 Z" fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
+    {!lod && <circle cx={28} cy={-44} r={5} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.4} />}
+    {!lod && <path d="M-18,-48 Q-6,-56 6,-56" stroke={ink.paper} strokeWidth={3} fill="none" opacity={0.5} strokeLinecap="round" />}
+  </g>
+);
+
+const SailorCap: React.FC<{ w: number; off: number }> = ({ w, off }) => (
+  <g>
+    <Plate d="M-26,-16 Q-24,-48 0,-48 Q24,-48 26,-16 Z" fill={ink.paper} w={w} off={off * 0.5} />
+    <Plate d="M-31,-12 Q0,-24 31,-12 L29,-22 Q0,-34 -29,-22 Z" fill={ink.paper} w={w * 0.9} off={off * 0.4} />
+  </g>
+);
+
+/** A 1919 rescuer: a Boston firefighter in slicker and leather helmet, or a navy sailor in a peacoat. */
+export const Rescuer: React.FC<RescuerProps> = ({ x, y, scale = 1, facing = "right", variant = "firefighter", pose = "stand", phase = 0, ropeLength = 300 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = facing === "left" ? -1 : 1;
+  const ff = variant === "firefighter";
+  const sp = spec(pose, phase);
+  const hipY = HIP_Y + sp.hipDrop;
+  const coat = ff ? ink.navy : ink.navy;
+  const coatHt = "ht-navy";
+  const trousers = ff ? ink.navy2 : ink.navy;
+
+  const hipF: Pt = [10, hipY];
+  const hipB: Pt = [-10, hipY];
+  const ank = (f: Pt): Pt => [f[0] - 2, f[1] - 14];
+  const kneeF = ik(hipF, ank(sp.footF), THIGH, SHIN, -1);
+  const kneeB = ik(hipB, ank(sp.footB), THIGH, SHIN, -1);
+  const leg = (hip: Pt, knee: Pt, f: Pt, color: string) => {
+    const a = ank(f);
+    const bootTop = lerp(knee, a, -0.05);
+    return (
+      <g>
+        <Limb d={`M${fmt(hip[0])},${fmt(hip[1])} L${fmt(knee[0])},${fmt(knee[1])} L${fmt(a[0])},${fmt(a[1])}`} width={27} color={color} w={w} off={off} />
+        {/* tall rubber boot to the knee */}
+        <Limb d={`M${fmt(bootTop[0])},${fmt(bootTop[1])} L${fmt(a[0])},${fmt(a[1])}`} width={32} color={ink.outline} w={w * 0.6} off={0} />
+        {!lod && <path d={`M${fmt(bootTop[0] - 15)},${fmt(bootTop[1])} L${fmt(bootTop[0] + 15)},${fmt(bootTop[1])}`} stroke={ink.paper} strokeWidth={2.4} opacity={0.5} />}
+        <Shoe f={f} t={1} kind="boot" w={w} off={off} />
+      </g>
+    );
+  };
+
+  const SB: Pt = [-SH_X + 10, SH_Y + sp.hipDrop];
+  const SF: Pt = [SH_X - 10, SH_Y + sp.hipDrop];
+  const shift = (a: ArmSpec): ArmSpec => ({ ...a, elbow: [a.elbow[0], a.elbow[1] + sp.hipDrop], hand: [a.hand[0], a.hand[1] + sp.hipDrop] });
+  const armB = shift(sp.armB);
+  const armF = shift(sp.armF);
+  const armNode = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={26} color={coat} w={w} off={off} ht={coatHt} cuff={ff ? ink.navy2 : null} handR={12} />;
+
+  const top = SH_Y + sp.hipDrop - 6;
+  const hem = ff ? -62 : -112;
+  const coatD = ff
+    ? `M-42,${top} L42,${top} Q54,${top + 60} 50,${hipY} L56,${hem} L-56,${hem} L-50,${hipY} Q-54,${top + 60} -42,${top} Z`
+    : `M-42,${top} L42,${top} Q52,${top + 60} 48,${hipY} L50,${hem} L-50,${hem} L-48,${hipY} Q-52,${top + 60} -42,${top} Z`;
+  const headY = HEAD[1] + sp.hipDrop;
+  const upper = `rotate(${sp.lean} 0 ${hipY})`;
+  const lantern = ff && pose !== "pullRope";
+  const ropeHand = armF.hand;
+
+  // lantern hanging from the front hand
+  const lanternNode = lantern ? (
+    <g transform={`translate(${fmt(ropeHand[0])},${fmt(ropeHand[1])}) rotate(${-sp.lean})`}>
+      <path d="M-10,4 Q0,-10 10,4" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" />
+      <Plate d="M-14,8 L14,8 L12,14 L-12,14 Z" fill={ink.outline} w={w * 0.5} off={0} />
+      <Plate d="M-13,14 L13,14 L15,50 L-15,50 Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+      {!lod && <path d="M0,14 L0,50 M-14,32 L14,32" stroke={ink.outline} strokeWidth={w * 0.4} />}
+      {!lod && <circle cx={0} cy={34} r={5} fill={ink.paper} />}
+      <Plate d="M-17,50 L17,50 L17,58 L-17,58 Z" fill={ink.outline} w={w * 0.5} off={0} />
+      {/* glow */}
+      <circle cx={0} cy={32} r={34} fill="url(#ht-mustard)" opacity={0.6} />
+    </g>
+  ) : null;
+
+  // rope out ahead of the hands
+  const ropeNode =
+    pose === "pullRope" ? (
+      (() => {
+        const hb = armB.hand;
+        const hf = armF.hand;
+        const end: Pt = [hf[0] + ropeLength, hf[1] + 24];
+        const tail: Pt = [hb[0] - 40, 0 - sp.hipDrop + 40];
+        const d = `M${fmt(tail[0])},${fmt(tail[1])} Q${fmt(hb[0] - 50)},${fmt(hb[1] + 30)} ${fmt(hb[0])},${fmt(hb[1])} L${fmt(hf[0])},${fmt(hf[1])} L${fmt(end[0])},${fmt(end[1])}`;
+        return (
+          <g>
+            <path d={d} stroke={ink.outline} strokeWidth={9 + 2 * w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
+            <path d={d} stroke={ink.khaki} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
+            {!lod && <path d={d} stroke={ink.outline} strokeWidth={9} fill="none" strokeDasharray="2 9" opacity={0.6} />}
+          </g>
+        );
+      })()
+    ) : null;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {leg(hipB, kneeB, sp.footB, ff ? ink.navy : ink.navy2)}
+      {pose !== "pullRope" && <g transform={upper}>{armNode(SB, armB)}</g>}
+      {leg(hipF, kneeF, sp.footF, trousers)}
+      <g transform={upper}>
+        <Neck headY={headY} ry={RY} collarY={top + 6} hw={14} w={w} off={off} />
+        <Plate d={coatD} fill={coat} w={w} off={off} ht={coatHt} htOpacity={ff ? 0.55 : 0.35} />
+        {ff ? (
+          <g>
+            {/* slicker clasps and a gloss streak on the rubber */}
+            {[top + 40, top + 76, top + 112, top + 148].map((cy) => (
+              <Plate key={cy} d={`M-4,${cy - 5} L14,${cy - 5} L14,${cy + 5} L-4,${cy + 5} Z`} fill={ink.mustard} w={w * 0.5} off={0} />
+            ))}
+            <path d={`M2,${top + 4} L2,${hem}`} stroke={ink.outline} strokeWidth={w * 0.6} />
+            {!lod && <path d={`M-30,${top + 20} Q-38,${top + 100} -34,${hem - 10}`} stroke={ink.paper} strokeWidth={4} fill="none" opacity={0.35} strokeLinecap="round" />}
+            <path d={`M-22,${top} L0,${top + 26} L22,${top} L22,${top - 10} L-22,${top - 10} Z`} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
+          </g>
+        ) : (
+          <g>
+            {/* peacoat: wide lapels, two rows of buttons */}
+            <path d={`M-24,${top} L0,${top + 50} L24,${top} L36,${top + 26} L10,${top + 58} L-10,${top + 58} L-36,${top + 26} Z`} fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
+            <path d={`M-12,${top} L0,${top + 28} L12,${top} Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.4} />
+            {!lod &&
+              [top + 74, top + 100, top + 126].map((by) => (
+                <g key={by}>
+                  <circle cx={-14} cy={by} r={4} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.35} />
+                  <circle cx={18} cy={by} r={4} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.35} />
+                </g>
+              ))}
+            {/* coil of rope across the chest (not while pulling) */}
+            {pose !== "pullRope" && (
+              <g>
+                <ellipse cx={-6} cy={top + 72} rx={46} ry={62} transform={`rotate(-28 -6 ${top + 72})`} fill="none" stroke={ink.outline} strokeWidth={13 + 2 * w} />
+                <ellipse cx={-6} cy={top + 72} rx={46} ry={62} transform={`rotate(-28 -6 ${top + 72})`} fill="none" stroke={ink.khaki} strokeWidth={13} />
+                {!lod && <ellipse cx={-6} cy={top + 72} rx={46} ry={62} transform={`rotate(-28 -6 ${top + 72})`} fill="none" stroke={ink.outline} strokeWidth={13} strokeDasharray="2 9" opacity={0.6} />}
+              </g>
+            )}
+          </g>
+        )}
+        <g transform={`translate(${HEAD[0]},${headY})`}>
+          <HeadShape rx={RX} ry={RY} w={w} off={off} />
+          <HairSides rx={RX} w={w} />
+          {!lod ? <MedFace ex={pose === "pullRope" ? "strain" : pose === "wade" ? "stern" : "neutral"} w={w} lod={lod} rx={RX} sweat={false} /> : <circle cx={15} cy={0} r={4} fill={ink.outline} />}
+          {ff && !lod && <path d={`M-14,16 Q0,12 14,16 Q8,20 0,18 Q-8,20 -14,16Z`} fill={ink.outline} />}
+          {ff ? <Helmet w={w} off={off} lod={lod} /> : <SailorCap w={w} off={off} />}
+        </g>
+        {ropeNode}
+        {pose === "pullRope" && armNode(SB, armB)}
+        {armNode(SF, armF)}
+        {lanternNode}
+      </g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/molasses.tsx src/kit/figures/molasses.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/kit/figures/molasses.tsx	1970-01-01 08:00:00
+++ src/kit/figures/molasses.tsx	2026-12-07 14:37:23
@@ -0,0 +1,71 @@
+import React from "react";
+import { ink } from "../palette";
+
+/**
+ * Molasses ink for Ep 4. There is no brown ink in the palette, so molasses is printed the way a
+ * risograph would fake it: a brick plate with a dense outline-ink halftone overprinted on top, which
+ * reads as a dark red-brown. Mustard is the glossy amber highlight; paper is the hard specular glint.
+ *
+ * The dot pattern is registered per figure (ids from useFigureId), sized in *screen pixels* so the
+ * screen texture stays the same at any figure scale. Nothing here touches the shared HalftoneDefs.
+ */
+
+/** Dot spacing on screen, in px. Two dots per cell (centre + corner) for a dense overprint. */
+const SP_PX = 7;
+
+/**
+ * Registers `${id}-mol` (the dense outline overprint) and `${id}-molLite` (a lighter overprint
+ * for the glossy face nearer the highlight). `screen` is the figure's screen scale.
+ */
+export const MolassesDefs: React.FC<{ id: string; screen: number }> = ({ id, screen }) => {
+  const sp = SP_PX / Math.max(0.05, screen);
+  const cell = (pid: string, r: number) => (
+    <pattern id={pid} width={sp} height={sp} patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
+      <circle cx={sp / 2} cy={sp / 2} r={r * sp} fill={ink.outline} />
+      <circle cx={0} cy={0} r={r * sp} fill={ink.outline} />
+      <circle cx={sp} cy={0} r={r * sp} fill={ink.outline} />
+      <circle cx={0} cy={sp} r={r * sp} fill={ink.outline} />
+      <circle cx={sp} cy={sp} r={r * sp} fill={ink.outline} />
+    </pattern>
+  );
+  return (
+    <defs>
+      {cell(`${id}-mol`, 0.36)}
+      {cell(`${id}-molLite`, 0.24)}
+    </defs>
+  );
+};
+
+/** A molasses plate: brick + dense outline overprint, slightly off register, with an inked edge. */
+export const MolassesPlate: React.FC<{
+  d: string;
+  id: string;
+  w: number;
+  off: number;
+  lite?: boolean;
+  stroke?: boolean;
+  fillRule?: "evenodd" | "nonzero";
+}> = ({ d, id, w, off, lite, stroke = true, fillRule = "nonzero" }) => (
+  <g>
+    <g transform={`translate(${off},${off * 0.7})`}>
+      <path d={d} fill={ink.brick} fillRule={fillRule} />
+      <path d={d} fill={`url(#${id}-${lite ? "molLite" : "mol"})`} fillRule={fillRule} />
+    </g>
+    {stroke && <path d={d} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" fillRule={fillRule} />}
+  </g>
+);
+
+/** A glossy highlight stroke: mustard band with a thin paper glint riding on it. */
+export const Gloss: React.FC<{ d: string; width: number; glint?: boolean; opacity?: number }> = ({ d, width, glint = true, opacity = 1 }) => (
+  <g opacity={opacity}>
+    <path d={d} stroke={ink.mustard} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round" />
+    {glint && <path d={d} stroke={ink.paper} strokeWidth={width * 0.32} fill="none" strokeLinecap="round" strokeDasharray={`${width * 3} ${width * 5}`} />}
+  </g>
+);
+
+/** A hanging drip: a thin stem with a fat round bead at the bottom. Top at (x, y), length len. */
+export const dripPath = (x: number, y: number, len: number, r: number) => {
+  const stem = r * 0.45;
+  const by = y + len;
+  return `M${x - stem * 1.6},${y} Q${x - stem},${y + len * 0.5} ${x - stem * 0.9},${by - r * 0.9} A${r},${r} 0 1,0 ${x + stem * 0.9},${by - r * 0.9} Q${x + stem},${y + len * 0.5} ${x + stem * 1.6},${y} Z`;
+};
--- docs/superpowers/sdd-ep04/snap/base1/package.json	2026-12-07 14:35:44
+++ package.json	2026-12-07 14:46:08
@@ -11,6 +11,7 @@
     "still:cast": "remotion still src/index.ts CastSheet docs/screenshots/cast-sheet.png",
     "still:cast02": "remotion still src/index.ts CastSheetEp02 docs/screenshots/cast-sheet-ep02.png",
     "still:cast03": "remotion still src/index.ts CastSheetEp03 docs/screenshots/cast-sheet-ep03.png",
+    "still:cast04": "remotion still src/index.ts CastSheetEp04 docs/screenshots/cast-sheet-ep04.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
```
