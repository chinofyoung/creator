# Task 3 review package (diff vs snap/base3; src/longform and src/episodes/ep09 excluded — concurrent/unrelated work)
```diff
diff --color -ruN -x longform -x ep09 docs/superpowers/sdd-ep10/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/Root.tsx	2026-12-07 23:36:14
+++ src/Root.tsx	2026-12-07 23:39:23
@@ -30,6 +30,8 @@
 import { timeline as ep08Timeline } from "./episodes/ep08/timeline";
 import { Ep09 } from "./episodes/ep09/Ep09";
 import { timeline as ep09Timeline } from "./episodes/ep09/timeline";
+import { Ep10 } from "./episodes/ep10/Ep10";
+import { timeline as ep10Timeline } from "./episodes/ep10/timeline";
 
 export const RemotionRoot: React.FC = () => {
   return (
@@ -117,6 +119,14 @@
         fps={ep09Timeline.fps}
         width={ep09Timeline.width}
         height={ep09Timeline.height}
+      />
+      <Composition
+        id="Ep10"
+        component={Ep10}
+        durationInFrames={ep10Timeline.totalFrames}
+        fps={ep10Timeline.fps}
+        width={ep10Timeline.width}
+        height={ep10Timeline.height}
       />
     </>
   );
diff --color -ruN -x longform -x ep09 docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/Ep10.tsx src/episodes/ep10/Ep10.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/Ep10.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/Ep10.tsx	2026-12-07 23:39:16
@@ -0,0 +1,115 @@
+import React from "react";
+import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
+import { Captions, CaptionLine } from "../../kit/Captions";
+import { EndCard } from "../../kit/EndCard";
+import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
+import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Sewage } from "./scenes/Beat02Sewage";
+import { Beat03Heat } from "./scenes/Beat03Heat";
+import { Beat04Stink } from "./scenes/Beat04Stink";
+import { Beat05Parliament } from "./scenes/Beat05Parliament";
+import { Beat06Curtains } from "./scenes/Beat06Curtains";
+import { placeholderBeat } from "./scenes/parts/Placeholder";
+
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Sewage,
+  3: Beat03Heat,
+  4: Beat04Stink,
+  5: Beat05Parliament,
+  6: Beat06Curtains,
+  7: placeholderBeat(7),
+  8: placeholderBeat(8),
+  9: placeholderBeat(9),
+  10: placeholderBeat(10),
+  11: placeholderBeat(11),
+};
+
+const SFX_VOLUME = 0.6;
+/** Ep10 has no ambient beds; the map stays so a per-episode bed can be added the Ep09 way. A per-entry `volume` always wins. */
+const AMBIENT_VOLUME: Record<string, number> = {};
+/**
+ * One-shots that would run past their beat: capped at the beat's end with a FADE-frame fade.
+ * Measured (ffprobe): pour.wav 2.0 s from 250 → 310 (beat 2 ends 303, +7 f); bubble.wav 2.48 s from 408 → 482
+ * (beat 3 ends 447, +35 f); cough.wav 2.0 s from 657 → 717 (beat 5 ends 694, +23 f). Every other clip ends inside
+ * its beat: slam 1.0 s → 32, stamp 0.6 s (175 → 193, 497 → 515, 808 → 826, 1215 → 1233), drip 1.48 s → 747,
+ * gavel 1.0 s → 1236, dig 2.48 s → 1413 (< 1440), pop 0.48 s → 1564, end-card ding 1.0 s → 1656.
+ * Beats 7 and 8 have no sfx at all.
+ */
+const CAPPED = ["pour", "bubble", "cough"];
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
+/** Weird History Ep 10, "The Great Stink" (London, 1858), Season 1 finale: one scene per timeline beat, voice, sfx, captions. */
+export const Ep10: React.FC = () => {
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
diff --color -ruN -x longform -x ep09 docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat01Hook.tsx src/episodes/ep10/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat01Hook.tsx	2026-12-07 23:44:42
@@ -0,0 +1,66 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Gentleman1858 } from "../../../kit/figures/Victorian";
+import { VictorianSkyline } from "../../../kit/figures/StinkProps";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { HookTitle, StinkTrio } from "./parts/Stink";
+
+const SKY = 1150;
+const STREET = 1330;
+
+/**
+ * Beat 1, the hook: over a slowly turning mustard sunburst, a brick ribbon "LONDON, 1858" slams in and "THE GREAT" /
+ * "STINK" punch in under it. Below, the 1858 skyline sprouts trios of stink ribbons out of its rooftops, and a
+ * top-hatted gentleman in the street pinches his nose. On "London smelled so bad" a ribbon trio rises right beside him
+ * and he shudders; on "it changed history" the rooftop ribbons surge.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const slam = sfxLocal(1, "slam", 2);
+  const soBad = segLocal(1, 1); // "London smelled so bad,"
+  const history = segLocal(1, 2); // "it changed history."
+  const shake = jolt(f, slam + 11, 16, 12);
+  const rise = interpolate(enter(f, 0, 14, 110), [0, 1], [300, 0]);
+  const surge = 1 + 0.25 * smooth(ramp(f, history, history + 14));
+  const near = smooth(ramp(f, soBad - 6, soBad + 20));
+  const shudder = f >= soBad + 8 && f < soBad + 26 ? Math.sin((f - soBad) * 2.4) * 5 : 0;
+  const gentIn = interpolate(enter(f, 8, 13, 150), [0, 1], [1300, 760]);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={475} cy={SKY - 40} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
+          <g transform={`translate(0,${rise})`}>
+            <VictorianSkyline x={475} y={SKY} width={1300} />
+            {/* rooftop stink, rising out of the city */}
+            {[
+              { x: 130, y: SKY - 110, at: 18, s: 0.9, len: 300 },
+              { x: 420, y: SKY - 130, at: 26, s: 0.95, len: 320 },
+              { x: 960, y: SKY - 120, at: 34, s: 0.85, len: 280 },
+            ].map((r, i) => (
+              <StinkTrio key={i} x={r.x} y={r.y} f={f} scale={r.s * surge} length={r.len} grow={smooth(ramp(f, r.at, r.at + 30))} seed={i} />
+            ))}
+            <rect x={-20} y={SKY} width={1120} height={800} fill={ink.khaki} stroke={ink.outline} strokeWidth={8} />
+            <rect x={-20} y={SKY} width={1120} height={800} fill="url(#ht-navy)" opacity={0.3} />
+            <path d={`M-20,${STREET + 4} L1100,${STREET + 4}`} stroke={ink.outline} strokeWidth={6} opacity={0.6} />
+            {/* the trio that finds his nose */}
+            <StinkTrio x={590} y={STREET} f={f} scale={0.95} length={400} rotate={14} grow={near} seed={5} />
+            <g transform={`translate(${shudder},0)`}>
+              <Gentleman1858 x={gentIn} y={STREET} scale={1.6} facing="left" pose="pinch" />
+            </g>
+          </g>
+        </Layer>
+      </PushIn>
+      <Layer>
+        <HookTitle f={f} at={slam} y={260} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN -x longform -x ep09 docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat02Sewage.tsx src/episodes/ep10/scenes/Beat02Sewage.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat02Sewage.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat02Sewage.tsx	2026-12-07 23:44:59
@@ -0,0 +1,78 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Debris, OUTFLOW_DROP, SewerOutflow, Thames } from "../../../kit/figures/StinkProps";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+import { DrainPipe, Embankment, PaperSky, Terrace } from "./parts/London";
+
+const STREET = 700;
+const WALL_TOP = 900;
+const MOUTH_Y = 1010;
+const RIVER = MOUTH_Y + OUTFLOW_DROP; // 1210
+const MOUTHS = [250, 700] as const;
+const X0 = 40;
+const X1 = 900;
+const HOUSES = 5;
+
+/**
+ * Beat 2: "1858 · LONDON". A cut-away street: a terrace of houses on top, the earth sliced open beneath them, and a
+ * brick pipe running down out of every cellar to two outfalls in the Thames embankment. On "the city's sewage had been
+ * flowing" the pipes fill and start to trickle; on "straight into the River Thames" (pour sfx) they gush, the river
+ * turns from navy to murky khaki, and an old boot and a bottle bob past.
+ */
+export const Beat02Sewage: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(2, "stamp", 12);
+  const pourAt = sfxLocal(2, "pour", 87);
+  const flowing = segLocal(2, 1); // "the city's sewage had been flowing…"
+  const fill = smooth(ramp(f, flowing, pourAt - 4));
+  const flow = f < pourAt - 2 ? 0.3 * smooth(ramp(f, flowing + 20, flowing + 34)) : 0.3 + 0.7 * smooth(ramp(f, pourAt - 2, pourAt + 6));
+  const murk = 0.3 + 0.7 * smooth(ramp(f, pourAt - 6, pourAt + 30));
+  const shake = jolt(f, pourAt, 10, 8);
+  const ph = f / 30;
+  const wd = (X1 - X0) / HOUSES;
+  const pipes = Array.from({ length: HOUSES }, (_, i) => {
+    const hx = X0 + wd * (i + 0.5);
+    const mx = i < 3 ? MOUTHS[0] + (i - 1) * 26 : MOUTHS[1] + (i - 3.5) * 40;
+    const elbow = STREET + 70 + (i % 2) * 40;
+    return [
+      [hx, STREET - 10],
+      [hx, elbow],
+      [mx, elbow + 80],
+      [mx, MOUTH_Y - 70],
+    ] as [number, number][];
+  });
+  // the junk drifts in from the right on the current once the river turns
+  const drift = (start: number, speed: number) => interpolate(f, [start, durationInFrames], [1180, 1180 - speed * (durationInFrames - start)], { extrapolateLeft: "clamp" });
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <PaperSky y1={STREET} />
+          {/* the earth, cut open */}
+          <rect x={-20} y={STREET} width={1120} height={WALL_TOP - STREET} fill={ink.khaki} />
+          <rect x={-20} y={STREET} width={1120} height={WALL_TOP - STREET} fill="url(#ht-navy)" opacity={0.35} />
+          <Embankment x0={-20} x1={1100} top={WALL_TOP} bottom={RIVER + 20} />
+          {pipes.map((p, i) => (
+            <DrainPipe key={i} points={p} fill={fill} phase={ph + i * 0.2} />
+          ))}
+          {MOUTHS.map((mx, i) => (
+            <SewerOutflow key={mx} x={mx} y={MOUTH_Y} scale={1} flow={flow} phase={ph + i * 0.4} />
+          ))}
+          <Terrace x0={X0} x1={X1} y={STREET} />
+          <Thames x={540} y={RIVER} width={1240} height={1920 - RIVER} murk={murk} phase={ph} />
+          {f > pourAt - 66 && <Debris x={drift(pourAt - 66, 5.5)} y={RIVER + 6} kind="boot" scale={1.15} bob={(f / 40) % 1} />}
+          {f > pourAt - 14 && <Debris x={drift(pourAt - 14, 6.5) + 40} y={RIVER + 6} kind="bottle" scale={1.1} bob={(f / 34 + 0.4) % 1} />}
+        </Layer>
+      </PushIn>
+      <Layer>
+        <InkedStamp f={f} at={stampAt} text="1858 · LONDON" x={450} y={290} color={ink.brick} size={56} rotateDeg={-3} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN -x longform -x ep09 docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat03Heat.tsx src/episodes/ep10/scenes/Beat03Heat.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat03Heat.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat03Heat.tsx	2026-12-07 23:44:59
@@ -0,0 +1,56 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Gentleman1858 } from "../../../kit/figures/Victorian";
+import { Thames, Thermometer, VictorianSkyline } from "../../../kit/figures/StinkProps";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Embankment, GlaringSun, HeatShimmer, PaperSky } from "./parts/London";
+import { StinkTrio } from "./parts/Stink";
+
+const RIVER = 1120;
+const BANK_X1 = 290;
+const SUN = { x: 450, y: 470, r: 185 } as const;
+
+/**
+ * Beat 3. "Then came a scorching hot summer": a huge glaring poster sun drops into the sky, heat rays pulsing, while a
+ * thermometer on the right climbs into the red and flares. "And the river started to cook": the murky Thames bubbles
+ * hard (bubble sfx), the stink ribbons rising off it thicken and climb, and the gentleman on the embankment goes from
+ * pinching his nose to reeling back, hankie up, hat flying.
+ */
+export const Beat03Heat: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const cook = segLocal(3, 1); // "And the river started to cook."
+  const bubbleAt = sfxLocal(3, "bubble", 105);
+  const sunIn = enter(f, 0, 13, 120);
+  const sunY = interpolate(sunIn, [0, 1], [-260, SUN.y]);
+  const heat = smooth(ramp(f, 6, cook - 6));
+  const level = 0.3 + 0.72 * heat;
+  const boil = 0.15 + 0.85 * smooth(ramp(f, cook - 4, bubbleAt + 6));
+  const thick = smooth(ramp(f, cook, bubbleAt + 14));
+  const reel = f >= bubbleAt;
+  const shake = jolt(f, bubbleAt, 8, 10);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <PaperSky y1={RIVER} opacity={0.35 + 0.35 * heat} />
+          <rect x={0} y={150} width={1080} height={RIVER - 150} fill={ink.mustard} opacity={0.18 * heat} />
+          <GlaringSun cx={SUN.x} cy={sunY} r={SUN.r} heat={heat} t={f} />
+          <VictorianSkyline x={640} y={RIVER} width={1100} />
+          <HeatShimmer x0={320} x1={1040} y={RIVER - 170} t={f} amount={heat} />
+          <Thermometer x={870} y={880} scale={1.0} level={level} />
+          <Thames x={560} y={RIVER} width={1200} height={1920 - RIVER} murk={1} bubble={boil} phase={f / 30} />
+          {/* the stink coming off the river: two trios that thicken once it "cooks" */}
+          <StinkTrio x={480} y={RIVER + 4} f={f} scale={0.82 + 0.3 * thick} length={220 + 220 * thick} grow={smooth(ramp(f, 4, 30))} seed={1} speed={1 + thick} />
+          <StinkTrio x={760} y={RIVER + 4} f={f} scale={0.8 + 0.28 * thick} length={180 + 200 * thick} grow={smooth(ramp(f, 14, 40))} seed={3} speed={1 + thick} />
+          <Embankment x0={-30} x1={BANK_X1} top={RIVER - 10} bottom={1940} />
+          <Gentleman1858 x={reel ? 165 : 150} y={RIVER - 34} scale={1.3} facing="right" pose={reel ? "reel" : "pinch"} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN -x longform -x ep09 docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat04Stink.tsx src/episodes/ep10/scenes/Beat04Stink.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat04Stink.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat04Stink.tsx	2026-12-07 23:47:02
@@ -0,0 +1,49 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Gentleman1858, MP } from "../../../kit/figures/Victorian";
+import { Bridge, BRIDGE_DECK, Thames, VictorianSkyline } from "../../../kit/figures/StinkProps";
+import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { StinkCard, StinkTrio } from "./parts/Stink";
+
+const RIVER = 1190;
+const DECK = RIVER - BRIDGE_DECK;
+
+/**
+ * Beat 4, "People called it the Great Stink." Passers-by on a stone bridge over the cooking Thames: one gentleman
+ * reels, hankie up and hat flying; another pinches his nose; an MP coughs. Stink ribbons climb up between them. On
+ * "Stink" (stamp sfx) a big brick "THE GREAT STINK" card thumps down over the sky, the camera jolts, and the second
+ * gentleman's nerve breaks too (pinch → reel) while the MP flaps his order paper.
+ */
+export const Beat04Stink: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(4, "stamp", 50);
+  const hit = f >= stampAt;
+  const shake = jolt(f, stampAt, 16, 12);
+  const grow = smooth(ramp(f, 0, 24));
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={480} cy={430} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+          <rect x={0} y={0} width={1080} height={RIVER} fill="url(#ht-ink)" opacity={0.05} />
+          <VictorianSkyline x={540} y={RIVER - 40} width={1200} />
+          <Thames x={540} y={RIVER} width={1240} height={1920 - RIVER} murk={1} bubble={0.6} phase={f / 30} />
+          <Bridge x={540} y={RIVER + 30} width={1300} />
+          <Gentleman1858 x={190} y={DECK + 30} scale={1.3} facing="right" pose="reel" />
+          <Gentleman1858 x={500} y={DECK + 30} scale={1.3} facing={hit ? "right" : "left"} pose={hit ? "reel" : "pinch"} />
+          <MP x={820} y={DECK + 30} scale={1.3} facing="left" pose={hit ? "fan" : "cough"} variant={1} phase={(f / 8) % 1} />
+          <StinkTrio x={345} y={RIVER + 120} f={f} scale={0.85} length={760} grow={grow} seed={2} />
+          <StinkTrio x={665} y={RIVER + 120} f={f} scale={0.85} length={820} grow={smooth(ramp(f, 6, 30))} seed={4} />
+        </Layer>
+      </PushIn>
+      <Layer>
+        <StinkCard f={f} at={stampAt} x={480} y={400} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN -x longform -x ep09 docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat05Parliament.tsx src/episodes/ep10/scenes/Beat05Parliament.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat05Parliament.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat05Parliament.tsx	2026-12-07 23:48:28
@@ -0,0 +1,94 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { MP } from "../../../kit/figures/Victorian";
+import { Chamber, Westminster } from "../../../kit/figures/Westminster";
+import { Thames } from "../../../kit/figures/StinkProps";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, PushIn, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
+import { PaperSky } from "./parts/London";
+import { CoughPuffs, StinkTrio } from "./parts/Stink";
+
+const BASE = 1110; // Westminster's riverside terrace
+const WM = { x: 470, s: 1.0 } as const;
+const FLOOR = 1330;
+const CH_W = 1080;
+/** Chamber window sills (screen): the stink pours in here. [x, y, rotate] */
+const SILLS: [number, number, number][] = [
+  [175, 600, 100],
+  [905, 600, -100],
+];
+/** Trios seeping up off the floor between the MPs. */
+const FLOOR_TRIOS = [365, 715];
+
+/**
+ * Beat 5. "Right beside the river sat the Houses of Parliament": the Palace of Westminster as a navy poster silhouette
+ * (Victoria Tower, the long Gothic river front, the clock tower) right on the murky, bubbling Thames, with stink trios
+ * rising off the water up its facade. The camera pushes in on the lit windows and, on "Lawmakers could barely breathe",
+ * cuts inside the Commons: the stink curls in through all four windows while three top-hatted MPs cough and fan
+ * themselves; on the cough sfx they splutter hard and the camera jolts.
+ */
+export const Beat05Parliament: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const lawmakers = segLocal(5, 1); // "Lawmakers could barely breathe."
+  const coughAt = sfxLocal(5, "cough", 133);
+  const cut = lawmakers - 4;
+  const inside = f >= cut;
+  const push = smooth(ramp(f, cut - 40, cut));
+  const zoom = 1 + 0.35 * push;
+  const shake = jolt(f, coughAt, 12, 12);
+  const ti = f - cut;
+  const hop = (t: number) => (t >= 0 && t < 10 ? Math.sin((t / 10) * Math.PI) * 16 : 0);
+  return (
+    <Paper>
+      {!inside ? (
+        <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
+          <Layer>
+            <HalftoneDefs />
+            <SkyDefs />
+            <g transform={`translate(520,1010) scale(${zoom}) translate(-520,-1010)`}>
+              <PaperSky y1={BASE} opacity={0.55} />
+              <Sun cx={250} cy={430} r={120} />
+              <Westminster x={WM.x} y={BASE} scale={WM.s} />
+              <Thames x={540} y={BASE} width={1500} height={900} murk={1} bubble={0.45} phase={f / 30} />
+              <StinkTrio x={265} y={BASE + 70} f={f} scale={0.85} length={360} grow={smooth(ramp(f, 4, 34))} seed={1} />
+              <StinkTrio x={640} y={BASE + 80} f={f} scale={0.88} length={400} grow={smooth(ramp(f, 16, 46))} seed={3} />
+            </g>
+          </Layer>
+        </PushIn>
+      ) : (
+        <PushIn frame={ti} duration={durationInFrames - cut} origin={[540, 1000]} shake={shake}>
+          <Layer>
+            <HalftoneDefs />
+            <SkyDefs />
+            <rect x={0} y={0} width={1080} height={1920} fill={ink.navy} />
+            <Chamber x={540} y={FLOOR} width={CH_W} />
+            <rect x={0} y={FLOOR} width={1080} height={620} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} />
+            <rect x={0} y={FLOOR} width={1080} height={620} fill="url(#ht-navy)" opacity={0.5} />
+            {SILLS.map(([x, y, r], i) => (
+              <StinkTrio key={i} x={x} y={y} f={f} scale={0.8} length={250} spread={46} rotate={r} grow={smooth(ramp(ti, i * 3, 18 + i * 3))} seed={i} />
+            ))}
+            {FLOOR_TRIOS.map((x, i) => (
+              <StinkTrio key={`fl${i}`} x={x} y={FLOOR + 30} f={f} scale={0.85} length={420} spread={46} grow={smooth(ramp(ti, 4 + i * 4, 26 + i * 4))} seed={i + 4} />
+            ))}
+            <g transform={`translate(0,${-hop(f - coughAt)})`}>
+              <MP x={190} y={FLOOR} scale={1.3} facing="right" pose="cough" variant={0} />
+            </g>
+            <MP x={540} y={FLOOR} scale={1.3} facing="right" pose="fan" variant={1} phase={(f / 7) % 1} />
+            <g transform={`translate(0,${-hop(f - coughAt - 4)})`}>
+              <MP x={880} y={FLOOR} scale={1.3} facing="left" pose="cough" variant={2} />
+            </g>
+            <CoughPuffs x={320} y={FLOOR - 375} t={f - coughAt} dir={1} size={1.4} />
+            <CoughPuffs x={750} y={FLOOR - 375} t={f - coughAt - 4} dir={-1} size={1.4} />
+          </Layer>
+        </PushIn>
+      )}
+      {inside && ti < 4 && (
+        <Layer>
+          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} opacity={interpolate(ti, [0, 4], [0.6, 0])} />
+        </Layer>
+      )}
+    </Paper>
+  );
+};
diff --color -ruN -x longform -x ep09 docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat06Curtains.tsx src/episodes/ep10/scenes/Beat06Curtains.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat06Curtains.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat06Curtains.tsx	2026-12-07 23:47:36
@@ -0,0 +1,92 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { MP, Worker, WORKER_GRIP } from "../../../kit/figures/Victorian";
+import { Curtain } from "../../../kit/figures/StinkProps";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+import { GothicWindow, Ladder } from "./parts/London";
+import { CoughPuffs, StinkTrio } from "./parts/Stink";
+
+const FLOOR = 1330;
+const WIN = { cx: 475, top: 430, bottom: 1080, w: 470 } as const;
+const ROD_Y = 470;
+const CUR_S = 1.6;
+const WK_S = 1.05;
+const WK_FEET = ROD_Y + 6 - WORKER_GRIP[0][1] * WK_S;
+const WK_L = 140;
+const WK_R = 810;
+/** The hung curtain's footprint (screen): the stink is clipped out of it so it seems to slip out from behind. */
+const CUR_BOX = { x0: 475 - 152 * CUR_S, x1: 475 + 152 * CUR_S, y0: ROD_Y - 10, y1: ROD_Y + 395 * CUR_S } as const;
+
+/**
+ * Beat 6. "They soaked the curtains in chemicals to block the smell": inside Parliament, two workmen on stepladders,
+ * cheeks puffed (holding their breath), hold up a pair of heavy soaked brick curtains across a tall Gothic window;
+ * the curtains unroll with a slap (drip sfx) and drip steadily. Stink ribbons are already sneaking round both edges.
+ * "It didn't work": the stink surges round the sides and over the rod, a brick "FAILED" stamp thumps on, and a
+ * coughing MP staggers up into frame.
+ */
+export const Beat06Curtains: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const dripAt = sfxLocal(6, "drip", 8);
+  const failed = segLocal(6, 1); // "It didn't work."
+  const stampAt = sfxLocal(6, "stamp", 114);
+  const unroll = smooth(ramp(f, 0, dripAt));
+  const sneak = smooth(ramp(f, 24, 80));
+  const surge = smooth(ramp(f, failed - 4, failed + 16));
+  const shake = jolt(f, stampAt, 14, 12);
+  const mpUp = interpolate(enter(f, stampAt + 2, 13, 160), [0, 1], [520, 0]);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 900]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          {/* the Commons' dark oak-panelled wall and floor */}
+          <rect x={0} y={0} width={1080} height={FLOOR} fill={ink.navy2} />
+          <rect x={0} y={0} width={1080} height={FLOOR} fill="url(#ht-navy)" opacity={0.6} />
+          {[40, 300, 650, 1040].map((x) => (
+            <path key={x} d={`M${x},150 L${x},${FLOOR}`} stroke={ink.outline} strokeWidth={4} opacity={0.5} />
+          ))}
+          <rect x={0} y={FLOOR} width={1080} height={620} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} />
+          <rect x={0} y={FLOOR} width={1080} height={620} fill="url(#ht-navy)" opacity={0.5} />
+          <GothicWindow cx={WIN.cx} top={WIN.top} bottom={WIN.bottom} w={WIN.w} />
+          {/* rod extension between the workmen's hands, then the curtain unrolling down from it */}
+          <path d={`M${WK_L - 40},${ROD_Y + 6} L${WK_R + 40},${ROD_Y + 6}`} stroke={ink.outline} strokeWidth={16} strokeLinecap="round" />
+          <path d={`M${WK_L - 40},${ROD_Y + 6} L${WK_R + 40},${ROD_Y + 6}`} stroke={ink.mustard} strokeWidth={7} strokeLinecap="round" />
+          <g transform={`translate(0,${ROD_Y}) scale(1,${0.25 + 0.75 * unroll}) translate(0,${-ROD_Y})`}>
+            <Curtain x={WIN.cx} y={ROD_Y} scale={CUR_S} wet phase={f / 30} />
+          </g>
+          <Ladder x={WK_L} y={FLOOR} h={FLOOR - WK_FEET} />
+          <Ladder x={WK_R} y={FLOOR} h={FLOOR - WK_FEET} />
+          <Worker x={WK_L} y={WK_FEET} scale={WK_S} facing="right" pose="hang" />
+          <Worker x={WK_R} y={WK_FEET} scale={WK_S} facing="left" pose="hang" />
+          {/* the stink, slipping out round the curtain's edges (and over the rod, later): clipped out of the curtain's box */}
+          <defs>
+            <clipPath id="b6-outside">
+              <path clipRule="evenodd" d={`M-200,-200 L1300,-200 L1300,2200 L-200,2200 Z M${CUR_BOX.x0},${CUR_BOX.y0} L${CUR_BOX.x1},${CUR_BOX.y0} L${CUR_BOX.x1},${CUR_BOX.y1} L${CUR_BOX.x0},${CUR_BOX.y1} Z`} />
+            </clipPath>
+          </defs>
+          <g clipPath="url(#b6-outside)">
+          <StinkTrio x={290} y={1000} f={f} scale={0.85} length={340 + 140 * surge} spread={46} rotate={-50 - 12 * surge} grow={sneak} seed={1} speed={1 + surge} />
+          <StinkTrio x={660} y={1000} f={f} scale={0.85} length={340 + 140 * surge} spread={46} rotate={50 + 12 * surge} grow={sneak} seed={2} speed={1 + surge} />
+          <StinkTrio x={330} y={700} f={f} scale={0.85} length={300} spread={46} rotate={-62} grow={surge} seed={3} speed={2} />
+          <StinkTrio x={620} y={700} f={f} scale={0.85} length={300} spread={46} rotate={62} grow={surge} seed={4} speed={2} />
+          <StinkTrio x={475} y={640} f={f} scale={0.9} length={330} spread={56} grow={surge} seed={5} speed={2} />
+          </g>
+          {f >= stampAt && (
+            <g transform={`translate(0,${mpUp})`}>
+              <MP x={475} y={FLOOR + 40} scale={1.25} facing="left" pose="cough" variant={0} />
+              <CoughPuffs x={385} y={FLOOR - 300} t={f - stampAt - 12} dir={-1} size={1.2} />
+            </g>
+          )}
+        </Layer>
+      </PushIn>
+      <Layer>
+        <InkedStamp f={f} at={stampAt} text="FAILED" x={475} y={760} color={ink.brick} size={120} rotateDeg={-10} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN -x longform -x ep09 docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/London.tsx src/episodes/ep10/scenes/parts/London.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/London.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/parts/London.tsx	2026-12-07 23:48:36
@@ -0,0 +1,199 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+
+const K = ink.outline;
+
+/** Sky: paper with halftone dot bands fading to the horizon (needs Ep01 SkyDefs in the svg). */
+export const PaperSky: React.FC<{ y1: number; opacity?: number }> = ({ y1, opacity = 0.5 }) => {
+  const n = 6;
+  const y0 = 150;
+  const h = (y1 - y0) / n;
+  return (
+    <g>
+      <rect x={0} y={0} width={1080} height={y1 + 4} fill={ink.paper} />
+      <g opacity={opacity}>
+        {Array.from({ length: n }, (_, i) => (
+          <rect key={i} x={0} y={y0 + i * h} width={1080} height={h + 1} fill={`url(#sky-dot-${i})`} />
+        ))}
+      </g>
+    </g>
+  );
+};
+
+/**
+ * A row of London terrace houses (about one per 170 px) standing on the street at y (x from x0 to x1); house i has
+ * a door at x0 + (i + 0.5) × width / n; the scene routes a DrainPipe down from each door.
+ */
+export const Terrace: React.FC<{ x0: number; x1: number; y: number; h?: number }> = ({ x0, x1, y, h = 230 }) => {
+  const n = Math.round((x1 - x0) / 170);
+  const wd = (x1 - x0) / n;
+  return (
+    <g>
+      {Array.from({ length: n }, (_, i) => {
+        const hx = x0 + i * wd;
+        const hh = h + (i % 2 ? -26 : 8);
+        const top = y - hh;
+        const body = i % 3 === 1 ? ink.brick : ink.navy2;
+        return (
+          <g key={i}>
+            {/* chimney with a paper smoke puff */}
+            <rect x={hx + wd * 0.62} y={top - 62} width={30} height={64} fill={ink.brick} stroke={K} strokeWidth={5} />
+            <rect x={hx + wd * 0.6 - 2} y={top - 70} width={38} height={12} fill={ink.navy} stroke={K} strokeWidth={4} />
+            {/* pitched roof */}
+            <path d={`M${hx - 6},${top + 4} L${hx + wd / 2},${top - 44} L${hx + wd + 6},${top + 4} Z`} fill={ink.navy} stroke={K} strokeWidth={6} strokeLinejoin="round" />
+            <rect x={hx} y={top} width={wd} height={hh} fill={body} stroke={K} strokeWidth={6} />
+            <rect x={hx} y={top} width={wd} height={hh} fill="url(#ht-navy)" opacity={0.35} />
+            {/* two rows of mustard sash windows and a door */}
+            {[0.18, 0.52].map((ry) =>
+              [0.18, 0.58].map((rx) => (
+                <g key={`${rx}-${ry}`}>
+                  <rect x={hx + wd * rx} y={top + hh * ry} width={wd * 0.24} height={hh * 0.22} fill={ink.mustard} stroke={K} strokeWidth={4} />
+                  <path d={`M${hx + wd * (rx + 0.12)},${top + hh * ry} l0,${hh * 0.22} M${hx + wd * rx},${top + hh * (ry + 0.11)} l${wd * 0.24},0`} stroke={K} strokeWidth={3} />
+                </g>
+              )),
+            )}
+            <path d={`M${hx + wd * 0.4},${y} L${hx + wd * 0.4},${y - hh * 0.2} Q${hx + wd * 0.5},${y - hh * 0.27} ${hx + wd * 0.6},${y - hh * 0.2} L${hx + wd * 0.6},${y} Z`} fill={ink.navy} stroke={K} strokeWidth={4} />
+          </g>
+        );
+      })}
+      <path d={`M${x0 - 40},${y} L${x1 + 40},${y}`} stroke={K} strokeWidth={8} />
+    </g>
+  );
+};
+
+/**
+ * A brick drain pipe drawn along a polyline (outline, brick, dark bore and joints). `fill` 0..1 floods its bore with
+ * murky khaki from the start of the run.
+ */
+export const DrainPipe: React.FC<{ points: [number, number][]; width?: number; fill?: number; phase?: number }> = ({ points, width = 34, fill = 0, phase = 0 }) => {
+  const d = `M${points.map(([a, b]) => `${a},${b}`).join(" L")}`;
+  return (
+    <g>
+      <path d={d} stroke={K} strokeWidth={width + 12} fill="none" strokeLinejoin="round" strokeLinecap="round" />
+      <path d={d} stroke={ink.brick} strokeWidth={width} fill="none" strokeLinejoin="round" strokeLinecap="round" />
+      <path d={d} stroke={K} strokeWidth={width * 0.45} fill="none" strokeLinejoin="round" strokeLinecap="round" />
+      {fill > 0 && (
+        <path d={d} stroke={ink.khaki} strokeWidth={width * 0.42} fill="none" strokeLinejoin="round" strokeDasharray={`${fill * 2000} 4000`} />
+      )}
+      {fill > 0.2 && (
+        <path d={d} stroke={ink.mustard} strokeWidth={width * 0.16} fill="none" strokeLinecap="round" strokeDasharray="10 34" strokeDashoffset={-phase * 88} />
+      )}
+    </g>
+  );
+};
+
+/** A brick embankment wall from x0 to x1, between top and bottom, with a khaki coping. */
+export const Embankment: React.FC<{ x0: number; x1: number; top: number; bottom: number }> = ({ x0, x1, top, bottom }) => {
+  const rows = Math.ceil((bottom - top) / 30);
+  return (
+    <g>
+      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={ink.brick} stroke={K} strokeWidth={6} />
+      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill="url(#ht-brick)" opacity={0.4} />
+      {Array.from({ length: rows }, (_, r) => (
+        <g key={r} opacity={0.5}>
+          <path d={`M${x0},${top + r * 30} L${x1},${top + r * 30}`} stroke={K} strokeWidth={2.5} />
+          {Array.from({ length: Math.ceil((x1 - x0) / 50) }, (_, c) => (
+            <path key={c} d={`M${x0 + c * 50 + (r % 2) * 25},${top + r * 30} l0,30`} stroke={K} strokeWidth={2.5} />
+          ))}
+        </g>
+      ))}
+      <rect x={x0 - 10} y={top - 24} width={x1 - x0 + 20} height={24} fill={ink.khaki} stroke={K} strokeWidth={6} />
+    </g>
+  );
+};
+
+/**
+ * The scorching poster sun with a cartoon glare: brick ring, mustard core, heavy angry brows and squinting eyes, a
+ * smug grin, and heat rays pulsing out. `heat` 0..1 grows the rays; `t` = frame for the pulse.
+ */
+export const GlaringSun: React.FC<{ cx: number; cy: number; r: number; heat: number; t: number }> = ({ cx, cy, r, heat, t }) => {
+  const pulse = 1 + 0.04 * Math.sin(t / 4);
+  const rays = 16;
+  return (
+    <g>
+      {Array.from({ length: rays }, (_, i) => {
+        const a = (i / rays) * Math.PI * 2 + t / 90;
+        const r0 = r * 1.08;
+        const r1 = r * (1.18 + 0.32 * heat * (i % 2 ? 0.7 : 1) * pulse);
+        const da = 0.07;
+        return (
+          <path
+            key={i}
+            d={`M${cx + Math.cos(a - da) * r0},${cy + Math.sin(a - da) * r0} L${cx + Math.cos(a) * r1},${cy + Math.sin(a) * r1} L${cx + Math.cos(a + da) * r0},${cy + Math.sin(a + da) * r0} Z`}
+            fill={i % 2 ? ink.mustard : ink.brick}
+            stroke={K}
+            strokeWidth={5}
+            strokeLinejoin="round"
+          />
+        );
+      })}
+      <circle cx={cx + 10} cy={cy + 8} r={r} fill={K} />
+      <circle cx={cx} cy={cy} r={r} fill={ink.brick} stroke={K} strokeWidth={8} />
+      <circle cx={cx} cy={cy} r={r} fill="url(#ht-ink)" opacity={0.22} />
+      <circle cx={cx} cy={cy} r={r * 0.78} fill={ink.mustard} stroke={K} strokeWidth={6} />
+      {/* the glare */}
+      {[-1, 1].map((s) => (
+        <g key={s}>
+          <path d={`M${cx + s * r * 0.08},${cy - r * 0.2} L${cx + s * r * 0.5},${cy - r * 0.36}`} stroke={K} strokeWidth={r * 0.09} strokeLinecap="round" />
+          <path d={`M${cx + s * r * 0.14},${cy - r * 0.08} Q${cx + s * r * 0.3},${cy - r * 0.18} ${cx + s * r * 0.44},${cy - r * 0.12} Q${cx + s * r * 0.3},${cy - r * 0.02} ${cx + s * r * 0.14},${cy - r * 0.08} Z`} fill={K} />
+        </g>
+      ))}
+      <path d={`M${cx - r * 0.32},${cy + r * 0.22} Q${cx},${cy + r * 0.44} ${cx + r * 0.32},${cy + r * 0.2}`} fill="none" stroke={K} strokeWidth={r * 0.07} strokeLinecap="round" />
+      <path d={`M${cx - r * 0.5},${cy + r * 0.08} l${-r * 0.1},0 M${cx + r * 0.5},${cy + r * 0.08} l${r * 0.1},0`} stroke={ink.brick} strokeWidth={r * 0.08} strokeLinecap="round" />
+    </g>
+  );
+};
+
+/** Wavy heat-shimmer lines rising between x0 and x1 above y. */
+export const HeatShimmer: React.FC<{ x0: number; x1: number; y: number; t: number; amount: number }> = ({ x0, x1, y, t, amount }) => {
+  if (amount <= 0.02) return null;
+  const n = 6;
+  return (
+    <g opacity={0.6 * amount}>
+      {Array.from({ length: n }, (_, i) => {
+        const x = x0 + ((i + 0.5) / n) * (x1 - x0);
+        const rise = ((t / 40 + i * 0.37) % 1) * 60;
+        const yy = y - rise;
+        return (
+          <path key={i} d={`M${x},${yy} q12,-18 0,-36 t0,-36 t0,-36`} fill="none" stroke={K} strokeWidth={5} strokeLinecap="round" opacity={1 - rise / 60} />
+        );
+      })}
+    </g>
+  );
+};
+
+/** A wooden stepladder from the floor at (x, y) up to its top step at height h. */
+export const Ladder: React.FC<{ x: number; y: number; h: number; w?: number }> = ({ x, y, h, w = 110 }) => {
+  const top = y - h;
+  const steps = Math.floor(h / 70);
+  return (
+    <g>
+      <path d={`M${x - w / 2},${y} L${x - w * 0.32},${top} M${x + w / 2},${y} L${x + w * 0.32},${top}`} stroke={K} strokeWidth={20} strokeLinecap="round" />
+      <path d={`M${x - w / 2},${y} L${x - w * 0.32},${top} M${x + w / 2},${y} L${x + w * 0.32},${top}`} stroke={ink.khaki} strokeWidth={10} strokeLinecap="round" />
+      {Array.from({ length: steps }, (_, i) => {
+        const k = (i + 1) / (steps + 0.4);
+        const yy = y - h * k;
+        const half = w / 2 - (w * 0.18) * k;
+        return <path key={i} d={`M${x - half},${yy} L${x + half},${yy}`} stroke={K} strokeWidth={10} strokeLinecap="round" />;
+      })}
+      <rect x={x - w * 0.42} y={top - 14} width={w * 0.84} height={18} rx={4} fill={ink.khaki} stroke={K} strokeWidth={5} />
+    </g>
+  );
+};
+
+/** A tall Gothic window seen from inside (pointed arch, stone frame, mullions), with a khaki-murky river sky behind. */
+export const GothicWindow: React.FC<{ cx: number; top: number; bottom: number; w: number }> = ({ cx, top, bottom, w }) => {
+  const x0 = cx - w / 2;
+  const x1 = cx + w / 2;
+  const spring = top + w * 0.5;
+  const arch = `M${x0},${bottom} L${x0},${spring} Q${x0},${top} ${cx},${top - w * 0.12} Q${x1},${top} ${x1},${spring} L${x1},${bottom} Z`;
+  return (
+    <g>
+      <path d={arch} fill={ink.khaki} stroke={K} strokeWidth={34} strokeLinejoin="round" />
+      <path d={arch} fill={ink.khaki} stroke={ink.navy} strokeWidth={22} strokeLinejoin="round" />
+      <path d={arch} fill="url(#ht-ink)" opacity={0.25} />
+      <path d={`M${cx},${top - w * 0.1} L${cx},${bottom} M${x0},${spring + 40} L${x1},${spring + 40} M${x0},${(spring + bottom) / 2 + 40} L${x1},${(spring + bottom) / 2 + 40}`} stroke={ink.navy} strokeWidth={12} />
+      <rect x={x0 - 40} y={bottom} width={w + 80} height={34} fill={ink.khaki} stroke={K} strokeWidth={7} />
+    </g>
+  );
+};
diff --color -ruN -x longform -x ep09 docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/Placeholder.tsx src/episodes/ep10/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/parts/Placeholder.tsx	2026-12-07 23:39:23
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
diff --color -ruN -x longform -x ep09 docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/Stink.tsx src/episodes/ep10/scenes/parts/Stink.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/Stink.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/parts/Stink.tsx	2026-12-07 23:42:11
@@ -0,0 +1,165 @@
+import React from "react";
+import { interpolate, spring } from "remotion";
+import { titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { StinkRibbon } from "../../../../kit/figures/StinkProps";
+
+const K = ink.outline;
+
+/**
+ * Three stink ribbons rising side by side from (x, y), each on its own phase so they never march in step (the Task 1
+ * rule: groups of three, scale >= 0.8). `grow` 0..1 rises them out of the base; `rotate` tips the whole trio about its
+ * base (e.g. 70 to send it sideways in through a window). `f` is the beat-local frame.
+ */
+export const StinkTrio: React.FC<{
+  x: number;
+  y: number;
+  f: number;
+  scale?: number;
+  length?: number;
+  spread?: number;
+  grow?: number;
+  rotate?: number;
+  seed?: number;
+  speed?: number;
+}> = ({ x, y, f, scale = 0.9, length = 260, spread = 62, grow = 1, rotate = 0, seed = 0, speed = 1 }) => {
+  if (grow <= 0.01) return null;
+  const lens = [0.86, 1, 0.78];
+  return (
+    <g transform={`rotate(${rotate} ${x} ${y})`}>
+      {lens.map((k, i) => {
+        const ph = ((f / 30) * 0.8 * speed + i * 0.33 + seed * 0.17) % 1;
+        const sway = Math.sin((f / 30) * 1.6 + i * 2.1 + seed) * 6;
+        return (
+          <StinkRibbon
+            key={i}
+            x={x + (i - 1) * spread * scale + sway}
+            y={y + (i === 1 ? 0 : 10 * scale)}
+            scale={scale}
+            phase={ph}
+            length={length * k * grow}
+          />
+        );
+      })}
+    </g>
+  );
+};
+
+/** Springy 0..1 entrance from a beat-local frame. */
+const pop = (f: number, at: number, damping = 11, stiffness = 190) =>
+  spring({ frame: f - at, fps: 30, config: { damping, stiffness, mass: 0.7 } });
+
+/** Anton text with the kit TitleCard's brick + outline extrusion. */
+const Extruded: React.FC<{ x: number; y: number; size: number; len: number; fill?: string; children: string }> = ({ x, y, size, len, fill = ink.mustard, children }) => {
+  const t = (c: string, dx: number, dy: number, sw: number) => (
+    <text
+      x={x}
+      y={y}
+      textAnchor="middle"
+      fontFamily={titleFont}
+      fontSize={size}
+      fill={c}
+      stroke={c === fill ? K : c}
+      strokeWidth={sw}
+      strokeLinejoin="round"
+      paintOrder="stroke"
+      textLength={len}
+      lengthAdjust="spacingAndGlyphs"
+      transform={`translate(${dx},${dy})`}
+    >
+      {children}
+    </text>
+  );
+  return (
+    <g>
+      {t(ink.brick, size * 0.044, size * 0.047, 10)}
+      {t(K, size * 0.022, size * 0.025, 20)}
+      {t(fill, 0, 0, 8)}
+    </g>
+  );
+};
+
+/**
+ * The hook title: a brick ribbon "LONDON, 1858" slams in from the left, then "THE GREAT" and a giant "STINK" punch in
+ * (kit TitleCard look, but on two lines so 15 letters are not crushed into one). Kept inside x 60–930, top y >= 200.
+ */
+export const HookTitle: React.FC<{ f: number; at: number; y?: number }> = ({ f, at, y = 250 }) => {
+  const t = f - at;
+  if (t < 0) return null;
+  const pr = pop(f, at);
+  const p1 = pop(f, at + 6, 9, 160);
+  const p2 = pop(f, at + 11, 8, 150);
+  const rib = "M70,-46 L920,-60 L902,0 L920,60 L70,46 L88,0Z";
+  const sc = (p: number) => interpolate(p, [0, 1], [2.3, 1]);
+  return (
+    <g transform={`rotate(-2.2 495 ${y + 200})`}>
+      <g transform={`translate(${interpolate(pr, [0, 1], [-1100, 0])},${y})`}>
+        <path d={rib} fill={K} transform="translate(8,9)" />
+        <path d={rib} fill={ink.brick} stroke={K} strokeWidth={7} strokeLinejoin="round" />
+        <path d="M120,-36 L870,-46 M120,36 L870,46" stroke={ink.paper} strokeWidth={3} opacity={0.8} />
+        <text x={495} y={30} textAnchor="middle" fontFamily={titleFont} fontSize={80} fill={ink.paper} textLength={560} lengthAdjust="spacingAndGlyphs">
+          LONDON, 1858
+        </text>
+      </g>
+      {t >= 6 && (
+        <g transform={`translate(495 ${y + 150}) scale(${sc(p1)}) translate(-495 ${-(y + 150)})`}>
+          <Extruded x={495} y={y + 200} size={170} len={640}>
+            THE GREAT
+          </Extruded>
+        </g>
+      )}
+      {t >= 11 && (
+        <g transform={`translate(495 ${y + 380}) scale(${sc(p2)}) translate(-495 ${-(y + 380)})`}>
+          <Extruded x={495} y={y + 480} size={300} len={760} fill={ink.mustard}>
+            STINK
+          </Extruded>
+        </g>
+      )}
+    </g>
+  );
+};
+
+/**
+ * Beat 4's big card: a paper-edged brick plate reading "THE GREAT / STINK" in paper Anton, thumped on like a rubber
+ * stamp (1.35 → 1 with a shake, so even the first frame keeps its type inside x 75–885) at `at`. Centre (x, y); about 760 x 420.
+ */
+export const StinkCard: React.FC<{ f: number; at: number; x: number; y: number }> = ({ f, at, x, y }) => {
+  const t = f - at;
+  if (t < 0) return null;
+  const p = spring({ frame: t, fps: 30, config: { damping: 12, stiffness: 260, mass: 0.6 } });
+  const sc = 1.35 - 0.35 * p;
+  const shake = t < 8 ? Math.sin(t * 3.1) * (8 - t) * 0.7 : 0;
+  const W = 740;
+  const H = 400;
+  return (
+    <g opacity={Math.min(1, t / 2)} transform={`translate(${x + shake},${y - shake * 0.6}) rotate(-5) scale(${sc})`}>
+      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={18} fill={K} transform="translate(14,16)" />
+      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={18} fill={ink.brick} stroke={K} strokeWidth={9} />
+      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={18} fill="url(#ht-navy)" opacity={0.18} />
+      <rect x={-W / 2 + 22} y={-H / 2 + 22} width={W - 44} height={H - 44} rx={10} fill="none" stroke={ink.paper} strokeWidth={6} />
+      <text x={0} y={-50} textAnchor="middle" fontFamily={titleFont} fontSize={120} fill={ink.paper} stroke={K} strokeWidth={8} paintOrder="stroke" textLength={520} lengthAdjust="spacingAndGlyphs">
+        THE GREAT
+      </text>
+      <text x={0} y={150} textAnchor="middle" fontFamily={titleFont} fontSize={200} fill={ink.mustard} stroke={K} strokeWidth={10} paintOrder="stroke" textLength={600} lengthAdjust="spacingAndGlyphs">
+        STINK
+      </text>
+    </g>
+  );
+};
+
+/** Little puffs of cough leaving a mouth at (x, y), drifting `dir`-wards; `t` = frames since the cough. */
+export const CoughPuffs: React.FC<{ x: number; y: number; t: number; dir?: 1 | -1; size?: number }> = ({ x, y, t, dir = 1, size = 1 }) => {
+  if (t < 0 || t > 26) return null;
+  const k = t / 26;
+  return (
+    <g opacity={1 - k * k}>
+      {[0, 1, 2].map((i) => {
+        const d = (20 + i * 26) * (0.4 + k) * size;
+        return (
+          <circle key={i} cx={x + dir * d} cy={y - i * 14 * size - k * 20 * size} r={(9 + i * 4) * size * (0.6 + 0.6 * k)} fill={ink.paper} stroke={K} strokeWidth={4} />
+        );
+      })}
+      <path d={`M${x + dir * 18 * size},${y + 18 * size} l${dir * 22 * size},10 M${x + dir * 14 * size},${y - 26 * size} l${dir * 22 * size},-12`} stroke={K} strokeWidth={5} strokeLinecap="round" />
+    </g>
+  );
+};
diff --color -ruN -x longform -x ep09 docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/timeline.ts src/episodes/ep10/timeline.ts
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep10/timeline.ts	2026-12-07 23:39:03
@@ -0,0 +1,139 @@
+import raw from "../../../episodes/ep10-great-stink/timeline.json";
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
+ *   for i in 01 .. 11; do ffmpeg -i public/ep10/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
+ * plus a -35dB:d=0.08 pass for trailing silence: no clip has any, so every last segment ends at the clip's end.
+ *
+ * Merged silences (the phrase count must equal the caption's, or the kit falls back to spreading):
+ * - Beat 4 "People called it the Great Stink." is ONE phrase; George pauses 0.880–1.115 s before "the Great Stink".
+ *   One segment [0, end]; the stamp sfx (local 50, 1.67 s) lands on "Stink".
+ * - Beat 7 has no inner pause at all.
+ * - Beat 10 "Engineer Joseph Bazalgette built over a thousand miles of sewers under London." is ONE phrase;
+ *   the 1.759–1.947 s breath after "Bazalgette" is merged.
+ *
+ * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
+ * phrase count kept equal to the caption's), or the captions drift off George's pauses
+ * and the scene cues (segLocal) land on the wrong words.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [
+    [0, 1.314], // In 1858,
+    [1.686, 3.404], // London smelled so bad,
+    [3.632, 4.933], // it changed history.
+  ],
+  2: [
+    [0, 0.823], // For years,
+    [1.011, 4.448], // the city's sewage had been flowing straight into the River Thames.
+  ],
+  3: [
+    [0, 2.402], // Then came a scorching hot summer.
+    [2.855, 4.598], // And the river started to cook.
+  ],
+  4: [
+    [0, 2.366], // People called it the Great Stink.
+  ],
+  5: [
+    [0, 2.865], // Right beside the river sat the Houses of Parliament.
+    [3.45, 5.443], // Lawmakers could barely breathe.
+  ],
+  6: [
+    [0, 3.065], // They soaked the curtains in chemicals to block the smell.
+    [3.586, 4.517], // It didn't work.
+  ],
+  7: [
+    [0, 3.252], // Some even talked about moving Parliament out of London.
+  ],
+  8: [
+    [0, 2.809], // Many feared the smell itself spread disease.
+    [3.407, 5.742], // The real danger was the dirty water.
+  ],
+  9: [
+    [0, 0.497], // So,
+    [0.701, 1.726], // in just weeks,
+    [1.976, 4.756], // Parliament approved a massive new sewer system.
+  ],
+  10: [
+    [0, 5.122], // Engineer Joseph Bazalgette built over a thousand miles of sewers under London.
+  ],
+  11: [
+    [0, 1.535], // And they still work today.
+    [2.027, 4.578], // All thanks to a really bad smell.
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
--- docs/superpowers/sdd-ep10/snap/base3/package.json	2026-12-07 23:36:14
+++ package.json	2026-12-07 23:39:23
@@ -27,6 +27,7 @@
     "stills:ep07": "node scripts/render_beat_stills.mjs ep07",
     "stills:ep08": "node scripts/render_beat_stills.mjs ep08",
     "stills:ep09": "node scripts/render_beat_stills.mjs ep09",
+    "stills:ep10": "node scripts/render_beat_stills.mjs ep10",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-great-emu-war.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-eiffel-tower-con.mp4 --codec=h264",
     "render:ep03": "remotion render src/index.ts Ep03 out/ep03-dancing-plague.mp4 --codec=h264",
@@ -34,7 +35,8 @@
     "render:ep05": "remotion render src/index.ts Ep05 out/ep05-war-of-the-bucket.mp4 --codec=h264",
     "render:ep06": "remotion render src/index.ts Ep06 out/ep06-napoleon-rabbits.mp4 --codec=h264",
     "render:ep07": "remotion render src/index.ts Ep07 out/ep07-london-beer-flood.mp4 --codec=h264",
-    "render:ep08": "remotion render src/index.ts Ep08 out/ep08-pig-war.mp4 --codec=h264"
+    "render:ep08": "remotion render src/index.ts Ep08 out/ep08-pig-war.mp4 --codec=h264",
+    "render:ep09": "remotion render src/index.ts Ep09 out/ep09-hiroo-onoda.mp4 --codec=h264"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",
```
