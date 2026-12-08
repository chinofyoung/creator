# Task 4 review package (diff vs snap/base4, ep08 only)
```diff
diff --color -ruN docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/Ep08.tsx src/episodes/ep08/Ep08.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/Ep08.tsx	2026-12-07 23:07:22
+++ src/episodes/ep08/Ep08.tsx	2026-12-07 23:14:22
@@ -10,7 +10,11 @@
 import { Beat04Bang } from "./scenes/Beat04Bang";
 import { Beat05Offer } from "./scenes/Beat05Offer";
 import { Beat06Landing } from "./scenes/Beat06Landing";
-import { placeholderBeat } from "./scenes/parts/Placeholder";
+import { Beat07Escalate } from "./scenes/Beat07Escalate";
+import { Beat08Admiral } from "./scenes/Beat08Admiral";
+import { Beat09TwelveYears } from "./scenes/Beat09TwelveYears";
+import { Beat10Kaiser } from "./scenes/Beat10Kaiser";
+import { Beat11OnePig } from "./scenes/Beat11OnePig";
 
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
@@ -19,11 +23,11 @@
   4: Beat04Bang,
   5: Beat05Offer,
   6: Beat06Landing,
-  7: placeholderBeat(7),
-  8: placeholderBeat(8),
-  9: placeholderBeat(9),
-  10: placeholderBeat(10),
-  11: placeholderBeat(11),
+  7: Beat07Escalate,
+  8: Beat08Admiral,
+  9: Beat09TwelveYears,
+  10: Beat10Kaiser,
+  11: Beat11OnePig,
 };
 
 const SFX_VOLUME = 0.6;
diff --color -ruN docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat07Escalate.tsx src/episodes/ep08/scenes/Beat07Escalate.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat07Escalate.tsx	1970-01-01 08:00:00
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
diff --color -ruN docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat08Admiral.tsx src/episodes/ep08/scenes/Beat08Admiral.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat08Admiral.tsx	1970-01-01 08:00:00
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
diff --color -ruN docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat09TwelveYears.tsx src/episodes/ep08/scenes/Beat09TwelveYears.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat09TwelveYears.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat09TwelveYears.tsx	2026-12-07 23:15:32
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
+const HORIZON = 720;
+const TABLE = { x: 475, y: 1270, s: 1.2 } as const;
+const US = { x: 175, y: 1330, s: 1.3 } as const;
+const GB = { x: 775, y: 1330, s: 1.3 } as const;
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
+          <Bunting x0={225} y0={768} x1={830} y1={746} sag={70} grow={smooth(ramp(f, sharing - 4, sharing + 18))} f={f} />
+          <Tent x={130} y={960} scale={1} side="us" facing="right" />
+          <Tent x={830} y={960} scale={1} side="british" />
+          {players > 0.01 && (
+            <g opacity={players}>
+              <Soldier1859 x={350} y={1060} scale={0.58} side="us" facing="right" pose="play" phase={swing} />
+              <Soldier1859 x={610} y={1060} scale={0.58} side="british" facing="left" pose="play" phase={swing} />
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
+        <YearCalendar x={475} y={215} f={f} from={FROM} to={TO} flips={flips} scale={0.95} />
+        <ImpactTicks x={475} y={400} f={f - lastFlip} r={240} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat10Kaiser.tsx src/episodes/ep08/scenes/Beat10Kaiser.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat10Kaiser.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat10Kaiser.tsx	2026-12-07 23:13:53
@@ -0,0 +1,81 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { IslandMap, MAP_ISLAND } from "../../../kit/figures/PigWarProps";
+import { Kaiser, KAISER_TAP_AT } from "../../../kit/figures/Kaiser";
+import { BeatProps, ramp, segEndLocal, segLocal, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { ImpactTicks } from "../../ep03/scenes/parts/Props";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+import { SideTag } from "./parts/Island";
+
+const MAP = { x: 500, y: 790, s: 1.25 } as const;
+const ISLE: [number, number] = [MAP.x + MAP_ISLAND[0] * MAP.s, MAP.y + MAP_ISLAND[1] * MAP.s];
+const KS = 2;
+/** The Kaiser stands so his tapping fingertip lands on San Juan Island. */
+const KAISER = { x: ISLE[0] - KAISER_TAP_AT[0] * KS, y: ISLE[1] - KAISER_TAP_AT[1] * KS } as const;
+const FLOOR = KAISER.y;
+const TAP_LEN = 14;
+
+/**
+ * Beat 10. A study wall with the island map pinned up, its border still wobbling. Kaiser Wilhelm I (spiked
+ * helmet, white mutton-chops) steps up on "the German Kaiser settled it" and taps the island: the border swings
+ * to the western channel and holds. On "The islands went to America" the island turns navy, and on the stamp
+ * sfx "SETTLED · 1872" slams down above the map.
+ */
+export const Beat10Kaiser: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const settled = segLocal(10, 1); // "the German Kaiser settled it."
+  const settledEnd = segEndLocal(10, 1);
+  const america = segLocal(10, 2); // "The islands went to America."
+  const stamp = sfxLocal(10, "stamp", 111);
+  // taps: a pair on "settled it", one more on "went to America"
+  const taps = [settled + 6, settled + 6 + TAP_LEN, america + 2];
+  const tapping = taps.find((t) => f >= t && f < t + TAP_LEN);
+  const phase = tapping === undefined ? 0 : (f - tapping) / TAP_LEN;
+  const pose = f >= settled - 2 ? "tap" : "stand";
+  // the border wobbles until the Kaiser's taps, then swings to Haro Strait (the US claim) and holds
+  const wobble = 0.5 + 0.5 * Math.sin((f / 30) * 2.4 - 1.2);
+  const settle = smooth(ramp(f, taps[1], settledEnd + 4));
+  const border = interpolate(settle, [0, 1], [wobble, 1]);
+  const navy = smooth(ramp(f, america + 4, america + 12));
+  const shake = jolt(f, stamp, 14, 12);
+  const inK = smooth(ramp(f, settled - 14, settled - 2));
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[ISLE[0], ISLE[1]]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          {/* study wall and floor */}
+          <rect x={-200} y={-200} width={1480} height={FLOOR + 200} fill={ink.paper} />
+          <rect x={-200} y={-200} width={1480} height={FLOOR + 200} fill="url(#ht-khaki)" opacity={0.25} />
+          {Array.from({ length: 12 }, (_, i) => -100 + i * 110).map((x) => (
+            <path key={x} d={`M${x},0 L${x},${FLOOR}`} stroke={ink.khaki} strokeWidth={6} opacity={0.35} />
+          ))}
+          <rect x={-200} y={FLOOR} width={1480} height={1000} fill={ink.navy} />
+          <rect x={-200} y={FLOOR} width={1480} height={1000} fill="url(#ht-ink)" opacity={0.25} />
+          <path d={`M-200,${FLOOR} L1280,${FLOOR}`} stroke={ink.outline} strokeWidth={8} />
+          <rect x={MAP.x - 320 * MAP.s} y={MAP.y - 270 * MAP.s} width={640 * MAP.s} height={540 * MAP.s} fill={ink.outline} transform="translate(14,16)" />
+          <IslandMap x={MAP.x} y={MAP.y} scale={MAP.s} border={border} />
+          {navy > 0.01 && (
+            <g opacity={navy}>
+              <IslandMap x={MAP.x} y={MAP.y} scale={MAP.s} border={border} owner="us" />
+            </g>
+          )}
+          {taps.map((t) => (
+            <ImpactTicks key={t} x={ISLE[0]} y={ISLE[1]} f={f - t - TAP_LEN / 2} r={70} />
+          ))}
+          <g transform={`translate(${interpolate(inK, [0, 1], [-300, 0])},0)`}>
+            <Kaiser x={KAISER.x} y={KAISER.y} scale={KS} facing="right" pose={pose} phase={phase} />
+          </g>
+        </Layer>
+      </PushIn>
+      <Layer>
+        <SideTag x={290} y={FLOOR + 70} text="KAISER WILHELM I" color={ink.navy} opacity={smooth(ramp(f, settled, settled + 8))} />
+        <InkedStamp f={f} at={stamp} text="SETTLED · 1872" x={520} y={300} color={ink.navy} size={64} rotateDeg={-4} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat11OnePig.tsx src/episodes/ep08/scenes/Beat11OnePig.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat11OnePig.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat11OnePig.tsx	2026-12-07 23:15:46
@@ -0,0 +1,110 @@
+import React from "react";
+import { spring } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { bodyFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Pig } from "../../../kit/figures/Pig";
+import { FramedPortrait } from "../../../kit/figures/PigWarProps";
+import { Soldier1859 } from "../../../kit/figures/Soldier1859";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Ground } from "./parts/Island";
+
+const FRAME = { x: 475, y: 1040, s: 1.55 } as const;
+/** The nail the portrait hangs from (it swings about this point). */
+const NAIL: [number, number] = [FRAME.x, FRAME.y - (184 + 150 + 70) * FRAME.s];
+const GROUND = 1330;
+
+/** The "THE ONLY CASUALTY" plate under the portrait: a mustard plaque with Oswald type, popping in at `at`. */
+const Plaque: React.FC<{ f: number; at: number; x: number; y: number }> = ({ f, at, x, y }) => {
+  const t = f - at;
+  if (t < 0) return null;
+  const p = spring({ frame: t, fps: 30, config: { damping: 10, stiffness: 220, mass: 0.6 } });
+  const text = "THE ONLY CASUALTY";
+  const size = 44;
+  const w = text.length * size * 0.56 + 70;
+  const h = size + 40;
+  return (
+    <g transform={`translate(${x},${y}) scale(${0.5 + 0.5 * p})`} opacity={Math.min(1, t / 3)}>
+      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={ink.outline} transform="translate(8,9)" />
+      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
+      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="url(#ht-khaki)" opacity={0.35} />
+      <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} rx={5} fill="none" stroke={ink.outline} strokeWidth={3} />
+      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={4} fill={ink.outline}>
+        {text}
+      </text>
+    </g>
+  );
+};
+
+/** Little mustard four-point twinkles around (x, y) for a beat after `at`. */
+const Twinkles: React.FC<{ f: number; at: number; x: number; y: number }> = ({ f, at, x, y }) => {
+  const t = f - at;
+  if (t < 0 || t > 30) return null;
+  const spots: [number, number, number][] = [
+    [-150, -220, 0],
+    [160, -170, 4],
+    [-190, 60, 8],
+    [180, 90, 2],
+    [0, -330, 6],
+  ];
+  return (
+    <g>
+      {spots.map(([dx, dy, d], i) => {
+        const k = Math.max(0, Math.min(1, (t - d) / 10));
+        const s = Math.sin(k * Math.PI) * 26;
+        if (s <= 0.5) return null;
+        return (
+          <path
+            key={i}
+            d={`M${x + dx},${y + dy - s} Q${x + dx + 3},${y + dy - 3} ${x + dx + s},${y + dy} Q${x + dx + 3},${y + dy + 3} ${x + dx},${y + dy + s} Q${x + dx - 3},${y + dy + 3} ${x + dx - s},${y + dy} Q${x + dx - 3},${y + dy - 3} ${x + dx},${y + dy - s}Z`}
+            fill={ink.mustard}
+            stroke={ink.outline}
+            strokeWidth={4}
+            strokeLinejoin="round"
+          />
+        );
+      })}
+    </g>
+  );
+};
+
+/**
+ * Beat 11, the button. On a soft mustard sunburst a small gilt oval portrait swings gently on its nail: the
+ * pig, sitting proud and smug in a tiny laurel wreath. A US infantryman and a Royal Marine stand either side.
+ * On "One pig." the plaque "THE ONLY CASUALTY" pops in beneath it and both soldiers raise their mugs to the
+ * pig in a gentle salute; on the ding a few twinkles light the frame. Affectionate, never morbid.
+ */
+export const Beat11OnePig: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const onePig = segLocal(11, 1); // "One pig."
+  const ding = sfxLocal(11, "ding", 98);
+  const swing = 5 * Math.sin(f / 10) * Math.exp(-f / 45);
+  const salute = f >= onePig + 4;
+  const nudge = salute ? Math.sin(smooth(ramp(f, onePig + 4, onePig + 16)) * Math.PI) * 10 : 0;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[FRAME.x, 800]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={FRAME.x} cy={760} rays={30} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f, 0.5)} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
+          <Ground y={GROUND} />
+          <g transform={`rotate(${swing} ${NAIL[0]} ${NAIL[1]})`}>
+            <FramedPortrait x={FRAME.x} y={FRAME.y} scale={FRAME.s}>
+              <Pig x={-14} y={4} scale={0.98} facing="right" pose="smug" laurel phase={(f / 40) % 1} />
+            </FramedPortrait>
+          </g>
+          <Twinkles f={f} at={ding} x={FRAME.x} y={FRAME.y - 290} />
+          <Soldier1859 x={130} y={GROUND + 6 - nudge} scale={1.05} side="us" facing="right" pose={salute ? "toast" : "stand"} />
+          <Soldier1859 x={820} y={GROUND + 6 - nudge} scale={1.05} side="british" facing="left" pose={salute ? "toast" : "stand"} />
+        </Layer>
+      </PushIn>
+      <Layer>
+        <Plaque f={f} at={onePig - 2} x={FRAME.x} y={FRAME.y + 90} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/parts/Escalate.tsx src/episodes/ep08/scenes/parts/Escalate.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/parts/Escalate.tsx	1970-01-01 08:00:00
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
diff --color -ruN docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/parts/Placeholder.tsx src/episodes/ep08/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/parts/Placeholder.tsx	2026-12-07 23:07:22
+++ src/episodes/ep08/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
@@ -1,19 +0,0 @@
-import React from "react";
-import { AbsoluteFill } from "remotion";
-import { Paper } from "../../../../kit/Paper";
-import { titleFont } from "../../../../kit/fonts";
-import { ink } from "../../../../kit/palette";
-import { BeatProps } from "../../timeline";
-
-/** Stand-in for a beat that Task 4 builds: plain paper with the beat number (captions still run over it). */
-export const placeholderBeat = (n: number): React.FC<BeatProps> => {
-  const P: React.FC<BeatProps> = () => (
-    <Paper>
-      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingRight: 130, paddingBottom: 200 }}>
-        <div style={{ fontFamily: titleFont, fontSize: 120, color: ink.navy, opacity: 0.35 }}>BEAT {n}</div>
-      </AbsoluteFill>
-    </Paper>
-  );
-  P.displayName = `Beat${String(n).padStart(2, "0")}Placeholder`;
-  return P;
-};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/parts/Years.tsx src/episodes/ep08/scenes/parts/Years.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/parts/Years.tsx	1970-01-01 08:00:00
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
```
