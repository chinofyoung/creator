```diff
diff --color -ruN docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/Ep06.tsx src/episodes/ep06/Ep06.tsx
--- docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/Ep06.tsx	2026-12-07 16:52:20
+++ src/episodes/ep06/Ep06.tsx	2026-12-07 17:03:26
@@ -3,14 +3,18 @@
 import { Captions, CaptionLine } from "../../kit/Captions";
 import { EndCard } from "../../kit/EndCard";
 import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
-import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
+import { beat, BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
 import { Beat01Hook } from "./scenes/Beat01Hook";
 import { Beat02Treaty } from "./scenes/Beat02Treaty";
 import { Beat03Berthier } from "./scenes/Beat03Berthier";
 import { Beat04Cages } from "./scenes/Beat04Cages";
 import { Beat05Charge } from "./scenes/Beat05Charge";
 import { Beat06Climb } from "./scenes/Beat06Climb";
-import { placeholderBeat } from "./scenes/parts/Placeholder";
+import { Beat07Whips } from "./scenes/Beat07Whips";
+import { Beat08Carriage } from "./scenes/Beat08Carriage";
+import { Beat09Tame } from "./scenes/Beat09Tame";
+import { Beat10Memoirs } from "./scenes/Beat10Memoirs";
+import { Beat11Defeated } from "./scenes/Beat11Defeated";
 
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
@@ -19,11 +23,11 @@
   4: Beat04Cages,
   5: Beat05Charge,
   6: Beat06Climb,
-  7: placeholderBeat(7),
-  8: placeholderBeat(8),
-  9: placeholderBeat(9),
-  10: placeholderBeat(10),
-  11: placeholderBeat(11),
+  7: Beat07Whips,
+  8: Beat08Carriage,
+  9: Beat09Tame,
+  10: Beat10Memoirs,
+  11: Beat11Defeated,
 };
 
 const SFX_VOLUME = 0.6;
@@ -35,6 +39,11 @@
  * beat 11 wahwah +14 frames.
  */
 const CAPPED = ["hop", "carriage", "wahwah"];
+/**
+ * Sfx layered on here rather than in timeline.json: the hop bed under beat 6 (the climb), so the swarm doesn't go
+ * silent between beat 5's and beat 7's. It is ambient (0.35) and capped at beat 6's end like the others.
+ */
+const EXTRA_SFX: Sfx[] = [{ file: "ep06/sfx/hop.wav", atFrame: beat(6).startFrame }];
 const FADE = 10;
 const keyOf = (file: string, keys: string[]) => keys.find((k) => file.includes(`/${k}.`));
 
@@ -102,7 +111,7 @@
           <Audio src={staticFile(b.vo)} />
         </Sequence>
       ))}
-      {[...beats.flatMap((b) => b.sfx), ...endCard.sfx].map((s, i) => (
+      {[...beats.flatMap((b) => b.sfx), ...EXTRA_SFX, ...endCard.sfx].map((s, i) => (
         <SfxClip key={`sfx${i}`} s={s} />
       ))}
       <Captions lines={CAPTION_LINES} />
diff --color -ruN docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/Beat06Climb.tsx src/episodes/ep06/scenes/Beat06Climb.tsx
--- docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/Beat06Climb.tsx	2026-12-07 16:52:20
+++ src/episodes/ep06/scenes/Beat06Climb.tsx	2026-12-07 16:54:45
@@ -9,18 +9,16 @@
 import { Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
 import { Plain } from "../../ep05/scenes/parts/Italy";
 import { Tufts } from "./parts/Meadow";
+import { HAT_RABBIT_K, hatSeat, hatTilt } from "./parts/HatSeat";
 
 const HORIZON = 1060;
 const GROUND = 1330;
 const NX = 470;
 const NS = 2.45;
-/**
- * Where the kit's hatRabbit sits in the hand-in-coat pose, Napoleon-local: (-8, BICORNE_TOP + 7) in head
- * space, through the hat lift (-9), the head's 1.12 scale and -4° tilt, the body's -2° lean about the hip
- * and the UP shift. The rabbit is then 0.7 × 1.12 of Napoleon's scale, tilted -6°.
- */
-const HAT_SEAT: [number, number] = [-21, -336];
-const HAT_RABBIT_S = 0.7 * 1.12 * 2.45;
+/** The hat rabbit's seat (Napoleon-local, hand-in-coat) and scale: shared with beat 11 (parts/HatSeat). */
+const HAT_SEAT = hatSeat("handInCoat");
+const HAT_RABBIT_S = HAT_RABBIT_K * NS;
+const HAT_TILT = hatTilt("handInCoat");
 /** Napoleon-local → screen. */
 const at = (lx: number, ly: number): [number, number] => [NX + lx * NS, GROUND + ly * NS];
 
@@ -88,7 +86,7 @@
           {/* the hat rabbit: drawn here in screen space rather than with Napoleon's hatRabbit prop
               (the nested kit rabbit's outlines over-thicken at close-up scale) */}
           {onHat && (
-            <g transform={`translate(${tremble},0) rotate(-6 ${seat[0]} ${seat[1]})`}>
+            <g transform={`translate(${tremble},0) rotate(${HAT_TILT} ${seat[0]} ${seat[1]})`}>
               <Rabbit x={seat[0]} y={seat[1]} scale={HAT_RABBIT_S} facing="right" pose="smug" phase={(f - leapAt) / 30} tint="paper" />
             </g>
           )}
diff --color -ruN docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/Beat07Whips.tsx src/episodes/ep06/scenes/Beat07Whips.tsx
--- docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/Beat07Whips.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat07Whips.tsx	2026-12-07 16:58:56
@@ -0,0 +1,86 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Carriage, CARRIAGE_BOX_SEAT, CARRIAGE_POLE_TIP, Coachman, Horse } from "../../../kit/figures/Coach";
+import { RabbitSwarm } from "../../../kit/figures/Rabbit";
+import { BeatProps, segLocal, sfxLocal } from "../timeline";
+import { Layer, PushIn, SkyDefs, SkyBands } from "../../ep01/scenes/parts/Backdrop";
+import { Hills, Plain } from "../../ep05/scenes/parts/Italy";
+import { Treeline, Tufts } from "./parts/Meadow";
+
+const HORIZON = 700;
+const GROUND = 1250;
+/** A carriage team (carriage facing right, coachman on the box, horse at the pole tip): [x, ground y, scale]. */
+type Team = [number, number, number];
+const FRONT: Team = [150, GROUND, 1.5];
+const BACK: Team = [540, 840, 0.55];
+/** Frames per whip cycle; the crack burst shows for about phase 0.55–0.92. */
+const WHIP = 24;
+
+/** Carriage-local → screen for a right-facing team. */
+const onTeam = ([x, y, s]: Team, [lx, ly]: [number, number]): [number, number] => [x + lx * s, y + ly * s];
+
+const TeamArt: React.FC<{ team: Team; whipPhase: number; horsePhase: number }> = ({ team, whipPhase, horsePhase }) => {
+  const [x, y, s] = team;
+  const seat = onTeam(team, CARRIAGE_BOX_SEAT);
+  const horseX = onTeam(team, CARRIAGE_POLE_TIP)[0] + 70 * s;
+  return (
+    <g>
+      <Horse x={horseX} y={y} scale={s} facing="right" phase={horsePhase} />
+      <Carriage x={x} y={y} scale={s} facing="right" />
+      <Coachman x={seat[0]} y={seat[1]} scale={s} facing="right" pose="whip" phase={whipPhase} />
+    </g>
+  );
+};
+
+/**
+ * Beat 7: the coachmen up on their box seats crack their whips, high in the AIR above their heads
+ * (the lash never comes near a rabbit). Below them the rabbit tide just keeps flowing past, hopping
+ * left on a loop, and on "The rabbits kept coming." a fresh wave pours in from the right and the
+ * whole tide picks up speed. About 190 rabbits in all, kept above the caption band; nobody is touched.
+ */
+export const Beat07Whips: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const crack = sfxLocal(7, "whip", 3);
+  const kept = segLocal(7, 1); // "The rabbits kept coming."
+  // the first crack burst lands on the whip sfx; the back coachman cracks half a cycle later
+  const whipFront = ((f - crack) / WHIP + 0.62) % 1;
+  const whipBack = ((f - crack) / WHIP + 0.12) % 1;
+  // tide travel (band widths): steady, then faster once "the rabbits kept coming" (integrated, no jump)
+  const flow = (f / 30) * 0.3 + (Math.max(0, f - kept) / 30) * 0.18;
+  const wave = Math.max(0, f - kept + 6) / 30;
+  const idle = 0.08 + Math.sin(f / 9) * 0.04;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[420, 1000]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
+          <SkyBands y0={HORIZON - 460} y1={HORIZON} opacity={0.35} />
+          <rect x={0} y={HORIZON - 300} width={1080} height={300} fill="url(#ht-mustard)" opacity={0.3} />
+          <Hills y={HORIZON} seed={71} amp={34} />
+          <Treeline y={HORIZON + 2} seed={29} size={32} />
+          <Plain y={HORIZON} seed={73} />
+          <Tufts y0={HORIZON + 30} y1={1760} n={34} seed={27} />
+          {/* the back team, small, by the treeline */}
+          <TeamArt team={BACK} whipPhase={whipBack} horsePhase={idle + 0.5} />
+          {/* the far tide, flowing left */}
+          <RabbitSwarm x={540} y={GROUND - 250} width={1500} depth={190} count={60} progress={flow * 0.75} seed={71} facing="left" rabbitScale={0.62} />
+          <RabbitSwarm x={540} y={GROUND - 60} width={1500} depth={130} count={50} progress={flow * 0.9} seed={75} facing="left" rabbitScale={0.85} />
+          {f >= kept - 6 && (
+            <RabbitSwarm x={540 + 1300} y={GROUND - 40} width={1300} depth={220} count={28} progress={wave * 0.5} seed={76} facing="left" rabbitScale={0.85} wrap={false} />
+          )}
+          {/* the front team, big: the coachman's whip cracks in the open sky above him */}
+          <TeamArt team={FRONT} whipPhase={whipFront} horsePhase={idle} />
+          {/* the mid tide streams past in front of the wheels and the horse's legs */}
+          <RabbitSwarm x={540} y={GROUND + 80} width={1500} depth={70} count={36} progress={flow} seed={72} facing="left" rabbitScale={1.0} />
+          {/* "kept coming": a fresh wave pours in from off the right edge and keeps on going */}
+          {f >= kept - 6 && (
+            <RabbitSwarm x={540 + 1300} y={GROUND + 80} width={1300} depth={60} count={18} progress={wave * 0.55} seed={73} facing="left" rabbitScale={1.0} wrap={false} />
+          )}
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/Beat08Carriage.tsx src/episodes/ep06/scenes/Beat08Carriage.tsx
--- docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/Beat08Carriage.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat08Carriage.tsx	2026-12-07 17:06:30
@@ -0,0 +1,172 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Napoleon } from "../../../kit/figures/Napoleon";
+import { Carriage, CARRIAGE_BOX_SEAT, CARRIAGE_POLE_TIP, CARRIAGE_STEP, Coachman, Horse } from "../../../kit/figures/Coach";
+import { Rabbit, RabbitPose, RabbitSwarm } from "../../../kit/figures/Rabbit";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { Dust, jolt, Layer, PushIn, rng, SkyDefs, SkyBands, SpeedLines, Sun } from "../../ep01/scenes/parts/Backdrop";
+import { Hills, Plain } from "../../ep05/scenes/parts/Italy";
+import { Treeline, Tufts } from "./parts/Meadow";
+
+const HORIZON = 700;
+const GROUND = 1250;
+const X0 = 420;
+const CS = 1.6;
+const NS = 1.5;
+/** Carriage-local door centre (door spans x -112..-20) and the two near wheels (radius 72 and 54). */
+const DOOR_X = -66;
+const RW: [number, number, number] = [-122, -74, 72];
+const FW: [number, number, number] = [112, -56, 54];
+const PRESSERS = 64;
+
+type Presser = { x: number; y: number; start: number; dur: number; climb: boolean; tint: "khaki" | "paper"; off: number; s: number; chaseDelay: number };
+
+/** The chasing crowd: each runs in from the left edge to a spot around the carriage's wheels and presses in. */
+const PRESS: Presser[] = (() => {
+  const r = rng(8081);
+  const wheels = [RW, FW].map(([lx, , rr]) => [X0 + lx * CS, rr * CS]);
+  return Array.from({ length: PRESSERS }, (): Presser => {
+    const near = r() < 0.35;
+    const y = near ? GROUND + 18 + r() * 52 : GROUND - 34 + r() * 50;
+    let x = 110 + r() * 620;
+    // the ones at the back row nearest a wheel stand up against it, paws on the rim
+    const w = wheels.find(([wx]) => Math.abs(wx - x) < 70);
+    const climb = !near && !!w && r() < 0.8;
+    if (climb && w) x = w[0] + (x < w[0] ? -w[1] * 0.75 : w[1] * 0.75);
+    const s = (0.72 + ((y - GROUND + 34) / 104) * 0.3) * (0.9 + r() * 0.2);
+    return { x, y, start: 4 + r() * 34, dur: 26 + r() * 16, climb, tint: r() < 0.7 ? "khaki" : "paper", off: r(), s, chaseDelay: 4 + r() * 14 };
+  }).sort((a, b) => a.y - b.y);
+})();
+
+/** Rabbits that hop up and ride along: [carriage-local spot, hop-up frame, tint, facing]. */
+const RIDERS: [[number, number], number, "khaki" | "paper", "left" | "right"][] = [
+  [[CARRIAGE_STEP[0] - 12, CARRIAGE_STEP[1]], 60, "paper", "right"],
+  [[CARRIAGE_STEP[0] + 16, CARRIAGE_STEP[1]], 66, "khaki", "left"],
+  [[-150, -276], 72, "khaki", "right"],
+];
+
+/**
+ * Beat 8: "The Emperor of France retreated..." Napoleon legs it across the meadow to his carriage, the
+ * crowd hot on his heels, dives in through the open door in a puff of dust, and the door slams. The
+ * rabbits press up against the wheels and a few hop onto the step (one even gets onto the roof). On
+ * "...to his carriage." the coachman cracks his whip in the air and the carriage pulls away right,
+ * stowaways and all, the crowd hopping after it. Kept facing right (the coachman's seat is only right that way).
+ */
+export const Beat08Carriage: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const slam = sfxLocal(8, "carriage", 69);
+  const toCarriage = segLocal(8, 1); // "to his carriage."
+  const depart = Math.max(slam, toCarriage) + 6;
+  const inAt = 54; // Napoleon dives in
+  const shutAt = slam - 9;
+  // carriage motion: still, then accelerating off to the right
+  const go = ramp(f, depart, durationInFrames);
+  const dx = 1150 * go * go;
+  const cx = X0 + dx;
+  const wheelPhase = dx / (2 * Math.PI * RW[2] * CS);
+  const door = f < shutAt ? 1 : 1 - Math.pow(ramp(f, shutAt, slam), 2);
+  const loc = ([lx, ly]: [number, number]): [number, number] => [cx + lx * CS, GROUND + ly * CS];
+  // Napoleon's dash: runs in from the left, a leap at the doorway, gone in a puff
+  const doorX = X0 + DOOR_X * CS;
+  const runT = ramp(f, 0, inAt - 8);
+  const nx = -160 + (doorX - 40 + 160) * runT;
+  const leapT = ramp(f, inAt - 8, inAt);
+  const nY = GROUND - Math.sin(leapT * Math.PI) * 70 - leapT * 60;
+  const shake = jolt(f, slam, 12, 10);
+  const seat = loc(CARRIAGE_BOX_SEAT);
+  const whipping = f >= depart - 6;
+  const flowFar = (f / 30) * 0.35;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[420, 1150]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
+          <SkyBands y0={HORIZON - 460} y1={HORIZON} opacity={0.35} />
+          <rect x={0} y={HORIZON - 300} width={1080} height={300} fill="url(#ht-mustard)" opacity={0.3} />
+          <Sun cx={790} cy={430} r={150} />
+          <Hills y={HORIZON} seed={81} amp={30} />
+          <Treeline y={HORIZON + 2} seed={33} size={34} />
+          <Plain y={HORIZON} seed={83} />
+          <Tufts y0={HORIZON + 30} y1={1760} n={34} seed={37} />
+          {/* the rest of the crowd pouring across the meadow behind, toward the carriage */}
+          <RabbitSwarm x={540} y={HORIZON + 200} width={1500} depth={170} count={70} progress={flowFar} seed={81} facing="right" rabbitScale={0.55} />
+          {/* the team */}
+          <Horse x={loc(CARRIAGE_POLE_TIP)[0] + 70 * CS} y={GROUND} scale={CS} facing="right" phase={f >= depart ? (f / 9) % 1 : 0.08} />
+          <Carriage x={cx} y={GROUND} scale={CS} facing="right" door={door} wheelPhase={wheelPhase} passenger={f >= inAt} />
+          <Coachman
+            x={seat[0]}
+            y={seat[1]}
+            scale={CS}
+            facing="right"
+            pose={whipping ? "whip" : "sit"}
+            phase={whipping ? ((f - depart + 6) / 22 + 0.3) % 1 : 0.72}
+            reinsTo={[180, 30]}
+          />
+          {/* stowaways: hop up from the ground onto the step (and the roof), then ride along */}
+          {RIDERS.map(([spot, at, tint, facing], i) => {
+            if (f < at - 8) return null;
+            const t = ramp(f, at - 8, at);
+            const to = loc(spot);
+            const from: [number, number] = [X0 + spot[0] * CS - 40, GROUND + 30];
+            const x = t < 1 ? from[0] + (to[0] - from[0]) * t : to[0];
+            const y = t < 1 ? from[1] + (to[1] - from[1]) * t - Math.sin(t * Math.PI) * 90 : to[1];
+            return (
+              <Rabbit key={i} x={x} y={y} scale={0.62} facing={facing} pose={t < 1 ? "hop" : "smug"} phase={t < 1 ? 0.2 + t * 0.6 : (f + i * 11) / 30} tint={tint} />
+            );
+          })}
+          {/* dust kicked up by the wheels as it pulls away */}
+          {go > 0.05 &&
+            [0, 1, 2].map((k) => {
+              const age = (f - depart + k * 5) % 15;
+              return <Dust key={k} x={loc([RW[0], 0])[0] - 90 - age * 8} y={GROUND - 30 - age * 2} r={30 + age * 3} opacity={1 - age / 15} />;
+            })}
+          {/* the pressing crowd: runs in, presses at the wheels; once the carriage goes, hops off after it */}
+          {PRESS.map((p, i) => {
+            if (f < p.start) return null;
+            const arrive = p.start + p.dur;
+            const sx = -80 - p.off * 120;
+            let x: number;
+            let pose: RabbitPose;
+            let phase: number;
+            if (f < arrive) {
+              x = sx + (p.x - sx) * smooth(ramp(f, p.start, arrive));
+              pose = p.off < 0.35 ? "run" : "hop";
+              phase = ((f - p.start) / (pose === "run" ? 9 : 12) + p.off) % 1;
+            } else if (f < depart + p.chaseDelay) {
+              x = p.x;
+              pose = p.climb && f < depart ? "climb" : "sit";
+              phase = ((f + p.off * 30) / (pose === "climb" ? 10 : 28)) % 1;
+            } else {
+              const t = f - depart - p.chaseDelay;
+              x = p.x + t * (7 + p.off * 5);
+              pose = "hop";
+              phase = (t / 12 + p.off) % 1;
+            }
+            const lift = pose === "climb" ? p.s * 26 : 0;
+            return <Rabbit key={i} x={x} y={p.y - lift} scale={p.s} facing="right" pose={pose} phase={phase} tint={p.tint} lite={p.s < 0.45} />;
+          })}
+          {/* Napoleon: the dash and the leap (dignified, hat on, hand clamped... mostly) */}
+          {f < inAt && (
+            <g>
+              {runT < 1 && <SpeedLines x={nx - 70} y={nY - 220} dx={1} dy={0} len={80} spread={70} n={3} w={6} />}
+              <Napoleon x={nx} y={nY} scale={NS} facing="right" pose="run" expression="shocked" phase={(f / 11) % 1} />
+            </g>
+          )}
+          {f >= inAt - 1 && f < inAt + 6 && (
+            <Dust x={doorX} y={GROUND - 160 * CS} r={60 + (f - inAt) * 6} />
+          )}
+          {/* the slam */}
+          {f >= slam && f < slam + 10 && (
+            <g opacity={1 - ramp(f, slam, slam + 10)}>
+              <SpeedLines x={doorX - 120} y={GROUND - 190 * CS} dx={-1} dy={-0.4} len={60} spread={50} n={3} w={6} />
+              <SpeedLines x={doorX + 30} y={GROUND - 250 * CS} dx={0.1} dy={-1} len={50} spread={50} n={3} w={6} />
+            </g>
+          )}
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/Beat09Tame.tsx src/episodes/ep06/scenes/Beat09Tame.tsx
--- docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/Beat09Tame.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat09Tame.tsx	2026-12-07 17:04:23
@@ -0,0 +1,148 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { bodyFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Berthier } from "../../../kit/figures/Berthier";
+import { Napoleon } from "../../../kit/figures/Napoleon";
+import { Farmer, FARMER_CRATE_AT, RabbitCrate } from "../../../kit/figures/HuntProps";
+import { Rabbit } from "../../../kit/figures/Rabbit";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Plain } from "../../ep05/scenes/parts/Italy";
+import { Carrot, CardTab, Coin, FlashCard, ThoughtBubble } from "./parts/Flashback";
+import { Treeline, Tufts } from "./parts/Meadow";
+
+/** Both cards share one frame: x, y, w, h. The card's ground line and horizon. */
+const CARD = { x: 70, y: 330, w: 860, h: 880 };
+const GROUND = 1150;
+const HORIZON = 900;
+const FARMER: [number, number] = [250, 2.0];
+const BERTHIER: [number, number] = [750, 2.0];
+const CRATE_S = 0.52 * FARMER[1];
+const CRATE_TO: [number, number] = [500, GROUND + 8];
+/** Card 2's hopeful audience: [x, scale, tint, hop offset]. The thinker is the first. */
+const AUDIENCE: [number, number, "khaki" | "paper", number][] = [
+  [630, 1.7, "paper", 0],
+  [790, 1.4, "khaki", 9],
+  [900, 1.25, "khaki", 4],
+  [730, 1.1, "paper", 14],
+  [860, 1.0, "khaki", 20],
+];
+
+/** The card's meadow: a pale horizon band and the khaki ground. */
+const CardMeadow: React.FC<{ seed: number }> = ({ seed }) => (
+  <g>
+    <rect x={CARD.x} y={HORIZON - 260} width={CARD.w} height={260} fill="url(#ht-mustard)" opacity={0.35} />
+    <Treeline y={HORIZON + 2} seed={seed} size={30} x0={CARD.x} x1={CARD.x + CARD.w + 40} />
+    <Plain y={HORIZON} seed={seed + 1} />
+    <Tufts y0={HORIZON + 20} y1={CARD.y + CARD.h} n={18} seed={seed + 2} />
+  </g>
+);
+
+/** A paper tag tied to the crate reading "TAME". */
+const TameTag: React.FC<{ x: number; y: number; swing: number }> = ({ x, y, swing }) => (
+  <g transform={`translate(${x},${y}) rotate(${swing})`}>
+    <path d="M0,0 L0,26" stroke={ink.outline} strokeWidth={4} />
+    <path d="M-52,26 L44,26 L60,50 L44,74 L-52,74Z" fill={ink.outline} transform="translate(5,6)" />
+    <path d="M-52,26 L44,26 L60,50 L44,74 L-52,74Z" fill={ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+    <circle cx={46} cy={50} r={5} fill={ink.outline} />
+    <text x={-4} y={64} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={3} fill={ink.brick}>
+      TAME
+    </text>
+  </g>
+);
+
+/**
+ * Beat 9, a flashback card. "The problem?" The card drops in. "Berthier had bought tame rabbits from
+ * farmers." A beaming farmer holds out a crate; Berthier pays (coins arc over), the crate changes
+ * hands, a "TAME" tag swinging off it, and it opens on a fluffy paper rabbit who hops out and sits.
+ * On the ding ("They thought Napoleon had food.") a second card slides in: Napoleon, hand in his coat
+ * (surely hiding a snack), and a ring of hopeful rabbits; the nearest one thinks of a carrot.
+ */
+export const Beat09Tame: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const bought = segLocal(9, 1); // "Berthier had bought tame rabbits from farmers."
+  const food = sfxLocal(9, "ding", 132); // "They thought Napoleon had food."
+  const cardIn = interpolate(enter(f, 0, 13, 150), [0, 1], [-1400, 0]);
+  const swap = smooth(ramp(f, food - 8, food + 4));
+  // the trade: coins arc from Berthier to the farmer, then the crate goes the other way
+  const coinT = (i: number) => ramp(f, bought + 8 + i * 5, bought + 24 + i * 5);
+  const handAt = bought + 36;
+  const crateT = smooth(ramp(f, handAt, handAt + 16));
+  const fromCrate: [number, number] = [FARMER[0] + FARMER_CRATE_AT[0] * FARMER[1], GROUND + FARMER_CRATE_AT[1] * FARMER[1]];
+  const cx = fromCrate[0] + (CRATE_TO[0] - fromCrate[0]) * crateT;
+  const cy = fromCrate[1] + (CRATE_TO[1] - fromCrate[1]) * crateT - Math.sin(crateT * Math.PI) * 60;
+  const open = smooth(ramp(f, handAt + 22, handAt + 32)) * 0.85;
+  const hopOut = ramp(f, handAt + 34, handAt + 46);
+  const swing = Math.sin(f / 6) * 8 * (crateT > 0 && crateT < 1 ? 2 : 1);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[500, 800]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={1920} fill={ink.navy} />
+          <g opacity={0.5}>
+            <Sunburst cx={500} cy={780} rays={22} color={ink.navy2} altColor={ink.navy} rotateDeg={raysDeg(f, -1)} />
+          </g>
+          {/* card 1: the purchase */}
+          {swap < 1 && (
+            <g transform={`translate(${-1250 * swap},${cardIn})`}>
+              <FlashCard id="ep06-b9-card1" {...CARD} rotateDeg={-2}>
+                <CardMeadow seed={91} />
+                <Berthier x={BERTHIER[0]} y={GROUND} scale={BERTHIER[1]} facing="left" pose="tick" phase={(f / 14) % 1} ticks={Math.min(5, Math.floor(ramp(f, handAt, handAt + 50) * 3) + 1)} />
+                <Farmer x={FARMER[0]} y={GROUND} scale={FARMER[1]} facing="right" carrying={crateT === 0} />
+                {[0, 1, 2].map((i) => {
+                  const t = coinT(i);
+                  if (t <= 0 || t >= 1) return null;
+                  const x = 680 + (390 - 680) * t;
+                  const y = 820 + (880 - 820) * t - Math.sin(t * Math.PI) * 170;
+                  return <Coin key={i} x={x} y={y} r={20} spin={t * 2} />;
+                })}
+                {crateT > 0 && (
+                  <g>
+                    <RabbitCrate x={cx} y={cy} scale={CRATE_S} open={open} />
+                    <TameTag x={cx - 70 * CRATE_S} y={cy - 150 * CRATE_S} swing={swing} />
+                  </g>
+                )}
+                {hopOut > 0 && (
+                  <Rabbit
+                    x={CRATE_TO[0] + 60 + hopOut * 110}
+                    y={GROUND + 30 - Math.sin(hopOut * Math.PI) * 50}
+                    scale={1.15}
+                    facing="right"
+                    pose={hopOut < 1 ? "hop" : "sit"}
+                    phase={hopOut < 1 ? 0.2 + hopOut * 0.6 : (f / 26) % 1}
+                    tint="paper"
+                  />
+                )}
+              </FlashCard>
+              <CardTab x={CARD.x + 40} y={CARD.y - 4} text="FLASHBACK" />
+            </g>
+          )}
+          {/* card 2: what the rabbits thought */}
+          {swap > 0 && (
+            <g transform={`translate(${1250 * (1 - swap)},0)`}>
+              <FlashCard id="ep06-b9-card2" {...CARD} rotateDeg={2}>
+                <CardMeadow seed={95} />
+                <Napoleon x={300} y={GROUND} scale={2.0} facing="right" pose="handInCoat" expression="shocked" />
+                {AUDIENCE.slice()
+                  .reverse()
+                  .map(([x, s, tint, off], i) => {
+                    const hop = Math.max(0, Math.sin(((f + off) / 16) * Math.PI));
+                    const y = GROUND + 30 - (s < 1.2 ? 50 : 0) - (i < 4 ? hop * 18 : 0);
+                    return <Rabbit key={x} x={x} y={y} scale={s} facing="left" pose="sit" phase={((f + off * 3) / 24) % 1} tint={tint} />;
+                  })}
+              </FlashCard>
+              <ThoughtBubble f={f} at={food} x={750} y={640} r={140} tx={590} ty={1000}>
+                <Carrot x={750} y={642} scale={1.05} rotateDeg={-30} />
+              </ThoughtBubble>
+            </g>
+          )}
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/Beat10Memoirs.tsx src/episodes/ep06/scenes/Beat10Memoirs.tsx
--- docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/Beat10Memoirs.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat10Memoirs.tsx	2026-12-07 17:02:14
@@ -0,0 +1,104 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { MemoirBook } from "../../../kit/figures/HuntProps";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, Layer, rng, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { NameTag } from "./parts/Meadow";
+
+const BOOK_X = 540;
+const BOOK_Y = 1250;
+const BOOK_S = 2.0;
+/** Screen point of the rabbit sketch on the open book's right page (MemoirBook draws it at local (-4, -74) + the open shift). */
+const SKETCH: [number, number] = [BOOK_X + (96 + 0) * BOOK_S, BOOK_Y - 74 * BOOK_S];
+
+/** Top-down writing desk: khaki planks with grain, and a pool of lamplight. */
+const Desk: React.FC = () => {
+  const r = rng(1010);
+  return (
+    <g>
+      <rect x={0} y={0} width={1080} height={1920} fill={ink.khaki} />
+      <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-navy)" opacity={0.28} />
+      {Array.from({ length: 7 }, (_, i) => {
+        const x = i * 170 - 30;
+        return (
+          <g key={i}>
+            <path d={`M${x},0 L${x},1920`} stroke={ink.outline} strokeWidth={6} opacity={0.7} />
+            {Array.from({ length: 5 }, (_, j) => {
+              const gy = r() * 1920;
+              const gx = x + 30 + r() * 110;
+              return <path key={j} d={`M${gx},${gy} q${12 + r() * 10},${60} 0,${130 + r() * 80}`} stroke={ink.outline} strokeWidth={3} fill="none" opacity={0.3} />;
+            })}
+          </g>
+        );
+      })}
+      {/* the lamplight */}
+      <circle cx={540} cy={900} r={760} fill="url(#ht-mustard)" opacity={0.5} />
+      <circle cx={540} cy={900} r={520} fill={ink.mustard} opacity={0.18} />
+    </g>
+  );
+};
+
+/** An ink pot with a quill standing in it. Base centre (x, y). */
+const InkPot: React.FC<{ x: number; y: number; wiggle: number }> = ({ x, y, wiggle }) => (
+  <g transform={`translate(${x},${y})`}>
+    <ellipse cx={8} cy={6} rx={70} ry={22} fill={ink.outline} opacity={0.35} />
+    <path d="M-56,0 Q-62,-70 -30,-86 L30,-86 Q62,-70 56,0Z" fill={ink.outline} transform="translate(7,7)" />
+    <path d="M-56,0 Q-62,-70 -30,-86 L30,-86 Q62,-70 56,0Z" fill={ink.navy} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+    <path d="M-40,-20 Q-44,-60 -24,-72" stroke={ink.paper} strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />
+    <rect x={-30} y={-104} width={60} height={20} rx={4} fill={ink.outline} />
+    <g transform={`rotate(${18 + wiggle} 0 -96)`}>
+      <path d="M0,-96 Q-30,-200 10,-300 Q30,-210 6,-96Z" fill={ink.paper} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+      <path d="M3,-100 Q-4,-200 10,-290" stroke={ink.outline} strokeWidth={4} fill="none" />
+    </g>
+  </g>
+);
+
+/** Round wire spectacles, folded. Centre (x, y). */
+const Spectacles: React.FC<{ x: number; y: number }> = ({ x, y }) => (
+  <g transform={`translate(${x},${y}) rotate(-14)`} fill="none" stroke={ink.outline} strokeLinecap="round">
+    <circle cx={-44} cy={0} r={36} strokeWidth={8} fill={ink.paper} fillOpacity={0.35} />
+    <circle cx={44} cy={0} r={36} strokeWidth={8} fill={ink.paper} fillOpacity={0.35} />
+    <path d="M-10,-4 Q0,-14 10,-4" strokeWidth={7} />
+    <path d="M-80,-4 L-130,22 M80,-4 L120,30" strokeWidth={6} />
+    <path d="M-58,-14 L-40,-22" stroke={ink.paper} strokeWidth={5} opacity={0.8} />
+  </g>
+);
+
+/**
+ * Beat 10: "At least..." An old leather book whooshes onto a lamplit desk: "MEMOIRS · GEN.
+ * THIÉBAULT". On "that's how one general told it in his memoirs" it falls open on a page with a
+ * little rabbit sketch, and the camera eases in on it. One man's story, told in his own book.
+ */
+export const Beat10Memoirs: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const whoosh = sfxLocal(10, "whoosh", 3);
+  const told = segLocal(10, 1); // "that's how one general told it in his memoirs."
+  const slide = interpolate(enter(f, whoosh - 2, 13, 150), [0, 1], [1100, 0]);
+  const open = smooth(ramp(f, told + 4, told + 30));
+  // camera: hold on the cover, then push in toward the rabbit sketch once the book is open
+  const push = smooth(ramp(f, told + 26, durationInFrames));
+  const zoom = 1 + push * 0.32;
+  const origin = SKETCH;
+  return (
+    <Paper>
+      <div style={{ position: "absolute", inset: 0, transform: `scale(${zoom})`, transformOrigin: `${origin[0]}px ${origin[1] - 120}px` }}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Desk />
+          <Spectacles x={230} y={560} />
+          <InkPot x={860} y={640} wiggle={Math.sin(f / 10) * 2} />
+          <g transform={`translate(0,${slide}) rotate(${-3 * (1 - open)} ${BOOK_X} ${BOOK_Y})`}>
+            <ellipse cx={BOOK_X + 20} cy={BOOK_Y + 16} rx={220 + open * 240} ry={30} fill={ink.outline} opacity={0.35} />
+            <MemoirBook x={BOOK_X} y={BOOK_Y} scale={BOOK_S} open={open} />
+          </g>
+        </Layer>
+      </div>
+      <Layer>
+        <NameTag f={f} at={told} x={330} y={330} title="THIÉBAULT" sub="ONE GENERAL'S MEMOIRS" rotateDeg={-3} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/Beat11Defeated.tsx src/episodes/ep06/scenes/Beat11Defeated.tsx
--- docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/Beat11Defeated.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat11Defeated.tsx	2026-12-07 17:04:54
@@ -0,0 +1,142 @@
+import React from "react";
+import { interpolate, spring } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { titleFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Napoleon } from "../../../kit/figures/Napoleon";
+import { Rabbit } from "../../../kit/figures/Rabbit";
+import { BeatProps, ramp, segLocal, sfxLocal } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, rng, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+import { HAT_RABBIT_K, hatSeat, hatTilt } from "./parts/HatSeat";
+
+const NX = 470;
+const TOP = 1160; // plinth top, where he stands
+const NS = 2.0;
+/** The hat rabbit, drawn on its own at the victory-pose seat (not the kit's hatRabbit: its outlines blob at this scale). */
+const SEAT = hatSeat("victory");
+const HAT_S = HAT_RABBIT_K * NS;
+const TILT = hatTilt("victory");
+const seatAt: [number, number] = [NX + SEAT[0] * NS, TOP + SEAT[1] * NS];
+
+/** The crowd that gathers round the plinth on "Defeated...": [x, ground y, scale, tint, facing, arrive offset]. */
+const CROWD: [number, number, number, "khaki" | "paper", "left" | "right", number][] = (() => {
+  const r = rng(1111);
+  // up on the plinth top beside his boots, then on the grass in front (kept above the caption band)
+  const spots: [number, number][] = [
+    [282, TOP + 4], [612, TOP + 2], [352, TOP + 6], [670, TOP + 4],
+    [80, TOP + 128], [170, TOP + 150], [262, TOP + 138], [350, TOP + 156], [580, TOP + 152], [668, TOP + 136], [770, TOP + 150], [860, TOP + 130], [960, TOP + 146],
+  ];
+  return spots.map(([x, y], i) => [x, y, (y > TOP + 40 ? 1.25 : 1.0) * (0.9 + r() * 0.2), r() < 0.65 ? "khaki" : "paper", x < NX ? "right" : "left", i * 2.4]);
+})();
+
+/** A brick ribbon banner with an Anton line, sliding in from the left at `at`. */
+const Banner: React.FC<{ f: number; at: number; text: string; y: number }> = ({ f, at, text, y }) => {
+  const t = f - at;
+  if (t < 0) return null;
+  const p = spring({ frame: t, fps: 30, config: { damping: 11, stiffness: 190, mass: 0.7 } });
+  const d = `M60,${y - 58} L960,${y - 72} L942,${y} L960,${y + 72} L60,${y + 58} L78,${y}Z`;
+  return (
+    <g transform={`translate(${interpolate(p, [0, 1], [-1100, 0])},0) rotate(-2 505 ${y})`}>
+      <path d={d} fill={ink.outline} transform="translate(8,9)" />
+      <path d={d} fill={ink.brick} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
+      <path d={`M110,${y - 46} L910,${y - 58} M110,${y + 46} L910,${y + 58}`} stroke={ink.paper} strokeWidth={3} opacity={0.8} />
+      <text x={505} y={y + 26} textAnchor="middle" fontFamily={titleFont} fontSize={74} textLength={760} lengthAdjust="spacingAndGlyphs" fill={ink.paper} stroke={ink.outline} strokeWidth={8} paintOrder="stroke" strokeLinejoin="round">
+        {text}
+      </text>
+    </g>
+  );
+};
+
+/** The heroic plinth: an inked stone block under his boots. */
+const Plinth: React.FC = () => (
+  <g>
+    <path d={`M${NX - 250},${TOP + 160} L${NX + 250},${TOP + 160} L${NX + 220},${TOP} L${NX - 220},${TOP}Z`} fill={ink.outline} transform="translate(10,10)" />
+    <path d={`M${NX - 250},${TOP + 160} L${NX + 250},${TOP + 160} L${NX + 220},${TOP} L${NX - 220},${TOP}Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+    <path d={`M${NX - 250},${TOP + 160} L${NX + 250},${TOP + 160} L${NX + 220},${TOP} L${NX - 220},${TOP}Z`} fill="url(#ht-khaki)" opacity={0.55} />
+    <path d={`M${NX - 228},${TOP + 34} L${NX + 228},${TOP + 34}`} stroke={ink.outline} strokeWidth={5} />
+    <path d={`M${NX - 140},${TOP + 70} L${NX - 120},${TOP + 110} M${NX + 150},${TOP + 60} L${NX + 166},${TOP + 96}`} stroke={ink.outline} strokeWidth={4} opacity={0.6} />
+  </g>
+);
+
+/**
+ * Beat 11: "Europe's greatest general." Napoleon on a plinth in the poster victory pose, arm raised,
+ * over a sunburst, under a banner. "Defeated..." His face falls, and rabbits gather round the plinth.
+ * "...by bunnies." One bounds up onto his bicorne and sits there, smugly. The DEFEATED stamp lands on
+ * the wah-wah. He holds the pose to the end: dignified, mostly.
+ */
+export const Beat11Defeated: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const defeated = segLocal(11, 1); // "Defeated..."
+  const bunnies = segLocal(11, 2); // "by bunnies."
+  const stampAt = sfxLocal(11, "stamp", 135);
+  const rise = interpolate(enter(f, 0, 14, 120), [0, 1], [260, 0]);
+  const glum = f >= defeated + 4;
+  const leapAt = bunnies - 4;
+  const leapT = ramp(f, leapAt, leapAt + 12);
+  const onHat = f >= leapAt + 12;
+  const from: [number, number] = [NX + 260, TOP + 6];
+  const shake = jolt(f, stampAt, 12, 10);
+  const droop = f >= stampAt + 3 ? Math.sin((f - stampAt) * 1.6) * 2 * Math.max(0, 1 - (f - stampAt) / 30) : 0;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[NX, 900]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={NX} cy={800} rays={28} color={ink.navy} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-paper)" opacity={0.18} />
+          <g transform={`translate(0,${rise})`}>
+            {/* the big poster sun behind him */}
+            <circle cx={NX + 10} cy={830} r={300} fill={ink.outline} transform="translate(10,10)" />
+            <circle cx={NX + 10} cy={830} r={300} fill={ink.mustard} stroke={ink.outline} strokeWidth={8} />
+            <circle cx={NX + 10} cy={830} r={300} fill="url(#ht-brick)" opacity={0.28} />
+            <circle cx={NX + 10} cy={830} r={250} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.5} />
+            {/* ground */}
+            <path d={`M-40,${TOP + 110} Q540,${TOP + 70} 1120,${TOP + 100} L1120,1960 L-40,1960Z`} fill={ink.khaki} stroke={ink.outline} strokeWidth={7} />
+            <path d={`M-40,${TOP + 110} Q540,${TOP + 70} 1120,${TOP + 100} L1120,1960 L-40,1960Z`} fill="url(#ht-navy)" opacity={0.2} />
+            <Plinth />
+            {/* the crowd behind the plinth's front edge (the ones up on the plinth top) */}
+            {CROWD.filter(([, y]) => y < TOP + 40).map(([x, y, s, tint, facing, off], i) => {
+              const t = ramp(f, defeated + off, defeated + off + 10);
+              if (t <= 0) return null;
+              return <Rabbit key={`b${i}`} x={x} y={y - Math.sin(t * Math.PI) * 50} scale={s} facing={facing} pose={t < 1 ? "hop" : "sit"} phase={t < 1 ? 0.2 + t * 0.6 : ((f + off * 7) / 26) % 1} tint={tint} />;
+            })}
+            <Napoleon x={NX + droop} y={TOP} scale={NS} facing="right" pose="victory" expression={glum ? "glum" : "proud"} />
+            {/* the hat rabbit: a bound from the plinth to the crown, then it sits there, smug */}
+            {leapT > 0 && !onHat && (
+              <Rabbit
+                x={from[0] + (seatAt[0] - from[0]) * leapT}
+                y={from[1] + (seatAt[1] - from[1]) * leapT - Math.sin(leapT * Math.PI) * 160}
+                scale={HAT_S}
+                facing="left"
+                pose="hop"
+                phase={0.2 + leapT * 0.6}
+                tint="paper"
+              />
+            )}
+            {onHat && (
+              <g transform={`translate(${droop},0) rotate(${TILT} ${seatAt[0]} ${seatAt[1]})`}>
+                <Rabbit x={seatAt[0]} y={seatAt[1]} scale={HAT_S} facing="right" pose="smug" phase={(f - leapAt) / 30} tint="paper" />
+              </g>
+            )}
+            {/* the crowd in front, on the grass */}
+            {CROWD.filter(([, y]) => y >= TOP + 40).map(([x, y, s, tint, facing, off], i) => {
+              const t = ramp(f, defeated + off, defeated + off + 10);
+              if (t <= 0) return null;
+              const x0 = x < NX ? -80 : 1160;
+              return (
+                <Rabbit key={`f${i}`} x={x0 + (x - x0) * t} y={y - Math.sin(t * Math.PI) * 40} scale={s} facing={facing} pose={t < 1 ? "hop" : "sit"} phase={t < 1 ? (t * 3) % 1 : ((f + off * 7) / 26) % 1} tint={tint} />
+              );
+            })}
+          </g>
+        </Layer>
+      </PushIn>
+      <Layer>
+        <Banner f={f} at={4} text="EUROPE'S GREATEST GENERAL" y={210} />
+        <InkedStamp f={f} at={stampAt} text="DEFEATED" x={510} y={960} color={ink.brick} size={140} rotateDeg={-12} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/parts/Flashback.tsx src/episodes/ep06/scenes/parts/Flashback.tsx
--- docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/parts/Flashback.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/parts/Flashback.tsx	2026-12-07 17:00:52
@@ -0,0 +1,125 @@
+import React from "react";
+import { spring } from "remotion";
+import { bodyFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+
+/**
+ * Beat 9's flashback pieces: an inked vintage card with a clipped scene inside, a thought bubble,
+ * a carrot and a coin. SVG, screen coordinates.
+ */
+
+/** A paper card (brick double rule, off-register shadow) whose children are clipped to its inside. */
+export const FlashCard: React.FC<{ id: string; x: number; y: number; w: number; h: number; rotateDeg?: number; children: React.ReactNode }> = ({
+  id,
+  x,
+  y,
+  w,
+  h,
+  rotateDeg = 0,
+  children,
+}) => (
+  <g transform={`rotate(${rotateDeg} ${x + w / 2} ${y + h / 2})`}>
+    <defs>
+      <clipPath id={id}>
+        <rect x={x + 22} y={y + 22} width={w - 44} height={h - 44} />
+      </clipPath>
+    </defs>
+    <rect x={x + 14} y={y + 16} width={w} height={h} rx={10} fill={ink.outline} />
+    <rect x={x} y={y} width={w} height={h} rx={10} fill={ink.paper} stroke={ink.outline} strokeWidth={8} />
+    <g clipPath={`url(#${id})`}>
+      <rect x={x} y={y} width={w} height={h} fill={ink.paper} />
+      {children}
+      {/* a sepia wash over the memory */}
+      <rect x={x} y={y} width={w} height={h} fill="url(#ht-mustard)" opacity={0.22} />
+    </g>
+    <rect x={x + 22} y={y + 22} width={w - 44} height={h - 44} fill="none" stroke={ink.outline} strokeWidth={6} />
+    <rect x={x + 12} y={y + 12} width={w - 24} height={h - 24} rx={6} fill="none" stroke={ink.brick} strokeWidth={4} />
+  </g>
+);
+
+/** A brick tab with an Oswald label, sitting on a card's top edge. Left x, baseline-ish centre y. */
+export const CardTab: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => {
+  const w = text.length * 26 + 50;
+  return (
+    <g>
+      <path d={`M${x + 6},${y + 34} L${x + 18},${y - 30} L${x + w - 18},${y - 30} L${x + w - 6},${y + 34}Z`} fill={ink.outline} transform="translate(6,6)" />
+      <path d={`M${x + 6},${y + 34} L${x + 18},${y - 30} L${x + w - 18},${y - 30} L${x + w - 6},${y + 34}Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+      <text x={x + w / 2} y={y + 14} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={40} letterSpacing={5} fill={ink.paper}>
+        {text}
+      </text>
+    </g>
+  );
+};
+
+/** A carrot lying at an angle: mustard root with brick bands, khaki leaves. Centre (x, y), ~1 = 150 px long. */
+export const Carrot: React.FC<{ x: number; y: number; scale?: number; rotateDeg?: number }> = ({ x, y, scale = 1, rotateDeg = -35 }) => (
+  <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${scale})`}>
+    <path d="M-50,-8 Q-62,-30 -70,-46 M-50,0 Q-74,-8 -92,-6 M-50,6 Q-70,22 -84,36" stroke={ink.outline} strokeWidth={16} strokeLinecap="round" fill="none" />
+    <path d="M-50,-8 Q-62,-30 -70,-46 M-50,0 Q-74,-8 -92,-6 M-50,6 Q-70,22 -84,36" stroke={ink.khaki} strokeWidth={8} strokeLinecap="round" fill="none" />
+    <path d="M-52,-22 Q-40,-28 -20,-24 L80,-2 Q90,0 80,4 L-20,26 Q-40,30 -52,22 Q-60,0 -52,-22Z" fill={ink.outline} transform="translate(5,6)" />
+    <path d="M-52,-22 Q-40,-28 -20,-24 L80,-2 Q90,0 80,4 L-20,26 Q-40,30 -52,22 Q-60,0 -52,-22Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+    <path d="M-52,-22 Q-40,-28 -20,-24 L80,-2 Q90,0 80,4 L-20,26 Q-40,30 -52,22 Q-60,0 -52,-22Z" fill="url(#ht-brick)" opacity={0.45} />
+    <path d="M-24,-18 L-20,-6 M0,-14 L4,-2 M26,-8 L28,0 M-14,22 L-10,12 M14,14 L16,6" stroke={ink.outline} strokeWidth={4} strokeLinecap="round" />
+  </g>
+);
+
+/**
+ * A thought bubble that pops in at `at`: a puffy cloud centred (x, y) of radius r, with a trail of
+ * three shrinking puffs down to (tx, ty) (the thinker's head). Children are drawn inside, centred.
+ */
+export const ThoughtBubble: React.FC<{ f: number; at: number; x: number; y: number; r: number; tx: number; ty: number; children?: React.ReactNode }> = ({
+  f,
+  at,
+  x,
+  y,
+  r,
+  tx,
+  ty,
+  children,
+}) => {
+  const t = f - at;
+  if (t < 0) return null;
+  const pop = (d: number) => spring({ frame: t - d, fps: 30, config: { damping: 10, stiffness: 220, mass: 0.6 } });
+  const lobes = Array.from({ length: 9 }, (_, i) => {
+    const a = (i / 9) * Math.PI * 2;
+    return [x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.62, r * 0.42] as const;
+  });
+  const cloud = (fill: string, sw: number, dx = 0, dy = 0) => (
+    <g transform={`translate(${dx},${dy})`}>
+      {lobes.map(([cx, cy, rr], i) => (
+        <circle key={i} cx={cx} cy={cy} r={rr} fill={fill} stroke={ink.outline} strokeWidth={sw} />
+      ))}
+      <ellipse cx={x} cy={y} rx={r * 0.85} ry={r * 0.68} fill={fill} />
+    </g>
+  );
+  const trail = [0.3, 0.55, 0.78].map((k, i) => {
+    const s = pop(i * 2);
+    const cx = tx + (x - tx) * k;
+    const cy = ty + (y - ty) * k + r * 0.3 * k;
+    const rr = (10 + i * 7) * (r / 120) * s;
+    return <circle key={i} cx={cx} cy={cy} r={rr} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />;
+  });
+  const s = pop(6);
+  return (
+    <g>
+      {trail}
+      <g transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>
+        {cloud(ink.outline, 0, 8, 9)}
+        {cloud(ink.paper, 12)}
+        {cloud(ink.paper, 0)}
+        {children}
+      </g>
+    </g>
+  );
+};
+
+/** A small mustard coin, face-on (squash with `spin` 0..1 for a flip). */
+export const Coin: React.FC<{ x: number; y: number; r?: number; spin?: number }> = ({ x, y, r = 16, spin = 0 }) => {
+  const sx = Math.max(0.15, Math.abs(Math.cos(spin * Math.PI * 2)));
+  return (
+    <g transform={`translate(${x},${y}) scale(${sx},1)`}>
+      <circle r={r} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
+      <circle r={r * 0.6} fill="none" stroke={ink.outline} strokeWidth={2.5} opacity={0.6} />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/parts/HatSeat.ts src/episodes/ep06/scenes/parts/HatSeat.ts
--- docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/parts/HatSeat.ts	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/parts/HatSeat.ts	2026-12-07 16:54:40
@@ -0,0 +1,44 @@
+import { BICORNE_TOP } from "../../../../kit/figures/napoleonic";
+
+/**
+ * Where a rabbit sits on Napoleon's bicorne, for scenes that draw it as a separate `Rabbit` instead of the kit's
+ * `hatRabbit` prop (the nested kit rabbit's outlines scale with Napoleon, so at close-up scale it inks to a blob).
+ *
+ * Mirrors the kit's own hatRabbit placement in Napoleon.tsx: the rabbit at (-8, BICORNE_TOP + 7) in hat space,
+ * through the hat lift (-9), the head's 1.12 scale and per-pose head tilt, the head at (0, -250), the body's per-pose
+ * lean about the hip (y -118) and the body's UP shift (-14). The pose angles are copied from the kit's POSES table
+ * (not exported there): keep them in step if the kit poses change.
+ */
+const HEAD_Y = -250;
+const HIP_Y = -118;
+const UP = 14;
+const HAT_LIFT = -9;
+const HEAD_SCALE = 1.12;
+
+export type HatPose = "handInCoat" | "victory";
+const POSE_ANGLES: Record<HatPose, { lean: number; headTilt: number }> = {
+  handInCoat: { lean: -2, headTilt: -4 },
+  victory: { lean: -3, headTilt: -8 },
+};
+
+const rot = ([x, y]: [number, number], deg: number, [cx, cy]: [number, number] = [0, 0]): [number, number] => {
+  const a = (deg * Math.PI) / 180;
+  const dx = x - cx;
+  const dy = y - cy;
+  return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
+};
+
+/** Napoleon-local (facing right, scale 1) seat point of the hat rabbit, rounded: handInCoat [-21, -336], victory [-30, -335]. */
+export const hatSeat = (pose: HatPose): [number, number] => {
+  const { lean, headTilt } = POSE_ANGLES[pose];
+  let p: [number, number] = [-8 * HEAD_SCALE, (BICORNE_TOP + 7 + HAT_LIFT) * HEAD_SCALE];
+  p = rot(p, headTilt);
+  p = rot([p[0], p[1] + HEAD_Y], lean, [0, HIP_Y]);
+  return [Math.round(p[0]), Math.round(p[1] - UP)];
+};
+
+/** The hat rabbit's tilt in degrees (head tilt + body lean): handInCoat -6, victory -11. */
+export const hatTilt = (pose: HatPose) => POSE_ANGLES[pose].lean + POSE_ANGLES[pose].headTilt;
+
+/** The hat rabbit's scale relative to Napoleon's (the kit's 0.7 inside the 1.12 head): multiply by his scale. */
+export const HAT_RABBIT_K = 0.7 * HEAD_SCALE;
diff --color -ruN docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/parts/Placeholder.tsx src/episodes/ep06/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep06/snap/base4/src/episodes/ep06/scenes/parts/Placeholder.tsx	2026-12-07 16:52:20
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
```
