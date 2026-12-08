```diff
diff --color -ruN docs/superpowers/sdd-ep09/snap/base1/src/CastSheetEp09.tsx src/CastSheetEp09.tsx
--- docs/superpowers/sdd-ep09/snap/base1/src/CastSheetEp09.tsx	1970-01-01 08:00:00
+++ src/CastSheetEp09.tsx	2026-12-07 17:44:17
@@ -0,0 +1,112 @@
+import React from "react";
+import { Paper } from "./kit/Paper";
+import { HalftoneDefs } from "./kit/Halftone";
+import { SafeAreaGuide } from "./kit/SafeAreaGuide";
+import { bodyFont, titleFont } from "./kit/fonts";
+import { ink } from "./kit/palette";
+import { Onoda, OnodaPose } from "./kit/figures/Onoda";
+import { Suzuki } from "./kit/figures/Suzuki";
+import { Taniguchi } from "./kit/figures/Taniguchi";
+import { Hut, JungleLayer, Leaflet, Newspaper, OrdersCard, PhilippinesMap, ShoreMemorial, Sword } from "./kit/figures/JungleProps";
+
+const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; color?: string }> = ({ x, y, children, size = 20, color = ink.outline }) => (
+  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={color}>
+    {children}
+  </text>
+);
+
+const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
+  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
+);
+
+const R1 = 500;
+const R1B = 780;
+const R1C = 1050;
+const R2 = 1410;
+const R3 = 1830;
+
+const POSES: OnodaPose[] = ["salute", "watch", "read", "crumple", "stand", "shake", "handOver"];
+const AGES = [0, 0.33, 0.66, 1];
+
+/** Ep 9 design-review sheet: Hiroo Onoda, Lubang Island, 1944–1974. */
+export const CastSheetEp09: React.FC = () => {
+  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
+  return (
+    <Paper>
+      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
+        <HalftoneDefs />
+        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
+          CAST SHEET
+        </text>
+        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
+          WEIRD HISTORY · EP09
+        </text>
+
+        {/* Row 1: Onoda ageing 1944 → 1974 */}
+        <Ground x0={50} x1={1030} y={R1} />
+        {AGES.map((a, i) => (
+          <g key={a}>
+            <Onoda x={col(i, 4) - 10} y={R1} scale={0.9} age={a} pose="stand" />
+            <Label x={col(i, 4)} y={R1 + 30}>AGE {a.toFixed(2)} · {Math.round(1944 + a * 30)}</Label>
+          </g>
+        ))}
+
+        {/* Row 1b/1c: every pose at age 0 and age 1 */}
+        {[0, 1].map((a, ri) => {
+          const gy = ri === 0 ? R1B : R1C;
+          return (
+            <g key={a}>
+              <Ground x0={50} x1={1030} y={gy} />
+              {POSES.map((p, i) => {
+                const cx = 96 + i * 136 - (p === "handOver" || p === "read" ? 20 : 0);
+                return (
+                  <g key={p}>
+                    <Onoda x={cx} y={gy} scale={0.56} age={a} pose={p} phase={0.25} />
+                    <Label x={96 + i * 136} y={gy + 26} size={15}>
+                      {p.toUpperCase()} · {a}
+                    </Label>
+                  </g>
+                );
+              })}
+            </g>
+          );
+        })}
+
+        {/* Row 2: Suzuki, Taniguchi, the hut, the jungle layers */}
+        <Ground x0={50} x1={1030} y={R2} />
+        <Suzuki x={95} y={R2} scale={0.72} pose="walk" phase={0.2} />
+        <Label x={95} y={R2 + 30} size={14}>SUZUKI · WALK</Label>
+        <Suzuki x={220} y={R2} scale={0.72} pose="stand" />
+        <Label x={220} y={R2 + 30} size={14}>SUZUKI · STAND</Label>
+        <Taniguchi x={342} y={R2} scale={0.72} pose="read" />
+        <Label x={350} y={R2 + 30} size={13}>TANIGUCHI · READ</Label>
+        <Taniguchi x={482} y={R2} scale={0.72} pose="stand" />
+        <Label x={492} y={R2 + 30} size={13}>TANIGUCHI · STAND</Label>
+        <Hut x={655} y={R2} scale={0.5} fire={0.3} />
+        <Label x={685} y={R2 + 30} size={16}>HUT · FIRE</Label>
+        <JungleLayer x={895} y={R2 - 150} width={300} depth={1} sway={0.2} scale={0.5} seed={3} />
+        <JungleLayer x={895} y={R2 - 80} width={300} depth={0.5} sway={0.2} scale={0.5} seed={5} />
+        <JungleLayer x={895} y={R2} width={300} depth={0} sway={0.2} scale={0.5} seed={1} />
+        <Label x={895} y={R2 + 30} size={16}>JUNGLE · DEPTH 1 / .5 / 0</Label>
+
+        {/* Row 3: map, newspaper, orders card, leaflets, memorial, sword */}
+        <Ground x0={50} x1={1030} y={R3} />
+        <PhilippinesMap x={160} y={R3 - 150} scale={0.4} highlight={1} />
+        <Label x={160} y={R3 + 30} size={16}>MAP · LUBANG</Label>
+        <Newspaper x={355} y={R3 - 130} scale={0.42} headline="WAR ENDS" rot={-4} />
+        <Label x={355} y={R3 + 30} size={16}>NEWSPAPER</Label>
+        <OrdersCard x={540} y={R3 - 230} scale={0.5} rot={3} />
+        <Label x={540} y={R3 - 160} size={16}>ORDERS CARD</Label>
+        <Leaflet x={490} y={R3 - 70} scale={0.55} rot={-14} />
+        <Leaflet x={545} y={R3 - 60} scale={0.55} rot={8} />
+        <Leaflet x={600} y={R3 - 80} scale={0.55} rot={22} />
+        <Label x={545} y={R3 + 30} size={16}>LEAFLETS</Label>
+        <ShoreMemorial x={790} y={R3 - 120} width={280} flicker={0.3} />
+        <Label x={790} y={R3 - 90} size={16}>SHORE MEMORIAL</Label>
+        <Sword x={790} y={R3 - 30} scale={0.75} rot={-4} />
+        <Label x={790} y={R3 + 30} size={16}>SWORD</Label>
+      </svg>
+      <SafeAreaGuide />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep09/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep09/snap/base1/src/Root.tsx	2026-12-07 17:30:06
+++ src/Root.tsx	2026-12-07 17:37:53
@@ -10,6 +10,7 @@
 import { CastSheetEp06 } from "./CastSheetEp06";
 import { CastSheetEp07 } from "./CastSheetEp07";
 import { CastSheetEp08 } from "./CastSheetEp08";
+import { CastSheetEp09 } from "./CastSheetEp09";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 import { Ep02 } from "./episodes/ep02/Ep02";
@@ -38,6 +39,7 @@
       <Still id="CastSheetEp06" component={CastSheetEp06} width={1080} height={1920} />
       <Still id="CastSheetEp07" component={CastSheetEp07} width={1080} height={1920} />
       <Still id="CastSheetEp08" component={CastSheetEp08} width={1080} height={1920} />
+      <Still id="CastSheetEp09" component={CastSheetEp09} width={1080} height={1920} />
       <Composition
         id="Ep01"
         component={Ep01}
diff --color -ruN docs/superpowers/sdd-ep09/snap/base1/src/kit/figures/JungleProps.tsx src/kit/figures/JungleProps.tsx
--- docs/superpowers/sdd-ep09/snap/base1/src/kit/figures/JungleProps.tsx	1970-01-01 08:00:00
+++ src/kit/figures/JungleProps.tsx	2026-12-07 17:41:01
@@ -0,0 +1,537 @@
+import React from "react";
+import { ink } from "../palette";
+import { bodyFont, titleFont } from "../fonts";
+import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { P } from "./medieval";
+
+/**
+ * Ep 9 (Hiroo Onoda, Lubang Island, 1944–1974) props: jungle layers, leaflets, the hut and fire, the Philippines
+ * map, the 1945 newspaper, the orders card, the shore memorial (candles and flowers, no figures) and the sword.
+ * Built on shared.tsx; nothing here is used by Ep 1–8.
+ *
+ * Every prop is drawn in local units and placed with translate(x,y) scale(scale); outline widths go through
+ * strokeFor / useScreenScale so they stay correct inside a scaled parent (ParentScale).
+ */
+
+const useInk = (scale: number) => {
+  const screen = useScreenScale(scale);
+  return { screen, w: strokeFor(screen, Math.abs(scale)), off: offFor(screen, Math.abs(scale)), lod: screen < 0.35 };
+};
+
+const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
+/** Deterministic pseudo-random in 0..1 for index i (stable across frames). */
+const rnd = (i: number, salt = 0) => {
+  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
+  return s - Math.floor(s);
+};
+
+// ===================================================================================== JungleLayer
+
+export type JungleLayerProps = {
+  /** Centre of the layer's base line. */
+  x: number;
+  y: number;
+  /** Total width in px (at scale 1). */
+  width: number;
+  /**
+   * 0 = nearest (navy, tallest, biggest leaves), 0.5 = middle (navy2), 1 = farthest (khaki, shorter, smaller).
+   * Stack three layers far → near for the jungle.
+   */
+  depth?: number;
+  /** Wind phase 0..1 (loop). Each leaf rocks a few degrees about its base. Use (frame / 90) % 1. */
+  sway?: number;
+  scale?: number;
+  /** Seed so two layers of the same depth don't repeat. */
+  seed?: number;
+};
+
+/** A broad tropical leaf pointing up from (0,0) to (0,-len). */
+const leafD = (len: number, wid: number) =>
+  `M0,0 Q${fmt(wid)},${fmt(-len * 0.35)} ${fmt(wid * 0.55)},${fmt(-len * 0.75)} Q${fmt(wid * 0.2)},${fmt(-len * 0.95)} 0,${fmt(-len)} Q${fmt(-wid * 0.2)},${fmt(-len * 0.95)} ${fmt(-wid * 0.55)},${fmt(-len * 0.75)} Q${fmt(-wid)},${fmt(-len * 0.35)} 0,0Z`;
+
+export const JungleLayer: React.FC<JungleLayerProps> = ({ x, y, width, depth = 0, sway = 0, scale = 1, seed = 0 }) => {
+  const { w, off, lod } = useInk(scale);
+  const d = clamp01(depth);
+  const fill = d < 0.34 ? ink.navy : d < 0.67 ? ink.navy2 : ink.khaki;
+  const ht = d < 0.67 ? "ht-navy" : "ht-khaki";
+  const size = 1 - d * 0.35;
+  const H = 380 * size;
+  const half = width / 2;
+  const a = sway * Math.PI * 2;
+  const clip = useFigureId("jungle");
+
+  // canopy mass: a scalloped band across the full width
+  const bump = 70 * size;
+  const n = Math.max(2, Math.ceil(width / bump));
+  const step = width / n;
+  let mass = `M${fmt(-half)},6 L${fmt(-half)},${fmt(-H * 0.36)}`;
+  for (let i = 0; i < n; i++) {
+    const x1 = -half + (i + 1) * step;
+    const top = -H * (0.4 + rnd(i, seed + 1) * 0.14);
+    mass += ` Q${fmt(x1 - step / 2)},${fmt(top - step * 0.55)} ${fmt(x1)},${fmt(-H * 0.36 + rnd(i, seed + 2) * 10)}`;
+  }
+  mass += ` L${fmt(half)},6Z`;
+
+  // leaves rising out of the mass
+  const leafStep = 46 * size;
+  const count = Math.max(3, Math.floor(width / leafStep));
+  const leaves = Array.from({ length: count }, (_, i) => {
+    const lx = -half + ((i + 0.5) * width) / count + (rnd(i, seed + 3) - 0.5) * leafStep * 0.6;
+    const len = H * (0.42 + rnd(i, seed + 4) * 0.42);
+    const wid = len * (0.22 + rnd(i, seed + 5) * 0.12);
+    const base = -H * (0.18 + rnd(i, seed + 6) * 0.14);
+    const tilt = (rnd(i, seed + 7) - 0.5) * 70 + Math.sin(a + i * 1.7) * 4;
+    return { lx, len, wid, base, tilt, i };
+  });
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <defs>
+        <clipPath id={clip}>
+          <rect x={-half - 2} y={-H * 1.4} width={width + 4} height={H * 1.4 + 20} />
+        </clipPath>
+      </defs>
+      <g clipPath={`url(#${clip})`}>
+        {leaves
+          .filter((l) => l.i % 2 === 1)
+          .map((l) => (
+            <g key={`b${l.i}`} transform={`translate(${fmt(l.lx)},${fmt(l.base)}) rotate(${fmt(l.tilt * 1.2)})`}>
+              <Plate d={leafD(l.len * 0.9, l.wid)} fill={fill} w={w} off={off} ht={ht} htOpacity={0.45} />
+              {!lod && <path d={`M0,0 L0,${fmt(-l.len * 0.82)}`} stroke={ink.outline} strokeWidth={w * 0.4} opacity={0.7} />}
+            </g>
+          ))}
+        <Plate d={mass} fill={fill} w={w} off={off} ht={ht} htOpacity={0.7} />
+        {leaves
+          .filter((l) => l.i % 2 === 0)
+          .map((l) => (
+            <g key={`f${l.i}`} transform={`translate(${fmt(l.lx)},${fmt(l.base * 0.6)}) rotate(${fmt(l.tilt)})`}>
+              <Plate d={leafD(l.len, l.wid)} fill={fill} w={w} off={off} ht={ht} htOpacity={0.3} />
+              {!lod && (
+                <g stroke={ink.outline} strokeWidth={w * 0.4} fill="none" opacity={0.7} strokeLinecap="round">
+                  <path d={`M0,0 L0,${fmt(-l.len * 0.9)}`} />
+                  {[0.3, 0.5, 0.7].map((t) => (
+                    <path key={t} d={`M0,${fmt(-l.len * t)} L${fmt(l.wid * 0.5)},${fmt(-l.len * (t + 0.1))} M0,${fmt(-l.len * t)} L${fmt(-l.wid * 0.5)},${fmt(-l.len * (t + 0.1))}`} />
+                  ))}
+                </g>
+              )}
+            </g>
+          ))}
+      </g>
+    </g>
+  );
+};
+
+// ===================================================================================== Leaflet
+
+export type LeafletProps = { x: number; y: number; scale?: number; /** degrees */ rot?: number };
+
+/** A small paper leaflet (centre x,y): a heading bar and illegible lines of type. About 90 × 120 local. */
+export const Leaflet: React.FC<LeafletProps> = ({ x, y, scale = 1, rot = 0 }) => {
+  const { w, off, lod } = useInk(scale);
+  return (
+    <g transform={`translate(${x},${y}) rotate(${fmt(rot)}) scale(${scale})`}>
+      <Plate d="M-45,-60 L45,-60 L45,44 L31,60 L-45,60Z" fill={ink.paper} w={w} off={off} />
+      <path d="M45,44 L31,44 L31,60" fill="none" stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
+      <rect x={-32} y={-46} width={64} height={14} fill={ink.brick} />
+      {!lod && (
+        <g stroke={ink.outline} strokeWidth={4} strokeLinecap="round" opacity={0.7}>
+          {[-18, -4, 10, 24].map((ly, i) => (
+            <path key={ly} d={`M-32,${ly} L${i % 2 ? 22 : 32},${ly}`} />
+          ))}
+          <path d="M-32,38 L4,38" />
+        </g>
+      )}
+    </g>
+  );
+};
+
+// ===================================================================================== Hut
+
+export type HutProps = {
+  /** Centre of the hut's ground line. The hut is about 340 wide × 260 tall local; the fire sits out front at +x. */
+  x: number;
+  y: number;
+  scale?: number;
+  /** false hides the fire; true shows it still; a number is the flicker phase 0..1 (loop, e.g. (frame / 12) % 1). */
+  fire?: boolean | number;
+};
+
+/** Flames on a ring of stones, base centre (0,0). `t` is flicker phase. */
+const Fire: React.FC<{ t: number; w: number; off: number; lod: boolean }> = ({ t, w, off, lod }) => {
+  const a = t * Math.PI * 2;
+  const f1 = 1 + Math.sin(a) * 0.12;
+  const f2 = 1 + Math.sin(a + 2.1) * 0.15;
+  const flame = (h: number, wd: number, lean: number) =>
+    `M${-wd},0 Q${fmt(-wd * 1.1)},${fmt(-h * 0.45)} ${fmt(lean)},${fmt(-h)} Q${fmt(wd * 1.1)},${fmt(-h * 0.45)} ${wd},0Z`;
+  return (
+    <g>
+      <circle cx={0} cy={-30} r={64} fill={ink.mustard} opacity={0.18} />
+      <Limb d="M-38,-6 L34,-16" width={10} color={ink.brick} w={w * 0.7} off={off * 0.4} ht="ht-brick" />
+      <Limb d="M-30,-16 L38,-4" width={10} color={ink.brick} w={w * 0.7} off={off * 0.4} ht="ht-brick" />
+      <Plate d={flame(78 * f1, 26, Math.sin(a) * 6)} fill={ink.brick} w={w * 0.8} off={off * 0.5} />
+      <Plate d={flame(52 * f2, 16, Math.sin(a + 1) * 5)} fill={ink.mustard} w={w * 0.6} off={0} />
+      {!lod && <path d={flame(24 * f1, 7, 0)} fill={ink.paper} />}
+      {[-44, -22, 0, 22, 44].map((sx, i) => (
+        <Plate key={sx} d={ell(sx, -2 + (i % 2) * 2, 13, 9)} fill={ink.navy2} w={w * 0.7} off={off * 0.4} ht="ht-navy" htOpacity={0.4} />
+      ))}
+    </g>
+  );
+};
+
+export const Hut: React.FC<HutProps> = ({ x, y, scale = 1, fire = true }) => {
+  const { w, off, lod } = useInk(scale);
+  const k = ink.outline;
+  const t = typeof fire === "number" ? fire : 0;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {/* back wall of woven palm: khaki with a lattice */}
+      <Plate d="M-150,0 L-150,-150 L90,-176 L90,0Z" fill={ink.khaki} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+      {!lod && (
+        <g stroke={k} strokeWidth={w * 0.35} opacity={0.5}>
+          {[-120, -80, -40, 0, 40].map((lx) => (
+            <path key={lx} d={`M${lx},0 L${lx + 30},${fmt(-150 - (lx + 150) * 0.1)}`} />
+          ))}
+          {[-30, -70, -110].map((ly) => (
+            <path key={ly} d={`M-150,${ly} L90,${ly - 18}`} />
+          ))}
+        </g>
+      )}
+      {/* dark doorway */}
+      <Plate d="M-40,0 L-40,-104 L20,-110 L20,0Z" fill={ink.navy} w={w * 0.8} off={0} />
+      {/* bamboo posts */}
+      {[-156, 96].map((px) => (
+        <Limb key={px} d={`M${px},4 L${px},${px < 0 ? -168 : -196}`} width={12} color={ink.khaki} w={w * 0.8} off={off * 0.4} />
+      ))}
+      {/* thatched lean-to roof */}
+      <Plate d="M-196,-148 L132,-214 L150,-168 L-180,-112Z" fill={ink.mustard} w={w} off={off} ht="ht-khaki" htOpacity={0.7} />
+      {!lod && (
+        <g stroke={k} strokeWidth={w * 0.4} opacity={0.6} strokeLinecap="round">
+          {Array.from({ length: 12 }, (_, i) => {
+            const u = i / 11;
+            const xa = -190 + u * 330;
+            const ya = -144 - u * 64;
+            return <path key={i} d={`M${fmt(xa)},${fmt(ya)} L${fmt(xa + 8)},${fmt(ya + 40)}`} />;
+          })}
+        </g>
+      )}
+      {/* fringe of straw along the eave */}
+      <path d="M-180,-112 L-170,-100 L-160,-114 L-148,-102 L-136,-118 L-124,-104 L-112,-120" fill="none" stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
+      {fire !== false && (
+        <g transform="translate(186,0)">
+          <Fire t={t} w={w} off={off} lod={lod} />
+        </g>
+      )}
+    </g>
+  );
+};
+
+// ===================================================================================== PhilippinesMap
+
+/** Lubang Island on the map, map-local (centre of the card is 0,0). */
+export const MAP_LUBANG: Pt = [-118, -38];
+/** Card size, local units. */
+export const MAP_SIZE: Pt = [520, 700];
+
+export type PhilippinesMapProps = {
+  /** Centre of the map card (520 × 700 local). */
+  x: number;
+  y: number;
+  scale?: number;
+  /** 0..1: draws a brick circle round Lubang (0 = none, 1 = closed ring + the LUBANG label). */
+  highlight?: number;
+};
+
+// Simplified poster outlines, map-local (card spans x -260..260, y -350..350).
+const ISLANDS: string[] = [
+  // Luzon with the Bicol peninsula
+  "M-60,-300 L-20,-312 L10,-296 L14,-250 L0,-214 L24,-180 L10,-150 L30,-120 L70,-110 L118,-86 L150,-54 L140,-34 L104,-50 L80,-70 L50,-60 L30,-80 L0,-60 L-30,-74 L-60,-60 L-78,-90 L-66,-130 L-86,-170 L-74,-220 L-80,-262Z",
+  // Mindoro
+  "M-96,-12 L-64,-24 L-40,-6 L-36,30 L-56,62 L-84,58 L-98,24Z",
+  // Lubang (small)
+  "M-128,-44 L-110,-46 L-106,-34 L-124,-30Z",
+  // Palawan
+  "M-108,58 L-94,72 L-136,150 L-184,224 L-218,270 L-240,258 L-214,206 L-166,134Z",
+  // Panay
+  "M-20,40 L22,34 L30,60 L2,90 L-24,76Z",
+  // Negros
+  "M36,70 L54,74 L58,120 L44,170 L26,160 L34,118Z",
+  // Cebu
+  "M70,64 L80,66 L84,120 L74,158 L66,150 L68,104Z",
+  // Bohol
+  "M92,148 L120,144 L124,166 L96,170Z",
+  // Samar
+  "M120,0 L168,-4 L176,40 L150,70 L120,60Z",
+  // Leyte
+  "M112,74 L136,72 L140,120 L120,138 L106,112Z",
+  // Mindanao
+  "M40,210 L90,190 L140,188 L170,170 L206,180 L220,230 L210,290 L180,320 L150,296 L120,316 L84,300 L60,270 L20,276 L4,246Z",
+];
+
+export const PhilippinesMap: React.FC<PhilippinesMapProps> = ({ x, y, scale = 1, highlight = 0 }) => {
+  const { w, off, lod } = useInk(scale);
+  const k = ink.outline;
+  const h = clamp01(highlight);
+  const R = 34;
+  const circ = 2 * Math.PI * R;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <Plate d="M-260,-350 L260,-350 L260,350 L-260,350Z" fill={ink.paper} w={w} off={off} ht="ht-navy" htOpacity={0.22} />
+      <rect x={-244} y={-334} width={488} height={668} fill="none" stroke={ink.navy} strokeWidth={w * 0.6} />
+      {/* faint graticule */}
+      {!lod && (
+        <g stroke={ink.navy} strokeWidth={w * 0.25} opacity={0.35}>
+          {[-150, 0, 150].map((gx) => (
+            <path key={gx} d={`M${gx},-334 L${gx},334`} />
+          ))}
+          {[-200, -50, 100, 250].map((gy) => (
+            <path key={gy} d={`M-244,${gy} L244,${gy}`} />
+          ))}
+        </g>
+      )}
+      {ISLANDS.map((d, i) => (
+        <Plate key={i} d={d} fill={ink.khaki} w={i === 2 ? w * 0.6 : w * 0.85} off={off * 0.6} ht="ht-khaki" htOpacity={0.5} />
+      ))}
+      {h > 0 && (
+        <g>
+          <circle
+            cx={MAP_LUBANG[0]}
+            cy={MAP_LUBANG[1]}
+            r={R}
+            fill="none"
+            stroke={ink.brick}
+            strokeWidth={Math.max(w * 1.2, 6)}
+            strokeLinecap="round"
+            strokeDasharray={`${fmt(circ * h)} ${fmt(circ)}`}
+            transform={`rotate(-110 ${MAP_LUBANG[0]} ${MAP_LUBANG[1]})`}
+          />
+          {h > 0.6 && (
+            <text
+              x={MAP_LUBANG[0] - 42}
+              y={MAP_LUBANG[1] - 44}
+              fontFamily={bodyFont}
+              fontWeight={700}
+              fontSize={30}
+              letterSpacing={2}
+              fill={ink.brick}
+              textAnchor="middle"
+              opacity={clamp01((h - 0.6) / 0.3)}
+            >
+              LUBANG
+            </text>
+          )}
+        </g>
+      )}
+      {/* compass tick */}
+      <g transform="translate(200,-286)">
+        <path d="M0,-26 L9,6 L0,0 L-9,6Z" fill={ink.navy} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
+        <text x={0} y={30} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} fill={ink.navy}>
+          N
+        </text>
+      </g>
+    </g>
+  );
+};
+
+// ===================================================================================== Newspaper
+
+export type NewspaperProps = {
+  /** Centre of the sheet (360 × 480 local). */
+  x: number;
+  y: number;
+  scale?: number;
+  headline?: string;
+  /** degrees */
+  rot?: number;
+};
+
+export const Newspaper: React.FC<NewspaperProps> = ({ x, y, scale = 1, headline = "WAR ENDS", rot = 0 }) => {
+  const { w, off, lod } = useInk(scale);
+  const k = ink.outline;
+  const size = headline.length > 10 ? 80 : 104;
+  return (
+    <g transform={`translate(${x},${y}) rotate(${fmt(rot)}) scale(${scale})`}>
+      <Plate d="M-180,-240 L180,-240 L176,240 L-182,236Z" fill={ink.paper} w={w} off={off} />
+      <text x={0} y={-190} textAnchor="middle" fontFamily={titleFont} fontSize={44} letterSpacing={3} fill={k}>
+        THE DAILY NEWS
+      </text>
+      <path d="M-160,-176 L160,-176 M-160,-168 L160,-168" stroke={k} strokeWidth={w * 0.4} />
+      <text x={0} y={-150} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={18} letterSpacing={2} fill={k}>
+        AUGUST 1945 · EXTRA
+      </text>
+      <text x={0} y={-50} textAnchor="middle" fontFamily={titleFont} fontSize={size} fill={ink.brick}>
+        {headline}
+      </text>
+      <rect x={-160} y={-20} width={150} height={120} fill="url(#ht-navy)" stroke={k} strokeWidth={w * 0.4} />
+      {!lod && (
+        <g stroke={k} strokeWidth={5} strokeLinecap="round" opacity={0.6}>
+          {Array.from({ length: 6 }, (_, i) => (
+            <path key={`r${i}`} d={`M10,${-12 + i * 22} L${i % 3 === 2 ? 120 : 160},${-12 + i * 22}`} />
+          ))}
+          {Array.from({ length: 5 }, (_, i) => (
+            <g key={`b${i}`}>
+              <path d={`M-160,${126 + i * 22} L${i % 2 ? -30 : -10},${126 + i * 22}`} />
+              <path d={`M10,${126 + i * 22} L${i % 2 ? 130 : 160},${126 + i * 22}`} />
+            </g>
+          ))}
+        </g>
+      )}
+    </g>
+  );
+};
+
+// ===================================================================================== OrdersCard
+
+export type OrdersCardProps = {
+  /** Centre of the card (300 × 200 local). */
+  x: number;
+  y: number;
+  scale?: number;
+  /** degrees */
+  rot?: number;
+  /** Wax seal on the card (default true). */
+  sealed?: boolean;
+};
+
+export const OrdersCard: React.FC<OrdersCardProps> = ({ x, y, scale = 1, rot = 0, sealed = true }) => {
+  const { w, off, lod } = useInk(scale);
+  const k = ink.outline;
+  return (
+    <g transform={`translate(${x},${y}) rotate(${fmt(rot)}) scale(${scale})`}>
+      <Plate d="M-150,-100 L150,-100 L150,100 L-150,100Z" fill={ink.paper} w={w} off={off} />
+      <rect x={-136} y={-86} width={272} height={172} fill="none" stroke={ink.navy} strokeWidth={w * 0.5} />
+      <text x={0} y={-44} textAnchor="middle" fontFamily={titleFont} fontSize={44} letterSpacing={6} fill={ink.navy}>
+        ORDERS
+      </text>
+      {!lod && (
+        <g stroke={k} strokeWidth={5} strokeLinecap="round" opacity={0.6}>
+          <path d="M-110,-6 L110,-6" />
+          <path d="M-110,18 L90,18" />
+          <path d="M-110,42 L40,42" />
+        </g>
+      )}
+      {sealed && (
+        <g transform="translate(104,58)">
+          <Plate d="M0,-30 Q14,-30 22,-20 Q34,-14 30,0 Q34,16 20,22 Q12,32 0,30 Q-14,32 -22,22 Q-32,14 -28,0 Q-32,-16 -20,-22 Q-12,-32 0,-30Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-brick" htOpacity={0.5} />
+          <circle r={14} fill="none" stroke={ink.paper} strokeWidth={3} opacity={0.6} />
+        </g>
+      )}
+    </g>
+  );
+};
+
+// ===================================================================================== ShoreMemorial
+
+export type ShoreMemorialProps = {
+  /** Centre of the row's base line on the shore. */
+  x: number;
+  y: number;
+  /** Row width in px. A candle or a bunch of flowers every ~56 px. */
+  width: number;
+  /** 0..1 loop for the candle flames, gentle. Use (frame / 40) % 1. */
+  flicker?: number;
+  scale?: number;
+};
+
+/**
+ * Beat 7 only: a quiet row of small candles (paper, mustard flames with a soft glow) and flowers along the shore.
+ * No figures, no weapons. Deliberately small and still.
+ */
+export const ShoreMemorial: React.FC<ShoreMemorialProps> = ({ x, y, width, flicker = 0, scale = 1 }) => {
+  const { w, off, lod } = useInk(scale);
+  const n = Math.max(3, Math.round(width / 56));
+  const a = flicker * Math.PI * 2;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {Array.from({ length: n }, (_, i) => {
+        const cx = -width / 2 + ((i + 0.5) * width) / n;
+        const candle = i % 2 === 0;
+        if (candle) {
+          const fh = 22 * (1 + Math.sin(a + i * 1.9) * 0.1);
+          const lean = Math.sin(a * 1 + i) * 1.6;
+          const ch = 30 + rnd(i, 9) * 14;
+          return (
+            <g key={i} transform={`translate(${fmt(cx)},0)`}>
+              <circle cx={0} cy={-ch - 10} r={26} fill={ink.mustard} opacity={0.22} />
+              <Plate d={`M-8,0 L-8,${fmt(-ch)} L8,${fmt(-ch)} L8,0Z`} fill={ink.paper} w={w * 0.7} off={off * 0.4} />
+              <path d={`M0,${fmt(-ch)} L0,${fmt(-ch - 5)}`} stroke={ink.outline} strokeWidth={2} />
+              <Plate
+                d={`M-6,${fmt(-ch - 4)} Q-7,${fmt(-ch - fh * 0.5)} ${fmt(lean)},${fmt(-ch - fh)} Q7,${fmt(-ch - fh * 0.5)} 6,${fmt(-ch - 4)}Z`}
+                fill={ink.mustard}
+                w={w * 0.5}
+                off={0}
+              />
+            </g>
+          );
+        }
+        const petals = [ink.brick, ink.paper, ink.mustard];
+        return (
+          <g key={i} transform={`translate(${fmt(cx)},0)`}>
+            {[-8, 0, 9].map((sx, j) => {
+              const top: Pt = [sx * 1.6, -38 - j * 6 - rnd(i, j) * 8];
+              return (
+                <g key={sx}>
+                  <path d={`M${sx * 0.3},0 Q${sx},${fmt(top[1] * 0.5)} ${P(top)}`} stroke={ink.khaki} strokeWidth={4} fill="none" />
+                  <path d={`M${sx * 0.3},0 Q${sx},${fmt(top[1] * 0.5)} ${P(top)}`} stroke={ink.outline} strokeWidth={1.4} fill="none" opacity={0.6} />
+                  {[0, 72, 144, 216, 288].map((pa) => (
+                    <circle
+                      key={pa}
+                      cx={fmt(top[0] + Math.cos((pa * Math.PI) / 180) * 5)}
+                      cy={fmt(top[1] + Math.sin((pa * Math.PI) / 180) * 5)}
+                      r={4.6}
+                      fill={petals[(i + j) % 3]}
+                      stroke={ink.outline}
+                      strokeWidth={w * 0.3}
+                    />
+                  ))}
+                  <circle cx={top[0]} cy={top[1]} r={2.6} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.25} />
+                </g>
+              );
+            })}
+            {!lod && <path d="M-12,0 Q0,-6 12,0" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" />}
+          </g>
+        );
+      })}
+    </g>
+  );
+};
+
+// ===================================================================================== Sword
+
+/** Overall sword length, local units, hilt end at x = -150, scabbard tip at x = +150. */
+export const SWORD_LEN = 300;
+
+/**
+ * An officer's sword in its scabbard, lying along +x, centred on (0,0) in the caller's units.
+ * Used standalone by <Sword> and by Onoda's "handOver" pose (pass the caller's w/off).
+ */
+export const SwordShape: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => {
+  const k = ink.outline;
+  return (
+    <g>
+      {/* scabbard: gently curved, navy with a mustard chape and mouth */}
+      <Plate d="M-82,-9 Q30,-15 150,-8 Q156,0 148,7 Q30,3 -82,9Z" fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+      <Plate d="M124,-9 Q150,-9 154,-1 Q150,7 124,6Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+      <Plate d="M-86,-11 L-70,-11 L-70,11 L-86,11Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+      {!lod && <path d="M-40,-9 L-40,8 M10,-11 L10,6" stroke={ink.mustard} strokeWidth={w * 0.6} />}
+      {/* tsuba (guard) */}
+      <Plate d={ell(-92, 0, 6, 18)} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+      {/* wrapped hilt with a diamond pattern and a pommel cap */}
+      <Plate d="M-150,-9 L-98,-9 L-98,9 L-150,9Z" fill={ink.khaki} w={w * 0.8} off={off * 0.4} ht="ht-brick" htOpacity={0.35} />
+      {!lod && (
+        <path d="M-146,-9 L-136,9 L-126,-9 L-116,9 L-106,-9 M-146,9 L-136,-9 L-126,9 L-116,-9 L-106,9" stroke={k} strokeWidth={w * 0.35} fill="none" />
+      )}
+      <Plate d="M-158,-8 L-148,-10 L-148,10 L-158,8Z" fill={ink.mustard} w={w * 0.6} off={0} />
+    </g>
+  );
+};
+
+export type SwordProps = { x: number; y: number; scale?: number; /** degrees */ rot?: number };
+
+export const Sword: React.FC<SwordProps> = ({ x, y, scale = 1, rot = 0 }) => {
+  const { w, off, lod } = useInk(scale);
+  return (
+    <g transform={`translate(${x},${y}) rotate(${fmt(rot)}) scale(${scale})`}>
+      <SwordShape w={w} off={off} lod={lod} />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep09/snap/base1/src/kit/figures/Onoda.tsx src/kit/figures/Onoda.tsx
--- docs/superpowers/sdd-ep09/snap/base1/src/kit/figures/Onoda.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Onoda.tsx	2026-12-07 17:44:17
@@ -0,0 +1,381 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { lerp, Shoe } from "./human";
+import { MedExpression, P } from "./medieval";
+import { Sleeve } from "./napoleonic";
+import { armTo, dirOf, Facing, Head1859, legRig, LegPts, Neck1859, RIG } from "./pigwar";
+import { SwordShape } from "./JungleProps";
+
+/**
+ * Ep 9: Hiroo Onoda (Lubang Island, 1944–1974), on the Londoner / 1859 rig (feet y = 0, scale 1 ≈ 300 px to the
+ * crown; the cap stands a little taller).
+ *
+ * Drawn plainly and with dignity: the kit's standard dot-eye face, no exaggerated features. Khaki field uniform
+ * (tunic with four pockets, standing collar with a small brick tab, dark belt with two pouches), breeches with
+ * puttees, soft field cap with a short visor and a small mustard star.
+ *
+ * `age` 0..1 is the passing of 29 years:
+ * - the khaki fades: a paper halftone overprint whose dots grow with age;
+ * - paper patches with stitched edges appear one by one (chest, knee, elbow, belly, cap, other knee, shoulder);
+ * - the tunic hem frays (age > 0.55);
+ * - the hair greys (black → paper with fine dark dots).
+ *
+ * The rifle is only ever slung on the back, held upright at his side, or absent (handOver). Never aimed.
+ */
+
+const { HIP_Y, SH_Y, SH_X, HEAD_Y } = RIG;
+
+export type OnodaPose = "salute" | "watch" | "read" | "crumple" | "stand" | "shake" | "handOver";
+
+export type OnodaProps = {
+  /** Foot centre. */
+  x: number;
+  y: number;
+  scale?: number;
+  facing?: Facing;
+  /** 0 = 1944 (crisp uniform, black hair) … 1 = 1974 (faded, patched, grey). */
+  age?: number;
+  /**
+   * "salute" (right hand to the cap, rifle slung); "watch" (shading his eyes, rifle upright at his side);
+   * "read" (orders card held in both hands, head bowed to it); "crumple" (a crumpled leaflet in his fist, frowning);
+   * "stand" (at ease, rifle upright at his side); "shake" (rifle upright, head shaking "no": drive with `phase`);
+   * "handOver" (a slight bow, the sword offered across both hands; no rifle).
+   */
+  pose?: OnodaPose;
+  /** 0..1 loop for "shake" (one left-right shake; use (frame / 24) % 1). */
+  phase?: number;
+  /** Override whether the rifle is drawn (default: every pose except handOver). */
+  rifle?: boolean;
+};
+
+/** Sword centre in "handOver", in the bowed upper body's frame (rotated 12° about the hip; facing right). Hilt up. */
+export const ONODA_SWORD_AT: Pt = [59, -229];
+
+/**
+ * An Arisaka-style rifle from `butt` to `muzzle`: warm khaki stock, dark barrel, bolt knob, a navy2 sling.
+ * Only ever drawn upright or slung (the kit never aims it).
+ */
+export const Rifle: React.FC<{ butt: Pt; muzzle: Pt; w: number; off: number; lod: boolean }> = ({ butt, muzzle, w, off, lod }) => {
+  const L = (t: number) => lerp(butt, muzzle, t);
+  const dx = muzzle[0] - butt[0];
+  const dy = muzzle[1] - butt[1];
+  const len = Math.hypot(dx, dy) || 1;
+  const px = -dy / len;
+  const py = dx / len;
+  const side = (t: number, d: number): Pt => [L(t)[0] + px * d, L(t)[1] + py * d];
+  return (
+    <g>
+      <Limb d={`M${P(L(0.5))} L${P(muzzle)}`} width={5} color={ink.outline} w={w * 0.6} off={0} />
+      <Limb d={`M${P(butt)} L${P(L(0.84))}`} width={9} color={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-brick" htOpacity={0.45} />
+      <Limb d={`M${P(butt)} L${P(L(0.2))}`} width={15} color={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-brick" htOpacity={0.45} />
+      {[0.62, 0.8].map((t) => (
+        <Limb key={t} d={`M${P(L(t - 0.012))} L${P(L(t + 0.012))}`} width={11} color={ink.navy2} w={w * 0.5} off={0} />
+      ))}
+      {/* bolt knob */}
+      {!lod && <path d={`M${P(L(0.4))} L${P(side(0.39, -12))}`} stroke={ink.outline} strokeWidth={w * 0.7} strokeLinecap="round" />}
+      <circle cx={fmt(side(0.39, -13)[0])} cy={fmt(side(0.39, -13)[1])} r={4.5} fill={ink.outline} />
+      {/* sling */}
+      <path d={`M${P(L(0.12))} Q${P(side(0.4, 14))} ${P(L(0.68))}`} stroke={ink.outline} strokeWidth={w * 0.5 + 4} fill="none" strokeLinecap="round" />
+      <path d={`M${P(L(0.12))} Q${P(side(0.4, 14))} ${P(L(0.68))}`} stroke={ink.navy2} strokeWidth={4} fill="none" strokeLinecap="round" />
+    </g>
+  );
+};
+
+/** A paper patch with a stitched inner edge, centred at (cx, cy). */
+const Patch: React.FC<{ cx: number; cy: number; pw: number; ph: number; rot?: number; w: number; off: number; lod: boolean }> = ({ cx, cy, pw, ph, rot = 0, w, off, lod }) => (
+  <g transform={`translate(${fmt(cx)},${fmt(cy)}) rotate(${fmt(rot)})`}>
+    <Plate d={`M${-pw / 2},${-ph / 2} L${pw / 2},${-ph / 2 + 1} L${pw / 2 - 1},${ph / 2} L${-pw / 2 + 1},${ph / 2 - 1}Z`} fill={ink.paper} w={w * 0.55} off={off * 0.3} />
+    {!lod && (
+      <rect x={-pw / 2 + 3.5} y={-ph / 2 + 3.5} width={pw - 7} height={ph - 7} fill="none" stroke={ink.outline} strokeWidth={Math.max(1.2, w * 0.28)} strokeDasharray="3 2.5" opacity={0.75} />
+    )}
+  </g>
+);
+
+/** Breeches thigh, puttee-wrapped shin, field boot. */
+const OnodaLeg: React.FC<{ l: LegPts; ht?: string; w: number; off: number; lod: boolean }> = ({ l, ht, w, off, lod }) => {
+  const dx = l.ankle[0] - l.knee[0];
+  const dy = l.ankle[1] - l.knee[1];
+  const len = Math.hypot(dx, dy) || 1;
+  const px = -dy / len;
+  const py = dx / len;
+  return (
+    <g>
+      <Limb d={`M${P(l.hip)} L${P(l.knee)}`} width={25} color={ink.khaki} w={w} off={off} ht={ht} htOpacity={1} />
+      <Limb d={`M${P(lerp(l.knee, l.ankle, -0.08))} L${P(l.ankle)}`} width={19} color={ink.khaki} w={w} off={off} ht={ht} htOpacity={1} />
+      {!lod && (
+        <g stroke={ink.outline} strokeWidth={w * 0.32} opacity={0.6} strokeLinecap="round">
+          {[0.12, 0.3, 0.48, 0.66, 0.84].map((t) => {
+            const c = lerp(l.knee, l.ankle, t);
+            return <path key={t} d={`M${fmt(c[0] - px * 9 - dx / len * 3)},${fmt(c[1] - py * 9 - dy / len * 3)} L${fmt(c[0] + px * 9 + dx / len * 3)},${fmt(c[1] + py * 9 + dy / len * 3)}`} />;
+          })}
+        </g>
+      )}
+      <Shoe f={l.foot} t={l.toe} kind="boot" w={w} off={off} />
+    </g>
+  );
+};
+
+type ArmPose = { elbow: Pt; hand: Pt; shape: "fist" | "grip" | "open" | "cup" | "flat"; handDeg?: number };
+
+/** A flat hand, fingers together (salute / shading the eyes), wrist at (0,0) pointing along +x. */
+const FlatHand: React.FC<{ at: Pt; deg: number; w: number; off: number }> = ({ at, deg, w, off }) => (
+  <g transform={`translate(${P(at)}) rotate(${fmt(deg)})`}>
+    <Plate d="M-4,-8 Q14,-10 26,-6 Q32,0 26,6 Q14,9 -4,8 Q-9,0 -4,-8Z" fill={ink.skin} w={w * 0.8} off={off * 0.4} />
+    <path d="M2,-7 Q8,-13 14,-9" stroke={ink.outline} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />
+  </g>
+);
+
+export const Onoda: React.FC<OnodaProps> = ({ x, y, scale = 1, facing = "right", age = 0, pose = "stand", phase = 0, rifle }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.42;
+  const dir = dirOf(facing);
+  const k = ink.outline;
+  const fadeId = useFigureId("onodaFade");
+  const hairId = useFigureId("onodaHair");
+  const ag = Math.min(1, Math.max(0, age));
+
+  // ---- ageing
+  const fadeR = 0.4 + ag * 3.1; // paper halftone dot radius on an 8-unit grid
+  const ht = ag > 0.03 ? fadeId : undefined;
+  const hairR = 3.7 - ag * 2.6; // dark dots on paper: solid black at 0, fine grey at 1
+  const patch = (from: number) => ag >= from;
+
+  const SB: Pt = [-SH_X, SH_Y];
+  const SF: Pt = [SH_X, SH_Y];
+  const hang = (s: Pt, out: number): ArmPose => {
+    const hand: Pt = [s[0] + out, s[1] + 86];
+    return { elbow: armTo(s, hand, s[0] < 0 ? 1 : -1), hand, shape: "fist" };
+  };
+
+  const shake = pose === "shake" ? Math.sin(phase * Math.PI * 2) : 0;
+  const showRifle = rifle ?? pose !== "handOver";
+  type RifleMode = "slung" | "front" | "back";
+  let rifleMode: RifleMode = "front";
+  let armB: ArmPose = hang(SB, -6);
+  let armF: ArmPose = hang(SF, 4);
+  let backArmFront = false; // back arm drawn in front of the torso
+  let ex: MedExpression = "neutral";
+  let tilt = 0;
+  let lean = 0;
+  let prop: React.ReactNode = null;
+
+  const RIFLE_FRONT: [Pt, Pt] = [[46, -2], [50, -248]];
+  const RIFLE_BACK: [Pt, Pt] = [[-44, -2], [-40, -248]];
+  const RIFLE_SLUNG: [Pt, Pt] = [[-40, -110], [-4, -340]];
+
+  switch (pose) {
+    case "salute": {
+      rifleMode = "slung";
+      armB = { elbow: armTo(SB, [-22, SH_Y + 88], 1), hand: [-22, SH_Y + 88], shape: "fist" };
+      armF = { elbow: [64, -254], hand: [44, -282], shape: "flat", handDeg: -150 };
+      ex = "stern";
+      break;
+    }
+    case "watch": {
+      rifleMode = "back";
+      armB = { elbow: armTo(SB, [-42, -168], 1), hand: [-42, -168], shape: "grip", handDeg: -90 };
+      armF = { elbow: [62, -246], hand: [28, -284], shape: "flat", handDeg: -6 };
+      ex = "stern";
+      break;
+    }
+    case "read": {
+      rifleMode = "slung";
+      backArmFront = true;
+      armB = { elbow: armTo(SB, [46, -200], 1), hand: [46, -200], shape: "grip", handDeg: -70 };
+      armF = { elbow: armTo(SF, [80, -204], 1), hand: [80, -204], shape: "grip", handDeg: -100 };
+      ex = "stern";
+      tilt = 10;
+      prop = (
+        <g transform="translate(64,-226) rotate(-8)">
+          <Plate d="M-26,-34 L26,-34 L26,34 L-26,34Z" fill={ink.paper} w={w * 0.8} off={off * 0.5} />
+          {!lod && (
+            <g stroke={k} strokeWidth={3} strokeLinecap="round" opacity={0.6}>
+              <path d="M-16,-18 L16,-18 M-16,-4 L12,-4 M-16,10 L16,10" />
+            </g>
+          )}
+          <circle cx={14} cy={22} r={7} fill={ink.brick} stroke={k} strokeWidth={w * 0.35} />
+        </g>
+      );
+      break;
+    }
+    case "crumple": {
+      rifleMode = "slung";
+      armF = { elbow: armTo(SF, [62, -214], 1), hand: [62, -214], shape: "fist", handDeg: -60 };
+      ex = "puzzled";
+      tilt = 4;
+      prop = (
+        <g transform="translate(70,-226)">
+          <Plate d="M-14,-6 L-8,-16 L4,-14 L14,-18 L18,-4 L12,6 L16,14 L2,16 L-10,12 L-16,4Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} />
+          {!lod && <path d="M-8,-10 L2,0 L-4,10 M8,-12 L4,2 L12,8" stroke={k} strokeWidth={w * 0.3} fill="none" opacity={0.7} />}
+        </g>
+      );
+      break;
+    }
+    case "shake": {
+      armB = hang(SB, -6);
+      armF = { elbow: armTo(SF, [44, -152], 1), hand: [44, -152], shape: "grip", handDeg: -90 };
+      ex = "stern";
+      break;
+    }
+    case "handOver": {
+      backArmFront = true;
+      // a slight bow; the sheathed sword held out upright in both hands, hilt up (never level, so it can't read as a gun)
+      lean = 12;
+      tilt = 14;
+      armB = { elbow: armTo(SB, [56, -251], 1), hand: [56, -251], shape: "grip", handDeg: 84 };
+      armF = { elbow: armTo(SF, [63, -196], 1), hand: [63, -196], shape: "grip", handDeg: 84 };
+      ex = "neutral";
+      prop = (
+        <g transform={`translate(${P(ONODA_SWORD_AT)}) rotate(${96 - lean}) scale(0.55)`}>
+          <SwordShape w={w / 0.55} off={off / 0.55} lod={lod} />
+        </g>
+      );
+      break;
+    }
+    default: {
+      armB = hang(SB, -6);
+      armF = { elbow: armTo(SF, [44, -152], 1), hand: [44, -152], shape: "grip", handDeg: -90 };
+      ex = "neutral";
+    }
+  }
+
+  const [legB, legF] = legRig("stand");
+  const sleeve = (s: Pt, a: ArmPose) =>
+    a.shape === "flat" ? (
+      <g>
+        <Sleeve sh={s} elbow={a.elbow} hand={lerp(a.elbow, a.hand, 0.86)} shape={null} width={20} color={ink.khaki} ht={ht} htOpacity={1} w={w} off={off} />
+        <FlatHand at={lerp(a.elbow, a.hand, 0.8)} deg={a.handDeg ?? 0} w={w} off={off} />
+      </g>
+    ) : (
+      <Sleeve sh={s} elbow={a.elbow} hand={a.hand} shape={a.shape} handDeg={a.handDeg} width={20} color={ink.khaki} ht={ht} htOpacity={1} w={w} off={off} handR={10} />
+    );
+  const sleevePatch = (s: Pt, a: ArmPose, from: number, rot: number) =>
+    patch(from) && <Patch cx={lerp(s, a.elbow, 0.6)[0]} cy={lerp(s, a.elbow, 0.6)[1]} pw={15} ph={17} rot={rot} w={w} off={off} lod={lod} />;
+
+  const rifleNode = (m: RifleMode) => {
+    const [b, mz] = m === "slung" ? RIFLE_SLUNG : m === "back" ? RIFLE_BACK : RIFLE_FRONT;
+    return <Rifle butt={b} muzzle={mz} w={w} off={off} lod={lod} />;
+  };
+
+  // ---- torso
+  const top = SH_Y - 4;
+  const hemY = -100;
+  const hem = ag > 0.55 ? `L39,${hemY} L30,${hemY + 7} L22,${hemY - 1} L12,${hemY + 6} L2,${hemY} L-8,${hemY + 8} L-18,${hemY} L-28,${hemY + 6} L-39,${hemY}` : `L39,${hemY} L-39,${hemY}`;
+  const tunic = `M-32,${top} L32,${top} Q40,${top + 50} 37,${HIP_Y} ${hem} L-37,${HIP_Y} Q-40,${top + 50} -32,${top} Z`;
+  const pocketLines = `M4,${top + 22} L26,${top + 22} L26,${top + 48} L4,${top + 48} M4,${top + 30} L26,${top + 30} M-30,${top + 22} L-8,${top + 22} M-30,${top + 30} L-8,${top + 30} M6,-136 L30,-136 L30,-108 L6,-108 M6,-128 L30,-128`;
+  const torso = (
+    <g>
+      <Plate d={tunic} fill={ink.khaki} w={w} off={off} ht={ht} htOpacity={1} />
+      {!lod && <path d={pocketLines} stroke={k} strokeWidth={w * 0.4} fill="none" opacity={0.75} strokeLinejoin="round" />}
+      {!lod &&
+        [top + 18, top + 42, top + 66].map((by, i) =>
+          ag > 0.7 && i === 1 ? null : <circle key={by} cx={0} cy={by} r={2.8} fill={ink.navy2} stroke={k} strokeWidth={w * 0.3} />,
+        )}
+      {/* belt with two cartridge pouches */}
+      <Plate d={`M-38,-154 L38,-154 L38,-143 L-38,-143Z`} fill={k} w={w * 0.5} off={0} />
+      <Plate d="M8,-160 L26,-160 L26,-136 L8,-136Z" fill={ink.khaki} w={w * 0.7} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
+      <Plate d="M-30,-160 L-12,-160 L-12,-136 L-30,-136Z" fill={ink.khaki} w={w * 0.7} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
+      {/* standing collar with a small brick tab */}
+      <Plate d={`M-15,${top - 7} L15,${top - 7} L17,${top + 8} L-17,${top + 8}Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.4} ht={ht} htOpacity={1} />
+      <Plate d={`M6,${top - 4} L15,${top - 4} L16,${top + 5} L7,${top + 5}Z`} fill={ink.brick} w={w * 0.4} off={0} />
+      {/* patches, oldest first */}
+      {patch(0.3) && <Patch cx={-18} cy={top + 36} pw={20} ph={18} rot={-6} w={w} off={off} lod={lod} />}
+      {patch(0.72) && <Patch cx={22} cy={-176} pw={18} ph={16} rot={8} w={w} off={off} lod={lod} />}
+      {patch(0.95) && <Patch cx={-26} cy={top + 8} pw={14} ph={12} rot={4} w={w} off={off} lod={lod} />}
+      {/* sling strap across the chest when slung */}
+      {showRifle && rifleMode === "slung" && (
+        <g>
+          <path d={`M22,${top + 2} L-34,-140`} stroke={k} strokeWidth={w * 0.5 + 5} strokeLinecap="round" />
+          <path d={`M22,${top + 2} L-34,-140`} stroke={ink.navy2} strokeWidth={5} strokeLinecap="round" />
+        </g>
+      )}
+    </g>
+  );
+
+  // ---- head: hair (greying), cap
+  const hairD = "M-30,-20 L-15,-20 Q-17,-13 -19,-8 Q-23,-6 -25,-1 L-29,-2 Q-32,-12 -30,-20Z M15,-20 L30,-20 Q32,-12 29,-2 L25,-1 Q23,-6 19,-8 Q17,-13 15,-20Z";
+  const backHairD = "M-39,14 Q-44,-26 -20,-32 L20,-32 Q44,-26 39,14 Q33,18 28,9 L-28,9 Q-33,18 -39,14Z";
+  const head = (
+    <Head1859
+      ex={ex}
+      w={w}
+      off={off}
+      lod={lod}
+      look={3 + shake * 7}
+      ears={false}
+      under={
+        <g>
+          {/* hair round the back and sides of the head, behind the face: greys with age */}
+          <path d={backHairD} fill={ag < 0.02 ? k : ink.paper} stroke={k} strokeWidth={w * 0.45} strokeLinejoin="round" />
+          {ag >= 0.02 && <path d={backHairD} fill={`url(#${hairId})`} />}
+          <Plate d={ell(-RIG.RX - 1, 6, 6, 9)} fill={ink.skin} w={w * 0.45} off={off * 0.4} />
+          <Plate d={ell(RIG.RX + 1, 6, 6, 9)} fill={ink.skin} w={w * 0.45} off={off * 0.4} />
+        </g>
+      }
+    >
+      <defs>
+        <pattern id={hairId} width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
+          <circle cx={2.5} cy={2.5} r={fmt(hairR)} fill={k} />
+        </pattern>
+      </defs>
+      <path d={hairD} fill={ag < 0.02 ? k : ink.paper} stroke={k} strokeWidth={w * 0.35} strokeLinejoin="round" />
+      {ag >= 0.02 && <path d={hairD} fill={`url(#${hairId})`} />}
+      {/* field cap, sitting above the brow so the eyes stay open and clear */}
+      <g transform="translate(0,-6)">
+      <Plate d="M-28,-10 L-30,-32 Q-24,-54 2,-54 Q28,-53 31,-34 L29,-10 Q0,-17 -28,-10Z" fill={ink.khaki} w={w} off={off} ht={ht} htOpacity={1} />
+      <path d="M-28,-21 Q0,-28 30,-21" stroke={k} strokeWidth={w * 0.4} fill="none" opacity={0.7} />
+      <Plate d="M8,-14 Q30,-16 44,-6 Q30,-2 8,-6Z" fill={ink.khaki} w={w * 0.7} off={0} ht="ht-navy" htOpacity={0.55} />
+      {!lod && (
+        <path
+          d="M15,-44 L17.4,-38.4 L23.4,-38.2 L18.7,-34.5 L20.4,-28.7 L15,-32 L9.6,-28.7 L11.3,-34.5 L6.6,-38.2 L12.6,-38.4Z"
+          fill={ink.mustard}
+          stroke={k}
+          strokeWidth={w * 0.25}
+          strokeLinejoin="round"
+        />
+      )}
+      {patch(0.85) && <Patch cx={-14} cy={-38} pw={14} ph={12} rot={-10} w={w} off={off} lod={lod} />}
+      </g>
+    </Head1859>
+  );
+
+  const legHt = ht;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {ht && (
+        <defs>
+          <pattern id={fadeId} width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
+            <circle cx={4} cy={4} r={fmt(fadeR)} fill={ink.paper} />
+          </pattern>
+        </defs>
+      )}
+      <g transform={`rotate(${fmt(lean)} 0 ${HIP_Y})`}>{showRifle && rifleMode === "slung" && rifleNode("slung")}</g>
+      {showRifle && rifleMode === "back" && rifleNode("back")}
+      <OnodaLeg l={legB} ht={legHt} w={w} off={off} lod={lod} />
+      {patch(0.9) && <Patch cx={legB.knee[0]} cy={legB.knee[1]} pw={17} ph={15} rot={6} w={w} off={off} lod={lod} />}
+      <g transform={`rotate(${fmt(lean)} 0 ${HIP_Y})`}>
+        {!backArmFront && sleeve(SB, armB)}
+        {!backArmFront && sleevePatch(SB, armB, 0.8, 4)}
+      </g>
+      <OnodaLeg l={legF} ht={legHt} w={w} off={off} lod={lod} />
+      {patch(0.45) && <Patch cx={legF.knee[0] + 2} cy={legF.knee[1] + 2} pw={18} ph={17} rot={-5} w={w} off={off} lod={lod} />}
+      <g transform={`rotate(${fmt(lean)} 0 ${HIP_Y})`}>
+        <Neck1859 headY={HEAD_Y} collarY={top + 6} w={w} off={off} />
+        {torso}
+        <g transform={`translate(${fmt(shake * 2)},${HEAD_Y}) rotate(${fmt(tilt + shake * 6)})`}>{head}</g>
+        {showRifle && rifleMode === "front" && rifleNode("front")}
+        {pose === "handOver" && prop}
+        {backArmFront && sleeve(SB, armB)}
+        {backArmFront && sleevePatch(SB, armB, 0.8, 4)}
+        {pose === "read" && prop}
+        {pose === "crumple" && prop}
+        {sleeve(SF, armF)}
+        {sleevePatch(SF, armF, 0.6, -8)}
+      </g>
+    </g>
+  );
+};
+
diff --color -ruN docs/superpowers/sdd-ep09/snap/base1/src/kit/figures/Suzuki.tsx src/kit/figures/Suzuki.tsx
--- docs/superpowers/sdd-ep09/snap/base1/src/kit/figures/Suzuki.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Suzuki.tsx	2026-12-07 17:37:21
@@ -0,0 +1,98 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+import { Arm } from "./human";
+import { armTo, dirOf, Facing, Head1859, legRig, Neck1859, RIG, TrouserLeg } from "./pigwar";
+
+/**
+ * Ep 9: Norio Suzuki, the young traveller who found Onoda in 1974. Londoner / 1859 rig (scale 1 ≈ 300 px).
+ * Paper sunhat with a brick band, mustard shirt with rolled sleeves, navy trousers, hiking boots,
+ * a brick backpack with a khaki bedroll. Plain, friendly face.
+ */
+
+const { HIP_Y, SH_Y, SH_X, HEAD_Y } = RIG;
+
+export type SuzukiPose = "walk" | "stand";
+
+export type SuzukiProps = {
+  /** Foot centre. */
+  x: number;
+  y: number;
+  scale?: number;
+  facing?: Facing;
+  /** "walk" (pushing through the fronds: front hand forward, walk cycle on `phase`); "stand" (thumb on his pack strap). */
+  pose?: SuzukiPose;
+  /** 0..1 walk loop ((frame / 30) % 1). */
+  phase?: number;
+};
+
+type A = { elbow: Pt; hand: Pt; shape: "fist" | "open" | "grip"; handDeg?: number };
+
+export const Suzuki: React.FC<SuzukiProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", phase = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.42;
+  const dir = dirOf(facing);
+  const k = ink.outline;
+  const a = phase * Math.PI * 2;
+  const walk = pose === "walk";
+  const bob = walk ? -Math.abs(Math.cos(a)) * 3 : 0;
+  const [legB, legF] = legRig(walk ? "walk" : "stand", phase, HIP_Y + bob);
+  const SB: Pt = [-SH_X, SH_Y];
+  const SF: Pt = [SH_X, SH_Y];
+
+  let armB: A;
+  let armF: A;
+  if (walk) {
+    const sw = -Math.sin(a) * 16;
+    const hb: Pt = [SB[0] - 4 + sw, SB[1] + 84];
+    armB = { elbow: armTo(SB, hb, 1), hand: hb, shape: "fist" };
+    armF = { elbow: [62, -226], hand: [96, -250], shape: "open", handDeg: -20 };
+  } else {
+    const hb: Pt = [-30, SB[1] + 86];
+    armB = { elbow: armTo(SB, hb, 1), hand: hb, shape: "fist" };
+    armF = { elbow: armTo(SF, [20, -190], -1), hand: [20, -190], shape: "grip", handDeg: -80 };
+  }
+  const arm = (s: Pt, sp: A) => (
+    <Arm sh={s} a={sp} width={20} color={ink.mustard} forearm={ink.skin} w={w} off={off} ht="ht-khaki" handR={10} />
+  );
+
+  const top = SH_Y - 4;
+  const shirt = `M-31,${top} L31,${top} Q38,${top + 50} 35,${HIP_Y + 4} L-35,${HIP_Y + 4} Q-38,${top + 50} -31,${top} Z`;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {/* backpack and bedroll behind */}
+      <g transform={`translate(0,${fmt(bob)})`}>
+        <Plate d="M-64,-246 L-24,-246 Q-14,-246 -14,-234 L-14,-138 L-66,-138 Q-72,-138 -72,-150 L-72,-236 Q-72,-246 -64,-246Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
+        <Plate d="M-74,-262 L-18,-262 Q-10,-254 -18,-246 L-74,-246 Q-82,-254 -74,-262Z" fill={ink.khaki} w={w * 0.8} off={off * 0.5} />
+        {!lod && <path d="M-70,-200 L-30,-200 L-30,-170 L-70,-170Z" fill="none" stroke={k} strokeWidth={w * 0.4} />}
+      </g>
+      <TrouserLeg l={legB} width={23} color={ink.navy} ht="ht-navy" w={w} off={off} />
+      <g transform={`translate(0,${fmt(bob)})`}>{arm(SB, armB)}</g>
+      <TrouserLeg l={legF} width={23} color={ink.navy} ht="ht-navy" w={w} off={off} />
+      <g transform={`translate(0,${fmt(bob)})`}>
+        <Neck1859 headY={HEAD_Y} collarY={top + 6} w={w} off={off} />
+        <Plate d={shirt} fill={ink.mustard} w={w} off={off} ht="ht-khaki" htOpacity={0.3} />
+        {/* open collar, pocket, belt */}
+        <Plate d={`M-14,${top - 4} L0,${top + 16} L14,${top - 4} L18,${top + 6} L0,${top + 26} L-18,${top + 6}Z`} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+        {!lod && <path d={`M6,${top + 34} L24,${top + 34} L24,${top + 54} L6,${top + 54}`} stroke={k} strokeWidth={w * 0.4} fill="none" />}
+        <Plate d={`M-36,${HIP_Y - 6} L36,${HIP_Y - 6} L36,${HIP_Y + 4} L-36,${HIP_Y + 4}Z`} fill={ink.outline} w={w * 0.5} off={0} />
+        {/* pack strap over the front shoulder */}
+        <path d={`M14,${top} Q20,${top + 50} 12,${HIP_Y - 8}`} stroke={k} strokeWidth={w * 0.5 + 7} fill="none" strokeLinecap="round" />
+        <path d={`M14,${top} Q20,${top + 50} 12,${HIP_Y - 8}`} stroke={ink.brick} strokeWidth={7} fill="none" strokeLinecap="round" />
+        <g transform={`translate(0,${HEAD_Y}) rotate(${walk ? 3 : 0})`}>
+          <Head1859 ex="neutral" w={w} off={off} lod={lod} look={3}>
+            <path d="M-29,-12 Q-31,4 -25,12 L-18,6 Q-20,-2 -16,-12Z M19,-12 L27,-12 Q28,-4 25,2 L20,-2Z" fill={k} />
+            {/* sunhat: soft crown, wide brim, brick band */}
+            <Plate d="M-25,-16 Q-28,-50 0,-52 Q28,-50 25,-16Z" fill={ink.paper} w={w} off={off} />
+            <path d="M-25,-22 Q0,-28 25,-22 L25,-15 Q0,-21 -25,-15Z" fill={ink.brick} stroke={k} strokeWidth={w * 0.4} />
+            <Plate d="M-50,-12 Q0,-30 52,-12 Q54,-4 44,-4 Q0,-18 -42,-4 Q-52,-4 -50,-12Z" fill={ink.paper} w={w} off={off * 0.5} />
+          </Head1859>
+        </g>
+        {arm(SF, armF)}
+      </g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep09/snap/base1/src/kit/figures/Taniguchi.tsx src/kit/figures/Taniguchi.tsx
--- docs/superpowers/sdd-ep09/snap/base1/src/kit/figures/Taniguchi.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Taniguchi.tsx	2026-12-07 17:39:42
@@ -0,0 +1,115 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { Leg } from "./human";
+import { HeadShape, MedFace } from "./medieval";
+import { Sleeve } from "./napoleonic";
+import { armTo, dirOf, Facing, legRig, Neck1859, RIG } from "./pigwar";
+
+/**
+ * Ep 9: Major Yoshimi Taniguchi in 1974, by then a bookseller. Londoner / 1859 rig (scale 1 ≈ 300 px).
+ * Navy suit, paper shirt, brick tie, round spectacles, short grey hair (paper with a fine dark halftone),
+ * a book held under his back arm. Plain, composed face.
+ */
+
+const { HIP_Y, SH_Y, SH_X, HEAD_Y, RX, RY } = RIG;
+
+export type TaniguchiPose = "read" | "stand";
+
+export type TaniguchiProps = {
+  /** Foot centre. */
+  x: number;
+  y: number;
+  scale?: number;
+  facing?: Facing;
+  /** "read" (a sheet held up in his front hand, head bowed to it); "stand" (hands down, book under his arm). */
+  pose?: TaniguchiPose;
+};
+
+type A = { elbow: Pt; hand: Pt; shape: "fist" | "grip"; handDeg?: number };
+
+export const Taniguchi: React.FC<TaniguchiProps> = ({ x, y, scale = 1, facing = "right", pose = "stand" }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.42;
+  const dir = dirOf(facing);
+  const k = ink.outline;
+  const greyId = useFigureId("taniGrey");
+  const reading = pose === "read";
+
+  const [lb, lf] = legRig("stand");
+  const SB: Pt = [-SH_X, SH_Y];
+  const SF: Pt = [SH_X, SH_Y];
+  // back arm pinning the book to his side, hand under it
+  const hb: Pt = [-12, -150];
+  const armB: A = { elbow: [-40, -188], hand: hb, shape: "grip", handDeg: 0 };
+  const hf: Pt = reading ? [68, -236] : [30, SH_Y + 86];
+  const armF: A = reading ? { elbow: armTo(SF, hf, 1), hand: hf, shape: "grip", handDeg: -90 } : { elbow: armTo(SF, hf, -1), hand: hf, shape: "fist" };
+  const sleeve = (s: Pt, sp: A) => (
+    <Sleeve sh={s} elbow={sp.elbow} hand={sp.hand} shape={sp.shape} handDeg={sp.handDeg} width={20} color={ink.navy} ht="ht-navy" htOpacity={0.35} cuff={ink.paper} w={w} off={off} handR={10} />
+  );
+
+  const top = SH_Y - 4;
+  const jacket = `M-33,${top} L33,${top} Q41,${top + 50} 37,${HIP_Y} L39,-106 L-39,-106 L-37,${HIP_Y} Q-41,${top + 50} -33,${top} Z`;
+  const tilt = reading ? 8 : 0;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <Leg l={{ hip: lb.hip, knee: lb.knee, foot: lb.foot, toe: lb.toe }} width={22} color={ink.navy} w={w} off={off} shoe="oxford" ht="ht-navy" />
+      {/* the book, under the back arm */}
+      <g transform="translate(-44,-178) rotate(-10)">
+        <Plate d="M-22,-32 L22,-32 L22,32 L-22,32Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-brick" htOpacity={0.4} />
+        <path d="M-22,-32 L-16,-36 L28,-36 L22,-32 M22,32 L28,28 L28,-36" fill={ink.paper} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
+        {!lod && <path d="M-12,-14 L12,-14" stroke={ink.mustard} strokeWidth={4} />}
+      </g>
+      <Leg l={{ hip: lf.hip, knee: lf.knee, foot: lf.foot, toe: lf.toe }} width={22} color={ink.navy} w={w} off={off} shoe="oxford" ht="ht-navy" />
+      <Neck1859 headY={HEAD_Y} collarY={top + 6} w={w} off={off} />
+      <Plate d={jacket} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+      {/* shirt front, tie, lapels */}
+      <Plate d={`M-12,${top} L12,${top} L2,${top + 54} L-2,${top + 54}Z`} fill={ink.paper} w={w * 0.6} off={0} />
+      <Plate d={`M-4,${top + 4} L4,${top + 4} L6,${top + 46} L0,${top + 54} L-6,${top + 46}Z`} fill={ink.brick} w={w * 0.5} off={0} />
+      <path d={`M-14,${top} L-2,${top + 58} M14,${top} L2,${top + 58}`} stroke={k} strokeWidth={w * 0.6} />
+      {!lod && [top + 66, top + 86].map((by) => <circle key={by} cx={4} cy={by} r={3} fill={ink.navy2} stroke={k} strokeWidth={w * 0.3} />)}
+      {sleeve(SB, armB)}
+      <g transform={`translate(0,${HEAD_Y}) rotate(${tilt})`}>
+        <defs>
+          <pattern id={greyId} width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
+            <circle cx={2.5} cy={2.5} r={1.3} fill={k} />
+          </pattern>
+        </defs>
+        <Plate d={ell(-RX - 1, 4, 5, 8)} fill={ink.skin} w={w * 0.55} off={off * 0.4} />
+        <Plate d={ell(RX + 1, 4, 5, 8)} fill={ink.skin} w={w * 0.55} off={off * 0.4} />
+        <HeadShape rx={RX} ry={RY} w={w} off={off} ears={false} />
+        {!lod ? (
+          <g transform="translate(3,0) scale(0.85)">
+            <MedFace ex="neutral" w={w / 0.85} lod={lod} rx={RX / 0.85} spectacles sweat={false} />
+          </g>
+        ) : (
+          <>
+            <circle cx={-7} cy={0} r={3.6} fill={k} />
+            <circle cx={13} cy={0} r={3.6} fill={k} />
+          </>
+        )}
+        {/* short grey hair: sides and a neat top, parted */}
+        {(() => {
+          const hair = `M-29,10 Q-34,-26 -10,-30 Q12,-36 26,-24 Q31,-14 29,-4 L23,-8 Q20,-18 6,-20 Q-12,-22 -20,-12 Q-22,0 -22,10Z`;
+          return (
+            <g>
+              <path d={hair} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} strokeLinejoin="round" />
+              <path d={hair} fill={`url(#${greyId})`} />
+              {!lod && <path d="M-6,-30 Q2,-24 10,-21" stroke={k} strokeWidth={w * 0.3} fill="none" />}
+            </g>
+          );
+        })()}
+      </g>
+      {reading && (
+        <g transform={`translate(${fmt(hf[0] + 6)},${fmt(hf[1] + 8)}) rotate(-6)`}>
+          <Plate d="M-20,-14 L22,-14 L24,52 L-18,54Z" fill={ink.paper} w={w * 0.8} off={off * 0.5} />
+          {!lod && <path d="M-10,4 L14,4 M-10,16 L12,16 M-10,28 L14,28" stroke={k} strokeWidth={3} strokeLinecap="round" opacity={0.6} />}
+        </g>
+      )}
+      {sleeve(SF, armF)}
+    </g>
+  );
+};
--- docs/superpowers/sdd-ep09/snap/base1/package.json	2026-12-07 17:30:06
+++ package.json	2026-12-07 17:37:53
@@ -16,6 +16,7 @@
     "still:cast06": "remotion still src/index.ts CastSheetEp06 docs/screenshots/cast-sheet-ep06.png",
     "still:cast07": "remotion still src/index.ts CastSheetEp07 docs/screenshots/cast-sheet-ep07.png",
     "still:cast08": "remotion still src/index.ts CastSheetEp08 docs/screenshots/cast-sheet-ep08.png",
+    "still:cast09": "remotion still src/index.ts CastSheetEp09 docs/screenshots/cast-sheet-ep09.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
```
