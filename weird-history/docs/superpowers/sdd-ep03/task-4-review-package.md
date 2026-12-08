# Task 4 review package (diff vs snap/base4)
```diff
diff --color -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/Ep03.tsx src/episodes/ep03/Ep03.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/Ep03.tsx	2026-12-07 14:05:55
+++ src/episodes/ep03/Ep03.tsx	2026-12-07 14:11:54
@@ -10,7 +10,11 @@
 import { Beat04Crowd } from "./scenes/Beat04Crowd";
 import { Beat05Doctors } from "./scenes/Beat05Doctors";
 import { Beat06Stage } from "./scenes/Beat06Stage";
-import { placeholderBeat } from "./scenes/parts/Placeholder";
+import { Beat07DidNotHelp } from "./scenes/Beat07DidNotHelp";
+import { Beat08Shrine } from "./scenes/Beat08Shrine";
+import { Beat09September } from "./scenes/Beat09September";
+import { Beat10Why } from "./scenes/Beat10Why";
+import { Beat11Mystery } from "./scenes/Beat11Mystery";
 
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
@@ -19,11 +23,11 @@
   4: Beat04Crowd,
   5: Beat05Doctors,
   6: Beat06Stage,
-  7: placeholderBeat(7),
-  8: placeholderBeat(8),
-  9: placeholderBeat(9),
-  10: placeholderBeat(10),
-  11: placeholderBeat(11),
+  7: Beat07DidNotHelp,
+  8: Beat08Shrine,
+  9: Beat09September,
+  10: Beat10Why,
+  11: Beat11Mystery,
 };
 
 const SFX_VOLUME = 0.6;
diff --color -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat04Crowd.tsx src/episodes/ep03/scenes/Beat04Crowd.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat04Crowd.tsx	2026-12-07 14:05:55
+++ src/episodes/ep03/scenes/Beat04Crowd.tsx	2026-12-07 14:11:54
@@ -11,7 +11,9 @@
 import { crowdRow, CrowdDancer } from "./parts/Crowd";
 
 const SQUARE = 990;
-const TROFFEA = { x: 475, y: 1372, scale: 0.98 };
+const TROFFEA = { x: 475, y: 1346, scale: 0.98 };
+/** Front row ground: high enough (with the push-in) that its feet clear the caption plate. */
+const FRONT_Y = 1318;
 const DOZENS = { x: 380, y: 250 };
 const HUNDREDS = { x: 430, y: 392 };
 
@@ -35,12 +37,12 @@
       ...crowdRow({ y: SQUARE + 70, x0: 70, x1: 1010, n: 12, scale: 0.32, at: august, gap: 2, seed: 42 }),
       ...crowdRow({ y: SQUARE + 160, x0: 80, x1: 960, n: 9, scale: 0.42, at: dozensAt + 18, gap: 3, seed: 43 }),
       ...crowdRow({ y: SQUARE + 262, x0: 90, x1: 900, n: 7, scale: 0.55, at: dozensAt, gap: 3, seed: 44 }),
-      ...crowdRow({ y: TROFFEA.y - 6, x0: 100, x1: 860, n: 5, scale: 0.72, at: 6, gap: 7, seed: 45, skip: [340, 610] }),
+      ...crowdRow({ y: FRONT_Y, x0: 100, x1: 860, n: 5, scale: 0.68, at: 6, gap: 7, seed: 45, skip: [340, 610] }),
     ],
     [dozensAt, august, hundredsAt],
   );
-  const front = rows.filter((m) => m.y > TROFFEA.y - 20);
-  const behind = rows.filter((m) => m.y <= TROFFEA.y - 20);
+  const front = rows.filter((m) => m.y > FRONT_Y - 20);
+  const behind = rows.filter((m) => m.y <= FRONT_Y - 20);
   return (
     <Paper>
       <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
diff --color -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat07DidNotHelp.tsx src/episodes/ep03/scenes/Beat07DidNotHelp.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat07DidNotHelp.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat07DidNotHelp.tsx	2026-12-07 14:16:57
@@ -0,0 +1,81 @@
+import React from "react";
+import { AbsoluteFill, interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Stamp } from "../../../kit/Stamp";
+import { ink } from "../../../kit/palette";
+import { beat, BeatProps, sfxLocal } from "../timeline";
+import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { SilDefs } from "./parts/Town";
+import { BAND, DECK, MUSICIAN_SCALE, StageSet } from "./parts/StageSet";
+import { SourNote } from "./parts/Props";
+
+const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
+const ORIGIN: [number, number] = [475, 1050];
+const STAMP = { x: 475, y: 470 };
+
+/**
+ * Beat 7, the comic peak: "It did not help." Beat 6's stage carries straight on (same layout,
+ * same loop phases) until the slam, where everything freezes, the frame washes out like a
+ * stopped film, and a huge brick "DID NOT HELP" stamp slams onto the council's cure. Then the
+ * one thing still moving: the fife lets out a sour, sagging note.
+ */
+export const Beat07DidNotHelp: React.FC<BeatProps> = ({ beatFrame: f }) => {
+  const freezeAt = sfxLocal(7, "slam", 12);
+  const sourAt = sfxLocal(7, "sour", 18);
+  const frozen = f >= freezeAt;
+  // (the stamp cuts in on the slam, 2 frames into its thump, so it is already solid on that frame)
+  // pick up beat 6's clock, then stop it dead on the slam
+  const t = beat(6).durationInFrames + Math.min(f, freezeAt);
+  const zoom = frozen ? 1.12 : 1.06; // beat 6 ends its push-in at 1.06; the freeze snaps in
+  const shake = jolt(f, freezeAt, 26, 12);
+  const flash = frozen ? interpolate(f, [freezeAt, freezeAt + 5], [0.5, 0], clamp) : 0;
+  const slam = interpolate(f, [freezeAt, freezeAt + 3], [1.35, 1], clamp);
+  const [, fifeX] = BAND.find(([i]) => i === "fife") ?? ["fife", 330, 0];
+  const tip: [number, number] = [fifeX + 106 * MUSICIAN_SCALE, DECK - 248 * MUSICIAN_SCALE];
+  return (
+    <Paper>
+      <AbsoluteFill
+        style={{
+          transform: `translate(${shake[0]}px, ${shake[1]}px) scale(${zoom})`,
+          transformOrigin: `${ORIGIN[0]}px ${ORIGIN[1]}px`,
+        }}
+      >
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <SilDefs />
+          <StageSet t={t} />
+          {frozen && (
+            <g>
+              {/* freeze-frame: washed out, with a coarse navy screen over it */}
+              <rect x={-200} y={-200} width={1480} height={2320} fill={ink.paper} opacity={0.38} />
+              <rect x={-200} y={-200} width={1480} height={2320} fill="url(#ht-navy)" opacity={0.22} />
+            </g>
+          )}
+          <SourNote x={tip[0]} y={tip[1]} f={f - sourAt} />
+          <rect x={-200} y={-200} width={1480} height={2320} fill={ink.paper} opacity={flash} />
+        </Layer>
+      </AbsoluteFill>
+      <AbsoluteFill style={{ transform: `scale(${slam})`, transformOrigin: `${STAMP.x}px ${STAMP.y}px` }}>
+        {/* a paper slab under the stamp, so it reads hard against the frozen frame */}
+        {frozen && (
+          <div
+            style={{
+              position: "absolute",
+              left: STAMP.x - 430,
+              top: STAMP.y - 88,
+              width: 860,
+              height: 176,
+              background: ink.paper,
+              opacity: 0.9,
+              transform: "rotate(-8deg)",
+              boxShadow: `10px 12px 0 ${ink.outline}`,
+            }}
+          />
+        )}
+        {frozen && <Stamp text="DID NOT HELP" color={ink.brick} x={STAMP.x} y={STAMP.y} rotateDeg={-8} enterFrame={freezeAt - 2} fontSize={104} />}
+      </AbsoluteFill>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat08Shrine.tsx src/episodes/ep03/scenes/Beat08Shrine.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat08Shrine.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat08Shrine.tsx	2026-12-07 14:14:54
@@ -0,0 +1,149 @@
+import React from "react";
+import { AbsoluteFill, interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Dancer, DancerTint } from "../../../kit/figures/Dancer";
+import { HillChapel, Stage } from "../../../kit/figures/MedievalTown";
+import { BeatProps, dancePhase, segLocal, sfxLocal } from "../timeline";
+import { enter, jolt, Layer, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { SilDefs } from "./parts/Town";
+import { SquareBackdrop, STAGE } from "./parts/StageSet";
+import { BellRings, ImpactTicks, NoMusicSign } from "./parts/Props";
+
+const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
+const ease = (t: number) => t * t * (3 - 2 * t);
+
+const SIGN = { x: 475, y: 560 };
+const CHAPEL = { x: 790, y: 760, scale: 0.92 };
+
+/** The climb: a cubic from the foot of the hill (left, near) up to the chapel's plateau. */
+const PATH: [number, number][] = [
+  [10, 1320],
+  [380, 1290],
+  [500, 900],
+  [700, 712],
+];
+/** Distant peaks behind the hill (a mountain shrine): [x, peak y]. */
+const PEAKS: [number, number][] = [
+  [-120, 880], [90, 700], [260, 820], [420, 640], [600, 790], [820, 610], [1000, 760], [1200, 660],
+];
+const bez = (u: number): [number, number] => {
+  const v = 1 - u;
+  const [a, b, c, d] = PATH;
+  return [
+    v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * c[0] + u * u * u * d[0],
+    v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * c[1] + u * u * u * d[1],
+  ];
+};
+
+/** The pilgrims: [start position along the path, variant, tint, loop offset]. Leader first. */
+const LINE: [number, "troffea" | "woman" | "man", DancerTint, number][] = [
+  [0.66, "troffea", "khaki", 0],
+  [0.54, "man", "mustard", 7],
+  [0.43, "woman", "navy2", 13],
+  [0.32, "woman", "khaki", 4],
+  [0.21, "man", "brick", 10],
+  [0.1, "woman", "mustard", 16],
+];
+const SPEED = 0.0011; // path per frame: a slow, tired trudge
+
+/**
+ * Beat 8: "So they banned the music" – the empty stage, and a NO MUSIC notice (a crossed-out lute)
+ * slams onto its posts on the stamp. On "and sent the dancers to a mountain shrine" the frame
+ * slides to a hill: a line of weary dancers trudges up the ridge toward a little chapel, whose
+ * bell tolls. On "In red shoes." the camera drops to the nearest pilgrim's bright brick shoes.
+ */
+export const Beat08Shrine: React.FC<BeatProps> = ({ beatFrame: f }) => {
+  const signAt = sfxLocal(8, "stamp", 10);
+  const bellAt = sfxLocal(8, "bell", 112);
+  const hillAt = segLocal(8, 1) - 8; // just ahead of "and sent the dancers..."
+  const shoesAt = segLocal(8, 2); // "In red shoes."
+  const pSign = enter(f, signAt - 4, 11, 260);
+  const signY = interpolate(pSign, [0, 1], [-900, 0]);
+  const shakeA = jolt(f, signAt, 18, 10);
+  const slide = ease(interpolate(f, [hillAt, hillAt + 12], [0, 1], clamp));
+  // the zoom onto the shoes of the last pilgrim in line (nearest the camera)
+  const pZoom = ease(interpolate(f, [shoesAt - 4, shoesAt + 14], [0, 1], clamp));
+  const tail = LINE.length - 1;
+  const tailU = (k: number) => LINE[tail][0] + SPEED * Math.max(0, k - hillAt);
+  const focus = bez(tailU(f)); // track the walker, so the shoes stay framed
+  const z = 1 + 2.4 * pZoom;
+  const target: [number, number] = [475, 1200];
+  const fx = focus[0] + (target[0] - focus[0]) * pZoom;
+  const fy = focus[1] + (target[1] - focus[1]) * pZoom;
+  const bell: [number, number] = [CHAPEL.x, CHAPEL.y + CHAPEL.scale * (-60 - 262)];
+  return (
+    <Paper>
+      {/* A: the empty stage and the ban */}
+      {slide < 1 && (
+        <AbsoluteFill style={{ transform: `translate(${-1080 * slide + shakeA[0]}px, ${shakeA[1]}px)` }}>
+          <Layer>
+            <HalftoneDefs />
+            <SkyDefs />
+            <SilDefs />
+            <SquareBackdrop rays={f} />
+            <Stage x={STAGE.x} y={STAGE.y} scale={STAGE.scale} />
+            <g transform={`translate(0,${signY})`}>
+              <NoMusicSign x={SIGN.x} y={SIGN.y} scale={0.92} postsTo={1190} />
+            </g>
+          </Layer>
+        </AbsoluteFill>
+      )}
+      {/* B: the climb to the shrine */}
+      {slide > 0 && (
+        <AbsoluteFill style={{ transform: `translateX(${1080 * (1 - slide)}px)` }}>
+          <Layer>
+            <HalftoneDefs />
+            <SkyDefs />
+            <g transform={`translate(${fx},${fy}) scale(${z}) translate(${-focus[0]},${-focus[1]})`}>
+              <rect x={-3000} y={-3000} width={7000} height={8000} fill={ink.paper} />
+              <g opacity={0.35}>
+                <Sunburst cx={CHAPEL.x} cy={CHAPEL.y - 200} rays={22} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} radius={1700} />
+              </g>
+              {/* the mountains, with paper snowcaps */}
+              <path d={`M-400,1100 ${PEAKS.map(([px, py]) => `L${px},${py}`).join(" ")} L1480,1100Z`} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+              {PEAKS.map(([px, py], i) => (
+                <path key={i} d={`M${px - 38},${py + 46} L${px},${py} L${px + 38},${py + 46} L${px + 14},${py + 34} L${px},${py + 48} L${px - 14},${py + 34}Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+              ))}
+              <rect x={-400} y={1000} width={1880} height={1400} fill={ink.navy2} />
+              {/* the hill: the walkers climb its top edge */}
+              <path
+                d={`M-3000,1324 L${PATH[0][0]},${PATH[0][1]} C${PATH[1][0]},${PATH[1][1]} ${PATH[2][0]},${PATH[2][1]} ${PATH[3][0]},${PATH[3][1]} L3000,712 L3000,5000 L-3000,5000Z`}
+                fill={ink.khaki}
+                stroke={ink.outline}
+                strokeWidth={8}
+              />
+              <rect x={-3000} y={700} width={7000} height={5000} fill="url(#ht-navy)" opacity={0.12} />
+              <HillChapel x={CHAPEL.x} y={CHAPEL.y} scale={CHAPEL.scale} />
+              <BellRings x={bell[0]} y={bell[1]} f={f - bellAt} size={0.9} />
+              {LINE.map(([u0, variant, tint, off], i) => {
+                const u = Math.min(0.97, u0 + SPEED * Math.max(0, f - hillAt));
+                const [px, py] = bez(u);
+                const s = interpolate(u, [0, 1], [0.8, 0.4]);
+                return (
+                  <Dancer
+                    key={i}
+                    x={px}
+                    y={py + 4}
+                    scale={s}
+                    variant={variant}
+                    tint={tint}
+                    facing="right"
+                    pose="walk"
+                    shoes="red"
+                    phase={dancePhase(f, off, 30)}
+                    expression={variant === "man" || s < 0.5 ? "dazed" : "weary"}
+                  />
+                );
+              })}
+            </g>
+            {/* a little shine on the red shoes */}
+            {pZoom > 0.9 && <ImpactTicks x={target[0] + 24} y={target[1] - 6} f={(f - shoesAt - 14) % 15} r={110} />}
+          </Layer>
+        </AbsoluteFill>
+      )}
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat09September.tsx src/episodes/ep03/scenes/Beat09September.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat09September.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat09September.tsx	2026-12-07 14:13:53
@@ -0,0 +1,71 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Dancer } from "../../../kit/figures/Dancer";
+import { BeatProps, segLocal, sfxLocal } from "../timeline";
+import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles, DaySky, SilDefs, Skyline } from "./parts/Town";
+import { Calendar, Puff } from "./parts/Props";
+
+const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
+const STREET = 1120;
+const DANCER = { x: 420, y: 1330, scale: 1.4 };
+
+/**
+ * Beat 9: "By September, the dancing finally stopped." A wall calendar flips JULY → AUGUST →
+ * SEPTEMBER, landing on the bell. In the emptied street the last dancer winds down, stands a
+ * moment, then sits on a doorstep and lets out a long breath. The street is quiet.
+ */
+export const Beat09September: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const sepAt = sfxLocal(9, "bell", 8) + 4; // SEPTEMBER lands just after the toll begins
+  const flips = [sepAt - 9, sepAt - 4];
+  const stopAt = segLocal(9, 1) + 18; // "the dancing finally..."
+  const sitAt = stopAt + 12;
+  // the loop slows from 22 to 44 frames a step; the phase stays continuous
+  const period = (k: number) => interpolate(k, [0, stopAt], [22, 44], clamp);
+  let phase = 0;
+  for (let k = 0; k < Math.min(f, stopAt); k++) phase += 1 / period(k);
+  const pose = f < stopAt ? "dance" : f < sitAt ? "stand" : "sit";
+  const settle = f >= sitAt ? 1 - Math.sin(Math.min(1, (f - sitAt) / 8) * Math.PI) * 0.06 : 1; // a little drop onto the step
+  const shake = jolt(f, sepAt, 8, 8);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <SilDefs />
+          <DaySky horizon={STREET} />
+          <Skyline
+            y={STREET}
+            cathedral={{ x: 820, scale: 0.46 }}
+            houses={[
+              { x: 60, scale: 0.46, variant: 1 },
+              { x: 300, scale: 0.4, variant: 2, flip: true },
+              { x: 560, scale: 0.42, variant: 0 },
+              { x: 1060, scale: 0.44, variant: 1, flip: true },
+            ]}
+          />
+          <Cobbles y={STREET} seed={9} />
+          <g transform={`translate(${DANCER.x},${DANCER.y}) scale(1,${settle}) translate(${-DANCER.x},${-DANCER.y})`}>
+            <Dancer
+              x={DANCER.x}
+              y={DANCER.y}
+              scale={DANCER.scale}
+              variant="woman"
+              tint="brick"
+              facing="right"
+              pose={pose}
+              phase={phase % 1}
+              expression={pose === "sit" ? "relieved" : "weary"}
+            />
+          </g>
+          <Puff x={DANCER.x + 22 * DANCER.scale} y={DANCER.y - 200 * DANCER.scale} f={f - sitAt - 6} />
+          <Calendar x={475} y={240} f={f} pages={["JULY", "AUGUST", "SEPTEMBER"]} flips={flips} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat10Why.tsx src/episodes/ep03/scenes/Beat10Why.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat10Why.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat10Why.tsx	2026-12-07 14:13:53
@@ -0,0 +1,70 @@
+import React from "react";
+import { AbsoluteFill, interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { titleFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Doctor } from "../../../kit/figures/Doctor";
+import { BeatProps, segLocal, sfxLocalAll } from "../timeline";
+import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Desk, LibraryWall, QuestionCard } from "./parts/Library";
+
+const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
+const FOOT_Y = 1340;
+const DESK = { x0: 300, x1: 650, y: 1130 };
+
+type Pose = "stand" | "readScroll" | "point" | "scratchHead";
+
+/**
+ * Beat 10: "What caused it? Historians still argue." Two scholars at a desk of open books: a big
+ * question mark hangs over them, they argue (pointing in turn), then three cards flip up one by
+ * one on the whooshes – FAMINE?, FEAR?, MASS HYSTERIA? (the question marks are the point) – and
+ * both end up scratching their heads.
+ */
+export const Beat10Why: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const [c1 = 80, c2 = 126, c3 = 172] = sfxLocalAll(10, "whoosh");
+  const argueAt = segLocal(10, 1); // "Historians still argue."
+  const qIn = enter(f, 3, 9, 200);
+  const qOut = interpolate(f, [c1 - 6, c1], [1, 0], clamp);
+  const q = qIn * qOut;
+  // argue: they point at each other in turn, every 11 frames, until the first card
+  const turn = Math.floor((f - argueAt) / 11) % 2;
+  const arguing = f >= argueAt && f < c1;
+  const poseA: Pose = arguing ? (turn === 0 ? "point" : "stand") : f < argueAt ? "readScroll" : "scratchHead";
+  const poseB: Pose = arguing ? (turn === 0 ? "stand" : "point") : "scratchHead";
+  const bob = (at: number) => (f >= at && f < at + 8 ? -Math.sin(((f - at) / 8) * Math.PI) * 14 : 0);
+  const shake = jolt(f, c3, 8, 8);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <LibraryWall />
+          <g transform={`translate(0,${bob(c1) + bob(c3)})`}>
+            <Doctor x={235} y={FOOT_Y} scale={1.45} pose={poseA} spectacles facing="right" />
+          </g>
+          <g transform={`translate(0,${bob(c2)})`}>
+            <Doctor x={715} y={FOOT_Y} scale={1.45} pose={poseB} tint="navy2" facing="left" />
+          </g>
+          <Desk x0={DESK.x0} x1={DESK.x1} y={DESK.y} floor={FOOT_Y + 10} f={f} />
+          {q > 0.01 && (
+            <g transform={`translate(475,520) scale(${q}) rotate(${Math.sin(f / 7) * 5})`}>
+              <text x={12} y={150} textAnchor="middle" fontFamily={titleFont} fontSize={420} fill={ink.outline}>
+                ?
+              </text>
+              <text x={0} y={138} textAnchor="middle" fontFamily={titleFont} fontSize={420} fill={ink.brick} stroke={ink.outline} strokeWidth={8}>
+                ?
+              </text>
+            </g>
+          )}
+        </Layer>
+      </PushIn>
+      <AbsoluteFill>
+        <QuestionCard text="FAMINE?" x={300} y={290} w={420} f={f} at={c1} rot={-4} fg={ink.navy} />
+        <QuestionCard text="FEAR?" x={680} y={470} w={340} f={f} at={c2} rot={3} fg={ink.brick} />
+        <QuestionCard text="MASS HYSTERIA?" x={475} y={660} w={760} f={f} at={c3} rot={-2} bg={ink.brick} fg={ink.paper} fontSize={104} />
+      </AbsoluteFill>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat11Mystery.tsx src/episodes/ep03/scenes/Beat11Mystery.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat11Mystery.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat11Mystery.tsx	2026-12-07 14:16:11
@@ -0,0 +1,81 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { BeatProps, sfxLocal } from "../timeline";
+import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles, SilDefs, Skyline } from "./parts/Town";
+import { ImpactTicks, RedShoe } from "./parts/Props";
+
+const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
+const ease = (t: number) => t * t * (3 - 2 * t);
+const HORIZON = 1040;
+const SHOE = { x: 310, y: 1250, scale: 8 };
+const SHOE_CX = SHOE.x + 164; // visual centre of the shoe
+
+/** Dusk bands from the top down: [y0, colour]. */
+const BANDS: [number, string][] = [
+  [0, ink.navy],
+  [520, ink.navy2],
+  [740, ink.brick],
+  [900, ink.mustard],
+];
+const STARS: [number, number][] = [
+  [140, 300], [330, 420], [520, 260], [700, 380], [880, 280], [230, 540], [800, 520], [610, 470],
+];
+
+/**
+ * Beat 11: dusk in the empty square, five hundred years on. Silhouette houses and the single
+ * spire against a striped sunset; one brick-red shoe sits alone on the cobbles while the camera
+ * creeps in. On the tap sfx it lifts its toe and taps once, all by itself.
+ */
+export const Beat11Mystery: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const tapAt = sfxLocal(11, "tap", 164);
+  // the toe rises over 7 frames, then snaps down on the tap
+  const lift = f < tapAt - 7 ? 0 : f < tapAt ? 18 * ease((f - (tapAt - 7)) / 7) : interpolate(f, [tapAt, tapAt + 1, tapAt + 4], [18, -2, 0], clamp);
+  const zoom = 1 + 0.22 * ease(interpolate(f, [0, durationInFrames], [0, 1], clamp));
+  const shake = jolt(f, tapAt, 5, 6);
+  const toe: [number, number] = [SHOE.x + 43 * SHOE.scale, SHOE.y - 1 * SHOE.scale];
+  return (
+    <Paper>
+      <Layer>
+        <HalftoneDefs />
+        <SkyDefs />
+        <SilDefs />
+        <g transform={`translate(${shake[0]},${shake[1]}) translate(${SHOE_CX},${SHOE.y}) scale(${zoom}) translate(${-SHOE_CX},${-SHOE.y})`}>
+          {BANDS.map(([y0, c], i) => (
+            <rect key={i} x={-300} y={y0 - (i === 0 ? 300 : 0)} width={1680} height={(BANDS[i + 1]?.[0] ?? HORIZON) - y0 + (i === 0 ? 300 : 0)} fill={c} />
+          ))}
+          <rect x={-300} y={520} width={1680} height={220} fill="url(#ht-navy)" opacity={0.5} />
+          <rect x={-300} y={740} width={1680} height={160} fill="url(#ht-mustard)" opacity={0.5} />
+          {/* the sun going down behind the roofs */}
+          <circle cx={300} cy={HORIZON - 20} r={130} fill={ink.paper} stroke={ink.outline} strokeWidth={8} />
+          <circle cx={300} cy={HORIZON - 20} r={130} fill="url(#ht-mustard)" opacity={0.6} />
+          {STARS.map(([sx, sy], i) => (
+            <circle key={i} cx={sx} cy={sy} r={5} fill={ink.paper} opacity={0.5 + 0.4 * Math.sin(f / 9 + i)} />
+          ))}
+          <g filter="url(#sil-navy)">
+            <Skyline
+              y={HORIZON}
+              cathedral={{ x: 760, scale: 0.4 }}
+              houses={[
+                { x: 70, scale: 0.28, variant: 0 },
+                { x: 200, scale: 0.24, variant: 2, flip: true },
+                { x: 470, scale: 0.27, variant: 1 },
+                { x: 590, scale: 0.23, variant: 0, flip: true },
+                { x: 1010, scale: 0.27, variant: 2 },
+              ]}
+            />
+          </g>
+          <Cobbles y={HORIZON} seed={51} />
+          <rect x={-300} y={HORIZON} width={1680} height={1200} fill={ink.navy} opacity={0.42} />
+          {/* a long dusk shadow behind the shoe */}
+          <ellipse cx={SHOE_CX + 120} cy={SHOE.y + 6} rx={260} ry={26} fill={ink.navy} opacity={0.55} />
+          <RedShoe x={SHOE.x} y={SHOE.y} scale={SHOE.scale} lift={lift} />
+          <ImpactTicks x={toe[0]} y={toe[1]} f={f - tapAt} r={70} />
+        </g>
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/parts/Library.tsx src/episodes/ep03/scenes/parts/Library.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/parts/Library.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/parts/Library.tsx	2026-12-07 14:11:02
@@ -0,0 +1,139 @@
+import React from "react";
+import { interpolate, spring } from "remotion";
+import { titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { FPS } from "../../../ep01/scenes/parts/Backdrop";
+
+/** Beat 10's set: a scholars' library wall, a desk with open books, and the flip-up question cards. */
+
+const K = ink.outline;
+export const SHELF_TOP = 760;
+export const FLOOR = 1200;
+const SPINES = [ink.brick, ink.navy2, ink.mustard, ink.khaki, ink.navy, ink.brick, ink.mustard, ink.navy2];
+
+/** Plaster wall with two long bookshelves and a plank floor. */
+export const LibraryWall: React.FC = () => {
+  const shelf = (y: number, seed: number) => {
+    const books: React.ReactNode[] = [];
+    let x = -10;
+    let i = seed;
+    while (x < 1090) {
+      const w = 26 + ((i * 37) % 22);
+      const h = 120 + ((i * 53) % 46);
+      const lean = i % 9 === 4 ? 10 : 0;
+      books.push(
+        <g key={i} transform={`rotate(${lean} ${x + w} ${y})`}>
+          <rect x={x} y={y - h} width={w} height={h} fill={SPINES[i % SPINES.length]} stroke={K} strokeWidth={5} />
+          <path d={`M${x + 5},${y - h + 22} L${x + w - 5},${y - h + 22} M${x + 5},${y - 26} L${x + w - 5},${y - 26}`} stroke={K} strokeWidth={3} opacity={0.6} />
+        </g>,
+      );
+      x += w + (lean ? 14 : 2);
+      i++;
+    }
+    return (
+      <g>
+        {books}
+        <rect x={-10} y={y} width={1100} height={26} fill={ink.khaki} stroke={K} strokeWidth={6} />
+      </g>
+    );
+  };
+  return (
+    <g>
+      <rect x={0} y={0} width={1080} height={FLOOR} fill={ink.paper} />
+      <rect x={0} y={0} width={1080} height={FLOOR} fill="url(#ht-khaki)" opacity={0.3} />
+      <rect x={0} y={SHELF_TOP - 20} width={1080} height={FLOOR - SHELF_TOP + 20} fill={ink.navy} />
+      <rect x={0} y={SHELF_TOP - 20} width={1080} height={FLOOR - SHELF_TOP + 20} fill="url(#ht-ink)" opacity={0.3} />
+      {shelf(SHELF_TOP + 190, 3)}
+      {shelf(SHELF_TOP + 400, 11)}
+      <path d={`M0,${SHELF_TOP - 20} L1080,${SHELF_TOP - 20}`} stroke={K} strokeWidth={8} />
+      <rect x={0} y={FLOOR} width={1080} height={720} fill={ink.khaki} />
+      <rect x={0} y={FLOOR} width={1080} height={720} fill="url(#ht-navy)" opacity={0.3} />
+      <path d={`M0,${FLOOR} L1080,${FLOOR}`} stroke={K} strokeWidth={8} />
+    </g>
+  );
+};
+
+/** An open book lying flat, centred at (x, y) on the desk top; `flutter` 0..1 lifts a page. */
+const OpenBook: React.FC<{ x: number; y: number; w: number; flutter?: number }> = ({ x, y, w, flutter = 0 }) => {
+  const h = w * 0.36;
+  const lift = flutter * h * 1.4;
+  return (
+    <g transform={`translate(${x},${y})`}>
+      <path d={`M${-w / 2 - 8},${-h + 10} L${w / 2 + 8},${-h + 10} L${w / 2 + 8},8 L${-w / 2 - 8},8Z`} fill={ink.brick} stroke={K} strokeWidth={6} />
+      <path d={`M0,0 Q${-w / 4},${-14} ${-w / 2},0 L${-w / 2},${-h} Q${-w / 4},${-h - 14} 0,${-h}Z`} fill={ink.paper} stroke={K} strokeWidth={6} strokeLinejoin="round" />
+      <path d={`M0,0 Q${w / 4},${-14} ${w / 2},0 L${w / 2},${-h} Q${w / 4},${-h - 14} 0,${-h}Z`} fill={ink.paper} stroke={K} strokeWidth={6} strokeLinejoin="round" />
+      {[0.3, 0.5, 0.7].map((t) => (
+        <path key={t} d={`M${-w * 0.42},${-h * t} L${-w * 0.08},${-h * t} M${w * 0.08},${-h * t} L${w * 0.42},${-h * t}`} stroke={K} strokeWidth={3} opacity={0.5} />
+      ))}
+      {flutter > 0 && (
+        <path d={`M0,0 Q${w * 0.2},${-lift * 0.6} ${w * 0.32},${-lift} L${w * 0.24},${-h - lift * 0.8} Q${w * 0.1},${-h - lift * 0.4} 0,${-h}Z`} fill={ink.paper} stroke={K} strokeWidth={5} strokeLinejoin="round" />
+      )}
+    </g>
+  );
+};
+
+/** The scholars' desk: top at y, between x0 and x1, legs to the floor, with two open books and a stack. */
+export const Desk: React.FC<{ x0: number; x1: number; y: number; floor: number; f: number }> = ({ x0, x1, y, floor, f }) => (
+  <g>
+    {[x0 + 30, x1 - 54].map((lx) => (
+      <rect key={lx} x={lx} y={y} width={24} height={floor - y} fill={ink.khaki} stroke={K} strokeWidth={6} />
+    ))}
+    <OpenBook x={x0 + (x1 - x0) * 0.3} y={y - 4} w={200} flutter={Math.max(0, Math.sin(f / 9)) * 0.6} />
+    <OpenBook x={x0 + (x1 - x0) * 0.72} y={y - 2} w={170} />
+    {[0, 1, 2].map((i) => (
+      <rect key={i} x={x1 - 90 + i * 4} y={y - 22 - i * 22} width={74 - i * 8} height={22} fill={SPINES[i + 2]} stroke={K} strokeWidth={5} />
+    ))}
+    <path d={`M${x0 - 6},${y} L${x1 + 6},${y} L${x1 + 6},${y + 34} L${x0 - 6},${y + 34}Z`} fill={ink.brick} stroke={K} strokeWidth={7} />
+    <rect x={x0 - 6} y={y} width={x1 - x0 + 12} height={34} fill="url(#ht-ink)" opacity={0.25} />
+  </g>
+);
+
+/**
+ * A question card that flips up off the bottom edge at `at` (beat-local) with a springy overshoot.
+ * Positioned by centre (x, y); an HTML layer, so put it outside the svg.
+ */
+export const QuestionCard: React.FC<{
+  text: string;
+  x: number;
+  y: number;
+  w: number;
+  f: number;
+  at: number;
+  rot?: number;
+  bg?: string;
+  fg?: string;
+  fontSize?: number;
+}> = ({ text, x, y, w, f, at, rot = 0, bg = ink.paper, fg = ink.brick, fontSize = 110 }) => {
+  if (f < at) return null;
+  const p = spring({ frame: f - at, fps: FPS, config: { damping: 10, stiffness: 180, mass: 0.7 } });
+  const angle = interpolate(p, [0, 1], [-96, 0]);
+  const h = fontSize + 60;
+  return (
+    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, perspective: 900 }}>
+      <div
+        style={{
+          width: "100%",
+          height: "100%",
+          transform: `rotate(${rot}deg) rotateX(${angle}deg)`,
+          transformOrigin: "50% 100%",
+          background: bg,
+          border: `8px solid ${K}`,
+          boxShadow: `12px 14px 0 ${K}`,
+          boxSizing: "border-box",
+          display: "flex",
+          alignItems: "center",
+          justifyContent: "center",
+          fontFamily: titleFont,
+          fontSize,
+          color: fg,
+          letterSpacing: 3,
+          lineHeight: 1,
+          outline: `4px solid ${fg}`,
+          outlineOffset: -22,
+        }}
+      >
+        {text}
+      </div>
+    </div>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/parts/Placeholder.tsx src/episodes/ep03/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/parts/Placeholder.tsx	2026-12-07 14:05:55
+++ src/episodes/ep03/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
@@ -1,23 +0,0 @@
-import React from "react";
-import { AbsoluteFill } from "remotion";
-import { Paper } from "../../../../kit/Paper";
-import { titleFont } from "../../../../kit/fonts";
-import { ink } from "../../../../kit/palette";
-import { BeatProps } from "../../timeline";
-
-/** Stand-in for a beat that is not built yet (Task 4 replaces these). */
-export const placeholderBeat = (n: number): React.FC<BeatProps> => {
-  const P: React.FC<BeatProps> = () => (
-    <Paper>
-      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingRight: 130 }}>
-        <div style={{ fontFamily: titleFont, fontSize: 120, color: ink.brick, textAlign: "center", lineHeight: 1.1 }}>
-          BEAT {n}
-          <br />
-          <span style={{ fontSize: 64, color: ink.navy }}>PLACEHOLDER</span>
-        </div>
-      </AbsoluteFill>
-    </Paper>
-  );
-  P.displayName = `PlaceholderBeat${n}`;
-  return P;
-};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/parts/Props.tsx src/episodes/ep03/scenes/parts/Props.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/parts/Props.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/parts/Props.tsx	2026-12-07 14:13:53
@@ -0,0 +1,257 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { bodyFont, titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { shoePath } from "../../../../kit/figures/medieval";
+
+/** Props for Ep 3 beats 7–11. All SVG <g>s in screen units; they need HalftoneDefs in the same svg. */
+
+const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
+const K = ink.outline;
+
+/** An inked plate with a misregistered fill (the poster look), for props drawn at screen scale. */
+const Ink: React.FC<{ d: string; fill: string; w?: number; off?: number; ht?: string; htOpacity?: number }> = ({
+  d,
+  fill,
+  w = 8,
+  off = 4,
+  ht,
+  htOpacity = 0.4,
+}) => (
+  <g>
+    <g transform={`translate(${off},${off * 0.7})`}>
+      <path d={d} fill={fill} />
+      {ht && <path d={d} fill={`url(#${ht})`} opacity={htOpacity} />}
+    </g>
+    <path d={d} fill="none" stroke={K} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
+  </g>
+);
+
+/**
+ * The fife's sour note, from the instrument's tip at (x, y). `f` is frames since the note:
+ * a crooked eighth note wobbles out, rises, then sags and tips over, trailing queasy squiggles.
+ */
+export const SourNote: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => {
+  if (f < 0) return null;
+  const p = interpolate(f, [0, 20], [0, 1], clamp);
+  const pop = interpolate(f, [0, 4], [0.3, 1], clamp);
+  const nx = x + 40 + 90 * p;
+  const ny = y - 30 - 160 * p + 170 * p * p;
+  const rot = 10 + 70 * p * p + Math.sin(f * 1.4) * 8 * (1 - p * 0.6);
+  return (
+    <g>
+      {[0, 1].map((i) => {
+        const yy = y - 6 + i * 26;
+        const len = 40 + 50 * pop;
+        return (
+          <path
+            key={i}
+            d={`M${x + 14},${yy} q${len / 6},-14 ${len / 3},0 t${len / 3},0 t${len / 3},0`}
+            stroke={K}
+            strokeWidth={6}
+            fill="none"
+            strokeLinecap="round"
+            opacity={interpolate(f, [0, 3, 30, 40], [0, 1, 1, 0.6], clamp)}
+          />
+        );
+      })}
+      <g transform={`translate(${nx},${ny}) rotate(${rot}) scale(${pop * 1.5})`}>
+        {/* crooked stem and a limp flag */}
+        <path d="M16,-4 L18,-34 L12,-48 L16,-72" stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
+        <path d="M16,-72 q26,14 18,40 q-2,6 -8,10" stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" />
+        <g transform="rotate(-22)">
+          <ellipse cx={4} cy={6} rx={20} ry={14} fill={ink.brick} />
+          <ellipse cx={0} cy={2} rx={20} ry={14} fill="none" stroke={K} strokeWidth={6} />
+        </g>
+      </g>
+    </g>
+  );
+};
+
+/** A lute in its own units: body centred on (0,0), about 150 wide, neck up and to the right. */
+const Lute: React.FC = () => (
+  <g transform="rotate(32)">
+    <Ink d="M-34,-150 L34,-150 L30,-40 L-30,-40Z" fill={ink.khaki} w={7} off={3} />
+    <Ink d="M-30,-150 L-44,-196 L28,-196 L30,-150Z" fill={ink.brick} w={7} off={3} />
+    {[-178, -164].map((py) => (
+      <path key={py} d={`M-48,${py} L-30,${py} M30,${py} L44,${py}`} stroke={K} strokeWidth={7} strokeLinecap="round" />
+    ))}
+    <Ink d="M0,-60 C70,-60 92,20 80,70 C66,124 30,140 0,140 C-30,140 -66,124 -80,70 C-92,20 -70,-60 0,-60Z" fill={ink.mustard} w={8} off={4} ht="ht-brick" htOpacity={0.3} />
+    <circle cx={0} cy={22} r={22} fill={K} />
+    <rect x={-30} y={90} width={60} height={12} rx={4} fill={ink.navy2} stroke={K} strokeWidth={5} />
+    {[-9, -3, 3, 9].map((sx) => (
+      <path key={sx} d={`M${sx},-196 L${sx},96`} stroke={K} strokeWidth={2} opacity={0.75} />
+    ))}
+  </g>
+);
+
+/**
+ * The council's "NO MUSIC" notice: a paper board nailed to two posts, with a lute under a brick
+ * circle-and-slash and the words "NO MUSIC". (x, y) is the centre of the board.
+ */
+export const NoMusicSign: React.FC<{ x: number; y: number; scale?: number; postsTo?: number }> = ({ x, y, scale = 1, postsTo }) => {
+  const board = "M-270,-240 L270,-240 L270,250 L-270,250Z";
+  const postLen = postsTo !== undefined ? (postsTo - y) / scale : 0;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {postLen > 0 &&
+        [-190, 190].map((px) => <Ink key={px} d={`M${px - 22},0 L${px + 22},0 L${px + 22},${postLen} L${px - 22},${postLen}Z`} fill={ink.khaki} ht="ht-navy" htOpacity={0.3} />)}
+      <path d={board} fill={K} transform="translate(14,16)" />
+      <Ink d={board} fill={ink.paper} w={10} ht="ht-khaki" htOpacity={0.25} />
+      <path d="M-246,-216 L246,-216 L246,226 L-246,226Z" fill="none" stroke={ink.brick} strokeWidth={6} />
+      {[-232, 232].map((nx) => [-226, 236].map((ny) => <circle key={`${nx}${ny}`} cx={nx} cy={ny} r={7} fill={K} />))}
+      <g transform="translate(0,-62) scale(0.78)">
+        <Lute />
+      </g>
+      {/* the ban */}
+      <circle cx={0} cy={-62} r={150} fill="none" stroke={K} strokeWidth={44} />
+      <circle cx={0} cy={-62} r={150} fill="none" stroke={ink.brick} strokeWidth={30} />
+      <path d="M-106,-168 L106,44" stroke={K} strokeWidth={44} strokeLinecap="butt" />
+      <path d="M-106,-168 L106,44" stroke={ink.brick} strokeWidth={30} strokeLinecap="butt" />
+      <text x={0} y={202} textAnchor="middle" fontFamily={titleFont} fontSize={112} fill={ink.brick} letterSpacing={4}>
+        NO MUSIC
+      </text>
+    </g>
+  );
+};
+
+/** Expanding ring arcs either side of a bell at (x, y); `f` is frames since the toll. */
+export const BellRings: React.FC<{ x: number; y: number; f: number; size?: number }> = ({ x, y, f, size = 1 }) => {
+  if (f < 0 || f > 40) return null;
+  return (
+    <g>
+      {[0, 8, 16].map((d) =>
+        [-1, 1].map((side) => {
+          const t = (f - d) / 22;
+          if (t < 0 || t > 1) return null;
+          const r = (24 + 70 * t) * size;
+          return (
+            <path
+              key={`${d}${side}`}
+              d={`M${x + side * r * 0.5},${y - r * 0.8} Q${x + side * r * 1.05},${y} ${x + side * r * 0.5},${y + r * 0.8}`}
+              stroke={K}
+              strokeWidth={7 * size}
+              fill="none"
+              strokeLinecap="round"
+              opacity={1 - t}
+            />
+          );
+        }),
+      )}
+    </g>
+  );
+};
+
+const MONTHS_GRID = Array.from({ length: 28 }, (_, i) => i);
+
+/** One calendar page, its top edge at y = 0 (centre x = 0). */
+const CalPage: React.FC<{ month: string }> = ({ month }) => (
+  <g>
+    <path d="M-220,0 L220,0 L220,400 L-220,400Z" fill={K} transform="translate(12,14)" />
+    <Ink d="M-220,0 L220,0 L220,400 L-220,400Z" fill={ink.paper} w={9} ht="ht-khaki" htOpacity={0.15} />
+    <Ink d="M-220,0 L220,0 L220,78 L-220,78Z" fill={ink.brick} w={9} off={0} />
+    <text x={0} y={58} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={46} fill={ink.paper} letterSpacing={10}>
+      1518
+    </text>
+    <text x={0} y={190} textAnchor="middle" fontFamily={titleFont} fontSize={month.length > 6 ? 84 : 104} fill={ink.navy} letterSpacing={3}>
+      {month}
+    </text>
+    {MONTHS_GRID.map((i) => (
+      <rect key={i} x={-182 + (i % 7) * 52} y={226 + Math.floor(i / 7) * 40} width={40} height={30} fill="none" stroke={K} strokeWidth={3} opacity={0.55} />
+    ))}
+  </g>
+);
+
+/**
+ * A wall calendar hung from a nail, its top edge at y. `pages` lists the months from the first
+ * shown to the last; page i flips up and away at flips[i] (beat-local), over 5 frames.
+ */
+export const Calendar: React.FC<{ x: number; y: number; f: number; pages: string[]; flips: number[] }> = ({ x, y, f, pages, flips }) => (
+  <g transform={`translate(${x},${y})`}>
+    <path d="M-120,10 L0,-58 L120,10" stroke={K} strokeWidth={6} fill="none" />
+    <circle cx={0} cy={-60} r={11} fill={K} />
+    {pages
+      .map((m, i) => ({ m, i }))
+      .reverse()
+      .map(({ m, i }) => {
+        const at = flips[i];
+        if (at === undefined) return <CalPage key={m} month={m} />;
+        const s = interpolate(f, [at, at + 5], [1, 0], clamp);
+        if (s <= 0.02) return null;
+        return (
+          <g key={m} transform={`scale(1,${s})`}>
+            <CalPage month={m} />
+          </g>
+        );
+      })}
+    {/* binding rings */}
+    {[-150, -50, 50, 150].map((rx) => (
+      <rect key={rx} x={rx - 8} y={-14} width={16} height={34} rx={8} fill={ink.navy} stroke={K} strokeWidth={5} />
+    ))}
+  </g>
+);
+
+/** A soft exhaled breath: three paper puffs drifting out and fading. `f` = frames since the exhale. */
+export const Puff: React.FC<{ x: number; y: number; f: number; dir?: 1 | -1 }> = ({ x, y, f, dir = 1 }) => {
+  if (f < 0 || f > 36) return null;
+  const t = f / 36;
+  const o = interpolate(f, [0, 4, 24, 36], [0, 1, 1, 0], clamp);
+  return (
+    <g opacity={o} transform={`translate(${x + dir * 70 * t},${y - 20 * t})`}>
+      {[
+        [0, 0, 16],
+        [dir * 26, -8, 20],
+        [dir * 52, 2, 14],
+      ].map(([cx, cy, r], i) => (
+        <circle key={i} cx={cx} cy={cy} r={r * (0.7 + t * 0.6)} fill={ink.paper} stroke={K} strokeWidth={5} />
+      ))}
+    </g>
+  );
+};
+
+/**
+ * A single brick-red 1500s shoe, big, at heel-ground point (x, y). `lift` raises the toe
+ * (degrees, pivoting on the heel).
+ */
+export const RedShoe: React.FC<{ x: number; y: number; scale: number; lift?: number }> = ({ x, y, scale, lift = 0 }) => {
+  const d = shoePath(1);
+  const w = 9 / scale;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale}) rotate(${-lift}) translate(12,-12)`}>
+      <g transform={`translate(${0.5},${0.35})`}>
+        <path d={d} fill={ink.brick} />
+        <path d={d} fill="url(#ht-brick)" opacity={0.4} />
+      </g>
+      {/* the dark opening and the heel line */}
+      <path d="M-11,-7 Q-2,3 10,-7Z" fill={K} stroke={K} strokeWidth={w * 0.8} strokeLinejoin="round" />
+      <path d={d} fill="none" stroke={K} strokeWidth={w} strokeLinejoin="round" />
+      <path d="M-12,8 L22,8" stroke={K} strokeWidth={w * 0.6} opacity={0.8} />
+      <path d="M9,-3 Q18,-2 21,4" stroke={ink.paper} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" opacity={0.85} />
+      <path d="M-6,-4 Q-2,-2 2,-4" stroke={ink.mustard} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />
+    </g>
+  );
+};
+
+/** Short ink motion ticks fanning around a point, for an impact. `f` = frames since the hit. */
+export const ImpactTicks: React.FC<{ x: number; y: number; f: number; r?: number }> = ({ x, y, f, r = 120 }) => {
+  if (f < 0 || f > 14) return null;
+  const t = f / 14;
+  return (
+    <g opacity={1 - t * t}>
+      {[-160, -130, -100, -80, -50, -20].map((a) => {
+        const rad = (a * Math.PI) / 180;
+        const r0 = r * (0.7 + 0.4 * t);
+        const r1 = r0 + 46;
+        return (
+          <path
+            key={a}
+            d={`M${x + Math.cos(rad) * r0},${y + Math.sin(rad) * r0 * 0.7} L${x + Math.cos(rad) * r1},${y + Math.sin(rad) * r1 * 0.7}`}
+            stroke={K}
+            strokeWidth={9}
+            strokeLinecap="round"
+          />
+        );
+      })}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/parts/StageSet.tsx src/episodes/ep03/scenes/parts/StageSet.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/parts/StageSet.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/parts/StageSet.tsx	2026-12-07 14:08:43
@@ -0,0 +1,73 @@
+import React from "react";
+import { Sunburst } from "../../../../kit/Sunburst";
+import { ink } from "../../../../kit/palette";
+import { Dancer } from "../../../../kit/figures/Dancer";
+import { Musician, Instrument } from "../../../../kit/figures/Musician";
+import { HELD_SPACING, StrongMan } from "../../../../kit/figures/StrongMan";
+import { Stage, STAGE_TOP } from "../../../../kit/figures/MedievalTown";
+import { raysDeg } from "../../../ep01/scenes/parts/Backdrop";
+import { dancePhase } from "../../timeline";
+import { Cobbles, DaySky, Skyline } from "./Town";
+
+/**
+ * The beat 6 square, stage and band, as one set, so beat 7 can pick up exactly where beat 6
+ * left off (same layout and the same loop phases) and then freeze it. Beat 8 reuses the empty
+ * stage. Needs HalftoneDefs, SkyDefs and SilDefs in the same svg.
+ */
+export const SQUARE = 1060;
+export const STAGE = { x: 475, y: 1110, scale: 1.3 };
+export const DECK = STAGE.y - STAGE_TOP * STAGE.scale;
+export const HELD = { x: 470, y: 1350, scale: 1.04 };
+
+/** The band on the deck: [instrument, x, loop offset]. */
+export const BAND: [Instrument, number, number][] = [
+  ["drum", 195, 0],
+  ["fife", 330, 6],
+  ["bagpipe", 470, 12],
+];
+export const MUSICIAN_SCALE = 0.82;
+
+const DECK_DANCERS: [number, "troffea" | "man", "khaki" | "mustard", number, "left" | "right"][] = [
+  [625, "troffea", "khaki", 3, "left"],
+  [760, "man", "mustard", 13, "left"],
+];
+
+/** Sky, skyline and cobbles behind the stage. `rays` is the sunburst's animation frame. */
+export const SquareBackdrop: React.FC<{ rays: number }> = ({ rays }) => (
+  <g>
+    <DaySky horizon={SQUARE}>
+      <g opacity={0.4}>
+        <Sunburst cx={475} cy={700} rays={24} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(rays)} radius={1600} />
+      </g>
+    </DaySky>
+    <g filter="url(#sil-navy2)">
+      <Skyline
+        y={SQUARE}
+        cathedral={{ x: 880, scale: 0.42 }}
+        houses={[
+          { x: 70, scale: 0.36, variant: 0 },
+          { x: 250, scale: 0.3, variant: 1, flip: true },
+          { x: 640, scale: 0.32, variant: 2 },
+        ]}
+      />
+    </g>
+    <Cobbles y={SQUARE} seed={31} />
+  </g>
+);
+
+/** The full beat 6 set at animation frame `t` (band, deck dancers and the held trio, all in place). */
+export const StageSet: React.FC<{ t: number }> = ({ t }) => (
+  <g>
+    <SquareBackdrop rays={t} />
+    <Stage x={STAGE.x} y={STAGE.y} scale={STAGE.scale} />
+    {BAND.map(([inst, x, off]) => (
+      <Musician key={inst} x={x} y={DECK} scale={MUSICIAN_SCALE} instrument={inst} facing="right" phase={dancePhase(t, off, 20)} />
+    ))}
+    {DECK_DANCERS.map(([x, variant, tint, off, facing], i) => (
+      <Dancer key={i} x={x} y={DECK} scale={0.78} variant={variant} tint={tint} facing={facing} pose="dance" phase={dancePhase(t, off, 24)} expression={variant === "man" ? "dazed" : "weary"} />
+    ))}
+    <StrongMan x={HELD.x - HELD_SPACING * HELD.scale} y={HELD.y} scale={HELD.scale} facing="right" pose="hold" />
+    <StrongMan x={HELD.x + HELD_SPACING * HELD.scale} y={HELD.y} scale={HELD.scale} facing="left" pose="hold" />
+    <Dancer x={HELD.x} y={HELD.y} scale={HELD.scale} variant="woman" tint="brick" pose="held" expression="weary" />
+  </g>
+);
```
