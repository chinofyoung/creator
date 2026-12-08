# Task 3 review package (diff vs snap/base3)
```diff
diff --color -ruN docs/superpowers/sdd-ep03/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/Root.tsx	2026-12-07 13:52:39
+++ src/Root.tsx	2026-12-07 13:55:48
@@ -9,6 +9,8 @@
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 import { Ep02 } from "./episodes/ep02/Ep02";
 import { timeline as ep02Timeline } from "./episodes/ep02/timeline";
+import { Ep03 } from "./episodes/ep03/Ep03";
+import { timeline as ep03Timeline } from "./episodes/ep03/timeline";
 
 export const RemotionRoot: React.FC = () => {
   return (
@@ -33,6 +35,14 @@
         fps={ep02Timeline.fps}
         width={ep02Timeline.width}
         height={ep02Timeline.height}
+      />
+      <Composition
+        id="Ep03"
+        component={Ep03}
+        durationInFrames={ep03Timeline.totalFrames}
+        fps={ep03Timeline.fps}
+        width={ep03Timeline.width}
+        height={ep03Timeline.height}
       />
     </>
   );
diff --color -ruN docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/Ep03.tsx src/episodes/ep03/Ep03.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/Ep03.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/Ep03.tsx	2026-12-07 13:56:01
@@ -0,0 +1,92 @@
+import React from "react";
+import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
+import { Captions, CaptionLine } from "../../kit/Captions";
+import { EndCard } from "../../kit/EndCard";
+import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
+import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Troffea } from "./scenes/Beat02Troffea";
+import { Beat03Days } from "./scenes/Beat03Days";
+import { Beat04Crowd } from "./scenes/Beat04Crowd";
+import { Beat05Doctors } from "./scenes/Beat05Doctors";
+import { Beat06Stage } from "./scenes/Beat06Stage";
+import { placeholderBeat } from "./scenes/parts/Placeholder";
+
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Troffea,
+  3: Beat03Days,
+  4: Beat04Crowd,
+  5: Beat05Doctors,
+  6: Beat06Stage,
+  7: placeholderBeat(7),
+  8: placeholderBeat(8),
+  9: placeholderBeat(9),
+  10: placeholderBeat(10),
+  11: placeholderBeat(11),
+};
+
+const SFX_VOLUME = 0.6;
+/** The 4 s jig loop sits quietly under George, and never runs past the end of its beat. */
+const JIG_VOLUME = 0.25;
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
+  const jig = s.file.includes("jig");
+  return (
+    <Sequence from={s.atFrame} durationInFrames={jig ? sectionEnd(s.atFrame) - s.atFrame : undefined} layout="none">
+      <Audio src={staticFile(s.file)} volume={jig ? JIG_VOLUME : SFX_VOLUME} />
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
+/** Weird History Ep 3, "The Dancing Plague of 1518": one scene per timeline beat, voice, sfx, captions. */
+export const Ep03: React.FC = () => {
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
diff --color -ruN docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat01Hook.tsx src/episodes/ep03/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat01Hook.tsx	2026-12-07 14:00:31
@@ -0,0 +1,90 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { TitleCard } from "../../../kit/TitleCard";
+import { ink } from "../../../kit/palette";
+import { Dancer, DancerTint } from "../../../kit/figures/Dancer";
+import { BeatProps, dancePhase, segLocal, sfxLocal } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { SilDefs, Skyline } from "./parts/Town";
+
+const HORIZON = 1085;
+const FOOT_Y = 1345;
+
+/** The silhouetted revellers: [x, scale, variant, facing, loop offset, loop period]. */
+const DANCERS: [number, number, "troffea" | "woman" | "man", "left" | "right", number, number][] = [
+  [115, 0.76, "man", "right", 7, 21],
+  [270, 0.84, "woman", "left", 15, 19],
+  [440, 0.92, "troffea", "right", 0, 20],
+  [610, 0.82, "man", "left", 11, 22],
+  [760, 0.8, "woman", "right", 4, 18],
+  [895, 0.72, "man", "left", 17, 21],
+];
+
+/**
+ * Beat 1, the hook: "A WHOLE TOWN COULDN'T STOP... / DANCING" slams in over a rotating mustard
+ * sunburst. Below, a navy half-timbered skyline with the cathedral's single spire, and a line
+ * of inked dancers jigging in front of it. The dancers join in, left to right, on
+ * "a whole town started dancing".
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const slam = sfxLocal(1, "slam", 2);
+  const shake = jolt(f, slam + 9, 16, 12);
+  const pRise = enter(f, 0, 14, 110);
+  const riseY = interpolate(pRise, [0, 1], [300, 0]);
+  const town = segLocal(1, 1); // "a whole town started dancing."
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <SilDefs />
+          <Sunburst cx={475} cy={HORIZON} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+          <g transform={`translate(0,${riseY})`}>
+            <g filter="url(#sil-navy)">
+              <Skyline
+                y={HORIZON}
+                cathedral={{ x: 640, scale: 0.33 }}
+                houses={[
+                  { x: 90, scale: 0.34, variant: 0 },
+                  { x: 250, scale: 0.4, variant: 1, flip: true },
+                  { x: 410, scale: 0.31, variant: 2 },
+                  { x: 870, scale: 0.38, variant: 0, flip: true },
+                  { x: 1030, scale: 0.33, variant: 1 },
+                ]}
+              />
+            </g>
+            <rect x={0} y={HORIZON - 2} width={1080} height={800} fill={ink.brick} />
+            <rect x={0} y={HORIZON - 2} width={1080} height={800} fill="url(#ht-ink)" opacity={0.3} />
+            <path d={`M0,${HORIZON} L1080,${HORIZON}`} stroke={ink.outline} strokeWidth={6} />
+            <g filter="url(#silhouette)">
+              {DANCERS.map(([x, s, variant, facing, off, period], i) => {
+                // the troffea figure dances from the start; the others join in on "a whole town"
+                const join = variant === "troffea" ? 0 : town + 4 + i * 4;
+                const dancing = f >= join;
+                const tint: DancerTint = "khaki";
+                return (
+                  <Dancer
+                    key={i}
+                    x={x}
+                    y={FOOT_Y}
+                    scale={s}
+                    variant={variant}
+                    tint={tint}
+                    facing={facing}
+                    pose={dancing ? "dance" : "stand"}
+                    phase={dancePhase(f, off, period)}
+                  />
+                );
+              })}
+            </g>
+          </g>
+        </Layer>
+      </PushIn>
+      <TitleCard ribbon="A WHOLE TOWN COULDN'T STOP..." big="DANCING" enterFrame={slam} y={300} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat02Troffea.tsx src/episodes/ep03/scenes/Beat02Troffea.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat02Troffea.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat02Troffea.tsx	2026-12-07 14:00:31
@@ -0,0 +1,86 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Stamp } from "../../../kit/Stamp";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Dancer } from "../../../kit/figures/Dancer";
+import { HOUSE_DOOR, TimberHouse } from "../../../kit/figures/MedievalTown";
+import { BeatProps, dancePhase, segLocal, sfxLocal } from "../timeline";
+import { Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles, DaySky, SilDefs, Skyline } from "./parts/Town";
+
+const STREET = 1250;
+const HOUSE_X = 330;
+const HOUSE_S = 0.92;
+const DOOR_X = HOUSE_X + HOUSE_DOOR.x * HOUSE_S;
+const OUT_X = 560;
+const OUT_Y = 1340;
+
+const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
+
+/**
+ * Beat 2: "1518 · STRASBOURG" stamps in over a street of half-timbered houses, the cathedral's
+ * spire behind. On "stepped outside…" the door swings open and Frau Troffea steps out onto the
+ * cobbles; on "and began to dance" she starts a stiff little jig.
+ */
+export const Beat02Troffea: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(2, "stamp", 12);
+  const seg1 = segLocal(2, 1); // "when a woman named Frau Troffea stepped outside…"
+  const danceAt = segLocal(2, 2); // "and began to dance."
+  const doorAt = seg1 + 34; // on "Frau Troffea"
+  const door = interpolate(f, [doorAt, doorAt + 14], [0, 1], clamp);
+  const stepAt = doorAt + 22; // "stepped outside…"
+  const walk = interpolate(f, [stepAt, stepAt + 30], [0, 1], clamp);
+  const ease = walk * walk * (3 - 2 * walk);
+  const x = interpolate(ease, [0, 1], [DOOR_X, OUT_X]);
+  const y = interpolate(ease, [0, 1], [STREET, OUT_Y]);
+  const s = interpolate(ease, [0, 1], [HOUSE_S, 1.2]);
+  const visible = door > 0.85; // she appears once the door panel has swung clear
+  const walking = walk > 0 && walk < 1;
+  const dancing = f >= danceAt;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[OUT_X, 1150]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <SilDefs />
+          <DaySky horizon={STREET}>
+            <g opacity={0.35}>
+              <Sunburst cx={780} cy={700} rays={26} color={ink.khaki} altColor={ink.paper} rotateDeg={raysDeg(f)} radius={1600} />
+            </g>
+          </DaySky>
+          {/* far street: the spire and roofs, inked flat */}
+          <g filter="url(#sil-navy2)" opacity={0.9}>
+            <Skyline
+              y={STREET - 40}
+              cathedral={{ x: 650, scale: 0.5 }}
+              houses={[
+                { x: 590, scale: 0.28, variant: 0 },
+                { x: 1010, scale: 0.34, variant: 2, flip: true },
+              ]}
+            />
+          </g>
+          <TimberHouse x={HOUSE_X + 545} y={STREET} scale={0.62} variant={2} flip />
+          <TimberHouse x={HOUSE_X} y={STREET} scale={HOUSE_S} variant={1} door={door} />
+          <Cobbles y={STREET} seed={8} />
+          {visible && (
+            <Dancer
+              x={x}
+              y={y}
+              scale={s}
+              variant="troffea"
+              facing="right"
+              pose={dancing ? "dance" : walking ? "walk" : "stand"}
+              phase={dancing ? dancePhase(f - danceAt, 0, 24) : dancePhase(f, 0, 16)}
+              expression="dazed"
+            />
+          )}
+        </Layer>
+      </PushIn>
+      <Stamp text="1518 · STRASBOURG" color={ink.brick} x={475} y={240} rotateDeg={-4} enterFrame={stampAt} fontSize={60} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat03Days.tsx src/episodes/ep03/scenes/Beat03Days.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat03Days.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat03Days.tsx	2026-12-07 14:01:46
@@ -0,0 +1,112 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Stamp } from "../../../kit/Stamp";
+import { ink } from "../../../kit/palette";
+import { Dancer } from "../../../kit/figures/Dancer";
+import { Sweat } from "../../../kit/figures/medieval";
+import { BeatProps, segLocal, sfxLocal } from "../timeline";
+import { Layer, PushIn, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles, SilDefs, Skyline } from "./parts/Town";
+
+const STREET = 1180;
+const WHEEL: [number, number] = [475, STREET + 40];
+const WHEEL_R = 640;
+const FOOT_Y = 1345;
+
+/** Night-sky stars. */
+const STARS: [number, number][] = [
+  [120, 420], [260, 560], [380, 340], [610, 470], [720, 330], [880, 560], [180, 700], [540, 640], [820, 760], [90, 900],
+];
+
+const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
+
+/** A paper moon with khaki craters. */
+const Moon: React.FC<{ cx: number; cy: number; r: number }> = ({ cx, cy, r }) => (
+  <g>
+    <circle cx={cx + 7} cy={cy + 6} r={r} fill={ink.outline} />
+    <circle cx={cx} cy={cy} r={r} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+    <circle cx={cx - r * 0.3} cy={cy - r * 0.2} r={r * 0.2} fill={ink.khaki} opacity={0.7} />
+    <circle cx={cx + r * 0.35} cy={cy + r * 0.25} r={r * 0.14} fill={ink.khaki} opacity={0.7} />
+    <circle cx={cx + r * 0.1} cy={cy - r * 0.45} r={r * 0.1} fill={ink.khaki} opacity={0.7} />
+  </g>
+);
+
+/**
+ * Beat 3: Troffea keeps dancing while the sun and the moon wheel across the sky behind her and a
+ * tag counts DAY 1 → DAY 2 → DAY 3 (the third lands on the stamp sfx). Then the sky settles at
+ * noon and the camera pushes in on her weary, sweating face: "she didn't look like she was having fun".
+ */
+export const Beat03Days: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const day3 = sfxLocal(3, "stamp", 82);
+  const dayLen = day3 / 2;
+  const fun = segLocal(3, 2); // "And she didn't look like she was having fun."
+  // days elapsed: 1 per dayLen until DAY 3, then ease to noon of day 3 and hold
+  const days = f <= day3 ? f / dayLen : 2 + 0.25 * interpolate(f, [day3, day3 + 26], [0, 1], { ...clamp, easing: (t) => 1 - (1 - t) * (1 - t) });
+  const ang = Math.PI * (1 + 2 * days); // sun angle: π = rising on the left, 1.5π = noon
+  const sunX = WHEEL[0] + Math.cos(ang) * WHEEL_R;
+  const sunY = WHEEL[1] + Math.sin(ang) * WHEEL_R * 0.95; // svg y down: sin(1.5π) = -1 = up
+  const moonX = WHEEL[0] - Math.cos(ang) * WHEEL_R;
+  const moonY = WHEEL[1] - Math.sin(ang) * WHEEL_R * 0.95;
+  const sunH = -Math.sin(ang); // 1 at noon, -1 at midnight
+  const night = interpolate(sunH, [-0.12, 0.08], [1, 0], clamp); // a quick dusk, so the sky is day or night, not grey
+  const dayN = Math.min(3, Math.floor(days + 1e-6) + 1);
+  const dayAt = [3, Math.round(dayLen), day3][dayN - 1];
+  // the dance loop slows once the days pile up (continuous phase across the change)
+  const loop = f <= day3 ? f / 20 : day3 / 20 + (f - day3) / 26;
+  const phase = loop % 1;
+  const pZoom = interpolate(f, [fun, fun + 30], [0, 1], { ...clamp, easing: (t) => t * t * (3 - 2 * t) });
+  const zoom = 1 + 0.32 * pZoom;
+  const lift = -230 * pZoom; // keeps her face high and her feet clear of the captions
+  const head: [number, number] = [475, FOOT_Y - 1.3 * 250];
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <SilDefs />
+          <rect x={0} y={0} width={1080} height={STREET} fill={ink.paper} />
+          <rect x={0} y={STREET - 300} width={1080} height={300} fill="url(#ht-mustard)" opacity={0.4} />
+          <rect x={0} y={0} width={1080} height={STREET} fill={ink.navy} opacity={night} />
+          {STARS.map(([sx, sy], i) => (
+            <circle key={i} cx={sx} cy={sy} r={5} fill={ink.paper} opacity={night} />
+          ))}
+          {/* the sky wheel stays put (outside the push-in), so the sun never drifts into the DAY tag */}
+          <Sun cx={sunX} cy={sunY} r={95} />
+          <Moon cx={moonX} cy={moonY} r={78} />
+          <g transform={`translate(0,${lift}) translate(475,${head[1]}) scale(${zoom}) translate(-475,${-head[1]})`}>
+            <Skyline
+              y={STREET}
+              cathedral={{ x: 760, scale: 0.42 }}
+              houses={[
+                { x: 80, scale: 0.42, variant: 2 },
+                { x: 290, scale: 0.36, variant: 0, flip: true },
+                { x: 560, scale: 0.4, variant: 1 },
+                { x: 990, scale: 0.44, variant: 0, flip: true },
+              ]}
+            />
+            <Cobbles y={STREET} seed={13} />
+            <rect x={0} y={STREET} width={1080} height={800} fill={ink.navy} opacity={night * 0.3} />
+            <Dancer x={475} y={FOOT_Y} scale={1.3} variant="troffea" pose="dance" phase={phase} expression="weary" />
+            {/* big sweat drops flicking off her, on her own beat */}
+            {f >= segLocal(3, 1) &&
+              [0, 1, 2].map((i) => {
+                const t = ((f + i * 9) % 27) / 27;
+                const side = i === 1 ? -1 : 1;
+                const dx = side * (44 + t * 80);
+                const dy = -12 - (i === 2 ? 22 : 0) - t * 60 + t * t * 120;
+                return (
+                  <g key={i} opacity={t < 0.8 ? 1 : (1 - t) * 5}>
+                    <Sweat x={head[0] + dx} y={head[1] + dy} r={10} w={8} />
+                  </g>
+                );
+              })}
+          </g>
+        </Layer>
+      </PushIn>
+      <Stamp key={dayN} text={`DAY ${dayN}`} color={night > 0.5 ? ink.mustard : ink.brick} x={475} y={250} rotateDeg={-5} enterFrame={dayAt} fontSize={84} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat04Crowd.tsx src/episodes/ep03/scenes/Beat04Crowd.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat04Crowd.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat04Crowd.tsx	2026-12-07 14:00:31
@@ -0,0 +1,96 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Stamp } from "../../../kit/Stamp";
+import { ink } from "../../../kit/palette";
+import { Dancer } from "../../../kit/figures/Dancer";
+import { BeatProps, dancePhase, segLocal, sfxLocal } from "../timeline";
+import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles, DaySky, Skyline } from "./parts/Town";
+import { crowdRow, CrowdDancer } from "./parts/Crowd";
+
+const SQUARE = 990;
+const TROFFEA = { x: 475, y: 1372, scale: 0.98 };
+const DOZENS = { x: 380, y: 250 };
+const HUNDREDS = { x: 430, y: 392 };
+
+const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
+
+/**
+ * Beat 4: the cathedral square fills with dancers, row by row, nearest first. "DOZENS" stamps in
+ * on "dozens had joined her"; on the stamp sfx "HUNDREDS?" slams over it and strikes it out
+ * (the question mark is the hedge), as the back rows pack in.
+ */
+export const Beat04Crowd: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const dozensAt = segLocal(4, 1); // "dozens had joined her."
+  const august = segLocal(4, 2); // "By August,"
+  const hundredsAt = sfxLocal(4, "stamp", 97);
+  const shake = jolt(f, hundredsAt, 12, 10);
+  const strike = interpolate(f, [hundredsAt + 2, hundredsAt + 7], [0, 1], clamp);
+  // back to front, so nearer rows overlap farther ones
+  const rows = React.useMemo(
+    () => [
+      ...crowdRow({ y: SQUARE + 12, x0: 50, x1: 1030, n: 16, scale: 0.24, at: hundredsAt + 14, gap: 2, seed: 41 }),
+      ...crowdRow({ y: SQUARE + 70, x0: 70, x1: 1010, n: 12, scale: 0.32, at: august, gap: 2, seed: 42 }),
+      ...crowdRow({ y: SQUARE + 160, x0: 80, x1: 960, n: 9, scale: 0.42, at: dozensAt + 18, gap: 3, seed: 43 }),
+      ...crowdRow({ y: SQUARE + 262, x0: 90, x1: 900, n: 7, scale: 0.55, at: dozensAt, gap: 3, seed: 44 }),
+      ...crowdRow({ y: TROFFEA.y - 6, x0: 100, x1: 860, n: 5, scale: 0.72, at: 6, gap: 7, seed: 45, skip: [340, 610] }),
+    ],
+    [dozensAt, august, hundredsAt],
+  );
+  const front = rows.filter((m) => m.y > TROFFEA.y - 20);
+  const behind = rows.filter((m) => m.y <= TROFFEA.y - 20);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <DaySky horizon={SQUARE} />
+          <Skyline
+            y={SQUARE}
+            cathedral={{ x: 820, scale: 0.5 }}
+            houses={[
+              { x: 70, scale: 0.42, variant: 0 },
+              { x: 270, scale: 0.36, variant: 2, flip: true },
+              { x: 470, scale: 0.4, variant: 1 },
+              { x: 1050, scale: 0.4, variant: 2, flip: true },
+            ]}
+          />
+          <Cobbles y={SQUARE} seed={21} />
+          {behind.map((m, i) => (
+            <CrowdDancer key={`b${i}`} m={m} f={f} />
+          ))}
+          <Dancer
+            x={TROFFEA.x}
+            y={TROFFEA.y}
+            scale={TROFFEA.scale}
+            variant="troffea"
+            pose="dance"
+            phase={dancePhase(f, 3, 22)}
+            expression="weary"
+          />
+          {front.map((m, i) => (
+            <CrowdDancer key={`f${i}`} m={m} f={f} />
+          ))}
+        </Layer>
+      </PushIn>
+      <Stamp text="DOZENS" color={ink.navy} x={DOZENS.x} y={DOZENS.y} rotateDeg={-6} enterFrame={dozensAt} fontSize={80} />
+      <Layer>
+        {/* "DOZENS" struck through once "HUNDREDS?" lands */}
+        {strike > 0 && (
+          <g transform={`rotate(-6 ${DOZENS.x} ${DOZENS.y})`}>
+            <path
+              d={`M${DOZENS.x - 190},${DOZENS.y + 8} L${DOZENS.x - 190 + 380 * strike},${DOZENS.y - 8}`}
+              stroke={ink.outline}
+              strokeWidth={16}
+              strokeLinecap="round"
+            />
+          </g>
+        )}
+      </Layer>
+      <Stamp text="HUNDREDS?" color={ink.brick} x={HUNDREDS.x} y={HUNDREDS.y} rotateDeg={4} enterFrame={hundredsAt} fontSize={92} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat05Doctors.tsx src/episodes/ep03/scenes/Beat05Doctors.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat05Doctors.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat05Doctors.tsx	2026-12-07 14:00:55
@@ -0,0 +1,101 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Stamp } from "../../../kit/Stamp";
+import { ink } from "../../../kit/palette";
+import { Dancer } from "../../../kit/figures/Dancer";
+import { Doctor } from "../../../kit/figures/Doctor";
+import { Cathedral, gothicArch } from "../../../kit/figures/MedievalTown";
+import { BeatProps, dancePhase, sfxLocalAll } from "../timeline";
+import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { SilDefs } from "./parts/Town";
+
+const DADO = 1010;
+const FLOOR = 1190;
+const FOOT_Y = 1345;
+const WIN = { x0: 350, x1: 600, yb: 790, ys: 610, ya: 520 };
+
+/** The study: plaster wall, wainscot, boards, and a pointed window onto the square, where the dancing goes on. */
+const Study: React.FC<{ f: number }> = ({ f }) => {
+  const win = gothicArch(WIN.x0, WIN.x1, WIN.yb, WIN.ys, WIN.ya);
+  const cx = (WIN.x0 + WIN.x1) / 2;
+  return (
+    <g>
+      <rect x={0} y={0} width={1080} height={DADO} fill={ink.paper} />
+      <rect x={0} y={0} width={1080} height={DADO} fill="url(#ht-khaki)" opacity={0.35} />
+      {/* window onto the square */}
+      <defs>
+        <clipPath id="ep03-b5-win">
+          <path d={win} />
+        </clipPath>
+      </defs>
+      <path d={win} fill={ink.outline} transform="translate(10,12)" />
+      <g clipPath="url(#ep03-b5-win)">
+        <rect x={WIN.x0} y={WIN.ya} width={WIN.x1 - WIN.x0} height={WIN.yb - WIN.ya} fill={ink.mustard} />
+        <rect x={WIN.x0} y={WIN.ya} width={WIN.x1 - WIN.x0} height={WIN.yb - WIN.ya} fill="url(#ht-brick)" opacity={0.3} />
+        <g filter="url(#sil-navy2)">
+          <Cathedral x={cx + 80} y={WIN.yb - 36} scale={0.22} />
+        </g>
+        <rect x={WIN.x0} y={WIN.yb - 44} width={WIN.x1 - WIN.x0} height={60} fill={ink.khaki} />
+        {[
+          [cx - 90, 0],
+          [cx - 20, 9],
+          [cx + 60, 15],
+        ].map(([x, off], i) => (
+          <Dancer key={i} x={x} y={WIN.yb - 12} scale={0.2} variant={i === 1 ? "man" : "woman"} tint={i === 2 ? "brick" : "khaki"} pose="dance" phase={dancePhase(f, off, 20)} expression="dazed" />
+        ))}
+      </g>
+      <path d={win} fill="none" stroke={ink.outline} strokeWidth={10} />
+      <path d={`M${cx},${WIN.ya} L${cx},${WIN.yb} M${WIN.x0},${WIN.ys} L${WIN.x1},${WIN.ys}`} stroke={ink.outline} strokeWidth={7} />
+      <rect x={WIN.x0 - 22} y={WIN.yb} width={WIN.x1 - WIN.x0 + 44} height={22} fill={ink.khaki} stroke={ink.outline} strokeWidth={6} />
+      {/* wainscot and boards */}
+      <rect x={0} y={DADO} width={1080} height={FLOOR - DADO} fill={ink.brick} />
+      <rect x={0} y={DADO} width={1080} height={FLOOR - DADO} fill="url(#ht-ink)" opacity={0.25} />
+      {Array.from({ length: 12 }).map((_, i) => (
+        <path key={i} d={`M${i * 96},${DADO} L${i * 96},${FLOOR}`} stroke={ink.outline} strokeWidth={4} />
+      ))}
+      <path d={`M0,${DADO} L1080,${DADO}`} stroke={ink.outline} strokeWidth={8} />
+      <rect x={0} y={FLOOR} width={1080} height={800} fill={ink.khaki} />
+      <rect x={0} y={FLOOR} width={1080} height={800} fill="url(#ht-navy)" opacity={0.3} />
+      {Array.from({ length: 9 }).map((_, i) => (
+        <path key={i} d={`M${475 + (i - 4) * 60},${FLOOR} L${475 + (i - 4) * 260},1920`} stroke={ink.outline} strokeWidth={4} opacity={0.6} />
+      ))}
+      <path d={`M0,${FLOOR} L1080,${FLOOR}`} stroke={ink.outline} strokeWidth={7} />
+    </g>
+  );
+};
+
+/**
+ * Beat 5: two physicians in long robes and scholar caps pore over a scroll. "DIAGNOSIS: HOT BLOOD"
+ * stamps in on "hot blood", then "CURE: MORE DANCING" on "More dancing", and the second doctor
+ * points at it with total confidence. Through the window behind them, the dancing goes on.
+ */
+export const Beat05Doctors: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const [diagAt = 80, cureAt = 142] = sfxLocalAll(5, "stamp");
+  const shake: [number, number] = (() => {
+    const a = jolt(f, diagAt, 10, 10);
+    const b = jolt(f, cureAt, 10, 10);
+    return [a[0] + b[0], a[1] + b[1]];
+  })();
+  const poseB = f >= diagAt ? "point" : "scratchHead";
+  // a pleased little hop on "More dancing"
+  const hop = f >= cureAt && f < cureAt + 10 ? -Math.sin(((f - cureAt) / 10) * Math.PI) * 26 : 0;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <SilDefs />
+          <Study f={f} />
+          <Doctor x={330} y={FOOT_Y} scale={1.6} pose="readScroll" spectacles facing="right" />
+          <g transform={`translate(0,${hop})`}>
+            <Doctor x={640} y={FOOT_Y} scale={1.6} pose={poseB} tint="navy2" facing="left" />
+          </g>
+        </Layer>
+      </PushIn>
+      <Stamp text="DIAGNOSIS: HOT BLOOD" color={ink.brick} x={475} y={280} rotateDeg={-4} enterFrame={diagAt} fontSize={54} />
+      <Stamp text="CURE: MORE DANCING" color={ink.navy} x={475} y={420} rotateDeg={3} enterFrame={cureAt} fontSize={58} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat06Stage.tsx src/episodes/ep03/scenes/Beat06Stage.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat06Stage.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat06Stage.tsx	2026-12-07 14:00:31
@@ -0,0 +1,97 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Dancer } from "../../../kit/figures/Dancer";
+import { Musician, Instrument } from "../../../kit/figures/Musician";
+import { HELD_SPACING, StrongMan } from "../../../kit/figures/StrongMan";
+import { Stage, STAGE_TOP } from "../../../kit/figures/MedievalTown";
+import { BeatProps, dancePhase, segLocal } from "../timeline";
+import { enter, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles, DaySky, SilDefs, Skyline } from "./parts/Town";
+
+const SQUARE = 1060;
+const STAGE = { x: 475, y: 1110, scale: 1.3 };
+const DECK = STAGE.y - STAGE_TOP * STAGE.scale;
+const HELD = { x: 470, y: 1350, scale: 1.04 };
+
+/** The band on the deck: [instrument, x, loop offset]. */
+const BAND: [Instrument, number, number][] = [
+  ["drum", 195, 0],
+  ["fife", 330, 6],
+  ["bagpipe", 470, 12],
+];
+
+/** Weary dancers on the deck beside the band: [x, variant, tint, offset, facing]. */
+const DECK_DANCERS: [number, "troffea" | "woman" | "man", "khaki" | "brick" | "navy2" | "mustard", number, "left" | "right"][] = [
+  [625, "troffea", "khaki", 3, "left"],
+  [760, "man", "mustard", 13, "left"],
+];
+
+/**
+ * Beat 6: the council's answer. A wooden stage thumps up in the square on "built a stage", the
+ * band (drum, fife, bagpipe) pops onto it on "hired musicians", and on "paid strong men" two
+ * burly men rise into the foreground, holding a weary dancer upright under the arms.
+ */
+export const Beat06Stage: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stageAt = 4;
+  const bandAt = segLocal(6, 1); // "hired musicians,"
+  const strongAt = segLocal(6, 2) + 10; // "and paid strong men..."
+  const pStage = enter(f, stageAt, 11, 150);
+  const stageY = interpolate(pStage, [0, 1], [500, 0]);
+  const pHeld = enter(f, strongAt, 13, 120);
+  const heldY = interpolate(pHeld, [0, 1], [520, 0]);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1050]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <SilDefs />
+          <DaySky horizon={SQUARE}>
+            <g opacity={0.4}>
+              <Sunburst cx={475} cy={700} rays={24} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} radius={1600} />
+            </g>
+          </DaySky>
+          <g filter="url(#sil-navy2)">
+            <Skyline
+              y={SQUARE}
+              cathedral={{ x: 880, scale: 0.42 }}
+              houses={[
+                { x: 70, scale: 0.36, variant: 0 },
+                { x: 250, scale: 0.3, variant: 1, flip: true },
+                { x: 640, scale: 0.32, variant: 2 },
+              ]}
+            />
+          </g>
+          <Cobbles y={SQUARE} seed={31} />
+          <g transform={`translate(0,${stageY})`}>
+            <Stage x={STAGE.x} y={STAGE.y} scale={STAGE.scale} />
+            {BAND.map(([inst, x, off], i) => {
+              const at = bandAt + i * 5;
+              if (f < at) return null;
+              const p = enter(f, at, 9, 220);
+              return (
+                <g key={inst} transform={`translate(${x},${DECK}) scale(${interpolate(p, [0, 1], [0.2, 1])}) translate(${-x},${-DECK})`}>
+                  <Musician x={x} y={DECK} scale={0.82} instrument={inst} facing="right" phase={dancePhase(f, off, 20)} />
+                </g>
+              );
+            })}
+            {DECK_DANCERS.map(([x, variant, tint, off, facing], i) => (
+              <Dancer key={i} x={x} y={DECK} scale={0.78} variant={variant} tint={tint} facing={facing} pose="dance" phase={dancePhase(f, off, 24)} expression={variant === "man" ? "dazed" : "weary"} />
+            ))}
+          </g>
+          {f >= strongAt && (
+            <g transform={`translate(0,${heldY})`}>
+              <StrongMan x={HELD.x - HELD_SPACING * HELD.scale} y={HELD.y} scale={HELD.scale} facing="right" pose="hold" />
+              <StrongMan x={HELD.x + HELD_SPACING * HELD.scale} y={HELD.y} scale={HELD.scale} facing="left" pose="hold" />
+              <Dancer x={HELD.x} y={HELD.y} scale={HELD.scale} variant="woman" tint="brick" pose="held" expression="weary" />
+            </g>
+          )}
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/parts/Crowd.tsx src/episodes/ep03/scenes/parts/Crowd.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/parts/Crowd.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/parts/Crowd.tsx	2026-12-07 13:55:39
@@ -0,0 +1,82 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Dancer, DancerTint } from "../../../../kit/figures/Dancer";
+import { enter, rng } from "../../../ep01/scenes/parts/Backdrop";
+import { dancePhase } from "../../timeline";
+
+export type CrowdMember = {
+  x: number;
+  y: number;
+  scale: number;
+  variant: "woman" | "man";
+  tint: DancerTint;
+  facing: "left" | "right";
+  /** Frame offset into the dance loop, so the crowd is not in lockstep. */
+  offset: number;
+  /** Loop length in frames (18–24). */
+  period: number;
+  /** Beat-local frame the dancer pops in. */
+  at: number;
+};
+
+const TINTS: DancerTint[] = ["khaki", "brick", "navy2", "mustard"];
+
+/**
+ * A perspective row of crowd dancers between x0 and x1 on ground y, popping in one by one
+ * from `at`, `gap` frames apart (in a shuffled order, so the row fills unevenly).
+ */
+export const crowdRow = (opts: {
+  y: number;
+  x0: number;
+  x1: number;
+  n: number;
+  scale: number;
+  at: number;
+  gap: number;
+  seed: number;
+  skip?: [number, number];
+}): CrowdMember[] => {
+  const r = rng(opts.seed);
+  const order = Array.from({ length: opts.n }, (_, i) => i).sort(() => r() - 0.5);
+  const out: CrowdMember[] = [];
+  for (let i = 0; i < opts.n; i++) {
+    const t = opts.n === 1 ? 0.5 : i / (opts.n - 1);
+    const x = opts.x0 + (opts.x1 - opts.x0) * t + (r() - 0.5) * 30;
+    if (opts.skip && x > opts.skip[0] && x < opts.skip[1]) continue;
+    out.push({
+      x,
+      y: opts.y + (r() - 0.5) * 14,
+      scale: opts.scale * (0.94 + r() * 0.12),
+      variant: r() < 0.5 ? "woman" : "man",
+      tint: TINTS[Math.floor(r() * TINTS.length)],
+      facing: r() < 0.5 ? "left" : "right",
+      offset: Math.floor(r() * 40),
+      period: 18 + Math.floor(r() * 6),
+      at: opts.at + order[i] * opts.gap,
+    });
+  }
+  return out;
+};
+
+/** One crowd dancer: pops up from its feet at `m.at`, then dances on its own loop. */
+export const CrowdDancer: React.FC<{ m: CrowdMember; f: number; slow?: number }> = ({ m, f, slow = 1 }) => {
+  if (f < m.at) return null;
+  const p = enter(f, m.at, 9, 200);
+  const s = interpolate(p, [0, 1], [0.2, 1]);
+  return (
+    <g transform={`translate(${m.x},${m.y}) scale(${s}) translate(${-m.x},${-m.y})`}>
+      <Dancer
+        x={m.x}
+        y={m.y}
+        scale={m.scale}
+        variant={m.variant}
+        tint={m.tint}
+        facing={m.facing}
+        pose="dance"
+        phase={dancePhase(f, m.offset, m.period * slow)}
+        // small men read better "dazed" than "weary" (weary lids look like sunglasses at crowd size)
+        expression={m.variant === "man" || m.scale < 0.5 ? "dazed" : "weary"}
+      />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/parts/Placeholder.tsx src/episodes/ep03/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/parts/Placeholder.tsx	2026-12-07 13:55:48
@@ -0,0 +1,23 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import { Paper } from "../../../../kit/Paper";
+import { titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { BeatProps } from "../../timeline";
+
+/** Stand-in for a beat that is not built yet (Task 4 replaces these). */
+export const placeholderBeat = (n: number): React.FC<BeatProps> => {
+  const P: React.FC<BeatProps> = () => (
+    <Paper>
+      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingRight: 130 }}>
+        <div style={{ fontFamily: titleFont, fontSize: 120, color: ink.brick, textAlign: "center", lineHeight: 1.1 }}>
+          BEAT {n}
+          <br />
+          <span style={{ fontSize: 64, color: ink.navy }}>PLACEHOLDER</span>
+        </div>
+      </AbsoluteFill>
+    </Paper>
+  );
+  P.displayName = `PlaceholderBeat${n}`;
+  return P;
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/parts/Town.tsx src/episodes/ep03/scenes/parts/Town.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/parts/Town.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/parts/Town.tsx	2026-12-07 13:55:27
@@ -0,0 +1,94 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+import { Cathedral, TimberHouse } from "../../../../kit/figures/MedievalTown";
+import { rng, W, H } from "../../../ep01/scenes/parts/Backdrop";
+
+/** Solid-colour silhouette filters (navy, navy2, brick). Render once per svg, next to SkyDefs (which has #silhouette in ink). */
+export const SilDefs: React.FC = () => (
+  <defs>
+    {(
+      [
+        ["sil-navy", ink.navy],
+        ["sil-navy2", ink.navy2],
+        ["sil-brick", ink.brick],
+      ] as const
+    ).map(([id, c]) => (
+      <filter key={id} id={id} x="-20%" y="-20%" width="140%" height="140%">
+        <feFlood floodColor={c} result="f" />
+        <feComposite in="f" in2="SourceAlpha" operator="in" />
+      </filter>
+    ))}
+  </defs>
+);
+
+/**
+ * A cobbled street from the horizon `y` down: khaki ground with rows of rounded paper
+ * setts that grow toward the viewer, and a hard ink edge on the horizon.
+ */
+export const Cobbles: React.FC<{ y: number; seed?: number; fill?: string; stones?: string }> = ({
+  y,
+  seed = 5,
+  fill = ink.khaki,
+  stones = ink.paper,
+}) => {
+  const r = rng(seed);
+  const rows: React.ReactNode[] = [];
+  let yy = y + 10;
+  let k = 0;
+  for (let row = 0; yy < H; row++) {
+    const h = 12 + row * 7; // setts grow toward the camera
+    const w = h * 1.7;
+    const shift = row % 2 ? w / 2 : 0;
+    for (let x = -w + shift; x < W + w; x += w + 6) {
+      const jx = (r() - 0.5) * 6;
+      rows.push(
+        <rect
+          key={k++}
+          x={x + jx}
+          y={yy}
+          width={w}
+          height={h}
+          rx={h * 0.45}
+          fill={stones}
+          opacity={0.55}
+          stroke={ink.outline}
+          strokeWidth={Math.min(4, 1.4 + row * 0.35)}
+        />,
+      );
+    }
+    yy += h + 5;
+  }
+  return (
+    <g>
+      <rect x={0} y={y} width={W} height={H - y} fill={fill} />
+      <rect x={0} y={y} width={W} height={H - y} fill="url(#ht-navy)" opacity={0.18} />
+      {rows}
+      <path d={`M0,${y} L${W},${y}`} stroke={ink.outline} strokeWidth={6} />
+    </g>
+  );
+};
+
+export type HouseSpec = { x: number; scale: number; variant: 0 | 1 | 2; flip?: boolean };
+
+/** A row of half-timbered houses with the cathedral's single north spire rising behind them. */
+export const Skyline: React.FC<{
+  y: number;
+  houses: HouseSpec[];
+  cathedral?: { x: number; scale: number };
+}> = ({ y, houses, cathedral }) => (
+  <g>
+    {cathedral && <Cathedral x={cathedral.x} y={y} scale={cathedral.scale} />}
+    {houses.map((h, i) => (
+      <TimberHouse key={i} x={h.x} y={y} scale={h.scale} variant={h.variant} flip={h.flip} />
+    ))}
+  </g>
+);
+
+/** Soft day sky: paper with a faint khaki sunburst and halftone bands toward the horizon. */
+export const DaySky: React.FC<{ horizon: number; children?: React.ReactNode }> = ({ horizon, children }) => (
+  <g>
+    <rect x={0} y={0} width={W} height={horizon} fill={ink.paper} />
+    {children}
+    <rect x={0} y={horizon - 260} width={W} height={260} fill="url(#ht-mustard)" opacity={0.35} />
+  </g>
+);
diff --color -ruN docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/timeline.ts src/episodes/ep03/timeline.ts
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep03/timeline.ts	2026-12-07 13:55:12
@@ -0,0 +1,143 @@
+import raw from "../../../episodes/ep03-dancing-plague/timeline.json";
+
+export type Sfx = { file: string; /** Absolute composition frame. */ atFrame: number };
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
+/** Beat-local frames of every sfx in beat n whose file name contains `name`, in order. */
+export const sfxLocalAll = (n: number, name: string): number[] => {
+  const b = beat(n);
+  return b.sfx.filter((x) => x.file.includes(name)).map((x) => x.atFrame - b.startFrame);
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
+ *   for i in 01 .. 11; do ffmpeg -i public/ep03/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
+ * Beat 5: the pause after "diagnosis:" (2.073–2.567 s) is merged into the first segment,
+ * because a colon does not end a caption phrase (3 phrases, 4 voiced runs). The word spread
+ * still lands "hot blood." at ~2.5 s, on George's "hot blood".
+ * Beat 8's trailing run (5.754 s to the end) is silence and is dropped.
+ *
+ * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
+ * phrase count kept equal to the caption's), or the captions drift off George's pauses
+ * and the scene cues (segLocal) land on the wrong words.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [
+    [0, 1.314], // In 1518,
+    [1.6, 3.76], // a whole town started dancing.
+    [4.11, 5.238], // And couldn't stop.
+  ],
+  2: [
+    [0, 1.442], // It began in Strasbourg,
+    [1.789, 4.697], // when a woman named Frau Troffea stepped outside…
+    [5.14, 6.489], // and began to dance.
+  ],
+  3: [
+    [0, 1.617], // She danced for days.
+    [1.946, 2.867], // She didn't rest.
+    [3.418, 5.84], // And she didn't look like she was having fun.
+  ],
+  4: [
+    [0, 0.766], // Within a week,
+    [1.001, 2.32], // dozens had joined her.
+    [2.86, 3.579], // By August,
+    [3.85, 5.174], // some say hundreds.
+  ],
+  5: [
+    [0, 3.33], // Local doctors made a diagnosis: "hot blood." (pause after the colon merged)
+    [3.89, 4.351], // The cure?
+    [4.838, 5.675], // More dancing.
+  ],
+  6: [
+    [0, 1.909], // So the town built a stage,
+    [2.158, 3.146], // hired musicians,
+    [3.391, 6.315], // and paid strong men to keep the dancers on their feet.
+  ],
+  7: [[0, 1.242]], // It did not help.
+  8: [
+    [0, 1.566], // So they banned the music,
+    [1.895, 4.078], // and sent the dancers to a mountain shrine.
+    [4.609, 5.754], // In red shoes.
+  ],
+  9: [
+    [0, 0.94], // By September,
+    [1.237, 3.0], // the dancing finally stopped.
+  ],
+  10: [
+    [0, 0.947], // What caused it?
+    [1.488, 3.03], // Historians still argue.
+    [3.508, 4.009], // Famine,
+    [4.337, 4.801], // fear…
+    [5.318, 7.433], // maybe a kind of mass hysteria.
+  ],
+  11: [
+    [0, 1.489], // Five hundred years later,
+    [1.841, 3.242], // nobody can explain it.
+    [3.873, 4.773], // Some parties,
+    [4.963, 6.23], // you just can't leave.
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
+/** Dance-loop phase 0..1 for a dancer: ((frame + offset) / period) % 1. */
+export const dancePhase = (frame: number, offset = 0, period = 20) => (((frame + offset) / period) % 1 + 1) % 1;
+
+export type BeatProps = {
+  /** Beat-local frame (0 = first frame of this beat). */
+  beatFrame: number;
+  durationInFrames: number;
+};
--- docs/superpowers/sdd-ep03/snap/base3/package.json	2026-12-07 13:52:39
+++ package.json	2026-12-07 13:55:48
@@ -13,6 +13,7 @@
     "still:cast03": "remotion still src/index.ts CastSheetEp03 docs/screenshots/cast-sheet-ep03.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
+    "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-great-emu-war.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-eiffel-tower-con.mp4 --codec=h264"
   },
```
