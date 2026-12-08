# Task 3 review package (diff vs snap/base3; src/longform excluded — separate longform project, not this task)
```diff
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/Root.tsx	2026-12-07 23:01:30
+++ src/Root.tsx	2026-12-07 23:06:52
@@ -27,6 +27,8 @@
 import { timeline as ep07Timeline } from "./episodes/ep07/timeline";
 import { Ep08 } from "./episodes/ep08/Ep08";
 import { timeline as ep08Timeline } from "./episodes/ep08/timeline";
+import { Ep09 } from "./episodes/ep09/Ep09";
+import { timeline as ep09Timeline } from "./episodes/ep09/timeline";
 
 export const RemotionRoot: React.FC = () => {
   return (
@@ -105,6 +107,14 @@
         fps={ep08Timeline.fps}
         width={ep08Timeline.width}
         height={ep08Timeline.height}
+      />
+      <Composition
+        id="Ep09"
+        component={Ep09}
+        durationInFrames={ep09Timeline.totalFrames}
+        fps={ep09Timeline.fps}
+        width={ep09Timeline.width}
+        height={ep09Timeline.height}
       />
     </>
   );
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/Ep08.tsx src/episodes/ep08/Ep08.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/Ep08.tsx	2026-12-07 23:01:30
+++ src/episodes/ep08/Ep08.tsx	2026-12-07 23:13:15
@@ -10,6 +10,9 @@
 import { Beat04Bang } from "./scenes/Beat04Bang";
 import { Beat05Offer } from "./scenes/Beat05Offer";
 import { Beat06Landing } from "./scenes/Beat06Landing";
+import { Beat07Escalate } from "./scenes/Beat07Escalate";
+import { Beat08Admiral } from "./scenes/Beat08Admiral";
+import { Beat09TwelveYears } from "./scenes/Beat09TwelveYears";
 import { placeholderBeat } from "./scenes/parts/Placeholder";
 
 const SCENES: Record<number, React.FC<BeatProps>> = {
@@ -19,9 +22,9 @@
   4: Beat04Bang,
   5: Beat05Offer,
   6: Beat06Landing,
-  7: placeholderBeat(7),
-  8: placeholderBeat(8),
-  9: placeholderBeat(9),
+  7: Beat07Escalate,
+  8: Beat08Admiral,
+  9: Beat09TwelveYears,
   10: placeholderBeat(10),
   11: placeholderBeat(11),
 };
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/Beat03Potatoes.tsx src/episodes/ep08/scenes/Beat03Potatoes.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/Beat03Potatoes.tsx	2026-12-07 23:01:30
+++ src/episodes/ep08/scenes/Beat03Potatoes.tsx	2026-12-07 23:04:30
@@ -11,10 +11,13 @@
 import { Treeline } from "../../ep06/scenes/parts/Meadow";
 import { FlyingPotatoes, Ground } from "./parts/Island";
 
-const HORIZON = 820;
-const GROUND = 920;
+const HORIZON = 700;
+const GROUND = 800;
 const FRONT = 1300;
-const PIG = { x: 700, y: 1250, s: 2.0 } as const;
+const PIG = { x: 690, y: 1225, s: 2.0 } as const;
+/** Chew rhythm: each CHEW-frame cycle the pig dips for a BITE-frame munch, then stays head-up, eyes open, smiling. */
+const CHEW = 22;
+const BITE = 8;
 
 /** Little brick anger ticks over a head at (x, y), pulsing from `at`. */
 const AngerTicks: React.FC<{ x: number; y: number; f: number; at: number }> = ({ x, y, f, at }) => {
@@ -46,6 +49,7 @@
   const hop = f >= oink && f < oink + 14 ? Math.sin(((f - oink) / 14) * Math.PI) * 26 : 0;
   const pigX = PIG.x;
   const pigY = PIG.y;
+  const biting = f % CHEW < BITE;
   return (
     <Paper>
       <PushIn frame={f} duration={durationInFrames} origin={[540, 1150]}>
@@ -65,11 +69,14 @@
             <Farmer x={200} y={FRONT} scale={1.95} facing="right" pose="glare" />
             <AngerTicks x={235} y={FRONT - 610} f={f} at={oink + 4} />
             <g transform={`translate(0,${-hop})`}>
-              <Pig x={pigX} y={pigY} scale={PIG.s} facing="left" pose="munch" phase={(f / 18) % 1} />
+              {/* munch tilts the body ~5° nose-down: counter-rotate about the hips so it stays level */}
+              <g transform={biting ? `rotate(5,${pigX},${pigY})` : undefined}>
+                <Pig x={pigX} y={pigY} scale={PIG.s} facing="left" pose={biting ? "munch" : "stand"} phase={(f / 18) % 1} />
+              </g>
               <FlyingPotatoes x={pigX - 210} y={pigY - 60} f={f} dir={-1} n={4} scale={1.3} />
             </g>
-            {/* a low front row only at the pig's hind end, so the whole pig still reads */}
-            <PotatoPatch x={1010} y={FRONT + 10} scale={1.5} rustle={0.35 + (hop ? 0.5 : 0)} phase={(f / 40) % 1} />
+            {/* a low front row off to the right, clear of the pig, so its whole body reads */}
+            <PotatoPatch x={1150} y={FRONT + 30} scale={1.5} rustle={0.35 + (hop ? 0.5 : 0)} phase={(f / 40) % 1} />
           </g>
         </Layer>
       </PushIn>
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/Beat04Bang.tsx src/episodes/ep08/scenes/Beat04Bang.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/Beat04Bang.tsx	2026-12-07 23:01:30
+++ src/episodes/ep08/scenes/Beat04Bang.tsx	2026-12-07 23:04:30
@@ -72,7 +72,7 @@
             <PotatoPatch x={960} y={1050} scale={2.2} rustle={rustle * 0.6} phase={(f / 9 + 0.3) % 1} />
             <defs>
               <clipPath id="b4-tail">
-                <circle cx={tcx} cy={tcy} r={34 * TAIL_PIG.s} />
+                <circle cx={tcx} cy={tcy} r={26 * TAIL_PIG.s} />
               </clipPath>
             </defs>
             <g clipPath="url(#b4-tail)">
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/Beat06Landing.tsx src/episodes/ep08/scenes/Beat06Landing.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/Beat06Landing.tsx	2026-12-07 23:01:30
+++ src/episodes/ep08/scenes/Beat06Landing.tsx	2026-12-07 23:04:30
@@ -12,7 +12,7 @@
 import { Treeline } from "../../ep06/scenes/parts/Meadow";
 import { Beach, Sea, SeaDefs, SideTag } from "./parts/Island";
 
-const HORIZON = 960;
+const HORIZON = 840;
 const SHORE = 1440;
 const BEACH_TOP = 1250;
 const PAN = 900; // world px the camera travels right, from the beach to the open water
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/Beat07Escalate.tsx src/episodes/ep08/scenes/Beat07Escalate.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/Beat07Escalate.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat07Escalate.tsx	2026-12-07 23:12:03
@@ -0,0 +1,99 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Cannon, Tent } from "../../../kit/figures/PigWarProps";
+import { Soldier1859 } from "../../../kit/figures/Soldier1859";
+import { Warship } from "../../../kit/figures/Warship";
+import { BeatProps, segLocal } from "../timeline";
+import { enter, Layer, PushIn, SkyBands, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { ImpactTicks } from "../../ep03/scenes/parts/Props";
+import { Treeline } from "../../ep06/scenes/parts/Meadow";
+import { Ground, Sea, SeaDefs } from "./parts/Island";
+import { TallyTag } from "./parts/Escalate";
+
+const HORIZON = 560;
+const LAND = 900;
+
+/**
+ * The fleet, far to near. The first three are already anchored (carried over from beat 6); ships 4 and 5
+ * pop in on "five warships". `d` = frames after the "five warships" cue (null = there from the start).
+ */
+const SHIPS = [
+  { x: 820, y: 640, s: 0.3, d: null },
+  { x: 260, y: 660, s: 0.32, d: 6 },
+  { x: 560, y: 720, s: 0.4, d: null },
+  { x: 180, y: 800, s: 0.44, d: null },
+  { x: 760, y: 840, s: 0.5, d: 0 },
+] as const;
+
+/** The US camp on the near shore: tents and guns pop up one by one, back row first. `d` = frames after "troops". */
+const CAMP = [
+  { kind: "tent", x: 120, y: 1045, s: 0.48, d: -14 },
+  { kind: "tent", x: 360, y: 1040, s: 0.48, d: 0 },
+  { kind: "tent", x: 610, y: 1045, s: 0.48, d: 6 },
+  { kind: "tent", x: 850, y: 1040, s: 0.48, d: 12 },
+  { kind: "tent", x: 220, y: 1170, s: 0.6, d: 18 },
+  { kind: "cannon", x: 500, y: 1165, s: 0.6, d: 24 },
+  { kind: "tent", x: 780, y: 1175, s: 0.6, d: 30 },
+] as const;
+
+/** Rank of US infantry in the foreground, popping in after the tents. */
+const RANK = [110, 290, 470, 650, 830];
+
+/**
+ * Beat 7, the escalation montage. Far: the Royal Navy squadron on the sound grows from three to five ships.
+ * Near: the US camp sprouts tents, a gun and a rank of infantry. Two tally tags tick up, hedged with a "?":
+ * "461 TROOPS?" over the camp on "hundreds of troops", "~2,000 MEN?" over the fleet on "two thousand men".
+ */
+export const Beat07Escalate: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const troops = segLocal(7, 1) + 2; // "hundreds of troops ..."
+  const fiveShips = segLocal(7, 1) + 38; // "... faced five warships ..."
+  const men = segLocal(7, 1) + 80; // "... and some two thousand men."
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 900]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <SeaDefs />
+          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
+          <SkyBands y0={150} y1={HORIZON} opacity={0.5} />
+          <Treeline y={HORIZON + 4} seed={21} size={30} x0={-200} x1={1300} />
+          <Sea y0={HORIZON} y1={LAND + 40} t={f} seed={5} />
+          {SHIPS.map((s, i) => {
+            const at = s.d === null ? -100 : fiveShips + s.d;
+            const p = s.d === null ? 1 : enter(f, at, 10, 200);
+            if (p <= 0.01) return null;
+            return (
+              <g key={i}>
+                <Warship x={s.x} y={s.y} scale={s.s * p} facing="left" bob={((f + i * 17) / 60) % 1} />
+                <ImpactTicks x={s.x} y={s.y - 200 * s.s} f={f - at} r={70} />
+              </g>
+            );
+          })}
+          <Ground y={LAND} />
+          {CAMP.map((c, i) => {
+            const at = troops + c.d;
+            const p = c.d < 0 ? 1 : enter(f, at, 10, 220);
+            if (p <= 0.01) return null;
+            return c.kind === "tent" ? (
+              <Tent key={i} x={c.x} y={c.y} scale={c.s * p} side="us" facing={i % 2 ? "left" : "right"} />
+            ) : (
+              <Cannon key={i} x={c.x} y={c.y} scale={c.s * p} facing="left" />
+            );
+          })}
+          {RANK.map((x, i) => {
+            const p = enter(f, troops + 34 + i * 4, 10, 220);
+            if (p <= 0.01) return null;
+            return <Soldier1859 key={x} x={x} y={1335} scale={0.62 * p} side="us" facing="right" pose="stand" />;
+          })}
+        </Layer>
+      </PushIn>
+      <Layer>
+        <TallyTag f={f} at={men} len={34} to={2000} prefix="~" suffix=" MEN?" x={600} y={330} color={ink.brick} rotateDeg={3} />
+        <TallyTag f={f} at={troops} len={34} to={461} suffix=" TROOPS?" x={320} y={880} color={ink.navy} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/Beat08Admiral.tsx src/episodes/ep08/scenes/Beat08Admiral.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/Beat08Admiral.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat08Admiral.tsx	2026-12-07 23:12:23
@@ -0,0 +1,70 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Cannon, Tent } from "../../../kit/figures/PigWarProps";
+import { Admiral, Soldier1859 } from "../../../kit/figures/Soldier1859";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { Layer, PushIn, SkyBands, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
+import { Puff } from "../../ep03/scenes/parts/Props";
+import { Treeline } from "../../ep06/scenes/parts/Meadow";
+import { Sea, SeaDefs, SideTag } from "./parts/Island";
+import { Deck, DeckRail, Linstock } from "./parts/Escalate";
+
+const HORIZON = 780;
+const RAIL = 960;
+const DECK = 1090;
+const ADM = { x: 220, y: 1300, s: 1.7 } as const;
+const GUNNER = { x: 720, y: 1250, s: 1.2 } as const;
+const GUN = { x: 560, y: 1350, s: 1.45 } as const;
+
+/**
+ * Beat 8. On the frigate's quarterdeck: Rear Admiral Baynes peers through his telescope at the far shore
+ * (where the little US camp sits), lowers it on "refused to fire", and on "He wasn't starting a war over a
+ * pig" slowly shakes his head. Beside the run-out gun a Royal Marine gunner tends the lit linstock; as the
+ * line ends he gently blows the match out and a curl of smoke drifts up. Nothing fires.
+ */
+export const Beat08Admiral: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const refused = segLocal(8, 0) + 36; // "... refused to fire."
+  const wasnt = segLocal(8, 1); // "He wasn't starting a war over a pig."
+  const blow = wasnt + 34;
+  const pose = f < refused ? "telescope" : f < wasnt - 6 ? "lower" : f < wasnt + 52 ? "shakeHead" : "lower";
+  const lit = 1 - smooth(ramp(f, blow + 4, blow + 12));
+  // the gunner leans in a touch to blow
+  const lean = Math.sin(smooth(ramp(f, blow - 8, blow + 26)) * Math.PI) * 5;
+  const headX = GUNNER.x - 20 * GUNNER.s;
+  const headY = GUNNER.y - 270 * GUNNER.s;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[ADM.x + 100, 900]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <SeaDefs />
+          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
+          <SkyBands y0={150} y1={HORIZON} opacity={0.5} />
+          <Sun cx={760} cy={470} r={86} />
+          {/* the far shore of San Juan Island, with the small US camp the guns are trained on */}
+          <Treeline y={HORIZON + 4} seed={14} size={26} x0={420} x1={1300} />
+          <path d={`M400,${HORIZON + 6} Q520,${HORIZON - 18} 700,${HORIZON - 10} L1300,${HORIZON - 12} L1300,${HORIZON + 6}Z`} fill={ink.khaki} stroke={ink.outline} strokeWidth={4} />
+          {[620, 720, 820].map((x) => (
+            <Tent key={x} x={x} y={HORIZON - 6} scale={0.16} side="us" />
+          ))}
+          <Sea y0={HORIZON} y1={RAIL + 40} t={f} seed={8} />
+          <DeckRail railY={RAIL} />
+          <Deck y={DECK} />
+          <Admiral x={ADM.x} y={ADM.y} scale={ADM.s} facing="right" pose={pose} phase={((f - wasnt) / 26 + 1) % 1} />
+          <g transform={`rotate(${-lean} ${GUNNER.x} ${GUNNER.y})`}>
+            <Soldier1859 x={GUNNER.x} y={GUNNER.y} scale={GUNNER.s} side="british" facing="left" pose="stand" />
+          </g>
+          <Linstock x0={GUNNER.x - 80} y0={GUNNER.y} x1={GUNNER.x - 120} y1={headY + 90} lit={lit} f={f} />
+          <Puff x={headX - 30} y={headY + 20} f={f - blow} dir={-1} />
+          <Cannon x={GUN.x} y={GUN.y} scale={GUN.s} facing="right" />
+        </Layer>
+      </PushIn>
+      <Layer>
+        <SideTag x={330} y={250} text="REAR ADM. BAYNES" color={ink.brick} opacity={smooth(ramp(f, 6, 14))} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/Beat09TwelveYears.tsx src/episodes/ep08/scenes/Beat09TwelveYears.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/Beat09TwelveYears.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat09TwelveYears.tsx	2026-12-07 23:13:15
@@ -0,0 +1,74 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { CampTable, Tent } from "../../../kit/figures/PigWarProps";
+import { Soldier1859 } from "../../../kit/figures/Soldier1859";
+import { BeatProps, ramp, segEndLocal, segLocal, sfxLocal, smooth } from "../timeline";
+import { Layer, PushIn, SkyBands, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { ImpactTicks } from "../../ep03/scenes/parts/Props";
+import { Treeline } from "../../ep06/scenes/parts/Meadow";
+import { Ground } from "./parts/Island";
+import { Bunting, YearCalendar } from "./parts/Years";
+
+const HORIZON = 820;
+const TABLE = { x: 475, y: 1250, s: 1.05 } as const;
+const US = { x: 190, y: 1320, s: 1.15 } as const;
+const GB = { x: 760, y: 1320, s: 1.15 } as const;
+const FROM = 1860;
+const TO = 1872;
+
+/**
+ * Beat 9. The two camps side by side, a US wedge tent left and a British bell tent right. A wall calendar
+ * hangs above them; on "for twelve years" its pages fly from 1860 to 1872. On "mostly got along" a US
+ * infantryman and a Royal Marine raise their mugs at a shared camp table and clink on the toast sfx; on
+ * "sharing holidays and sports" bunting unrolls between the tents, a cricket bat and a baseball bat lie crossed
+ * on the table, and two more soldiers play behind (a baseball swing and a cricket drive).
+ */
+export const Beat09TwelveYears: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const twelve = segLocal(9, 1); // "for twelve years."
+  const along = segLocal(9, 2); // "And mostly got along,"
+  const sharing = segLocal(9, 3); // "sharing holidays and sports."
+  const toast = sfxLocal(9, "toast", 135);
+  const flipLen = segEndLocal(9, 1) - twelve;
+  const flips = Array.from({ length: TO - FROM }, (_, i) => twelve + Math.round((i * flipLen) / (TO - FROM)));
+  const lastFlip = flips[flips.length - 1] + 4;
+  const toasting = f >= along - 4;
+  // the two drinkers lean in for the clink, then settle back
+  const clink = Math.sin(smooth(ramp(f, toast - 10, toast + 16)) * Math.PI);
+  const lean = 26 * clink;
+  const players = smooth(ramp(f, sharing + 4, sharing + 14));
+  const swing = ((f - sharing) / 36) % 1;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
+          <SkyBands y0={150} y1={HORIZON} opacity={0.5} />
+          <Treeline y={HORIZON + 4} seed={31} size={34} x0={-200} x1={1300} />
+          <Ground y={HORIZON} />
+          <Bunting x0={160} y0={760} x1={810} y1={748} sag={80} grow={smooth(ramp(f, sharing - 4, sharing + 18))} f={f} />
+          <Tent x={130} y={1010} scale={0.85} side="us" facing="right" />
+          <Tent x={820} y={1010} scale={0.85} side="british" />
+          {players > 0.01 && (
+            <g opacity={players}>
+              <Soldier1859 x={360} y={1040} scale={0.52} side="us" facing="right" pose="play" phase={swing} />
+              <Soldier1859 x={600} y={1040} scale={0.52} side="british" facing="left" pose="play" phase={swing} />
+            </g>
+          )}
+          <CampTable x={TABLE.x} y={TABLE.y} scale={TABLE.s} bats={f >= sharing} mugs={!toasting} />
+          <ImpactTicks x={TABLE.x} y={TABLE.y - 40} f={f - sharing} r={110} />
+          <Soldier1859 x={US.x + lean} y={US.y} scale={US.s} side="us" facing="right" pose={toasting ? "toast" : "stand"} />
+          <Soldier1859 x={GB.x - lean} y={GB.y} scale={GB.s} side="british" facing="left" pose={toasting ? "toast" : "stand"} />
+          <ImpactTicks x={TABLE.x} y={US.y - 300 * US.s} f={f - toast} r={60} />
+        </Layer>
+      </PushIn>
+      <Layer>
+        <YearCalendar x={475} y={250} f={f} from={FROM} to={TO} flips={flips} scale={0.78} />
+        <ImpactTicks x={475} y={420} f={f - lastFlip} r={200} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/parts/Escalate.tsx src/episodes/ep08/scenes/parts/Escalate.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/parts/Escalate.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/parts/Escalate.tsx	2026-12-07 23:12:23
@@ -0,0 +1,132 @@
+import React from "react";
+import { spring } from "remotion";
+import { bodyFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { ramp, smooth } from "../../timeline";
+
+/** Props for Ep 8 beats 7–8: the ticking tally tag, the gunner's linstock, the frigate's deck. Screen units. */
+
+const K = ink.outline;
+const commas = (n: number) => Math.round(n).toLocaleString("en-US");
+
+/**
+ * A big Oswald tag on a paper plate whose number ticks up from 0 to `to` over [at, at + len] (beat-local),
+ * then sits. Reads `${prefix}${count}${suffix}`; it pops in with a small spring at `at`. Centre (x, y).
+ */
+export const TallyTag: React.FC<{
+  f: number;
+  at: number;
+  len: number;
+  to: number;
+  prefix?: string;
+  suffix: string;
+  x: number;
+  y: number;
+  color: string;
+  size?: number;
+  rotateDeg?: number;
+}> = ({ f, at, len, to, prefix = "", suffix, x, y, color, size = 60, rotateDeg = -3 }) => {
+  const t = f - at;
+  if (t < 0) return null;
+  const pop = spring({ frame: t, fps: 30, config: { damping: 11, stiffness: 240, mass: 0.6 } });
+  const k = smooth(ramp(f, at, at + len));
+  // count in whole steps that land exactly on `to`
+  const n = k >= 1 ? to : Math.floor((to * k) / (to > 100 ? 10 : 1)) * (to > 100 ? 10 : 1);
+  const text = `${prefix}${commas(n)}${suffix}`;
+  const full = `${prefix}${commas(to)}${suffix}`;
+  const w = full.length * size * 0.56 + 60;
+  const h = size + 34;
+  // a tiny kick on each tick while counting
+  const tick = k > 0 && k < 1 ? Math.sin(f * 2.2) * 1.5 : 0;
+  return (
+    <g transform={`translate(${x},${y + tick}) rotate(${rotateDeg}) scale(${0.6 + 0.4 * pop})`} opacity={Math.min(1, t / 3)}>
+      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={K} transform="translate(8,9)" />
+      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={ink.paper} stroke={K} strokeWidth={6} />
+      <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} rx={4} fill="none" stroke={color} strokeWidth={4} />
+      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={3} fill={color}>
+        {text}
+      </text>
+    </g>
+  );
+};
+
+/**
+ * A gunner's linstock: a short staff with a forked head holding a smouldering slow match. `lit` 1 = a little
+ * flame, 0 = out (a curl of grey smoke rises instead). The staff runs from (x0, y0) up to the head at (x1, y1).
+ */
+export const Linstock: React.FC<{ x0: number; y0: number; x1: number; y1: number; lit: number; f: number }> = ({ x0, y0, x1, y1, lit, f }) => {
+  const ang = Math.atan2(y1 - y0, x1 - x0);
+  const deg = (ang * 180) / Math.PI;
+  const flick = Math.sin(f * 0.9) * 0.12 + Math.sin(f * 1.7) * 0.06;
+  const fl = Math.max(0, lit) * (1 + flick) * 1.5;
+  const out = 1 - Math.max(0, lit);
+  // the match's glowing end, (18, -44) in the fork's rotated frame
+  const th = ((deg + 90) * Math.PI) / 180;
+  const tx = x1 + 18 * Math.cos(th) + 44 * Math.sin(th);
+  const ty = y1 + 18 * Math.sin(th) - 44 * Math.cos(th);
+  return (
+    <g>
+      <path d={`M${x0},${y0} L${x1},${y1}`} stroke={K} strokeWidth={16} strokeLinecap="round" />
+      <path d={`M${x0},${y0} L${x1},${y1}`} stroke={ink.khaki} strokeWidth={8} strokeLinecap="round" />
+      <g transform={`translate(${x1},${y1}) rotate(${deg + 90})`}>
+        {/* the brass fork */}
+        <path d="M-16,-26 Q-18,0 0,4 Q18,0 16,-26" stroke={K} strokeWidth={11} fill="none" strokeLinecap="round" />
+        <path d="M-16,-26 Q-18,0 0,4 Q18,0 16,-26" stroke={ink.mustard} strokeWidth={5} fill="none" strokeLinecap="round" />
+        {/* the coiled match cord, its glowing end at the fork's tip */}
+        <path d="M14,-26 Q30,-34 18,-44" stroke={K} strokeWidth={9} fill="none" strokeLinecap="round" />
+        <path d="M14,-26 Q30,-34 18,-44" stroke={ink.paper} strokeWidth={4} fill="none" strokeLinecap="round" />
+        <circle cx={18} cy={-44} r={7} fill={lit > 0.05 ? ink.brick : ink.outline} stroke={K} strokeWidth={3} />
+      </g>
+      {fl > 0.03 && (
+        <g transform={`translate(${tx},${ty - 4}) scale(${fl})`}>
+          <path d="M0,10 Q-22,-10 -6,-34 Q-4,-18 4,-22 Q2,-40 10,-56 Q30,-24 18,-2 Q12,12 0,10Z" fill={ink.brick} stroke={K} strokeWidth={5} strokeLinejoin="round" />
+          <path d="M2,6 Q-8,-8 2,-22 Q6,-12 10,-16 Q20,-4 12,4 Q8,10 2,6Z" fill={ink.mustard} />
+        </g>
+      )}
+      {out > 0.05 &&
+        [0, 1, 2].map((i) => {
+          const t = ((f / 40 + i / 3) % 1 + 1) % 1;
+          return (
+            <circle
+              key={i}
+              cx={tx + Math.sin(t * 6 + i) * 10}
+              cy={ty - 10 - t * 90}
+              r={6 + t * 12}
+              fill={ink.paper}
+              stroke={K}
+              strokeWidth={3}
+              opacity={out * (1 - t) * 0.9}
+            />
+          );
+        })}
+    </g>
+  );
+};
+
+/**
+ * The frigate's quarterdeck seen from on board: a khaki plank deck from `y` down, and in front of the sea a
+ * black bulwark (rail) with the white strake, its top at `railY`. x spans the whole frame plus overscan.
+ */
+export const DeckRail: React.FC<{ railY: number }> = ({ railY }) => (
+  <g>
+    <path d={`M-200,${railY} L1280,${railY} L1280,${railY + 120} L-200,${railY + 120}Z`} fill={K} />
+    <path d={`M-200,${railY + 40} L1280,${railY + 40}`} stroke={ink.paper} strokeWidth={22} />
+    <path d={`M-200,${railY + 40} L1280,${railY + 40}`} stroke={ink.outline} strokeWidth={3} opacity={0.4} />
+    <path d={`M-200,${railY - 10} L1280,${railY - 10}`} stroke={K} strokeWidth={26} strokeLinecap="round" />
+    <path d={`M-200,${railY - 12} L1280,${railY - 12}`} stroke={ink.khaki} strokeWidth={12} />
+    {[-80, 160, 400, 640, 880, 1120].map((x) => (
+      <rect key={x} x={x - 9} y={railY - 4} width={18} height={44} fill={ink.mustard} stroke={K} strokeWidth={4} />
+    ))}
+  </g>
+);
+
+export const Deck: React.FC<{ y: number }> = ({ y }) => (
+  <g>
+    <rect x={-200} y={y} width={1480} height={2000 - y} fill={ink.khaki} />
+    <rect x={-200} y={y} width={1480} height={2000 - y} fill="url(#ht-khaki)" opacity={0.5} />
+    {Array.from({ length: 9 }, (_, i) => y + 30 + i * i * 9 + i * 26).map((yy) => (
+      <path key={yy} d={`M-200,${yy} L1280,${yy}`} stroke={K} strokeWidth={4} opacity={0.55} />
+    ))}
+    <path d={`M-200,${y} L1280,${y}`} stroke={K} strokeWidth={8} />
+  </g>
+);
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/parts/Years.tsx src/episodes/ep08/scenes/parts/Years.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep08/scenes/parts/Years.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/parts/Years.tsx	2026-12-07 23:13:06
@@ -0,0 +1,110 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { bodyFont, titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+
+/** Props for Ep 8 beat 9: the year calendar and the holiday bunting. Screen units; need HalftoneDefs. */
+
+const K = ink.outline;
+const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
+const GRID = Array.from({ length: 21 }, (_, i) => i);
+
+/** One wall-calendar page with a brick header and a big Anton year, its top edge at y = 0 (centre x = 0). */
+const YearPage: React.FC<{ year: number }> = ({ year }) => (
+  <g>
+    <path d="M-220,0 L220,0 L220,400 L-220,400Z" fill={K} transform="translate(12,14)" />
+    <path d="M-220,0 L220,0 L220,400 L-220,400Z" fill={ink.paper} stroke={K} strokeWidth={9} strokeLinejoin="round" />
+    <path d="M-220,0 L220,0 L220,80 L-220,80Z" fill={ink.brick} stroke={K} strokeWidth={9} strokeLinejoin="round" />
+    <text x={0} y={56} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={40} fill={ink.paper} letterSpacing={8}>
+      SAN JUAN
+    </text>
+    <text x={0} y={238} textAnchor="middle" fontFamily={titleFont} fontSize={150} fill={ink.navy} letterSpacing={4}>
+      {year}
+    </text>
+    {GRID.map((i) => (
+      <rect key={i} x={-182 + (i % 7) * 52} y={272 + Math.floor(i / 7) * 38} width={40} height={28} fill="none" stroke={K} strokeWidth={3} opacity={0.5} />
+    ))}
+  </g>
+);
+
+/**
+ * A wall calendar hung from a nail, its top edge at (x, y), showing `from`…`to`. Year `from + i` flips up and
+ * away at `flips[i]` (beat-local) over 4 frames; the last year stays.
+ */
+export const YearCalendar: React.FC<{ x: number; y: number; f: number; from: number; to: number; flips: number[]; scale?: number }> = ({
+  x,
+  y,
+  f,
+  from,
+  to,
+  flips,
+  scale = 1,
+}) => {
+  const years = Array.from({ length: to - from + 1 }, (_, i) => from + i);
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <path d="M-120,10 L0,-58 L120,10" stroke={K} strokeWidth={6} fill="none" />
+      <circle cx={0} cy={-60} r={11} fill={K} />
+      {years
+        .map((yr, i) => ({ yr, i }))
+        .reverse()
+        .map(({ yr, i }) => {
+          const at = flips[i];
+          if (at === undefined || i === years.length - 1) return <YearPage key={yr} year={yr} />;
+          const s = interpolate(f, [at, at + 4], [1, 0], clamp);
+          if (s <= 0.02) return null;
+          return (
+            <g key={yr} transform={`scale(1,${s})`}>
+              <YearPage year={yr} />
+            </g>
+          );
+        })}
+      {[-150, -50, 50, 150].map((rx) => (
+        <rect key={rx} x={rx - 8} y={-14} width={16} height={34} rx={8} fill={ink.navy} stroke={K} strokeWidth={5} />
+      ))}
+    </g>
+  );
+};
+
+/**
+ * Holiday bunting strung from (x0, y0) to (x1, y1) with a sag, little pennants alternating navy, brick and
+ * mustard. `grow` 0..1 unrolls it from the left.
+ */
+export const Bunting: React.FC<{ x0: number; y0: number; x1: number; y1: number; sag?: number; grow?: number; n?: number; f?: number }> = ({
+  x0,
+  y0,
+  x1,
+  y1,
+  sag = 70,
+  grow = 1,
+  n = 11,
+  f = 0,
+}) => {
+  if (grow <= 0) return null;
+  const at = (t: number): [number, number] => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + sag * 4 * t * (1 - t)];
+  const steps = 24;
+  const last = Math.max(1, Math.round(steps * grow));
+  const rope = Array.from({ length: last + 1 }, (_, i) => at((i / steps) * 1)).map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)},${b.toFixed(1)}`).join(" ");
+  const colors = [ink.navy, ink.brick, ink.mustard];
+  return (
+    <g>
+      <path d={rope} stroke={K} strokeWidth={5} fill="none" />
+      {Array.from({ length: n }, (_, i) => {
+        const t = (i + 0.5) / n;
+        if (t > grow) return null;
+        const [px, py] = at(t);
+        const sway = Math.sin(f / 9 + i) * 4;
+        return (
+          <path
+            key={i}
+            d={`M${px - 20},${py} L${px + 20},${py} L${px + sway},${py + 44}Z`}
+            fill={colors[i % 3]}
+            stroke={K}
+            strokeWidth={4}
+            strokeLinejoin="round"
+          />
+        );
+      })}
+    </g>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/Ep09.tsx src/episodes/ep09/Ep09.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/Ep09.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/Ep09.tsx	2026-12-07 23:04:29
@@ -0,0 +1,118 @@
+import React from "react";
+import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
+import { Captions, CaptionLine } from "../../kit/Captions";
+import { EndCard } from "../../kit/EndCard";
+import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
+import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Lubang } from "./scenes/Beat02Lubang";
+import { Beat03Orders } from "./scenes/Beat03Orders";
+import { Beat04WarEnds } from "./scenes/Beat04WarEnds";
+import { Beat05Leaflets } from "./scenes/Beat05Leaflets";
+import { Beat06Decades } from "./scenes/Beat06Decades";
+import { placeholderBeat } from "./scenes/parts/Placeholder";
+
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Lubang,
+  3: Beat03Orders,
+  4: Beat04WarEnds,
+  5: Beat05Leaflets,
+  6: Beat06Decades,
+  7: placeholderBeat(7),
+  8: placeholderBeat(8),
+  9: placeholderBeat(9),
+  10: placeholderBeat(10),
+  11: placeholderBeat(11),
+};
+
+const SFX_VOLUME = 0.6;
+/**
+ * Ambient beds play at their own lowered level: the jungle bed (beats 1, 5, 6, 8) sits at 0.3. Every jungle
+ * entry in timeline.json also carries `volume: 0.3`, and a per-entry `volume` always wins.
+ */
+const AMBIENT_VOLUME: Record<string, number> = { jungle: 0.3 };
+/**
+ * One-shots that would run past their beat: capped at the beat's end with a FADE-frame fade.
+ * Measured (ffprobe): rustle.wav is 1.48 s from 1244, so it would run +14 f into beat 9 (ends 1289, beat 8
+ * ends 1275). Every other clip ends inside its beat: jungle 4.0 s (0 → 120, 601 → 721, 775 → 895,
+ * 1100 → 1220), slam 1.0 s → 32, stamp 0.6 s (247 → 265, 415 → 433, 1558 → 1576), paper 1.48 s → 551,
+ * leaflets 2.0 s → 663, pages 2.48 s → 916 (< 923), end-card ding 1.0 s → 1803.
+ * Beats 7 and 11 have no sfx at all.
+ */
+const CAPPED = ["rustle"];
+const FADE = 10;
+const keyOf = (file: string, keys: string[]) => keys.find((k) => file.includes(`/${k}.`));
+const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
+
+/** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
+const SceneHost: React.FC<{ Scene: React.FC<BeatProps>; durationInFrames: number }> = ({ Scene, durationInFrames }) => {
+  const frame = useCurrentFrame();
+  return <Scene beatFrame={frame} durationInFrames={durationInFrames} />;
+};
+
+/** End (exclusive, absolute) of the beat or end card that contains frame `at`. */
+const sectionEnd = (at: number) => {
+  const b = timeline.beats.find((x) => at >= x.startFrame && at < x.startFrame + x.durationInFrames);
+  return b ? b.startFrame + b.durationInFrames : timeline.totalFrames;
+};
+
+const SfxClip: React.FC<{ s: Sfx }> = ({ s }) => {
+  const amb = keyOf(s.file, Object.keys(AMBIENT_VOLUME));
+  // a per-entry `volume` in timeline.json wins over the defaults
+  const base = s.volume ?? (amb ? AMBIENT_VOLUME[amb] : SFX_VOLUME);
+  if (keyOf(s.file, CAPPED)) {
+    const len = sectionEnd(s.atFrame) - s.atFrame;
+    const fade = Math.min(FADE, len);
+    return (
+      <Sequence from={s.atFrame} durationInFrames={len} layout="none">
+        <Audio src={staticFile(s.file)} volume={(f) => base * clamp01((len - f) / fade)} />
+      </Sequence>
+    );
+  }
+  return (
+    <Sequence from={s.atFrame} layout="none">
+      <Audio src={staticFile(s.file)} volume={base} />
+    </Sequence>
+  );
+};
+
+const CAPTION_LINES: CaptionLine[] = timeline.beats.map((b) => ({
+  text: b.caption,
+  startFrame: b.voStartFrame,
+  endFrame: voEndFrame(b),
+  segments: VO_SEGMENTS[b.n]?.map(([a, z]) => [
+    b.voStartFrame + Math.round(a * timeline.fps),
+    Math.min(voEndFrame(b), b.voStartFrame + Math.round(z * timeline.fps)),
+  ]),
+}));
+
+/** Weird History Ep 9, "The Soldier Who Kept Fighting" (Hiroo Onoda): one scene per timeline beat, voice, sfx, captions. */
+export const Ep09: React.FC = () => {
+  const { beats, endCard } = timeline;
+  return (
+    <AbsoluteFill style={{ backgroundColor: "#000" }}>
+      {beats.map((b) => {
+        const Scene = SCENES[b.n];
+        return (
+          <Sequence key={b.n} from={b.startFrame} durationInFrames={b.durationInFrames} name={`Beat ${b.n}`}>
+            <SceneHost Scene={Scene} durationInFrames={b.durationInFrames} />
+          </Sequence>
+        );
+      })}
+      <Sequence from={endCard.startFrame} durationInFrames={endCard.durationInFrames} name="End card">
+        <EndCard enterFrame={0} />
+      </Sequence>
+      {beats.map((b) => (
+        <Sequence key={`vo${b.n}`} from={b.voStartFrame} layout="none" name={`VO ${b.n}`}>
+          <Audio src={staticFile(b.vo)} />
+        </Sequence>
+      ))}
+      {[...beats.flatMap((b) => b.sfx), ...endCard.sfx].map((s, i) => (
+        <SfxClip key={`sfx${i}`} s={s} />
+      ))}
+      <Captions lines={CAPTION_LINES} />
+      <SafeAreaGuide />
+    </AbsoluteFill>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat01Hook.tsx src/episodes/ep09/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat01Hook.tsx	2026-12-07 23:09:23
@@ -0,0 +1,58 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { TitleCard } from "../../../kit/TitleCard";
+import { ink } from "../../../kit/palette";
+import { Onoda, Rifle } from "../../../kit/figures/Onoda";
+import { JungleLayer } from "../../../kit/figures/JungleProps";
+import { BeatProps, sfxLocal } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { swayOf } from "./parts/Jungle";
+
+const GROUND = 1300;
+const SUN = { x: 475, y: 980, r: 320 } as const;
+const ONODA = { x: 470, s: 2.05 } as const;
+
+/**
+ * Beat 1, the hook: "HE KEPT FIGHTING FOR" / "29 YEARS" slams in over a slow navy sunburst. Below it, against
+ * a big poster sun, Onoda stands as a solid ink silhouette among jungle fronds, rifle slung on his shoulder.
+ * Still and dignified: only the fronds rock and the camera pushes in slowly.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const slam = sfxLocal(1, "slam", 2);
+  const shake = jolt(f, slam + 9, 10, 12);
+  const rise = interpolate(enter(f, 0, 16, 90), [0, 1], [260, 0]);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={SUN.x} cy={SUN.y} rays={28} color={ink.navy} altColor={ink.paper} rotateDeg={raysDeg(f) * 0.5} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
+          <g transform={`translate(0,${rise})`}>
+            {/* the poster sun the silhouette stands against */}
+            <circle cx={SUN.x + 10} cy={SUN.y + 10} r={SUN.r} fill={ink.outline} />
+            <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill={ink.brick} />
+            <circle cx={SUN.x} cy={SUN.y} r={SUN.r * 0.8} fill={ink.mustard} />
+            <circle cx={SUN.x} cy={SUN.y} r={SUN.r * 0.8} fill="url(#ht-brick)" opacity={0.25} />
+            <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill="none" stroke={ink.outline} strokeWidth={8} />
+            {/* everything in front of the sun is one solid ink silhouette */}
+            <g filter="url(#silhouette)">
+              <JungleLayer x={110} y={GROUND + 10} width={400 / 0.75} depth={0.2} scale={0.75} seed={8} sway={swayOf(f)} />
+              <JungleLayer x={880} y={GROUND + 10} width={420 / 0.8} depth={0.2} scale={0.8} seed={19} sway={swayOf(f, 0.5)} />
+              <rect x={-200} y={GROUND} width={1480} height={700} />
+              <g transform={`translate(${ONODA.x},${GROUND}) scale(${ONODA.s})`}>
+                <Rifle butt={[-50, -96]} muzzle={[-84, -366]} w={4} off={0} lod={false} />
+              </g>
+              <Onoda x={ONODA.x} y={GROUND} scale={ONODA.s} facing="right" pose="stand" rifle={false} />
+            </g>
+          </g>
+        </Layer>
+      </PushIn>
+      <TitleCard ribbon="HE KEPT FIGHTING FOR" big="29 YEARS" enterFrame={slam} y={300} />
+    </Paper>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat02Lubang.tsx src/episodes/ep09/scenes/Beat02Lubang.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat02Lubang.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat02Lubang.tsx	2026-12-07 23:10:41
@@ -0,0 +1,54 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Onoda } from "../../../kit/figures/Onoda";
+import { PhilippinesMap } from "../../../kit/figures/JungleProps";
+import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
+import { enter, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+import { JungleFloor } from "./parts/Jungle";
+
+const GROUND = 1300;
+const MAP = { x: 650, y: 790, s: 1.0 } as const;
+
+/**
+ * Beat 2: "1944 · LUBANG ISLAND". A poster map of the Philippines swings up on a mustard sunburst and a brick
+ * ring draws itself round Lubang. Young Onoda, crisp khaki and cap, stands to attention in front and salutes.
+ */
+export const Beat02Lubang: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(2, "stamp", 12);
+  const mapIn = enter(f, 0, 15, 100);
+  const mapY = interpolate(mapIn, [0, 1], [1250, MAP.y]);
+  const mapRot = interpolate(mapIn, [0, 1], [7, 2]);
+  // the ring round Lubang draws on "...a Philippine island"
+  const ring = smooth(ramp(f, 46, 80));
+  // Onoda steps up from below the frame edge, then salutes
+  const up = interpolate(enter(f, 6, 16, 90), [0, 1], [240, 0]);
+  const salute = f >= 30;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[420, 1000]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={MAP.x - 100} cy={MAP.y} rays={30} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f) * 0.5} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
+          <g transform={`translate(${MAP.x},${mapY}) rotate(${mapRot}) translate(${-MAP.x},${-MAP.y})`}>
+            <rect x={MAP.x - 260 * MAP.s} y={MAP.y - 350 * MAP.s} width={520 * MAP.s} height={700 * MAP.s} fill={ink.outline} transform="translate(14,16)" />
+            <PhilippinesMap x={MAP.x} y={MAP.y} scale={MAP.s} highlight={ring} />
+          </g>
+          <JungleFloor y={GROUND} />
+          <g transform={`translate(0,${up})`}>
+            <Onoda x={250} y={GROUND} scale={2.0} facing="right" age={0} pose={salute ? "salute" : "stand"} />
+          </g>
+        </Layer>
+      </PushIn>
+      <Layer>
+        <InkedStamp f={f} at={stampAt} text="1944 · LUBANG ISLAND" x={460} y={270} color={ink.brick} size={44} rotateDeg={-3} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat03Orders.tsx src/episodes/ep09/scenes/Beat03Orders.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat03Orders.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat03Orders.tsx	2026-12-07 23:10:41
@@ -0,0 +1,50 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Onoda } from "../../../kit/figures/Onoda";
+import { OrdersCard } from "../../../kit/figures/JungleProps";
+import { BeatProps, sfxLocal } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+import { JungleFloor } from "./parts/Jungle";
+
+const GROUND = 1300;
+const CARD = { x: 560, y: 425, s: 1.6 } as const;
+
+/**
+ * Beat 3: "His orders: never surrender." A sealed orders card rises big over a khaki sunburst; on the stamp
+ * "NEVER SURRENDER" thumps onto it. Below, Onoda reads his own copy, then lowers it, stands straight and
+ * gives one small, firm nod.
+ */
+export const Beat03Orders: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(3, "stamp", 39);
+  const cardIn = enter(f, 0, 14, 120);
+  const cardY = interpolate(cardIn, [0, 1], [-300, CARD.y]);
+  const shake = jolt(f, stampAt, 8, 10);
+  // reads until just after the stamp, then stands, stern (the "shake" pose at phase 0 is the stern stand), and
+  // nods once: a 3° forward dip of the whole figure about the feet
+  const done = f >= stampAt + 8;
+  const nodT = f - (stampAt + 12);
+  const nod = nodT >= 0 && nodT < 12 ? Math.sin((nodT / 12) * Math.PI) * 3 : 0; // degrees forward, about the feet
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 900]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={CARD.x - 80} cy={CARD.y + 200} rays={26} color={ink.khaki} altColor={ink.paper} rotateDeg={raysDeg(f) * 0.5} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
+          <JungleFloor y={GROUND} />
+          <g transform={`rotate(${nod} 340 ${GROUND})`}>
+            <Onoda x={340} y={GROUND} scale={2.05} facing="right" age={0} pose={done ? "shake" : "read"} phase={0} />
+          </g>
+          <OrdersCard x={CARD.x} y={cardY} scale={CARD.s} rot={-4} />
+          <InkedStamp f={f} at={stampAt} text="NEVER SURRENDER" x={CARD.x - 40} y={CARD.y + 30} color={ink.brick} size={50} rotateDeg={-9} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat04WarEnds.tsx src/episodes/ep09/scenes/Beat04WarEnds.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat04WarEnds.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat04WarEnds.tsx	2026-12-07 23:08:39
@@ -0,0 +1,51 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Onoda } from "../../../kit/figures/Onoda";
+import { Newspaper } from "../../../kit/figures/JungleProps";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Canopy, Fronds, JungleBackdrop } from "./parts/Jungle";
+
+const GROUND = 1300;
+const ONODA = { x: 600, s: 1.9 } as const;
+
+/**
+ * Beat 4: "In 1945, the war ended. But he didn't believe it." Deep in the jungle Onoda keeps watch, hand
+ * shading his eyes. On "the war ended" a "WAR ENDS" newspaper flutters in from the left on the wind,
+ * high over his head, and fades away before it reaches him: he never sees it. On "But he didn't believe it."
+ * the camera eases in on him, still watching.
+ */
+export const Beat04WarEnds: React.FC<BeatProps> = ({ beatFrame: f }) => {
+  const paperAt = sfxLocal(4, "paper", 51);
+  const doubt = segLocal(4, 2); // "But he didn't believe it."
+  // the paper's flight: in from the left, fluttering, gone (faded) before its type passes x ≈ 850
+  const fly = ramp(f, paperAt - 12, paperAt + 46);
+  const px = interpolate(fly, [0, 1], [-260, 640]);
+  const py = 560 + Math.sin(fly * Math.PI * 2.2) * 60 + fly * 80;
+  const prot = Math.sin(fly * Math.PI * 3) * 16 - 6;
+  const pflip = 0.75 + 0.25 * Math.cos(fly * Math.PI * 4); // the sheet flutters edge-on and back
+  const pop = fly <= 0 || fly >= 1 ? 0 : interpolate(fly, [0, 0.1, 0.72, 1], [0, 1, 1, 0]);
+  // a slow ease in on Onoda for the last line
+  const zoom = 1 + 0.08 * smooth(ramp(f, doubt - 6, doubt + 40));
+  return (
+    <Paper>
+      <Layer>
+        <HalftoneDefs />
+        <SkyDefs />
+        <g transform={`translate(${ONODA.x},1150) scale(${zoom}) translate(${-ONODA.x},-1150)`}>
+          <JungleBackdrop f={f} ground={GROUND} />
+          <Onoda x={ONODA.x} y={GROUND} scale={ONODA.s} facing="left" age={0.02} pose="watch" />
+          <Fronds f={f} />
+          <Canopy f={f} />
+        </g>
+        {pop > 0 && (
+          <g opacity={pop} transform={`translate(${px},${py}) scale(${pflip},1) translate(${-px},${-py})`}>
+            <Newspaper x={px} y={py} scale={0.85} rot={prot} />
+          </g>
+        )}
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat05Leaflets.tsx src/episodes/ep09/scenes/Beat05Leaflets.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat05Leaflets.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat05Leaflets.tsx	2026-12-07 23:09:48
@@ -0,0 +1,67 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Onoda } from "../../../kit/figures/Onoda";
+import { Leaflet } from "../../../kit/figures/JungleProps";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { enter, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Canopy, FallingLeaflets, Fronds, JungleBackdrop } from "./parts/Jungle";
+import { Tag } from "./parts/Props";
+
+const GROUND = 1300;
+const ONODA = { x: 440, s: 1.95 } as const;
+/** Where his hands hold a sheet in the "read" pose (Onoda.tsx prop at local 64,-226). */
+const HAND: [number, number] = [ONODA.x + 64 * ONODA.s, GROUND - 226 * ONODA.s];
+
+/** The other leaflets (even = in front of Onoda, kept clear of his hands; odd = behind him): x, fall speed px/f, sway amp, sway period, spin°, delay, scale. */
+const DROPS = [
+  { x: 160, v: 9, amp: 40, per: 70, spin: 30, d: 0, s: 0.8 },
+  { x: 820, v: 8, amp: 50, per: 80, spin: 35, d: 4, s: 0.7 },
+  { x: 290, v: 10, amp: 30, per: 60, spin: 25, d: 14, s: 0.9 },
+  { x: 300, v: 7, amp: 45, per: 90, spin: 40, d: 24, s: 0.6 },
+  { x: 940, v: 9, amp: 35, per: 75, spin: 30, d: 32, s: 0.75 },
+  { x: 90, v: 8, amp: 40, per: 85, spin: 35, d: 46, s: 0.7 },
+  { x: 820, v: 11, amp: 30, per: 65, spin: 20, d: 56, s: 0.85 },
+  { x: 380, v: 8, amp: 50, per: 80, spin: 30, d: 70, s: 0.65 },
+  { x: 880, v: 7, amp: 40, per: 95, spin: 35, d: 84, s: 0.6 },
+  { x: 210, v: 9, amp: 35, per: 70, spin: 25, d: 98, s: 0.75 },
+  { x: 230, v: 8, amp: 45, per: 85, spin: 30, d: 112, s: 0.7 },
+];
+
+/**
+ * Beat 5: "Leaflets fell from the sky saying the war was over. He thought they were enemy tricks." Paper
+ * leaflets drift down through the canopy. One floats down into Onoda's hands; he reads it. On "He thought
+ * they were enemy tricks." he frowns and crumples it in his fist, and a "TRICK?" tag appears beside him.
+ */
+export const Beat05Leaflets: React.FC<BeatProps> = ({ beatFrame: f }) => {
+  const tricks = segLocal(5, 1); // "He thought they were enemy tricks."
+  // the hero leaflet: from the canopy into his hands by CATCH
+  const CATCH = 84;
+  const h = smooth(ramp(f, 10, CATCH));
+  const hx = interpolate(h, [0, 1], [760, HAND[0]]) + Math.sin(f / 11) * 50 * (1 - h);
+  const hy = interpolate(h, [0, 1], [120, HAND[1]]);
+  const hrot = Math.sin(f / 9) * 30 * (1 - h);
+  const caught = f >= CATCH;
+  const crumpled = f >= tricks;
+  const pose = crumpled ? "crumple" : caught ? "read" : "watch";
+  const tagPop = enter(f, tricks + 10, 12, 180);
+  return (
+    <Paper>
+      <Layer>
+        <HalftoneDefs />
+        <SkyDefs />
+        <JungleBackdrop f={f} ground={GROUND} />
+        {/* the far leaflets drift behind him */}
+        <FallingLeaflets f={f} drops={DROPS.filter((_, i) => i % 2 === 1)} top={60} />
+        <Onoda x={ONODA.x} y={GROUND} scale={ONODA.s} facing="right" age={0.05} pose={pose} />
+        {!caught && <Leaflet x={hx} y={hy} scale={0.75} rot={hrot} />}
+        <FallingLeaflets f={f} drops={DROPS.filter((_, i) => i % 2 === 0)} top={60} />
+        <Fronds f={f} />
+        <Canopy f={f} />
+        <Tag x={760} y={760} text="TRICK?" color={ink.brick} pop={f >= tricks + 10 ? tagPop : 0} size={58} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat06Decades.tsx src/episodes/ep09/scenes/Beat06Decades.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat06Decades.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat06Decades.tsx	2026-12-07 23:09:48
@@ -0,0 +1,59 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Onoda } from "../../../kit/figures/Onoda";
+import { Hut } from "../../../kit/figures/JungleProps";
+import { BeatProps, sfxLocal } from "../timeline";
+import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Canopy, Fronds, JungleBackdrop } from "./parts/Jungle";
+import { YearCalendar, yearAt } from "./parts/Props";
+
+const GROUND = 1300;
+const FIRST = 1946;
+const LAST = 1973;
+
+/**
+ * Page tear frames (beat-local). Three slow flips on "So he stayed in the jungle." (1946 → 1949), then the
+ * pages sfx starts the fast run on "For years. Then decades.": the remaining 24 pages, accelerating, so the
+ * pad lands on 1973 a few frames before the beat ends.
+ */
+const flipsFrom = (fast: number): number[] => {
+  const slow = [18, 36, 52];
+  const n = LAST - FIRST - slow.length; // 24
+  const end = 136;
+  const fastFlips = Array.from({ length: n }, (_, i) => {
+    const t = i / (n - 1);
+    return Math.round(fast + (end - fast) * (0.55 * t + 0.45 * t * t));
+  });
+  return [...slow, ...fastFlips];
+};
+
+/**
+ * Beat 6: "So he stayed in the jungle. For years. Then decades." A small palm-thatch hut and a cooking fire in a
+ * clearing; Onoda stands guard beside it. A tear-off calendar above flies from 1946 to 1973, and as the
+ * years go by his uniform fades and gathers patches and his hair greys (Onoda `age` 0 → 1, tied to the year).
+ */
+export const Beat06Decades: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const fast = sfxLocal(6, "pages", 66);
+  const flips = flipsFrom(fast);
+  const year = yearAt(f, FIRST, flips);
+  const age = Math.max(0, Math.min(1, (year - FIRST) / (LAST - FIRST)));
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[560, 1200]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <JungleBackdrop f={f} ground={GROUND} />
+          <Hut x={250} y={GROUND + 10} scale={1.25} fire={(f / 12) % 1} />
+          <Onoda x={760} y={GROUND} scale={1.85} facing="left" age={age} pose="shake" phase={0} />
+          <Fronds f={f} />
+          <Canopy f={f} />
+        </Layer>
+      </PushIn>
+      <Layer>
+        <YearCalendar x={475} y={300} f={f} first={FIRST} flips={flips} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/parts/Jungle.tsx src/episodes/ep09/scenes/parts/Jungle.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/parts/Jungle.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/parts/Jungle.tsx	2026-12-07 23:08:25
@@ -0,0 +1,135 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+import { JungleLayer, Leaflet } from "../../../../kit/figures/JungleProps";
+import { SkyBands, W } from "../../../ep01/scenes/parts/Backdrop";
+
+/** Slow wind phase for the jungle leaves (one rock every 4 s): calm, never busy. */
+export const swayOf = (f: number, off = 0) => (f / 120 + off) % 1;
+
+/** One band of the jungle: a JungleLayer plus a solid fill under its base down to `to`. */
+const Band: React.FC<{ f: number; y: number; to: number; depth: number; scale: number; seed: number; fill: string; ht: number; dx?: number; off?: number }> = ({
+  f,
+  y,
+  to,
+  depth,
+  scale,
+  seed,
+  fill,
+  ht,
+  dx = 0,
+  off = 0,
+}) => {
+  const wide = W + 900;
+  const x = W / 2 + dx;
+  return (
+    <g>
+      <JungleLayer x={x} y={y} width={wide / scale} depth={depth} scale={scale} seed={seed} sway={swayOf(f, off)} />
+      <rect x={x - wide / 2 - 10} y={y} width={wide + 20} height={to - y + 10} fill={fill} />
+      <rect x={x - wide / 2 - 10} y={y} width={wide + 20} height={to - y + 10} fill="url(#ht-navy)" opacity={ht} />
+    </g>
+  );
+};
+
+/**
+ * The jungle set, far to near, in screen coordinates (needs HalftoneDefs + SkyDefs in the same svg):
+ * paper sky with halftone bands, two far khaki tree lines, two navy2 middle layers, and a khaki clearing floor
+ * from `ground` down. Depths are spaced well apart vertically so the far khaki layers read (Task 1 note).
+ * `camX` shifts the layers with parallax (far moves least).
+ */
+export const JungleBackdrop: React.FC<{ f: number; ground: number; camX?: number; sky?: string }> = ({ f, ground, camX = 0, sky = ink.paper }) => (
+  <g>
+    <rect x={-400} y={-200} width={W + 800} height={ground + 200} fill={sky} />
+    <SkyBands y0={340} y1={ground - 560} opacity={0.3} />
+    <g transform={`translate(${camX * 0.15},0)`}>
+      <Band f={f} y={ground - 560} to={ground - 400} depth={1} scale={0.62} seed={11} fill={ink.khaki} ht={0.25} off={0.5} />
+    </g>
+    <g transform={`translate(${camX * 0.3},0)`}>
+      <Band f={f} y={ground - 410} to={ground - 250} depth={0.9} scale={0.74} seed={23} fill={ink.khaki} ht={0.55} dx={50} off={0.2} />
+    </g>
+    <g transform={`translate(${camX * 0.5},0)`}>
+      <Band f={f} y={ground - 250} to={ground - 110} depth={0.55} scale={0.82} seed={37} fill={ink.navy2} ht={0.5} dx={-40} />
+    </g>
+    <g transform={`translate(${camX * 0.7},0)`}>
+      <Band f={f} y={ground - 100} to={ground} depth={0.5} scale={0.9} seed={41} fill={ink.navy2} ht={0.85} dx={30} off={0.7} />
+    </g>
+    <g transform={`translate(${camX},0)`}>
+      <JungleFloor y={ground} />
+    </g>
+  </g>
+);
+
+/** The clearing floor: khaki with a navy halftone, an inked top edge and a few grass tufts. */
+export const JungleFloor: React.FC<{ y: number }> = ({ y }) => (
+  <g>
+    <rect x={-600} y={y} width={W + 1200} height={2000 - y} fill={ink.khaki} />
+    <rect x={-600} y={y} width={W + 1200} height={2000 - y} fill="url(#ht-navy)" opacity={0.35} />
+    <path d={`M-600,${y} L${W + 600},${y}`} stroke={ink.outline} strokeWidth={6} />
+    {[60, 210, 420, 640, 860, 1010].map((x, i) => (
+      <path
+        key={x}
+        d={`M${x - 16},${y + 34 + (i % 2) * 40} l8,-24 l6,20 l6,-30 l6,28 l8,-18 l4,24`}
+        fill="none"
+        stroke={ink.outline}
+        strokeWidth={5}
+        strokeLinejoin="round"
+        opacity={0.55}
+      />
+    ))}
+  </g>
+);
+
+/**
+ * The halftone canopy hanging from the top of the frame: a navy mass with leaves hanging down (two flipped
+ * JungleLayers, navy2 behind navy). The hanging leaf tips reach roughly `y`.
+ */
+export const Canopy: React.FC<{ f: number; y?: number; camX?: number }> = ({ f, y = 380, camX = 0 }) => {
+  const base = y - 190;
+  return (
+    <g transform={`translate(${camX * 0.8},0)`}>
+      <g transform={`translate(0,${base + 70}) scale(1,-1)`}>
+        <JungleLayer x={W / 2 + 40} y={0} width={(W + 800) / 0.62} depth={0.5} scale={0.62} seed={9} sway={swayOf(f, 0.6)} />
+      </g>
+      <rect x={-400} y={-200} width={W + 800} height={base + 200} fill={ink.navy} />
+      <rect x={-400} y={-200} width={W + 800} height={base + 200} fill="url(#ht-navy)" />
+      <g transform={`translate(0,${base}) scale(1,-1)`}>
+        <JungleLayer x={W / 2} y={0} width={(W + 800) / 0.66} depth={0.1} scale={0.66} seed={5} sway={swayOf(f, 0.3)} />
+      </g>
+    </g>
+  );
+};
+
+/** Near navy fronds framing the bottom corners, drawn in front of the figures. */
+export const Fronds: React.FC<{ f: number; y?: number; camX?: number; left?: boolean; right?: boolean; scale?: number }> = ({
+  f,
+  y = 1560,
+  camX = 0,
+  left = true,
+  right = true,
+  scale = 0.9,
+}) => (
+  <g transform={`translate(${camX * 1.2},0)`}>
+    {left && <JungleLayer x={30} y={y} width={300 / scale} depth={0} scale={scale} seed={61} sway={swayOf(f, 0.1)} />}
+    {right && <JungleLayer x={W - 10} y={y + 20} width={280 / scale} depth={0} scale={scale} seed={73} sway={swayOf(f, 0.65)} />}
+  </g>
+);
+
+/** One falling leaflet's path: start x, fall speed, sway amplitude/period, spin, start delay, scale. */
+type Drop = { x: number; v: number; amp: number; per: number; spin: number; d: number; s: number };
+
+/**
+ * Paper leaflets drifting down through the canopy, deterministic per index. `f` is the beat-local frame;
+ * each leaflet enters above the frame at its delay and drifts down past the bottom.
+ */
+export const FallingLeaflets: React.FC<{ f: number; drops: Drop[]; top?: number; bottom?: number }> = ({ f, drops, top = 80, bottom = 2000 }) => (
+  <g>
+    {drops.map((p, i) => {
+      const t = f - p.d;
+      if (t < 0) return null;
+      const y = top + t * p.v;
+      if (y > bottom) return null;
+      const x = p.x + Math.sin((t / p.per) * Math.PI * 2 + i) * p.amp;
+      const rot = Math.sin((t / p.per) * Math.PI * 2 + i + 0.8) * p.spin;
+      return <Leaflet key={i} x={x} y={y} scale={p.s} rot={rot} />;
+    })}
+  </g>
+);
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/parts/Placeholder.tsx src/episodes/ep09/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/parts/Placeholder.tsx	2026-12-07 23:04:03
@@ -0,0 +1,19 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import { Paper } from "../../../../kit/Paper";
+import { titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { BeatProps } from "../../timeline";
+
+/** Stand-in for a beat that Task 4 builds: plain paper with the beat number (captions still run over it). */
+export const placeholderBeat = (n: number): React.FC<BeatProps> => {
+  const P: React.FC<BeatProps> = () => (
+    <Paper>
+      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingRight: 130, paddingBottom: 200 }}>
+        <div style={{ fontFamily: titleFont, fontSize: 120, color: ink.navy, opacity: 0.35 }}>BEAT {n}</div>
+      </AbsoluteFill>
+    </Paper>
+  );
+  P.displayName = `Beat${String(n).padStart(2, "0")}Placeholder`;
+  return P;
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/parts/Props.tsx src/episodes/ep09/scenes/parts/Props.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/parts/Props.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/parts/Props.tsx	2026-12-07 23:09:23
@@ -0,0 +1,92 @@
+import React from "react";
+import { bodyFont, titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+
+/** A small paper tag with Oswald caps, centre (x, y), tilted -2°. Pops with `pop` (0..1 scale). */
+export const Tag: React.FC<{ x: number; y: number; text: string; color: string; opacity?: number; pop?: number; size?: number }> = ({
+  x,
+  y,
+  text,
+  color,
+  opacity = 1,
+  pop = 1,
+  size = 44,
+}) => {
+  const w = text.length * size * 0.62 + 48;
+  const h = size + 30;
+  if (opacity <= 0 || pop <= 0) return null;
+  return (
+    <g transform={`translate(${x},${y}) rotate(-2) scale(${pop})`} opacity={opacity}>
+      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={ink.outline} transform="translate(6,7)" />
+      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
+      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={3} fill={color}>
+        {text}
+      </text>
+    </g>
+  );
+};
+
+const CAL_W = 400;
+const CAL_H = 300;
+
+/** One tear-off calendar page: brick header strip with "LUBANG", the year in big navy Anton. Local (0,0) = top centre. */
+const CalPage: React.FC<{ year: number }> = ({ year }) => (
+  <g>
+    <rect x={-CAL_W / 2} y={0} width={CAL_W} height={CAL_H} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+    <rect x={-CAL_W / 2} y={0} width={CAL_W} height={64} fill={ink.brick} stroke={ink.outline} strokeWidth={6} />
+    <text x={0} y={46} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={8} fill={ink.paper}>
+      LUBANG
+    </text>
+    <text x={0} y={250} textAnchor="middle" fontFamily={titleFont} fontSize={180} fill={ink.navy}>
+      {year}
+    </text>
+  </g>
+);
+
+/**
+ * A tear-off year calendar, top centre (x, y). It shows `first` until flips[0]; page `first + i` is torn
+ * off at flips[i] (beat-local) and whips away off the left edge, tipping, over FLY frames, while the
+ * next year sits underneath. Drawn in the scene (the kit has no calendar for Ep 9).
+ */
+export const YearCalendar: React.FC<{ x: number; y: number; f: number; first: number; flips: number[] }> = ({ x, y, f, first, flips }) => {
+  const FLY = 7;
+  const torn = flips.filter((t) => f >= t).length;
+  const current = first + torn;
+  const flying = flips
+    .map((t, i) => ({ t, year: first + i }))
+    .filter(({ t }) => f >= t && f < t + FLY);
+  return (
+    <g transform={`translate(${x},${y})`}>
+      {/* shadow and the stack edge under the pad */}
+      <rect x={-CAL_W / 2} y={0} width={CAL_W} height={CAL_H} fill={ink.outline} transform="translate(12,14)" />
+      <rect x={-CAL_W / 2 + 4} y={6} width={CAL_W} height={CAL_H} fill={ink.khaki} stroke={ink.outline} strokeWidth={5} />
+      <CalPage year={current} />
+      {flying.map(({ t, year }) => {
+        const e = (f - t) / FLY;
+        // torn off the rings: the page stays solid paper and whips away off the left edge, tipping and dropping
+        const k = 1 - Math.pow(1 - e, 2);
+        const dx = -760 * k;
+        const dy = 160 * e * e;
+        const rot = -32 * k;
+        return (
+          <g key={year} transform={`translate(${dx},${dy}) rotate(${rot}) scale(${1 - 0.2 * e})`}>
+            <CalPage year={year} />
+          </g>
+        );
+      })}
+      {/* binding rings */}
+      {[-170, -130, 130, 170].map((rx) => (
+        <rect key={rx} x={rx - 9} y={-18} width={18} height={40} rx={9} fill={ink.navy} stroke={ink.outline} strokeWidth={5} />
+      ))}
+    </g>
+  );
+};
+
+/** The year a YearCalendar shows at frame f, as a float that eases between flips (for Onoda's `age`). */
+export const yearAt = (f: number, first: number, flips: number[]): number => {
+  const torn = flips.filter((t) => f >= t).length;
+  if (torn >= flips.length) return first + torn;
+  const prev = torn === 0 ? 0 : flips[torn - 1];
+  const next = flips[torn];
+  return first + torn + Math.max(0, Math.min(1, (f - prev) / Math.max(1, next - prev)));
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/timeline.ts src/episodes/ep09/timeline.ts
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep09/timeline.ts	2026-12-07 23:04:15
@@ -0,0 +1,146 @@
+import raw from "../../../episodes/ep09-hiroo-onoda/timeline.json";
+
+export type Sfx = {
+  file: string;
+  /** Absolute composition frame. */
+  atFrame: number;
+  /** Optional per-entry volume (overrides the default level for this sfx). */
+  volume?: number;
+};
+export type Beat = {
+  n: number;
+  caption: string;
+  vo: string;
+  voDurationSec: number;
+  startFrame: number;
+  durationInFrames: number;
+  voStartFrame: number;
+  sfx: Sfx[];
+};
+export type Timeline = {
+  fps: number;
+  width: number;
+  height: number;
+  totalFrames: number;
+  beats: Beat[];
+  endCard: { startFrame: number; durationInFrames: number; sfx: Sfx[] };
+};
+
+export const timeline = raw as Timeline;
+
+export const beat = (n: number): Beat => {
+  const b = timeline.beats.find((x) => x.n === n);
+  if (!b) throw new Error(`timeline.json has no beat ${n}`);
+  return b;
+};
+
+/** Last frame (exclusive, absolute) of a beat's voice clip. */
+export const voEndFrame = (b: Beat) => b.voStartFrame + Math.ceil(b.voDurationSec * timeline.fps);
+
+/** Beat-local frame of the first sfx in beat n whose file name contains `name` (e.g. "stamp"). */
+export const sfxLocal = (n: number, name: string, fallback = 0): number => {
+  const b = beat(n);
+  const s = b.sfx.find((x) => x.file.includes(name));
+  return s ? s.atFrame - b.startFrame : fallback;
+};
+
+/** Beat-local frame where the voice clip starts. */
+export const voLocal = (n: number) => beat(n).voStartFrame - beat(n).startFrame;
+
+/**
+ * Voiced segments of each voice clip, in seconds from the clip start, one per caption
+ * phrase (the kit chunker breaks after , . ? ! … and a closing quote after them).
+ *
+ * Measured with:
+ *   for i in 01 .. 11; do ffmpeg -i public/ep09/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
+ * plus a -35dB:d=0.08 pass for trailing silence: only clip 10 has any (4.771 s → end), so its last
+ * segment ends at 4.771; every other last segment ends at the clip's end.
+ *
+ * Merged silences (the phrase count must equal the caption's, or the kit falls back to spreading):
+ * - Beat 3 "His orders: never surrender." is ONE phrase (a colon doesn't break), though George pauses
+ *   0.788–1.225 s after "orders:". One segment [0, end]; scene cues use the measured pause directly
+ *   (ORDERS_PAUSE_END below).
+ * - Beat 6 "Then decades." has a 0.22 s breath inside it (3.791–4.010); the last two silences are merged.
+ *
+ * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
+ * phrase count kept equal to the caption's), or the captions drift off George's pauses
+ * and the scene cues (segLocal) land on the wrong words.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [
+    [0, 1.496], // In 1974,
+    [1.767, 4.072], // a Japanese soldier finally surrendered.
+    [4.696, 7.315], // The war had ended twenty-nine years earlier.
+  ],
+  2: [
+    [0, 4.498], // Hiroo Onoda had been sent to a Philippine island in 1944.
+  ],
+  3: [
+    [0, 2.433], // His orders: never surrender.
+  ],
+  4: [
+    [0, 1.472], // In 1945,
+    [1.698, 2.617], // the war ended.
+    [3.229, 4.633], // But he didn't believe it.
+  ],
+  5: [
+    [0, 3.301], // Leaflets fell from the sky saying the war was over.
+    [3.872, 5.569], // He thought they were enemy tricks.
+  ],
+  6: [
+    [0, 1.684], // So he stayed in the jungle.
+    [2.169, 2.999], // For years.
+    [3.45, 4.724], // Then decades.
+  ],
+  7: [
+    [0, 0.747], // Tragically,
+    [1.032, 4.675], // about thirty islanders were killed during his long holdout.
+  ],
+  8: [
+    [0, 1.459], // In 1974,
+    [1.757, 4.286], // a young Japanese traveller went looking for him.
+    [4.721, 5.616], // And found him.
+  ],
+  9: [
+    [0, 1.974], // Onoda still wouldn't surrender.
+    [2.542, 5.028], // Not unless his commanding officer ordered it.
+  ],
+  10: [
+    [0, 1.525], // So his old commander,
+    [1.784, 2.689], // now a bookseller,
+    [3.033, 4.771], // flew out and read him the order.
+  ],
+  11: [
+    [0, 1.601], // After twenty-nine years,
+    [1.988, 4.583], // Hiroo Onoda's war was finally over.
+  ],
+};
+
+/** Beat 3: seconds into the clip where "never surrender." starts (end of the pause after "His orders:"). */
+export const ORDERS_PAUSE_END = 1.225;
+
+/** Beat-local frame where voiced segment i of beat n starts. */
+export const segLocal = (n: number, i: number): number => {
+  const segs = VO_SEGMENTS[n];
+  const s = segs?.[Math.min(i, segs.length - 1)];
+  return voLocal(n) + Math.round((s ? s[0] : 0) * timeline.fps);
+};
+
+/** Beat-local frame where voiced segment i of beat n ends. */
+export const segEndLocal = (n: number, i: number): number => {
+  const segs = VO_SEGMENTS[n];
+  const s = segs?.[Math.min(i, segs.length - 1)];
+  return voLocal(n) + Math.round((s ? s[1] : 0) * timeline.fps);
+};
+
+/** 0..1 clamped linear ramp of `f` over [a, b]. */
+export const ramp = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / Math.max(1, b - a)));
+
+/** Smoothstep ease of a 0..1 value. */
+export const smooth = (t: number) => t * t * (3 - 2 * t);
+
+export type BeatProps = {
+  /** Beat-local frame (0 = first frame of this beat). */
+  beatFrame: number;
+  durationInFrames: number;
+};
--- docs/superpowers/sdd-ep09/snap/base3/package.json	2026-12-07 23:01:30
+++ package.json	2026-12-07 23:06:52
@@ -25,13 +25,15 @@
     "stills:ep06": "node scripts/render_beat_stills.mjs ep06",
     "stills:ep07": "node scripts/render_beat_stills.mjs ep07",
     "stills:ep08": "node scripts/render_beat_stills.mjs ep08",
+    "stills:ep09": "node scripts/render_beat_stills.mjs ep09",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-great-emu-war.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-eiffel-tower-con.mp4 --codec=h264",
     "render:ep03": "remotion render src/index.ts Ep03 out/ep03-dancing-plague.mp4 --codec=h264",
     "render:ep04": "remotion render src/index.ts Ep04 out/ep04-molasses-flood.mp4 --codec=h264",
     "render:ep05": "remotion render src/index.ts Ep05 out/ep05-war-of-the-bucket.mp4 --codec=h264",
     "render:ep06": "remotion render src/index.ts Ep06 out/ep06-napoleon-rabbits.mp4 --codec=h264",
-    "render:ep07": "remotion render src/index.ts Ep07 out/ep07-london-beer-flood.mp4 --codec=h264"
+    "render:ep07": "remotion render src/index.ts Ep07 out/ep07-london-beer-flood.mp4 --codec=h264",
+    "render:ep08": "remotion render src/index.ts Ep08 out/ep08-pig-war.mp4 --codec=h264"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",
```
