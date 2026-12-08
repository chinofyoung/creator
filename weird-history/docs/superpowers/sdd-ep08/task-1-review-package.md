```diff
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/CastSheetEp08.tsx src/CastSheetEp08.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/CastSheetEp08.tsx	1970-01-01 08:00:00
+++ src/CastSheetEp08.tsx	2026-12-07 17:25:30
@@ -0,0 +1,152 @@
+import React from "react";
+import { Paper } from "./kit/Paper";
+import { HalftoneDefs } from "./kit/Halftone";
+import { SafeAreaGuide } from "./kit/SafeAreaGuide";
+import { bodyFont, titleFont } from "./kit/fonts";
+import { ink } from "./kit/palette";
+import { Pig, PigPose } from "./kit/figures/Pig";
+import { Farmer, FarmerPose, HbcMan, HbcManPose } from "./kit/figures/Settler";
+import { Admiral, AdmiralPose, Side, Soldier1859, Soldier1859Pose } from "./kit/figures/Soldier1859";
+import { Warship } from "./kit/figures/Warship";
+import { Kaiser } from "./kit/figures/Kaiser";
+import { Cannon, CampTable, Fence, FlagPin, FramedPortrait, IslandMap, MAP_ISLAND, PotatoPatch, RowBoat, ROWBOAT_FLOOR, Tent } from "./kit/figures/PigWarProps";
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
+const R1 = 330;
+const R2A = 730;
+const R2B = 985;
+const R2C = 1235;
+const R3 = 1500;
+const R4 = 1835;
+
+const PIG_POSES: PigPose[] = ["stand", "munch", "sit", "smug"];
+const POSE_STRIP: ({ who: "farmer"; pose: FarmerPose } | { who: "hbc"; pose: HbcManPose } | { who: "admiral"; pose: AdmiralPose })[] = [
+  { who: "farmer", pose: "glare" },
+  { who: "farmer", pose: "aim" },
+  { who: "farmer", pose: "offer" },
+  { who: "hbc", pose: "armsCrossed" },
+  { who: "hbc", pose: "toast" },
+  { who: "admiral", pose: "lower" },
+  { who: "admiral", pose: "shakeHead" },
+];
+const SOLDIER_POSES: Soldier1859Pose[] = ["row", "march", "toast", "play", "plantFlag"];
+
+/** Ep 8 design-review sheet: the Pig War, San Juan Island, 1859. */
+export const CastSheetEp08: React.FC = () => {
+  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
+  return (
+    <Paper>
+      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
+        <HalftoneDefs />
+        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
+          CAST SHEET
+        </text>
+        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
+          WEIRD HISTORY · EP08
+        </text>
+
+        {/* Row 1: the pig in every pose, then with the laurel */}
+        <Ground x0={50} x1={1030} y={R1} />
+        {PIG_POSES.map((p, i) => (
+          <g key={p}>
+            <Pig x={col(i, 5)} y={R1} scale={0.72} pose={p} phase={0.2} />
+            <Label x={col(i, 5)} y={R1 + 30}>{p.toUpperCase()}</Label>
+          </g>
+        ))}
+        <Pig x={col(4, 5)} y={R1} scale={0.72} pose="smug" laurel />
+        <Label x={col(4, 5)} y={R1 + 30}>SMUG · LAUREL</Label>
+
+        {/* Row 2a: the principals */}
+        <Ground x0={50} x1={1030} y={R2A} />
+        <Farmer x={col(0, 5)} y={R2A} scale={0.92} pose="stand" />
+        <Label x={col(0, 5)} y={R2A + 30}>FARMER · CUTLAR</Label>
+        <HbcMan x={col(1, 5)} y={R2A} scale={0.92} pose="stand" />
+        <Label x={col(1, 5)} y={R2A + 30}>HBC · GRIFFIN</Label>
+        <Soldier1859 x={col(2, 5) - 10} y={R2A} scale={0.92} side="us" pose="stand" />
+        <Label x={col(2, 5)} y={R2A + 30} color={ink.navy}>US INFANTRY</Label>
+        <Soldier1859 x={col(3, 5) - 10} y={R2A} scale={0.92} side="british" pose="stand" />
+        <Label x={col(3, 5)} y={R2A + 30} color={ink.brick}>ROYAL MARINE</Label>
+        <Admiral x={col(4, 5) - 20} y={R2A} scale={0.92} pose="telescope" />
+        <Label x={col(4, 5)} y={R2A + 30}>ADMIRAL BAYNES</Label>
+
+        {/* Row 2b: civilian and admiral poses */}
+        <Ground x0={50} x1={1030} y={R2B} />
+        {POSE_STRIP.map((e, i) => {
+          const cx = 100 + i * 134 - (e.pose === "aim" ? 30 : 0);
+          const s = 0.56;
+          return (
+            <g key={`${e.who}${e.pose}`}>
+              {e.who === "farmer" && <Farmer x={cx} y={R2B} scale={s} pose={e.pose} />}
+              {e.who === "hbc" && <HbcMan x={cx} y={R2B} scale={s} pose={e.pose} />}
+              {e.who === "admiral" && <Admiral x={cx} y={R2B} scale={s} pose={e.pose} phase={0.25} />}
+              <Label x={100 + i * 134} y={R2B + 26} size={15}>{e.pose.toUpperCase()}</Label>
+            </g>
+          );
+        })}
+
+        {/* Row 2c: soldier poses, US then British */}
+        <Ground x0={50} x1={1030} y={R2C} />
+        {(["us", "british"] as Side[]).flatMap((side, si) =>
+          SOLDIER_POSES.map((p, i) => {
+            const cx = 90 + (si * 5 + i) * 90;
+            return (
+              <g key={`${side}${p}`}>
+                <Soldier1859 x={cx} y={R2C} scale={0.46} side={side} pose={p} phase={p === "play" ? 0.15 : 0.3} />
+                <Label x={cx + 6} y={R2C + 26} size={14} color={side === "us" ? ink.navy : ink.brick}>
+                  {p.toUpperCase()}
+                </Label>
+              </g>
+            );
+          }),
+        )}
+
+        {/* Row 3: warship, the Kaiser, the map at two border states, the potato patch with its fence */}
+        <Ground x0={50} x1={1030} y={R3} />
+        <Warship x={200} y={R3 - 10} scale={0.36} bob={0.2} />
+        <Label x={200} y={R3 + 30}>WARSHIP · 1850s</Label>
+        <Kaiser x={395} y={R3} scale={0.6} pose="tap" />
+        <Label x={395} y={R3 + 30}>KAISER · TAP</Label>
+        <IslandMap x={592} y={R3 - 90} scale={0.27} border={0.5} />
+        <FlagPin x={592 + MAP_ISLAND[0] * 0.27 - 8} y={R3 - 90 + MAP_ISLAND[1] * 0.27} scale={0.32} side="us" />
+        <FlagPin x={592 + MAP_ISLAND[0] * 0.27 + 10} y={R3 - 90 + MAP_ISLAND[1] * 0.27 + 4} scale={0.32} side="british" wave={0.4} />
+        <Label x={592} y={R3 + 30} size={14}>MAP · BORDER 0.5 · PINS</Label>
+        <IslandMap x={778} y={R3 - 90} scale={0.27} border={1} owner="us" />
+        <Label x={778} y={R3 + 30} size={14}>BORDER 1 · OWNER US</Label>
+        <Fence x={945} y={R3 - 16} scale={0.36} width={380} />
+        <PotatoPatch x={945} y={R3} scale={0.36} rustle={0.6} phase={0.1} />
+        <Label x={945} y={R3 + 30} size={16}>PATCH · FENCE</Label>
+
+        {/* Row 4: tents, cannon, camp table, rowboat, and the framed portrait with the pig */}
+        <Ground x0={50} x1={1030} y={R4} />
+        <Tent x={110} y={R4} scale={0.5} side="us" />
+        <Label x={120} y={R4 + 30} size={16} color={ink.navy}>TENT · US</Label>
+        <Tent x={250} y={R4} scale={0.5} side="british" />
+        <Label x={250} y={R4 + 30} size={16} color={ink.brick}>TENT · BRITISH</Label>
+        <Cannon x={385} y={R4} scale={0.48} />
+        <Label x={390} y={R4 + 30} size={16}>CANNON</Label>
+        <CampTable x={545} y={R4} scale={0.4} bats />
+        <Label x={545} y={R4 + 30} size={16}>CAMP TABLE · BATS</Label>
+        <RowBoat x={700} y={R4 - 6} scale={0.3}>
+          <Soldier1859 x={-60} y={ROWBOAT_FLOOR[1]} scale={1} side="us" pose="row" phase={0.1} />
+          <Soldier1859 x={70} y={ROWBOAT_FLOOR[1]} scale={1} side="us" pose="row" phase={0.1} />
+        </RowBoat>
+        <Label x={700} y={R4 + 30} size={16}>ROWBOAT</Label>
+        <FramedPortrait x={885} y={R4} scale={0.6}>
+          <Pig x={-6} y={-12} scale={1.15} pose="smug" laurel />
+        </FramedPortrait>
+        <Label x={885} y={R4 + 30} size={16}>PORTRAIT · LAUREL PIG</Label>
+        <Pig x={985} y={R4} scale={0.22} pose="stand" />
+      </svg>
+      <SafeAreaGuide />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/Root.tsx	2026-12-07 17:04:32
+++ src/Root.tsx	2026-12-07 17:09:42
@@ -9,6 +9,7 @@
 import { CastSheetEp05 } from "./CastSheetEp05";
 import { CastSheetEp06 } from "./CastSheetEp06";
 import { CastSheetEp07 } from "./CastSheetEp07";
+import { CastSheetEp08 } from "./CastSheetEp08";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 import { Ep02 } from "./episodes/ep02/Ep02";
@@ -36,6 +37,7 @@
       <Still id="CastSheetEp05" component={CastSheetEp05} width={1080} height={1920} />
       <Still id="CastSheetEp06" component={CastSheetEp06} width={1080} height={1920} />
       <Still id="CastSheetEp07" component={CastSheetEp07} width={1080} height={1920} />
+      <Still id="CastSheetEp08" component={CastSheetEp08} width={1080} height={1920} />
       <Composition
         id="Ep01"
         component={Ep01}
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep06/scenes/Beat08Carriage.tsx src/episodes/ep06/scenes/Beat08Carriage.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep06/scenes/Beat08Carriage.tsx	2026-12-07 17:04:32
+++ src/episodes/ep06/scenes/Beat08Carriage.tsx	2026-12-07 17:06:30
@@ -155,8 +155,8 @@
               <Napoleon x={nx} y={nY} scale={NS} facing="right" pose="run" expression="shocked" phase={(f / 11) % 1} />
             </g>
           )}
-          {f >= inAt - 1 && f < inAt + 8 && (
-            <Dust x={doorX} y={GROUND - 160 * CS} r={60 + (f - inAt) * 6} opacity={1 - ramp(f, inAt + 2, inAt + 8)} />
+          {f >= inAt - 1 && f < inAt + 6 && (
+            <Dust x={doorX} y={GROUND - 160 * CS} r={60 + (f - inAt) * 6} />
           )}
           {/* the slam */}
           {f >= slam && f < slam + 10 && (
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep06/scenes/Beat11Defeated.tsx src/episodes/ep06/scenes/Beat11Defeated.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep06/scenes/Beat11Defeated.tsx	2026-12-07 17:04:32
+++ src/episodes/ep06/scenes/Beat11Defeated.tsx	2026-12-07 17:04:54
@@ -29,7 +29,7 @@
     [282, TOP + 4], [612, TOP + 2], [352, TOP + 6], [670, TOP + 4],
     [80, TOP + 128], [170, TOP + 150], [262, TOP + 138], [350, TOP + 156], [580, TOP + 152], [668, TOP + 136], [770, TOP + 150], [860, TOP + 130], [960, TOP + 146],
   ];
-  return spots.map(([x, y], i) => [x, y, (y > TOP + 40 ? 1.0 : 0.8) * (0.9 + r() * 0.2), r() < 0.65 ? "khaki" : "paper", x < NX ? "right" : "left", i * 2.4]);
+  return spots.map(([x, y], i) => [x, y, (y > TOP + 40 ? 1.25 : 1.0) * (0.9 + r() * 0.2), r() < 0.65 ? "khaki" : "paper", x < NX ? "right" : "left", i * 2.4]);
 })();
 
 /** A brick ribbon banner with an Anton line, sliding in from the left at `at`. */
@@ -134,7 +134,7 @@
         </Layer>
       </PushIn>
       <Layer>
-        <Banner f={f} at={4} text="EUROPE'S GREATEST GENERAL" y={232} />
+        <Banner f={f} at={4} text="EUROPE'S GREATEST GENERAL" y={210} />
         <InkedStamp f={f} at={stampAt} text="DEFEATED" x={510} y={960} color={ink.brick} size={140} rotateDeg={-12} plate />
       </Layer>
     </Paper>
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep06/scenes/parts/Placeholder.tsx src/episodes/ep06/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep06/scenes/parts/Placeholder.tsx	2026-12-07 17:04:32
+++ src/episodes/ep06/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
@@ -1,23 +0,0 @@
-import React from "react";
-import { Paper } from "../../../../kit/Paper";
-import { titleFont } from "../../../../kit/fonts";
-import { ink } from "../../../../kit/palette";
-import { BeatProps } from "../../timeline";
-
-/** Stand-in for a beat that is not built yet (beats 7–11 until Task 4). */
-export const placeholderBeat = (n: number): React.FC<BeatProps> => {
-  const P: React.FC<BeatProps> = () => (
-    <Paper>
-      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
-        <text x={475} y={900} textAnchor="middle" fontFamily={titleFont} fontSize={140} fill={ink.navy}>
-          BEAT {n}
-        </text>
-        <text x={475} y={1010} textAnchor="middle" fontFamily={titleFont} fontSize={60} fill={ink.brick}>
-          PLACEHOLDER
-        </text>
-      </svg>
-    </Paper>
-  );
-  P.displayName = `Beat${String(n).padStart(2, "0")}Placeholder`;
-  return P;
-};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/Ep07.tsx src/episodes/ep07/Ep07.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/Ep07.tsx	2026-12-07 17:04:32
+++ src/episodes/ep07/Ep07.tsx	2026-12-07 17:14:54
@@ -10,7 +10,11 @@
 import { Beat04Burst } from "./scenes/Beat04Burst";
 import { Beat05Wave } from "./scenes/Beat05Wave";
 import { Beat06Houses } from "./scenes/Beat06Houses";
-import { placeholderBeat } from "./scenes/parts/Placeholder";
+import { Beat07Toll } from "./scenes/Beat07Toll";
+import { Beat08Myth } from "./scenes/Beat08Myth";
+import { Beat09Inquest } from "./scenes/Beat09Inquest";
+import { Beat10Refund } from "./scenes/Beat10Refund";
+import { Beat11Today } from "./scenes/Beat11Today";
 
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
@@ -19,11 +23,11 @@
   4: Beat04Burst,
   5: Beat05Wave,
   6: Beat06Houses,
-  7: placeholderBeat(7),
-  8: placeholderBeat(8),
-  9: placeholderBeat(9),
-  10: placeholderBeat(10),
-  11: placeholderBeat(11),
+  7: Beat07Toll,
+  8: Beat08Myth,
+  9: Beat09Inquest,
+  10: Beat10Refund,
+  11: Beat11Today,
 };
 
 const SFX_VOLUME = 0.6;
@@ -41,6 +45,7 @@
  * dropped to `under` × level over DUCK frames and faded linearly to silence at the clip's end.
  * Measured: beat 5 rush (4.0 s = 120 f from 718) runs +44 f under beat 6, where `wall` lands on it.
  */
+// len = clip length in frames: public/ep07/sfx/rush.wav is 4.000 s (ffprobe); update it if rush.wav is regenerated.
 const SPILL: Record<string, { under: number; len: number }> = { rush: { under: 0.5, len: 120 } };
 const DUCK = 8;
 /**
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/Beat05Wave.tsx src/episodes/ep07/scenes/Beat05Wave.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/Beat05Wave.tsx	2026-12-07 17:04:32
+++ src/episodes/ep07/scenes/Beat05Wave.tsx	2026-12-07 17:07:14
@@ -18,7 +18,7 @@
 /** The street is drawn in "lane units", magnified Z× about (0, GROUND) so the lane fills the frame. */
 const Z = 1.45;
 const WALL = { x0: -20, x1: 420, top: 1020, breakX: 180 };
-const ROD_X = 470;
+const ROD_X = 330;
 /** The lane's far side: [x, scale, variant]. */
 const HOUSES: [number, number, 0 | 1 | 2][] = [
   [510, 1.15, 0],
@@ -61,17 +61,17 @@
           <FarRooftops y={HORIZON} spireX={860} seed={63} />
           <Smoke x={930} y={HORIZON - 260} t={f} />
           <ParentScale.Provider value={Z}>
-          <g transform={`translate(0,${GROUND}) scale(${Z}) translate(0,${-GROUND})`}>
-          {HOUSES.map(([x, s, v]) => (
-            <GeorgianHouse key={x} x={x} y={STREET} scale={s} variant={v} />
-          ))}
-          <Cobbles y={STREET} seed={29} />
-          {out && <SpeedStreaks x0={toe - 60} x1={toe + 260} y0={crestTop + 60} y1={GROUND - 30} t={f} n={8} seed={5} opacity={0.8} />}
-          {out && <PorterSheet x0={-30} x1={tail} y={GROUND} level={46} phase={f / 90} />}
-          <BeerWave x={waveX} y={GROUND} scale={waveS} progress={progress} height={height} />
-          <YardWall x0={WALL.x0} x1={WALL.x1} top={WALL.top} bottom={GROUND} breakX={WALL.breakX} crack={crack} open={out ? Math.min(1, run * 6) : 0} />
-          <FlyingBricks x={WALL.breakX + 120} y={(WALL.top + GROUND) / 2} t={f - rush} n={16} floor={GROUND + 40} />
-          </g>
+            <g transform={`translate(0,${GROUND}) scale(${Z}) translate(0,${-GROUND})`}>
+              {HOUSES.map(([x, s, v]) => (
+                <GeorgianHouse key={x} x={x} y={STREET} scale={s} variant={v} />
+              ))}
+              <Cobbles y={STREET} seed={29} />
+              {out && <SpeedStreaks x0={toe - 60} x1={toe + 260} y0={crestTop + 60} y1={GROUND - 30} t={f} n={8} seed={5} opacity={0.8} />}
+              {out && <PorterSheet x0={-30} x1={tail} y={GROUND} level={46} phase={f / 90} />}
+              <BeerWave x={waveX} y={GROUND} scale={waveS} progress={progress} height={height} />
+              <YardWall x0={WALL.x0} x1={WALL.x1} top={WALL.top} bottom={GROUND} breakX={WALL.breakX} crack={crack} open={out ? Math.min(1, run * 6) : 0} />
+              <FlyingBricks x={WALL.breakX + 120} y={(WALL.top + GROUND) / 2} t={f - rush} n={16} floor={GROUND + 40} />
+            </g>
           </ParentScale.Provider>
           <MeasureRod x={ROD_X * Z} top={GROUND - Z * (GROUND - crestTop)} bottom={GROUND - 4} label="15 FT?" opacity={rodOp} />
         </Layer>
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/Beat06Houses.tsx src/episodes/ep07/scenes/Beat06Houses.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/Beat06Houses.tsx	2026-12-07 17:04:32
+++ src/episodes/ep07/scenes/Beat06Houses.tsx	2026-12-07 17:07:14
@@ -71,20 +71,20 @@
             ))}
           </g>
           <ParentScale.Provider value={Z}>
-          <g transform={`translate(${cam},0) translate(0,${GROUND}) scale(${Z}) translate(0,${-GROUND})`}>
-            <GeorgianHouse x={130} y={STREET} scale={1.15} variant={2} />
-            <GeorgianHouse x={840} y={STREET} scale={1.12} variant={2} />
-            <GeorgianHouse x={1960} y={STREET} scale={1.15} variant={0} />
-            <PorterSheet x0={-420} x1={tail} y={GROUND} level={46} phase={f / 90} />
-            <SpeedStreaks x0={toe - 40} x1={toe + 240} y0={GROUND - 400} y1={GROUND - 30} t={f} n={7} seed={7} opacity={0.8 * (1 - breach)} />
-            <BeerWave x={waveX} y={GROUND} scale={waveS} progress={progress} height={height} />
-            {/* the houses and the pub are drawn over the wave, so they are seen being struck */}
-            <GeorgianHouse x={H1[0]} y={GROUND - 20} scale={H1[1]} variant={H1[2]} collapse={c1} />
-            <GeorgianHouse x={H2[0]} y={GROUND - 20} scale={H2[1]} variant={H2[2]} collapse={c2} />
-            {c1 > 0.6 && <PorterSheet x0={H1[0] - 200} x1={H2[0] + 200} y={GROUND + 6} level={22} phase={f / 80} />}
-            <PubFront x={PUB_X} y={GROUND - 10} scale={PUB_S} breach={breach} />
-            {breach > 0.5 && <PorterSheet x0={PUB_SIDE - 120} x1={PUB_X + 300} y={GROUND + 8} level={18 + 10 * breach} phase={f / 70} />}
-          </g>
+            <g transform={`translate(${cam},0) translate(0,${GROUND}) scale(${Z}) translate(0,${-GROUND})`}>
+                <GeorgianHouse x={130} y={STREET} scale={1.15} variant={2} />
+                <GeorgianHouse x={840} y={STREET} scale={1.12} variant={2} />
+                <GeorgianHouse x={1960} y={STREET} scale={1.15} variant={0} />
+                <PorterSheet x0={-420} x1={tail} y={GROUND} level={46} phase={f / 90} />
+                <SpeedStreaks x0={toe - 40} x1={toe + 240} y0={GROUND - 400} y1={GROUND - 30} t={f} n={7} seed={7} opacity={0.8 * (1 - breach)} />
+                <BeerWave x={waveX} y={GROUND} scale={waveS} progress={progress} height={height} />
+                {/* the houses and the pub are drawn over the wave, so they are seen being struck */}
+                <GeorgianHouse x={H1[0]} y={GROUND - 20} scale={H1[1]} variant={H1[2]} collapse={c1} />
+                <GeorgianHouse x={H2[0]} y={GROUND - 20} scale={H2[1]} variant={H2[2]} collapse={c2} />
+                {c1 > 0.6 && <PorterSheet x0={H1[0] - 200} x1={H2[0] + 200} y={GROUND + 6} level={22} phase={f / 80} />}
+                <PubFront x={PUB_X} y={GROUND - 10} scale={PUB_S} breach={breach} />
+                {breach > 0.5 && <PorterSheet x0={PUB_SIDE - 120} x1={PUB_X + 300} y={GROUND + 8} level={18 + 10 * breach} phase={f / 70} />}
+            </g>
           </ParentScale.Provider>
         </g>
       </Layer>
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/Beat07Toll.tsx src/episodes/ep07/scenes/Beat07Toll.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/Beat07Toll.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat07Toll.tsx	2026-12-07 17:16:33
@@ -0,0 +1,57 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { GeorgianHouse } from "../../../kit/figures/Georgian";
+import { BeatProps, ramp, smooth } from "../timeline";
+import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { FarRooftops, LondonSky, PorterSheet } from "./parts/London";
+import { TollCard } from "./parts/Aftermath";
+
+const HORIZON = 1060;
+const STREET = 1290;
+/** Ankle-deep: the still porter only just covers the doorsteps. */
+const LEVEL = 34;
+
+/**
+ * Beat 7: "Eight people lost their lives."
+ * Quiet. The lane after the flood, empty and still, lying ankle-deep in dark porter; where two
+ * houses stood there is a low heap of rubble. A plain paper card states the toll. No figures, no
+ * stamp, no slam, no SFX: the scene rises out of dark, the card fades in and out, and the only
+ * motion is a very slow push and the foam drifting on the surface.
+ */
+export const Beat07Toll: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const rise = 1 - smooth(ramp(f, 0, 22)); // fade up from dark
+  const cardIn = smooth(ramp(f, 8, 40));
+  const cardOut = 1 - smooth(ramp(f, d - 30, d - 6));
+  const card = Math.min(cardIn, cardOut);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={d} origin={[475, 1180]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <LondonSky horizon={HORIZON} />
+          <FarRooftops y={HORIZON} spireX={640} seed={71} />
+          <Cobbles y={HORIZON} seed={77} />
+          <GeorgianHouse x={95} y={STREET + 10} scale={1.3} variant={0} />
+          {/* where the two houses stood: one low heap of rubble */}
+          <GeorgianHouse x={430} y={STREET + 12} scale={1.15} variant={2} collapse={1} />
+          <GeorgianHouse x={610} y={STREET + 12} scale={1.15} variant={1} collapse={1} />
+          <GeorgianHouse x={900} y={STREET + 10} scale={1.3} variant={1} />
+          <PorterSheet x0={-60} x1={1140} y={STREET + 220} level={LEVEL + 220} phase={f / 900} />
+          {/* a quiet, grey wash over everything: no hard contrast in this beat */}
+          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} opacity={0.18} />
+        </Layer>
+      </PushIn>
+      {card > 0.01 && (
+        <Layer style={{ opacity: card }}>
+          <TollCard x={475} y={360} text="8 LIVES LOST" />
+        </Layer>
+      )}
+      {rise > 0.01 && <AbsoluteFill style={{ backgroundColor: ink.outline, opacity: rise }} />}
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/Beat08Myth.tsx src/episodes/ep07/scenes/Beat08Myth.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/Beat08Myth.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat08Myth.tsx	2026-12-07 17:25:10
@@ -0,0 +1,101 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { GeorgianHouse } from "../../../kit/figures/Georgian";
+import { Londoner, LondonerPose, LondonerVariant } from "../../../kit/figures/Londoner";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { FarRooftops, PorterSheet } from "./parts/London";
+import { MythTag, PrintDefs, PrintMount, PrintRule, PrintTitle, Tankard } from "./parts/Aftermath";
+
+/** The image area of the old print (screen px). */
+const P = { x0: 150, y0: 380, x1: 800, y1: 1100 };
+const BACK = 790; // the far pavement / house line inside the print
+const GUTTER = 1000; // bottom of the porter in the gutter
+const FAR = 958; // feet of the row standing at the far kerb
+const FRONT = 1096;
+
+/** Figures in the print: [x, foot y, scale, variant, pose, facing, tankard?]. */
+const CROWD: [number, number, number, LondonerVariant, LondonerPose, 1 | -1, boolean][] = [
+  [215, FAR, 0.78, "man", "stand", 1, true],
+  [395, FAR + 2, 0.78, "woman", "point", 1, false],
+  [580, FAR, 0.78, "worker", "stand", -1, true],
+  [745, FAR + 2, 0.78, "man", "stand", -1, true],
+  [300, FRONT, 0.92, "worker", "stand", 1, true],
+  [670, FRONT + 2, 0.92, "woman", "stand", -1, false],
+];
+
+/** Where a standing Londoner's front fist sits, figure-local (see Londoner `hang`). */
+const FIST: [number, number] = [26, -148];
+
+/**
+ * Beat 8: "Later stories claimed crowds drank from the gutters. Historians say there's little proof."
+ * An old print hangs on a plain wall: a faded, brown-grey engraving of a St Giles street with people
+ * standing at a gutter of porter, tankards in hand. It is framed as a later telling, not celebrated.
+ * On "Historians say there's little proof." a paper "MYTH?" tag swings in on its pin and the image
+ * pales; at the end the whole print fades away. Only the wind (from the timeline) under it; no SFX.
+ */
+export const Beat08Myth: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const doubt = segLocal(8, 1); // "Historians say there's little proof."
+  const printIn = smooth(ramp(f, 0, 16));
+  const printOut = 1 - smooth(ramp(f, d - 36, d - 6));
+  const print = Math.min(printIn, printOut);
+  const tag = ramp(f, doubt - 4, doubt + 32);
+  const pale = 0.3 + 0.3 * smooth(ramp(f, doubt, doubt + 50));
+  return (
+    <Paper>
+      <PushIn frame={f} duration={d} origin={[475, 760]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <PrintDefs />
+          {/* a plain plaster wall */}
+          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-khaki)" opacity={0.3} />
+          <rect x={0} y={0} width={1080} height={300} fill="url(#ht-navy)" opacity={0.12} />
+          <g opacity={print}>
+            <PrintMount x0={P.x0} y0={P.y0} x1={P.x1} y1={P.y1} pad={56} />
+            <defs>
+              <clipPath id="ep07-print-clip">
+                <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} />
+              </clipPath>
+            </defs>
+            <g clipPath="url(#ep07-print-clip)">
+              <g filter="url(#print-sepia)">
+                <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} fill={ink.paper} />
+                <FarRooftops y={BACK - 200} spireX={640} seed={83} />
+                <GeorgianHouse x={190} y={BACK} scale={0.9} variant={0} />
+                <GeorgianHouse x={390} y={BACK} scale={0.9} variant={1} />
+                <GeorgianHouse x={585} y={BACK} scale={0.9} variant={2} />
+                <GeorgianHouse x={785} y={BACK} scale={0.9} variant={0} />
+                <Cobbles y={BACK} seed={88} />
+                <PorterSheet x0={P.x0 - 20} x1={P.x1 + 20} y={GUTTER} level={34} phase={0.3} />
+                {CROWD.map(([x, y, s, v, pose, dir, mug], i) => (
+                  <g key={i}>
+                    <Londoner x={x} y={y} scale={s} variant={v} pose={pose} facing={dir} />
+                    {mug && <Tankard x={x + dir * FIST[0] * s} y={y + FIST[1] * s} s={s * 1.3} dir={dir} />}
+                  </g>
+                ))}
+              </g>
+              {/* engraver's hatch, foxing and age: the image pales as the doubt is voiced */}
+              <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} fill="url(#print-hatch)" opacity={0.12} />
+              <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} fill={ink.paper} opacity={pale} />
+              {[
+                [230, 470, 46],
+                [720, 560, 30],
+                [640, 1040, 38],
+              ].map(([cx, cy, r], i) => (
+                <circle key={i} cx={cx} cy={cy} r={r} fill="url(#ht-khaki)" opacity={0.5} />
+              ))}
+            </g>
+            <PrintRule x0={P.x0} y0={P.y0} x1={P.x1} y1={P.y1} />
+            <PrintTitle x={(P.x0 + P.x1) / 2} y={P.y1 + 92} text="THE BEER FLOOD · ST GILES" />
+            <MythTag x={470} y={440} t={tag} f={f} />
+          </g>
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/Beat09Inquest.tsx src/episodes/ep07/scenes/Beat09Inquest.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/Beat09Inquest.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat09Inquest.tsx	2026-12-07 17:24:32
@@ -0,0 +1,74 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { BENCH_TOP, Judge, JudgeBench } from "../../../kit/figures/Courtroom";
+import { InquestDoc } from "../../../kit/figures/Ledger";
+import { Londoner } from "../../../kit/figures/Londoner";
+import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { CourtWall } from "../../ep04/scenes/parts/Court";
+import { JuryBox } from "./parts/Rooms";
+import { JudgeFlatMouth, LondonerFlatMouth, PlainSeal } from "./parts/Faces";
+
+const DADO = 640;
+const FLOOR = 1010;
+const BENCH = { x: 640, s: 1.35 };
+const JURY = { top: 1190, bottom: 1500 };
+/** Jurors: [x, foot drop below the rail, variant]; the leftmost clears the frame edge. */
+const JURORS: [number, number, "man" | "worker"][] = [
+  [118, 112, "man"],
+  [248, 122, "worker"],
+  [375, 112, "man"],
+];
+/** The verdict: from the bench desk, sliding forward to fill the lower frame above the caption. */
+const DOC_FROM = { x: 600, y: FLOOR - BENCH_TOP * BENCH.s + 12, s: 0.32 };
+const DOC_TO = { x: 590, y: 1330, s: 1.95 };
+
+/**
+ * Beat 9: "An inquest called it an act of God. Nobody was to blame."
+ * The coroner's inquest: the judge at his bench, three plain jurors in the box. On the gavel sfx
+ * the gavel falls; the verdict sheet slides forward off the bench and fills the frame, and
+ * "ACT OF GOD" is stamped across it on the stamp sfx. Told straight: no gags, no faces pulled, and no smiles: the kit's faint
+ * smiles on the judge and jurors are flattened by parts/Faces, and the bench's star seal is covered
+ * by a plain roundel with a small shield.
+ */
+export const Beat09Inquest: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const gavelAt = sfxLocal(9, "gavel", 64);
+  const stampAt = sfxLocal(9, "stamp", 75);
+  const gavel = ramp(f, gavelAt - 7, gavelAt);
+  const slide = smooth(ramp(f, gavelAt - 2, stampAt - 1));
+  const stamp = ramp(f, stampAt - 1, stampAt + 4);
+  const shake = [jolt(f, gavelAt, 8, 10), jolt(f, stampAt, 10, 10)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]]);
+  const z = interpolate(f, [0, d], [1.04, 1.0]);
+  const doc = {
+    x: interpolate(slide, [0, 1], [DOC_FROM.x, DOC_TO.x]),
+    y: interpolate(slide, [0, 1], [DOC_FROM.y, DOC_TO.y]),
+    s: interpolate(slide, [0, 1], [DOC_FROM.s, DOC_TO.s]),
+  };
+  const t = `translate(${shake[0]},${shake[1]}) translate(475,700) scale(${z}) translate(-475,-700)`;
+  return (
+    <Paper>
+      <Layer>
+        <HalftoneDefs />
+        <SkyDefs />
+        <g transform={t}>
+          <CourtWall dado={DADO} floor={FLOOR} />
+          <JudgeBench x={BENCH.x} y={FLOOR} scale={BENCH.s} />
+          <PlainSeal x={BENCH.x} y={FLOOR} scale={BENCH.s} />
+          <Judge x={BENCH.x} y={FLOOR - BENCH_TOP * BENCH.s} scale={BENCH.s} gavel={gavel} facing="left" />
+          <JudgeFlatMouth x={BENCH.x} y={FLOOR - BENCH_TOP * BENCH.s} scale={BENCH.s} facing={-1} />
+          {/* the jurors, standing in their box, faced toward the bench */}
+          {JURORS.map(([x, dy, v]) => (
+            <g key={x}>
+              <Londoner x={x} y={JURY.top + dy} scale={1} variant={v} pose="stand" facing="right" />
+              <LondonerFlatMouth x={x} y={JURY.top + dy} scale={1} />
+            </g>
+          ))}
+          <JuryBox x0={-30} x1={460} top={JURY.top} bottom={JURY.bottom} />
+          {slide > 0 && <InquestDoc x={doc.x} y={doc.y} scale={doc.s} stamp stampProgress={stamp} />}
+        </g>
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/Beat10Refund.tsx src/episodes/ep07/scenes/Beat10Refund.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/Beat10Refund.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat10Refund.tsx	2026-12-07 17:24:32
@@ -0,0 +1,57 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Londoner } from "../../../kit/figures/Londoner";
+import { CoinPouch, LedgerPage } from "../../../kit/figures/Ledger";
+import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { ClerkArm, CountingRoom, Desk } from "./parts/Rooms";
+import { LondonerFlatMouth } from "./parts/Faces";
+
+const DADO = 1060;
+const DESK = { x0: -40, x1: 1120, top: 1150, bottom: 1520 };
+const OWNER = { x: 250, y: 1300, s: 1.75 };
+const LEDGER = { x: 610, s: 1.5 };
+const POUCH = { x: 840, s: 1.15 };
+
+/**
+ * Beat 10: "And the brewery even got its beer tax refunded."
+ * The brewery's counting house, its chimney smoking beyond the window. The owner stands at his
+ * desk; an excise ledger page slides across to him, "DUTY REFUNDED" is stamped on it (stamp sfx),
+ * and a clerk's hand pushes a small purse of coin over the desk. He gives a small nod. Dry, not
+ * gloating: his face stays neutral. He is drawn in 1814 dress (Londoner "man": top hat, tailcoat).
+ */
+export const Beat10Refund: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const stampAt = sfxLocal(10, "stamp", 63);
+  const ledgerIn = smooth(ramp(f, 4, 22));
+  const ledgerX = interpolate(ledgerIn, [0, 1], [1320, LEDGER.x]);
+  const stamp = ramp(f, stampAt - 1, stampAt + 4);
+  const pouchAt = stampAt + 4;
+  const pouchIn = smooth(ramp(f, pouchAt, pouchAt + 12));
+  const armOut = smooth(ramp(f, pouchAt + 13, pouchAt + 23));
+  const pouchX = interpolate(pouchIn, [0, 1], [1260, POUCH.x]);
+  // a small, courteous bow once the purse lands: tilt forward about his feet and back
+  const nod = Math.sin(Math.PI * ramp(f, pouchAt + 13, pouchAt + 27)) * 4;
+  const shake = jolt(f, stampAt, 9, 10);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={d} origin={[475, 1000]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <CountingRoom dado={DADO} win={{ x0: 560, x1: 900, top: 250, sill: 720 }} f={f} />
+          <g transform={`rotate(${nod} ${OWNER.x} ${OWNER.y})`}>
+            <Londoner x={OWNER.x} y={OWNER.y} scale={OWNER.s} variant="man" pose="stand" facing="right" />
+            <LondonerFlatMouth x={OWNER.x} y={OWNER.y} scale={OWNER.s} />
+          </g>
+          <Desk x0={DESK.x0} x1={DESK.x1} top={DESK.top} bottom={DESK.bottom} />
+          {/* the excise page stands on the desk, propped for him to read */}
+          <LedgerPage x={ledgerX} y={DESK.top + 4} scale={LEDGER.s} stamp stampProgress={stamp} />
+          {pouchIn > 0 && <CoinPouch x={pouchX} y={DESK.top + 8} scale={POUCH.s} />}
+          {pouchIn > 0 && armOut < 1 && <ClerkArm hx={pouchX + 60 + 400 * armOut} hy={DESK.top - 60} />}
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/Beat11Today.tsx src/episodes/ep07/scenes/Beat11Today.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/Beat11Today.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat11Today.tsx	2026-12-07 17:17:11
@@ -0,0 +1,60 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Plaque, TheatreFacade } from "../../../kit/figures/Georgian";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { EveningSky, ModernBlock, Passerby, Pavement, StreetLamp } from "./parts/Today";
+
+const STREET = 1262;
+const THEATRE = { x: 585, s: 1.05 };
+const PLAQUE = { x: 150, y: 1040, s: 1.4 };
+/** Push-in on "Few who pass by…": about the plaque's side, so the marquee type stays left of x 950. */
+const ZOOM = { to: 1.12, o: [170, 1000] as [number, number] };
+
+/** Passers-by: [start x, foot y, height, speed px/f, coat, bag?, long coat?, phase offset]. */
+const WALKERS: [number, number, number, number, string, boolean, boolean, number][] = [
+  [-40, STREET + 30, 128, 1.25, ink.navy2, false, true, 0],
+  [380, STREET + 26, 120, -1.1, ink.brick, true, false, 0.4],
+  [820, STREET + 34, 132, -1.3, ink.khaki, false, true, 0.7],
+  [160, STREET + 62, 146, 1.05, ink.brick, false, false, 0.2],
+  [1000, STREET + 66, 150, -1.2, ink.navy, true, true, 0.55],
+];
+
+/**
+ * Beat 11: "Today, a theatre stands where the brewery was. Few who pass by know what happened here."
+ * Evening on the same spot now: a generic theatre front (no real name or logo) whose marquee bulbs
+ * light in a chase, plain modern blocks either side, a street lamp. Tiny passers-by stroll past in
+ * both directions without looking up. On "Few who pass by…" the camera eases toward the small
+ * round plaque on the neighbouring wall, and a glint crosses it.
+ */
+export const Beat11Today: React.FC<BeatProps> = ({ beatFrame: f }) => {
+  const few = segLocal(11, 2); // "Few who pass by know what happened here."
+  const lights = ramp(f, 4, 44);
+  const push = smooth(ramp(f, few - 10, few + 60));
+  const z = interpolate(push, [0, 1], [1, ZOOM.to]);
+  const glint = ramp(f, few + 24, few + 58);
+  const cam = `translate(${ZOOM.o[0]},${ZOOM.o[1]}) scale(${z}) translate(${-ZOOM.o[0]},${-ZOOM.o[1]})`;
+  return (
+    <Paper>
+      <Layer>
+        <HalftoneDefs />
+        <SkyDefs />
+        <g transform={cam}>
+          <EveningSky horizon={STREET} />
+          <ModernBlock x0={-60} x1={262} top={560} y={STREET} fill={ink.brick} seed={5} />
+          <ModernBlock x0={850} x1={1140} top={640} y={STREET} fill={ink.navy2} seed={9} />
+          <TheatreFacade x={THEATRE.x} y={STREET} scale={THEATRE.s} lights={lights} />
+          <Plaque x={PLAQUE.x} y={PLAQUE.y} scale={PLAQUE.s} glint={glint} />
+          <Pavement y={STREET} />
+          <StreetLamp x={965} y={STREET + 40} h={520} />
+          {WALKERS.map(([x0, y, h, v, coat, bag, long, ph], i) => (
+            <Passerby key={i} x={x0 + v * f} y={y} h={h} phase={(f / 34 + ph) % 1} dir={v > 0 ? 1 : -1} coat={coat} bag={bag} long={long} />
+          ))}
+        </g>
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/parts/Aftermath.tsx src/episodes/ep07/scenes/parts/Aftermath.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/parts/Aftermath.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/parts/Aftermath.tsx	2026-12-07 17:17:56
@@ -0,0 +1,115 @@
+import React from "react";
+import { bodyFont, titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+
+/**
+ * Ep07 aftermath pieces: the plain toll card (beat 7), and the "old print" of the gutter myth
+ * (beat 8): a tritone print filter in ink colours only, an engraver's hatch, a print mount, a
+ * small tankard, and the paper "MYTH?" tag.
+ */
+
+/** A plain paper card with one line of type, centred on (x, y). No stamp, no ornament. */
+export const TollCard: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
+  <g transform={`translate(${x},${y})`}>
+    <rect x={-350 + 10} y={-110 + 12} width={700} height={220} fill={ink.outline} opacity={0.85} />
+    <rect x={-350} y={-110} width={700} height={220} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+    <rect x={-330} y={-90} width={660} height={180} fill="none" stroke={ink.outline} strokeWidth={2} opacity={0.5} />
+    <text x={0} y={34} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={96} letterSpacing={4} fill={ink.outline}>
+      {text}
+    </text>
+  </g>
+);
+
+/**
+ * `#print-sepia`: maps luminance onto a tritone of the episode inks (outline → khaki → paper), so
+ * a full-colour group turns into a faded brown-grey old print without leaving the palette.
+ */
+export const PrintDefs: React.FC = () => (
+  <defs>
+    <filter id="print-sepia" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
+      <feColorMatrix type="matrix" values="0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0 0 0 1 0" />
+      <feComponentTransfer>
+        <feFuncR type="table" tableValues="0.098 0.604 0.949" />
+        <feFuncG type="table" tableValues="0.082 0.561 0.902" />
+        <feFuncB type="table" tableValues="0.102 0.337 0.784" />
+      </feComponentTransfer>
+    </filter>
+    <pattern id="print-hatch" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
+      <path d="M0,4.5 L9,4.5" stroke={ink.outline} strokeWidth={1.4} />
+    </pattern>
+  </defs>
+);
+
+/** The print's mount: a paper card with a drop shadow, a plate-mark and a double rule round the image. */
+export const PrintMount: React.FC<{ x0: number; y0: number; x1: number; y1: number; pad: number }> = ({ x0, y0, x1, y1, pad }) => {
+  const w = x1 - x0;
+  const h = y1 - y0;
+  return (
+    <g>
+      <rect x={x0 - pad + 14} y={y0 - pad + 16} width={w + 2 * pad} height={h + 2 * pad + 70} fill={ink.outline} opacity={0.75} />
+      <rect x={x0 - pad} y={y0 - pad} width={w + 2 * pad} height={h + 2 * pad + 70} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+      <rect x={x0 - pad} y={y0 - pad} width={w + 2 * pad} height={h + 2 * pad + 70} fill="url(#ht-khaki)" opacity={0.25} />
+      {/* plate-mark pressed into the paper */}
+      <rect x={x0 - 14} y={y0 - 14} width={w + 28} height={h + 28} fill="none" stroke={ink.khaki} strokeWidth={3} opacity={0.8} />
+    </g>
+  );
+};
+
+/** The double rule drawn over the image's edge (drawn after the image). */
+export const PrintRule: React.FC<{ x0: number; y0: number; x1: number; y1: number }> = ({ x0, y0, x1, y1 }) => (
+  <g fill="none" stroke={ink.outline}>
+    <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} strokeWidth={5} />
+    <rect x={x0 - 8} y={y0 - 8} width={x1 - x0 + 16} height={y1 - y0 + 16} strokeWidth={1.6} opacity={0.7} />
+  </g>
+);
+
+/** A small engraved title under the image, in the print's margin. */
+export const PrintTitle: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
+  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={500} fontSize={30} letterSpacing={6} fill={ink.outline} opacity={0.75}>
+    {text}
+  </text>
+);
+
+/**
+ * A small wooden tankard hanging from a hand at (x, y) (the handle in the fist), `s` = scale of the
+ * figure holding it; `dir` = the figure's facing. About 36 × 42 units at s = 1.
+ */
+export const Tankard: React.FC<{ x: number; y: number; s: number; dir?: 1 | -1 }> = ({ x, y, s, dir = 1 }) => (
+  <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
+    {/* held side-on by its handle: the loop in the fist, the body just in front of the hand */}
+    <path d="M8,-10 Q-10,4 8,18" fill="none" stroke={ink.outline} strokeWidth={10} strokeLinecap="round" />
+    <path d="M8,-10 Q-10,4 8,18" fill="none" stroke={ink.khaki} strokeWidth={4} strokeLinecap="round" />
+    <path d="M6,-16 L36,-16 L35,26 L7,26 Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+    <path d="M7,-6 L35,-6 M7,16 L35,16" stroke={ink.navy} strokeWidth={4} />
+    <path d="M3,-16 L39,-16" stroke={ink.outline} strokeWidth={6} strokeLinecap="round" />
+  </g>
+);
+
+/**
+ * The paper tag that reads "MYTH?": a luggage-tag card hanging by a short string from a pin at
+ * (x, y), its eyelet end up. `t` 0..1 = how far it has swung in and settled (0 = hidden),
+ * `f` for a faint sway. The card hangs down-right at about 24 degrees once settled.
+ */
+export const MythTag: React.FC<{ x: number; y: number; t: number; f: number; text?: string }> = ({ x, y, t, f, text = "MYTH?" }) => {
+  if (t <= 0) return null;
+  // a damped swing that settles at the hanging angle
+  const k = 1 - t;
+  const swing = 24 - 50 * k * Math.cos(k * 6) + Math.sin(f / 22) * 1.2;
+  const W = 340;
+  const H = 150;
+  const L = 40; // string length to the eyelet
+  const card = `M${L},${-H / 2 + 34} L${L + 34},${-H / 2} L${L + W},${-H / 2} L${L + W},${H / 2} L${L + 34},${H / 2} L${L},${H / 2 - 34} Z`;
+  return (
+    <g transform={`translate(${x},${y}) rotate(${swing})`} opacity={Math.min(1, t * 3)}>
+      <path d={`M0,0 L${L + 26},0`} stroke={ink.outline} strokeWidth={4} />
+      <path d={card} fill={ink.outline} transform="translate(8,9)" opacity={0.85} />
+      <path d={card} fill={ink.paper} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+      <path d={card} fill="url(#ht-khaki)" opacity={0.2} />
+      <circle cx={L + 26} cy={0} r={11} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
+      <text x={L + 52 + (W - 52) / 2} y={30} textAnchor="middle" fontFamily={titleFont} fontSize={84} letterSpacing={4} fill={ink.brick}>
+        {text}
+      </text>
+      <circle r={10} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/parts/Faces.tsx src/episodes/ep07/scenes/parts/Faces.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/parts/Faces.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/parts/Faces.tsx	2026-12-07 17:24:17
@@ -0,0 +1,59 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+import { strokeFor, offFor } from "../../../../kit/figures/shared";
+
+/**
+ * Scene-side face and prop overrides for the sober beats, so the kit stays untouched:
+ * - The kit's neutral mouths (Londoner `MedFace`, the Ep04 `Judge`) curve up very slightly. These
+ *   overlays paint skin over that curve and draw a flat, level line in its place. Pass the same
+ *   x / y / scale / facing as the figure, and draw the overlay straight after it.
+ * - `PlainSeal` covers the `JudgeBench` star seal with a plain roundel and a small shield, so the
+ *   bench doesn't read as a US court.
+ */
+
+const Flat: React.FC<{ cx: number; cy: number; hw: number; patchRx: number; patchRy: number; lw: number }> = ({ cx, cy, hw, patchRx, patchRy, lw }) => (
+  <g>
+    <ellipse cx={cx} cy={cy + 1} rx={patchRx} ry={patchRy} fill={ink.skin} />
+    <path d={`M${cx - hw},${cy} L${cx + hw},${cy}`} stroke={ink.outline} strokeWidth={lw} strokeLinecap="round" />
+  </g>
+);
+
+/**
+ * Flat mouth for a `Londoner` in the "stand" pose (head at -270, face drawn at 0.85; the kit's
+ * mouth is "M-6,21 Q0,24 6,21" face-local). Faces only render at screen scale >= 0.45.
+ */
+export const LondonerFlatMouth: React.FC<{ x: number; y: number; scale: number; facing?: 1 | -1 }> = ({ x, y, scale, facing = 1 }) => {
+  if (scale < 0.45) return null;
+  const w = strokeFor(scale, scale);
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * facing},${scale})`}>
+      <Flat cx={0} cy={-270 + 0.85 * 22} hw={5.4} patchRx={7.2} patchRy={3.6} lw={w * 0.7} />
+    </g>
+  );
+};
+
+/** Flat mouth for the Ep04 `Judge` (drawn at 1.3× his scale; mouth "M-7,22 Q0,24 7,22" head-local at y -186). */
+export const JudgeFlatMouth: React.FC<{ x: number; y: number; scale: number; facing?: 1 | -1 }> = ({ x, y, scale, facing = 1 }) => {
+  const k = scale * 1.3;
+  const w = strokeFor(k, k);
+  return (
+    <g transform={`translate(${x},${y}) scale(${k * facing},${k})`}>
+      <Flat cx={0} cy={-186 + 22.6} hw={7} patchRx={9} patchRy={3.4} lw={w * 0.32} />
+    </g>
+  );
+};
+
+/** A plain mustard roundel with a small brick shield, over the `JudgeBench` seal (bench-local 0,-140, r 44). */
+export const PlainSeal: React.FC<{ x: number; y: number; scale: number }> = ({ x, y, scale }) => {
+  const w = strokeFor(scale, scale);
+  const off = offFor(scale, scale);
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <circle cx={off} cy={-140 + off} r={46} fill={ink.outline} />
+      <circle cx={0} cy={-140} r={46} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.8} />
+      <circle cx={0} cy={-140} r={33} fill="none" stroke={ink.outline} strokeWidth={w * 0.35} />
+      <path d="M-15,-160 L15,-160 L15,-142 Q15,-126 0,-118 Q-15,-126 -15,-142 Z" fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinejoin="round" />
+      <path d="M0,-156 L0,-124 M-11,-146 L11,-146" stroke={ink.paper} strokeWidth={w * 0.3} strokeLinecap="round" />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/parts/London.tsx src/episodes/ep07/scenes/parts/London.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/parts/London.tsx	2026-12-07 17:04:32
+++ src/episodes/ep07/scenes/parts/London.tsx	2026-12-07 17:07:06
@@ -170,16 +170,21 @@
   );
 };
 
-/** The vat house inside: a sooty brick back wall with tall arched windows, and a plank floor. */
-export const VatHouse: React.FC<{ floor: number }> = ({ floor }) => {
-  const wins = [120, 475, 830];
+/**
+ * The vat house inside: a sooty brick back wall with tall arched windows, and a plank floor. It spans
+ * well past the frame (x -700..1800, from y -800) so zoomed and panned cameras never run off it.
+ */
+export const VatHouse: React.FC<{ floor: number; x0?: number; x1?: number; top?: number }> = ({ floor, x0 = -700, x1 = 1800, top = -800 }) => {
+  const wide = x1 - x0;
+  const wins: number[] = [];
+  for (let wx = 120 - 355 * Math.ceil((120 - x0) / 355); wx <= x1; wx += 355) wins.push(wx);
   const planks: string[] = [];
-  for (let i = -14; i <= 14; i++) planks.push(`M${475 + i * 24},${floor} L${475 + i * 150},${H}`);
+  for (let i = -40; i <= 40; i++) planks.push(`M${475 + i * 24},${floor} L${475 + i * 150},${H}`);
   return (
     <g>
-      <rect x={0} y={0} width={W} height={floor} fill={ink.brick} />
-      <rect x={0} y={0} width={W} height={floor} fill="url(#ht-ink)" opacity={0.42} />
-      <Courses x0={0} x1={W} top={0} bottom={floor} h={30} />
+      <rect x={x0} y={top} width={wide} height={floor - top} fill={ink.brick} />
+      <rect x={x0} y={top} width={wide} height={floor - top} fill="url(#ht-ink)" opacity={0.42} />
+      <Courses x0={x0} x1={x1} top={top} bottom={floor} h={30} />
       {wins.map((wx) => (
         <g key={wx}>
           <path d={`M${wx - 90},${floor - 260} L${wx - 90},${330} Q${wx},${200} ${wx + 90},${330} L${wx + 90},${floor - 260} Z`} fill={ink.outline} transform="translate(8,8)" />
@@ -188,11 +193,10 @@
           <path d={`M${wx},${floor - 260} L${wx},${232} M${wx - 90},${floor - 470} L${wx + 90},${floor - 470} M${wx - 90},${floor - 680} L${wx + 90},${floor - 680} M${wx - 90},${480} L${wx + 90},${480}`} stroke={ink.navy} strokeWidth={6} />
         </g>
       ))}
-      {/* light shafts falling across the floor */}
-      <rect x={0} y={floor} width={W} height={H - floor} fill={ink.khaki} />
-      <rect x={0} y={floor} width={W} height={H - floor} fill="url(#ht-navy)" opacity={0.25} />
+      <rect x={x0} y={floor} width={wide} height={H - floor + 400} fill={ink.khaki} />
+      <rect x={x0} y={floor} width={wide} height={H - floor + 400} fill="url(#ht-navy)" opacity={0.25} />
       <path d={planks.join(" ")} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
-      <path d={`M0,${floor} L${W},${floor}`} stroke={ink.outline} strokeWidth={6} />
+      <path d={`M${x0},${floor} L${x1},${floor}`} stroke={ink.outline} strokeWidth={6} />
     </g>
   );
 };
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/parts/Placeholder.tsx src/episodes/ep07/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/parts/Placeholder.tsx	2026-12-07 17:04:32
+++ src/episodes/ep07/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
@@ -1,23 +0,0 @@
-import React from "react";
-import { Paper } from "../../../../kit/Paper";
-import { titleFont } from "../../../../kit/fonts";
-import { ink } from "../../../../kit/palette";
-import { BeatProps } from "../../timeline";
-
-/** Stand-in for a beat that is not built yet (beats 7–11 until Task 4). */
-export const placeholderBeat = (n: number): React.FC<BeatProps> => {
-  const P: React.FC<BeatProps> = () => (
-    <Paper>
-      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
-        <text x={475} y={900} textAnchor="middle" fontFamily={titleFont} fontSize={140} fill={ink.navy}>
-          BEAT {n}
-        </text>
-        <text x={475} y={1010} textAnchor="middle" fontFamily={titleFont} fontSize={60} fill={ink.brick}>
-          PLACEHOLDER
-        </text>
-      </svg>
-    </Paper>
-  );
-  P.displayName = `Beat${String(n).padStart(2, "0")}Placeholder`;
-  return P;
-};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/parts/Rooms.tsx src/episodes/ep07/scenes/parts/Rooms.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/parts/Rooms.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/parts/Rooms.tsx	2026-12-07 17:13:30
@@ -0,0 +1,103 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+import { W } from "../../../ep01/scenes/parts/Backdrop";
+import { FarRooftops, Smoke } from "./London";
+
+/**
+ * Ep07 interiors: the inquest's jury box (beat 9), and the brewery's counting house (beat 10):
+ * panelled wall, a window onto the brewery chimney, the owner's desk and a clerk's arm.
+ */
+
+/** A panelled wooden jury box front from x0 to x1, its rail at `top`, down to `bottom`. */
+export const JuryBox: React.FC<{ x0: number; x1: number; top: number; bottom: number }> = ({ x0, x1, top, bottom }) => {
+  const n = Math.max(1, Math.round((x1 - x0) / 150));
+  const pw = (x1 - x0) / n;
+  return (
+    <g>
+      <rect x={x0 + 10} y={top + 12} width={x1 - x0} height={bottom - top} fill={ink.outline} opacity={0.85} />
+      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
+      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill="url(#ht-navy)" opacity={0.5} />
+      {Array.from({ length: n }).map((_, i) => (
+        <rect key={i} x={x0 + i * pw + 22} y={top + 50} width={pw - 44} height={bottom - top - 80} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.6} />
+      ))}
+      {/* the rail */}
+      <rect x={x0 - 14} y={top - 8} width={x1 - x0 + 28} height={28} rx={6} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+      <path d={`M${x0 - 4},${top} L${x1 + 4},${top}`} stroke={ink.mustard} strokeWidth={3} opacity={0.6} />
+    </g>
+  );
+};
+
+/**
+ * The counting house: a khaki-washed plaster wall over a navy dado, and one tall sash window
+ * (x0..x1, top..sill) looking out on the far rooftops and the brewery's smoking chimney.
+ */
+export const CountingRoom: React.FC<{ dado: number; win: { x0: number; x1: number; top: number; sill: number }; f: number }> = ({ dado, win, f }) => {
+  const { x0, x1, top, sill } = win;
+  const ww = x1 - x0;
+  const cx = (x0 + x1) / 2;
+  return (
+    <g>
+      <rect x={0} y={0} width={W} height={1920} fill={ink.paper} />
+      <rect x={0} y={0} width={W} height={1920} fill="url(#ht-khaki)" opacity={0.45} />
+      <rect x={0} y={0} width={W} height={260} fill="url(#ht-navy)" opacity={0.16} />
+      {/* window: the view, then the frame and glazing bars */}
+      <defs>
+        <clipPath id="ep07-counting-win">
+          <rect x={x0} y={top} width={ww} height={sill - top} />
+        </clipPath>
+      </defs>
+      <rect x={x0 + 12} y={top + 12} width={ww} height={sill - top} fill={ink.outline} opacity={0.85} />
+      <g clipPath="url(#ep07-counting-win)">
+        <rect x={x0} y={top} width={ww} height={sill - top} fill={ink.paper} />
+        <rect x={x0} y={top} width={ww} height={sill - top} fill="url(#ht-navy)" opacity={0.18} />
+        <FarRooftops y={sill + 20} spireX={x0 + ww * 0.25} seed={95} />
+        {/* the brewery chimney */}
+        <rect x={cx + 40} y={top + 120} width={46} height={sill - top} fill={ink.brick} stroke={ink.outline} strokeWidth={5} />
+        <rect x={cx + 40} y={top + 120} width={46} height={sill - top} fill="url(#ht-brick)" opacity={0.5} />
+        <rect x={cx + 34} y={top + 112} width={58} height={16} fill={ink.navy} stroke={ink.outline} strokeWidth={4} />
+        <Smoke x={cx + 63} y={top + 104} t={f} scale={0.9} />
+      </g>
+      <rect x={x0} y={top} width={ww} height={sill - top} fill="none" stroke={ink.outline} strokeWidth={14} />
+      <rect x={x0} y={top} width={ww} height={sill - top} fill="none" stroke={ink.paper} strokeWidth={5} />
+      <path
+        d={`M${cx},${top} L${cx},${sill} M${x0},${top + (sill - top) / 2} L${x1},${top + (sill - top) / 2} M${x0},${top + (sill - top) / 4} L${x1},${top + (sill - top) / 4} M${x0},${top + (3 * (sill - top)) / 4} L${x1},${top + (3 * (sill - top)) / 4}`}
+        stroke={ink.navy}
+        strokeWidth={7}
+      />
+      <rect x={x0 - 24} y={sill} width={ww + 48} height={24} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+      {/* dado */}
+      <rect x={0} y={dado} width={W} height={1920 - dado} fill={ink.navy} />
+      <rect x={0} y={dado} width={W} height={1920 - dado} fill="url(#ht-ink)" opacity={0.2} />
+      <path d={`M0,${dado} L${W},${dado}`} stroke={ink.outline} strokeWidth={10} />
+      <path d={`M0,${dado + 9} L${W},${dado + 9}`} stroke={ink.mustard} strokeWidth={3} opacity={0.6} />
+    </g>
+  );
+};
+
+/** The owner's broad desk seen from the front: a khaki-leather top edge and a panelled brick front. */
+export const Desk: React.FC<{ x0: number; x1: number; top: number; bottom: number }> = ({ x0, x1, top, bottom }) => (
+  <g>
+    <rect x={x0 + 12} y={top + 14} width={x1 - x0} height={bottom - top} fill={ink.outline} opacity={0.85} />
+    <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
+    <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill="url(#ht-navy)" opacity={0.45} />
+    {[0, 1, 2].map((i) => {
+      const pw = (x1 - x0 - 80) / 3;
+      return <rect key={i} x={x0 + 40 + i * pw + 14} y={top + 70} width={pw - 28} height={bottom - top - 110} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.55} />;
+    })}
+    <rect x={x0 - 20} y={top - 6} width={x1 - x0 + 40} height={40} rx={6} fill={ink.khaki} stroke={ink.outline} strokeWidth={7} />
+    <rect x={x0 - 20} y={top - 6} width={x1 - x0 + 40} height={40} rx={6} fill="url(#ht-navy)" opacity={0.25} />
+    <path d={`M${x0 - 10},${top + 2} L${x1 + 10},${top + 2}`} stroke={ink.paper} strokeWidth={3} opacity={0.5} />
+  </g>
+);
+
+/** A clerk's arm reaching in from the right edge, the hand at (hx, hy): navy sleeve, paper cuff. */
+export const ClerkArm: React.FC<{ hx: number; hy: number }> = ({ hx, hy }) => (
+  <g strokeLinecap="round" strokeLinejoin="round">
+    <path d={`M1200,${hy - 60} L${hx + 70},${hy - 6}`} stroke={ink.outline} strokeWidth={64} />
+    <path d={`M1200,${hy - 60} L${hx + 70},${hy - 6}`} stroke={ink.navy} strokeWidth={50} />
+    <path d={`M${hx + 86},${hy - 26} L${hx + 70},${hy + 14}`} stroke={ink.outline} strokeWidth={30} />
+    <path d={`M${hx + 86},${hy - 26} L${hx + 70},${hy + 14}`} stroke={ink.paper} strokeWidth={18} />
+    <ellipse cx={hx + 34} cy={hy} rx={40} ry={24} fill={ink.skin} stroke={ink.outline} strokeWidth={7} />
+    <path d={`M${hx + 10},${hy - 8} L${hx + 34},${hy - 8} M${hx + 8},${hy + 6} L${hx + 30},${hy + 6}`} stroke={ink.outline} strokeWidth={3} opacity={0.6} />
+  </g>
+);
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/parts/Today.tsx src/episodes/ep07/scenes/parts/Today.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/episodes/ep07/scenes/parts/Today.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/parts/Today.tsx	2026-12-07 17:14:23
@@ -0,0 +1,113 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+import { rng, W, H } from "../../../ep01/scenes/parts/Backdrop";
+
+/**
+ * Ep07 present day (beat 11): an evening sky, plain modern street blocks with lit windows, a
+ * paved pavement, a street lamp, and tiny faceless passers-by in modern coats.
+ */
+
+/** Evening: navy overhead, a navy2 band, and a low mustard glow at the horizon; a few stars. */
+export const EveningSky: React.FC<{ horizon: number }> = ({ horizon }) => {
+  const r = rng(41);
+  return (
+    <g>
+      <rect x={0} y={0} width={W} height={horizon + 4} fill={ink.navy} />
+      <rect x={0} y={horizon - 640} width={W} height={640} fill={ink.navy2} opacity={0.9} />
+      <rect x={0} y={horizon - 640} width={W} height={180} fill="url(#ht-navy)" opacity={0.6} />
+      <rect x={0} y={horizon - 300} width={W} height={300} fill={ink.mustard} opacity={0.35} />
+      <rect x={0} y={horizon - 300} width={W} height={300} fill="url(#ht-mustard)" opacity={0.6} />
+      {Array.from({ length: 14 }).map((_, i) => (
+        <circle key={i} cx={40 + r() * 1000} cy={180 + r() * 420} r={2 + r() * 2.5} fill={ink.paper} opacity={0.75} />
+      ))}
+    </g>
+  );
+};
+
+/**
+ * A plain modern block from x0 to x1, top `top`, standing on `y`: flat brick or navy2 face with a
+ * grid of windows, some lit mustard (deterministic from `seed`).
+ */
+export const ModernBlock: React.FC<{ x0: number; x1: number; top: number; y: number; fill?: string; seed?: number }> = ({ x0, x1, top, y, fill = ink.brick, seed = 3 }) => {
+  const r = rng(seed);
+  const w = x1 - x0;
+  const cols = Math.max(1, Math.floor((w - 30) / 70));
+  const rows = Math.max(1, Math.floor((y - top - 200) / 90));
+  const gap = (w - cols * 40) / (cols + 1);
+  const wins: React.ReactNode[] = [];
+  for (let rr = 0; rr < rows; rr++)
+    for (let c = 0; c < cols; c++) {
+      const lit = r() < 0.45;
+      wins.push(
+        <rect key={`${rr}-${c}`} x={x0 + gap + c * (40 + gap)} y={top + 50 + rr * 90} width={40} height={56} fill={lit ? ink.mustard : ink.navy} stroke={ink.outline} strokeWidth={4} />,
+      );
+    }
+  return (
+    <g>
+      <rect x={x0 + 10} y={top + 10} width={w} height={y - top} fill={ink.outline} opacity={0.85} />
+      <rect x={x0} y={top} width={w} height={y - top} fill={fill} stroke={ink.outline} strokeWidth={7} />
+      <rect x={x0} y={top} width={w} height={y - top} fill="url(#ht-navy)" opacity={0.45} />
+      {wins}
+      {/* shop band at street level */}
+      <rect x={x0} y={y - 150} width={w} height={150} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+      <rect x={x0 + 20} y={y - 120} width={w - 40} height={120} fill={ink.mustard} opacity={0.55} stroke={ink.outline} strokeWidth={4} />
+    </g>
+  );
+};
+
+/** Paved pavement from `y` down: khaki flags with ink joints, a paper kerb line near the bottom. */
+export const Pavement: React.FC<{ y: number }> = ({ y }) => {
+  const d: string[] = [];
+  for (let k = 0, yy = y + 40; yy < H; k++, yy += 40 + k * 14) d.push(`M0,${yy} L${W},${yy}`);
+  for (let i = -6; i <= 12; i++) d.push(`M${475 + i * 90},${y} L${475 + i * 260},${H}`);
+  return (
+    <g>
+      <rect x={0} y={y} width={W} height={H - y} fill={ink.khaki} />
+      <rect x={0} y={y} width={W} height={H - y} fill="url(#ht-navy)" opacity={0.35} />
+      <path d={d.join(" ")} stroke={ink.outline} strokeWidth={3} opacity={0.45} />
+      <path d={`M0,${y} L${W},${y}`} stroke={ink.outline} strokeWidth={6} />
+    </g>
+  );
+};
+
+/** A plain modern street lamp: post from y up to y - h, a glowing head. */
+export const StreetLamp: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
+  <g>
+    <circle cx={x - 40} cy={y - h + 18} r={70} fill={ink.mustard} opacity={0.25} />
+    <path d={`M${x},${y} L${x},${y - h} Q${x},${y - h - 30} ${x - 40},${y - h - 30}`} fill="none" stroke={ink.outline} strokeWidth={16} strokeLinecap="round" />
+    <path d={`M${x},${y} L${x},${y - h} Q${x},${y - h - 30} ${x - 40},${y - h - 30}`} fill="none" stroke={ink.navy2} strokeWidth={7} strokeLinecap="round" />
+    <path d={`M${x - 70},${y - h - 30} L${x - 10},${y - h - 30} L${x - 20},${y - h - 8} L${x - 60},${y - h - 8} Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+  </g>
+);
+
+/**
+ * A tiny passer-by in a modern coat, seen side-on and faceless (a flat silhouette with one ink
+ * colour for the coat). Foot point (x, y); `h` = height in px; `phase` 0..1 = walk cycle.
+ */
+export const Passerby: React.FC<{ x: number; y: number; h: number; phase: number; dir: 1 | -1; coat: string; bag?: boolean; long?: boolean }> = ({
+  x,
+  y,
+  h,
+  phase,
+  dir,
+  coat,
+  bag = false,
+  long = false,
+}) => {
+  const s = h / 100;
+  const a = phase * Math.PI * 2;
+  const step = Math.sin(a) * 12;
+  const bob = -Math.abs(Math.cos(a)) * 1.5;
+  return (
+    <g transform={`translate(${x},${y + bob * s}) scale(${s * dir},${s})`} strokeLinecap="round" strokeLinejoin="round">
+      <path d={`M0,-46 L${step},0 M0,-46 L${-step},0`} stroke={ink.outline} strokeWidth={9} />
+      <path d={`M0,-46 L${step},0 M0,-46 L${-step},0`} stroke={ink.navy} strokeWidth={4.5} />
+      <path d={`M-10,-82 Q-12,-60 ${long ? -12 : -9},${long ? -30 : -42} L${long ? 12 : 9},${long ? -30 : -42} Q12,-60 10,-82 Z`} fill={coat} stroke={ink.outline} strokeWidth={4} />
+      <path d={`M2,-78 L${4 - step * 0.6},-50`} stroke={ink.outline} strokeWidth={8} />
+      <path d={`M2,-78 L${4 - step * 0.6},-50`} stroke={coat} strokeWidth={4} />
+      {bag && <rect x={2 - step * 0.6} y={-50} width={12} height={14} rx={2} fill={ink.brick} stroke={ink.outline} strokeWidth={3} />}
+      <circle cx={0} cy={-92} r={9} fill={ink.skin} stroke={ink.outline} strokeWidth={4} />
+      <path d="M-9,-95 Q-6,-104 2,-103 Q9,-102 9,-94 Z" fill={ink.outline} />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/kit/figures/Kaiser.tsx src/kit/figures/Kaiser.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/kit/figures/Kaiser.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Kaiser.tsx	2026-12-07 17:17:22
@@ -0,0 +1,111 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+import { Sleeve } from "./napoleonic";
+import { armTo, dirOf, Facing, Head1859, legRig, Neck1859, RIG, TrouserLeg } from "./pigwar";
+
+/**
+ * Ep 8 beat 10: Kaiser Wilhelm I, arbiter of 1872. Spiked Pickelhaube (black, brass spike and eagle plate),
+ * huge white mutton-chop whiskers joined to the moustache (chin shaved), Prussian navy tunic with a brick collar and
+ * piping, a mustard sash, dark trousers with a brick stripe. Same rig as the other Ep 8 figures (scale 1 ≈ 300 px
+ * to the crown; the spike adds about 60).
+ */
+
+const { HIP_Y, SH_Y, SH_X, HEAD_Y } = RIG;
+
+export type KaiserPose = "stand" | "tap";
+
+export type KaiserProps = {
+  /** Foot centre. */
+  x: number;
+  y: number;
+  scale?: number;
+  facing?: Facing;
+  /** "stand" (hands at his sides, very upright); "tap" (pointing finger down onto a map in front of him). */
+  pose?: KaiserPose;
+  /** 0..1 loop for "tap": one tap (finger lifts and comes down). */
+  phase?: number;
+};
+
+/** Fingertip of the "tap" pose at the bottom of the tap, kaiser-local (facing right): put the map here. */
+export const KAISER_TAP_AT: Pt = [122, -150];
+
+export const Kaiser: React.FC<KaiserProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", phase = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = dirOf(facing);
+  const k = ink.outline;
+  const [legB, legF] = legRig("stand");
+  const shY = SH_Y;
+  const SB: Pt = [-SH_X - 2, shY];
+  const SF: Pt = [SH_X + 2, shY];
+  const lift = pose === "tap" ? Math.max(0, Math.sin(phase * Math.PI * 2)) * 14 : 0;
+
+  const handB: Pt = [-32, shY + 84];
+  const tapHand: Pt = [KAISER_TAP_AT[0] - 18, KAISER_TAP_AT[1] - 6 - lift];
+  const handF: Pt = pose === "tap" ? tapHand : [32, shY + 84];
+
+  const top = shY - 4;
+  const tunic = `M-35,${top} L35,${top} Q43,${top + 50} 39,${HIP_Y} L42,-96 L-42,-96 L-39,${HIP_Y} Q-43,${top + 50} -35,${top} Z`;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <TrouserLeg l={legB} width={23} color={k} stripe={ink.brick} w={w} off={off} />
+      <TrouserLeg l={legF} width={23} color={k} stripe={ink.brick} w={w} off={off} />
+      <Sleeve sh={SB} elbow={armTo(SB, handB, 1)} hand={handB} shape="fist" width={21} color={ink.navy} ht="ht-navy" htOpacity={0.35} cuff={ink.brick} w={w} off={off} handR={10} />
+      <Neck1859 headY={HEAD_Y} collarY={top + 6} w={w} off={off} />
+      <Plate d={tunic} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
+      {/* brick piping down the front, brass buttons, a mustard sash and a belt */}
+      <path d={`M3,${top + 8} L3,-96`} stroke={ink.brick} strokeWidth={w * 0.7} />
+      {!lod && [top + 22, top + 40, top + 58, top + 76].map((by) => <circle key={by} cx={9} cy={by} r={3} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />)}
+      <path d={`M-30,${top + 4} L34,${HIP_Y - 14}`} stroke={k} strokeWidth={Math.max(w * 2.2, 11)} strokeLinecap="round" />
+      <path d={`M-30,${top + 4} L34,${HIP_Y - 14}`} stroke={ink.mustard} strokeWidth={Math.max(w * 1.3, 7)} strokeLinecap="round" />
+      <Plate d={`M-40,${HIP_Y - 10} L40,${HIP_Y - 10} L40,${HIP_Y + 2} L-40,${HIP_Y + 2}Z`} fill={ink.paper} w={w * 0.6} off={0} />
+      {/* a star of an order on the chest */}
+      {!lod && <path d={`M-18,${top + 30} l4,8 l9,1 l-7,6 l2,9 l-8,-5 l-8,5 l2,-9 l-7,-6 l9,-1z`} fill={ink.paper} stroke={k} strokeWidth={w * 0.3} strokeLinejoin="round" />}
+      <Plate d={`M-16,${top - 8} L16,${top - 8} L18,${top + 8} L-18,${top + 8}Z`} fill={ink.brick} w={w * 0.7} off={off * 0.3} />
+      {!lod && <path d={`M-14,${top - 1} L-6,${top - 1} M6,${top - 1} L14,${top - 1}`} stroke={ink.mustard} strokeWidth={w * 0.7} strokeLinecap="round" />}
+      <g transform={`translate(0,${HEAD_Y})`}>
+        <Head1859 ex={pose === "tap" ? "stern" : "neutral"} w={w} off={off} lod={lod}>
+          {/* white mutton chops sweeping into the moustache, chin shaved */}
+          <path
+            d="M-28,-10 L-18,-10 Q-16,10 -6,15 Q0,13 6,15 Q16,10 18,-10 L28,-10 Q34,18 26,38 Q16,30 10,22 Q0,26 -10,22 Q-16,30 -26,38 Q-34,18 -28,-10Z"
+            fill={ink.paper}
+            stroke={k}
+            strokeWidth={w * 0.6}
+            strokeLinejoin="round"
+          />
+          {!lod && <path d="M-22,8 Q-24,20 -20,30 M22,8 Q24,20 20,30" stroke={k} strokeWidth={w * 0.3} fill="none" opacity={0.5} />}
+          {/* Pickelhaube */}
+          <Plate d="M-30,-14 Q-34,-60 0,-62 Q34,-60 30,-14 Q0,-22 -30,-14Z" fill={k} w={w} off={0} />
+          <path d="M-22,-24 Q-24,-50 -6,-56" stroke={ink.navy2} strokeWidth={w * 0.8} fill="none" opacity={0.85} />
+          <Plate d="M-6,-58 L-4,-70 L0,-112 L4,-70 L6,-58Z" fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
+          <Plate d={ell(0, -62, 10, 5)} fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
+          <Plate d="M2,-26 Q4,-48 14,-50 Q24,-48 26,-26 Q14,-18 2,-26Z" fill={ink.mustard} w={w * 0.5} off={off * 0.3} />
+          <Plate d="M4,-16 Q30,-18 42,-8 Q30,-4 4,-10Z" fill={k} w={w * 0.7} off={0} />
+          <path d="M-30,-16 Q0,-24 30,-16" stroke={ink.mustard} strokeWidth={w * 0.5} fill="none" />
+        </Head1859>
+      </g>
+      <Sleeve
+        sh={SF}
+        elbow={pose === "tap" ? [64, shY + 36] : armTo(SF, handF, -1)}
+        hand={handF}
+        shape={pose === "tap" ? "point" : "fist"}
+        handDeg={pose === "tap" ? 30 : undefined}
+        width={21}
+        color={ink.navy}
+        ht="ht-navy"
+        htOpacity={0.35}
+        cuff={ink.brick}
+        w={w}
+        off={off}
+        handR={10}
+      />
+      {pose === "tap" && lift < 2 && !lod && (
+        <path d={`M${fmt(KAISER_TAP_AT[0] - 14)},${KAISER_TAP_AT[1] + 14} l-8,8 M${KAISER_TAP_AT[0]},${KAISER_TAP_AT[1] + 16} l0,12 M${fmt(KAISER_TAP_AT[0] + 14)},${KAISER_TAP_AT[1] + 14} l8,8`} stroke={k} strokeWidth={w * 0.6} strokeLinecap="round" />
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/kit/figures/Pig.tsx src/kit/figures/Pig.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/kit/figures/Pig.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Pig.tsx	2026-12-07 17:14:29
@@ -0,0 +1,284 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+import { dirOf, Facing } from "./napoleonic";
+
+/**
+ * Ep 8: the pig. A black Berkshire, side view facing +x: an outline-ink body with the breed's paper "points"
+ * (four white socks, a face blaze, a white tail tip), a pink snout (paper + brick at low opacity), upright ears
+ * and a big curly tail. Scale 1 ≈ 230 px nose-to-tail, ≈ 150 px tall standing (ear tips). Reads down to 0.2.
+ * The pig is never drawn hurt: no pose here falls, flinches or lies still.
+ */
+
+export type PigPose = "stand" | "munch" | "sit" | "smug";
+
+export type PigProps = {
+  /** Ground point under the pig's middle. */
+  x: number;
+  y: number;
+  scale?: number;
+  facing?: Facing;
+  /** "stand"; "munch" (head down chewing a potato, eyes shut in bliss); "sit" (on its haunches); "smug" (sitting, chin up, half-lidded). */
+  pose?: PigPose;
+  /** 0..1 loop: tail wiggle, ear flick, and for "munch" the chew and flying crumbs. Use (frame / 30) % 1. */
+  phase?: number;
+  /** A tiny laurel wreath on the head (the beat 11 portrait). */
+  laurel?: boolean;
+  /** Freeze the tail's wiggle (tail still curled, just not moving). Default false. */
+  tailStill?: boolean;
+};
+
+/** Where the tail's root sits in pig-local units for each pose (handy for a "tail behind the leaves" shot). */
+export const PIG_TAIL_ROOT: Record<PigPose, Pt> = {
+  stand: [-84, -78],
+  munch: [-84, -84],
+  sit: [-66, -26],
+  smug: [-66, -26],
+};
+
+const PINK = { base: ink.paper, tint: ink.brick, opacity: 0.42 };
+
+/** Pink fill: paper with a low-opacity brick overprint. */
+const Pink: React.FC<{ d: string; w: number; ww?: number }> = ({ d, w, ww = 0.8 }) => (
+  <g>
+    <path d={d} fill={PINK.base} />
+    <path d={d} fill={PINK.tint} opacity={PINK.opacity} />
+    <path d={d} fill="none" stroke={ink.outline} strokeWidth={w * ww} strokeLinejoin="round" />
+  </g>
+);
+
+type Geo = {
+  head: Pt;
+  headDeg: number;
+  /** body: centre, radii, rotation */
+  body: [number, number, number, number, number];
+  tail: Pt;
+  /** leg tops → feet for: back-far, back-near, front-far, front-near */
+  legs: [Pt, Pt][];
+  sitting: boolean;
+  earFlop: number;
+};
+
+const geo = (pose: PigPose, phase: number): Geo => {
+  const a = phase * Math.PI * 2;
+  if (pose === "sit" || pose === "smug") {
+    const smug = pose === "smug";
+    return {
+      head: smug ? [44, -136] : [48, -130],
+      headDeg: smug ? -14 : 0,
+      body: [-12, -66, 56, 48, -38],
+      tail: PIG_TAIL_ROOT[pose],
+      legs: [
+        [[26, -74], [36, 0]],
+        [[40, -74], [52, 0]],
+      ],
+      sitting: true,
+      earFlop: 0,
+    };
+  }
+  const munch = pose === "munch";
+  const chew = munch ? Math.sin(a * 2) * 3 : 0;
+  return {
+    head: munch ? [72, -46 + chew] : [70, -90],
+    headDeg: munch ? 26 : 0,
+    body: [-12, -72, 74, 46, munch ? 5 : 0],
+    tail: PIG_TAIL_ROOT[pose],
+    legs: [
+      [[-56, -48], [-60, 0]],
+      [[-40, -44], [-40, 0]],
+      [[32, -46], [36, 0]],
+      [[50, -44], [52, 0]],
+    ],
+    sitting: false,
+    earFlop: munch ? 22 + Math.sin(a * 2) * 6 : Math.sin(a) * 4,
+  };
+};
+
+export const Pig: React.FC<PigProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", phase = 0, laurel, tailStill }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.35;
+  const dir = dirOf(facing);
+  const k = ink.outline;
+  const g = geo(pose, phase);
+  const a = phase * Math.PI * 2;
+  const munch = pose === "munch";
+  const smug = pose === "smug";
+
+  // ---- legs: black, a paper sock, a little split trotter
+  const leg = (top: Pt, foot: Pt, far: boolean, i: number) => {
+    const sx = foot[0] + (top[0] - foot[0]) * 0.22;
+    return (
+      <g key={i}>
+        <Limb d={`M${fmt(top[0])},${fmt(top[1])} L${fmt(foot[0])},${fmt(foot[1] - 8)}`} width={22} color={k} w={w * 0.9} off={0} />
+        {/* paper sock, then a little dark trotter with a split */}
+        <path
+          d={`M${fmt(sx - 11)},${fmt(foot[1] - 17)} L${fmt(sx + 11)},${fmt(foot[1] - 17)} L${fmt(foot[0] + 11)},${fmt(foot[1] - 6)} L${fmt(foot[0] - 11)},${fmt(foot[1] - 6)}Z`}
+          fill={far ? ink.khaki : ink.paper}
+          stroke={k}
+          strokeWidth={w * 0.6}
+          strokeLinejoin="round"
+        />
+        <path d={`M${fmt(foot[0] - 12)},${fmt(foot[1])} L${fmt(foot[0] - 11)},${fmt(foot[1] - 7)} L${fmt(foot[0] + 11)},${fmt(foot[1] - 7)} L${fmt(foot[0] + 12)},${fmt(foot[1])}Z`} fill={k} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
+        {!lod && <path d={`M${fmt(foot[0] + 2)},${fmt(foot[1] - 6)} L${fmt(foot[0] + 2)},${fmt(foot[1])}`} stroke={ink.paper} strokeWidth={w * 0.35} />}
+        {/* a navy2 edge down the front of the near legs, so they read against the black body */}
+        {!far && (
+          <path d={`M${fmt(top[0] + 7)},${fmt(top[1] + 10)} L${fmt(sx + 7)},${fmt(foot[1] - 22)}`} stroke={ink.navy2} strokeWidth={Math.max(w * 0.7, 4)} strokeLinecap="round" />
+        )}
+      </g>
+    );
+  };
+
+  // ---- the curly tail: a fat pig-tail loop with a paper tip. Stays readable at small scale (thicker at low LOD).
+  const wig = tailStill ? 0 : Math.sin(a * 2) * 14;
+  const tw = lod ? Math.max(w * 1.9, 9) : Math.max(w * 1.3, 7);
+  const tailD = g.sitting
+    ? "M0,0 C-14,4 -30,0 -30,-14 C-30,-28 -12,-30 -10,-18 C-8,-8 -20,-6 -22,-14"
+    : "M0,0 C-12,-6 -30,-4 -32,-18 C-34,-32 -14,-36 -12,-24 C-10,-14 -22,-12 -24,-20";
+  const tail = (
+    <g transform={`translate(${fmt(g.tail[0])},${fmt(g.tail[1])}) rotate(${fmt(wig)})`}>
+      <path d={tailD} fill="none" stroke={k} strokeWidth={tw + w * 1.2} strokeLinecap="round" />
+      <path d={tailD} fill="none" stroke={k} strokeWidth={tw} strokeLinecap="round" />
+      {/* the Berkshire's white tail tip */}
+      <path d={g.sitting ? "M-14,-11 C-16,-6 -20,-8 -22,-14" : "M-15,-14 C-14,-12 -20,-12 -24,-20"} fill="none" stroke={ink.paper} strokeWidth={tw * 0.55} strokeLinecap="round" />
+    </g>
+  );
+
+  // ---- body
+  const [bx, by, brx, bry, bdeg] = g.body;
+  const body = (
+    <g transform={`rotate(${bdeg} ${bx} ${by})`}>
+      <Plate d={ell(bx, by, brx, bry)} fill={k} w={w} off={0} />
+      {/* a navy2 sheen along the back for roundness, and a soft belly line */}
+      <path
+        d={`M${fmt(bx - brx * 0.62)},${fmt(by - bry * 0.55)} Q${fmt(bx)},${fmt(by - bry * 1.02)} ${fmt(bx + brx * 0.55)},${fmt(by - bry * 0.62)}`}
+        stroke={ink.navy2}
+        strokeWidth={Math.max(w * 0.9, 5)}
+        fill="none"
+        strokeLinecap="round"
+      />
+      {!lod && (
+        <path d={`M${fmt(bx - brx * 0.4)},${fmt(by - bry * 0.36)} Q${fmt(bx - brx * 0.05)},${fmt(by - bry * 0.62)} ${fmt(bx + brx * 0.25)},${fmt(by - bry * 0.46)}`} stroke={ink.paper} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" opacity={0.55} />
+      )}
+    </g>
+  );
+
+  // haunch for the sitting poses: a round thigh and a back foot tucked forward
+  const haunch = g.sitting && (
+    <g>
+      <Plate d={ell(-34, -30, 34, 30)} fill={k} w={w} off={0} />
+      {!lod && <path d="M-58,-44 Q-40,-62 -14,-50" stroke={ink.navy2} strokeWidth={Math.max(w * 1.1, 5)} fill="none" strokeLinecap="round" />}
+      <Limb d="M-10,-10 L8,-8" width={18} color={ink.paper} w={w * 0.8} off={off * 0.3} />
+      <path d="M8,0 L8,-16 L22,-14 L22,0Z" fill={k} />
+    </g>
+  );
+
+  // ---- head (head-local: centre 0,0, facing +x)
+  const ear = (base: Pt, deg: number, far: boolean) => (
+    <g transform={`translate(${fmt(base[0])},${fmt(base[1])}) rotate(${fmt(deg)})`}>
+      <path d="M-14,4 Q-10,-16 8,-30 Q18,-10 14,4Z" fill={far ? ink.navy : k} stroke={k} strokeWidth={w} strokeLinejoin="round" />
+      {!far && <Pink d="M-7,0 Q-4,-12 7,-21 Q11,-8 8,0Z" w={w} ww={0.35} />}
+    </g>
+  );
+  const eye = (() => {
+    if (munch) return <path d="M-14,-8 Q-5,-17 4,-8" stroke={ink.paper} strokeWidth={Math.max(w * 0.8, 4)} fill="none" strokeLinecap="round" />;
+    if (smug)
+      return (
+        <g>
+          <path d="M-14,-8 A9,9 0 0,0 4,-8Z" fill={ink.paper} />
+          <circle cx={-1} cy={-5} r={4.4} fill={k} />
+          <path d="M-16,-9 L6,-9" stroke={ink.paper} strokeWidth={Math.max(w * 0.6, 3)} strokeLinecap="round" />
+        </g>
+      );
+    return (
+      <g>
+        <circle cx={-4} cy={-8} r={lod ? 9 : 10} fill={ink.paper} stroke={k} strokeWidth={w * 0.4} />
+        <circle cx={-1} cy={-7} r={lod ? 5.6 : 6.4} fill={k} />
+        {!lod && <circle cx={1.5} cy={-10} r={2.4} fill={ink.paper} />}
+      </g>
+    );
+  })();
+  const head = (
+    <g transform={`translate(${fmt(g.head[0])},${fmt(g.head[1])}) rotate(${fmt(g.headDeg)}) scale(1.15)`}>
+      {ear([2, -34], 26 + g.earFlop, true)}
+      <Plate d="M-40,0 Q-40,-36 -4,-38 Q24,-38 36,-18 L50,-12 L50,22 Q34,32 16,32 Q-12,38 -32,24 Q-42,14 -40,0Z" fill={k} w={w} off={0} />
+      {/* the white blaze down the face to the snout */}
+      <path d="M-2,-38 Q10,-41 18,-30 L36,-16 L49,-12 L47,4 L24,0 Q6,-12 -2,-38Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.35} strokeLinejoin="round" />
+      {/* snout: a pink disc, nostrils */}
+      <Pink d={ell(52, 5, 13, 18)} w={w} ww={0.9} />
+      <path d={ell(50, -1, 2.8, 4.6)} fill={k} />
+      <path d={ell(55, 10, 2.8, 4.6)} fill={k} />
+      {/* happy little mouth */}
+      {smug ? (
+        <path d="M16,22 Q26,27 36,18" stroke={ink.paper} strokeWidth={Math.max(w * 0.6, 3)} fill="none" strokeLinecap="round" />
+      ) : (
+        !munch && <path d="M18,20 Q28,30 38,22" stroke={ink.paper} strokeWidth={Math.max(w * 0.55, 3)} fill="none" strokeLinecap="round" />
+      )}
+      {/* a pink cheek on the blaze side */}
+      {!lod && <circle cx={16} cy={12} r={6} fill={ink.brick} opacity={0.6} />}
+      {eye}
+      {ear([-20, -30], 14 + g.earFlop, false)}
+      {laurel && (
+        <g>
+          {Array.from({ length: 8 }, (_, i) => {
+            const t = i / 7;
+            const ang = Math.PI * (1.0 + t * 0.78);
+            const cx = Math.cos(ang) * 36 + 4;
+            const cy = Math.sin(ang) * 30 - 6;
+            const deg = (ang * 180) / Math.PI + 180 + (i % 2 ? -28 : 28);
+            return (
+              <g key={i} transform={`translate(${fmt(cx)},${fmt(cy)}) rotate(${fmt(deg)})`}>
+                <path d="M0,0 Q8,-10 0,-22 Q-8,-10 0,0Z" fill={i % 2 ? ink.mustard : ink.khaki} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
+              </g>
+            );
+          })}
+        </g>
+      )}
+    </g>
+  );
+
+  // munch: a potato in the mouth and crumbs popping off
+  const potato = munch && (
+    <g transform={`translate(${fmt(g.head[0])},${fmt(g.head[1])}) rotate(${fmt(g.headDeg)}) scale(1.15)`}>
+      <Plate d={ell(54, 28, 14, 10)} fill={ink.skin} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.6} />
+    </g>
+  );
+  const crumbs =
+    munch &&
+    !lod &&
+    [0, 0.33, 0.66].map((o, i) => {
+      const t = (phase * 2 + o) % 1;
+      const cx = g.head[0] + 50 + t * (30 + i * 12);
+      const cy = g.head[1] + 10 - Math.sin(t * Math.PI) * (28 + i * 8);
+      return <Plate key={i} d={ell(cx, cy, 5 - i, 4 - i * 0.5)} fill={ink.skin} w={w * 0.5} off={0} ht="ht-khaki" htOpacity={0.6} />;
+    });
+
+  const legs = g.legs;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <path d={ell(0, 0, g.sitting ? 70 : 96, 7)} fill={k} opacity={0.16} />
+      {g.sitting ? (
+        <>
+          {tail}
+          {body}
+          {legs.map(([top, foot], i) => leg(top, foot, i === 0, i))}
+          {haunch}
+          {head}
+        </>
+      ) : (
+        <>
+          {leg(legs[0][0], legs[0][1], true, 0)}
+          {leg(legs[2][0], legs[2][1], true, 2)}
+          {tail}
+          {body}
+          {leg(legs[1][0], legs[1][1], false, 1)}
+          {leg(legs[3][0], legs[3][1], false, 3)}
+          {head}
+          {potato}
+          {crumbs}
+        </>
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/kit/figures/PigWarProps.tsx src/kit/figures/PigWarProps.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/kit/figures/PigWarProps.tsx	1970-01-01 08:00:00
+++ src/kit/figures/PigWarProps.tsx	2026-12-07 17:22:07
@@ -0,0 +1,401 @@
+import React from "react";
+import { ink } from "../palette";
+import { bodyFont } from "../fonts";
+import { ell, fmt, Limb, offFor, ParentScale, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { dirOf, Facing } from "./napoleonic";
+import { Bat, FlagCloth, FlagSide, Mug } from "./pigwar";
+
+/**
+ * Ep 8 props: the disputed-island map, Cutlar's potato patch and fence, the two camps' tents, a field cannon,
+ * the shared camp table, a rowboat and flag pins, and the framed portrait for beat 11.
+ * Unless noted, x,y is the base centre (where the prop meets the ground) and the prop is drawn in local units.
+ */
+
+const useInk = (scale: number) => {
+  const screen = useScreenScale(scale);
+  return { screen, w: strokeFor(screen, Math.abs(scale)), off: offFor(screen, Math.abs(scale)), lod: screen < 0.35 };
+};
+
+// ===================================================================================== IslandMap
+
+export type IslandMapProps = {
+  /** Centre of the map card. The card is 640 × 540 local units. */
+  x: number;
+  y: number;
+  scale?: number;
+  /**
+   * 0..1: where the dotted boundary runs. 0 = Rosario Strait, east of the island (the British claim: island British);
+   * 1 = Haro Strait, west of it (the US claim). In between the line wobbles as if being redrawn.
+   */
+  border?: number;
+  /** Fill the island with a side's colour (navy for "us", brick for "british"). Default: plain khaki. */
+  owner?: "us" | "british";
+  /** Small Oswald place labels on the card. Default true. */
+  labels?: boolean;
+};
+
+export const MAP_W = 640;
+export const MAP_H = 540;
+/** Centre of San Juan Island in map-local units (map centre = 0,0): aim pins and stamps here. */
+export const MAP_ISLAND: Pt = [-10, 30];
+
+const ISLAND = "M-74,10 Q-70,-22 -40,-30 Q-18,-50 8,-36 Q30,-48 50,-26 Q66,-2 56,30 Q60,62 30,78 Q4,98 -20,84 Q-48,92 -62,64 Q-84,40 -74,10Z";
+
+export const IslandMap: React.FC<IslandMapProps> = ({ x, y, scale = 1, border = 0, owner, labels = true }) => {
+  const { w, off, lod } = useInk(scale);
+  const k = ink.outline;
+  const clip = useFigureId("mapclip");
+  const t = Math.min(1, Math.max(0, border));
+  const wob = Math.sin(t * Math.PI);
+  // boundary: Rosario (x ≈ +150) → Haro (x ≈ -150), with a mid-redraw wobble
+  const route = (yy: number) => {
+    const ros = 150 + Math.sin(yy * 0.012) * 26;
+    const haro = -150 + Math.sin(yy * 0.014 + 1) * 22;
+    return ros + (haro - ros) * t + wob * Math.sin(yy * 0.03 + t * 12) * 46;
+  };
+  const ys = Array.from({ length: 23 }, (_, i) => -270 + i * 25);
+  const line = ys.map((yy, i) => `${i ? "L" : "M"}${fmt(route(yy))},${yy}`).join(" ");
+  const ix = MAP_ISLAND[0] + 10;
+  const iy = MAP_ISLAND[1] - 30;
+  const islandFill = owner === "us" ? ink.navy : owner === "british" ? ink.brick : ink.khaki;
+  const islandHt = owner === "us" ? "ht-navy" : owner === "british" ? "ht-brick" : "ht-khaki";
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <defs>
+        <clipPath id={clip}>
+          <rect x={-300} y={-250} width={600} height={500} />
+        </clipPath>
+      </defs>
+      {/* card and double rule */}
+      <Plate d="M-320,-270 L320,-270 L320,270 L-320,270Z" fill={ink.paper} w={w} off={off} />
+      <g clipPath={`url(#${clip})`}>
+        {/* sea */}
+        <rect x={-300} y={-250} width={600} height={500} fill="url(#ht-navy)" opacity={0.28} />
+        {/* Vancouver Island (west) and the Washington mainland (east) */}
+        <Plate d="M-310,-260 L-190,-260 Q-170,-180 -206,-120 Q-232,-60 -196,10 Q-170,80 -214,150 Q-240,210 -200,260 L-310,260Z" fill={ink.khaki} w={w} off={off * 0.5} ht="ht-khaki" htOpacity={0.45} />
+        <Plate d="M310,-260 L200,-260 Q220,-200 196,-150 Q172,-90 214,-40 Q246,10 206,70 Q180,130 222,190 Q236,230 214,260 L310,260Z" fill={ink.khaki} w={w} off={off * 0.5} ht="ht-khaki" htOpacity={0.45} />
+        {/* the smaller islands to the east */}
+        <Plate d="M78,-110 Q100,-140 126,-120 Q140,-96 120,-80 Q96,-70 82,-86Z" fill={ink.khaki} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.45} />
+        <Plate d="M86,40 Q104,20 120,42 Q128,74 110,96 Q92,100 88,74Z" fill={ink.khaki} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.45} />
+        {/* San Juan Island */}
+        <g transform={`translate(${ix},${iy})`}>
+          <Plate d={ISLAND} fill={islandFill} w={w} off={off} ht={islandHt} htOpacity={0.4} />
+        </g>
+        {/* the disputed boundary */}
+        <path d={line} stroke={ink.paper} strokeWidth={Math.max(w * 1.6, 9)} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.8} />
+        <path d={line} stroke={ink.brick} strokeWidth={Math.max(w * 1.1, 6)} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 16" />
+        {/* compass rose */}
+        <g transform="translate(-250,205)">
+          <path d="M0,-30 L7,-7 L30,0 L7,7 L0,30 L-7,7 L-30,0 L-7,-7Z" fill={ink.mustard} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
+          {!lod && (
+            <text x={0} y={-36} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={18} fill={k}>
+              N
+            </text>
+          )}
+        </g>
+        {labels && !lod && (
+          <g fontFamily={bodyFont} fontWeight={700} fill={k} letterSpacing={2}>
+            <text x={-262} y={-120} fontSize={20} transform="rotate(-90 -262 -120)" textAnchor="middle">
+              VANCOUVER IS.
+            </text>
+            <text x={268} y={-100} fontSize={20} transform="rotate(90 268 -100)" textAnchor="middle">
+              WASHINGTON
+            </text>
+            <text x={MAP_ISLAND[0]} y={MAP_ISLAND[1] + 82} fontSize={20} textAnchor="middle">
+              SAN JUAN
+            </text>
+          </g>
+        )}
+      </g>
+      <path d="M-300,-250 L300,-250 L300,250 L-300,250Z" fill="none" stroke={k} strokeWidth={w * 0.8} />
+    </g>
+  );
+};
+
+/** A map pin with a little flag: x,y is the pin's point. Scale 1 ≈ 130 px tall. */
+export const FlagPin: React.FC<{ x: number; y: number; scale?: number; side: FlagSide; wave?: number }> = ({ x, y, scale = 1, side, wave = 0 }) => {
+  const { w, off, lod } = useInk(scale);
+  const id = useFigureId("pinflag");
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <path d={ell(0, 0, 10, 4)} fill={ink.outline} opacity={0.25} />
+      <Limb d="M0,0 L0,-120" width={4} color={ink.outline} w={w * 0.4} off={0} />
+      <g transform="translate(2,-118)">
+        <FlagCloth side={side} fw={70} wave={wave} w={w} off={off} lod={lod} id={id} />
+      </g>
+      <Plate d={ell(0, -124, 7, 7)} fill={ink.brick} w={w * 0.6} off={0} />
+    </g>
+  );
+};
+
+// ===================================================================================== PotatoPatch / Fence
+
+export type PotatoPatchProps = {
+  x: number;
+  y: number;
+  scale?: number;
+  /** 0..1: how hard the leaves are shaking (beat 4's rustle). Animate e.g. rustle = decay × |sin|. */
+  rustle?: number;
+  /** Rustle phase 0..1 (the shake's own loop); default 0. */
+  phase?: number;
+  /** Loose potatoes on the soil. Default true. */
+  potatoes?: boolean;
+};
+
+/** The patch is 460 local units wide; leaves top out about 120 above the base. */
+export const PATCH_W = 460;
+
+export const PotatoPatch: React.FC<PotatoPatchProps> = ({ x, y, scale = 1, rustle = 0, phase = 0, potatoes = true }) => {
+  const { w, off, lod } = useInk(scale);
+  const k = ink.outline;
+  const plants = [-180, -110, -40, 30, 100, 170];
+  const plant = (px: number, i: number) => {
+    const sway = Math.sin(phase * Math.PI * 2 * 3 + i * 1.7) * rustle * 14;
+    const leaf = (deg: number, len: number, key: number) => (
+      <g key={key} transform={`rotate(${fmt(deg)})`}>
+        <path d={`M0,0 L0,${-len * 0.4}`} stroke={k} strokeWidth={w * 0.5} />
+        <Plate d={`M0,${-len * 0.25} Q${len * 0.34},${-len * 0.6} 0,${-len} Q${-len * 0.34},${-len * 0.6} 0,${-len * 0.25}Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.3} ht="ht-khaki" htOpacity={0.5} />
+        {!lod && <path d={`M0,${-len * 0.3} L0,${-len * 0.88}`} stroke={k} strokeWidth={w * 0.25} opacity={0.6} />}
+      </g>
+    );
+    return (
+      <g key={px} transform={`translate(${px},-28) rotate(${fmt(sway)})`}>
+        {[-58, -30, -4, 22, 50].map((d, j) => leaf(d + (i % 2 ? 6 : -4), j === 2 ? 92 : 70 + (j % 2) * 8, j))}
+        {/* a few paper potato flowers with mustard eyes */}
+        {!lod &&
+          [
+            [-18, -82],
+            [20, -76],
+          ].map(([fx, fy], j) => (
+            <g key={j}>
+              <circle cx={fx} cy={fy} r={7} fill={ink.paper} stroke={k} strokeWidth={w * 0.4} />
+              <circle cx={fx} cy={fy} r={2.6} fill={ink.mustard} />
+            </g>
+          ))}
+      </g>
+    );
+  };
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {plants.map(plant)}
+      {/* the soil ridge */}
+      <Plate d="M-230,0 Q-226,-30 -190,-32 Q-150,-40 -110,-30 Q-70,-40 -30,-30 Q10,-40 50,-30 Q90,-40 130,-30 Q170,-40 200,-32 Q228,-28 230,0Z" fill={ink.khaki} w={w} off={off} ht="ht-navy" htOpacity={0.5} />
+      {!lod && <path d="M-200,-14 Q-120,-22 -40,-14 Q40,-22 120,-14 Q170,-18 206,-12" stroke={k} strokeWidth={w * 0.35} fill="none" opacity={0.5} />}
+      {potatoes &&
+        [
+          [-150, -6, 13, 9],
+          [-60, -4, 11, 8],
+          [70, -6, 14, 9],
+          [150, -3, 10, 7],
+        ].map(([px, py, rx, ry]) => (
+          <g key={px}>
+            <Plate d={ell(px, py, rx, ry)} fill={ink.skin} w={w * 0.7} off={off * 0.3} ht="ht-khaki" htOpacity={0.55} />
+            {!lod && <circle cx={px + rx * 0.3} cy={py - 2} r={1.6} fill={k} />}
+          </g>
+        ))}
+    </g>
+  );
+};
+
+/** A split-rail fence, `width` local units long (default 420), about 160 tall (taller than the potato plants). */
+export const Fence: React.FC<{ x: number; y: number; scale?: number; width?: number }> = ({ x, y, scale = 1, width = 420 }) => {
+  const { w, off, lod } = useInk(scale);
+  const n = Math.max(2, Math.round(width / 130) + 1);
+  const posts = Array.from({ length: n }, (_, i) => -width / 2 + (i * width) / (n - 1));
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {[-124, -70].map((ry, j) => (
+        <Limb key={ry} d={`M${-width / 2 - 14},${ry + (j ? 4 : 0)} L${width / 2 + 14},${ry - (j ? 2 : 4)}`} width={12} color={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.4} />
+      ))}
+      {posts.map((px) => (
+        <g key={px}>
+          <Plate d={`M${px - 9},2 L${px - 9},-150 L${px},-160 L${px + 9},-150 L${px + 9},2Z`} fill={ink.khaki} w={w * 0.85} off={off * 0.5} ht="ht-khaki" htOpacity={0.5} />
+          {!lod && <path d={`M${px - 2},-142 L${px - 3},-16`} stroke={ink.outline} strokeWidth={w * 0.3} opacity={0.5} />}
+        </g>
+      ))}
+    </g>
+  );
+};
+
+// ===================================================================================== Tent / Cannon / CampTable
+
+/**
+ * A camp tent. "us": an A-frame wedge tent with a navy pennant; "british": a round bell tent with a brick pennant.
+ * About 220 wide, 200 tall to the pole top.
+ */
+export const Tent: React.FC<{ x: number; y: number; scale?: number; side?: FlagSide; facing?: Facing }> = ({ x, y, scale = 1, side = "us", facing = "right" }) => {
+  const { w, off, lod } = useInk(scale);
+  const k = ink.outline;
+  const dir = dirOf(facing);
+  const us = side === "us";
+  const pennant = us ? ink.navy : ink.brick;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {us ? (
+        <g>
+          {/* the long side of the wedge, then the front triangle with its door flaps */}
+          <Plate d="M-110,0 L-40,-150 L70,-150 L120,0Z" fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={0.3} />
+          <Plate d="M40,0 L95,-150 L150,0Z" fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={0.15} />
+          <path d="M95,-150 L80,0 L110,0Z" fill={k} />
+          <path d="M95,-150 L72,0 M95,-150 L118,0" stroke={k} strokeWidth={w * 0.5} />
+          {!lod && <path d="M-80,-60 L100,-60" stroke={k} strokeWidth={w * 0.3} opacity={0.4} />}
+          <Limb d="M95,-150 L95,-196" width={5} color={ink.khaki} w={w * 0.5} off={0} />
+          <path d="M97,-196 L140,-186 L97,-176Z" fill={pennant} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
+          <path d="M150,0 L180,-30 M-110,0 L-140,-24" stroke={k} strokeWidth={w * 0.4} />
+        </g>
+      ) : (
+        <g>
+          <Plate d="M-110,0 Q-104,-50 -36,-140 L0,-170 L36,-140 Q104,-50 110,0Z" fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={0.25} />
+          <path d="M-110,0 Q-60,10 0,8 Q60,10 110,0" stroke={k} strokeWidth={w * 0.6} fill="none" />
+          <path d="M10,-120 L-4,2 L40,2Z" fill={k} />
+          {!lod && <path d="M-60,-2 L-20,-150 M60,-2 L20,-150" stroke={k} strokeWidth={w * 0.3} opacity={0.4} />}
+          <path d="M-66,-60 Q0,-80 66,-60" stroke={ink.brick} strokeWidth={Math.max(w * 0.8, 4)} fill="none" />
+          <Limb d="M0,-170 L0,-214" width={5} color={ink.khaki} w={w * 0.5} off={0} />
+          <path d="M2,-214 L46,-204 L2,-194Z" fill={pennant} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
+        </g>
+      )}
+    </g>
+  );
+};
+
+/** A field gun on a wooden carriage, muzzle to +x. About 260 long, 130 tall. */
+export const Cannon: React.FC<{ x: number; y: number; scale?: number; facing?: Facing }> = ({ x, y, scale = 1, facing = "right" }) => {
+  const { w, off, lod } = useInk(scale);
+  const k = ink.outline;
+  const dir = dirOf(facing);
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <Plate d="M-130,0 L-120,-14 L20,-66 L34,-50 L-104,4Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.45} />
+      <Plate d="M-30,-60 L130,-86 Q146,-86 146,-74 L144,-64 Q140,-56 128,-58 L-26,-36 Q-44,-36 -46,-48 Q-46,-60 -30,-60Z" fill={k} w={w} off={0} />
+      <path d="M126,-86 L128,-56 M30,-70 L32,-44" stroke={ink.mustard} strokeWidth={w * 0.9} />
+      {!lod && <path d="M-20,-54 L120,-76" stroke={ink.navy2} strokeWidth={w * 0.8} opacity={0.8} />}
+      <circle cx={-52} cy={-48} r={6} fill={k} />
+      {/* wheel */}
+      <circle cx={10} cy={-46} r={46} fill="none" stroke={k} strokeWidth={w * 2.2} />
+      <circle cx={10} cy={-46} r={46} fill="none" stroke={ink.khaki} strokeWidth={w * 1.1} />
+      {[0, 30, 60, 90, 120, 150].map((d) => {
+        const r = (d * Math.PI) / 180;
+        return <path key={d} d={`M${fmt(10 - Math.cos(r) * 42)},${fmt(-46 - Math.sin(r) * 42)} L${fmt(10 + Math.cos(r) * 42)},${fmt(-46 + Math.sin(r) * 42)}`} stroke={k} strokeWidth={w * 0.6} />;
+      })}
+      <circle cx={10} cy={-46} r={9} fill={ink.mustard} stroke={k} strokeWidth={w * 0.6} />
+    </g>
+  );
+};
+
+/** A trestle camp table with a cloth and tin mugs; `bats` lays a cricket bat and a baseball bat crossed in front. ≈ 380 wide. */
+export const CampTable: React.FC<{ x: number; y: number; scale?: number; bats?: boolean; mugs?: boolean }> = ({ x, y, scale = 1, bats = false, mugs = true }) => {
+  const { w, off } = useInk(scale);
+  const k = ink.outline;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {[-150, 150].map((lx) => (
+        <path key={lx} d={`M${lx - 30},0 L${lx + 20},-96 M${lx + 30},0 L${lx - 20},-96`} stroke={k} strokeWidth={Math.max(w * 2.4, 12)} strokeLinecap="round" />
+      ))}
+      {[-150, 150].map((lx) => (
+        <path key={`c${lx}`} d={`M${lx - 30},0 L${lx + 20},-96 M${lx + 30},0 L${lx - 20},-96`} stroke={ink.khaki} strokeWidth={Math.max(w * 1.2, 6)} strokeLinecap="round" />
+      ))}
+      <Plate d="M-190,-112 L190,-112 L196,-96 L-196,-96Z" fill={ink.khaki} w={w} off={off * 0.5} />
+      <Plate d="M-180,-114 L180,-114 L188,-60 Q170,-52 150,-60 Q110,-52 70,-60 Q30,-52 -10,-60 Q-50,-52 -90,-60 Q-130,-52 -170,-60 L-188,-60Z" fill={ink.paper} w={w} off={off * 0.5} />
+      <path d="M-184,-74 Q-130,-66 -90,-72 Q-30,-66 30,-72 Q100,-66 184,-74" stroke={ink.brick} strokeWidth={Math.max(w * 0.9, 5)} fill="none" />
+      {mugs && [-110, -40, 40, 110].map((mx) => <Mug key={mx} at={[mx, -120]} w={w} off={off} foam={false} />)}
+      {bats && (
+        <g>
+          <g transform="translate(-80,-8) rotate(-24)">
+            <Bat kind="cricket" w={w} off={off} />
+          </g>
+          <g transform="translate(80,-8) rotate(204)">
+            <Bat kind="baseball" w={w} off={off} />
+          </g>
+        </g>
+      )}
+    </g>
+  );
+};
+
+// ===================================================================================== RowBoat
+
+/** A ship's rowing boat (cutter), bow to +x. x,y = waterline centre; seated rowers put their feet at ROWBOAT_FLOOR. ≈ 420 long. */
+export const ROWBOAT_FLOOR: Pt = [0, -14];
+export const RowBoat: React.FC<{ x: number; y: number; scale?: number; facing?: Facing; children?: React.ReactNode; bob?: number }> = ({ x, y, scale = 1, facing = "right", children, bob = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const dir = dirOf(facing);
+  const a = bob * Math.PI * 2;
+  return (
+    <g transform={`translate(${x},${fmt(y + Math.sin(a) * 4)}) scale(${scale * dir},${scale}) rotate(${fmt(Math.sin(a + 1) * 1.5)})`}>
+      <Plate d="M-200,-70 L196,-74 L180,-60 L-184,-56Z" fill={ink.khaki} w={w * 0.7} off={0} />
+      <ParentScale.Provider value={screen}>{children}</ParentScale.Provider>
+      <Plate d="M-210,-80 L220,-86 Q206,-20 150,10 L-170,10 Q-206,-20 -210,-80Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.45} />
+      <path d="M-204,-62 L212,-68" stroke={ink.brick} strokeWidth={Math.max(w * 1.2, 6)} />
+      <path d="M-196,-40 L206,-44" stroke={ink.outline} strokeWidth={w * 0.4} opacity={0.5} />
+    </g>
+  );
+};
+
+// ===================================================================================== FramedPortrait
+
+export type FramedPortraitProps = {
+  /** Bottom centre of the frame. */
+  x: number;
+  y: number;
+  scale?: number;
+  /**
+   * The sitter. Children are drawn in portrait-local units: (0,0) is the bottom centre of the oval opening, which is
+   * 2·PORTRAIT_OPENING.rx wide and 2·PORTRAIT_OPENING.ry tall, and they are clipped to it. Pass figures at their own
+   * scale; their ink lines stay correct at any frame scale (ParentScale is provided).
+   */
+  children?: React.ReactNode;
+  /** A small plaque under the frame with this text (Oswald). Optional; scenes may set the caption themselves. */
+  plaque?: string;
+};
+
+export const PORTRAIT_OPENING = { rx: 118, ry: 150 } as const;
+/** Outer size of the frame: ≈ 300 wide × 368 tall, standing on y = 0. */
+export const PORTRAIT_SIZE = { w: 300, h: 368 } as const;
+
+export const FramedPortrait: React.FC<FramedPortraitProps> = ({ x, y, scale = 1, children, plaque }) => {
+  const { screen, w, off, lod } = useInk(scale);
+  const k = ink.outline;
+  const id = useFigureId("portrait");
+  const cy = -184;
+  const { rx, ry } = PORTRAIT_OPENING;
+  const beads = Array.from({ length: 22 }, (_, i) => (i / 22) * Math.PI * 2);
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <defs>
+        <clipPath id={id}>
+          <path d={ell(0, cy, rx, ry)} />
+        </clipPath>
+      </defs>
+      {/* nail and hanging cord */}
+      <path d={`M-60,${cy - ry - 8} L0,${cy - ry - 70} L60,${cy - ry - 8}`} stroke={k} strokeWidth={w * 0.5} fill="none" />
+      <circle cx={0} cy={cy - ry - 70} r={6} fill={k} />
+      {/* backing and sitter */}
+      <path d={ell(0, cy, rx, ry)} fill={ink.paper} />
+      <path d={ell(0, cy, rx, ry)} fill="url(#ht-mustard)" opacity={0.25} />
+      <g clipPath={`url(#${id})`}>
+        <g transform={`translate(0,${cy + ry})`}>
+          <ParentScale.Provider value={screen}>{children}</ParentScale.Provider>
+        </g>
+      </g>
+      {/* gilt oval frame: an outer moulding, beads, an inner lip */}
+      <path d={`${ell(0, cy, rx + 32, ry + 32)} ${ell(0, cy, rx, ry)}`} fill={ink.mustard} fillRule="evenodd" />
+      <path d={`${ell(0, cy, rx + 32, ry + 32)} ${ell(0, cy, rx, ry)}`} fill="url(#ht-khaki)" fillRule="evenodd" opacity={0.35} />
+      <path d={ell(0, cy, rx + 32, ry + 32)} fill="none" stroke={k} strokeWidth={w} />
+      <path d={ell(0, cy, rx + 16, ry + 16)} fill="none" stroke={k} strokeWidth={w * 0.4} opacity={0.6} />
+      <path d={ell(0, cy, rx, ry)} fill="none" stroke={k} strokeWidth={w} />
+      {!lod && beads.map((b) => <circle key={b} cx={fmt(Math.cos(b) * (rx + 24))} cy={fmt(cy + Math.sin(b) * (ry + 24))} r={3.6} fill={ink.paper} stroke={k} strokeWidth={w * 0.3} />)}
+      {/* a little crest at the top */}
+      <Plate d={`M-26,${cy - ry - 26} Q0,${cy - ry - 58} 26,${cy - ry - 26} Q0,${cy - ry - 36} -26,${cy - ry - 26}Z`} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+      {plaque && (
+        <g>
+          <Plate d="M-110,10 L110,10 L110,52 L-110,52Z" fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
+          <text x={0} y={39} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} letterSpacing={2} fill={k}>
+            {plaque}
+          </text>
+        </g>
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/kit/figures/Settler.tsx src/kit/figures/Settler.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/kit/figures/Settler.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Settler.tsx	2026-12-07 17:22:06
@@ -0,0 +1,240 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+import { Arm, ArmSpec } from "./human";
+import { MedExpression } from "./medieval";
+import { Musket, Sleeve } from "./napoleonic";
+import { armTo, dirOf, Facing, Head1859, legRig, LegMode, Mug, Neck1859, RIG, TrouserLeg } from "./pigwar";
+import { bodyFont } from "../fonts";
+
+/**
+ * Ep 8: the two civilians of San Juan Island, 1859. Same rig as the Londoner (scale 1 ≈ 300 px to the crown).
+ * - Farmer: Lyman Cutlar, American settler. Straw hat, paper shirt with rolled sleeves, navy2 suspenders, khaki trousers.
+ * - HbcMan: Charles Griffin of the Hudson's Bay Company. Tall top hat, cream blanket coat with the HBC stripes, navy trousers.
+ */
+
+const { HIP_Y, SH_Y, SH_X, HEAD_Y } = RIG;
+
+// ===================================================================================== Farmer
+
+export type FarmerPose = "stand" | "glare" | "aim" | "offer";
+
+export type FarmerProps = {
+  /** Foot centre. */
+  x: number;
+  y: number;
+  scale?: number;
+  facing?: Facing;
+  /**
+   * "stand"; "glare" (fists on hips, scowling); "aim" (rifle raised to the shoulder and levelled forward: built to read
+   * as a clean silhouette, scenes show it only that way); "offer" (holding out a $10 note).
+   */
+  pose?: FarmerPose;
+};
+
+/** Muzzle tip of the "aim" rifle in farmer-local units (facing right), for a muzzle flash or a BANG card. */
+export const FARMER_MUZZLE: Pt = [232, -276];
+/** Where the "$10" note is held in the "offer" pose, farmer-local. */
+export const FARMER_NOTE_AT: Pt = [104, -196];
+
+export const Farmer: React.FC<FarmerProps> = ({ x, y, scale = 1, facing = "right", pose = "stand" }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = dirOf(facing);
+  const k = ink.outline;
+
+  const mode: LegMode = pose === "glare" || pose === "aim" ? "wide" : "stand";
+  const [legB, legF] = legRig(mode);
+  const shY = SH_Y;
+  const SB: Pt = [-SH_X, shY];
+  const SF: Pt = [SH_X, shY];
+
+  const hang = (s: Pt, out: number): ArmSpec => {
+    const hand: Pt = [s[0] + out, s[1] + 84];
+    return { elbow: armTo(s, hand, out < 0 ? 1 : -1), hand, shape: "fist" };
+  };
+  let armB: ArmSpec;
+  let armF: ArmSpec;
+  let tilt = 0;
+  let headDx = 0;
+  let ex: MedExpression = "neutral";
+  switch (pose) {
+    case "glare":
+      armB = { elbow: [-60, shY + 46], hand: [-30, HIP_Y - 6], shape: "fist", handDeg: 20 };
+      armF = { elbow: [60, shY + 46], hand: [30, HIP_Y - 6], shape: "fist", handDeg: 160 };
+      tilt = 6;
+      ex = "stern";
+      break;
+    case "aim":
+      armB = { elbow: [30, shY + 26], hand: [76, shY - 8], shape: "grip", handDeg: -10 };
+      armF = { elbow: [46, shY + 40], hand: [34, shY + 6], shape: "grip", handDeg: -80 };
+      tilt = 10;
+      headDx = 8;
+      ex = "stern";
+      break;
+    case "offer":
+      armB = hang(SB, -6);
+      armF = { elbow: [58, shY + 40], hand: [FARMER_NOTE_AT[0] - 6, FARMER_NOTE_AT[1] + 8], shape: "grip", handDeg: -20 };
+      ex = "puzzled";
+      break;
+    default:
+      armB = hang(SB, -6);
+      armF = hang(SF, 6);
+  }
+  const arm = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={19} color={ink.paper} w={w} off={off} cuff={null} forearm={ink.skin} handR={10} />;
+
+  const top = shY - 4;
+  const shirt = `M-31,${top} L31,${top} Q39,${top + 50} 33,${HIP_Y + 2} L-33,${HIP_Y + 2} Q-39,${top + 50} -31,${top} Z`;
+  const waist = `M-33,${HIP_Y - 16} L33,${HIP_Y - 16} L35,${HIP_Y + 8} L-35,${HIP_Y + 8} Z`;
+  const headY = HEAD_Y + (pose === "aim" ? 6 : 0);
+
+  const rifle = pose === "aim" && <Musket butt={[14, shY + 14]} muzzle={FARMER_MUZZLE} w={w} off={off} lod={lod} />;
+  const note = pose === "offer" && (
+    <g transform={`translate(${fmt(FARMER_NOTE_AT[0])},${fmt(FARMER_NOTE_AT[1])}) rotate(-8)`}>
+      <Plate d="M-6,-20 L56,-20 L56,12 L-6,12Z" fill={ink.paper} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.35} />
+      <path d="M0,-15 L50,-15 L50,7 L0,7Z" fill="none" stroke={k} strokeWidth={w * 0.3} />
+      {!lod && (
+        <text x={25} y={3} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={17} fill={k}>
+          $10
+        </text>
+      )}
+    </g>
+  );
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <TrouserLeg l={legB} width={24} color={ink.khaki} ht="ht-khaki" w={w} off={off} />
+      {pose !== "aim" && arm(SB, armB)}
+      <TrouserLeg l={legF} width={24} color={ink.khaki} ht="ht-khaki" w={w} off={off} />
+      <Neck1859 headY={headY} collarY={top + 6} w={w} off={off} />
+      <Plate d={shirt} fill={ink.paper} w={w} off={off} />
+      {!lod && <path d={`M0,${top + 6} L0,${HIP_Y - 16}`} stroke={k} strokeWidth={w * 0.35} opacity={0.5} />}
+      {!lod && [top + 22, top + 42, top + 62].map((by) => <circle key={by} cx={4} cy={by} r={2.4} fill={k} />)}
+      <Plate d={waist} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.35} />
+      {/* suspenders */}
+      <Limb d={`M-18,${top + 2} L-14,${HIP_Y - 10}`} width={7} color={ink.navy2} w={w * 0.6} off={off * 0.3} />
+      <Limb d={`M18,${top + 2} L14,${HIP_Y - 10}`} width={7} color={ink.navy2} w={w * 0.6} off={off * 0.3} />
+      {/* brick neckerchief */}
+      <path d={`M-13,${top + 2} Q0,${top + 14} 13,${top + 2} L6,${top + 20} L0,${top + 13} L-6,${top + 20} Z`} fill={ink.brick} stroke={k} strokeWidth={w * 0.45} strokeLinejoin="round" />
+      {pose === "aim" && arm(SB, armB)}
+      {rifle}
+      <g transform={`translate(${headDx},${headY}) rotate(${tilt})`}>
+        <Head1859 ex={ex} w={w} off={off} lod={lod}>
+          {/* scruffy chin beard and sideburns, mouth left clear */}
+          <path d="M-25,12 Q-22,40 0,43 Q22,40 25,12 Q20,30 8,31 L-8,31 Q-20,30 -25,12Z" fill={k} />
+          {/* straw hat: wide mustard brim, flat crown, brick band */}
+          <Plate d="M-30,-18 L-26,-54 Q0,-60 26,-54 L30,-18 Q0,-26 -30,-18Z" fill={ink.mustard} w={w} off={off} ht="ht-khaki" htOpacity={0.4} />
+          <Plate d="M-29,-20 Q0,-28 29,-20 L28,-30 Q0,-38 -28,-30Z" fill={ink.brick} w={w * 0.7} off={off * 0.4} />
+          <Plate d="M-58,-12 Q0,-30 58,-12 Q60,-4 50,-4 Q0,-20 -50,-4 Q-60,-4 -58,-12Z" fill={ink.mustard} w={w} off={off * 0.5} ht="ht-khaki" htOpacity={0.4} />
+          {!lod && <path d="M-44,-10 Q0,-24 44,-10" stroke={k} strokeWidth={w * 0.3} fill="none" opacity={0.45} strokeDasharray="4 5" />}
+        </Head1859>
+      </g>
+      {pose !== "aim" && note}
+      {arm(SF, armF)}
+    </g>
+  );
+};
+
+// ===================================================================================== HbcMan
+
+export type HbcManPose = "stand" | "armsCrossed" | "toast";
+
+export type HbcManProps = {
+  /** Foot centre. */
+  x: number;
+  y: number;
+  scale?: number;
+  facing?: Facing;
+  /** "stand"; "armsCrossed" (unimpressed, chin up); "toast" (mug raised, smiling). */
+  pose?: HbcManPose;
+};
+
+/** HBC blanket stripes, top to bottom (green is printed as khaki in the poster palette). */
+const HBC_STRIPES = [ink.khaki, ink.brick, ink.mustard, ink.navy];
+
+export const HbcMan: React.FC<HbcManProps> = ({ x, y, scale = 1, facing = "right", pose = "stand" }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = dirOf(facing);
+  const k = ink.outline;
+  const [legB, legF] = legRig("stand");
+  const shY = SH_Y;
+  const SB: Pt = [-SH_X - 2, shY];
+  const SF: Pt = [SH_X + 2, shY];
+
+  type A = { elbow: Pt; hand: Pt; shape: "fist" | "grip" | "open"; handDeg?: number };
+  let armB: A;
+  let armF: A;
+  let tilt = 0;
+  let ex: MedExpression = "neutral";
+  switch (pose) {
+    case "armsCrossed":
+      armB = { elbow: [-38, shY + 58], hand: [22, shY + 50], shape: "fist", handDeg: -10 };
+      armF = { elbow: [40, shY + 62], hand: [-22, shY + 46], shape: "fist", handDeg: 190 };
+      tilt = -7;
+      ex = "stern";
+      break;
+    case "toast":
+      armB = { elbow: armTo(SB, [-30, shY + 84], 1), hand: [-30, shY + 84], shape: "fist" };
+      armF = { elbow: [58, shY + 22], hand: [62, shY - 30], shape: "grip", handDeg: -90 };
+      ex = "relieved";
+      break;
+    default:
+      armB = { elbow: armTo(SB, [-32, shY + 84], 1), hand: [-32, shY + 84], shape: "fist" };
+      armF = { elbow: armTo(SF, [32, shY + 84], -1), hand: [32, shY + 84], shape: "fist" };
+  }
+  const sleeve = (s: Pt, a: A) => <Sleeve sh={s} elbow={a.elbow} hand={a.hand} shape={a.shape} handDeg={a.handDeg} width={21} color={ink.paper} cuff={ink.brick} w={w} off={off} handR={10} />;
+
+  const top = shY - 4;
+  const coat = `M-36,${top} L36,${top} Q44,${top + 50} 41,${HIP_Y} L47,-62 L-47,-62 L-41,${HIP_Y} Q-44,${top + 50} -36,${top} Z`;
+  const coatId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
+  const headY = HEAD_Y;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <TrouserLeg l={legB} width={23} color={ink.navy} ht="ht-navy" w={w} off={off} />
+      <TrouserLeg l={legF} width={23} color={ink.navy} ht="ht-navy" w={w} off={off} />
+      {pose === "stand" && sleeve(SB, armB)}
+      {pose === "toast" && sleeve(SB, armB)}
+      <Neck1859 headY={headY} collarY={top + 6} w={w} off={off} />
+      <defs>
+        <clipPath id={`hbc-${coatId}`}>
+          <path d={coat} />
+        </clipPath>
+      </defs>
+      <Plate d={coat} fill={ink.paper} w={w} off={off} />
+      {/* the blanket stripes across the coat skirt */}
+      <g clipPath={`url(#hbc-${coatId})`}>
+        {HBC_STRIPES.map((c, i) => (
+          <rect key={c} x={-60} y={-100 + i * 9} width={120} height={7} fill={c} />
+        ))}
+      </g>
+      <path d={coat} fill="none" stroke={k} strokeWidth={w} strokeLinejoin="round" />
+      {/* front edge and toggles */}
+      <path d={`M4,${top + 10} L2,-62`} stroke={k} strokeWidth={w * 0.6} />
+      {!lod && [top + 30, top + 52, top + 74].map((by) => <path key={by} d={ell(-4, by, 7, 3)} fill={ink.navy} stroke={k} strokeWidth={w * 0.3} />)}
+      {/* a brick sash belt */}
+      <Plate d={`M-41,${HIP_Y - 14} L41,${HIP_Y - 14} L42,${HIP_Y - 2} L-42,${HIP_Y - 2}Z`} fill={ink.brick} w={w * 0.8} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
+      {/* white cravat */}
+      <Plate d={ell(0, top + 8, 13, 9)} fill={ink.paper} w={w * 0.7} off={0} />
+      <g transform={`translate(0,${headY}) rotate(${tilt})`}>
+        <Head1859 ex={ex} w={w} off={off} lod={lod}>
+          {/* mutton-chop whiskers */}
+          <path d="M-27,-6 L-18,-6 Q-14,16 -20,28 Q-28,22 -28,8Z M27,-6 L18,-6 Q14,16 20,28 Q28,22 28,8Z" fill={k} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
+          {/* top hat */}
+          <Plate d="M-23,-22 L-25,-100 Q0,-104 25,-100 L23,-22 Z" fill={k} w={w} off={0} />
+          <path d="M-20,-92 L-19,-34" stroke={ink.navy2} strokeWidth={w * 0.7} opacity={0.8} />
+          <path d="M-23,-30 L23,-30 L23,-40 L-23,-40 Z" fill={ink.brick} />
+          <Plate d="M-42,-18 Q-46,-30 -24,-26 L24,-26 Q46,-30 42,-18 Q20,-12 0,-14 Q-20,-12 -42,-18 Z" fill={k} w={w} off={0} />
+        </Head1859>
+      </g>
+      {pose === "toast" && <Mug at={[62, shY - 40]} w={w} off={off} />}
+      {pose === "armsCrossed" && sleeve(SB, armB)}
+      {sleeve(SF, armF)}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/kit/figures/Soldier1859.tsx src/kit/figures/Soldier1859.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/kit/figures/Soldier1859.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Soldier1859.tsx	2026-12-07 17:26:03
@@ -0,0 +1,351 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { lerp } from "./human";
+import { MedExpression, P, smooth } from "./medieval";
+import { Bicorne, Musket, Sleeve } from "./napoleonic";
+import { armTo, Bat, dirOf, Facing, FlagCloth, Head1859, legRig, LegMode, Mug, Neck1859, RIG, TrouserLeg } from "./pigwar";
+
+/**
+ * Ep 8: the soldiers of the Pig War, 1859, on the Londoner rig (scale 1 ≈ 300 px to the crown; the shako stands taller).
+ * - side "us": US infantry. Navy frock coat, sky-blue trousers (navy2), navy forage cap (kepi) with a black visor,
+ *   black leather belts with brass plates.
+ * - side "british": Royal Marine. Brick-red coatee with navy facings, white crossbelts, black shako with a brass
+ *   plate and a white ball tuft, navy trousers with a brick welt.
+ * The two read apart at a glance: navy + kepi + one dark belt vs red + tall shako + a white X.
+ * Admiral: Rear Admiral Baynes, Royal Navy: navy tailcoat, gold epaulettes, bicorne, white trousers, a brass telescope.
+ */
+
+const { HIP_Y, SH_Y, SH_X, HEAD_Y } = RIG;
+
+export type Side = "us" | "british";
+export type Soldier1859Pose = "stand" | "row" | "plantFlag" | "march" | "toast" | "play";
+
+export type Soldier1859Props = {
+  /** Foot centre (for "row": the boat floor his feet rest on; he sits on a thwart 62 units above it). */
+  x: number;
+  y: number;
+  scale?: number;
+  facing?: Facing;
+  side?: Side;
+  /**
+   * "stand" (musket grounded at his side); "row" (seated, pulling an oar: the boat is the scene's, see RowBoat);
+   * "plantFlag" (both hands driving his side's flag into the ground); "march" (walk cycle, musket shouldered);
+   * "toast" (mug raised, smiling); "play" (US: a baseball bat swing; British: a cricket drive).
+   */
+  pose?: Soldier1859Pose;
+  /** 0..1. march: walk loop ((frame/30)%1). row: one oar stroke loop. plantFlag: the flag's ripple. play: 0 = wind-up → 1 = follow-through. */
+  phase?: number;
+};
+
+/** Top of the flag pole in "plantFlag", soldier-local (facing right). */
+export const SOLDIER_FLAG_TOP: Pt = [66, -440];
+
+export const Soldier1859: React.FC<Soldier1859Props> = ({ x, y, scale = 1, facing = "right", side = "us", pose = "stand", phase = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = dirOf(facing);
+  const k = ink.outline;
+  const flagId = useFigureId("flag59");
+  const us = side === "us";
+  const a = phase * Math.PI * 2;
+
+  const coatC = us ? ink.navy : ink.brick;
+  const coatHt = us ? "ht-navy" : "ht-brick";
+  const facingC = us ? ink.navy2 : ink.navy;
+  const trouser = us ? ink.navy2 : ink.navy;
+
+  const row = pose === "row";
+  const mode: LegMode = row ? "sit" : pose === "march" ? "walk" : pose === "plantFlag" || pose === "play" ? "wide" : "stand";
+  const bob = pose === "march" ? -Math.abs(Math.cos(a)) * 3 : 0;
+  const [legB, legF] = legRig(mode, phase, HIP_Y + bob);
+  // seated: the upper body is drawn in standing coordinates, shifted down onto the thwart and leaning with the stroke
+  const drop = row ? -62 - HIP_Y : bob;
+  const lean = row ? -6 + Math.sin(a) * 12 : pose === "plantFlag" ? 4 : 0;
+  const shY = SH_Y;
+  const SB: Pt = [-SH_X, shY];
+  const SF: Pt = [SH_X, shY];
+
+  type A = { elbow: Pt; hand: Pt; shape: "fist" | "grip" | "open"; handDeg?: number };
+  const hangArm = (s: Pt, swing: number, out: number): A => {
+    const hand: Pt = [s[0] + out + swing, s[1] + 84 - Math.abs(swing) * 0.2];
+    return { elbow: armTo(s, hand, s[0] < 0 ? 1 : -1), hand, shape: "fist" };
+  };
+  let armB: A;
+  let armF: A;
+  let ex: MedExpression = "neutral";
+  let musket: [Pt, Pt] | null = null;
+  let extra: React.ReactNode = null;
+
+  switch (pose) {
+    case "march": {
+      musket = [[40, -138], [-4, -378]];
+      armB = hangArm(SB, -Math.sin(a) * 18, -4);
+      armF = { elbow: [50, shY + 52], hand: [40, -146], shape: "grip", handDeg: -100 };
+      ex = "stern";
+      break;
+    }
+    case "row": {
+      const reach = 34 + (Math.sin(a) + 1) * 22;
+      const hy = shY + 54;
+      armB = { elbow: armTo(SB, [reach + 8, hy], -1), hand: [reach + 8, hy], shape: "grip", handDeg: 0 };
+      armF = { elbow: armTo(SF, [reach + 18, hy + 4], -1), hand: [reach + 18, hy + 4], shape: "grip", handDeg: 0 };
+      ex = "strain";
+      break;
+    }
+    case "plantFlag": {
+      const px = SOLDIER_FLAG_TOP[0];
+      armB = { elbow: armTo(SB, [px - 2, shY - 22], -1), hand: [px - 2, shY - 22], shape: "grip", handDeg: -90 };
+      armF = { elbow: armTo(SF, [px, shY + 36], -1), hand: [px, shY + 36], shape: "grip", handDeg: -90 };
+      ex = "stern";
+      extra = (
+        <g>
+          <Limb d={`M${px},6 L${px},${SOLDIER_FLAG_TOP[1]}`} width={7} color={ink.khaki} w={w * 0.7} off={off * 0.4} />
+          <circle cx={px} cy={SOLDIER_FLAG_TOP[1] - 6} r={7} fill={ink.mustard} stroke={k} strokeWidth={w * 0.5} />
+          <g transform={`translate(${px + 3},${SOLDIER_FLAG_TOP[1] + 4})`}>
+            <FlagCloth side={side} fw={150} wave={phase} w={w} off={off} lod={lod} id={flagId} />
+          </g>
+        </g>
+      );
+      break;
+    }
+    case "toast": {
+      armB = hangArm(SB, 0, -6);
+      armF = { elbow: [60, shY + 20], hand: [62, shY - 32], shape: "grip", handDeg: -90 };
+      ex = "relieved";
+      extra = <Mug at={[62, shY - 42]} w={w} off={off} />;
+      break;
+    }
+    case "play": {
+      const t = smooth(Math.min(1, Math.max(0, phase)));
+      if (us) {
+        // baseball: from up over the back shoulder, round to a level follow-through
+        const hand: Pt = lerp([-6, shY + 10], [38, shY + 44], t);
+        const deg = -130 + 150 * t;
+        armB = { elbow: armTo(SB, [hand[0] - 4, hand[1] + 6], 1), hand: [hand[0] - 4, hand[1] + 6], shape: "grip", handDeg: deg };
+        armF = { elbow: armTo(SF, hand, -1), hand, shape: "grip", handDeg: deg };
+        extra = (
+          <g transform={`translate(${P(hand)}) rotate(${fmt(deg)})`}>
+            <Bat kind="baseball" w={w} off={off} />
+          </g>
+        );
+      } else {
+        // cricket: bat grounded at the crease, then lofted in a drive
+        const hand: Pt = lerp([30, shY + 80], [40, shY + 6], t);
+        const deg = 72 - 140 * t;
+        armB = { elbow: armTo(SB, [hand[0] - 2, hand[1] - 12], -1), hand: [hand[0] - 2, hand[1] - 12], shape: "grip", handDeg: deg };
+        armF = { elbow: armTo(SF, hand, -1), hand, shape: "grip", handDeg: deg };
+        extra = (
+          <g transform={`translate(${P(hand)}) rotate(${fmt(deg)})`}>
+            <Bat kind="cricket" w={w} off={off} />
+          </g>
+        );
+      }
+      ex = "neutral";
+      break;
+    }
+    default: {
+      musket = [[46, -2], [50, -340]];
+      armB = hangArm(SB, 0, -6);
+      armF = { elbow: [46, shY + 46], hand: [48, -170], shape: "grip", handDeg: -90 };
+    }
+  }
+
+  const sleeve = (s: Pt, sp: A) => (
+    <Sleeve sh={s} elbow={sp.elbow} hand={sp.hand} shape={sp.shape} handDeg={sp.handDeg} width={20} color={coatC} ht={coatHt} htOpacity={0.35} cuff={facingC} w={w} off={off} handR={10} />
+  );
+
+  // ---- torso
+  const top = shY - 4;
+  const coat = us
+    ? `M-33,${top} L33,${top} Q41,${top + 50} 37,${HIP_Y} L41,-86 L-41,-86 L-37,${HIP_Y} Q-41,${top + 50} -33,${top} Z`
+    : `M-33,${top} L33,${top} Q41,${top + 50} 36,${HIP_Y + 6} L-36,${HIP_Y + 6} Q-41,${top + 50} -33,${top} Z`;
+  const tails = !us && (
+    <g>
+      <Plate d={`M-34,${HIP_Y} L-8,${HIP_Y} L-12,-96 L-34,-102Z`} fill={coatC} w={w} off={off} ht={coatHt} htOpacity={0.35} />
+      <Plate d={`M34,${HIP_Y} L10,${HIP_Y} L14,-98 L32,-104Z`} fill={coatC} w={w} off={off} ht={coatHt} htOpacity={0.35} />
+    </g>
+  );
+  const torso = (
+    <g>
+      <Plate d={coat} fill={coatC} w={w} off={off} ht={coatHt} htOpacity={0.35} />
+      {us ? (
+        <g>
+          {!lod && [top + 18, top + 36, top + 54, top + 72].map((by) => <circle key={by} cx={3} cy={by} r={3} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />)}
+          {/* one black shoulder belt with a brass plate, and the waist belt */}
+          <path d={`M-26,${top + 2} L30,${HIP_Y - 8}`} stroke={k} strokeWidth={Math.max(w * 1.4, 7)} strokeLinecap="round" />
+          {!lod && <circle cx={-2} cy={top + 34} r={6} fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} />}
+          <Plate d={`M-38,${HIP_Y - 12} L38,${HIP_Y - 12} L38,${HIP_Y} L-38,${HIP_Y}Z`} fill={k} w={w * 0.6} off={0} />
+          <Plate d={`M-8,${HIP_Y - 14} L8,${HIP_Y - 14} L8,${HIP_Y + 2} L-8,${HIP_Y + 2}Z`} fill={ink.mustard} w={w * 0.5} off={0} />
+        </g>
+      ) : (
+        <g>
+          {/* white crossbelts in an X with a brass plate where they meet */}
+          <path d={`M-28,${top + 2} L30,${HIP_Y} M28,${top + 2} L-30,${HIP_Y}`} stroke={k} strokeWidth={Math.max(w * 2.2, 11)} strokeLinecap="round" />
+          <path d={`M-28,${top + 2} L30,${HIP_Y} M28,${top + 2} L-30,${HIP_Y}`} stroke={ink.paper} strokeWidth={Math.max(w * 1.3, 7)} strokeLinecap="round" />
+          <Plate d={ell(0, (top + HIP_Y) / 2 + 2, 7, 8)} fill={ink.mustard} w={w * 0.5} off={0} />
+          {!lod && [top + 14, HIP_Y - 12].map((by) => <circle key={by} cx={0} cy={by} r={2.6} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />)}
+        </g>
+      )}
+      {/* standing collar in the facing colour */}
+      <Plate d={`M-15,${top - 6} L15,${top - 6} L17,${top + 8} L-17,${top + 8}Z`} fill={facingC} w={w * 0.7} off={off * 0.4} />
+    </g>
+  );
+
+  // ---- head and headgear
+  const headY = HEAD_Y;
+  const hat = us ? (
+    <g>
+      {/* 1858 forage cap: soft crown slumping forward, black visor */}
+      <Plate d="M-28,-14 L-30,-40 Q-16,-62 36,-54 Q38,-46 28,-38 L28,-14 Q0,-22 -28,-14Z" fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+      <path d="M-28,-24 Q0,-32 28,-24" stroke={ink.navy2} strokeWidth={w * 0.7} fill="none" />
+      <Plate d="M6,-16 Q30,-18 44,-8 Q30,-4 6,-8Z" fill={k} w={w * 0.7} off={0} />
+      {!lod && <path d={ell(10, -30, 6, 4)} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />}
+    </g>
+  ) : (
+    <g>
+      {/* shako: tall, slightly flared, brass plate, white ball tuft */}
+      <Plate d="M-25,-16 L-28,-84 Q0,-90 28,-84 L25,-16 Q0,-22 -25,-16Z" fill={k} w={w} off={0} />
+      <path d="M-22,-78 L-20,-26" stroke={ink.navy2} strokeWidth={w * 0.8} opacity={0.8} />
+      <path d="M-25,-22 Q0,-28 25,-22" stroke={ink.mustard} strokeWidth={w * 0.6} fill="none" />
+      <Plate d="M2,-40 L14,-62 L26,-40 L14,-30Z" fill={ink.mustard} w={w * 0.5} off={0} />
+      <Plate d={ell(0, -96, 11, 11)} fill={ink.paper} w={w * 0.8} off={0} />
+      <Plate d="M6,-18 Q30,-20 40,-10 Q28,-6 6,-10Z" fill={k} w={w * 0.7} off={0} />
+    </g>
+  );
+
+  const musketNode = musket && <Musket butt={musket[0]} muzzle={musket[1]} w={w} off={off} lod={lod} />;
+  const oar = row && (
+    <g>
+      <Limb d={`M${P(armB.hand)} L${fmt(armB.hand[0] + 120)},${fmt(armB.hand[1] + 124)}`} width={8} color={ink.khaki} w={w * 0.7} off={off * 0.4} />
+    </g>
+  );
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {pose === "plantFlag" && extra}
+      <TrouserLeg l={legB} width={23} color={trouser} ht="ht-navy" stripe={us ? undefined : ink.brick} w={w} off={off} />
+      <g transform={`translate(0,${fmt(drop)}) rotate(${fmt(lean)} 0 ${HIP_Y})`}>
+        {pose !== "row" && sleeve(SB, armB)}
+        {tails}
+      </g>
+      <TrouserLeg l={legF} width={23} color={trouser} ht="ht-navy" stripe={us ? undefined : ink.brick} w={w} off={off} />
+      <g transform={`translate(0,${fmt(drop)}) rotate(${fmt(lean)} 0 ${HIP_Y})`}>
+        <Neck1859 headY={headY} collarY={top + 6} w={w} off={off} />
+        {torso}
+        <g transform={`translate(0,${headY}) rotate(${pose === "march" ? 0 : lean * -0.5})`}>
+          <Head1859 ex={ex} w={w} off={off} lod={lod}>
+            {hat}
+          </Head1859>
+        </g>
+        {row && sleeve(SB, armB)}
+        {musketNode}
+        {pose === "toast" && extra}
+        {pose === "play" && extra}
+        {sleeve(SF, armF)}
+      </g>
+      {oar && <g transform={`translate(0,${fmt(drop)}) rotate(${fmt(lean)} 0 ${HIP_Y})`}>{oar}</g>}
+    </g>
+  );
+};
+
+// ===================================================================================== Admiral
+
+export type AdmiralPose = "telescope" | "lower" | "shakeHead";
+
+export type AdmiralProps = {
+  /** Foot centre (on the deck). */
+  x: number;
+  y: number;
+  scale?: number;
+  facing?: Facing;
+  /** "telescope" (up to his eye); "lower" (telescope lowered, calm); "shakeHead" (lowered, a slow "no"). */
+  pose?: AdmiralPose;
+  /** 0..1 loop for "shakeHead": one full left-right shake. Use (frame / 24) % 1. */
+  phase?: number;
+};
+
+/** Far end of the raised telescope, admiral-local (facing right). */
+export const ADMIRAL_SCOPE_TIP: Pt = [112, -284];
+
+export const Admiral: React.FC<AdmiralProps> = ({ x, y, scale = 1, facing = "right", pose = "telescope", phase = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = dirOf(facing);
+  const k = ink.outline;
+  const [legB, legF] = legRig("stand");
+  const shY = SH_Y;
+  const SB: Pt = [-SH_X - 2, shY];
+  const SF: Pt = [SH_X + 2, shY];
+  const scope = pose === "telescope";
+  const shake = pose === "shakeHead" ? Math.sin(phase * Math.PI * 2) : 0;
+
+  type A = { elbow: Pt; hand: Pt; shape: "fist" | "grip"; handDeg?: number };
+  const armB: A = scope ? { elbow: armTo(SB, [70, -262], -1), hand: [70, -262], shape: "grip", handDeg: -90 } : { elbow: armTo(SB, [-34, shY + 84], 1), hand: [-34, shY + 84], shape: "fist" };
+  const armF: A = scope ? { elbow: [52, shY + 36], hand: [36, -258], shape: "grip", handDeg: -100 } : { elbow: armTo([SF[0], SF[1]], [36, -152], -1), hand: [36, -152], shape: "grip", handDeg: 70 };
+  const sleeve = (s: Pt, sp: A) => <Sleeve sh={s} elbow={sp.elbow} hand={sp.hand} shape={sp.shape} handDeg={sp.handDeg} width={21} color={ink.navy} ht="ht-navy" htOpacity={0.35} cuff={ink.mustard} w={w} off={off} handR={10} />;
+
+  const scopeTube = (from: Pt, to: Pt) => (
+    <g>
+      <Limb d={`M${P(from)} L${P(lerp(from, to, 0.45))}`} width={13} color={ink.mustard} w={w * 0.8} off={off * 0.4} />
+      <Limb d={`M${P(lerp(from, to, 0.42))} L${P(to)}`} width={9} color={ink.mustard} w={w * 0.8} off={off * 0.4} />
+      <Limb d={`M${P(lerp(from, to, 0.2))} L${P(lerp(from, to, 0.36))}`} width={14} color={ink.navy} w={w * 0.6} off={0} />
+    </g>
+  );
+
+  const top = shY - 4;
+  const coat = `M-35,${top} L35,${top} Q42,${top + 50} 38,${HIP_Y - 8} L24,${HIP_Y - 8} L14,${top + 36} L0,${top + 42} L-14,${top + 36} L-24,${HIP_Y - 8} L-38,${HIP_Y - 8} Q-42,${top + 50} -35,${top} Z`;
+  const epaulette = (cx: number) => (
+    <g>
+      {!lod &&
+        [-14, -8, -2, 4, 10, 16].map((dx) => <path key={dx} d={`M${cx + dx},${top + 6} L${cx + dx * 1.15},${top + 24}`} stroke={ink.mustard} strokeWidth={4} strokeLinecap="round" />)}
+      {lod && <path d={`M${cx - 16},${top + 8} L${cx + 16},${top + 8} L${cx + 18},${top + 20} L${cx - 18},${top + 20}Z`} fill={ink.mustard} />}
+      <Plate d={ell(cx, top + 4, 19, 8)} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+    </g>
+  );
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {/* tailcoat tails */}
+      <Plate d={`M-32,${HIP_Y - 10} L-6,${HIP_Y - 10} L-10,-70 L-32,-78 Z`} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+      <Plate d={`M32,${HIP_Y - 10} L8,${HIP_Y - 10} L12,-74 L28,-80 Z`} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+      <TrouserLeg l={legB} width={22} color={ink.paper} stripe={ink.mustard} w={w} off={off} />
+      {!scope && sleeve(SB, armB)}
+      <TrouserLeg l={legF} width={22} color={ink.paper} stripe={ink.mustard} w={w} off={off} />
+      {scope && sleeve(SB, armB)}
+      <Neck1859 headY={HEAD_Y} collarY={top + 6} w={w} off={off} />
+      <Plate d={`M-20,${top + 8} L20,${top + 8} L22,${HIP_Y - 6} L-22,${HIP_Y - 6} Z`} fill={ink.paper} w={w} off={off} />
+      <Plate d={coat} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+      {!lod &&
+        [top + 50, top + 68, top + 86].flatMap((by) => [
+          <circle key={`l${by}`} cx={-20} cy={by} r={3} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />,
+          <circle key={`r${by}`} cx={20} cy={by} r={3} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />,
+        ])}
+      {/* gold-laced collar and white stock */}
+      <Plate d={`M-16,${top - 8} L16,${top - 8} L18,${top + 8} L-18,${top + 8}Z`} fill={ink.navy} w={w * 0.7} off={0} />
+      <path d={`M-16,${top - 2} L16,${top - 2}`} stroke={ink.mustard} strokeWidth={w * 0.8} />
+      <Plate d={ell(0, top + 12, 10, 7)} fill={ink.paper} w={w * 0.6} off={0} />
+      {epaulette(-30)}
+      {epaulette(30)}
+      <g transform={`translate(${fmt(shake * 3)},${HEAD_Y}) rotate(${fmt(scope ? 4 : shake * 7)})`}>
+        <Head1859 ex={scope ? "stern" : pose === "shakeHead" ? "weary" : "neutral"} w={w} off={off} lod={lod} look={shake * 7}>
+          {/* white side-whiskers */}
+          <path d="M-28,-8 L-18,-8 Q-12,18 -20,32 Q-30,26 -29,6Z M28,-8 L18,-8 Q12,18 20,32 Q30,26 29,6Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.6} strokeLinejoin="round" />
+          <g transform="translate(0,4) scale(0.76)">
+            <Bicorne w={w / 0.76} off={off / 0.76} lod={lod} cockade={false} />
+            <g transform="translate(42,-32)">
+              <circle r={10} fill={k} stroke={ink.mustard} strokeWidth={3} />
+              <path d="M0,-11 L0,10" stroke={ink.mustard} strokeWidth={4} strokeLinecap="round" />
+            </g>
+          </g>
+        </Head1859>
+      </g>
+      {scope ? scopeTube([18, -268], ADMIRAL_SCOPE_TIP) : scopeTube([34, -146], [62, -60])}
+      {sleeve(SF, armF)}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/kit/figures/Warship.tsx src/kit/figures/Warship.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/kit/figures/Warship.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Warship.tsx	2026-12-07 17:25:18
@@ -0,0 +1,173 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { dirOf, Facing } from "./napoleonic";
+import { FlagCloth } from "./pigwar";
+
+/**
+ * Ep 8: a Royal Navy steam-and-sail screw frigate of the 1850s, broadside, bow to +x. A black hull with the
+ * white gun-deck strake and its row of gun ports (guns run out), three square-rigged masts with paper sails,
+ * a jib and a bowsprit, a tall black funnel amidships with a smoke trail, the ensign at the stern.
+ * x,y = the waterline at mid-ship. Scale 1 ≈ 640 px bow to stern, ≈ 520 px waterline to main truck.
+ */
+
+export type WarshipProps = {
+  x: number;
+  y: number;
+  scale?: number;
+  facing?: Facing;
+  /** 0..1 loop: the gentle roll and heave on the swell, sea ripple and smoke drift. Use (frame / 60) % 1. */
+  bob?: number;
+  /** Guns run out of the ports. Default true. */
+  gunsOut?: boolean;
+  /** Smoke from the funnel. Default true. */
+  smoke?: boolean;
+  /** Draw a strip of sea over the waterline. Default true. */
+  sea?: boolean;
+};
+
+/** Gun-port centres along the strake, warship-local (bow to +x), for muzzle flashes or a lit match. */
+export const WARSHIP_PORTS: Pt[] = Array.from({ length: 9 }, (_, i) => [-212 + i * 50, -44]);
+/** Quarterdeck spot where an admiral would stand, warship-local. */
+export const WARSHIP_QUARTERDECK: Pt = [-230, -92];
+
+const MASTS: { x: number; h: number; s: number }[] = [
+  { x: 150, h: 430, s: 0.9 },
+  { x: -10, h: 480, s: 1 },
+  { x: -170, h: 390, s: 0.8 },
+];
+
+export const Warship: React.FC<WarshipProps> = ({ x, y, scale = 1, facing = "right", bob = 0, gunsOut = true, smoke = true, sea = true }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.3;
+  const dir = dirOf(facing);
+  const k = ink.outline;
+  const flagId = useFigureId("ensign");
+  const a = bob * Math.PI * 2;
+  const roll = Math.sin(a) * 1.6;
+  const heave = Math.cos(a) * 5;
+
+  const hull = "M-300,-92 L-258,-96 L250,-84 Q300,-86 330,-104 L318,-60 Q300,10 230,24 L-250,24 Q-296,0 -300,-92Z";
+  const strake = "M-292,-58 L320,-52 L314,-34 L-288,-40Z";
+
+  const sail = (cx: number, yTop: number, yBot: number, half: number, halfBot: number, key: string) => (
+    <g key={key}>
+      <Plate
+        d={`M${fmt(cx - half)},${fmt(yTop)} L${fmt(cx + half)},${fmt(yTop)} Q${fmt(cx + halfBot + 8)},${fmt((yTop + yBot) / 2)} ${fmt(cx + halfBot)},${fmt(yBot)} Q${fmt(cx)},${fmt(yBot - 10)} ${fmt(cx - halfBot)},${fmt(yBot)} Q${fmt(cx - halfBot + 8)},${fmt((yTop + yBot) / 2)} ${fmt(cx - half)},${fmt(yTop)}Z`}
+        fill={ink.paper}
+        w={w * 0.8}
+        off={off * 0.5}
+        ht="ht-khaki"
+        htOpacity={0.22}
+      />
+      {!lod && <path d={`M${fmt(cx - half * 0.6)},${fmt(yTop + 6)} Q${fmt(cx - halfBot * 0.5)},${fmt((yTop + yBot) / 2)} ${fmt(cx - halfBot * 0.6)},${fmt(yBot - 6)}`} stroke={k} strokeWidth={w * 0.3} fill="none" opacity={0.35} />}
+      <path d={`M${fmt(cx - half - 8)},${fmt(yTop)} L${fmt(cx + half + 8)},${fmt(yTop)}`} stroke={k} strokeWidth={w * 0.8} strokeLinecap="round" />
+    </g>
+  );
+
+  const deckY = -92;
+  const rigging = (
+    <g stroke={k} strokeWidth={w * 0.3} opacity={0.75} fill="none">
+      {/* stays bow to stern across the mast heads, and shrouds down to the channels */}
+      <path d={`M352,-150 L${MASTS[0].x},${deckY - MASTS[0].h + 20} L${MASTS[1].x},${deckY - MASTS[1].h + 20} L${MASTS[2].x},${deckY - MASTS[2].h + 20} L-300,-110`} />
+      {MASTS.map((m) => (
+        <path key={m.x} d={`M${m.x - 34},${deckY + 4} L${m.x},${deckY - m.h * 0.42} L${m.x + 34},${deckY + 4} M${m.x - 22},${deckY + 4} L${m.x},${deckY - m.h * 0.42}`} />
+      ))}
+    </g>
+  );
+
+  // one merged smoke cloud streaming aft from the funnel: outlines first, then the fills over them, then a grey dot screen
+  const puffList = Array.from({ length: 6 }, (_, i) => {
+    const t = (bob + i / 6) % 1;
+    const u = i / 5;
+    return { cx: 56 - u * 230 - t * 12, cy: -312 - u * 70 - Math.sin(a + i) * 4, r: 16 + u * 22 };
+  });
+  const puffs = smoke && (
+    <g>
+      {puffList.map((p, i) => (
+        <circle key={`o${i}`} cx={fmt(p.cx)} cy={fmt(p.cy)} r={fmt(p.r)} fill="none" stroke={k} strokeWidth={w * 1.2} />
+      ))}
+      {puffList.map((p, i) => (
+        <circle key={`f${i}`} cx={fmt(p.cx)} cy={fmt(p.cy)} r={fmt(p.r)} fill={ink.paper} />
+      ))}
+      {puffList.map((p, i) => (
+        <circle key={`h${i}`} cx={fmt(p.cx)} cy={fmt(p.cy)} r={fmt(p.r)} fill="url(#ht-navy)" opacity={0.3} />
+      ))}
+    </g>
+  );
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <g transform={`translate(0,${fmt(heave)}) rotate(${fmt(roll)} 0 0)`}>
+        {rigging}
+        {/* masts */}
+        {MASTS.map((m) => (
+          <g key={m.x}>
+            <Limb d={`M${m.x},${deckY} L${m.x},${deckY - m.h}`} width={9 * m.s + 3} color={ink.khaki} w={w * 0.7} off={off * 0.4} />
+            <path d={`M${m.x - 16},${deckY - m.h * 0.42} L${m.x + 16},${deckY - m.h * 0.42}`} stroke={k} strokeWidth={w * 1.1} strokeLinecap="round" />
+          </g>
+        ))}
+        {/* funnel between fore and main */}
+        <Plate d="M38,-96 L38,-300 L74,-300 L74,-96Z" fill={k} w={w} off={0} />
+        <path d="M38,-286 L74,-286" stroke={ink.mustard} strokeWidth={w * 0.9} />
+        {!lod && <path d="M45,-292 L45,-104" stroke={ink.navy2} strokeWidth={w * 0.8} opacity={0.8} />}
+        {/* sails: topsail and topgallant set, courses furled */}
+        {MASTS.map((m) => {
+          const top = deckY - m.h;
+          const s = m.s;
+          return (
+            <g key={`s${m.x}`}>
+              {sail(m.x, top + 50, top + 120, 54 * s, 62 * s, "tg")}
+              {sail(m.x, top + 128, top + 230, 76 * s, 86 * s, "ts")}
+              {/* courses furled under steam: a bundle along the lower yard */}
+              <path d={`M${fmt(m.x - 96 * s)},${top + 240} L${fmt(m.x + 96 * s)},${top + 240}`} stroke={k} strokeWidth={w * 0.8} strokeLinecap="round" />
+              <Plate d={`M${fmt(m.x - 90 * s)},${top + 240} Q${m.x},${top + 262} ${fmt(m.x + 90 * s)},${top + 240} Q${m.x},${top + 250} ${fmt(m.x - 90 * s)},${top + 240}Z`} fill={ink.paper} w={w * 0.7} off={off * 0.3} />
+            </g>
+          );
+        })}
+        {puffs}
+        {/* bowsprit, jibs */}
+        <Limb d="M300,-104 L430,-150" width={8} color={ink.khaki} w={w * 0.7} off={off * 0.4} />
+        <Plate d={`M${MASTS[0].x + 6},${deckY - MASTS[0].h + 70} L420,-146 L${MASTS[0].x + 10},-140 Z`} fill={ink.paper} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.22} />
+        <Plate d={`M${MASTS[0].x + 6},${deckY - MASTS[0].h + 150} L352,-128 L${MASTS[0].x + 14},-120 Z`} fill={ink.paper} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.22} />
+        {/* pennant at the main truck, ensign at the stern */}
+        <path d={`M${MASTS[1].x},${deckY - MASTS[1].h} Q${MASTS[1].x - 60},${deckY - MASTS[1].h + 4 + Math.sin(a) * 6} ${MASTS[1].x - 120},${deckY - MASTS[1].h + 10}`} stroke={ink.brick} strokeWidth={Math.max(w * 1.2, 6)} fill="none" strokeLinecap="round" />
+        <Limb d="M-300,-96 L-330,-170" width={5} color={ink.khaki} w={w * 0.6} off={0} />
+        <g transform="translate(-330,-170) scale(-1,1)">
+          <FlagCloth side="british" fw={84} wave={bob} w={w} off={off} lod={lod} id={flagId} />
+        </g>
+        {/* hull */}
+        <Plate d={hull} fill={k} w={w} off={0} />
+        {!lod && <path d="M-290,-80 L318,-74" stroke={ink.navy2} strokeWidth={w * 0.8} opacity={0.8} />}
+        <Plate d={strake} fill={ink.paper} w={w * 0.7} off={off * 0.3} />
+        {WARSHIP_PORTS.map(([px, py]) => (
+          <g key={px}>
+            <rect x={px - 10} y={py - 8} width={20} height={16} fill={k} />
+            {/* guns run out: muzzles facing the viewer, ringed in navy2 */}
+            {gunsOut && <circle cx={px} cy={py} r={5.5} fill={k} stroke={ink.navy2} strokeWidth={Math.max(w * 0.6, 2.4)} />}
+          </g>
+        ))}
+        {/* stern gallery windows and a figurehead scroll */}
+        <path d="M-292,-82 L-268,-84 L-266,-66 L-290,-64Z" fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} />
+        <path d="M318,-96 Q340,-104 338,-88 Q330,-80 322,-86" stroke={ink.mustard} strokeWidth={w * 0.9} fill="none" strokeLinecap="round" />
+        {/* the brick boot-topping just above the water */}
+        <path d="M-282,-8 L296,-6" stroke={ink.brick} strokeWidth={Math.max(w * 1.4, 7)} opacity={0.85} />
+      </g>
+      {sea && (
+        <g>
+          <path
+            d={`M-380,${fmt(6 + Math.sin(a) * 3)} ${Array.from({ length: 16 }, (_, i) => `Q${-356 + i * 50},${fmt(-6 + Math.sin(a + i) * 3)} ${-330 + i * 50},${fmt(6 + Math.sin(a + i + 0.5) * 3)}`).join(" ")} L470,60 L-380,60Z`}
+            fill={ink.navy2}
+            stroke={k}
+            strokeWidth={w * 0.8}
+            strokeLinejoin="round"
+          />
+          <path d="M-380,24 L470,24" stroke={ink.paper} strokeWidth={w * 0.5} strokeDasharray="22 26" opacity={0.6} />
+          <path d={`M330,-2 Q360,-14 380,0 M346,10 Q376,0 400,12`} stroke={ink.paper} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" opacity={0.85} />
+        </g>
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base1/src/kit/figures/pigwar.tsx src/kit/figures/pigwar.tsx
--- docs/superpowers/sdd-ep08/snap/base1/src/kit/figures/pigwar.tsx	1970-01-01 08:00:00
+++ src/kit/figures/pigwar.tsx	2026-12-07 17:24:00
@@ -0,0 +1,203 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, Plate, Pt } from "./shared";
+import { Shoe } from "./human";
+import { HeadShape, ik, MedExpression, MedFace, P } from "./medieval";
+
+/**
+ * Drawing helpers shared by the Ep 8 (Pig War, 1859) figures: Settler (Farmer, HbcMan), Soldier1859 (+ Admiral),
+ * Kaiser and PigWarProps. Built on shared.tsx / human.tsx / medieval.tsx; nothing here is used by Ep 1–7.
+ *
+ * Every 1859 human uses the same rig (Londoner proportions): feet at y = 0, hips at -140, shoulders at -232,
+ * head centre at (0, -270). Scale 1 ≈ 300 px to the crown of the head.
+ */
+
+export { dirOf } from "./napoleonic";
+export type { Facing } from "./napoleonic";
+
+export const RIG = {
+  HIP_Y: -140,
+  SH_Y: -232,
+  SH_X: 24,
+  HEAD_Y: -270,
+  RX: 26,
+  RY: 30,
+  THIGH: 66,
+  SHIN: 64,
+  UPPER: 46,
+  FORE: 44,
+} as const;
+
+export type LegMode = "stand" | "wide" | "walk" | "sit";
+export type LegPts = { hip: Pt; knee: Pt; ankle: Pt; foot: Pt; toe: 1 | -1 };
+
+/** Back and front leg geometry for a stance. `phase` drives "walk" (0..1 loop). "sit" puts the hips on a seat at y = -62. */
+export const legRig = (mode: LegMode, phase = 0, hipY: number = RIG.HIP_Y): [LegPts, LegPts] => {
+  const a = phase * Math.PI * 2;
+  const make = (hip: Pt, foot: Pt, toe: 1 | -1, bend: 1 | -1 = -1): LegPts => {
+    const ankle: Pt = [foot[0] - toe * 2, foot[1] - 12];
+    return { hip, knee: ik(hip, ankle, RIG.THIGH, RIG.SHIN, bend), ankle, foot, toe };
+  };
+  if (mode === "sit") {
+    const hipB: Pt = [-6, -62];
+    const hipF: Pt = [6, -62];
+    return [
+      { hip: hipB, knee: [52, -74], ankle: [58, -12], foot: [60, 0], toe: 1 },
+      { hip: hipF, knee: [64, -70], ankle: [72, -12], foot: [74, 0], toe: 1 },
+    ];
+  }
+  if (mode === "walk") {
+    const foot = (o: number): Pt => {
+      const s = Math.sin(a + o);
+      const c = Math.cos(a + o);
+      return [28 * s, c > 0 ? -c * 12 : 0];
+    };
+    return [make([-8, hipY], foot(Math.PI), 1), make([8, hipY], foot(0), 1)];
+  }
+  const spread = mode === "wide" ? 30 : 13;
+  return [make([-9, hipY], [-spread, 0], -1), make([9, hipY], [spread, 0], 1)];
+};
+
+/** A trouser leg (hip → knee → ankle) with a boot. `stripe` adds a welt down the outer seam. */
+export const TrouserLeg: React.FC<{
+  l: LegPts;
+  width: number;
+  color: string;
+  ht?: string;
+  stripe?: string;
+  w: number;
+  off: number;
+}> = ({ l, width, color, ht, stripe, w, off }) => (
+  <g>
+    <Limb d={`M${P(l.hip)} L${P(l.knee)} L${P(l.ankle)}`} width={width} color={color} w={w} off={off} ht={ht} htOpacity={0.3} />
+    {stripe && (
+      <path
+        d={`M${P(l.hip)} L${P(l.knee)} L${P(l.ankle)}`}
+        transform={`translate(${fmt(off * 0.6 + width * 0.18)},${fmt(off * 0.4)})`}
+        stroke={stripe}
+        strokeWidth={width * 0.16}
+        fill="none"
+        strokeLinejoin="round"
+      />
+    )}
+    <Shoe f={l.foot} t={l.toe} kind="boot" w={w} off={off} />
+  </g>
+);
+
+/** Two-bone arm (shoulder → hand) with an elbow solved by IK. bend +1 bows the elbow outward/downward on a hanging arm. */
+export const armTo = (sh: Pt, hand: Pt, bend: 1 | -1 = 1): Pt => ik(sh, hand, RIG.UPPER, RIG.FORE, bend);
+
+/** Head with a MedFace (head-local units, centre 0,0). Children (hats, whiskers) are drawn on top. */
+export const Head1859: React.FC<{
+  ex: MedExpression;
+  w: number;
+  off: number;
+  lod: boolean;
+  /** Horizontal shift of the features (head turn / shake). */
+  look?: number;
+  ears?: boolean;
+  under?: React.ReactNode;
+  children?: React.ReactNode;
+}> = ({ ex, w, off, lod, look = 0, ears = true, under, children }) => (
+  <g>
+    {under}
+    {ears && (
+      <>
+        <Plate d={ell(-RIG.RX - 1, 4, 5, 8)} fill={ink.skin} w={w * 0.55} off={off * 0.4} />
+        <Plate d={ell(RIG.RX + 1, 4, 5, 8)} fill={ink.skin} w={w * 0.55} off={off * 0.4} />
+      </>
+    )}
+    <HeadShape rx={RIG.RX} ry={RIG.RY} w={w} off={off} ears={false} />
+    {!lod && (
+      <g transform={`translate(${fmt(look)},0) scale(0.85)`}>
+        <MedFace ex={ex} w={w / 0.85} lod={lod} rx={RIG.RX / 0.85} sweat={false} />
+      </g>
+    )}
+    {lod && (
+      <>
+        <circle cx={fmt(-7 + look)} cy={0} r={3.6} fill={ink.outline} />
+        <circle cx={fmt(10 + look)} cy={0} r={3.6} fill={ink.outline} />
+      </>
+    )}
+    {children}
+  </g>
+);
+
+/** A neck block from under the head down into the collar. */
+export const Neck1859: React.FC<{ headY: number; collarY: number; w: number; off: number; hw?: number }> = ({ headY, collarY, w, off, hw = 11 }) => (
+  <Plate d={`M${-hw},${headY + RIG.RY - 12} L${hw},${headY + RIG.RY - 12} L${hw},${collarY} L${-hw},${collarY}Z`} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
+);
+
+export type FlagSide = "us" | "british";
+
+/**
+ * A flag on its own, hoist edge at (0,0), flying to +x, `fw` × `fw * 0.6` (local units). `wave` 0..1 ripples the fly.
+ * "us": 1859 Stars and Stripes (navy canton, paper star dots, brick/paper stripes). "british": a simplified Union Flag.
+ */
+export const FlagCloth: React.FC<{ side: FlagSide; fw: number; wave?: number; w: number; off: number; lod?: boolean; id: string }> = ({ side, fw, wave = 0, w, off, lod, id }) => {
+  const fh = fw * 0.6;
+  const a = wave * Math.PI * 2;
+  const r = fw * 0.06;
+  const y1 = Math.sin(a) * r;
+  const y2 = Math.sin(a + 2) * r;
+  const cloth = `M0,0 Q${fmt(fw * 0.35)},${fmt(y1 - r)} ${fmt(fw * 0.6)},${fmt(y1)} T${fmt(fw)},${fmt(y2)} L${fmt(fw)},${fmt(fh + y2)} Q${fmt(fw * 0.85)},${fmt(fh + y2 + r)} ${fmt(fw * 0.6)},${fmt(fh + y1)} T0,${fmt(fh)}Z`;
+  return (
+    <g>
+      <defs>
+        <clipPath id={id}>
+          <path d={cloth} />
+        </clipPath>
+      </defs>
+      <g transform={`translate(${fmt(off)},${fmt(off * 0.7)})`} clipPath={`url(#${id})`}>
+        {side === "us" ? (
+          <g>
+            <rect x={-2} y={-fh} width={fw + 4} height={fh * 3} fill={ink.paper} />
+            {Array.from({ length: lod ? 4 : 7 }, (_, i) => {
+              const n = lod ? 4 : 7;
+              const sh = (fh * 1.3) / (2 * n - 1);
+              return <rect key={i} x={-2} y={fmt(-fh * 0.15 + i * 2 * sh)} width={fw + 4} height={fmt(sh)} fill={ink.brick} />;
+            })}
+            <rect x={-2} y={-fh} width={fw * 0.45} height={fh * 1.55} fill={ink.navy} />
+            {!lod &&
+              [0, 1, 2].flatMap((rI) =>
+                [0, 1, 2, 3].map((cI) => <circle key={`${rI}${cI}`} cx={fmt(fw * (0.06 + cI * 0.1))} cy={fmt(fh * (0.1 + rI * 0.15))} r={fmt(fw * 0.022)} fill={ink.paper} />),
+              )}
+          </g>
+        ) : (
+          <g>
+            <rect x={-2} y={-fh} width={fw + 4} height={fh * 3} fill={ink.navy} />
+            <path d={`M0,0 L${fw},${fh} M${fw},0 L0,${fh}`} stroke={ink.paper} strokeWidth={fh * 0.2} />
+            <path d={`M0,0 L${fw},${fh} M${fw},0 L0,${fh}`} stroke={ink.brick} strokeWidth={fh * 0.07} />
+            <path d={`M${fw / 2},-${fh} L${fw / 2},${fh * 2} M-2,${fh / 2} L${fw + 2},${fh / 2}`} stroke={ink.paper} strokeWidth={fh * 0.32} />
+            <path d={`M${fw / 2},-${fh} L${fw / 2},${fh * 2} M-2,${fh / 2} L${fw + 2},${fh / 2}`} stroke={ink.brick} strokeWidth={fh * 0.18} />
+          </g>
+        )}
+      </g>
+      <path d={cloth} fill="none" stroke={ink.outline} strokeWidth={w * 0.8} strokeLinejoin="round" />
+    </g>
+  );
+};
+
+/** A tin mug (navy2 with a paper rim) held at `at`, upright. */
+export const Mug: React.FC<{ at: Pt; w: number; off: number; foam?: boolean }> = ({ at, w, off, foam = true }) => (
+  <g transform={`translate(${P(at)})`}>
+    <path d="M10,-20 Q22,-18 20,-6 Q18,2 10,0" fill="none" stroke={ink.outline} strokeWidth={w * 0.9} strokeLinecap="round" />
+    <Plate d="M-11,-26 L11,-26 L10,6 L-10,6Z" fill={ink.navy2} w={w * 0.85} off={off * 0.4} ht="ht-navy" htOpacity={0.3} />
+    {foam && <Plate d="M-13,-26 Q-14,-36 -4,-34 Q0,-40 6,-34 Q15,-36 13,-26Z" fill={ink.paper} w={w * 0.7} off={0} />}
+  </g>
+);
+
+/** A bat drawn from the grip at (0,0) along +x. "cricket": a flat khaki blade; "baseball": a tapered round bat. */
+export const Bat: React.FC<{ kind: "cricket" | "baseball"; w: number; off: number }> = ({ kind, w, off }) =>
+  kind === "cricket" ? (
+    <g>
+      <Limb d="M-6,0 L34,0" width={7} color={ink.outline} w={w * 0.6} off={0} />
+      <Plate d="M30,-13 L112,-15 Q118,0 112,15 L30,13 Q26,0 30,-13Z" fill={ink.paper} w={w * 0.85} off={off * 0.5} ht="ht-khaki" htOpacity={0.6} />
+      <path d="M40,0 L104,0" stroke={ink.outline} strokeWidth={w * 0.3} opacity={0.5} />
+    </g>
+  ) : (
+    <g>
+      <Plate d="M-8,-4 L40,-5 Q80,-8 108,-10 Q118,0 108,10 Q80,8 40,5 L-8,4Z" fill={ink.mustard} w={w * 0.85} off={off * 0.5} ht="ht-khaki" htOpacity={0.3} />
+      <path d={ell(-9, 0, 3, 6)} fill={ink.outline} />
+    </g>
+  );
--- docs/superpowers/sdd-ep08/snap/base1/package.json	2026-12-07 17:04:32
+++ package.json	2026-12-07 17:09:42
@@ -15,6 +15,7 @@
     "still:cast05": "remotion still src/index.ts CastSheetEp05 docs/screenshots/cast-sheet-ep05.png",
     "still:cast06": "remotion still src/index.ts CastSheetEp06 docs/screenshots/cast-sheet-ep06.png",
     "still:cast07": "remotion still src/index.ts CastSheetEp07 docs/screenshots/cast-sheet-ep07.png",
+    "still:cast08": "remotion still src/index.ts CastSheetEp08 docs/screenshots/cast-sheet-ep08.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
```
