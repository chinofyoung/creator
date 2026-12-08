```diff
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/Root.tsx	2026-12-07 16:50:38
+++ src/Root.tsx	2026-12-07 16:53:46
@@ -21,6 +21,8 @@
 import { timeline as ep05Timeline } from "./episodes/ep05/timeline";
 import { Ep06 } from "./episodes/ep06/Ep06";
 import { timeline as ep06Timeline } from "./episodes/ep06/timeline";
+import { Ep07 } from "./episodes/ep07/Ep07";
+import { timeline as ep07Timeline } from "./episodes/ep07/timeline";
 
 export const RemotionRoot: React.FC = () => {
   return (
@@ -81,6 +83,14 @@
         fps={ep06Timeline.fps}
         width={ep06Timeline.width}
         height={ep06Timeline.height}
+      />
+      <Composition
+        id="Ep07"
+        component={Ep07}
+        durationInFrames={ep07Timeline.totalFrames}
+        fps={ep07Timeline.fps}
+        width={ep07Timeline.width}
+        height={ep07Timeline.height}
       />
     </>
   );
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/Ep06.tsx src/episodes/ep06/Ep06.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/Ep06.tsx	2026-12-07 16:50:38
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
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/Beat06Climb.tsx src/episodes/ep06/scenes/Beat06Climb.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/Beat06Climb.tsx	2026-12-07 16:50:38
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
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/Beat07Whips.tsx src/episodes/ep06/scenes/Beat07Whips.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/Beat07Whips.tsx	1970-01-01 08:00:00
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
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/Beat08Carriage.tsx src/episodes/ep06/scenes/Beat08Carriage.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/Beat08Carriage.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat08Carriage.tsx	2026-12-07 16:59:30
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
+          {f >= inAt - 1 && f < inAt + 8 && (
+            <Dust x={doorX} y={GROUND - 160 * CS} r={60 + (f - inAt) * 6} opacity={1 - ramp(f, inAt + 2, inAt + 8)} />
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
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/Beat09Tame.tsx src/episodes/ep06/scenes/Beat09Tame.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/Beat09Tame.tsx	1970-01-01 08:00:00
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
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/Beat10Memoirs.tsx src/episodes/ep06/scenes/Beat10Memoirs.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/Beat10Memoirs.tsx	1970-01-01 08:00:00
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
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/Beat11Defeated.tsx src/episodes/ep06/scenes/Beat11Defeated.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/Beat11Defeated.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat11Defeated.tsx	2026-12-07 17:03:26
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
+  return spots.map(([x, y], i) => [x, y, (y > TOP + 40 ? 1.0 : 0.8) * (0.9 + r() * 0.2), r() < 0.65 ? "khaki" : "paper", x < NX ? "right" : "left", i * 2.4]);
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
+        <Banner f={f} at={4} text="EUROPE'S GREATEST GENERAL" y={232} />
+        <InkedStamp f={f} at={stampAt} text="DEFEATED" x={510} y={960} color={ink.brick} size={140} rotateDeg={-12} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/parts/Flashback.tsx src/episodes/ep06/scenes/parts/Flashback.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/parts/Flashback.tsx	1970-01-01 08:00:00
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
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/parts/HatSeat.ts src/episodes/ep06/scenes/parts/HatSeat.ts
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep06/scenes/parts/HatSeat.ts	1970-01-01 08:00:00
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
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/Ep07.tsx src/episodes/ep07/Ep07.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/Ep07.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/Ep07.tsx	2026-12-07 16:53:40
@@ -0,0 +1,151 @@
+import React from "react";
+import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
+import { Captions, CaptionLine } from "../../kit/Captions";
+import { EndCard } from "../../kit/EndCard";
+import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
+import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Brewery } from "./scenes/Beat02Brewery";
+import { Beat03Hoop } from "./scenes/Beat03Hoop";
+import { Beat04Burst } from "./scenes/Beat04Burst";
+import { Beat05Wave } from "./scenes/Beat05Wave";
+import { Beat06Houses } from "./scenes/Beat06Houses";
+import { placeholderBeat } from "./scenes/parts/Placeholder";
+
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Brewery,
+  3: Beat03Hoop,
+  4: Beat04Burst,
+  5: Beat05Wave,
+  6: Beat06Houses,
+  7: placeholderBeat(7),
+  8: placeholderBeat(8),
+  9: placeholderBeat(9),
+  10: placeholderBeat(10),
+  11: placeholderBeat(11),
+};
+
+const SFX_VOLUME = 0.6;
+/**
+ * Ambient beds play at their own level: the flood's rush under beats 5–6 (as Ep04's wave, 0.8) and
+ * the wind under beat 8 (timeline.json also carries `volume: 0.25` on that entry, which wins).
+ */
+const AMBIENT_VOLUME: Record<string, number> = { rush: 0.8, wind: 0.25 };
+/** Beds that loop to fill the whole beat they start in, fading in and out (wind.wav is 4 s, beat 8 ~6.1 s). */
+const LOOPED = ["wind"];
+const LOOP_FADE_IN = 6;
+const LOOP_FADE_OUT = 20;
+/**
+ * Clips that deliberately run on into the next beat: full level to the end of their own beat, then
+ * dropped to `under` × level over DUCK frames and faded linearly to silence at the clip's end.
+ * Measured: beat 5 rush (4.0 s = 120 f from 718) runs +44 f under beat 6, where `wall` lands on it.
+ */
+const SPILL: Record<string, { under: number; len: number }> = { rush: { under: 0.5, len: 120 } };
+const DUCK = 8;
+/**
+ * One-shots that would run past their beat: capped at the beat's end with a FADE-frame fade.
+ * None overrun in the Ep07 timeline as built (see audio-report.md); kept for Task 4 retimes.
+ */
+const CAPPED: string[] = [];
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
+  const len = sectionEnd(s.atFrame) - s.atFrame;
+  const looped = keyOf(s.file, LOOPED);
+  if (looped) {
+    return (
+      <Sequence from={s.atFrame} durationInFrames={len} layout="none">
+        <Audio
+          src={staticFile(s.file)}
+          loop
+          volume={(f) => base * clamp01((f + 1) / LOOP_FADE_IN) * clamp01((len - f) / LOOP_FADE_OUT)}
+        />
+      </Sequence>
+    );
+  }
+  const spill = keyOf(s.file, Object.keys(SPILL));
+  if (spill) {
+    const { under, len: clip } = SPILL[spill];
+    const vol = (f: number) => {
+      if (f < len) return base;
+      const duck = 1 - (1 - under) * clamp01((f - len) / DUCK);
+      return base * duck * clamp01((clip - f) / Math.max(1, clip - len));
+    };
+    return (
+      <Sequence from={s.atFrame} durationInFrames={clip} layout="none">
+        <Audio src={staticFile(s.file)} volume={vol} />
+      </Sequence>
+    );
+  }
+  if (keyOf(s.file, CAPPED)) {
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
+/** Weird History Ep 7, "The London Beer Flood": one scene per timeline beat, voice, sfx, captions. */
+export const Ep07: React.FC = () => {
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
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat01Hook.tsx src/episodes/ep07/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat01Hook.tsx	2026-12-07 16:55:52
@@ -0,0 +1,65 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { TitleCard } from "../../../kit/TitleCard";
+import { ink } from "../../../kit/palette";
+import { GeorgianHouse } from "../../../kit/figures/Georgian";
+import { BeerWave } from "../../../kit/figures/BeerWave";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { PorterSheet } from "./parts/London";
+
+const STREET = 1300;
+const SUN = [475, 1000] as const;
+/** A terrace of St Giles houses: [x, scale, variant]. */
+const ROW: [number, number, 0 | 1 | 2][] = [
+  [110, 1.18, 1],
+  [330, 1.24, 0],
+  [560, 1.3, 2],
+  [780, 1.2, 0],
+  [995, 1.24, 1],
+];
+
+/**
+ * Beat 1, the hook: "LONDON, 1814: A FLOOD OF..." / "BEER" slams in over a mustard sunburst.
+ * Below, a terrace of Georgian brick houses, and a foaming dark wave of porter rolling in from the
+ * left and curling over the rooftops in poster style. No people anywhere in the frame.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const slam = sfxLocal(1, "slam", 2);
+  const shake = jolt(f, slam + 9, 16, 12);
+  const riseY = interpolate(enter(f, 0, 14, 110), [0, 1], [300, 0]);
+  const withBeer = segLocal(1, 2); // "With beer."
+  // the wave slides in from the left and keeps rolling; it rears up on "With beer."
+  const travel = smooth(ramp(f, 4, durationInFrames));
+  const waveX = interpolate(travel, [0, 1], [20, 330]);
+  const rear = smooth(ramp(f, withBeer - 10, withBeer + 26));
+  const waveS = 1.02 + 0.12 * travel;
+  const progress = 0.35 + 0.65 * smooth(ramp(f, 0, durationInFrames - 20));
+  const height = 0.78 + 0.14 * rear;
+  const tail = waveX + (-470 + 60) * waveS;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={SUN[0]} cy={SUN[1]} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-paper)" opacity={0.18} />
+          <g transform={`translate(0,${riseY})`}>
+            {ROW.map(([x, s, v]) => (
+              <GeorgianHouse key={x} x={x} y={STREET} scale={s} variant={v} />
+            ))}
+            <Cobbles y={STREET} seed={17} />
+            <PorterSheet x0={-20} x1={tail} y={STREET + 30} level={40} phase={f / 120} />
+            <BeerWave x={waveX} y={STREET + 30} scale={waveS} progress={progress} height={height} />
+          </g>
+        </Layer>
+      </PushIn>
+      <TitleCard ribbon="LONDON, 1814: A FLOOD OF..." big="BEER" enterFrame={slam} y={300} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat02Brewery.tsx src/episodes/ep07/scenes/Beat02Brewery.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat02Brewery.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat02Brewery.tsx	2026-12-07 16:59:27
@@ -0,0 +1,71 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { BreweryFacade, VatRow } from "../../../kit/figures/Brewery";
+import { Londoner } from "../../../kit/figures/Londoner";
+import { GeorgianHouse } from "../../../kit/figures/Georgian";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+import { FarRooftops, LondonSky, Smoke, VatHouse } from "./parts/London";
+
+const HORIZON = 1040;
+const STREET = 1300;
+const FLOOR = 1330;
+const VAT_S = 1.18;
+
+/**
+ * Beat 2: "OCT 17, 1814 · ST GILES". The Horse Shoe Brewery's street front, its chimney smoking.
+ * On "giant wooden vats…" the front lifts away like a cutaway, revealing the vat house: towering
+ * wooden vats bound with iron hoops on a plank gantry, the workers tiny beside them.
+ */
+export const Beat02Brewery: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(2, "stamp", 12);
+  const vats = segLocal(2, 1); // "giant wooden vats held thousands of barrels of dark porter."
+  const lift = smooth(ramp(f, vats - 6, vats + 12));
+  const liftY = interpolate(lift, [0, 1], [0, -1960]);
+  return (
+    <Paper>
+      {/* the vat house behind the front */}
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <VatHouse floor={FLOOR} />
+          <VatRow x={540} y={FLOOR} scale={VAT_S} count={4} />
+          {/* workers, tiny beside the vats: one on the gantry, two on the floor */}
+          <Londoner x={300} y={FLOOR - (458 + 70) * VAT_S + 2} scale={0.3} variant="worker" pose="stroll" phase={(f / 30) % 1} facing="right" />
+          <Londoner x={540} y={FLOOR + 6} scale={0.4} variant="worker" pose="note" facing="left" />
+          <Londoner x={60 + f * 0.7} y={FLOOR + 10} scale={0.42} variant="worker" pose="stroll" phase={(f / 28) % 1} facing="right" />
+        </Layer>
+      </PushIn>
+      {/* the street front, lifting away */}
+      {lift < 1 && (
+        <div style={{ position: "absolute", inset: 0, transform: `translateY(${liftY}px)` }}>
+          <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
+            <Layer>
+              <HalftoneDefs />
+              <SkyDefs />
+              <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} />
+              <LondonSky horizon={HORIZON} />
+              <FarRooftops y={HORIZON} spireX={900} />
+              <GeorgianHouse x={-40} y={STREET} scale={1.1} variant={1} />
+              <GeorgianHouse x={1110} y={STREET} scale={1.1} variant={0} />
+              <Smoke x={790} y={470} t={f} scale={1.3} />
+              <BreweryFacade x={475} y={STREET} scale={1.32} />
+              <Cobbles y={STREET} seed={23} />
+              {/* the cut edge of the lifting front */}
+              <rect x={0} y={1905} width={1080} height={30} fill={ink.outline} />
+            </Layer>
+          </PushIn>
+        </div>
+      )}
+      <Layer>
+        <InkedStamp f={f} at={stampAt} text="OCT 17, 1814 · ST GILES" x={475} y={300} color={ink.brick} size={50} rotateDeg={-3} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat03Hoop.tsx src/episodes/ep07/scenes/Beat03Hoop.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat03Hoop.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat03Hoop.tsx	2026-12-07 16:59:27
@@ -0,0 +1,54 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Vat, VAT_HEIGHT } from "../../../kit/figures/Brewery";
+import { Londoner, LondonerPose } from "../../../kit/figures/Londoner";
+import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { ImpactTicks } from "../../ep03/scenes/parts/Props";
+import { StrainTicks, VatHouse } from "./parts/London";
+
+const FLOOR = 1300;
+const VAT_X = 400;
+const VAT_S = 1.9;
+const WORKER_X = 830;
+const WORKER_S = 1.05;
+/** The top hoop, screen y at rest and after it has slid (Vat: hoop at 0.92 of the staves, slides ~75 units). */
+const HOOP_Y0 = FLOOR - (0.92 * 440 + 18) * VAT_S;
+const HOOP_Y1 = HOOP_Y0 + 75 * VAT_S;
+
+/**
+ * Beat 3: close on one vat. It creaks under the load (strain ticks, a faint tremble), then on
+ * "an iron hoop slipped" the top hoop slides down the staves with a clank. The worker beside it
+ * glances up, shrugs, and makes a note in his pocket book.
+ */
+export const Beat03Hoop: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const creak = sfxLocal(3, "creak", 9);
+  const hoopAt = sfxLocal(3, "hoop", 60);
+  const slip = smooth(ramp(f, hoopAt - 2, hoopAt + 12));
+  const clank = hoopAt + 12;
+  const creaking = f >= creak && f < creak + 60;
+  const tremble = creaking ? Math.sin(f * 2.1) * 1.6 : 0;
+  const shake = jolt(f, clank, 8, 10);
+  const pose: LondonerPose = f < clank + 6 ? "stand" : f < clank + 30 ? "shrug" : "note";
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[VAT_X, HOOP_Y0]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <VatHouse floor={FLOOR} />
+          {/* neighbouring vats, cropped at the frame edges */}
+          <Vat x={-230} y={FLOOR} scale={VAT_S} />
+          <Vat x={1230} y={FLOOR} scale={VAT_S} />
+          <g transform={`translate(${tremble},0)`}>
+            <Vat x={VAT_X} y={FLOOR} scale={VAT_S} hoopSlip={slip} />
+          </g>
+          {creaking && <StrainTicks x={VAT_X} y={FLOOR - VAT_HEIGHT * VAT_S * 0.55} f={f} r={300} opacity={1 - ramp(f, creak + 44, creak + 60)} />}
+          <ImpactTicks x={VAT_X + 250} y={HOOP_Y1 + 10} f={f - clank} r={90} />
+          <Londoner x={WORKER_X} y={FLOOR + 30} scale={WORKER_S} variant="worker" pose={pose} facing="left" />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat04Burst.tsx src/episodes/ep07/scenes/Beat04Burst.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat04Burst.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat04Burst.tsx	2026-12-07 16:59:27
@@ -0,0 +1,74 @@
+import React from "react";
+import { AbsoluteFill, interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { VatRow } from "../../../kit/figures/Brewery";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { ClockFace, Flash } from "../../ep04/scenes/parts/Boston";
+import { VatHouse } from "./parts/London";
+
+const FLOOR = 1330;
+const ROW_X = 540;
+const ROW_S = 0.82;
+const GAP = 330 * ROW_S;
+/** Vat 0 (the one that lost its hoop), as the camera's opening focus. */
+const FOCUS: [number, number] = [ROW_X - GAP, FLOOR - 230 * ROW_S];
+const HOME: [number, number] = [475, 1110];
+
+/** Burst curve for one vat: staves bow over [bowAt, popAt] (0 → 0.42), then it explodes (→ 1) over `fly` frames. */
+const burstAt = (f: number, bowAt: number, popAt: number, fly: number) =>
+  0.42 * smooth(ramp(f, bowAt, popAt)) + 0.58 * ramp(f, popAt, popAt + fly);
+
+/**
+ * Beat 4: "About an hour later," a clock's minute hand sweeps round once. The camera is close on the
+ * hoopless vat; its staves bow and spurt, and on "it burst" it explodes with a white flash. The
+ * camera pulls back and, on "And it smashed open the vats beside it", the neighbours go one after
+ * the other in a chain. Dramatic, never comic; no people in frame.
+ */
+export const Beat04Burst: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const pop0 = sfxLocal(4, "burst", 56);
+  const chain = segLocal(4, 2); // "And it smashed open the vats beside it."
+  const pop1 = chain + 5;
+  const pop2 = chain + 19;
+  const bursts = [burstAt(f, 16, pop0, 70), burstAt(f, chain - 3, pop1, 60), burstAt(f, pop1 + 4, pop2, 60)];
+  const hoops = [1, 0, 0];
+  // camera: close on vat 0, then pulls back to the whole row before the chain starts
+  const pull = smooth(ramp(f, pop0 + 6, chain - 2));
+  const z = interpolate(pull, [0, 1], [1.5, 1.08]) + 0.06 * ramp(f, chain, durationInFrames);
+  const cx = interpolate(pull, [0, 1], [FOCUS[0], HOME[0]]);
+  const cy = interpolate(pull, [0, 1], [FOCUS[1], HOME[1]]);
+  const tremble = f > 16 && f < pop0 ? [Math.sin(f * 2.3) * 2.5 * ramp(f, 16, pop0), Math.cos(f * 3.1) * 2 * ramp(f, 16, pop0)] : [0, 0];
+  const shake = [jolt(f, pop0, 22, 16), jolt(f, pop1, 14, 12), jolt(f, pop2, 14, 12)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]]);
+  const flashAt = (at: number, peak: number) =>
+    interpolate(f, [at - 1, at + 1, at + 12], [0, peak, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const flash = Math.max(flashAt(pop0, 0.95), flashAt(pop1, 0.45), flashAt(pop2, 0.45));
+  // the clock: an hour passes (2 → 3 o'clock), then it is gone under the flash
+  const hour = smooth(ramp(f, 2, 36));
+  const clockOp = 1 - ramp(f, pop0 - 4, pop0);
+  return (
+    <Paper>
+      <AbsoluteFill
+        style={{
+          transform: `translate(${shake[0] + tremble[0]}px, ${shake[1] + tremble[1]}px) translate(${HOME[0]}px, ${HOME[1]}px) scale(${z}) translate(${-cx}px, ${-cy}px)`,
+          transformOrigin: "0 0",
+        }}
+      >
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <VatHouse floor={FLOOR} />
+          <VatRow x={ROW_X} y={FLOOR} scale={ROW_S} count={3} bursts={bursts} hoopSlips={hoops} />
+        </Layer>
+      </AbsoluteFill>
+      {clockOp > 0 && (
+        <Layer>
+          <g opacity={clockOp}>
+            <ClockFace x={800} y={330} r={90} h={2} m={hour * 60} />
+          </g>
+        </Layer>
+      )}
+      <Flash opacity={flash} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat05Wave.tsx src/episodes/ep07/scenes/Beat05Wave.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat05Wave.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat05Wave.tsx	2026-12-07 17:00:39
@@ -0,0 +1,81 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { GeorgianHouse } from "../../../kit/figures/Georgian";
+import { BeerWave } from "../../../kit/figures/BeerWave";
+import { WAVE_CREST } from "../../../kit/figures/MolassesWave";
+import { ParentScale } from "../../../kit/figures/shared";
+import { BeatProps, ramp, segEndLocal, segLocal, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { SpeedStreaks } from "../../ep04/scenes/parts/Boston";
+import { FarRooftops, FlyingBricks, LondonSky, MeasureRod, PorterSheet, Smoke, YardWall } from "./parts/London";
+
+const HORIZON = 1060;
+const STREET = 1290;
+const GROUND = STREET + 28;
+/** The street is drawn in "lane units", magnified Z× about (0, GROUND) so the lane fills the frame. */
+const Z = 1.45;
+const WALL = { x0: -20, x1: 420, top: 1020, breakX: 180 };
+const ROD_X = 470;
+/** The lane's far side: [x, scale, variant]. */
+const HOUSES: [number, number, 0 | 1 | 2][] = [
+  [510, 1.15, 0],
+  [700, 1.12, 2],
+  [890, 1.15, 1],
+];
+
+/**
+ * Beat 5: an empty cobbled lane in St Giles beside the brewery's tall yard wall. "A wave of beer":
+ * a foaming crest of porter rears up behind the wall; "maybe fifteen feet high": a measuring rod
+ * reads "15 FT?"; then on "swept into the streets" the wall bursts and the wave surges left to
+ * right down the lane, porter drowning the cobbles behind it. No one is in the lane.
+ */
+export const Beat05Wave: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const d = durationInFrames;
+  const rush = sfxLocal(5, "rush", 98);
+  const feet = segLocal(5, 1); // "maybe fifteen feet high,"
+  const out = f >= rush;
+  // behind the wall the wave builds; then it bursts through and runs down the lane
+  const pre = smooth(ramp(f, 0, rush - 30));
+  const run = ramp(f, rush, d);
+  const waveX = out ? interpolate(run, [0, 1], [30, 500]) : 30;
+  const waveS = out ? interpolate(run, [0, 1], [1.0, 1.08]) : 1.0;
+  const progress = out ? 0.55 + 0.45 * run : 0.1 + 0.45 * pre;
+  const height = out ? 0.95 : 0.6 + 0.4 * pre;
+  const crestTop = GROUND - WAVE_CREST * (0.7 + 0.42 * smooth(progress)) * height * waveS;
+  const toe = waveX + (240 + 190 * smooth(progress)) * waveS;
+  const tail = waveX + (-470 + 70) * waveS;
+  const crack = ramp(f, rush - 40, rush - 2);
+  const rumble: [number, number] = [Math.sin(f * 1.9) * 3 * (0.3 + 0.7 * pre), Math.cos(f * 2.6) * 2.4 * (0.3 + 0.7 * pre)];
+  const shake = jolt(f, rush, 20, 14);
+  const rodOp = Math.min(smooth(ramp(f, feet - 2, feet + 8)), 1 - ramp(f, segEndLocal(5, 1) + 10, rush - 4));
+  return (
+    <Paper>
+      <PushIn frame={f} duration={d} origin={[475, 1100]} shake={[rumble[0] + shake[0], rumble[1] + shake[1]]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <LondonSky horizon={HORIZON} />
+          <FarRooftops y={HORIZON} spireX={860} seed={63} />
+          <Smoke x={930} y={HORIZON - 260} t={f} />
+          <ParentScale.Provider value={Z}>
+          <g transform={`translate(0,${GROUND}) scale(${Z}) translate(0,${-GROUND})`}>
+          {HOUSES.map(([x, s, v]) => (
+            <GeorgianHouse key={x} x={x} y={STREET} scale={s} variant={v} />
+          ))}
+          <Cobbles y={STREET} seed={29} />
+          {out && <SpeedStreaks x0={toe - 60} x1={toe + 260} y0={crestTop + 60} y1={GROUND - 30} t={f} n={8} seed={5} opacity={0.8} />}
+          {out && <PorterSheet x0={-30} x1={tail} y={GROUND} level={46} phase={f / 90} />}
+          <BeerWave x={waveX} y={GROUND} scale={waveS} progress={progress} height={height} />
+          <YardWall x0={WALL.x0} x1={WALL.x1} top={WALL.top} bottom={GROUND} breakX={WALL.breakX} crack={crack} open={out ? Math.min(1, run * 6) : 0} />
+          <FlyingBricks x={WALL.breakX + 120} y={(WALL.top + GROUND) / 2} t={f - rush} n={16} floor={GROUND + 40} />
+          </g>
+          </ParentScale.Provider>
+          <MeasureRod x={ROD_X * Z} top={GROUND - Z * (GROUND - crestTop)} bottom={GROUND - 4} label="15 FT?" opacity={rodOp} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat06Houses.tsx src/episodes/ep07/scenes/Beat06Houses.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat06Houses.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat06Houses.tsx	2026-12-07 17:01:13
@@ -0,0 +1,93 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { GeorgianHouse, PubFront } from "../../../kit/figures/Georgian";
+import { BeerWave } from "../../../kit/figures/BeerWave";
+import { ParentScale } from "../../../kit/figures/shared";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { SpeedStreaks } from "../../ep04/scenes/parts/Boston";
+import { FarRooftops, LondonSky, PorterSheet } from "./parts/London";
+
+const HORIZON = 1060;
+const STREET = 1290;
+const GROUND = STREET + 28;
+const H1: [number, number, 0 | 1 | 2] = [360, 1.2, 0];
+const H2: [number, number, 0 | 1 | 2] = [590, 1.2, 1];
+const PUB_X = 1560;
+const PUB_S = 1.35;
+/** World x of the pub's side wall (the front's left corner minus the receding side, PubFront: 170 + 140). */
+const PUB_SIDE = PUB_X - 310 * PUB_S;
+/** The street is magnified Z× about (0, GROUND) so it fills the frame. */
+const Z = 1.2;
+/** Final camera offset (screen px, applied outside the zoom): the breached side wall lands at x ~190. */
+const CAM_END = 190 - Z * PUB_SIDE;
+
+/**
+ * Beat 6: "It knocked down two houses," the wave slams into two rookery houses and they fold down,
+ * one after the other, into rubble (on the wall sfx). The camera follows the wave right to the
+ * Tavistock Arms: "and crashed through the wall of a pub" — its side wall bursts open and porter
+ * pours through. The street is empty; no people anywhere in frame.
+ */
+export const Beat06Houses: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const wall = sfxLocal(6, "wall", 15);
+  const pub = segLocal(6, 1); // "and crashed through the wall of a pub."
+  const hitPub = pub + 4;
+  const waveX = interpolate(f, [0, wall, hitPub, durationInFrames], [-380, -60, PUB_SIDE - 470, PUB_SIDE - 380], {
+    extrapolateRight: "clamp",
+  });
+  const waveS = 1.12;
+  const progress = 0.6 + 0.4 * ramp(f, 0, hitPub);
+  // the wave spends itself on the pub: lower and flatter once it hits
+  const height = interpolate(f, [0, hitPub, hitPub + 45], [0.85, 0.85, 0.6], { extrapolateRight: "clamp" });
+  const c1 = smooth(ramp(f, wall - 2, wall + 26));
+  const c2 = smooth(ramp(f, wall + 9, wall + 37));
+  const breach = smooth(ramp(f, hitPub - 2, hitPub + 30));
+  const cam = interpolate(smooth(ramp(f, wall + 20, hitPub - 4)), [0, 1], [0, CAM_END]);
+  const shake = [jolt(f, wall, 18, 14), jolt(f, wall + 10, 12, 12), jolt(f, hitPub, 18, 14)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]]);
+  const toe = waveX + 430 * waveS;
+  const tail = waveX + (-470 + 70) * waveS;
+  return (
+    <Paper>
+      <Layer>
+        <HalftoneDefs />
+        <SkyDefs />
+        <g transform={`translate(${shake[0]},${shake[1]})`}>
+          <LondonSky horizon={HORIZON} />
+          <g transform={`translate(${cam * 0.3},0)`}>
+            <FarRooftops y={HORIZON} spireX={1300} seed={65} />
+            <g transform="translate(1080,0)">
+              <FarRooftops y={HORIZON} spireX={-200} seed={66} />
+            </g>
+          </g>
+          {/* the cobbles pan with the camera but are not zoomed, so their tiles meet without a seam */}
+          <g transform={`translate(${cam},0)`}>
+            {[0, 1, 2, 3].map((k) => (
+              <g key={k} transform={`translate(${k * 1080},0)`}>
+                <Cobbles y={GROUND - (GROUND - STREET) * Z} seed={53} />
+              </g>
+            ))}
+          </g>
+          <ParentScale.Provider value={Z}>
+          <g transform={`translate(${cam},0) translate(0,${GROUND}) scale(${Z}) translate(0,${-GROUND})`}>
+            <GeorgianHouse x={130} y={STREET} scale={1.15} variant={2} />
+            <GeorgianHouse x={840} y={STREET} scale={1.12} variant={2} />
+            <GeorgianHouse x={1960} y={STREET} scale={1.15} variant={0} />
+            <PorterSheet x0={-420} x1={tail} y={GROUND} level={46} phase={f / 90} />
+            <SpeedStreaks x0={toe - 40} x1={toe + 240} y0={GROUND - 400} y1={GROUND - 30} t={f} n={7} seed={7} opacity={0.8 * (1 - breach)} />
+            <BeerWave x={waveX} y={GROUND} scale={waveS} progress={progress} height={height} />
+            {/* the houses and the pub are drawn over the wave, so they are seen being struck */}
+            <GeorgianHouse x={H1[0]} y={GROUND - 20} scale={H1[1]} variant={H1[2]} collapse={c1} />
+            <GeorgianHouse x={H2[0]} y={GROUND - 20} scale={H2[1]} variant={H2[2]} collapse={c2} />
+            {c1 > 0.6 && <PorterSheet x0={H1[0] - 200} x1={H2[0] + 200} y={GROUND + 6} level={22} phase={f / 80} />}
+            <PubFront x={PUB_X} y={GROUND - 10} scale={PUB_S} breach={breach} />
+            {breach > 0.5 && <PorterSheet x0={PUB_SIDE - 120} x1={PUB_X + 300} y={GROUND + 8} level={18 + 10 * breach} phase={f / 70} />}
+          </g>
+          </ParentScale.Provider>
+        </g>
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/parts/London.tsx src/episodes/ep07/scenes/parts/London.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/parts/London.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/parts/London.tsx	2026-12-07 16:55:26
@@ -0,0 +1,236 @@
+import React from "react";
+import { bodyFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { BeerPool } from "../../../../kit/figures/BeerWave";
+import { rng, W, H } from "../../../ep01/scenes/parts/Backdrop";
+
+/**
+ * Ep07 scenery: an overcast St Giles afternoon in October 1814, the far rooftops, the brewery's
+ * brick yard wall (which can crack and burst open), flying bricks, the vat-house interior, the
+ * porter left lying in the street, and the "15 FT?" measuring rod.
+ */
+
+/** Pale overcast sky: paper, a grey navy halftone up top, khaki smoke-haze at the horizon. */
+export const LondonSky: React.FC<{ horizon: number }> = ({ horizon }) => (
+  <g>
+    <rect x={0} y={0} width={W} height={horizon + 4} fill={ink.paper} />
+    <rect x={0} y={0} width={W} height={Math.min(520, horizon)} fill="url(#ht-navy)" opacity={0.2} />
+    <rect x={0} y={0} width={W} height={Math.min(240, horizon)} fill="url(#ht-navy)" opacity={0.22} />
+    <rect x={0} y={horizon - 280} width={W} height={280} fill="url(#ht-khaki)" opacity={0.5} />
+  </g>
+);
+
+/**
+ * Far Georgian rooftops in flat navy2: parapets, chimney stacks with pots, and the spire of
+ * St Giles-in-the-Fields at `spireX`. Stands on `y`.
+ */
+export const FarRooftops: React.FC<{ y: number; spireX?: number; seed?: number; color?: string }> = ({ y, spireX = 760, seed = 61, color = ink.navy2 }) => {
+  const r = rng(seed);
+  const parts: string[] = [];
+  let x = -40;
+  while (x < W + 60) {
+    const w = 90 + r() * 90;
+    const h = 90 + r() * 80;
+    parts.push(`M${x.toFixed(0)},${y} L${x.toFixed(0)},${(y - h).toFixed(0)} L${(x + w).toFixed(0)},${(y - h).toFixed(0)} L${(x + w).toFixed(0)},${y} Z`);
+    // a chimney stack with two pots
+    const cx = x + 18 + r() * (w - 50);
+    const ch = 34 + r() * 26;
+    parts.push(`M${cx.toFixed(0)},${(y - h).toFixed(0)} l0,${(-ch).toFixed(0)} l30,0 l0,${ch.toFixed(0)} Z`);
+    parts.push(`M${(cx + 4).toFixed(0)},${(y - h - ch).toFixed(0)} l0,-12 l8,0 l0,12 Z M${(cx + 18).toFixed(0)},${(y - h - ch).toFixed(0)} l0,-12 l8,0 l0,12 Z`);
+    x += w - 2;
+  }
+  // church: tower, then a needle spire
+  const s = spireX;
+  parts.push(`M${s - 34},${y} L${s - 34},${y - 250} L${s + 34},${y - 250} L${s + 34},${y} Z`);
+  parts.push(`M${s - 26},${y - 250} L${s - 26},${y - 300} L${s + 26},${y - 300} L${s + 26},${y - 250} Z`);
+  parts.push(`M${s - 20},${y - 300} L${s},${y - 420} L${s + 20},${y - 300} Z`);
+  return <path d={parts.join(" ")} fill={color} opacity={0.85} />;
+};
+
+/** Soft grey chimney smoke curling up from (x, y); `t` in frames drifts it. */
+export const Smoke: React.FC<{ x: number; y: number; t: number; scale?: number }> = ({ x, y, t, scale = 1 }) => (
+  <g opacity={0.5}>
+    {[0, 1, 2, 3].map((i) => {
+      const k = ((t / 60 + i / 4) % 1 + 1) % 1;
+      return <circle key={i} cx={x + Math.sin(k * 5 + i) * 14 * scale + k * 40 * scale} cy={y - k * 160 * scale} r={(14 + k * 26) * scale} fill="url(#ht-navy)" />;
+    })}
+  </g>
+);
+
+/** The porter left lying in a street, from x0 to x1 (a BeerPool: dark pool with a broken foam scum). */
+export const PorterSheet: React.FC<{ x0: number; x1: number; y: number; level: number; phase?: number }> = ({ x0, x1, y, level, phase }) =>
+  x1 - x0 < 20 ? null : <BeerPool x={(x0 + x1) / 2} y={y} width={x1 - x0} level={level} phase={phase} />;
+
+/** Brick courses: thin ink lines with staggered perpends, inside a box. */
+const Courses: React.FC<{ x0: number; x1: number; top: number; bottom: number; h?: number }> = ({ x0, x1, top, bottom, h = 26 }) => {
+  const d: string[] = [];
+  let row = 0;
+  for (let y = top + h; y < bottom; y += h, row++) {
+    d.push(`M${x0},${y} L${x1},${y}`);
+    for (let x = x0 + (row % 2 ? 28 : 0); x < x1; x += 56) d.push(`M${x},${y} l0,${-h}`);
+  }
+  return <path d={d.join(" ")} stroke={ink.outline} strokeWidth={2.2} opacity={0.45} fill="none" />;
+};
+
+/**
+ * The brewery's tall yard wall: brick with stone coping. `crack` 0..1 grows a zigzag crack up from
+ * the foot at `breakX`; `open` 0..1 knocks out everything right of `breakX` (a ragged edge remains).
+ */
+export const YardWall: React.FC<{ x0: number; x1: number; top: number; bottom: number; breakX: number; crack?: number; open?: number }> = ({
+  x0,
+  x1,
+  top,
+  bottom,
+  breakX,
+  crack = 0,
+  open = 0,
+}) => {
+  const hgt = bottom - top;
+  // ragged broken edge: zigzag from the top down to the foot, receding as it opens
+  const jag: string[] = [];
+  const n = 9;
+  for (let i = 0; i <= n; i++) {
+    const y = top + (hgt * i) / n;
+    const dx = (i % 2 ? -26 : 14) - open * 60 * (1 - i / n);
+    jag.push(`L${(breakX + dx).toFixed(1)},${y.toFixed(1)}`);
+  }
+  const right = open > 0 ? null : x1;
+  const outline = right !== null
+    ? `M${x0},${bottom} L${x0},${top} L${right},${top} L${right},${bottom} Z`
+    : `M${x0},${bottom} L${x0},${top} L${breakX + 14},${top} ${jag.join(" ")} L${breakX - 20},${bottom} Z`;
+  const edgeR = right ?? breakX + 20;
+  const crackD: string[] = [];
+  if (crack > 0 && open <= 0) {
+    const steps = Math.max(1, Math.round(crack * 12));
+    let d = `M${breakX},${bottom}`;
+    for (let i = 1; i <= steps; i++) d += ` L${breakX + (i % 2 ? 16 : -12)},${(bottom - (hgt * crack * i) / steps).toFixed(1)}`;
+    crackD.push(d);
+  }
+  return (
+    <g>
+      <defs>
+        <clipPath id={`yw-${x0}-${top}`}>
+          <path d={outline} />
+        </clipPath>
+      </defs>
+      <path d={outline} fill={ink.outline} transform="translate(9,8)" />
+      <path d={outline} fill={ink.brick} />
+      <g clipPath={`url(#yw-${x0}-${top})`}>
+        <rect x={x0} y={top} width={edgeR - x0 + 40} height={hgt} fill="url(#ht-brick)" opacity={0.4} />
+        <rect x={x0} y={top} width={edgeR - x0 + 40} height={hgt} fill="url(#ht-ink)" opacity={0.12} />
+        <Courses x0={x0} x1={edgeR + 40} top={top + 30} bottom={bottom} />
+        {/* coping */}
+        <rect x={x0 - 10} y={top} width={edgeR - x0 + 60} height={30} fill={ink.khaki} />
+        <rect x={x0 - 10} y={top} width={edgeR - x0 + 60} height={30} fill="url(#ht-navy)" opacity={0.3} />
+        <path d={`M${x0},${top + 30} L${edgeR + 40},${top + 30}`} stroke={ink.outline} strokeWidth={4} />
+      </g>
+      <path d={outline} fill="none" stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
+      {crackD.map((d, i) => (
+        <g key={i}>
+          <path d={d} fill="none" stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
+          <path d={d} fill="none" stroke={ink.navy} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
+        </g>
+      ))}
+    </g>
+  );
+};
+
+/** Bricks flung out from (x, y) toward `dir`, `t` frames after the blow, falling under gravity to `floor`. */
+export const FlyingBricks: React.FC<{ x: number; y: number; t: number; n?: number; seed?: number; dir?: 1 | -1; floor: number; spread?: number }> = ({
+  x,
+  y,
+  t,
+  n = 14,
+  seed = 8,
+  dir = 1,
+  floor,
+  spread = 1,
+}) => {
+  if (t < 0) return null;
+  const r = rng(seed);
+  return (
+    <g>
+      {Array.from({ length: n }).map((_, i) => {
+        const vx = (6 + r() * 16) * dir * spread;
+        const vy = -(4 + r() * 16) * spread;
+        const oy = (r() - 0.5) * 260;
+        const spin = (r() - 0.5) * 30;
+        const s = 0.7 + r() * 0.6;
+        const bx = x + vx * t;
+        const by = Math.min(floor - 10, y + oy + vy * t + 0.9 * t * t);
+        const rot = by >= floor - 10 ? spin * 8 : spin * t;
+        return (
+          <g key={i} transform={`translate(${bx.toFixed(1)},${by.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(2)})`}>
+            <rect x={-22} y={-11} width={44} height={22} rx={3} fill={ink.outline} transform="translate(4,4)" />
+            <rect x={-22} y={-11} width={44} height={22} rx={3} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />
+          </g>
+        );
+      })}
+    </g>
+  );
+};
+
+/** The vat house inside: a sooty brick back wall with tall arched windows, and a plank floor. */
+export const VatHouse: React.FC<{ floor: number }> = ({ floor }) => {
+  const wins = [120, 475, 830];
+  const planks: string[] = [];
+  for (let i = -14; i <= 14; i++) planks.push(`M${475 + i * 24},${floor} L${475 + i * 150},${H}`);
+  return (
+    <g>
+      <rect x={0} y={0} width={W} height={floor} fill={ink.brick} />
+      <rect x={0} y={0} width={W} height={floor} fill="url(#ht-ink)" opacity={0.42} />
+      <Courses x0={0} x1={W} top={0} bottom={floor} h={30} />
+      {wins.map((wx) => (
+        <g key={wx}>
+          <path d={`M${wx - 90},${floor - 260} L${wx - 90},${330} Q${wx},${200} ${wx + 90},${330} L${wx + 90},${floor - 260} Z`} fill={ink.outline} transform="translate(8,8)" />
+          <path d={`M${wx - 90},${floor - 260} L${wx - 90},${330} Q${wx},${200} ${wx + 90},${330} L${wx + 90},${floor - 260} Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
+          <path d={`M${wx - 90},${floor - 260} L${wx - 90},${330} Q${wx},${200} ${wx + 90},${330} L${wx + 90},${floor - 260} Z`} fill="url(#ht-mustard)" opacity={0.5} />
+          <path d={`M${wx},${floor - 260} L${wx},${232} M${wx - 90},${floor - 470} L${wx + 90},${floor - 470} M${wx - 90},${floor - 680} L${wx + 90},${floor - 680} M${wx - 90},${480} L${wx + 90},${480}`} stroke={ink.navy} strokeWidth={6} />
+        </g>
+      ))}
+      {/* light shafts falling across the floor */}
+      <rect x={0} y={floor} width={W} height={H - floor} fill={ink.khaki} />
+      <rect x={0} y={floor} width={W} height={H - floor} fill="url(#ht-navy)" opacity={0.25} />
+      <path d={planks.join(" ")} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
+      <path d={`M0,${floor} L${W},${floor}`} stroke={ink.outline} strokeWidth={6} />
+    </g>
+  );
+};
+
+/** A measuring rod from `bottom` up to `top` at x, with an Oswald label plate above it ("15 FT?"). */
+export const MeasureRod: React.FC<{ x: number; top: number; bottom: number; label: string; opacity: number }> = ({ x, top, bottom, label, opacity }) =>
+  opacity <= 0.01 ? null : (
+    <g opacity={opacity}>
+      <g stroke={ink.outline} strokeWidth={13} strokeLinecap="round">
+        <path d={`M${x},${bottom} L${x},${top}`} />
+        <path d={`M${x - 26},${top} L${x + 26},${top} M${x - 26},${bottom} L${x + 26},${bottom}`} />
+      </g>
+      <g stroke={ink.paper} strokeWidth={5} strokeLinecap="round">
+        <path d={`M${x},${bottom} L${x},${top}`} strokeDasharray="18 12" />
+        <path d={`M${x - 24},${top} L${x + 24},${top} M${x - 24},${bottom} L${x + 24},${bottom}`} />
+      </g>
+      <g transform={`translate(${x},${top - 64})`}>
+        <rect x={-110} y={-38} width={220} height={76} rx={10} fill={ink.outline} transform="translate(7,8)" />
+        <rect x={-110} y={-38} width={220} height={76} rx={10} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+        <text x={0} y={20} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={54} letterSpacing={3} fill={ink.brick}>
+          {label}
+        </text>
+      </g>
+    </g>
+  );
+
+/** Short ink strain ticks around a point, flickering with `f` (a vat creaking under the load). */
+export const StrainTicks: React.FC<{ x: number; y: number; f: number; r?: number; opacity?: number }> = ({ x, y, f, r = 80, opacity = 1 }) => (
+  <g opacity={opacity * (0.55 + 0.45 * Math.abs(Math.sin(f * 0.7)))} stroke={ink.outline} strokeWidth={7} strokeLinecap="round">
+    {[-30, 0, 30].map((a, i) => {
+      const rad = (a * Math.PI) / 180;
+      const rr = r + (i % 2 ? 6 : 0) + Math.sin(f * 0.9 + i) * 4;
+      return (
+        <g key={a}>
+          <path d={`M${x + Math.cos(rad) * rr},${y + Math.sin(rad) * rr} l${Math.cos(rad) * 34},${Math.sin(rad) * 34}`} />
+          <path d={`M${x - Math.cos(rad) * rr},${y + Math.sin(rad) * rr} l${-Math.cos(rad) * 34},${Math.sin(rad) * 34}`} />
+        </g>
+      );
+    })}
+  </g>
+);
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/parts/Placeholder.tsx src/episodes/ep07/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/parts/Placeholder.tsx	2026-12-07 16:53:46
@@ -0,0 +1,23 @@
+import React from "react";
+import { Paper } from "../../../../kit/Paper";
+import { titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { BeatProps } from "../../timeline";
+
+/** Stand-in for a beat that is not built yet (beats 7–11 until Task 4). */
+export const placeholderBeat = (n: number): React.FC<BeatProps> => {
+  const P: React.FC<BeatProps> = () => (
+    <Paper>
+      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
+        <text x={475} y={900} textAnchor="middle" fontFamily={titleFont} fontSize={140} fill={ink.navy}>
+          BEAT {n}
+        </text>
+        <text x={475} y={1010} textAnchor="middle" fontFamily={titleFont} fontSize={60} fill={ink.brick}>
+          PLACEHOLDER
+        </text>
+      </svg>
+    </Paper>
+  );
+  P.displayName = `Beat${String(n).padStart(2, "0")}Placeholder`;
+  return P;
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/timeline.ts src/episodes/ep07/timeline.ts
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep07/timeline.ts	2026-12-07 16:53:13
@@ -0,0 +1,138 @@
+import raw from "../../../episodes/ep07-london-beer-flood/timeline.json";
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
+ *   for i in 01 .. 11; do ffmpeg -i public/ep07/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
+ * (and a -35dB:d=0.08 pass for trailing silence: only beat 4 has any, 5.052–5.280).
+ * Beat 4's "it burst." holds a 0.1 s blip ("it", 1.559–1.659) and then a 0.19 s gap before
+ * "burst" (1.659–1.850); both are merged into the second segment.
+ * Beats 7 and 10 are single phrases with no internal pause.
+ *
+ * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
+ * phrase count kept equal to the caption's), or the captions drift off George's pauses
+ * and the scene cues (segLocal) land on the wrong words.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [
+    [0, 1.364], // In 1814,
+    [1.592, 3.31], // a London street was flooded.
+    [3.799, 4.615], // With beer.
+  ],
+  2: [
+    [0, 1.381], // At the Horse Shoe Brewery,
+    [1.699, 5.65], // giant wooden vats held thousands of barrels of dark porter.
+  ],
+  3: [
+    [0, 1.003], // That afternoon,
+    [1.253, 3.942], // an iron hoop slipped off one of the vats.
+  ],
+  4: [
+    [0, 1.333], // About an hour later,
+    [1.559, 2.35], // it burst.
+    [2.777, 5.052], // And it smashed open the vats beside it.
+  ],
+  5: [
+    [0, 1.141], // A wave of beer,
+    [1.357, 3.049], // maybe fifteen feet high,
+    [3.268, 5.581], // swept into the streets of St Giles.
+  ],
+  6: [
+    [0, 1.704], // It knocked down two houses,
+    [1.922, 3.869], // and crashed through the wall of a pub.
+  ],
+  7: [
+    [0, 1.924], // Eight people lost their lives.
+  ],
+  8: [
+    [0, 3.118], // Later stories claimed crowds drank from the gutters.
+    [3.674, 5.925], // Historians say there's little proof.
+  ],
+  9: [
+    [0, 2.431], // An inquest called it an act of God.
+    [2.99, 4.281], // Nobody was to blame.
+  ],
+  10: [
+    [0, 3.008], // And the brewery even got its beer tax refunded.
+  ],
+  11: [
+    [0, 0.555], // Today,
+    [0.755, 2.854], // a theatre stands where the brewery was.
+    [3.501, 5.959], // Few who pass by know what happened here.
+  ],
+};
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
--- docs/superpowers/sdd-ep07/snap/base3/package.json	2026-12-07 16:50:38
+++ package.json	2026-12-07 16:53:46
@@ -21,6 +21,7 @@
     "stills:ep04": "node scripts/render_beat_stills.mjs ep04",
     "stills:ep05": "node scripts/render_beat_stills.mjs ep05",
     "stills:ep06": "node scripts/render_beat_stills.mjs ep06",
+    "stills:ep07": "node scripts/render_beat_stills.mjs ep07",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-great-emu-war.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-eiffel-tower-con.mp4 --codec=h264",
     "render:ep03": "remotion render src/index.ts Ep03 out/ep03-dancing-plague.mp4 --codec=h264",
```
