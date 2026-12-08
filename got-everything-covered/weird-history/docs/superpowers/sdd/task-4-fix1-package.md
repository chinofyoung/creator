# Task 4 fix round 1 diff
diff --color -ruN docs/superpowers/sdd/snap/fix4/src/episodes/ep01/scenes/Beat01Hook.tsx src/episodes/ep01/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd/snap/fix4/src/episodes/ep01/scenes/Beat01Hook.tsx	2026-12-07 10:52:34
+++ src/episodes/ep01/scenes/Beat01Hook.tsx	2026-12-07 10:54:25
@@ -5,7 +5,7 @@
 import { Sunburst } from "../../../kit/Sunburst";
 import { TitleCard } from "../../../kit/TitleCard";
 import { ink } from "../../../kit/palette";
-import { Emu } from "../../../kit/figures/Emu";
+import { EmuSilhouette } from "./parts/EmuSilhouette";
 import { BeatProps, sfxLocal } from "../timeline";
 import { Dust, enter, Field, jolt, Layer, PushIn, raysDeg, Ridge, SkyBands, SkyDefs, Sun } from "./parts/Backdrop";
 
@@ -37,9 +37,7 @@
           <Ridge y={HORIZON} seed={5} amp={40} />
           <Field horizon={HORIZON + 14} stalks={260} />
           {/* the lone emu, inked solid against the sun */}
-          <g filter="url(#silhouette)">
-            <Emu x={emuX} y={HORIZON + 4} scale={0.95} facing="right" pose="run" expression="smug" cycle={cycle} />
-          </g>
+          <EmuSilhouette x={emuX} y={HORIZON + 4} scale={0.82} cycle={cycle} />
           {[0, 1, 2].map((i) => {
             const age = ((f + i * 7) % 21) / 21;
             return <Dust key={i} x={emuX - 70 - age * 120} y={HORIZON + 10 - age * 10} r={14 + age * 12} opacity={1 - age} />;
diff --color -ruN docs/superpowers/sdd/snap/fix4/src/episodes/ep01/scenes/Beat04Army.tsx src/episodes/ep01/scenes/Beat04Army.tsx
--- docs/superpowers/sdd/snap/fix4/src/episodes/ep01/scenes/Beat04Army.tsx	2026-12-07 10:52:34
+++ src/episodes/ep01/scenes/Beat04Army.tsx	2026-12-07 10:53:04
@@ -90,23 +90,23 @@
           <Soldier x={475} y={majorY} scale={1.5} facing="right" pose="salute" expression="proud" hat="peaked" />
           {/* the display shelf the reinforcements pop onto */}
           <g transform={`translate(0,${interpolate(pShelf, [0, 1], [500, 0])})`}>
-            <path d={`M40,${SHELF_Y} L910,${SHELF_Y} L930,${SHELF_Y + 44} L20,${SHELF_Y + 44}Z`} fill={ink.outline} transform="translate(8,8)" />
-            <path d={`M40,${SHELF_Y} L910,${SHELF_Y} L930,${SHELF_Y + 44} L20,${SHELF_Y + 44}Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+            <path d={`M40,${SHELF_Y} L880,${SHELF_Y} L900,${SHELF_Y + 44} L20,${SHELF_Y + 44}Z`} fill={ink.outline} transform="translate(8,8)" />
+            <path d={`M40,${SHELF_Y} L880,${SHELF_Y} L900,${SHELF_Y + 44} L20,${SHELF_Y + 44}Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
           </g>
-          <Pop f={f} at={soldiersAt} x={135} y={SHELF_Y} flashDy={130}>
-            <Soldier x={135} y={SHELF_Y} scale={0.74} facing="right" pose="stand" expression="neutral" hat="slouch" />
+          <Pop f={f} at={soldiersAt} x={120} y={SHELF_Y} flashDy={130}>
+            <Soldier x={120} y={SHELF_Y} scale={0.74} facing="right" pose="stand" expression="neutral" hat="slouch" />
           </Pop>
-          <Pop f={f} at={soldiersAt + 10} x={292} y={SHELF_Y} flashDy={130}>
-            <Soldier x={292} y={SHELF_Y} scale={0.74} facing="left" pose="stand" expression="neutral" hat="slouch" />
+          <Pop f={f} at={soldiersAt + 10} x={265} y={SHELF_Y} flashDy={130}>
+            <Soldier x={265} y={SHELF_Y} scale={0.74} facing="left" pose="stand" expression="neutral" hat="slouch" />
           </Pop>
-          <Pop f={f} at={gunsAt} x={460} y={SHELF_Y}>
-            <LewisGun x={455} y={SHELF_Y} scale={0.62} angleDeg={30} />
+          <Pop f={f} at={gunsAt} x={430} y={SHELF_Y}>
+            <LewisGun x={420} y={SHELF_Y} scale={0.56} angleDeg={30} />
           </Pop>
-          <Pop f={f} at={gunsAt + 12} x={638} y={SHELF_Y}>
-            <LewisGun x={633} y={SHELF_Y} scale={0.62} angleDeg={30} />
+          <Pop f={f} at={gunsAt + 12} x={600} y={SHELF_Y}>
+            <LewisGun x={590} y={SHELF_Y} scale={0.56} angleDeg={30} />
           </Pop>
-          <Pop f={f} at={crateAt} x={812} y={SHELF_Y} flashDy={90}>
-            <AmmoCrate x={812} y={SHELF_Y} scale={1.05} />
+          <Pop f={f} at={crateAt} x={800} y={SHELF_Y} flashDy={85}>
+            <AmmoCrate x={800} y={SHELF_Y} scale={0.9} />
           </Pop>
         </Layer>
       </PushIn>
diff --color -ruN docs/superpowers/sdd/snap/fix4/src/episodes/ep01/scenes/parts/EmuSilhouette.tsx src/episodes/ep01/scenes/parts/EmuSilhouette.tsx
--- docs/superpowers/sdd/snap/fix4/src/episodes/ep01/scenes/parts/EmuSilhouette.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/parts/EmuSilhouette.tsx	2026-12-07 10:54:43
@@ -0,0 +1,105 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+
+type Pt = [number, number];
+
+const L1 = 112;
+const L2 = 108;
+
+/** Two-bone IK; the joint bends backwards (toward -x), like an emu's ankle. */
+const joint = (hip: Pt, foot: Pt): Pt => {
+  const dx = foot[0] - hip[0];
+  const dy = foot[1] - hip[1];
+  let d = Math.max(Math.hypot(dx, dy), 1e-3);
+  const ux = dx / d;
+  const uy = dy / d;
+  d = Math.min(d, L1 + L2 - 0.5);
+  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
+  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
+  const px = hip[0] + ux * a;
+  const py = hip[1] + uy * a;
+  const c1: Pt = [px - uy * h, py + ux * h];
+  const c2: Pt = [px + uy * h, py - ux * h];
+  return c1[0] < c2[0] ? c1 : c2;
+};
+
+/** Running foot path: long ground stroke backwards, then a high lifted swing forward. */
+const foot = (p: number): { p: Pt; toe: number } => {
+  if (p < 0.55) {
+    const u = p / 0.55;
+    return { p: [86 - 176 * u, 0], toe: 0 };
+  }
+  const u = (p - 0.55) / 0.45;
+  return { p: [-90 + 176 * (0.5 - 0.5 * Math.cos(Math.PI * u)), -84 * Math.sin(Math.PI * u)], toe: 50 * Math.sin(Math.PI * u) };
+};
+
+// Shaggy feather mop: domed back, ragged locks hanging and swept back.
+const mop = (sway: number) => {
+  let d = "M72,-236 C76,-280 30,-302 -26,-296 C-82,-290 -120,-256 -118,-206";
+  const n = 9;
+  for (let i = 0; i < n; i++) {
+    const k = i / (n - 1);
+    const x0 = -118 + (190 * i) / n;
+    const x1 = -118 + (190 * (i + 1)) / n;
+    const tipY = -138 - 26 * k + (i % 2 ? 6 : 0);
+    const tipX = (x0 + x1) / 2 - 10 - sway * (1 - k * 0.6);
+    const notch = i === n - 1 ? -212 : -178 - 10 * k;
+    d += ` L${tipX.toFixed(1)},${tipY.toFixed(1)} L${x1.toFixed(1)},${notch.toFixed(1)}`;
+  }
+  return d + "Z";
+};
+
+/**
+ * A solid ink emu silhouette built for readability against a sun: upright neck rising
+ * forward, small head with a long flat beak, drooping shaggy mop, long backward-bending
+ * legs mid-stride. Foot centre at (x, y); scale 1 is about 420 px tall. Animate cycle as (frame / 10) % 1.
+ */
+export const EmuSilhouette: React.FC<{ x: number; y: number; scale?: number; cycle: number; color?: string }> = ({
+  x,
+  y,
+  scale = 1,
+  cycle,
+  color = ink.outline,
+}) => {
+  const c = ((cycle % 1) + 1) % 1;
+  const bob = -7 * Math.cos(4 * Math.PI * c);
+  const sway = 10 + 5 * Math.sin(2 * Math.PI * c);
+  const leg = (phase: number, hipX: number, key: string) => {
+    const f = foot(phase);
+    const hip: Pt = [hipX, -196 + bob];
+    const ft: Pt = [f.p[0], f.p[1] - 6];
+    const j = joint(hip, ft);
+    const a = (f.toe * Math.PI) / 180;
+    const toe = (tx: number, ty: number) => {
+      const rx = tx * Math.cos(a) - ty * Math.sin(a);
+      const ry = tx * Math.sin(a) + ty * Math.cos(a);
+      return `M${ft[0]},${ft[1]} l${rx.toFixed(1)},${ry.toFixed(1)}`;
+    };
+    const drum = `M${hip[0]},${hip[1]} L${(hip[0] + (j[0] - hip[0]) * 0.45).toFixed(1)},${(hip[1] + (j[1] - hip[1]) * 0.45).toFixed(1)}`;
+    return (
+      <g key={key} stroke={color} strokeLinecap="round" fill="none">
+        <path d={drum} strokeWidth={40} />
+        <path d={`M${hip[0]},${hip[1]} L${j[0].toFixed(1)},${j[1].toFixed(1)}`} strokeWidth={20} />
+        <path d={`M${j[0].toFixed(1)},${j[1].toFixed(1)} L${ft[0]},${ft[1]}`} strokeWidth={14} />
+        <path d={`${toe(44, 2)} ${toe(32, 12)} ${toe(28, -8)}`} strokeWidth={9} />
+      </g>
+    );
+  };
+  const hx = 104;
+  const hy = -414 + bob * 1.2;
+  const neck = `M76,-244 C94,-300 ${hx + 4},${hy + 74} ${hx + 12},${hy + 10} L${hx - 20},${hy + 4} C${hx - 34},${hy + 74} 40,-300 10,-262Z`;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`} fill={color}>
+      {leg((c + 0.5) % 1, -18, "far")}
+      {leg(c, 8, "near")}
+      <path d={neck} />
+      <g transform={`translate(0,${bob})`}>
+        <path d={mop(sway)} />
+      </g>
+      {/* head: small and round, long flat beak */}
+      <ellipse cx={hx} cy={hy} rx={23} ry={17} />
+      <path d={`M${hx + 10},${hy - 10} L${hx + 58},${hy + 1} L${hx + 12},${hy + 9}Z`} />
+      <circle cx={hx + 4} cy={hy - 3} r={4.5} fill={ink.paper} />
+    </g>
+  );
+};
--- docs/superpowers/sdd/snap/fix4/package.json	2026-12-07 10:52:34
+++ package.json	2026-12-07 10:52:55
@@ -20,6 +20,8 @@
     "remotion": "4.0.548"
   },
   "devDependencies": {
+    "@remotion/bundler": "4.0.548",
+    "@remotion/renderer": "4.0.548",
     "@types/react": "^19.0.0",
     "typescript": "^5.6.0"
   }
