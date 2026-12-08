```diff
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/CastSheetEp06.tsx src/CastSheetEp06.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/CastSheetEp06.tsx	1970-01-01 08:00:00
+++ src/CastSheetEp06.tsx	2026-12-07 16:18:54
@@ -0,0 +1,104 @@
+import React from "react";
+import { Paper } from "./kit/Paper";
+import { HalftoneDefs } from "./kit/Halftone";
+import { SafeAreaGuide } from "./kit/SafeAreaGuide";
+import { bodyFont, titleFont } from "./kit/fonts";
+import { ink } from "./kit/palette";
+import { Napoleon } from "./kit/figures/Napoleon";
+import { Rabbit, RabbitPose, RabbitSwarm } from "./kit/figures/Rabbit";
+import { Berthier } from "./kit/figures/Berthier";
+import { Hunter } from "./kit/figures/Hunter";
+import { Carriage, CARRIAGE_BOX_SEAT, Coachman, Horse } from "./kit/figures/Coach";
+import { Farmer, MemoirBook, RabbitCrate, TreatyScroll } from "./kit/figures/HuntProps";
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
+const R1 = 540;
+const R2A = 720;
+const R2B = 880;
+const R2C = 1090;
+const R3 = 1420;
+const R4 = 1830;
+
+const RABBIT_POSES: RabbitPose[] = ["sit", "hop", "run", "climb", "smug"];
+
+/** Ep 6 design-review sheet: Napoleon's rabbit hunt, 1807. */
+export const CastSheetEp06: React.FC = () => {
+  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
+  const s = 0.78;
+  return (
+    <Paper>
+      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
+        <HalftoneDefs />
+        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
+          CAST SHEET
+        </text>
+        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
+          WEIRD HISTORY · EP06
+        </text>
+
+        {/* Row 1: Napoleon */}
+        <Ground x0={50} x1={1030} y={R1} />
+        <Napoleon x={col(0, 4)} y={R1} scale={s} pose="handInCoat" expression="proud" />
+        <Label x={col(0, 4)} y={R1 + 32}>HAND IN COAT</Label>
+        <Napoleon x={col(1, 4) - 30} y={R1} scale={s} pose="sign" expression="smug" />
+        <Label x={col(1, 4)} y={R1 + 32}>SIGN · SMUG</Label>
+        <Napoleon x={col(2, 4)} y={R1} scale={s} pose="aghast" expression="shocked" facing="left" />
+        <Label x={col(2, 4)} y={R1 + 32}>AGHAST</Label>
+        <Napoleon x={col(3, 4)} y={R1} scale={s} pose="victory" expression="glum" hatRabbit />
+        <Label x={col(3, 4)} y={R1 + 32}>VICTORY · HAT RABBIT</Label>
+
+        {/* Row 2: rabbits in both tints, then a swarm strip */}
+        <Ground x0={50} x1={1030} y={R2A} />
+        <Ground x0={50} x1={1030} y={R2B} />
+        {RABBIT_POSES.map((p, i) => (
+          <g key={p}>
+            <Rabbit x={col(i, 5) - 10} y={R2A} scale={0.8} pose={p} phase={p === "hop" ? 0.45 : p === "run" ? 0.4 : 0} tint="khaki" />
+            <Label x={col(i, 5)} y={R2A + 30}>{p.toUpperCase()}</Label>
+            <Rabbit x={col(i, 5) - 10} y={R2B} scale={0.8} pose={p} phase={p === "hop" ? 0.15 : p === "run" ? 0.8 : 0.5} tint="paper" facing={i % 2 ? "left" : "right"} />
+            <Label x={col(i, 5)} y={R2B + 30}>{`${p.toUpperCase()} · PAPER`}</Label>
+          </g>
+        ))}
+        <Ground x0={50} x1={1030} y={R2C} />
+        <RabbitSwarm x={540} y={R2C} width={960} depth={110} count={90} progress={0.37} seed={6} rabbitScale={0.3} />
+        <Label x={540} y={R2C + 30}>SWARM · 90 · 30%</Label>
+
+        {/* Row 3: Berthier, a hunter, the carriage with horse and coachman, the crate shut and open */}
+        <Ground x0={50} x1={1030} y={R3} />
+        <Berthier x={110} y={R3} scale={0.62} pose="tick" phase={0.2} />
+        <Label x={120} y={R3 + 32}>BERTHIER · TICK</Label>
+        <Hunter x={235} y={R3} scale={0.62} pose="shoulder" variant={0} />
+        <Hunter x={310} y={R3} scale={0.62} pose="ready" variant={2} />
+        <Label x={275} y={R3 + 32}>HUNTERS</Label>
+        <Carriage x={490} y={R3} scale={0.42} door={0.55} wheelPhase={0.1} passenger />
+        <Coachman x={490 + CARRIAGE_BOX_SEAT[0] * 0.42} y={R3 + CARRIAGE_BOX_SEAT[1] * 0.42} scale={0.42} pose="whip" phase={0.72} reinsTo={[210, 120]} />
+        <Horse x={490 + 380 * 0.42} y={R3} scale={0.42} phase={0.15} />
+        <Label x={560} y={R3 + 32}>CARRIAGE · HORSE · COACHMAN</Label>
+        <RabbitCrate x={810} y={R3} scale={0.5} open={0} />
+        <Label x={810} y={R3 + 32}>CRATE · SHUT</Label>
+        <RabbitCrate x={950} y={R3} scale={0.5} open={1} />
+        <Label x={950} y={R3 + 32}>OPEN</Label>
+
+        {/* Row 4: the treaty, the memoirs, the farmer */}
+        <Ground x0={50} x1={1030} y={R4} />
+        <TreatyScroll x={170} y={R4} scale={0.85} signed={1} />
+        <Label x={170} y={R4 + 32}>TREATY SCROLL</Label>
+        <MemoirBook x={390} y={R4} scale={0.62} open={0} />
+        <Label x={390} y={R4 + 32}>MEMOIRS · SHUT</Label>
+        <MemoirBook x={640} y={R4} scale={0.62} open={1} />
+        <Label x={640} y={R4 + 32}>MEMOIRS · OPEN</Label>
+        <Farmer x={880} y={R4} scale={0.78} carrying />
+        <Label x={900} y={R4 + 32}>FARMER</Label>
+      </svg>
+      <SafeAreaGuide />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/Root.tsx	2026-12-07 16:03:38
+++ src/Root.tsx	2026-12-07 16:10:01
@@ -7,6 +7,7 @@
 import { CastSheetEp03 } from "./CastSheetEp03";
 import { CastSheetEp04 } from "./CastSheetEp04";
 import { CastSheetEp05 } from "./CastSheetEp05";
+import { CastSheetEp06 } from "./CastSheetEp06";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 import { Ep02 } from "./episodes/ep02/Ep02";
@@ -28,6 +29,7 @@
       <Still id="CastSheetEp03" component={CastSheetEp03} width={1080} height={1920} />
       <Still id="CastSheetEp04" component={CastSheetEp04} width={1080} height={1920} />
       <Still id="CastSheetEp05" component={CastSheetEp05} width={1080} height={1920} />
+      <Still id="CastSheetEp06" component={CastSheetEp06} width={1080} height={1920} />
       <Composition
         id="Ep01"
         component={Ep01}
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/Ep05.tsx src/episodes/ep05/Ep05.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/Ep05.tsx	2026-12-07 16:03:37
+++ src/episodes/ep05/Ep05.tsx	2026-12-07 16:14:36
@@ -10,7 +10,11 @@
 import { Beat04Demand } from "./scenes/Beat04Demand";
 import { Beat05Army } from "./scenes/Beat05Army";
 import { Beat06Few } from "./scenes/Beat06Few";
-import { placeholderBeat } from "./scenes/parts/Placeholder";
+import { Beat07Zappolino } from "./scenes/Beat07Zappolino";
+import { Beat08Politics } from "./scenes/Beat08Politics";
+import { Beat09Epic } from "./scenes/Beat09Epic";
+import { Beat10Museum } from "./scenes/Beat10Museum";
+import { Beat11Waiting } from "./scenes/Beat11Waiting";
 
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
@@ -19,11 +23,11 @@
   4: Beat04Demand,
   5: Beat05Army,
   6: Beat06Few,
-  7: placeholderBeat(7),
-  8: placeholderBeat(8),
-  9: placeholderBeat(9),
-  10: placeholderBeat(10),
-  11: placeholderBeat(11),
+  7: Beat07Zappolino,
+  8: Beat08Politics,
+  9: Beat09Epic,
+  10: Beat10Museum,
+  11: Beat11Waiting,
 };
 
 const SFX_VOLUME = 0.6;
@@ -31,7 +35,7 @@
  * Ambient beds play quieter than the one-shots and never run past the end of their beat:
  * the army march sits under George in beat 5, the distant battle under beat 7.
  */
-const AMBIENT_VOLUME: Record<string, number> = { army: 0.7, clash: 0.5 };
+const AMBIENT_VOLUME: Record<string, number> = { army: 0.35, clash: 0.35 };
 /**
  * One-shots that would run past their beat: capped at the beat's end and faded out over the
  * last FADE frames (the beat 7 cheer starts 14 frames before beat 8 and is 2.5 s long).
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/Beat03Steal.tsx src/episodes/ep05/scenes/Beat03Steal.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/Beat03Steal.tsx	2026-12-07 16:03:37
+++ src/episodes/ep05/scenes/Beat03Steal.tsx	2026-12-07 16:06:00
@@ -57,7 +57,7 @@
   const inFlight = taken && f < grab + 8;
   const hookSwing = taken ? Math.sin((f - grab) / 4) * Math.exp(-(f - grab) / 30) * 0.9 : 0;
   // frozen mid-tiptoe while he waits at the well, then the bucket goes up overhead
-const leadPose = taken && !inFlight ? "carryBucket" : "tiptoe";
+  const leadPose = taken && !inFlight ? "carryBucket" : "tiptoe";
   return (
     <Paper>
       <PushIn frame={f} duration={durationInFrames} origin={[620, 1100]}>
@@ -66,43 +66,43 @@
           <SkyDefs />
           <NightSky horizon={HORIZON} moon={[230, 430]} moonR={105} twinkle={f} />
           <g transform={`translate(${ZOOM_O[0]},${ZOOM_O[1]}) scale(${ZOOM}) translate(${-ZOOM_O[0]},${-ZOOM_O[1]})`}>
-          <CityWall x={250} y={GROUND - 40} scale={0.82} width={2300} gate open={1} />
-          {/* moonlit night wash over the wall */}
-          <rect x={0} y={760} width={1080} height={GROUND - 760} fill={ink.navy} opacity={0.42} />
-          <Cobbles y={GROUND - 40} seed={31} fill={ink.navy2} />
-          <rect x={0} y={GROUND - 40} width={1080} height={700} fill={ink.navy} opacity={0.25} />
-          <Well x={WELL_X} y={GROUND} scale={WELL_S} hasBucket={!taken} swing={hookSwing} />
-          <CreakTicks x={hook[0]} y={hook[1] - 70} t={ramp(f, grab - 4, grab + 18)} r={80} />
-          {/* the follower */}
-          <ItalianSoldier
-            x={fx}
-            y={GROUND + 30}
-            scale={S}
-            city="modena"
-            pose="tiptoe"
-            phase={f < ARRIVE + 4 || followerLeft ? (f / 30 + 0.5) % 1 : ((ARRIVE + 4) / 30 + 0.5) % 1}
-            facing={followerLeft ? "left" : "right"}
-            expression="sneaky"
-            variant={2}
-          />
-          {/* the lead */}
-          <ItalianSoldier
-            x={lx}
-            y={GROUND + 20}
-            scale={S}
-            city="modena"
-            pose={leadPose}
-            phase={f < ARRIVE || turned ? (f / 30) % 1 : (ARRIVE / 30) % 1}
-            facing={turned ? "left" : "right"}
-            expression="sneaky"
-            variant={0}
-          />
-          {inFlight && (
-            <g>
-              <Swoosh x={bx + 50} y={by - 40} dir={1} opacity={0.9} />
-              <Bucket x={bx} y={by} scale={bs} swing={-0.4 * Math.sin(flight * Math.PI)} />
-            </g>
-          )}
+            <CityWall x={250} y={GROUND - 40} scale={0.82} width={2300} gate open={1} />
+            {/* moonlit night wash over the wall */}
+            <rect x={0} y={760} width={1080} height={GROUND - 760} fill={ink.navy} opacity={0.42} />
+            <Cobbles y={GROUND - 40} seed={31} fill={ink.navy2} />
+            <rect x={0} y={GROUND - 40} width={1080} height={700} fill={ink.navy} opacity={0.25} />
+            <Well x={WELL_X} y={GROUND} scale={WELL_S} hasBucket={!taken} swing={hookSwing} />
+            <CreakTicks x={hook[0]} y={hook[1] - 70} t={ramp(f, grab - 4, grab + 18)} r={80} />
+            {/* the follower */}
+            <ItalianSoldier
+              x={fx}
+              y={GROUND + 30}
+              scale={S}
+              city="modena"
+              pose="tiptoe"
+              phase={f < ARRIVE + 4 || followerLeft ? (f / 30 + 0.5) % 1 : ((ARRIVE + 4) / 30 + 0.5) % 1}
+              facing={followerLeft ? "left" : "right"}
+              expression="sneaky"
+              variant={2}
+            />
+            {/* the lead */}
+            <ItalianSoldier
+              x={lx}
+              y={GROUND + 20}
+              scale={S}
+              city="modena"
+              pose={leadPose}
+              phase={f < ARRIVE || turned ? (f / 30) % 1 : (ARRIVE / 30) % 1}
+              facing={turned ? "left" : "right"}
+              expression="sneaky"
+              variant={0}
+            />
+            {inFlight && (
+              <g>
+                <Swoosh x={bx + 50} y={by - 40} dir={1} opacity={0.9} />
+                <Bucket x={bx} y={by} scale={bs} swing={-0.4 * Math.sin(flight * Math.PI)} />
+              </g>
+            )}
           </g>
         </Layer>
       </PushIn>
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/Beat06Few.tsx src/episodes/ep05/scenes/Beat06Few.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/Beat06Few.tsx	2026-12-07 16:03:37
+++ src/episodes/ep05/scenes/Beat06Few.tsx	2026-12-07 16:06:00
@@ -31,7 +31,7 @@
   const s = interpolate(pull, [0, 1], [1.26, 1.12]);
   return (
     <Paper>
-      <PushIn frame={0} duration={durationInFrames} origin={[475, 1200]}>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1200]}>
         <Layer>
           <HalftoneDefs />
           <SkyDefs />
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/Beat07Zappolino.tsx src/episodes/ep05/scenes/Beat07Zappolino.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/Beat07Zappolino.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat07Zappolino.tsx	2026-12-07 16:11:25
@@ -0,0 +1,140 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { DaySky } from "../../ep03/scenes/parts/Town";
+import { Hills, Plain, SpearForest } from "./parts/Italy";
+import { InkedStamp } from "./parts/Rivals";
+import { BrawlCloud, VictoryBanner } from "./parts/Battle";
+
+const HORIZON = 1000;
+const GROUND = 1250;
+const CLOUD: [number, number] = [520, 1000];
+/** Charging lines: [start x, end x, y offset, scale, variant, banner]. */
+const MODENA: [number, number, number, number, 0 | 1 | 2, boolean][] = [
+  [-420, 250, -30, 0.74, 1, true],
+  [-260, 330, 10, 0.95, 0, false],
+  [-560, 190, 34, 0.86, 2, false],
+];
+const BOLOGNA: [number, number, number, number, 0 | 1 | 2, boolean][] = [
+  [1500, 800, -30, 0.74, 2, true],
+  [1340, 720, 10, 0.95, 1, false],
+  [1640, 860, 34, 0.86, 0, false],
+];
+
+/**
+ * Beat 7: "They met at Zappolino." Both lines charge in from the edges, spears levelled, and vanish
+ * into a cartoon brawl cloud on the clash — spears and pennants jabbing out, impact stars, no one
+ * ever hurt on screen. "And somehow…" Bologna's men pop out of the right side and scurry off, their
+ * spears dropping out of the cloud one by one. "Modena won." The cloud poofs: three Modenese
+ * soldiers cheer under a mustard sunburst, the middle one hoisting the bucket, and a mustard
+ * VICTORY banner unfurls. Stylized and bloodless throughout.
+ */
+export const Beat07Zappolino: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const clash = sfxLocal(7, "clash", 17);
+  const somehow = segLocal(7, 1); // "And somehow…"
+  const won = segLocal(7, 2); // "Modena won."
+  const cheer = sfxLocal(7, "cheer", 124);
+  const charge = smooth(ramp(f, 0, clash + 2));
+  const pop = enter(f, clash - 1, 9, 230);
+  const poof = ramp(f, won - 4, won + 5);
+  const flee = ramp(f, somehow + 4, won);
+  const shake = jolt(f, clash, 18, 14);
+  const vIn = enter(f, won - 3, 11, 170);
+  const glow = ramp(f, won - 2, won + 10);
+  const banner = smooth(ramp(f, won + 2, won + 16));
+  const hop = f >= cheer ? Math.abs(Math.sin(((f - cheer) / 9) * Math.PI)) * 34 * Math.exp(-(f - cheer) / 20) : 0;
+  const charging = f < clash + 4;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[CLOUD[0], CLOUD[1]]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <DaySky horizon={HORIZON + 10} />
+          {glow > 0 && (
+            <g opacity={glow}>
+              <Sunburst cx={475} cy={HORIZON} rays={26} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} radius={1500} />
+              <rect x={0} y={0} width={1080} height={HORIZON} fill="url(#ht-mustard)" opacity={0.25} />
+            </g>
+          )}
+          <Hills y={HORIZON} seed={27} amp={34} />
+          <Plain y={HORIZON} seed={14} />
+          {/* the rest of both hosts on the far horizon */}
+          <SpearForest y={HORIZON + 6} x0={-40} x1={330} rows={3} scroll={0} seed={5} flag="modena" color={ink.mustard} />
+          <SpearForest y={HORIZON + 6} x0={700} x1={1120} rows={3} scroll={-f * 0.4 * (1 + flee * 4)} seed={8} />
+          {charging &&
+            MODENA.map(([x0, x1, dy, s, v, b], i) => (
+              <ItalianSoldier
+                key={`m${i}`}
+                x={interpolate(charge, [0, 1], [x0, x1])}
+                y={GROUND + dy}
+                scale={s}
+                city="modena"
+                pose="charge"
+                phase={((f + i * 5) / 14) % 1}
+                expression="proud"
+                variant={v}
+                banner={b}
+              />
+            ))}
+          {charging &&
+            BOLOGNA.map(([x0, x1, dy, s, v, b], i) => (
+              <ItalianSoldier
+                key={`b${i}`}
+                x={interpolate(charge, [0, 1], [x0, x1])}
+                y={GROUND + dy}
+                scale={s}
+                city="bologna"
+                pose="charge"
+                facing="left"
+                phase={((f + i * 4) / 14) % 1}
+                expression="proud"
+                variant={v}
+                banner={b}
+              />
+            ))}
+          <BrawlCloud cx={CLOUD[0]} cy={CLOUD[1]} r={350} pop={pop} f={f} poof={poof} bolognaShare={1 - flee} />
+          {/* Bologna's men scurry out of the right side of the cloud and off the frame */}
+          {flee > 0 &&
+            flee < 1 &&
+            [0, 1, 2].map((i) => {
+              const t = ramp(f, somehow + 4 + i * 9, somehow + 30 + i * 9);
+              if (t <= 0 || t >= 1) return null;
+              return (
+                <ItalianSoldier
+                  key={`r${i}`}
+                  x={interpolate(t, [0, 1], [720, 1340])}
+                  y={GROUND - 20 + i * 26}
+                  scale={0.82}
+                  city="bologna"
+                  pose="march"
+                  phase={((f + i * 3) / 8) % 1}
+                  expression="nervous"
+                  variant={(i % 3) as 0 | 1 | 2}
+                  banner={i === 1}
+                />
+              );
+            })}
+          {/* victory: the cloud is gone, Modena cheers, the bucket goes up */}
+          {vIn > 0.01 && (
+            <g transform={`translate(0,${interpolate(vIn, [0, 1], [460, 0])}) translate(475,1290) scale(1.22) translate(-475,-1290)`}>
+              <ItalianSoldier x={215} y={GROUND + 20} scale={0.8} city="modena" pose="cheer" phase={((f + 6) / 20) % 1} expression="proud" variant={1} banner />
+              <ItalianSoldier x={745} y={GROUND + 20} scale={0.8} city="modena" pose="cheer" facing="left" phase={(f / 20) % 1} expression="proud" variant={2} banner />
+              <ItalianSoldier x={475} y={GROUND + 60 - hop} scale={1.0} city="modena" pose="carryBucket" phase={0.25} expression="proud" variant={0} />
+            </g>
+          )}
+        </Layer>
+      </PushIn>
+      <Layer>
+        <InkedStamp f={f} at={8} text="ZAPPOLINO" x={475} y={290} color={ink.navy} size={84} rotateDeg={-4} plate />
+        <VictoryBanner x={475} y={520} t={banner} text="VICTORY" width={640} size={150} f={f} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/Beat08Politics.tsx src/episodes/ep05/scenes/Beat08Politics.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/Beat08Politics.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat08Politics.tsx	2026-12-07 16:16:11
@@ -0,0 +1,106 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
+import { Ghirlandina, TwoTowers } from "../../../kit/figures/ItalianCities";
+import { Emperor, Pope } from "../../../kit/figures/PopeEmperor";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Divider, GlareBeams } from "./parts/Rivals";
+import { Chessboard } from "./parts/Stage";
+
+const MID = 540;
+const BOARD_Y0 = 1050;
+const BOARD_Y1 = 1560;
+const P_S = 1.24;
+const POPE_X = 810;
+const EMP_X = 265;
+const HEAD_DY = -452; // PopeEmperor head centre, figure-local
+
+/** A chess piece dropped onto the board from above: y offset and a squash on landing. */
+const drop = (f: number, at: number) => {
+  const t = f - at;
+  if (t < 0) return { dy: -1400, sq: 1, on: false };
+  const fall = Math.min(1, t / 9);
+  const dy = -1400 * (1 - fall * fall);
+  const land = t - 9;
+  const sq = land >= 0 && land < 10 ? 1 - 0.08 * Math.sin((land / 10) * Math.PI) : 1;
+  return { dy, sq, on: true };
+};
+
+/**
+ * Beat 8: "Historians say the war was really about popes, emperors and power." The two little
+ * cities are pieces on a chessboard — the Ghirlandina and a Modena pawn on the left, the Two Towers
+ * and a Bologna pawn on the right. On "popes" a giant Pope slams down behind Bologna; on "emperors"
+ * a giant Emperor behind Modena. On "power" they glare, lightning crackles between them and the
+ * little pieces jump.
+ */
+export const Beat08Politics: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const emperors = segLocal(8, 1); // "emperors and power."
+  const popeAt = emperors - 40; // lands on "…about popes,"
+  const power = emperors + 26;
+  const pope = drop(f, popeAt);
+  const emp = drop(f, emperors - 4);
+  const shake: [number, number] = (() => {
+    const a = jolt(f, popeAt + 9, 16, 12);
+    const b = jolt(f, emperors + 5, 16, 12);
+    const c = jolt(f, power, 10, 16);
+    return [a[0] + b[0] + c[0], a[1] + b[1] + c[1]];
+  })();
+  const boardIn = enter(f, 0, 14, 120);
+  const by = interpolate(boardIn, [0, 1], [600, 0]);
+  const hopPiece = (at: number) => (f >= at && f < at + 12 ? Math.sin(((f - at) / 12) * Math.PI) * 40 : 0);
+  const pieceHop = hopPiece(popeAt + 9) + hopPiece(emperors + 5) + hopPiece(power);
+  const glare = ramp(f, power, power + 8);
+  const lean = smooth(ramp(f, power - 4, power + 8)) * 18;
+  const headY = BOARD_Y0 + 40 + HEAD_DY * P_S;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[MID, 900]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <defs>
+            <clipPath id="ep05-b8-left">
+              <path d={`M-10,0 L${MID + 30},0 L${MID - 20},640 L${MID + 30},1180 L${MID - 30},1920 L-10,1920Z`} />
+            </clipPath>
+          </defs>
+          {/* Bologna's side (right): paper and brick. Modena's side (left): navy and mustard. */}
+          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} />
+          <circle cx={820} cy={720} r={460} fill="url(#ht-brick)" opacity={0.45} />
+          <g clipPath="url(#ep05-b8-left)">
+            <rect x={-10} y={0} width={MID + 60} height={1920} fill={ink.navy} />
+            <circle cx={250} cy={720} r={460} fill="url(#ht-mustard)" opacity={0.5} />
+          </g>
+          <Divider mid={MID} />
+          {/* the board, with the two big pieces standing on its far edge */}
+          <g transform={`translate(0,${by})`}>
+            <Chessboard y0={BOARD_Y0} y1={BOARD_Y1} x0={150} x1={930} spread={260} />
+            {emp.on && (
+              <g transform={`translate(${EMP_X + lean},${BOARD_Y0 + 40 + emp.dy}) scale(${2 - emp.sq},${emp.sq}) translate(${-EMP_X},${-(BOARD_Y0 + 40)})`}>
+                <Emperor x={EMP_X} y={BOARD_Y0 + 40} scale={P_S} facing="right" mood={f >= power ? "glare" : "smug"} />
+              </g>
+            )}
+            {pope.on && (
+              <g transform={`translate(${POPE_X - lean},${BOARD_Y0 + 40 + pope.dy}) scale(${2 - pope.sq},${pope.sq}) translate(${-POPE_X},${-(BOARD_Y0 + 40)})`}>
+                <Pope x={POPE_X} y={BOARD_Y0 + 40} scale={P_S} facing="left" mood={f >= power ? "glare" : "smug"} />
+              </g>
+            )}
+            {/* the little cities and their pawns, hopping each time a big piece lands */}
+            <g transform={`translate(0,${-pieceHop})`}>
+              <Ghirlandina x={345} y={1310} scale={0.34} />
+              <TwoTowers x={730} y={1310} scale={0.35} facing="left" />
+            </g>
+            <g transform={`translate(0,${-pieceHop * 0.7})`}>
+              <ItalianSoldier x={195} y={1340} scale={0.52} city="modena" pose="stand" facing="right" expression="nervous" variant={1} />
+              <ItalianSoldier x={885} y={1340} scale={0.52} city="bologna" pose="stand" facing="left" expression="nervous" variant={2} />
+            </g>
+          </g>
+          <GlareBeams x0={EMP_X + lean + 70} x1={POPE_X - lean - 70} y={headY} t={glare} f={f} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/Beat09Epic.tsx src/episodes/ep05/scenes/Beat09Epic.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/Beat09Epic.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat09Epic.tsx	2026-12-07 16:16:11
@@ -0,0 +1,111 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { bodyFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Bucket } from "../../../kit/figures/Bucket";
+import { Poet, POET_SCROLL_TITLE } from "../../../kit/figures/Poet";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Curtains, FlashBurst, Spotlight, Twinkle } from "./parts/Stage";
+
+const FLOOR = 1300;
+const P_S = 2.35;
+const P_X = 245;
+/** Camera flashes going off at the famous bucket: [beat-local frame, x, y]. */
+const FLASHES: [number, number, number][] = [
+  [6, 250, 720],
+  [15, 760, 600],
+  [24, 330, 1020],
+  [33, 700, 930],
+  [43, 230, 520],
+  [52, 820, 780],
+];
+
+/**
+ * Beat 9: "But the bucket got all the fame." The bucket alone on a stage in a spotlight, striking a
+ * heroic tilt while camera flashes pop and stars twinkle. "A poet even wrote an epic about it."
+ * The bucket glides up to a smaller spotlight at the right and a 1600s poet slides in at his
+ * lectern, quill scratching (on the quill sfx), the scroll titled "THE STOLEN BUCKET".
+ */
+export const Beat09Epic: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const poetSeg = segLocal(9, 1); // "A poet even wrote an epic about it."
+  const quill = sfxLocal(9, "quill", 66);
+  const move = smooth(ramp(f, poetSeg - 10, poetSeg + 8));
+  const pIn = enter(f, poetSeg - 8, 13, 130);
+  const px = interpolate(pIn, [0, 1], [-700, P_X]);
+  const writing = ramp(f, quill, quill + 55);
+  // the bucket: centre stage and big, then up to the right
+  const bx = interpolate(move, [0, 1], [475, 832]);
+  const by = interpolate(move, [0, 1], [1170, 640]);
+  const bs = interpolate(move, [0, 1], [1.75, 1.05]);
+  const heroic = Math.sin(f / 9) * 0.12 + 0.18 * (1 - move);
+  const bob = Math.abs(Math.sin(f / 7)) * 14 * (1 - move * 0.5);
+  const intro = enter(f, 0, 12, 160);
+  const titleX = px + (POET_SCROLL_TITLE.x + POET_SCROLL_TITLE.width / 2) * P_S;
+  const titleY = FLOOR + (POET_SCROLL_TITLE.y + POET_SCROLL_TITLE.height / 2) * P_S;
+  const titleOn = ramp(f, quill - 4, quill + 4);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={FLOOR} fill={ink.navy} />
+          <rect x={0} y={0} width={1080} height={FLOOR} fill="url(#ht-ink)" opacity={0.2} />
+          {/* stage floor boards */}
+          <rect x={0} y={FLOOR} width={1080} height={620} fill={ink.khaki} />
+          {Array.from({ length: 7 }).map((_, i) => (
+            <path key={i} d={`M0,${FLOOR + 40 + i * 70} L1080,${FLOOR + 40 + i * 70}`} stroke={ink.outline} strokeWidth={4} opacity={0.4} />
+          ))}
+          <path d={`M0,${FLOOR} L1080,${FLOOR}`} stroke={ink.outline} strokeWidth={8} />
+          <Spotlight x={interpolate(move, [0, 1], [475, 860])} y0={150} fx={bx} fy={interpolate(move, [0, 1], [FLOOR - 10, by + 30])} poolW={interpolate(move, [0, 1], [460, 260])} opacity={intro} />
+          {move > 0.6 && (
+            <g opacity={ramp(move, 0.6, 1)}>
+              {/* a little pedestal for the bucket up on the right */}
+              <path d={`M${bx - 110},${by + 14} L${bx + 110},${by + 14} L${bx + 90},${FLOOR} L${bx - 90},${FLOOR}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
+              <path d={`M${bx - 110},${by + 14} L${bx + 110},${by + 14} L${bx + 90},${FLOOR} L${bx - 90},${FLOOR}Z`} fill="url(#ht-brick)" opacity={0.2} />
+              <rect x={bx - 128} y={by - 4} width={256} height={26} fill={ink.navy2} stroke={ink.outline} strokeWidth={6} />
+            </g>
+          )}
+          {FLASHES.map(([at, x, y], i) => (
+            <FlashBurst key={i} x={x} y={y} t={ramp(f, at, at + 9)} r={78} />
+          ))}
+          <g transform={`translate(0,${-bob * intro})`}>
+            <g transform={`translate(${bx},${by}) rotate(${heroic * 30}) translate(${-bx},${-by})`}>
+              <Bucket x={bx} y={by} scale={bs * intro} />
+            </g>
+          </g>
+          {[0, 1, 2, 3].map((i) => {
+            const a = (i / 4) * Math.PI * 2 + f / 14;
+            const rr = 230 * bs;
+            const tw = 0.5 + 0.5 * Math.sin(f / 5 + i * 1.6);
+            return <Twinkle key={i} x={bx + Math.cos(a) * rr * 0.75} y={by - 150 * bs + Math.sin(a) * rr * 0.5} s={(14 + 16 * tw) * intro} color={i % 2 ? ink.mustard : ink.paper} />;
+          })}
+          {pIn > 0.01 && (
+            <g>
+              <Poet x={px} y={FLOOR} scale={P_S} facing="right" writing={writing} />
+              <text
+                x={titleX}
+                y={titleY + 13}
+                textAnchor="middle"
+                fontFamily={bodyFont}
+                fontWeight={700}
+                fontSize={38}
+                letterSpacing={1}
+                textLength={POET_SCROLL_TITLE.width * P_S - 26}
+                lengthAdjust="spacingAndGlyphs"
+                fill={ink.brick}
+                opacity={titleOn}
+              >
+                THE STOLEN BUCKET
+              </text>
+            </g>
+          )}
+          <Curtains top={0} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/Beat10Museum.tsx src/episodes/ep05/scenes/Beat10Museum.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/Beat10Museum.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat10Museum.tsx	2026-12-07 16:14:15
@@ -0,0 +1,98 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { bodyFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Bucket } from "../../../kit/figures/Bucket";
+import { Ghirlandina, MUSEUM_PLAQUE, MuseumCase } from "../../../kit/figures/ItalianCities";
+import { BeatProps, ramp, segLocal, sfxLocal } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { InkedStamp } from "./parts/Rivals";
+import { ArchWindow, NightStars } from "./parts/Stage";
+
+const FLOOR = 1330;
+const C_X = 660;
+const C_S = 1.42;
+const WIN = { x0: 90, x1: 420, yTop: 330, ySill: 1110 };
+
+/**
+ * Beat 10: "And Modena kept it." The bucket sits in a museum glass case on a navy plinth, a little
+ * brass plaque below; through a tall arched window behind, the Ghirlandina. "The bucket is still
+ * there today," — "1325 → TODAY" stamps on the ding. "…seven hundred years later." The window sky
+ * flickers day–night–day as the centuries race by; the bucket doesn't move.
+ */
+export const Beat10Museum: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const ding = sfxLocal(10, "ding", 58);
+  const years = segLocal(10, 2); // "seven hundred years later."
+  const cIn = enter(f, 0, 13, 120);
+  const cy = interpolate(cIn, [0, 1], [900, 0]);
+  // centuries flicking past in the window: night washes in and out, faster and faster
+  const t = Math.max(0, f - years);
+  const night = t > 0 && f < durationInFrames - 6 ? 0.5 - 0.5 * Math.cos(t * t * 0.012 + t * 0.25) : 0;
+  const glint = ramp(f, 14, 34);
+  const plaqueX = C_X + (MUSEUM_PLAQUE.x + MUSEUM_PLAQUE.width / 2) * C_S;
+  const plaqueY = FLOOR + (MUSEUM_PLAQUE.y + MUSEUM_PLAQUE.height / 2) * C_S;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[C_X, 900]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          {/* gallery wall */}
+          <rect x={0} y={0} width={1080} height={FLOOR} fill={ink.navy2} />
+          <rect x={0} y={0} width={1080} height={FLOOR} fill="url(#ht-navy)" opacity={0.5} />
+          <path d={`M0,${FLOOR - 120} L1080,${FLOOR - 120}`} stroke={ink.mustard} strokeWidth={10} />
+          <path d={`M0,${FLOOR - 120} L1080,${FLOOR - 120}`} stroke={ink.outline} strokeWidth={3} opacity={0.6} />
+          <ArchWindow id="ep05-b10-win" {...WIN}>
+            <rect x={WIN.x0} y={WIN.yTop} width={WIN.x1 - WIN.x0} height={WIN.ySill - WIN.yTop} fill={ink.paper} />
+            <circle cx={WIN.x0 + 90} cy={WIN.yTop + 260} r={160} fill="url(#ht-mustard)" opacity={0.6} />
+            <rect x={WIN.x0} y={WIN.yTop} width={WIN.x1 - WIN.x0} height={WIN.ySill - WIN.yTop} fill={ink.navy} opacity={night * 0.92} />
+            <NightStars x0={WIN.x0} x1={WIN.x1} y0={WIN.yTop + 40} y1={WIN.yTop + 420} k={night} />
+            <Ghirlandina x={(WIN.x0 + WIN.x1) / 2 + 20} y={WIN.ySill + 120} scale={0.78} />
+            {/* Modena's rooftops along the sill */}
+            {[
+              [WIN.x0 - 10, 150, 90],
+              [WIN.x0 + 120, 120, 60],
+              [WIN.x0 + 230, 140, 110],
+            ].map(([x, w, h], i) => (
+              <g key={i}>
+                <rect x={x} y={WIN.ySill - h} width={w} height={h + 10} fill={i % 2 ? ink.mustard : ink.khaki} stroke={ink.outline} strokeWidth={5} />
+                <path d={`M${x - 8},${WIN.ySill - h} L${x + w / 2},${WIN.ySill - h - 40} L${x + w + 8},${WIN.ySill - h}Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+              </g>
+            ))}
+          </ArchWindow>
+          {/* gallery floor */}
+          <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill={ink.khaki} />
+          {Array.from({ length: 6 }).map((_, i) => (
+            <path key={i} d={`M${-200 + i * 260},${1920} L${120 + i * 170},${FLOOR}`} stroke={ink.outline} strokeWidth={4} opacity={0.35} />
+          ))}
+          <path d={`M0,${FLOOR} L1080,${FLOOR}`} stroke={ink.outline} strokeWidth={8} />
+          <ellipse cx={C_X} cy={FLOOR + 6} rx={290} ry={30} fill={ink.outline} opacity={0.35} />
+          <g transform={`translate(0,${cy})`}>
+            <MuseumCase x={C_X} y={FLOOR} scale={C_S}>
+              <Bucket x={0} y={0} scale={1.2} />
+            </MuseumCase>
+            <text x={plaqueX} y={plaqueY - 4} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={26} letterSpacing={2} fill={ink.navy}>
+              LA SECCHIA
+            </text>
+            <text x={plaqueX} y={plaqueY + 26} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={26} letterSpacing={2} fill={ink.navy}>
+              1325
+            </text>
+            {/* a glint sweeping across the glass once it lands */}
+            {glint > 0 && glint < 1 && (
+              <path
+                d={`M${C_X - 200 + glint * 400},${FLOOR - 820} l40,0 l-120,460 l-40,0Z`}
+                fill={ink.paper}
+                opacity={0.6 * Math.sin(glint * Math.PI)}
+              />
+            )}
+          </g>
+        </Layer>
+      </PushIn>
+      <Layer>
+        <InkedStamp f={f} at={ding} text="1325 → TODAY" x={490} y={250} color={ink.navy} size={66} rotateDeg={-3} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/Beat11Waiting.tsx src/episodes/ep05/scenes/Beat11Waiting.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/Beat11Waiting.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat11Waiting.tsx	2026-12-07 16:16:26
@@ -0,0 +1,69 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { ItalianSoldier, SOLDIER_SEAT_Y } from "../../../kit/figures/ItalianSoldier";
+import { Well, WELL_SEAT_Y } from "../../../kit/figures/Bucket";
+import { TwoTowers } from "../../../kit/figures/ItalianCities";
+import { BeatProps, ramp } from "../timeline";
+import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Hills, Plain, Swoosh } from "./parts/Italy";
+import { DuskSky, Leaf } from "./parts/Stage";
+
+const HORIZON = 1010;
+const W_X = 560;
+const W_Y = 1330;
+const W_S = 1.2;
+const S_S = 1.0;
+/** Camera framing: the well and its sitter fill the frame (soldier reads at ~1.3). */
+const ZOOM = 1.3;
+
+/**
+ * Beat 11: "Bologna is still waiting." Dusk over the plain, the sun half-set behind Bologna's Two
+ * Towers. A lone Bologna soldier sits glumly on the rim of the empty well, its hook swinging with
+ * nothing on it. A dry leaf tumbles past, tumbleweed-style. He sighs. The camera creeps in.
+ */
+export const Beat11Waiting: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const leafT = ramp(f, 8, 66);
+  const lx = -80 + leafT * 1260;
+  const ly = 1230 - Math.abs(Math.sin(leafT * Math.PI * 3)) * 90;
+  const sighAt = 52;
+  const sigh = ramp(f, sighAt, sighAt + 26);
+  const slump = Math.sin(Math.min(1, ramp(f, sighAt - 4, sighAt + 8)) * Math.PI) * 10;
+  const seatX = W_X - 60 * W_S;
+  const seatY = W_Y + WELL_SEAT_Y * W_S - SOLDIER_SEAT_Y * S_S;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[seatX, seatY - 200]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <g transform={`translate(${W_X},${W_Y}) scale(${ZOOM}) translate(${-W_X},${-W_Y})`}>
+            <DuskSky horizon={HORIZON} sun={[300, HORIZON - 30]} sunR={170} />
+            <TwoTowers x={790} y={HORIZON + 14} scale={0.55} facing="left" />
+            <Hills y={HORIZON} seed={52} amp={22} />
+            <Plain y={HORIZON} seed={23} />
+            <rect x={0} y={HORIZON} width={1080} height={1920 - HORIZON} fill={ink.brick} opacity={0.18} />
+            <ellipse cx={W_X} cy={W_Y + 6} rx={260} ry={28} fill={ink.outline} opacity={0.3} />
+            <Well x={W_X} y={W_Y} scale={W_S} hasBucket={false} swing={Math.sin(f / 14) * 0.35} />
+            <g transform={`translate(0,${slump})`}>
+              <ItalianSoldier x={seatX} y={seatY} scale={S_S} city="bologna" pose="sit" seat={false} expression="glum" variant={0} />
+            </g>
+            {/* the sigh: a little puff drifting up from him */}
+            {sigh > 0 && sigh < 1 && (
+              <g opacity={Math.sin(sigh * Math.PI)} transform={`translate(${seatX + 70 + sigh * 40},${seatY - 250 - sigh * 60})`}>
+                <path d="M-34,0 Q-40,-26 -14,-28 Q-4,-48 20,-36 Q44,-38 40,-12 Q52,8 28,12 Q10,24 -10,12 Q-36,18 -34,0Z" fill={ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+              </g>
+            )}
+            {leafT > 0 && leafT < 1 && (
+              <g>
+                <Swoosh x={lx - 70} y={ly} dir={-1} n={2} len={60} opacity={0.6} />
+                <Leaf x={lx} y={ly} rot={leafT * 900} s={1} color={ink.mustard} />
+              </g>
+            )}
+          </g>
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/parts/Battle.tsx src/episodes/ep05/scenes/parts/Battle.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/parts/Battle.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/parts/Battle.tsx	2026-12-07 16:09:57
@@ -0,0 +1,199 @@
+import React from "react";
+import { titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { rng } from "../../../ep01/scenes/parts/Backdrop";
+
+/** A jagged comic cloud outline (bumpy circle) centred at (cx, cy). */
+const cloudPath = (cx: number, cy: number, rx: number, ry: number, bumps: number, wob: number, seed: number) => {
+  const r = rng(seed);
+  const pts: [number, number][] = [];
+  for (let i = 0; i < bumps; i++) {
+    const a = (i / bumps) * Math.PI * 2;
+    const k = 1 + (r() - 0.5) * 0.12 + Math.sin(wob + i * 1.9) * 0.03;
+    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
+  }
+  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
+  for (let i = 0; i < bumps; i++) {
+    const p = pts[i];
+    const q = pts[(i + 1) % bumps];
+    const mx = (p[0] + q[0]) / 2;
+    const my = (p[1] + q[1]) / 2;
+    // push the control point outward so each segment bulges like a puff
+    const ox = mx + (mx - cx) * 0.22;
+    const oy = my + (my - cy) * 0.22;
+    d += ` Q${ox.toFixed(1)},${oy.toFixed(1)} ${q[0].toFixed(1)},${q[1].toFixed(1)}`;
+  }
+  return d + "Z";
+};
+
+/** A spear poking out of the brawl cloud at `deg`, with an optional city pennant. Drawn from the cloud centre. */
+const PokeSpear: React.FC<{ cx: number; cy: number; deg: number; len: number; reach: number; flag?: "modena" | "bologna" }> = ({ cx, cy, deg, len, reach, flag }) => {
+  const a = (deg * Math.PI) / 180;
+  const x0 = cx + Math.cos(a) * reach * 0.4;
+  const y0 = cy + Math.sin(a) * reach * 0.4;
+  const x1 = cx + Math.cos(a) * (reach + len);
+  const y1 = cy + Math.sin(a) * (reach + len);
+  const ux = Math.cos(a);
+  const uy = Math.sin(a);
+  const nx = -uy;
+  const ny = ux;
+  const tip = `M${x1 + ux * 46},${y1 + uy * 46} L${x1 + nx * 12},${y1 + ny * 12} L${x1 - nx * 12},${y1 - ny * 12}Z`;
+  // pennant hangs off the shaft a little behind the tip, always drooping "down-ish"
+  const fx = x1 - ux * 30;
+  const fy = y1 - uy * 30;
+  const side = ny > 0 ? 1 : -1;
+  const fw = 74;
+  const fh = 52;
+  return (
+    <g>
+      <path d={`M${x0},${y0} L${x1},${y1}`} stroke={ink.outline} strokeWidth={18} strokeLinecap="round" />
+      <path d={`M${x0},${y0} L${x1},${y1}`} stroke={ink.khaki} strokeWidth={9} strokeLinecap="round" />
+      <path d={tip} fill={ink.paper} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+      {flag && (
+        <g transform={`translate(${fx},${fy}) rotate(${deg + (side > 0 ? 0 : 180)})`}>
+          <g transform={`scale(${side > 0 ? -1 : 1},${side})`}>
+            <rect x={0} y={0} width={fw} height={fh} fill={flag === "modena" ? ink.mustard : ink.paper} stroke={ink.outline} strokeWidth={6} />
+            {flag === "modena" ? (
+              <rect x={0} y={fh / 2} width={fw} height={fh / 2} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+            ) : (
+              <path d={`M${fw / 2},3 L${fw / 2},${fh - 3} M3,${fh / 2} L${fw - 3},${fh / 2}`} stroke={ink.brick} strokeWidth={11} />
+            )}
+          </g>
+        </g>
+      )}
+    </g>
+  );
+};
+
+/**
+ * The cartoon brawl: a rumbling dust cloud with spears and city pennants jabbing out of it and
+ * little impact stars. Bloodless by construction — nobody is ever seen, only the poster props.
+ * `pop` 0..1 grows it in; `f` drives the rumble; `poof` 0..1 bursts it away.
+ */
+export const BrawlCloud: React.FC<{ cx: number; cy: number; r: number; pop: number; f: number; poof?: number; bolognaShare?: number }> = ({
+  cx,
+  cy,
+  r,
+  pop,
+  f,
+  poof = 0,
+  bolognaShare = 1,
+}) => {
+  if (pop <= 0 || poof >= 1) return null;
+  const s = pop * (1 + poof * 0.5);
+  const jx = Math.sin(f * 1.9) * 10;
+  const jy = Math.cos(f * 2.3) * 8;
+  const wob = f * 0.6;
+  // spears: [angle, length, flag]. The Bologna ones (right side) thin out as they flee.
+  const spears: [number, number, "modena" | "bologna" | undefined, boolean][] = [
+    [-160, 150, "modena", false],
+    [-128, 120, undefined, false],
+    [-96, 170, "modena", false],
+    [178, 130, undefined, false],
+    [150, 110, "modena", false],
+    [-20, 150, "bologna", true],
+    [-52, 120, undefined, true],
+    [-78, 160, "bologna", true],
+    [4, 130, undefined, true],
+    [32, 110, "bologna", true],
+  ];
+  const big = cloudPath(cx + jx, cy + jy, r, r * 0.78, 13, wob, 41);
+  const mid = cloudPath(cx - jx * 0.6, cy - jy * 0.5, r * 0.7, r * 0.55, 11, wob + 2, 43);
+  const stars = [
+    [-0.55, -0.62, 0],
+    [0.62, -0.5, 1.3],
+    [0.75, 0.35, 2.6],
+    [-0.7, 0.3, 3.9],
+    [0.05, -0.85, 5.2],
+  ];
+  return (
+    <g opacity={1 - poof} transform={`translate(${cx},${cy}) scale(${s}) translate(${-cx},${-cy})`}>
+      {spears.map(([deg, len, flag, bol], i) => {
+        const jab = Math.max(0, Math.sin(f * 0.55 + i * 2.1)) * 40;
+        // Bologna spears are indices 5..9: the last ones drop out first as they flee
+        if (bol && i - 5 >= Math.round(5 * bolognaShare)) return null;
+        return <PokeSpear key={i} cx={cx} cy={cy} deg={deg + Math.sin(f * 0.4 + i) * 6} len={len + jab} reach={r * 0.82} flag={flag} />;
+      })}
+      <path d={big} fill={ink.outline} transform="translate(10,12)" />
+      <path d={big} fill={ink.paper} stroke={ink.outline} strokeWidth={9} strokeLinejoin="round" />
+      <path d={big} fill="url(#ht-khaki)" opacity={0.7} />
+      <path d={mid} fill={ink.khaki} opacity={0.55} />
+      <path d={mid} fill="none" stroke={ink.outline} strokeWidth={5} opacity={0.6} />
+      {stars.map(([sx, sy, ph], i) => {
+        const tw = 0.6 + 0.4 * Math.abs(Math.sin(f * 0.5 + ph));
+        const rr = 34 * tw;
+        const x = cx + sx * r * 0.62;
+        const y = cy + sy * r * 0.5;
+        const d =
+          Array.from({ length: 10 })
+            .map((_, k) => {
+              const a = (k / 10) * Math.PI * 2 + f * 0.1;
+              const rk = k % 2 ? rr * 0.42 : rr;
+              return `${k ? "L" : "M"}${(x + Math.cos(a) * rk).toFixed(1)},${(y + Math.sin(a) * rk).toFixed(1)}`;
+            })
+            .join(" ") + "Z";
+        return <path key={i} d={d} fill={i % 2 ? ink.mustard : ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />;
+      })}
+    </g>
+  );
+};
+
+/**
+ * A mustard ribbon banner with notched tails that unfurls from the centre (t 0..1), lettered in
+ * Anton navy. Centre (x, y); `width` of the main band.
+ */
+export const VictoryBanner: React.FC<{ x: number; y: number; t: number; text: string; width?: number; size?: number; f?: number }> = ({
+  x,
+  y,
+  t,
+  text,
+  width = 720,
+  size = 150,
+  f = 0,
+}) => {
+  if (t <= 0) return null;
+  const h = size * 1.12;
+  const half = (width / 2) * t;
+  const tail = 90 * Math.max(0, (t - 0.6) / 0.4);
+  const wave = Math.sin(f / 8) * 6;
+  const band = `M${-half},${-h / 2} Q0,${-h / 2 - 18 + wave} ${half},${-h / 2} L${half},${h / 2} Q0,${h / 2 - 18 + wave} ${-half},${h / 2}Z`;
+  const tails =
+    tail > 0
+      ? [
+          `M${-half + 30},${-h / 2 + 34} L${-half - tail},${-h / 2 + 34} L${-half - tail + 40},${h / 2 / 2 + 34} L${-half - tail},${h / 2 + 34} L${-half + 30},${h / 2 + 34}Z`,
+          `M${half - 30},${-h / 2 + 34} L${half + tail},${-h / 2 + 34} L${half + tail - 40},${h / 2 / 2 + 34} L${half + tail},${h / 2 + 34} L${half - 30},${h / 2 + 34}Z`,
+        ]
+      : [];
+  return (
+    <g transform={`translate(${x},${y})`}>
+      {tails.map((d, i) => (
+        <g key={i}>
+          <path d={d} fill={ink.outline} transform="translate(8,10)" />
+          <path d={d} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+        </g>
+      ))}
+      <path d={band} fill={ink.outline} transform="translate(10,12)" />
+      <path d={band} fill={ink.mustard} stroke={ink.outline} strokeWidth={9} strokeLinejoin="round" />
+      <path d={band} fill="url(#ht-brick)" opacity={0.15} />
+      <clipPath id="ep05-victory-clip">
+        <rect x={-half + 10} y={-h} width={Math.max(0, half * 2 - 20)} height={h * 2} />
+      </clipPath>
+      <g clipPath="url(#ep05-victory-clip)">
+        <text
+          x={0}
+          y={size * 0.36}
+          textAnchor="middle"
+          fontFamily={titleFont}
+          fontSize={size}
+          letterSpacing={8}
+          fill={ink.navy}
+          stroke={ink.outline}
+          strokeWidth={5}
+          paintOrder="stroke"
+        >
+          {text}
+        </text>
+      </g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/parts/Placeholder.tsx src/episodes/ep05/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/parts/Placeholder.tsx	2026-12-07 16:03:37
+++ src/episodes/ep05/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
@@ -1,19 +0,0 @@
-import React from "react";
-import { Paper } from "../../../../kit/Paper";
-import { titleFont } from "../../../../kit/fonts";
-import { ink } from "../../../../kit/palette";
-import { BeatProps, beat } from "../../timeline";
-
-/** Stand-in for a beat that a later task builds: a plain paper card naming the beat. */
-export const placeholderBeat = (n: number): React.FC<BeatProps> => {
-  const P: React.FC<BeatProps> = () => (
-    <Paper>
-      <div style={{ position: "absolute", left: 80, top: 600, width: 800, color: ink.navy, fontFamily: titleFont, fontSize: 90, textAlign: "center" }}>
-        BEAT {n}
-        <div style={{ fontSize: 40, marginTop: 30, color: ink.brick }}>{beat(n).caption.toUpperCase()}</div>
-      </div>
-    </Paper>
-  );
-  P.displayName = `Placeholder${n}`;
-  return P;
-};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/parts/Stage.tsx src/episodes/ep05/scenes/parts/Stage.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/scenes/parts/Stage.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/parts/Stage.tsx	2026-12-07 16:12:59
@@ -0,0 +1,220 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+import { rng, W, H } from "../../../ep01/scenes/parts/Backdrop";
+
+/** A theatre proscenium: brick drapes at both sides and a scalloped valance across the top. */
+export const Curtains: React.FC<{ open?: number; top?: number }> = ({ open = 1, top = 0 }) => {
+  const side = 150 + (1 - open) * 380;
+  const drape = (x0: number, x1: number, flip: boolean) => {
+    const folds = 4;
+    const wv = (x1 - x0) / folds;
+    const out: React.ReactNode[] = [];
+    for (let i = 0; i < folds; i++) {
+      const a = x0 + i * wv;
+      const b = a + wv;
+      const sway = (flip ? -1 : 1) * 18;
+      out.push(
+        <path
+          key={i}
+          d={`M${a},${top} L${b},${top} Q${b + sway},${H * 0.55} ${b},${H} L${a},${H} Q${a + sway},${H * 0.55} ${a},${top}Z`}
+          fill={ink.brick}
+        />,
+      );
+      if (i % 2 === 0) out.push(<rect key={`d${i}`} x={a} y={top} width={wv} height={H - top} fill="url(#ht-ink)" opacity={0.22} />);
+      out.push(<path key={`s${i}`} d={`M${a + wv * 0.5},${top} Q${a + wv * 0.5 + sway},${H * 0.55} ${a + wv * 0.5},${H}`} stroke={ink.outline} strokeWidth={3} opacity={0.35} fill="none" />);
+    }
+    return (
+      <g>
+        {out}
+        <rect x={x0} y={top} width={x1 - x0} height={H - top} fill="url(#ht-ink)" opacity={0.15} />
+        <path d={`M${flip ? x0 : x1},${top} L${flip ? x0 : x1},${H}`} stroke={ink.outline} strokeWidth={8} />
+      </g>
+    );
+  };
+  let val = `M-20,${top} L${W + 20},${top} L${W + 20},${top + 120}`;
+  const n = 7;
+  for (let i = n; i > 0; i--) {
+    const x0 = (W / n) * i;
+    const x1 = (W / n) * (i - 1);
+    val += ` Q${(x0 + x1) / 2},${top + 200} ${x1},${top + 120}`;
+  }
+  val += ` L-20,${top + 120}Z`;
+  return (
+    <g>
+      {drape(-20, side, false)}
+      {drape(W - side, W + 20, true)}
+      <path d={val} fill={ink.outline} transform="translate(0,10)" opacity={0.8} />
+      <path d={val} fill={ink.brick} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+      <path d={val} fill="url(#ht-ink)" opacity={0.18} />
+      <path d={`M-20,${top + 104} L${W + 20},${top + 104}`} stroke={ink.mustard} strokeWidth={12} />
+      <path d={`M-20,${top + 104} L${W + 20},${top + 104}`} stroke={ink.outline} strokeWidth={3} opacity={0.6} />
+    </g>
+  );
+};
+
+/** A spotlight cone from (x, y0) widening to a pool on the floor at (fx, fy). */
+export const Spotlight: React.FC<{ x: number; y0: number; fx: number; fy: number; topW?: number; poolW?: number; opacity?: number }> = ({
+  x,
+  y0,
+  fx,
+  fy,
+  topW = 70,
+  poolW = 340,
+  opacity = 1,
+}) => (
+  <g opacity={opacity}>
+    <path d={`M${x - topW / 2},${y0} L${x + topW / 2},${y0} L${fx + poolW / 2},${fy} L${fx - poolW / 2},${fy}Z`} fill={ink.paper} opacity={0.32} />
+    <path d={`M${x - topW / 2},${y0} L${x + topW / 2},${y0} L${fx + poolW / 2},${fy} L${fx - poolW / 2},${fy}Z`} fill="url(#ht-mustard)" opacity={0.5} />
+    <ellipse cx={fx} cy={fy} rx={poolW / 2} ry={poolW * 0.11} fill={ink.mustard} opacity={0.75} />
+    <ellipse cx={fx} cy={fy} rx={poolW / 2} ry={poolW * 0.11} fill="none" stroke={ink.outline} strokeWidth={5} opacity={0.6} />
+  </g>
+);
+
+/** A camera-flash pop: a paper starburst that flares and fades over t 0..1. */
+export const FlashBurst: React.FC<{ x: number; y: number; t: number; r?: number }> = ({ x, y, t, r = 70 }) => {
+  if (t <= 0 || t >= 1) return null;
+  const k = Math.sin(t * Math.PI);
+  const rr = r * (0.6 + 0.6 * t);
+  const d =
+    Array.from({ length: 16 })
+      .map((_, i) => {
+        const a = (i / 16) * Math.PI * 2;
+        const rk = i % 2 ? rr * 0.38 : rr;
+        return `${i ? "L" : "M"}${(x + Math.cos(a) * rk).toFixed(1)},${(y + Math.sin(a) * rk).toFixed(1)}`;
+      })
+      .join(" ") + "Z";
+  return (
+    <g opacity={k}>
+      <path d={d} fill={ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+      <circle cx={x} cy={y} r={rr * 0.22} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
+    </g>
+  );
+};
+
+/** A four-point twinkle star. */
+export const Twinkle: React.FC<{ x: number; y: number; s: number; color?: string }> = ({ x, y, s, color = ink.paper }) =>
+  s <= 0 ? null : (
+    <path
+      d={`M${x},${y - s} Q${x + s * 0.18},${y - s * 0.18} ${x + s},${y} Q${x + s * 0.18},${y + s * 0.18} ${x},${y + s} Q${x - s * 0.18},${y + s * 0.18} ${x - s},${y} Q${x - s * 0.18},${y - s * 0.18} ${x},${y - s}Z`}
+      fill={color}
+      stroke={ink.outline}
+      strokeWidth={4}
+      strokeLinejoin="round"
+    />
+  );
+
+/**
+ * A chessboard in perspective, its far edge at y0 (x0..x1) and its near edge at y1 (spread wider).
+ * `cols` × `rows` squares in paper and khaki.
+ */
+export const Chessboard: React.FC<{ y0: number; y1: number; x0: number; x1: number; spread?: number; cols?: number; rows?: number }> = ({
+  y0,
+  y1,
+  x0,
+  x1,
+  spread = 200,
+  cols = 8,
+  rows = 5,
+}) => {
+  const at = (u: number, v: number): [number, number] => {
+    // v: 0 far .. 1 near; rows foreshorten toward the far edge
+    const vv = Math.pow(v, 1.25);
+    const l = x0 - spread * vv;
+    const r = x1 + spread * vv;
+    return [l + (r - l) * u, y0 + (y1 - y0) * vv];
+  };
+  const quads: React.ReactNode[] = [];
+  for (let j = 0; j < rows; j++) {
+    for (let i = 0; i < cols; i++) {
+      const p = [at(i / cols, j / rows), at((i + 1) / cols, j / rows), at((i + 1) / cols, (j + 1) / rows), at(i / cols, (j + 1) / rows)];
+      const dark = (i + j) % 2 === 1;
+      quads.push(
+        <path
+          key={`${i}-${j}`}
+          d={`M${p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" L")}Z`}
+          fill={dark ? ink.khaki : ink.paper}
+          stroke={ink.outline}
+          strokeWidth={3}
+        />,
+      );
+    }
+  }
+  const c = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)];
+  const edge = `M${c.map((q) => `${q[0]},${q[1]}`).join(" L")}Z`;
+  const lip = `M${c[3][0]},${c[3][1]} L${c[2][0]},${c[2][1]} L${c[2][0]},${c[2][1] + 46} L${c[3][0]},${c[3][1] + 46}Z`;
+  return (
+    <g>
+      <path d={edge} fill={ink.outline} transform="translate(10,14)" />
+      <path d={lip} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+      {quads}
+      <path d={edge} fill="url(#ht-navy)" opacity={0.14} />
+      <path d={edge} fill="none" stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+    </g>
+  );
+};
+
+/** Dusk: a brick-to-mustard banded sky above `horizon`, with a low half-set sun. */
+export const DuskSky: React.FC<{ horizon: number; sun: [number, number]; sunR?: number }> = ({ horizon, sun, sunR = 170 }) => {
+  const bands = [ink.navy, ink.navy2, ink.brick, ink.brick, ink.mustard];
+  const bh = horizon / bands.length;
+  return (
+    <g>
+      {bands.map((c, i) => (
+        <rect key={i} x={0} y={i * bh - 1} width={W} height={bh + 2} fill={c} />
+      ))}
+      <rect x={0} y={3 * bh} width={W} height={bh} fill="url(#ht-mustard)" opacity={0.75} />
+      {bands.map((_, i) => (
+        <rect key={`h${i}`} x={0} y={(i + 1) * bh - 40} width={W} height={40} fill="url(#ht-ink)" opacity={0.12} />
+      ))}
+      <circle cx={sun[0]} cy={sun[1]} r={sunR * 1.5} fill={ink.mustard} opacity={0.45} />
+      <circle cx={sun[0]} cy={sun[1]} r={sunR} fill={ink.paper} />
+      <circle cx={sun[0]} cy={sun[1]} r={sunR} fill="url(#ht-mustard)" opacity={0.6} />
+      <circle cx={sun[0]} cy={sun[1]} r={sunR} fill="none" stroke={ink.outline} strokeWidth={7} />
+      {[0, 1, 2].map((i) => (
+        <rect key={`c${i}`} x={sun[0] - sunR - 40 + i * 70} y={sun[1] - sunR * 0.3 + i * 34} width={sunR * 2 - i * 60} height={14} rx={7} fill={ink.brick} opacity={0.75} />
+      ))}
+    </g>
+  );
+};
+
+/** A dry leaf tumbling along: pointed oval, midrib and veins, rotating as it goes. */
+export const Leaf: React.FC<{ x: number; y: number; rot: number; s?: number; color?: string }> = ({ x, y, rot, s = 1, color = ink.mustard }) => (
+  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
+    <path d="M-46,0 Q-20,-30 30,-14 Q46,-6 52,0 Q46,6 30,14 Q-20,30 -46,0Z" fill={ink.outline} transform="translate(4,5)" />
+    <path d="M-46,0 Q-20,-30 30,-14 Q46,-6 52,0 Q46,6 30,14 Q-20,30 -46,0Z" fill={color} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+    <path d="M-60,4 L52,0 M-10,0 L6,-14 M14,0 L28,-10 M-10,0 L6,14 M14,0 L28,10" stroke={ink.outline} strokeWidth={3.5} strokeLinecap="round" fill="none" />
+  </g>
+);
+
+/** A round-arched window opening (x0..x1, top of the arch at yTop, sill at ySill), clipping its children. */
+export const ArchWindow: React.FC<{ id: string; x0: number; x1: number; yTop: number; ySill: number; children: React.ReactNode }> = ({ id, x0, x1, yTop, ySill, children }) => {
+  const r = (x1 - x0) / 2;
+  const d = `M${x0},${ySill} L${x0},${yTop + r} A${r},${r} 0 0,1 ${x1},${yTop + r} L${x1},${ySill}Z`;
+  return (
+    <g>
+      <clipPath id={id}>
+        <path d={d} />
+      </clipPath>
+      <g clipPath={`url(#${id})`}>{children}</g>
+      {/* mullions */}
+      <path d={`M${(x0 + x1) / 2},${yTop} L${(x0 + x1) / 2},${ySill} M${x0},${yTop + r + 140} L${x1},${yTop + r + 140}`} stroke={ink.outline} strokeWidth={12} />
+      <path d={`M${(x0 + x1) / 2},${yTop} L${(x0 + x1) / 2},${ySill} M${x0},${yTop + r + 140} L${x1},${yTop + r + 140}`} stroke={ink.navy} strokeWidth={5} />
+      <path d={d} fill="none" stroke={ink.paper} strokeWidth={26} />
+      <path d={d} fill="none" stroke={ink.outline} strokeWidth={6} />
+      <rect x={x0 - 30} y={ySill} width={x1 - x0 + 60} height={30} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+    </g>
+  );
+};
+
+/** Little paper stars scattered across a night sky region, faded by `k` 0..1. */
+export const NightStars: React.FC<{ x0: number; x1: number; y0: number; y1: number; k: number; seed?: number }> = ({ x0, x1, y0, y1, k, seed = 21 }) => {
+  if (k <= 0.05) return null;
+  const r = rng(seed);
+  return (
+    <g opacity={k} fill={ink.paper}>
+      {Array.from({ length: 16 }).map((_, i) => (
+        <circle key={i} cx={x0 + r() * (x1 - x0)} cy={y0 + r() * (y1 - y0)} r={2.5 + r() * 3} />
+      ))}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/timeline.ts src/episodes/ep05/timeline.ts
--- docs/superpowers/sdd-ep06/snap/base1/src/episodes/ep05/timeline.ts	2026-12-07 16:03:37
+++ src/episodes/ep05/timeline.ts	2026-12-07 16:06:00
@@ -38,12 +38,6 @@
   return s ? s.atFrame - b.startFrame : fallback;
 };
 
-/** Beat-local frames of every sfx in beat n whose file name contains `name`, in order. */
-export const sfxLocalAll = (n: number, name: string): number[] => {
-  const b = beat(n);
-  return b.sfx.filter((x) => x.file.includes(name)).map((x) => x.atFrame - b.startFrame);
-};
-
 /** Beat-local frame where the voice clip starts. */
 export const voLocal = (n: number) => beat(n).voStartFrame - beat(n).startFrame;
 
@@ -111,13 +105,6 @@
   const segs = VO_SEGMENTS[n];
   const s = segs?.[Math.min(i, segs.length - 1)];
   return voLocal(n) + Math.round((s ? s[0] : 0) * timeline.fps);
-};
-
-/** Beat-local frame where voiced segment i of beat n ends. */
-export const segEndLocal = (n: number, i: number): number => {
-  const segs = VO_SEGMENTS[n];
-  const s = segs?.[Math.min(i, segs.length - 1)];
-  return voLocal(n) + Math.round((s ? s[1] : 0) * timeline.fps);
 };
 
 /** 0..1 clamped linear ramp of `f` over [a, b]. */
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/kit/figures/Berthier.tsx src/kit/figures/Berthier.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/kit/figures/Berthier.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Berthier.tsx	2026-12-07 16:18:07
@@ -0,0 +1,135 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+import { Hand, useLn } from "./human";
+import { HeadShape, Neck } from "./medieval";
+import { Bicorne, BootLeg, dirOf, Facing, Sleeve } from "./napoleonic";
+
+/**
+ * Ep 6 beat 3 / 9: Marshal Berthier, Napoleon's chief of staff. Taller and lankier than Napoleon: a plumed bicorne,
+ * a navy marshal's coat with mustard-embroidered collar and cuffs, a mustard sash, paper breeches, tall boots, curly hair,
+ * a long nose, and a clipboard (anachronistic on purpose: he is the organiser). Scale 1 ≈ 350 px tall to the plume.
+ */
+
+export type BerthierPose = "stand" | "tick";
+
+export type BerthierProps = {
+  /** Foot centre. */
+  x: number;
+  y: number;
+  scale?: number;
+  facing?: Facing;
+  /** "stand": clipboard held to his chest, other arm at his side. "tick": quill on the list, ticking. */
+  pose?: BerthierPose;
+  /** 0..1 loop phase for "tick" (the quill flicks a tick), e.g. (f/18)%1. */
+  phase?: number;
+  /** How many list lines are ticked (0..5). Default 3. */
+  ticks?: number;
+};
+
+const HIP_Y = -134;
+const SH_Y = -222;
+const HEAD: Pt = [0, -270];
+const LINES = [-196, -180, -164, -148, -132];
+/** Clipboard sheet, Berthier-local. */
+const BOARD = { x0: 18, x1: 82, y0: -214, y1: -118 };
+
+export const Berthier: React.FC<BerthierProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", phase = 0, ticks = 3 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = dirOf(facing);
+  const ln = useLn(w);
+  const k = ink.outline;
+  const shB: Pt = [-28, SH_Y];
+  const shF: Pt = [28, SH_Y];
+  const n = Math.max(0, Math.min(LINES.length, Math.round(ticks)));
+  // quill tip rides the next unticked line; a little flick with the phase
+  const flick = Math.sin(Math.PI * 2 * phase);
+  const tipLine = LINES[Math.min(LINES.length - 1, n)];
+  const tip: Pt = [BOARD.x0 + 14 + flick * 4, tipLine - 2 - Math.max(0, flick) * 6];
+
+  const coat = "M-34,-226 L34,-226 Q44,-180 40,-140 L54,-70 L18,-70 L0,-128 L-18,-70 L-54,-70 L-40,-140 Q-44,-180 -34,-226Z";
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {/* legs */}
+      <BootLeg hip={[-11, HIP_Y]} knee={[-14, -72]} ankle={[-18, -12]} toe={-1} width={18} w={w} off={off} />
+      <BootLeg hip={[11, HIP_Y]} knee={[15, -72]} ankle={[20, -12]} toe={1} width={18} w={w} off={off} />
+
+      {/* back arm: holds the clipboard's left edge to his chest */}
+      <Sleeve sh={shB} elbow={[-30, -150]} hand={[BOARD.x0 - 2, -152]} shape={null} width={19} color={ink.navy} ht="ht-navy" htOpacity={0.3} cuff={ink.mustard} w={w} off={off} handR={10} />
+
+      {/* coat with tails, white waistcoat, mustard sash */}
+      <Plate d={coat} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
+      <Plate d="M-12,-222 L12,-222 L14,-132 L-14,-132Z" fill={ink.paper} w={w * 0.85} off={off * 0.5} />
+      {!lod && [-210, -192, -174, -156].map((by) => <circle key={by} cx={0} cy={by} r={3} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />)}
+      <Plate d="M-40,-150 Q0,-138 40,-150 L40,-134 Q0,-122 -40,-134Z" fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
+      {/* lapel embroidery */}
+      {!lod && <path d="M-26,-218 Q-20,-196 -24,-170 M26,-218 Q20,-196 24,-170" stroke={ink.mustard} strokeWidth={w * 0.8} fill="none" strokeLinecap="round" />}
+      {/* gold epaulettes */}
+      <Plate d={ell(-30, -222, 15, 7)} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+      <Plate d={ell(30, -222, 15, 7)} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+      {!lod && <path d="M-42,-218 L-42,-206 M-36,-216 L-36,-204 M-30,-216 L-30,-204 M-24,-216 L-24,-204 M-18,-218 L-18,-206 M18,-218 L18,-206 M24,-216 L24,-204 M30,-216 L30,-204 M36,-216 L36,-204 M42,-218 L42,-206" stroke={ink.mustard} strokeWidth={2.4} />}
+
+      <Neck headY={HEAD[1]} ry={36} collarY={-228} hw={10} w={w} off={off} />
+      {/* high embroidered collar and cravat */}
+      <Plate d="M-18,-246 L18,-246 L16,-226 L-16,-226Z" fill={ink.navy} w={w * 0.8} off={off * 0.4} />
+      {!lod && <path d="M-14,-238 L14,-238" stroke={ink.mustard} strokeWidth={3} />}
+      <Plate d={ell(0, -228, 12, 6)} fill={ink.paper} w={w * 0.7} off={off * 0.4} />
+
+      {/* head: long face, curly hair, sideburns, a long nose */}
+      <g transform={`translate(${HEAD[0]},${HEAD[1]}) rotate(4)`}>
+        <path d="M-36,10 Q-46,-6 -38,-20 Q-44,-30 -30,-34 L-22,-6 Q-30,0 -36,10Z" fill={k} />
+        <path d="M34,8 Q44,-6 36,-20 Q42,-30 28,-34 L22,-6Z" fill={k} />
+        <HeadShape rx={27} ry={36} w={w} off={off} />
+        {/* sideburns */}
+        <path d="M-27,-8 L-20,-8 L-21,18 L-27,12Z M27,-8 L21,-8 L22,18 L27,12Z" fill={k} />
+        {/* curls at the brow */}
+        {[-16, -4, 8, 18].map((cx) => (
+          <circle key={cx} cx={cx} cy={-26} r={6.5} fill={k} />
+        ))}
+        {/* busy, attentive eyes on the list */}
+        <circle cx={-6} cy={-2} r={3.8} fill={k} />
+        <circle cx={15} cy={-2} r={3.8} fill={k} />
+        {ln("M-14,-12 Q-6,-16 1,-12 M8,-13 Q15,-17 22,-12", 0.8)}
+        <path d="M4,0 Q18,18 14,22 Q8,24 4,20" fill={ink.skin} stroke={k} strokeWidth={w * 0.65} strokeLinejoin="round" />
+        {ln("M-2,30 Q6,33 13,29", 0.75)}
+        {!lod && <circle cx={22} cy={14} r={6} fill="url(#ht-brick)" />}
+        <g transform="translate(0,-14) scale(0.92)">
+          <Bicorne w={w / 0.92} off={off} lod={lod} plume />
+        </g>
+      </g>
+
+      {/* the clipboard, held in front of the chest */}
+      <Plate d={`M${BOARD.x0 - 6},${BOARD.y0 - 6} L${BOARD.x1 + 6},${BOARD.y0 - 6} L${BOARD.x1 + 6},${BOARD.y1 + 6} L${BOARD.x0 - 6},${BOARD.y1 + 6}Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
+      <Plate d={`M${BOARD.x0},${BOARD.y0 + 4} L${BOARD.x1},${BOARD.y0 + 4} L${BOARD.x1},${BOARD.y1} L${BOARD.x0},${BOARD.y1}Z`} fill={ink.paper} w={w * 0.6} off={0} />
+      <Plate d={`M${(BOARD.x0 + BOARD.x1) / 2 - 12},${BOARD.y0 - 10} L${(BOARD.x0 + BOARD.x1) / 2 + 12},${BOARD.y0 - 10} L${(BOARD.x0 + BOARD.x1) / 2 + 10},${BOARD.y0 + 2} L${(BOARD.x0 + BOARD.x1) / 2 - 10},${BOARD.y0 + 2}Z`} fill={ink.mustard} w={w * 0.6} off={0} />
+      {LINES.map((ly, i) => (
+        <g key={ly}>
+          <rect x={BOARD.x0 + 6} y={ly - 5} width={9} height={9} fill="none" stroke={k} strokeWidth={w * 0.3} />
+          <path d={`M${BOARD.x0 + 22},${ly} L${BOARD.x1 - 6},${ly}`} stroke={k} strokeWidth={w * 0.3} opacity={0.6} />
+          {i < n && <path d={`M${BOARD.x0 + 5},${ly - 1} L${BOARD.x0 + 10},${ly + 5} L${BOARD.x0 + 19},${ly - 9}`} stroke={ink.brick} strokeWidth={Math.max(3, w * 0.55)} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
+        </g>
+      ))}
+      <Hand at={[BOARD.x0 - 2, -152]} deg={-90} shape="grip" w={w} off={off} r={10} />
+
+      {/* front arm */}
+      {pose === "tick" ? (
+        <g>
+          <path d={`M${fmt(tip[0])},${fmt(tip[1])} L${fmt(tip[0] + 10)},${fmt(tip[1] - 14)}`} stroke={k} strokeWidth={w * 0.6} strokeLinecap="round" />
+          <path
+            d={`M${fmt(tip[0] + 8)},${fmt(tip[1] - 12)} Q${fmt(tip[0] + 24)},${fmt(tip[1] - 44)} ${fmt(tip[0] + 62)},${fmt(tip[1] - 50)} Q${fmt(tip[0] + 40)},${fmt(tip[1] - 24)} ${fmt(tip[0] + 14)},${fmt(tip[1] - 8)}Z`}
+            fill={ink.paper}
+            stroke={k}
+            strokeWidth={w * 0.6}
+            strokeLinejoin="round"
+          />
+          <Sleeve sh={shF} elbow={[60, -160]} hand={[tip[0] + 18, tip[1] - 16]} shape="grip" handDeg={-150} width={19} color={ink.navy} ht="ht-navy" htOpacity={0.3} cuff={ink.mustard} w={w} off={off} handR={10} />
+        </g>
+      ) : (
+        <Sleeve sh={shF} elbow={[48, -172]} hand={[50, -128]} shape="fist" width={19} color={ink.navy} ht="ht-navy" htOpacity={0.3} cuff={ink.mustard} w={w} off={off} handR={10} />
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/kit/figures/Coach.tsx src/kit/figures/Coach.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/kit/figures/Coach.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Coach.tsx	2026-12-07 16:18:22
@@ -0,0 +1,355 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, offFor, ParentScale, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { useLn } from "./human";
+import { HeadShape, P } from "./medieval";
+import { Bicorne, BootLeg, dirOf, Facing, Sleeve } from "./napoleonic";
+
+/**
+ * Ep 6 beat 8: Napoleon's travelling carriage, a carriage horse, and the coachman on his box seat.
+ * All side views facing +x (forward). The coachman's whip only ever cracks in the air above him.
+ */
+
+// ---------------------------------------------------------------------------------------------------------------------
+// Carriage
+
+/** Carriage-local (facing right, scale 1) point where the Coachman sits (pass it as his x,y after transforming). */
+export const CARRIAGE_BOX_SEAT: Pt = [128, -204];
+/** Carriage-local tip of the draught pole: put the horse's harness about here (horse x ≈ pole tip x + 70). */
+export const CARRIAGE_POLE_TIP: Pt = [300, -96];
+/** Carriage-local step below the door (rabbits hop onto it). */
+export const CARRIAGE_STEP: Pt = [-64, -92];
+
+export type CarriageProps = {
+  /** Ground point midway between the wheels. */
+  x: number;
+  y: number;
+  /** 1 ≈ 500 px long (body + box seat), 280 px tall. */
+  scale?: number;
+  facing?: Facing;
+  /** 0 = shut, 1 = swung wide open toward the viewer (hinged on its front edge). */
+  door?: number;
+  /** Wheel turns (free-running; 1 = one full turn of the big rear wheel). */
+  wheelPhase?: number;
+  /** Napoleon's bicorne and face in the window / doorway. */
+  passenger?: boolean;
+  /** Draw the draught pole. Default true. */
+  pole?: boolean;
+};
+
+const Wheel: React.FC<{ cx: number; cy: number; r: number; turn: number; w: number; off: number; lod: boolean }> = ({ cx, cy, r, turn, w, off, lod }) => {
+  const n = lod ? 8 : 12;
+  return (
+    <g transform={`translate(${cx},${cy})`}>
+      <g transform={`rotate(${fmt(turn * 360)})`}>
+        {Array.from({ length: n }).map((_, i) => {
+          const a = (i / n) * Math.PI * 2;
+          return <Limb key={i} d={`M0,0 L${fmt(Math.cos(a) * (r - 6))},${fmt(Math.sin(a) * (r - 6))}`} width={5} color={ink.brick} w={w * 0.5} off={0} />;
+        })}
+      </g>
+      <circle r={r} fill="none" stroke={ink.outline} strokeWidth={w * 0.8 + 12} />
+      <circle r={r} fill="none" stroke={ink.brick} strokeWidth={9} transform={`translate(${off * 0.5},${off * 0.35})`} />
+      <circle r={r - 7} fill="none" stroke={ink.outline} strokeWidth={w * 0.4} opacity={0.6} />
+      <Plate d={ell(0, 0, r * 0.2, r * 0.2)} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+      <circle r={r * 0.07} fill={ink.outline} />
+    </g>
+  );
+};
+
+/** Napoleon glimpsed inside: face and bicorne, about head-size 0.62. */
+const Passenger: React.FC<{ at: Pt; w: number; off: number; lod: boolean }> = ({ at, w, off, lod }) => (
+  <g transform={`translate(${at[0]},${at[1]}) scale(0.62)`}>
+    <Plate d={ell(0, 2, 30, 33)} fill={ink.skin} w={w / 0.62} off={off} />
+    <circle cx={-6} cy={2} r={4.4} fill={ink.outline} />
+    <circle cx={16} cy={2} r={4.4} fill={ink.outline} />
+    <path d="M-14,-10 L0,-6 M10,-6 L24,-10" stroke={ink.outline} strokeWidth={(w / 0.62) * 0.9} strokeLinecap="round" />
+    <path d="M-2,26 Q6,20 14,26" stroke={ink.outline} strokeWidth={(w / 0.62) * 0.8} fill="none" strokeLinecap="round" />
+    <Bicorne w={w / 0.62} off={off} lod={lod} />
+  </g>
+);
+
+export const Carriage: React.FC<CarriageProps> = ({ x, y, scale = 1, facing = "right", door = 0, wheelPhase = 0, passenger, pole = true }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.4;
+  const dir = dirOf(facing);
+  const k = ink.outline;
+  const id = useFigureId("carriage");
+
+  const RW: Pt = [-122, -74];
+  const FW: Pt = [112, -56];
+  const body = "M-196,-252 L40,-252 Q62,-252 66,-232 L76,-150 Q72,-110 40,-104 L-172,-104 Q-204,-110 -208,-150 L-204,-232 Q-202,-252 -196,-252Z";
+
+  // the door: hinge on its front edge, swinging out toward the viewer
+  const D = { x0: -112, x1: -20, top: -244, bot: -112 };
+  const DW = D.x1 - D.x0;
+  const th = (Math.max(0, Math.min(1, door)) * 105 * Math.PI) / 180;
+  const c = Math.cos(th);
+  const sn = Math.sin(th);
+  const dp = (u: number, v: number): Pt => {
+    const px = D.x1 - u * DW * c;
+    const t = D.top - 16 * sn * u;
+    const b = D.bot + 16 * sn * u;
+    return [px, t + (b - t) * v];
+  };
+  const quad = (u0: number, u1: number, v0: number, v1: number) => `M${P(dp(u0, v0))} L${P(dp(u1, v0))} L${P(dp(u1, v1))} L${P(dp(u0, v1))}Z`;
+  const inner = c < 0;
+  const doorFill = inner ? ink.paper : ink.navy;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <ParentScale.Provider value={screen}>
+        {/* draught pole and undercarriage perch */}
+        {pole && <Limb d={`M${FW[0]},${FW[1]} L${CARRIAGE_POLE_TIP[0]},${CARRIAGE_POLE_TIP[1]}`} width={8} color={ink.khaki} w={w * 0.8} off={off * 0.5} />}
+        <Limb d={`M${RW[0] - 30},${RW[1] - 6} L${FW[0] + 20},${FW[1] - 14}`} width={10} color={ink.outline} w={w * 0.5} off={0} />
+        {/* far wheels, peeking */}
+        <g opacity={0.55}>
+          <circle cx={RW[0] + 18} cy={RW[1]} r={72} fill="none" stroke={k} strokeWidth={10} />
+          <circle cx={FW[0] + 14} cy={FW[1]} r={54} fill="none" stroke={k} strokeWidth={9} />
+        </g>
+        {/* C-springs */}
+        <path d={`M-196,-116 Q-232,-112 -226,-80 Q-220,-64 ${RW[0] - 40},${RW[1] - 6}`} stroke={k} strokeWidth={w + 6} fill="none" strokeLinecap="round" />
+        <path d={`M60,-112 Q96,-112 ${FW[0] - 6},${FW[1] - 16}`} stroke={k} strokeWidth={w + 6} fill="none" strokeLinecap="round" />
+
+        {/* box-seat bracket, footboard and cushion */}
+        <Limb d={`M70,-150 L104,-186 L150,-186 M120,-186 L${FW[0]},${FW[1] - 20}`} width={7} color={ink.outline} w={w * 0.5} off={0} />
+        <Plate d="M146,-190 L196,-140 L188,-132 L138,-180Z" fill={ink.khaki} w={w * 0.8} off={off * 0.5} />
+        <Plate d="M98,-212 L160,-212 Q166,-198 158,-190 L100,-190 Q94,-200 98,-212Z" fill={ink.brick} w={w * 0.85} off={off * 0.5} ht="ht-brick" htOpacity={0.35} />
+
+        {/* body */}
+        <Plate d={body} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+        <Plate d="M-206,-176 L72,-176 L73,-166 L-207,-166Z" fill={ink.mustard} w={w * 0.6} off={off * 0.4} />
+        {/* roof with a luggage rail */}
+        <Plate d="M-212,-252 L46,-252 Q60,-252 60,-262 L-200,-262 Q-212,-262 -212,-252Z" fill={ink.outline} w={w * 0.7} off={0} />
+        <path d="M-196,-262 L-196,-276 L30,-276 L30,-262 M-150,-262 L-150,-276 M-100,-262 L-100,-276 M-50,-262 L-50,-276 M0,-262 L0,-276" stroke={k} strokeWidth={w * 0.6} fill="none" />
+        {/* rear window and front glass */}
+        <Plate d="M-190,-238 L-140,-238 L-140,-190 L-188,-190Z" fill={ink.outline} w={w * 0.7} off={0} />
+        {!lod && <path d="M-180,-232 L-168,-200" stroke={ink.paper} strokeWidth={3} opacity={0.5} />}
+        <Plate d="M20,-238 L50,-238 L56,-190 L22,-190Z" fill={ink.outline} w={w * 0.7} off={0} />
+        {/* coach lamp */}
+        <Limb d="M70,-214 L84,-214" width={4} color={k} w={w * 0.4} off={0} />
+        <Plate d="M78,-246 L96,-246 L94,-214 L80,-214Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+        <Plate d="M74,-252 L100,-252 L96,-246 L78,-246Z" fill={ink.outline} w={w * 0.5} off={0} />
+
+        {/* doorway: dark interior, a brick bench, the passenger */}
+        <Plate d={`M${D.x0},${D.top} L${D.x1},${D.top} L${D.x1},${D.bot} L${D.x0},${D.bot}Z`} fill={ink.outline} w={w * 0.8} off={0} />
+        <path d={`M${D.x0 + 4},-150 L${D.x1 - 4},-150 L${D.x1 - 4},-126 L${D.x0 + 4},-126Z`} fill={ink.brick} opacity={0.85} />
+        {passenger && <Passenger at={[(D.x0 + D.x1) / 2 + 4, -192]} w={w} off={off} lod={lod} />}
+        {/* the step */}
+        <Plate d={`M${CARRIAGE_STEP[0] - 24},${CARRIAGE_STEP[1]} L${CARRIAGE_STEP[0] + 24},${CARRIAGE_STEP[1]} L${CARRIAGE_STEP[0] + 20},${CARRIAGE_STEP[1] + 8} L${CARRIAGE_STEP[0] - 20},${CARRIAGE_STEP[1] + 8}Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.4} />
+        <path d={`M${CARRIAGE_STEP[0]},-104 L${CARRIAGE_STEP[0]},${CARRIAGE_STEP[1]}`} stroke={k} strokeWidth={w * 0.6} />
+
+        {/* the door panel, with a glass window you can see through */}
+        <defs>
+          <clipPath id={`${id}-win`}>
+            <path d={quad(0.14, 0.86, 0.08, 0.44)} />
+          </clipPath>
+        </defs>
+        <g>
+          <path
+            d={`${quad(0, 1, 0, 1)} ${quad(0.14, 0.86, 0.08, 0.44)}`}
+            fillRule="evenodd"
+            fill={doorFill}
+            stroke={k}
+            strokeWidth={w}
+            strokeLinejoin="round"
+          />
+          {!inner && <path d={`${quad(0, 1, 0, 1)} ${quad(0.14, 0.86, 0.08, 0.44)}`} fillRule="evenodd" fill="url(#ht-navy)" opacity={0.35} />}
+          <path d={quad(0.14, 0.86, 0.08, 0.44)} fill="none" stroke={k} strokeWidth={w * 0.8} />
+          {!lod && Math.abs(c) > 0.3 && (
+            <path d={`M${P(dp(0.3, 0.14))} L${P(dp(0.45, 0.38))}`} stroke={ink.paper} strokeWidth={3} opacity={0.5} clipPath={`url(#${id}-win)`} />
+          )}
+          {/* imperial N in a laurel ring on the lower panel (outside face only) */}
+          {!inner && Math.abs(c) > 0.25 && (
+            <g transform={`translate(${P(dp(0.5, 0.72))}) scale(${fmt(c)},1)`}>
+              <circle r={22} fill="none" stroke={ink.mustard} strokeWidth={5} />
+              {!lod && <circle r={22} fill="none" stroke={k} strokeWidth={w * 0.3} strokeDasharray="4 5" />}
+              <path d="M-9,12 L-9,-12 L9,12 L9,-12" stroke={ink.mustard} strokeWidth={6} fill="none" strokeLinejoin="miter" />
+            </g>
+          )}
+          {/* handle */}
+          <circle cx={fmt(dp(0.86, 0.56)[0])} cy={fmt(dp(0.86, 0.56)[1])} r={4.5} fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} />
+        </g>
+
+        {/* near wheels */}
+        <Wheel cx={RW[0]} cy={RW[1]} r={72} turn={wheelPhase} w={w} off={off} lod={lod} />
+        <Wheel cx={FW[0]} cy={FW[1]} r={54} turn={(wheelPhase * 72) / 54} w={w} off={off} lod={lod} />
+      </ParentScale.Provider>
+    </g>
+  );
+};
+
+// ---------------------------------------------------------------------------------------------------------------------
+// Horse
+
+export type HorseProps = {
+  /** Ground point under the middle of the horse. */
+  x: number;
+  y: number;
+  /** 1 ≈ 300 px nose to tail, 280 px to the ear tips. */
+  scale?: number;
+  facing?: Facing;
+  /** 0..1 trot/gallop cycle, e.g. (f/16)%1. */
+  phase?: number;
+  /** Draw the harness (collar, saddle pad, traces, bridle). Default true. */
+  harness?: boolean;
+};
+
+export const Horse: React.FC<HorseProps> = ({ x, y, scale = 1, facing = "right", phase = 0, harness = true }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.4;
+  const dir = dirOf(facing);
+  const k = ink.outline;
+  const a = Math.PI * 2 * phase;
+  const bob = -Math.abs(Math.sin(a)) * 6;
+  const hide = ink.paper;
+
+  const leg = (top: Pt, o: number, front: boolean, far: boolean) => {
+    const aa = a + o;
+    const hoof: Pt = [top[0] + 30 * Math.cos(aa), -Math.max(0, Math.sin(aa)) * 34 - 10];
+    const mid: Pt = [(top[0] + hoof[0]) / 2 + (front ? -10 : 12) * (0.4 + Math.max(0, Math.sin(aa))), (top[1] + hoof[1]) / 2];
+    return (
+      <g key={`${top[0]}${far}`}>
+        <Limb d={`M${P(top)} L${P(mid)} L${P(hoof)}`} width={15} color={far ? ink.khaki : hide} w={w} off={off * 0.5} ht={far ? undefined : "ht-khaki"} htOpacity={0.3} />
+        <Plate d={`M${fmt(hoof[0] - 10)},${fmt(hoof[1] - 4)} L${fmt(hoof[0] + 10)},${fmt(hoof[1] - 4)} L${fmt(hoof[0] + 12)},${fmt(hoof[1] + 10)} L${fmt(hoof[0] - 10)},${fmt(hoof[1] + 10)}Z`} fill={k} w={w * 0.6} off={0} />
+      </g>
+    );
+  };
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <path d={ell(0, 0, 110, 8)} fill={k} opacity={0.15} />
+      <g transform={`translate(0,${fmt(bob)})`}>
+        {/* far legs */}
+        {leg([-56, -136], Math.PI, false, true)}
+        {leg([66, -136], 0, true, true)}
+        {/* tail */}
+        <path d="M-96,-176 Q-132,-160 -128,-110 Q-124,-84 -112,-76 Q-118,-110 -100,-140Z" fill={k} stroke={k} strokeWidth={w * 0.6} strokeLinejoin="round" />
+        {/* body and neck */}
+        <Plate d="M-100,-150 Q-104,-196 -50,-198 L40,-198 Q78,-206 96,-240 L118,-268 Q156,-258 150,-226 L124,-156 Q106,-116 60,-114 L-60,-114 Q-98,-116 -100,-150Z" fill={hide} w={w} off={off} ht="ht-khaki" htOpacity={0.4} />
+        {/* head */}
+        <Plate d="M108,-266 Q130,-286 154,-264 L194,-208 Q202,-188 184,-178 Q166,-174 150,-190 Q132,-206 114,-226 Q100,-246 108,-266Z" fill={hide} w={w} off={off} ht="ht-khaki" htOpacity={0.3} />
+        <Plate d="M112,-272 L118,-298 L128,-270Z" fill={hide} w={w * 0.8} off={off * 0.4} />
+        {/* mane */}
+        <path d="M110,-270 Q92,-252 84,-226 Q70,-214 52,-204 Q72,-206 82,-216 Q96,-232 116,-256Z" fill={k} stroke={k} strokeWidth={w * 0.6} strokeLinejoin="round" />
+        <circle cx={150} cy={-246} r={4.6} fill={k} />
+        {!lod && <circle cx={151.5} cy={-247.5} r={1.4} fill={ink.paper} />}
+        <circle cx={186} cy={-194} r={3.4} fill={k} />
+        {!lod && <path d="M170,-182 Q178,-178 186,-181" stroke={k} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />}
+        {harness && (
+          <g>
+            {/* bridle, collar, saddle pad, trace */}
+            <path d="M128,-264 L184,-196 M118,-232 L170,-218" stroke={ink.brick} strokeWidth={w * 0.9} fill="none" strokeLinecap="round" />
+            <Plate d="M-30,-200 L10,-200 L14,-160 L-34,-160Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-brick" htOpacity={0.35} />
+            {!lod && <path d="M-28,-168 L12,-168" stroke={ink.mustard} strokeWidth={3} />}
+            <Plate d="M84,-232 Q104,-220 112,-178 L100,-170 Q92,-210 74,-222Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} />
+            <path d="M100,-176 L-96,-160" stroke={ink.outline} strokeWidth={w * 0.8} />
+            {/* a little plume on the brow band */}
+            <Plate d="M124,-282 Q114,-312 130,-320 Q132,-296 130,-280Z" fill={ink.brick} w={w * 0.6} off={off * 0.3} />
+          </g>
+        )}
+        {/* near legs */}
+        {leg([-44, -128], 0, false, false)}
+        {leg([78, -128], Math.PI, true, false)}
+      </g>
+    </g>
+  );
+};
+
+// ---------------------------------------------------------------------------------------------------------------------
+// Coachman
+
+export type CoachmanPose = "whip" | "sit";
+
+export type CoachmanProps = {
+  /** The point on the seat where he sits (use CARRIAGE_BOX_SEAT through the carriage's transform). */
+  x: number;
+  y: number;
+  /** 1 ≈ 210 px from seat to hat top. */
+  scale?: number;
+  facing?: Facing;
+  /** "whip": whip raised, the lash cracking in the AIR above him. "sit": both hands on the reins. */
+  pose?: CoachmanPose;
+  /** 0..1 whip cycle: the lash loops back, then snaps; the crack burst shows around 0.6–0.9. Default 0.72. */
+  phase?: number;
+  /** Where the reins run to, coachman-local (facing right, scale 1). Default [180, 30]. */
+  reinsTo?: Pt;
+};
+
+export const Coachman: React.FC<CoachmanProps> = ({ x, y, scale = 1, facing = "right", pose = "sit", phase = 0.72, reinsTo = [180, 30] }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.4;
+  const dir = dirOf(facing);
+  const ln = useLn(w);
+  const k = ink.outline;
+  const HEAD: Pt = [4, -132];
+  const shB: Pt = [-20, -94];
+  const shF: Pt = [26, -94];
+  const whip = pose === "whip";
+  const reinHand: Pt = [68, -46];
+  const whipHand: Pt = [56, -178];
+  // whip: the stick rises up and back from the hand; the lash trails behind (loop) then snaps forward and up
+  const p = ((phase % 1) + 1) % 1;
+  const snap = Math.max(0, Math.min(1, (p - 0.35) / 0.3));
+  const stickTip: Pt = [whipHand[0] - 30 + 40 * snap, whipHand[1] - 120];
+  const lashMid: Pt = [stickTip[0] - 70 + 120 * snap, stickTip[1] + 20 - 70 * snap];
+  const lashEnd: Pt = [stickTip[0] - 40 + 170 * snap, stickTip[1] + 60 - 150 * snap];
+  const crack = p > 0.55 && p < 0.92;
+  const burst = crack ? Math.sin(((p - 0.55) / 0.37) * Math.PI) : 0;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {/* legs: thighs along the seat, shins down to the footboard */}
+      <BootLeg hip={[-6, -8]} knee={[46, -6]} ankle={[58, 44]} toe={1} width={18} breeches={ink.khaki} w={w} off={off} />
+      <BootLeg hip={[6, -6]} knee={[56, -4]} ankle={[70, 46]} toe={1} width={18} breeches={ink.khaki} w={w} off={off} />
+      {/* back arm on the reins */}
+      <Sleeve sh={shB} elbow={[-6, -40]} hand={reinHand} shape="grip" handDeg={0} width={20} color={ink.brick} ht="ht-brick" htOpacity={0.35} cuff={ink.mustard} w={w} off={off} handR={10} glove={ink.outline} />
+      {/* many-caped box coat */}
+      <Plate d="M-34,-98 L34,-98 Q44,-60 46,-20 L60,6 L-40,6 Q-46,-50 -34,-98Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
+      <Plate d="M-44,-60 Q0,-48 46,-60 Q42,-86 34,-100 L-34,-100 Q-44,-84 -44,-60Z" fill={ink.brick} w={w * 0.9} off={off * 0.6} />
+      <Plate d="M-40,-78 Q2,-66 42,-78 Q38,-94 30,-104 L-30,-104 Q-40,-94 -40,-78Z" fill={ink.brick} w={w * 0.9} off={off * 0.6} />
+      {!lod && <path d="M-42,-62 Q0,-50 44,-62 M-38,-80 Q2,-68 40,-80" stroke={ink.mustard} strokeWidth={3} fill="none" />}
+      {/* high collar and muffler */}
+      <Plate d="M-22,-114 L24,-114 L28,-98 L-24,-98Z" fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
+      {/* head: round, red nose, bushy side whiskers */}
+      <g transform={`translate(${HEAD[0]},${HEAD[1]})`}>
+        <HeadShape rx={27} ry={28} w={w} off={off} />
+        <path d="M-27,-4 Q-34,14 -20,24 L-16,8Z M27,-4 Q34,14 20,24 L16,8Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
+        <circle cx={-6} cy={-2} r={3.6} fill={k} />
+        <circle cx={14} cy={-2} r={3.6} fill={k} />
+        {ln("M-13,-12 L1,-10 M8,-10 L21,-12", 0.85)}
+        <Plate d={ell(6, 8, 7, 6)} fill={ink.brick} w={w * 0.6} off={0} />
+        {ln(whip ? "M-4,18 Q6,24 16,16" : "M-2,19 L12,19", 0.75)}
+        {/* top hat */}
+        <g transform="rotate(-6)">
+          <Plate d="M-40,-18 Q0,-28 40,-18 Q42,-10 34,-10 Q0,-18 -34,-10 Q-42,-10 -40,-18Z" fill={ink.navy} w={w * 0.9} off={off * 0.5} />
+          <Plate d="M-24,-20 L-28,-76 Q0,-82 28,-76 L24,-20 Q0,-26 -24,-20Z" fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
+          <Plate d="M-25,-22 Q0,-28 25,-22 L25,-32 Q0,-38 -25,-32Z" fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
+        </g>
+      </g>
+      {/* reins */}
+      <path d={`M${P(reinHand)} Q${fmt((reinHand[0] + reinsTo[0]) / 2)},${fmt(Math.max(reinHand[1], reinsTo[1]) + 16)} ${P(reinsTo)}`} stroke={k} strokeWidth={w * 0.5} fill="none" />
+      {/* front arm: whip up in the air, or on the reins too */}
+      {whip ? (
+        <g>
+          <Limb d={`M${P(whipHand)} L${P(stickTip)}`} width={4} color={ink.khaki} w={w * 0.5} off={0} />
+          <path d={`M${P(stickTip)} Q${P(lashMid)} ${P(lashEnd)}`} stroke={k} strokeWidth={w * 0.55} fill="none" strokeLinecap="round" />
+          {crack && (
+            <g transform={`translate(${P(lashEnd)}) scale(${fmt(0.5 + burst * 0.7)})`}>
+              <path d="M0,-24 L6,-7 L24,-10 L10,2 L20,18 L2,9 L-8,24 L-7,6 L-24,2 L-8,-6Z" fill={ink.mustard} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
+              {!lod && <path d="M-34,-20 L-44,-28 M34,-20 L44,-30 M-30,26 L-42,34 M32,24 L44,32" stroke={k} strokeWidth={w * 0.6} strokeLinecap="round" />}
+            </g>
+          )}
+          <Sleeve sh={shF} elbow={[52, -116]} hand={whipHand} shape="grip" handDeg={-100} width={20} color={ink.brick} ht="ht-brick" htOpacity={0.35} cuff={ink.mustard} w={w} off={off} handR={10} glove={ink.outline} />
+        </g>
+      ) : (
+        <Sleeve sh={shF} elbow={[44, -46]} hand={[76, -52]} shape="grip" handDeg={0} width={20} color={ink.brick} ht="ht-brick" htOpacity={0.35} cuff={ink.mustard} w={w} off={off} handR={10} glove={ink.outline} />
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/kit/figures/HuntProps.tsx src/kit/figures/HuntProps.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/kit/figures/HuntProps.tsx	1970-01-01 08:00:00
+++ src/kit/figures/HuntProps.tsx	2026-12-07 16:18:54
@@ -0,0 +1,322 @@
+import React from "react";
+import { ink } from "../palette";
+import { bodyFont, titleFont } from "../fonts";
+import { ell, fmt, offFor, ParentScale, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { useLn } from "./human";
+import { HeadShape, HoseLeg, Neck } from "./medieval";
+import { dirOf, Facing, Sleeve } from "./napoleonic";
+import { Rabbit } from "./Rabbit";
+
+/** Ep 6 props: the rabbit crate, the Treaty of Tilsit, Thiébault's memoirs, and the farmer who sold the (tame) rabbits. */
+
+const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
+
+// ---------------------------------------------------------------------------------------------------------------------
+// Rabbit crate
+
+export type RabbitCrateProps = {
+  /** Base centre on the ground. */
+  x: number;
+  y: number;
+  /** 1 ≈ 200 px wide, 170 px tall. */
+  scale?: number;
+  /** 0 = slatted door shut, 1 = dropped open as a ramp to the ground. */
+  open?: number;
+  /** Shut: rabbit ears poke up through the lid; open: a rabbit peeks from the doorway. Default true. */
+  rabbits?: boolean;
+};
+
+export const RabbitCrate: React.FC<RabbitCrateProps> = ({ x, y, scale = 1, open = 0, rabbits = true }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.4;
+  const k = ink.outline;
+  const id = useFigureId("crate");
+  const o = clamp01(open);
+  const front = "M-90,0 L90,0 L90,-140 L-90,-140Z";
+  const lid = "M-90,-140 L90,-140 L112,-164 L-68,-164Z";
+  const side = "M90,0 L112,-24 L112,-164 L90,-140Z";
+  const DO = { x0: -58, x1: 58, top: -120, bot: -20 };
+  // door hinged at its bottom edge, falling toward the viewer into a ramp
+  const topY = DO.top + (18 - DO.top) * o;
+  const half = 58 + 26 * o;
+  const door = `M${DO.x0},${DO.bot} L${DO.x1},${DO.bot} L${fmt(half)},${fmt(topY)} L${fmt(-half)},${fmt(topY)}Z`;
+  const earPair = (cx: number, tint: string, tilt: number) => (
+    <g transform={`translate(${cx},-150) rotate(${tilt})`}>
+      <Plate d="M-12,0 Q-20,-30 -10,-52 Q0,-30 -2,0Z" fill={tint} w={w * 0.85} off={off * 0.4} />
+      <Plate d="M2,0 Q4,-32 16,-50 Q20,-26 12,0Z" fill={tint} w={w * 0.85} off={off * 0.4} />
+      <path d="M-9,-6 Q-12,-26 -9,-40 M7,-6 Q10,-26 14,-38" stroke={ink.brick} strokeWidth={4} opacity={0.38} strokeLinecap="round" />
+    </g>
+  );
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <ParentScale.Provider value={screen}>
+        {/* ears behind the lid's front edge, poking through the slots */}
+        {rabbits && o < 0.5 && (
+          <g>
+            {earPair(-44, ink.khaki, -10)}
+            {earPair(28, ink.paper, 8)}
+            {earPair(78, ink.khaki, 14)}
+          </g>
+        )}
+        <Plate d={side} fill={ink.khaki} w={w} off={off} />
+        <path d={side} fill={k} opacity={0.25} />
+        <Plate d={lid} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.4} />
+        {!lod && <path d="M-60,-152 L100,-152" stroke={k} strokeWidth={w * 0.9} strokeLinecap="round" />}
+        <Plate d={front} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.45} />
+        {/* planks and the corner battens */}
+        {!lod && [-105, -70, -35].map((py) => <path key={py} d={`M-90,${py} L90,${py}`} stroke={k} strokeWidth={w * 0.4} opacity={0.6} />)}
+        <path d="M-90,-140 L-78,-140 L-78,0 L-90,0Z M90,-140 L78,-140 L78,0 L90,0Z" fill={k} opacity={0.35} />
+        {/* the doorway: dark inside, with a rabbit peeking out once the door drops */}
+        <defs>
+          <clipPath id={`${id}-in`}>
+            <path d={`M${DO.x0},${DO.top} L${DO.x1},${DO.top} L${DO.x1},${DO.bot} L${DO.x0},${DO.bot}Z`} />
+          </clipPath>
+        </defs>
+        <Plate d={`M${DO.x0},${DO.top} L${DO.x1},${DO.top} L${DO.x1},${DO.bot} L${DO.x0},${DO.bot}Z`} fill={k} w={w * 0.8} off={0} />
+        {rabbits && o > 0.2 && (
+          <g clipPath={`url(#${id}-in)`}>
+            <Rabbit x={-14} y={DO.bot + 2} scale={0.78} pose="sit" tint="paper" />
+          </g>
+        )}
+        {/* the door: a frame with vertical slats; past halfway you see its inner face lying as a ramp */}
+        <Plate d={door} fill={ink.khaki} w={w} off={off * 0.6} />
+        {[-0.6, -0.2, 0.2, 0.6].map((t) => (
+          <path key={t} d={`M${fmt(t * 58)},${DO.bot} L${fmt(t * half)},${fmt(topY)}`} stroke={k} strokeWidth={w * (o < 0.5 ? 0.9 : 0.4)} opacity={o < 0.5 ? 1 : 0.6} />
+        ))}
+        {o < 0.5 && <path d={`M${DO.x0 + 4},${fmt((DO.bot + topY) / 2)} L${DO.x1 - 4},${fmt((DO.bot + topY) / 2)}`} stroke={k} strokeWidth={w * 0.6} />}
+        {/* latch */}
+        {o < 0.1 && <Plate d="M-8,-128 L8,-128 L8,-112 L-8,-112Z" fill={ink.mustard} w={w * 0.6} off={0} />}
+      </ParentScale.Provider>
+    </g>
+  );
+};
+
+// ---------------------------------------------------------------------------------------------------------------------
+// Treaty scroll
+
+export type TreatyScrollProps = {
+  /** Bottom centre (the lower roller's middle). */
+  x: number;
+  y: number;
+  /** 1 ≈ 270 px wide, 320 px tall. */
+  scale?: number;
+  /** 0..1 how much of Napoleon's signature is written. Default 1. */
+  signed?: number;
+};
+
+export const TreatyScroll: React.FC<TreatyScrollProps> = ({ x, y, scale = 1, signed = 1 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.4;
+  const k = ink.outline;
+  const sheet = "M-110,-300 L110,-300 L114,-20 L-114,-20Z";
+  const roller = (cy: number) => (
+    <g>
+      <Plate d={`M-132,${cy - 10} L132,${cy - 10} L132,${cy + 10} L-132,${cy + 10}Z`} fill={ink.mustard} w={w * 0.85} off={off * 0.5} />
+      <Plate d={ell(-136, cy, 7, 13)} fill={ink.khaki} w={w * 0.7} off={0} />
+      <Plate d={ell(136, cy, 7, 13)} fill={ink.khaki} w={w * 0.7} off={0} />
+    </g>
+  );
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <Plate d={sheet} fill={ink.paper} w={w} off={off} />
+      <path d={sheet} fill="url(#ht-khaki)" opacity={0.15} />
+      <text x={0} y={-238} textAnchor="middle" fontFamily={titleFont} fontSize={40} fill={ink.navy} letterSpacing={2}>
+        TREATY
+      </text>
+      <text x={0} y={-204} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={24} fill={ink.navy} letterSpacing={3}>
+        OF TILSIT
+      </text>
+      <path d="M-70,-190 L70,-190" stroke={ink.brick} strokeWidth={3} />
+      {!lod &&
+        [-170, -154, -138, -122, -106, -90].map((ly, i) => (
+          <path key={ly} d={`M-84,${ly} L${i === 5 ? 20 : 84},${ly}`} stroke={k} strokeWidth={w * 0.35} opacity={0.55} />
+        ))}
+      {/* Napoleon's signature: a big looping "N" flourish */}
+      <path
+        d="M-84,-50 L-74,-78 L-60,-50 L-50,-78 Q-30,-90 -20,-60 Q-10,-40 10,-64 Q24,-80 30,-56 Q36,-40 56,-60"
+        stroke={ink.navy}
+        strokeWidth={Math.max(3, w * 0.5)}
+        fill="none"
+        strokeLinecap="round"
+        strokeLinejoin="round"
+        pathLength={1}
+        strokeDasharray={`${fmt(clamp01(signed))} 2`}
+      />
+      {/* wax seal with ribbon tails */}
+      <path d="M72,-40 L62,6 L76,-2 L84,10 L86,-38Z" fill={ink.brick} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
+      <Plate d={ell(82, -48, 20, 20)} fill={ink.brick} w={w * 0.8} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
+      {!lod && <path d="M76,-40 L76,-56 L88,-40 L88,-56" stroke={ink.paper} strokeWidth={3} fill="none" opacity={0.7} />}
+      {roller(-304)}
+      {roller(-16)}
+    </g>
+  );
+};
+
+// ---------------------------------------------------------------------------------------------------------------------
+// Memoir book
+
+export type MemoirBookProps = {
+  /** Base centre (bottom of the book, centred on the closed book or on the open spread). */
+  x: number;
+  y: number;
+  /** 1 ≈ 210 × 270 px shut, 420 px wide open. */
+  scale?: number;
+  /** 0 = shut (cover with the title), 1 = lying open on the rabbit-sketch page. */
+  open?: number;
+};
+
+export const MemoirBook: React.FC<MemoirBookProps> = ({ x, y, scale = 1, open = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.4;
+  const k = ink.outline;
+  const o = clamp01(open);
+  const th = o * Math.PI;
+  const c = Math.cos(th);
+  const H = 266;
+  const SP = -100; // spine x (closed book local)
+  const W = 200;
+  const tx = 100 * o;
+  const pageLines = (x0: number, x1: number, ys: number[]) =>
+    !lod && ys.map((ly) => <path key={ly} d={`M${x0},${ly} L${x1},${ly}`} stroke={k} strokeWidth={w * 0.3} opacity={0.5} />);
+  // the cover's free edge: right of the spine while shut-ish, left of it once past 90°
+  const ex = SP + W * c;
+  const coverD = `M${SP},${-H} L${fmt(ex)},${fmt(-H - 10 * Math.sin(th))} L${fmt(ex)},${fmt(10 * Math.sin(th))} L${SP},0Z`;
+  const showFront = c > 0;
+  return (
+    <g transform={`translate(${x + tx * scale},${y}) scale(${scale})`}>
+      <ParentScale.Provider value={screen}>
+        {/* back cover and page block */}
+        <Plate d={`M${SP},${-H} L${SP + W + 6},${-H} L${SP + W + 6},6 L${SP},6Z`} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
+        <Plate d={`M${SP},${-H + 8} L${SP + W - 4},${-H + 8} L${SP + W - 4},-4 L${SP},-4Z`} fill={ink.paper} w={w * 0.7} off={0} />
+        {/* first page: lines and a little rabbit sketch */}
+        {o > 0.02 && (
+          <g>
+            {pageLines(SP + 20, SP + W - 24, [-236, -222, -208, -194])}
+            <g opacity={0.9}>
+              <Rabbit x={SP + 96} y={-74} scale={0.85} pose="sit" tint="paper" lite />
+            </g>
+            {pageLines(SP + 20, SP + W - 24, [-50, -36])}
+          </g>
+        )}
+        {/* the cover */}
+        {showFront ? (
+          <g>
+            <path d={coverD} fill={ink.brick} stroke={k} strokeWidth={w} strokeLinejoin="round" />
+            <path d={coverD} fill="url(#ht-brick)" opacity={0.4} />
+            {c > 0.35 && (
+              <g transform={`translate(${SP},0) scale(${fmt(c)},1) translate(${-SP},0)`}>
+                <path d={`M${SP + 18},${-H + 18} L${SP + W - 18},${-H + 18} L${SP + W - 18},-18 L${SP + 18},-18Z`} fill="none" stroke={ink.mustard} strokeWidth={4} />
+                <text x={SP + W / 2} y={-170} textAnchor="middle" fontFamily={titleFont} fontSize={38} fill={ink.mustard} letterSpacing={1}>
+                  MEMOIRS
+                </text>
+                <path d={`M${SP + 50},-156 L${SP + W - 50},-156`} stroke={ink.mustard} strokeWidth={3} />
+                <text x={SP + W / 2} y={-122} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={19} fill={ink.mustard} letterSpacing={1.5}>
+                  GEN. THIÉBAULT
+                </text>
+                {!lod && <Plate d={ell(SP + W / 2, -74, 16, 16)} fill={ink.mustard} w={w * 0.6} off={0} />}
+              </g>
+            )}
+          </g>
+        ) : (
+          <g>
+            {/* inside of the cover with the facing page on it */}
+            <path d={coverD} fill={ink.brick} stroke={k} strokeWidth={w} strokeLinejoin="round" />
+            <path
+              d={`M${SP},${-H + 8} L${fmt(SP + (W - 6) * c)},${fmt(-H + 8 - 8 * Math.sin(th))} L${fmt(SP + (W - 6) * c)},${fmt(-4 + 8 * Math.sin(th))} L${SP},-4Z`}
+              fill={ink.paper}
+              stroke={k}
+              strokeWidth={w * 0.7}
+              strokeLinejoin="round"
+            />
+            {-c > 0.5 && (
+              <g transform={`translate(${SP},0) scale(${fmt(-c)},1)`}>
+                {pageLines(-W + 24, -20, [-236, -222, -208, -194, -180, -166, -152, -138, -124, -110, -96, -82, -68, -54, -40])}
+              </g>
+            )}
+          </g>
+        )}
+        {/* spine gutter / bands */}
+        <path d={`M${SP},${-H} L${SP},6`} stroke={k} strokeWidth={w} />
+      </ParentScale.Provider>
+    </g>
+  );
+};
+
+// ---------------------------------------------------------------------------------------------------------------------
+// Farmer
+
+export type FarmerProps = {
+  /** Foot centre. */
+  x: number;
+  y: number;
+  /** 1 ≈ 290 px to the hat crown. */
+  scale?: number;
+  facing?: Facing;
+  /** Holding out a small crate of rabbits (beat 9 hand-off). Default false: thumbs in his belt. */
+  carrying?: boolean;
+};
+
+export const Farmer: React.FC<FarmerProps> = ({ x, y, scale = 1, facing = "right", carrying = false }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = dirOf(facing);
+  const ln = useLn(w);
+  const k = ink.outline;
+  const HEAD: Pt = [0, -238];
+  const shB: Pt = [-30, -196];
+  const shF: Pt = [30, -196];
+  const smock = "M-34,-202 L34,-202 Q50,-150 54,-90 Q0,-80 -54,-90 Q-50,-150 -34,-202Z";
+  const crateAt: Pt = [80, -112];
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <ParentScale.Provider value={screen}>
+        <HoseLeg hip={[-13, -100]} knee={[-15, -56]} ankle={[-18, -12]} toe={-1} width={20} color={ink.khaki} shoe={ink.khaki} w={w} off={off} ht="ht-khaki" />
+        <HoseLeg hip={[13, -100]} knee={[15, -56]} ankle={[20, -12]} toe={1} width={20} color={ink.khaki} shoe={ink.khaki} w={w} off={off} ht="ht-khaki" />
+        {carrying ? (
+          null
+        ) : (
+          <Sleeve sh={shB} elbow={[-50, -150]} hand={[-34, -112]} shape="fist" width={20} color={ink.paper} ht="ht-khaki" htOpacity={0.3} w={w} off={off} handR={10} />
+        )}
+        {/* smock with gathered yoke, a brick neckerchief */}
+        <Plate d={smock} fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={0.3} />
+        {!lod && <path d="M-20,-188 L-22,-150 M-8,-190 L-8,-150 M8,-190 L8,-150 M20,-188 L22,-150" stroke={k} strokeWidth={w * 0.35} opacity={0.6} />}
+        <Neck headY={HEAD[1]} ry={32} collarY={-204} hw={10} w={w} off={off} />
+        <Plate d="M-22,-210 Q0,-196 22,-210 L14,-196 L4,-176 L-2,-194 Q-14,-196 -22,-210Z" fill={ink.brick} w={w * 0.8} off={off * 0.4} ht="ht-brick" htOpacity={0.35} />
+        <g transform={`translate(${HEAD[0]},${HEAD[1]})`}>
+          <HeadShape rx={29} ry={32} w={w} off={off} />
+          {!lod && <path d={ell(0, 20, 20, 12)} fill="url(#ht-navy)" opacity={0.12} />}
+          {!lod && <circle cx={-18} cy={12} r={6} fill="url(#ht-brick)" />}
+          {!lod && <circle cx={20} cy={12} r={6} fill="url(#ht-brick)" />}
+          {/* cheerful squint and a wide grin */}
+          {ln("M-16,0 Q-9,-6 -2,0 M7,0 Q14,-6 21,0", 0.95)}
+          {ln("M0,4 Q6,12 4,15", 0.6)}
+          <path d="M-10,19 Q4,32 18,19 Q4,24 -10,19Z" fill={k} stroke={k} strokeWidth={w * 0.6} strokeLinejoin="round" />
+          {/* wide straw hat */}
+          <Plate d="M-60,-12 Q0,-30 60,-12 Q64,-2 52,-2 Q0,-16 -52,-2 Q-64,-2 -60,-12Z" fill={ink.mustard} w={w * 0.9} off={off * 0.5} ht="ht-mustard" htOpacity={0.4} />
+          <Plate d="M-30,-18 Q-30,-56 0,-58 Q30,-56 30,-18 Q0,-26 -30,-18Z" fill={ink.mustard} w={w} off={off} ht="ht-mustard" htOpacity={0.4} />
+          <Plate d="M-30,-20 Q0,-28 30,-20 L30,-28 Q0,-36 -30,-28Z" fill={ink.brick} w={w * 0.6} off={off * 0.3} />
+        </g>
+        {carrying && (
+          <Sleeve sh={shB} elbow={[-14, -136]} hand={[crateAt[0] - 46, crateAt[1] + 2]} shape="grip" handDeg={-20} width={20} color={ink.paper} ht="ht-khaki" htOpacity={0.3} w={w} off={off} handR={10} />
+        )}
+        {carrying && <RabbitCrate x={crateAt[0]} y={crateAt[1]} scale={0.52} />}
+        {carrying ? (
+          <Sleeve sh={shF} elbow={[60, -140]} hand={[crateAt[0] + 50, crateAt[1] + 2]} shape="grip" handDeg={-160} width={20} color={ink.paper} ht="ht-khaki" htOpacity={0.3} w={w} off={off} handR={10} />
+        ) : (
+          <Sleeve sh={shF} elbow={[50, -150]} hand={[34, -112]} shape="fist" width={20} color={ink.paper} ht="ht-khaki" htOpacity={0.3} w={w} off={off} handR={10} />
+        )}
+      </ParentScale.Provider>
+    </g>
+  );
+};
+
+/** Re-export for scenes that want the hand-off geometry. */
+export const FARMER_CRATE_AT: Pt = [80, -112];
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/kit/figures/Hunter.tsx src/kit/figures/Hunter.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/kit/figures/Hunter.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Hunter.tsx	2026-12-07 16:12:39
@@ -0,0 +1,109 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+import { useLn } from "./human";
+import { HeadShape, Neck } from "./medieval";
+import { BootLeg, dirOf, Facing, Musket, Sleeve } from "./napoleonic";
+
+/**
+ * Ep 6 beat 4: an imperial hunt servant in a brick hunting coat, khaki waistcoat, paper breeches, cuffed boots and a
+ * navy round hat with a mustard band, a brass powder horn. His musket is ALWAYS upright ("ready", butt on the ground)
+ * or shouldered, never levelled, never aimed at a rabbit. Scale 1 ≈ 300 px to the hat (musket muzzle ≈ 350 px).
+ */
+
+export type HunterPose = "ready" | "shoulder";
+export type HunterExpression = "neutral" | "startled";
+
+export type HunterProps = {
+  /** Foot centre. */
+  x: number;
+  y: number;
+  scale?: number;
+  facing?: Facing;
+  pose?: HunterPose;
+  expression?: HunterExpression;
+  /** 0 = moustache, 1 = clean-shaven, 2 = side whiskers. Vary it along a line of hunters. Default 0. */
+  variant?: 0 | 1 | 2;
+};
+
+const HIP_Y = -122;
+const SH_Y = -204;
+const HEAD: Pt = [0, -248];
+
+export const Hunter: React.FC<HunterProps> = ({ x, y, scale = 1, facing = "right", pose = "ready", expression = "neutral", variant = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = dirOf(facing);
+  const ln = useLn(w);
+  const k = ink.outline;
+  const shB: Pt = [-30, SH_Y];
+  const shF: Pt = [30, SH_Y];
+  const ready = pose === "ready";
+  // ready: musket upright beside the front foot; shoulder: resting on the front shoulder, muzzle up and back
+  const butt: Pt = ready ? [52, -2] : [44, -134];
+  const muzzle: Pt = ready ? [56, -350] : [-6, -372];
+  const startled = expression === "startled";
+
+  const coat = "M-36,-210 L36,-210 Q46,-170 42,-130 L52,-66 L16,-66 L0,-120 L-16,-66 L-52,-66 L-42,-130 Q-46,-170 -36,-210Z";
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <BootLeg hip={[-12, HIP_Y]} knee={[-14, -66]} ankle={[-18, -12]} toe={-1} width={19} w={w} off={off} cuff={ink.khaki} />
+      <BootLeg hip={[12, HIP_Y]} knee={[15, -66]} ankle={[20, -12]} toe={1} width={19} w={w} off={off} cuff={ink.khaki} />
+
+      {/* back arm hangs at his side */}
+      <Sleeve sh={shB} elbow={[-46, -162]} hand={[-46, -122]} shape="fist" width={20} color={ink.brick} ht="ht-brick" htOpacity={0.35} cuff={ink.mustard} w={w} off={off} handR={10} />
+
+      {/* powder horn on a strap */}
+      <Plate d="M-50,-128 Q-40,-108 -16,-112 L-14,-122 Q-36,-120 -44,-134Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+
+      <Plate d={coat} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
+      <Plate d="M-14,-206 L14,-206 L16,-124 L-16,-124Z" fill={ink.khaki} w={w * 0.85} off={off * 0.5} ht="ht-khaki" htOpacity={0.4} />
+      {!lod && [-194, -176, -158, -140].map((by) => <circle key={by} cx={0} cy={by} r={3} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />)}
+      <Plate d="M-36,-210 L-14,-210 L-20,-178Z M36,-210 L14,-210 L20,-178Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+      {!lod && <path d="M-26,-210 L30,-128" stroke={ink.outline} strokeWidth={w * 1.4} strokeLinecap="round" opacity={0.85} />}
+
+      <Neck headY={HEAD[1]} ry={33} collarY={-212} hw={10} w={w} off={off} />
+      <Plate d={ell(0, -212, 12, 6)} fill={ink.paper} w={w * 0.7} off={off * 0.4} />
+
+      <g transform={`translate(${HEAD[0]},${HEAD[1]})`}>
+        <HeadShape rx={29} ry={33} w={w} off={off} />
+        {variant === 2 && <path d="M-29,-6 L-20,-6 Q-18,14 -24,22 L-29,14Z M29,-6 L20,-6 Q18,14 24,22 L29,14Z" fill={k} />}
+        {!lod && <circle cx={-18} cy={14} r={6} fill="url(#ht-brick)" />}
+        {!lod && <circle cx={20} cy={14} r={6} fill="url(#ht-brick)" />}
+        {startled ? (
+          <>
+            <circle cx={-9} cy={0} r={7} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
+            <circle cx={13} cy={0} r={7} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
+            <circle cx={-8} cy={0} r={2.6} fill={k} />
+            <circle cx={14} cy={0} r={2.6} fill={k} />
+            {ln("M-16,-14 Q-9,-19 -2,-14 M6,-14 Q13,-19 20,-14", 0.8)}
+            <path d={ell(3, 24, 4.5, 5.5)} fill={k} />
+          </>
+        ) : (
+          <>
+            <circle cx={-9} cy={0} r={3.8} fill={k} />
+            <circle cx={13} cy={0} r={3.8} fill={k} />
+            {ln("M-16,-10 L-2,-10 M6,-10 L20,-10", 0.85)}
+            {variant === 1 && ln("M-4,24 Q3,27 10,24", 0.75)}
+          </>
+        )}
+        {ln("M1,4 Q7,12 5,15", 0.6)}
+        {variant === 0 && <path d="M-12,20 Q-4,14 3,18 Q10,14 18,20 Q12,24 3,21 Q-6,24 -12,20Z" fill={k} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />}
+        {/* navy round hat with a mustard band */}
+        <Plate d="M-44,-14 Q0,-26 44,-14 Q46,-6 38,-6 Q0,-16 -38,-6 Q-46,-6 -44,-14Z" fill={ink.navy} w={w * 0.9} off={off * 0.5} />
+        <Plate d="M-28,-18 Q-32,-58 0,-60 Q32,-58 28,-18 Q0,-26 -28,-18Z" fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
+        <Plate d="M-29,-20 Q0,-28 29,-20 L29,-30 Q0,-38 -29,-30Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+      </g>
+
+      {/* the musket, then the front arm holding it */}
+      <Musket butt={butt} muzzle={muzzle} w={w} off={off} lod={lod} />
+      {ready ? (
+        <Sleeve sh={shF} elbow={[48, -150]} hand={[55, -182]} shape="grip" handDeg={-90} width={20} color={ink.brick} ht="ht-brick" htOpacity={0.35} cuff={ink.mustard} w={w} off={off} handR={10} />
+      ) : (
+        <Sleeve sh={shF} elbow={[52, -158]} hand={[42, -140]} shape="grip" handDeg={-100} width={20} color={ink.brick} ht="ht-brick" htOpacity={0.35} cuff={ink.mustard} w={w} off={off} handR={10} />
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/kit/figures/Napoleon.tsx src/kit/figures/Napoleon.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/kit/figures/Napoleon.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Napoleon.tsx	2026-12-07 16:18:54
@@ -0,0 +1,286 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, offFor, ParentScale, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { HandShape, Motion, useLn } from "./human";
+import { HeadShape, ik, Neck, Sweat } from "./medieval";
+import { Bicorne, BICORNE_TOP, BootLeg, dirOf, Facing, GREY, Sleeve } from "./napoleonic";
+import { Rabbit } from "./Rabbit";
+
+/**
+ * Ep 6: Napoleon Bonaparte as an original poster caricature, dignified-comic. A black bicorne worn broadside with the
+ * tricolour cockade, the famous forelock, a grey greatcoat (paper + navy halftone) open over a navy coat and a paper
+ * waistcoat, white breeches, tall black riding boots. Scale 1 ≈ 320 px from boot sole to hat crown; reads down to 0.5,
+ * expressions read from 0.7 up.
+ */
+
+export type NapoleonPose = "stand" | "handInCoat" | "sign" | "point" | "aghast" | "run" | "victory";
+export type NapoleonExpression = "proud" | "smug" | "shocked" | "glum";
+
+export type NapoleonProps = {
+  /** Foot centre (ground point between the boots). */
+  x: number;
+  y: number;
+  scale?: number;
+  facing?: Facing;
+  pose?: NapoleonPose;
+  expression?: NapoleonExpression;
+  /** 0..1 loop phase for "run", e.g. (f/12)%1. */
+  phase?: number;
+  /** A smug paper rabbit sitting on top of the bicorne (beats 6 and 11). It rides along with every pose. */
+  hatRabbit?: boolean;
+};
+
+const HIP_Y = -118;
+const SH_Y = -204;
+const HEAD: Pt = [0, -250];
+/** The whole upper body is drawn UP px higher than its nominal coordinates, for longer legs. */
+const UP = 14;
+const LEG_HIP_Y = HIP_Y - UP - 2;
+const THIGH = 61;
+const SHIN = 61;
+/** Napoleon-local (facing right, scale 1) point on the crown of the bicorne in the upright poses (stand, handInCoat, sign, point, victory). */
+const HAT_LIFT = -9;
+export const NAPOLEON_HAT_TOP: Pt = [0, HEAD[1] - UP + (BICORNE_TOP + HAT_LIFT + 2) * 1.12];
+
+type ArmPose = { elbow: Pt; hand: Pt; shape: HandShape | null; handDeg?: number };
+type PoseSpec = {
+  lean: number;
+  headTilt: number;
+  back: ArmPose;
+  front: ArmPose;
+  legs?: [Pt, Pt]; // back / front ankle
+};
+
+const BEHIND: ArmPose = { elbow: [-46, -160], hand: [-26, -132], shape: "fist" };
+
+const POSES: Record<Exclude<NapoleonPose, "run">, PoseSpec> = {
+  stand: { lean: 0, headTilt: 0, back: BEHIND, front: { elbow: [48, -160], hand: [46, -118], shape: "fist" } },
+  handInCoat: { lean: -2, headTilt: -4, back: BEHIND, front: { elbow: [50, -162], hand: [8, -166], shape: null } },
+  sign: { lean: 4, headTilt: 8, back: BEHIND, front: { elbow: [54, -150], hand: [94, -140], shape: "grip", handDeg: -40 } },
+  point: { lean: 0, headTilt: -6, back: BEHIND, front: { elbow: [72, -200], hand: [118, -226], shape: "point" } },
+  aghast: {
+    lean: -7,
+    headTilt: -6,
+    back: { elbow: [-62, -214], hand: [-66, -270], shape: "open", handDeg: -100 },
+    front: { elbow: [62, -218], hand: [70, -272], shape: "open", handDeg: -80 },
+    legs: [[-30, -12], [30, -12]],
+  },
+  victory: {
+    lean: -3,
+    headTilt: -8,
+    back: { elbow: [-66, -166], hand: [-40, -128], shape: "fist" },
+    front: { elbow: [58, -246], hand: [62, -306], shape: "up", handDeg: -90 },
+    legs: [[-26, -12], [30, -12]],
+  },
+};
+
+/** Napoleon's face, head-local (head about 30 × 33), turned a touch toward +x. */
+const Face: React.FC<{ ex: NapoleonExpression; w: number; lod: boolean }> = ({ ex, w, lod }) => {
+  const ln = useLn(w);
+  const k = ink.outline;
+  const L = -9;
+  const R = 15;
+  return (
+    <g>
+      {!lod && ex !== "glum" && (
+        <>
+          <circle cx={-19} cy={14} r={7} fill="url(#ht-brick)" />
+          <circle cx={24} cy={14} r={7} fill="url(#ht-brick)" />
+        </>
+      )}
+      {ex === "proud" && (
+        <>
+          {/* level, half-lidded imperial gaze; one brow lifted; a firm closed smile */}
+          <circle cx={L} cy={2} r={4.8} fill={k} />
+          <circle cx={R} cy={2} r={4.8} fill={k} />
+          {ln(`M${L - 7},-2.5 L${L + 7},-2.5 M${R - 7},-2.5 L${R + 7},-2.5`, 0.9)}
+          {ln(`M${L - 8},-11 Q${L},-14 ${L + 7},-10 M${R - 7},-12 Q${R},-18 ${R + 8},-13`, 1.05)}
+          {ln("M-3,25 Q5,29 14,23", 0.8)}
+        </>
+      )}
+      {ex === "smug" && (
+        <>
+          {/* contented closed eyes, a lopsided smirk */}
+          {ln(`M${L - 7},2 Q${L},-5 ${L + 7},2 M${R - 7},2 Q${R},-5 ${R + 7},2`, 1.15)}
+          {ln(`M${L - 7},-10 Q${L},-13 ${L + 7},-10 M${R - 7},-14 Q${R},-20 ${R + 8},-13`, 1)}
+          {ln("M-3,25 Q8,28 17,18", 0.85)}
+        </>
+      )}
+      {ex === "shocked" && (
+        <>
+          {/* saucer eyes, pin pupils, brows to the hat brim, an O mouth */}
+          <circle cx={L} cy={0} r={8.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.65} />
+          <circle cx={R} cy={0} r={8.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.65} />
+          <circle cx={L + 1} cy={0} r={2.8} fill={k} />
+          <circle cx={R + 1} cy={0} r={2.8} fill={k} />
+          {ln(`M${L - 8},-15 Q${L},-21 ${L + 7},-15 M${R - 7},-15 Q${R},-21 ${R + 8},-15`, 0.9)}
+          <path d={ell(4, 26, 5.5, 7)} fill={k} />
+          {!lod && <path d={ell(4, 29, 3.2, 2.8)} fill={ink.brick} />}
+        </>
+      )}
+      {ex === "glum" && (
+        <>
+          {/* heavy lids, low pupils, brows tilted up in the middle, a downturned mouth */}
+          {ln(`M${L - 7},0 L${L + 7},0 M${R - 7},0 L${R + 7},0`, 1)}
+          <circle cx={L} cy={4} r={4} fill={k} />
+          <circle cx={R} cy={4} r={4} fill={k} />
+          {ln(`M${L - 8},-6 L${L + 6},-12 M${R - 6},-12 L${R + 8},-6`, 1.05)}
+          {ln("M-4,28 Q4,21 14,28", 0.9)}
+        </>
+      )}
+      {/* a strong Roman nose */}
+      <path d="M3,-1 Q10,9 8,12 Q5,14 2,12" fill={ink.skin} stroke={k} strokeWidth={w * 0.65} strokeLinejoin="round" strokeLinecap="round" />
+      {/* cleft chin */}
+      {!lod && ln("M3,33 L4,29", 0.45)}
+      {ex === "shocked" && !lod && (
+        <>
+          <Sweat x={36} y={-6} r={4.5} w={w} />
+          <Sweat x={-34} y={4} r={3.5} w={w} />
+        </>
+      )}
+    </g>
+  );
+};
+
+export const Napoleon: React.FC<NapoleonProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", expression, phase = 0, hatRabbit }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = dirOf(facing);
+  const grey = useFigureId("napgrey");
+  const ex: NapoleonExpression = expression ?? (pose === "aghast" || pose === "run" ? "shocked" : pose === "victory" ? "smug" : "proud");
+
+  // pose → arms, lean, legs
+  let spec: PoseSpec;
+  let ankles: [Pt, Pt];
+  let bob = 0;
+  if (pose === "run") {
+    const a = Math.PI * 2 * phase;
+    const foot = (o: number): Pt => [36 * Math.cos(a + o), -12 - Math.max(0, Math.sin(a + o)) * 30];
+    ankles = [foot(Math.PI), foot(0)];
+    bob = -Math.abs(Math.sin(a)) * 6;
+    const sw = Math.cos(a) * 22;
+    spec = {
+      lean: 10,
+      headTilt: 4,
+      back: { elbow: [-40 + sw * 0.6, -160], hand: [-20 + sw, -136], shape: "fist" },
+      front: { elbow: [44 - sw * 0.6, -162], hand: [62 - sw, -150], shape: "fist" },
+    };
+  } else {
+    spec = POSES[pose];
+    ankles = spec.legs ?? [[-22, -12], [22, -12]];
+  }
+  const hipB: Pt = [-12, LEG_HIP_Y];
+  const hipF: Pt = [12, LEG_HIP_Y];
+  const kneeB = ik(hipB, ankles[0], THIGH, SHIN, -1);
+  const kneeF = ik(hipF, ankles[1], THIGH, SHIN, -1);
+  const toeB = pose === "run" ? 1 : -1;
+
+  const shB: Pt = [-32, SH_Y];
+  const shF: Pt = [32, SH_Y];
+  const sleeve = (a: ArmPose, sh: Pt) => (
+    <Sleeve sh={sh} elbow={a.elbow} hand={a.hand} shape={a.shape} handDeg={a.handDeg} width={22} color={GREY.fill} ht={grey} htOpacity={GREY.htOpacity} cuff={ink.navy} w={w} off={off} handR={11} />
+  );
+  const backBehind = spec.back === BEHIND;
+
+  // coat panels: open at the front, the gap shows the uniform above the waist and the breeches below
+  const coatL = "M-44,-214 L-12,-214 L-15,-122 L-22,-50 L-66,-50 L-58,-126 Q-62,-176 -44,-214Z";
+  const coatR = "M44,-214 L12,-214 L15,-122 L22,-50 L66,-50 L58,-126 Q62,-176 44,-214Z";
+  const tunic = "M-16,-214 L16,-214 L18,-116 L-18,-116Z";
+  const waistcoat = "M-11,-200 L11,-200 Q24,-156 16,-120 L-16,-120 Q-22,-156 -11,-200Z";
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {pose === "run" && !lod && (
+        <g>
+          <Motion d="M-90,-200 L-130,-200" w={w} />
+          <Motion d="M-96,-160 L-146,-160" w={w} />
+          <Motion d="M-90,-120 L-124,-120" w={w} />
+        </g>
+      )}
+      <g transform={`translate(0,${fmt(bob)})`}>
+        {/* legs */}
+        <BootLeg hip={hipB} knee={kneeB} ankle={ankles[0]} toe={toeB} width={20} w={w} off={off} />
+        <BootLeg hip={hipF} knee={kneeF} ankle={ankles[1]} toe={1} width={20} w={w} off={off} />
+
+        <g transform={`translate(0,${-UP}) rotate(${spec.lean} 0 ${HIP_Y})`}>
+          <defs>
+            <pattern id={grey} width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
+              <circle cx={3} cy={3} r={1.9} fill={ink.navy} />
+            </pattern>
+          </defs>
+          {backBehind && sleeve(spec.back, shB)}
+          {/* coat back + tails behind the uniform */}
+          <Plate d="M-40,-200 L40,-200 L52,-56 L-52,-56Z" fill={GREY.fill} w={w} off={off} ht={grey} htOpacity={GREY.htOpacity} />
+          <Plate d={tunic} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
+          <Plate d={waistcoat} fill={ink.paper} w={w * 0.9} off={off * 0.6} />
+          {[-188, -170, -152, -134].map((by) => (
+            <circle key={by} cx={by > -160 ? 1.5 : 0} cy={by} r={lod ? 4 : 3.2} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.3} />
+          ))}
+          <Plate d={coatL} fill={GREY.fill} w={w} off={off} ht={grey} htOpacity={GREY.htOpacity} />
+          <Plate d={coatR} fill={GREY.fill} w={w} off={off} ht={grey} htOpacity={GREY.htOpacity} />
+          {/* a row of buttons down each coat edge, a pocket flap, the Légion d'honneur star */}
+          {!lod &&
+            [-196, -170, -144].map((by) => (
+              <g key={by}>
+                <circle cx={-20} cy={by} r={3} fill={ink.outline} />
+                <circle cx={20} cy={by} r={3} fill={ink.outline} />
+              </g>
+            ))}
+          {!lod && <path d="M-56,-104 L-30,-102 M30,-102 L56,-104" stroke={ink.outline} strokeWidth={w * 0.6} strokeLinecap="round" />}
+          <g transform="translate(34,-176)">
+            <path d="M0,-9 L2.6,-3 L9,-3 L4,1.5 L6,8 L0,4 L-6,8 L-4,1.5 L-9,-3 L-2.6,-3Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.35} strokeLinejoin="round" />
+            <rect x={-3} y={-17} width={6} height={8} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.3} />
+          </g>
+          {/* the greatcoat's wide turned collar and the navy tunic collar */}
+          <Plate d="M-48,-210 Q-30,-232 -10,-226 L0,-208 L10,-226 Q30,-232 48,-210 Q34,-200 14,-202 L0,-190 L-14,-202 Q-34,-200 -48,-210Z" fill={GREY.fill} w={w} off={off * 0.6} ht={grey} htOpacity={GREY.htOpacity} />
+          <Neck headY={HEAD[1]} ry={33} collarY={-214} hw={11} w={w} off={off} />
+          <Plate d="M-16,-226 L16,-226 L14,-212 L-14,-212Z" fill={ink.navy} w={w * 0.8} off={off * 0.4} />
+          {/* white cravat */}
+          <Plate d={ell(0, -214, 13, 7)} fill={ink.paper} w={w * 0.7} off={off * 0.4} />
+
+          {/* head */}
+          <g transform={`translate(${HEAD[0]},${HEAD[1]}) rotate(${spec.headTilt})`}>
+            {/* dark side hair */}
+            <g transform="scale(1.12)">
+            <path d="M-34,6 Q-40,-10 -30,-24 L-24,-8Z M33,4 Q38,-10 30,-22 L25,-8Z" fill={ink.outline} />
+            <HeadShape rx={30} ry={33} w={w / 1.12} off={off} />
+            <Face ex={ex} w={w / 1.12} lod={lod} />
+            {/* the forelock curl peeking out under the brim */}
+            <path d="M-4,-26 Q-13,-14 -3,-12 Q5,-12 3,-19 Q1,-16 -3,-17 Q-5,-20 -4,-26Z" fill={ink.outline} stroke={ink.outline} strokeWidth={(w / 1.12) * 0.4} strokeLinejoin="round" />
+            <g transform={`translate(0,${HAT_LIFT})`}>
+              <Bicorne w={w / 1.12} off={off} lod={lod} />
+              {hatRabbit && (
+                <ParentScale.Provider value={screen * 1.12}>
+                  <Rabbit x={-8} y={BICORNE_TOP + 7} scale={0.7} pose="smug" tint="paper" facing="right" />
+                </ParentScale.Provider>
+              )}
+            </g>
+            </g>
+          </g>
+
+          {!backBehind && sleeve(spec.back, shB)}
+          {sleeve(spec.front, shF)}
+          {pose === "handInCoat" && (
+            // the hand slipped inside the waistcoat: a little flap of coat over the cuff
+            <Plate d="M-2,-180 Q14,-176 22,-160 L4,-154 Q-4,-166 -2,-180Z" fill={ink.paper} w={w * 0.8} off={off * 0.4} />
+          )}
+          {pose === "sign" && (
+            // a quill in the writing hand, nib down-forward
+            <g>
+              <path d="M108,-128 Q96,-170 120,-206 Q122,-166 112,-128Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
+              <path d="M110,-126 L104,-112" stroke={ink.outline} strokeWidth={w * 0.6} strokeLinecap="round" />
+            </g>
+          )}
+          {pose === "aghast" && !lod && (
+            <g>
+              <Motion d="M-92,-286 Q-100,-270 -92,-254" w={w} />
+              <Motion d="M96,-290 Q104,-274 96,-258" w={w} />
+            </g>
+          )}
+        </g>
+      </g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/kit/figures/Rabbit.tsx src/kit/figures/Rabbit.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/kit/figures/Rabbit.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Rabbit.tsx	2026-12-07 16:19:22
@@ -0,0 +1,270 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, offFor, Plate, strokeFor, useScreenScale } from "./shared";
+import { dirOf, Facing } from "./napoleonic";
+
+/**
+ * Ep 6: a rabbit, side view, facing +x. Long ears, a round paper cotton tail, a long hind foot.
+ * Scale 1 = about 110 px tall sitting (ear tips), about 100 px nose-to-tail. Built to read down to 0.2.
+ * Rabbits are never harmed: no pose here falls, flinches or gets hit.
+ */
+
+export type RabbitPose = "sit" | "hop" | "run" | "climb" | "smug";
+export type RabbitTint = "khaki" | "paper";
+
+export type RabbitProps = {
+  /** Ground point under the rabbit's middle (for "climb": the hind feet, on whatever it climbs). */
+  x: number;
+  y: number;
+  scale?: number;
+  facing?: Facing;
+  pose?: RabbitPose;
+  /** 0..1 loop phase. hop/run: one full hop (take-off → air → landing), e.g. hop (f/14)%1, run (f/10)%1. sit/smug: ear twitch. climb: paw reach. */
+  phase?: number;
+  tint?: RabbitTint;
+  /** Swarm mode: single-path shapes (no off-register plate), no whiskers. Used by RabbitSwarm. */
+  lite?: boolean;
+};
+
+const ear = (len: number, wid: number) => `M${-wid},0 Q${-wid * 1.5},${-len * 0.6} 0,${-len} Q${wid * 1.5},${-len * 0.6} ${wid},0Z`;
+
+type Geo = {
+  /** whole-body rotation (deg, about the body centre) */
+  rot: number;
+  lift: number;
+  bodyRx: number;
+  bodyRy: number;
+  headX: number;
+  headY: number;
+  earDeg: number;
+  earLen: number;
+  hindFoot: [number, number, number]; // x, y, rotation
+  frontPaw: [number, number];
+  shadow: boolean;
+};
+
+/** Pose → geometry, all in rabbit-local units (facing right, ground at y = 0, body centre near (0,-30)). */
+const geometry = (pose: RabbitPose, phase: number): Geo => {
+  const p = ((phase % 1) + 1) % 1;
+  if (pose === "hop" || pose === "run") {
+    const run = pose === "run";
+    const s = Math.sin(Math.PI * p); // 0 on the ground, 1 at the top of the hop
+    const k = run ? 0.6 : 1;
+    return {
+      rot: (run ? -12 : -20) * (1 - 2 * p),
+      lift: s * (run ? 22 : 38),
+      bodyRx: 34 + (run ? 16 : 10) * s,
+      bodyRy: 27 - (run ? 7 : 5) * s,
+      headX: 30 + (run ? 12 : 8) * s,
+      headY: -48 + (run ? 8 : 4) * s,
+      earDeg: run ? -62 : -18 - 20 * s * k,
+      earLen: 44,
+      hindFoot: [-20 - (run ? 26 : 20) * s, -4 - 8 * s, (run ? 34 : 28) * s],
+      frontPaw: [24 + (run ? 26 : 16) * s, -4 - 10 * s],
+      shadow: true,
+    };
+  }
+  if (pose === "climb") {
+    const r = Math.sin(Math.PI * 2 * p);
+    return {
+      rot: 0,
+      lift: 0,
+      bodyRx: 40,
+      bodyRy: 24,
+      headX: 38,
+      headY: -40,
+      earDeg: 40 + r * 6,
+      earLen: 44,
+      hindFoot: [-18, -4, 60],
+      frontPaw: [48 + r * 6, -22 - r * 4],
+      shadow: false,
+    };
+  }
+  // sit / smug: a loaf with the head up
+  const tw = Math.sin(Math.PI * 2 * p) * (pose === "smug" ? 2 : 5);
+  return {
+    rot: 0,
+    lift: 0,
+    bodyRx: pose === "smug" ? 34 : 33,
+    bodyRy: pose === "smug" ? 30 : 28,
+    headX: pose === "smug" ? 24 : 26,
+    headY: pose === "smug" ? -64 : -58,
+    earDeg: (pose === "smug" ? -26 : -10) + tw,
+    earLen: pose === "smug" ? 40 : 46,
+    hindFoot: [-6, -4, 0],
+    frontPaw: [22, -5],
+    shadow: true,
+  };
+};
+
+export const Rabbit: React.FC<RabbitProps> = ({ x, y, scale = 1, facing = "right", pose = "sit", phase = 0, tint = "khaki", lite }) => {
+  const screen = useScreenScale(scale);
+  const w = lite ? Math.max(1.5, 3.8 * Math.sqrt(screen)) / Math.abs(scale) : strokeFor(screen, Math.abs(scale));
+  const off = lite ? 0 : offFor(screen, Math.abs(scale));
+  const lod = lite || screen < 0.4;
+  const dir = dirOf(facing);
+  const g = geometry(pose, phase);
+  const fur = tint === "khaki" ? ink.khaki : ink.paper;
+  const furHt = tint === "khaki" ? "ht-khaki" : undefined;
+  const k = ink.outline;
+
+  // one shape: a plate (hero) or a single filled+stroked path (swarm)
+  const sh = (d: string, fill: string, ww = 1, ht?: string, htO = 0.5) =>
+    lite ? (
+      <path d={d} fill={fill} stroke={k} strokeWidth={w * ww} strokeLinejoin="round" />
+    ) : (
+      <Plate d={d} fill={fill} w={w * ww} off={off} ht={ht} htOpacity={htO} />
+    );
+
+  const cx = 0;
+  const cy = -30;
+  const earBase: [number, number] = [g.headX - 6, g.headY - 10];
+  const smug = pose === "smug";
+  const climb = pose === "climb";
+
+  const body = (
+    <g>
+      {/* far ear (darker), hind foot, body + haunch, tail, head, near ear */}
+      <g transform={`translate(${fmt(earBase[0] - 7)},${fmt(earBase[1] + 2)}) rotate(${fmt(g.earDeg - 14)})`}>
+        {sh(ear(g.earLen * 0.94, lite ? 9 : 7), fur, 0.9)}
+        <path d={ear(g.earLen * 0.94, lite ? 9 : 7)} fill={k} opacity={0.28} />
+      </g>
+      <g transform={`translate(${fmt(g.hindFoot[0])},${fmt(g.hindFoot[1])}) rotate(${fmt(g.hindFoot[2])})`}>{sh(ell(0, 0, 21, 6), fur, 0.85)}</g>
+      {sh(ell(cx, cy, g.bodyRx, g.bodyRy), fur, 1, furHt, 0.35)}
+      {/* haunch line */}
+      {!lod && <path d={`M${fmt(-g.bodyRx * 0.55)},${fmt(cy + g.bodyRy * 0.6)} Q${fmt(-g.bodyRx * 0.1)},${fmt(cy - g.bodyRy * 0.4)} ${fmt(g.bodyRx * 0.15)},${fmt(cy + g.bodyRy * 0.85)}`} stroke={k} strokeWidth={w * 0.45} fill="none" strokeLinecap="round" />}
+      {/* cotton tail: always paper */}
+      {sh(ell(-g.bodyRx - 2, cy - 4, 11, 11), ink.paper, 0.9)}
+      {/* front paw */}
+      {sh(ell(g.frontPaw[0], g.frontPaw[1], 8, 5.5), fur, 0.8)}
+      {/* head */}
+      {sh(ell(g.headX, g.headY, 19, 16.5), fur, 1, furHt, 0.3)}
+      {/* near ear with a pink (brick, low opacity) inside */}
+      <g transform={`translate(${fmt(earBase[0])},${fmt(earBase[1])}) rotate(${fmt(g.earDeg)})`}>
+        {sh(ear(g.earLen, lite ? 10 : 8), fur, 1)}
+        <path d={ear(g.earLen * 0.72, 4)} transform={`translate(0,${fmt(-g.earLen * 0.1)})`} fill={ink.brick} opacity={0.38} />
+      </g>
+      {/* face: eye, nose, mouth, whiskers */}
+      {smug ? (
+        <>
+          <path d={`M${fmt(g.headX + 1)},${fmt(g.headY - 2)} Q${fmt(g.headX + 7)},${fmt(g.headY - 6)} ${fmt(g.headX + 12)},${fmt(g.headY - 2)}`} stroke={k} strokeWidth={w * 0.8} fill="none" strokeLinecap="round" />
+          <path d={`M${fmt(g.headX + 1)},${fmt(g.headY - 1)} L${fmt(g.headX + 12)},${fmt(g.headY - 1)}`} stroke={k} strokeWidth={w * 0.5} strokeLinecap="round" />
+          <path d={`M${fmt(g.headX + 8)},${fmt(g.headY + 9)} Q${fmt(g.headX + 13)},${fmt(g.headY + 12)} ${fmt(g.headX + 17)},${fmt(g.headY + 6)}`} stroke={k} strokeWidth={w * 0.55} fill="none" strokeLinecap="round" />
+        </>
+      ) : (
+        <>
+          <circle cx={fmt(g.headX + 7)} cy={fmt(g.headY - 3)} r={lod ? 4 : 3.6} fill={k} />
+          {!lod && <circle cx={fmt(g.headX + 8.2)} cy={fmt(g.headY - 4.4)} r={1.2} fill={ink.paper} />}
+        </>
+      )}
+      <circle cx={fmt(g.headX + 18)} cy={fmt(g.headY + 2)} r={lod ? 3.4 : 3} fill={ink.brick} stroke={k} strokeWidth={w * 0.3} />
+      {!lod && (
+        <path
+          d={`M${fmt(g.headX + 14)},${fmt(g.headY + 5)} L${fmt(g.headX + 32)},${fmt(g.headY + 1)} M${fmt(g.headX + 14)},${fmt(g.headY + 7)} L${fmt(g.headX + 31)},${fmt(g.headY + 9)}`}
+          stroke={k}
+          strokeWidth={w * 0.3}
+          strokeLinecap="round"
+          opacity={0.75}
+        />
+      )}
+    </g>
+  );
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {g.shadow && !lite && <path d={ell(0, 0, Math.max(14, 36 - g.lift * 0.5), 5)} fill={k} opacity={0.18} />}
+      {pose === "run" && !lod && (
+        <path d={`M-62,${fmt(-38 - g.lift)} L-84,${fmt(-38 - g.lift)} M-60,${fmt(-24 - g.lift)} L-90,${fmt(-24 - g.lift)}`} stroke={k} strokeWidth={w * 0.6} strokeLinecap="round" />
+      )}
+      {climb ? (
+        // nose to the sky, hind feet planted: the whole body tipped up about the feet
+        <g transform="translate(0,-18) rotate(-72 -18 -4)">{body}</g>
+      ) : (
+        <g transform={`translate(0,${fmt(-g.lift)}) rotate(${fmt(g.rot)} ${cx} ${cy})`}>{body}</g>
+      )}
+    </g>
+  );
+};
+
+/** Deterministic PRNG (mulberry32). */
+const rng = (seed: number) => {
+  let a = seed >>> 0;
+  return () => {
+    a = (a + 0x6d2b79f5) >>> 0;
+    let t = a;
+    t = Math.imul(t ^ (t >>> 15), t | 1);
+    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
+    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
+  };
+};
+
+export type RabbitSwarmProps = {
+  /** Centre of the swarm band's front (nearest) edge, on the ground. */
+  x: number;
+  y: number;
+  /** Band width in px; rabbits wrap around inside it as they flow. */
+  width: number;
+  /** Band depth in px: back-row rabbits sit up to `depth` px higher and smaller. */
+  depth: number;
+  count: number;
+  /** Travel, in band widths (free-running; e.g. frame / 30 * 0.25). Also drives each rabbit's hop cycle. */
+  progress: number;
+  seed: number;
+  /** Which way the tide flows. Default "right". */
+  facing?: Facing;
+  /** Front-row rabbit scale. Default 0.5. */
+  rabbitScale?: number;
+  /** Hops per band width travelled. Default 7. */
+  hopRate?: number;
+  /** Wrap rabbits around inside the band (an endless tide). false: they travel on past the band edge. Default true. */
+  wrap?: boolean;
+};
+
+/**
+ * A deterministic crowd of hopping rabbits flowing one way. Each rabbit has its own seeded lane, speed, hop phase offset,
+ * tint (mostly khaki, some paper) and gait (hop or run), so the swarm never hops in unison. Cheap "lite" shapes per rabbit.
+ */
+export const RabbitSwarm: React.FC<RabbitSwarmProps> = ({
+  x,
+  y,
+  width,
+  depth,
+  count,
+  progress,
+  seed,
+  facing = "right",
+  rabbitScale = 0.5,
+  hopRate = 7,
+  wrap = true,
+}) => {
+  const dir = dirOf(facing);
+  const rabbits = React.useMemo(() => {
+    const r = rng(seed * 9973 + 17);
+    return Array.from({ length: count }, (_, i) => ({
+      i,
+      u: (i + 0.15 + r() * 0.7) / count,
+      v: Math.pow(r(), 0.85),
+      speed: 0.8 + r() * 0.4,
+      off: r(),
+      khaki: r() < 0.72,
+      run: r() < 0.25,
+      jitter: r(),
+    })).sort((a, b) => b.v - a.v);
+  }, [count, seed]);
+  return (
+    <g>
+      {rabbits.map((b) => {
+        const travel = progress * b.speed;
+        let u = b.u + travel;
+        if (wrap) u = ((u % 1) + 1) % 1;
+        const px = x + dir * (u - 0.5) * width;
+        const py = y - b.v * depth;
+        const s = rabbitScale * (1 - 0.45 * b.v) * (0.9 + b.jitter * 0.2);
+        const phase = (((progress * hopRate * b.speed + b.off) % 1) + 1) % 1;
+        return (
+          <Rabbit key={b.i} x={px} y={py} scale={s} facing={facing} pose={b.run ? "run" : "hop"} phase={phase} tint={b.khaki ? "khaki" : "paper"} lite />
+        );
+      })}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base1/src/kit/figures/napoleonic.tsx src/kit/figures/napoleonic.tsx
--- docs/superpowers/sdd-ep06/snap/base1/src/kit/figures/napoleonic.tsx	1970-01-01 08:00:00
+++ src/kit/figures/napoleonic.tsx	2026-12-07 16:11:22
@@ -0,0 +1,132 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, Limb, Plate, Pt } from "./shared";
+import { Hand, HandShape, lerp } from "./human";
+import { P, shoePath } from "./medieval";
+
+/**
+ * Drawing helpers shared by the Ep 6 Napoleonic figures (Napoleon, Berthier, Hunter, Coachman, Farmer).
+ * Built on shared.tsx / human.tsx / medieval.tsx; nothing here is used by the Ep 1–5 figures.
+ */
+
+/** The kit's facing convention is "left" | "right"; the Ep 6 figures also accept 1 | -1. */
+export type Facing = "left" | "right" | 1 | -1;
+export const dirOf = (f: Facing | undefined): 1 | -1 => (f === "left" || f === -1 ? -1 : 1);
+
+/** "Grey" greatcoat cloth: paper overprinted with a fine navy halftone (ink-only grey). Figures register their own fine pattern id. */
+export const GREY = { fill: ink.paper, htOpacity: 1 } as const;
+
+/** Breeches thigh (hip → knee) and a tall black riding boot from just above the knee to the foot. */
+export const BootLeg: React.FC<{
+  hip: Pt;
+  knee: Pt;
+  ankle: Pt;
+  toe: number;
+  footDeg?: number;
+  width: number;
+  breeches?: string;
+  boot?: string;
+  w: number;
+  off: number;
+  /** Turned-down boot top in this colour (e.g. khaki for a hunter); none by default. */
+  cuff?: string;
+}> = ({ hip, knee, ankle, toe, footDeg = 0, width, breeches = ink.paper, boot = ink.outline, w, off, cuff }) => {
+  const top = lerp(hip, knee, 0.78);
+  return (
+    <g>
+      <Limb d={`M${P(hip)} L${P(knee)}`} width={width} color={breeches} w={w} off={off} />
+      <Limb d={`M${P(top)} L${P(knee)} L${P(ankle)}`} width={width + 3} color={boot} w={w} off={0} />
+      {cuff && <Limb d={`M${P(top)} L${P(lerp(top, knee, 0.55))}`} width={width + 6} color={cuff} w={w * 0.8} off={off * 0.5} />}
+      {/* a paper shine down the boot shaft */}
+      <path d={`M${P(lerp(knee, ankle, 0.15))} L${P(lerp(knee, ankle, 0.7))}`} transform={`translate(${fmt(toe * width * 0.22)},0)`} stroke={ink.paper} strokeWidth={2.4} opacity={0.4} strokeLinecap="round" />
+      <g transform={`translate(${P(ankle)}) rotate(${fmt(footDeg * toe)})`}>
+        <Plate d={shoePath(toe)} fill={boot} w={w * 0.8} off={0} />
+      </g>
+    </g>
+  );
+};
+
+/** A coat sleeve (shoulder → elbow → wrist) with a cuff, then the hand. `hand: null` hides the hand (tucked away). */
+export const Sleeve: React.FC<{
+  sh: Pt;
+  elbow: Pt;
+  hand: Pt;
+  shape?: HandShape | null;
+  handDeg?: number;
+  width: number;
+  color: string;
+  ht?: string;
+  htOpacity?: number;
+  cuff?: string;
+  w: number;
+  off: number;
+  handR?: number;
+  glove?: string;
+}> = ({ sh, elbow, hand, shape = "fist", handDeg, width, color, ht, htOpacity = 0.9, cuff, w, off, handR = 11, glove }) => {
+  const wrist = lerp(elbow, hand, 0.74);
+  const cuffEnd = lerp(elbow, hand, shape ? 0.86 : 1);
+  const deg = handDeg ?? (Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]) * 180) / Math.PI;
+  return (
+    <g>
+      <Limb d={`M${P(sh)} L${P(elbow)} L${P(shape ? wrist : hand)}`} width={width} color={color} w={w} off={off} ht={ht} htOpacity={htOpacity} />
+      {cuff && shape && <Limb d={`M${P(wrist)} L${P(cuffEnd)}`} width={width * 0.9} color={cuff} w={w * 0.8} off={off * 0.5} />}
+      {shape && <Hand at={hand} deg={deg} shape={shape} w={w} off={off} r={handR} color={glove} />}
+    </g>
+  );
+};
+
+/**
+ * A bicorne worn broadside (points to the sides), in head-local units for a head of about 30 × 34.
+ * Brim edge sits at about y = -18 in the middle, the crown tops out at y ≈ -64 (BICORNE_TOP).
+ */
+export const BICORNE_TOP = -64;
+export const Bicorne: React.FC<{ w: number; off: number; lod: boolean; plume?: boolean; cockade?: boolean }> = ({ w, off, lod, plume, cockade = true }) => {
+  const hat = "M-78,-6 Q-40,-22 0,-20 Q40,-22 78,-6 Q66,-36 34,-52 Q0,-68 -34,-52 Q-66,-36 -78,-6Z";
+  return (
+    <g>
+      {plume && (
+        <path
+          d="M-74,-12 Q-70,-30 -56,-38 Q-50,-50 -34,-54 Q-24,-66 -6,-64 Q8,-72 22,-62 Q40,-62 48,-50 Q64,-46 66,-32 Q78,-24 76,-10 Q56,-36 0,-50 Q-56,-36 -74,-12Z"
+          fill={ink.paper}
+          stroke={ink.outline}
+          strokeWidth={w * 0.8}
+          strokeLinejoin="round"
+          transform="translate(0,-6)"
+        />
+      )}
+      <Plate d={hat} fill={ink.outline} w={w} off={0} />
+      {/* felt sheen along the crown, and the brim binding */}
+      <path d="M-56,-24 Q-30,-46 0,-53 Q30,-46 56,-24" stroke={ink.navy2} strokeWidth={w * 0.45} fill="none" strokeLinecap="round" opacity={0.75} />
+      {!lod && <path d="M-70,-9 Q-36,-22 0,-21 Q36,-22 70,-9" stroke={ink.navy2} strokeWidth={w * 0.5} fill="none" opacity={0.7} />}
+      {cockade && (
+        <g transform="translate(40,-34)">
+          {/* gold loop (ganse) over a tricolour cockade */}
+          <circle r={12} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.5} />
+          <circle r={8} fill={ink.paper} />
+          <circle r={4} fill={ink.brick} />
+          <path d="M0,-12 L0,10" stroke={ink.mustard} strokeWidth={4.5} strokeLinecap="round" />
+        </g>
+      )}
+      {plume && !lod && (
+        <path d="M-48,-44 Q-40,-56 -26,-56 M-4,-68 Q6,-74 18,-66 M38,-58 Q50,-54 56,-44" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" opacity={0.6} />
+      )}
+    </g>
+  );
+};
+
+/** A musket from `butt` to `muzzle` (khaki stock, dark barrel, a brass band). Always drawn upright or shouldered. */
+export const Musket: React.FC<{ butt: Pt; muzzle: Pt; w: number; off: number; lod: boolean }> = ({ butt, muzzle, w, off, lod }) => {
+  const stockEnd = lerp(butt, muzzle, 0.62);
+  const lock = lerp(butt, muzzle, 0.3);
+  return (
+    <g>
+      <Limb d={`M${P(lerp(butt, muzzle, 0.5))} L${P(muzzle)}`} width={5} color={ink.outline} w={w * 0.6} off={0} />
+      <Limb d={`M${P(butt)} L${P(stockEnd)}`} width={10} color={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.5} />
+      <Limb d={`M${P(butt)} L${P(lerp(butt, muzzle, 0.08))}`} width={14} color={ink.khaki} w={w * 0.8} off={off * 0.5} />
+      {[0.42, 0.58].map((t) => (
+        <circle key={t} cx={fmt(lerp(butt, muzzle, t)[0])} cy={fmt(lerp(butt, muzzle, t)[1])} r={5.5} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} />
+      ))}
+      {!lod && <circle cx={fmt(lock[0])} cy={fmt(lock[1])} r={4} fill={ink.outline} />}
+    </g>
+  );
+};
--- docs/superpowers/sdd-ep06/snap/base1/package.json	2026-12-07 16:03:38
+++ package.json	2026-12-07 16:10:01
@@ -13,6 +13,7 @@
     "still:cast03": "remotion still src/index.ts CastSheetEp03 docs/screenshots/cast-sheet-ep03.png",
     "still:cast04": "remotion still src/index.ts CastSheetEp04 docs/screenshots/cast-sheet-ep04.png",
     "still:cast05": "remotion still src/index.ts CastSheetEp05 docs/screenshots/cast-sheet-ep05.png",
+    "still:cast06": "remotion still src/index.ts CastSheetEp06 docs/screenshots/cast-sheet-ep06.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
```
