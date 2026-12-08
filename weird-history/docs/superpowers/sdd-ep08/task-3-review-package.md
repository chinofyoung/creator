```diff
diff --color -ruN docs/superpowers/sdd-ep08/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/Root.tsx	2026-12-07 17:46:00
+++ src/Root.tsx	2026-12-07 22:51:19
@@ -25,6 +25,8 @@
 import { timeline as ep06Timeline } from "./episodes/ep06/timeline";
 import { Ep07 } from "./episodes/ep07/Ep07";
 import { timeline as ep07Timeline } from "./episodes/ep07/timeline";
+import { Ep08 } from "./episodes/ep08/Ep08";
+import { timeline as ep08Timeline } from "./episodes/ep08/timeline";
 
 export const RemotionRoot: React.FC = () => {
   return (
@@ -95,6 +97,14 @@
         fps={ep07Timeline.fps}
         width={ep07Timeline.width}
         height={ep07Timeline.height}
+      />
+      <Composition
+        id="Ep08"
+        component={Ep08}
+        durationInFrames={ep08Timeline.totalFrames}
+        fps={ep08Timeline.fps}
+        width={ep08Timeline.width}
+        height={ep08Timeline.height}
       />
     </>
   );
diff --color -ruN docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/Ep08.tsx src/episodes/ep08/Ep08.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/Ep08.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/Ep08.tsx	2026-12-07 17:48:59
@@ -0,0 +1,117 @@
+import React from "react";
+import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
+import { Captions, CaptionLine } from "../../kit/Captions";
+import { EndCard } from "../../kit/EndCard";
+import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
+import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Island } from "./scenes/Beat02Island";
+import { Beat03Potatoes } from "./scenes/Beat03Potatoes";
+import { Beat04Bang } from "./scenes/Beat04Bang";
+import { Beat05Offer } from "./scenes/Beat05Offer";
+import { Beat06Landing } from "./scenes/Beat06Landing";
+import { placeholderBeat } from "./scenes/parts/Placeholder";
+
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Island,
+  3: Beat03Potatoes,
+  4: Beat04Bang,
+  5: Beat05Offer,
+  6: Beat06Landing,
+  7: placeholderBeat(7),
+  8: placeholderBeat(8),
+  9: placeholderBeat(9),
+  10: placeholderBeat(10),
+  11: placeholderBeat(11),
+};
+
+const SFX_VOLUME = 0.6;
+/**
+ * Ambient beds play at their own lowered level: the beat 6 drum roll and bugle (0.7) and the creaking
+ * warships (0.4). A per-entry `volume` in timeline.json wins: the beat 6 `ships` entry carries 0.3 and
+ * the beat 11 `ding` 0.5, so those play at their own levels.
+ */
+const AMBIENT_VOLUME: Record<string, number> = { drums: 0.7, ships: 0.4 };
+/**
+ * One-shots that would run past their beat: capped at the beat's end with a FADE-frame fade.
+ * Measured (ffprobe): ships.wav is 3.0 s from 811, so it would run +60 f into beat 7 (ends 901, beat 6
+ * ends 841). Every other clip ends inside its beat (oink 1.48 s, bang/coins/slam/ding 1.0 s,
+ * stamp 0.6 s, toast 2.48 s, drums 3.0 s from 727 → 817).
+ */
+const CAPPED = ["ships"];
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
+/** Weird History Ep 8, "The Pig War": one scene per timeline beat, voice, sfx, captions. */
+export const Ep08: React.FC = () => {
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
diff --color -ruN docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat01Hook.tsx src/episodes/ep08/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat01Hook.tsx	2026-12-07 17:50:12
@@ -0,0 +1,69 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { TitleCard } from "../../../kit/TitleCard";
+import { Pig } from "../../../kit/figures/Pig";
+import { Soldier1859 } from "../../../kit/figures/Soldier1859";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Ground, SplitSunburst } from "./parts/Island";
+
+const GROUND = 1290;
+const SUN = [475, 1060] as const;
+
+/**
+ * Beat 1, the hook: "AMERICA VS BRITAIN, OVER..." / "A PIG" slams in over a sunburst split navy (left) and
+ * brick (right). A US infantryman and a Royal Marine stand guard either side; in the middle sits a black
+ * Berkshire pig, which turns smug, chin up, on "Over a pig."
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const slam = sfxLocal(1, "slam", 2);
+  const shake = jolt(f, slam + 9, 16, 12);
+  const overAPig = segLocal(1, 2); // "Over a pig."
+  const rise = interpolate(enter(f, 0, 14, 110), [0, 1], [320, 0]);
+  const pigPop = enter(f, 10, 9, 160);
+  const smug = f >= overAPig - 2;
+  const bounce = smug ? 1 + 0.12 * Math.sin(smooth(ramp(f, overAPig - 2, overAPig + 10)) * Math.PI) : 1;
+  const pigS = 2.25 * pigPop * bounce;
+  // the two soldiers march in from the edges
+  const inL = smooth(ramp(f, 14, 44));
+  const inR = smooth(ramp(f, 20, 50));
+  const marchL = inL < 1 ? (f / 22) % 1 : 0;
+  const marchR = inR < 1 ? (f / 22) % 1 : 0;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <SplitSunburst id="hook-sun" cx={SUN[0]} cy={SUN[1]} rotateDeg={raysDeg(f)} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.06} />
+          <g transform={`translate(0,${rise})`}>
+            <Ground y={GROUND} />
+            <Soldier1859
+              x={interpolate(inL, [0, 1], [-160, 150])}
+              y={GROUND + 6}
+              scale={1.12}
+              side="us"
+              facing="right"
+              pose={inL < 1 ? "march" : "stand"}
+              phase={marchL}
+            />
+            <Soldier1859
+              x={interpolate(inR, [0, 1], [1220, 830])}
+              y={GROUND + 6}
+              scale={1.12}
+              side="british"
+              facing="left"
+              pose={inR < 1 ? "march" : "stand"}
+              phase={marchR}
+            />
+            {pigS > 0.02 && <Pig x={490} y={GROUND + 10} scale={pigS} pose={smug ? "smug" : "sit"} facing="right" phase={(f / 30) % 1} />}
+          </g>
+        </Layer>
+      </PushIn>
+      <TitleCard ribbon="AMERICA VS BRITAIN, OVER..." big="A PIG" enterFrame={slam} y={300} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat02Island.tsx src/episodes/ep08/scenes/Beat02Island.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat02Island.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat02Island.tsx	2026-12-07 17:50:27
@@ -0,0 +1,65 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { FlagPin, IslandMap, MAP_ISLAND } from "../../../kit/figures/PigWarProps";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { ImpactTicks } from "../../ep03/scenes/parts/Props";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+
+const MAP = { x: 475, y: 930, s: 1.3 } as const;
+const ISLE: [number, number] = [MAP.x + MAP_ISLAND[0] * MAP.s, MAP.y + MAP_ISLAND[1] * MAP.s];
+
+/**
+ * Beat 2: "1859 · SAN JUAN ISLAND". A poster map of the island between Vancouver Island and the
+ * Washington coast; the brick dotted border keeps wobbling back and forth as if being redrawn. On
+ * "both countries claimed the land" a US flag pin and then a British flag pin stab down into the island.
+ */
+export const Beat02Island: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(2, "stamp", 12);
+  const claimed = segLocal(2, 2); // "both countries claimed the land."
+  const mapIn = enter(f, 0, 13, 120);
+  const mapY = interpolate(mapIn, [0, 1], [1300, MAP.y]);
+  const mapRot = interpolate(mapIn, [0, 1], [8, -1.5]);
+  // the border swings Rosario ↔ Haro and back, never settling
+  const border = 0.5 + 0.5 * Math.sin((f / 30) * 2.4 - 1.2);
+  // pins drop from above and stab in
+  const pinUS = claimed - 4;
+  const pinGB = claimed + 12;
+  const drop = (at: number) => smooth(ramp(f, at - 8, at));
+  const shake = [jolt(f, pinUS, 10, 10), jolt(f, pinGB, 10, 10)].reduce<[number, number]>((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 950]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={475} cy={950} rays={30} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
+          <g transform={`translate(${MAP.x},${mapY}) rotate(${mapRot}) translate(${-MAP.x},${-MAP.y})`}>
+            <rect x={MAP.x - 330 * MAP.s} y={MAP.y - 280 * MAP.s} width={660 * MAP.s} height={560 * MAP.s} fill={ink.outline} transform="translate(14,16)" />
+            <IslandMap x={MAP.x} y={MAP.y} scale={MAP.s} border={border} />
+            {f >= pinUS - 8 && (
+              <g transform={`translate(0,${interpolate(drop(pinUS), [0, 1], [-700, 0])})`}>
+                <FlagPin x={ISLE[0] - 20} y={ISLE[1] + 4} scale={1.35} side="us" wave={(f / 40) % 1} />
+              </g>
+            )}
+            {f >= pinGB - 8 && (
+              <g transform={`translate(0,${interpolate(drop(pinGB), [0, 1], [-700, 0])})`}>
+                <FlagPin x={ISLE[0] + 26} y={ISLE[1] + 14} scale={1.35} side="british" wave={(f / 40 + 0.4) % 1} />
+              </g>
+            )}
+            <ImpactTicks x={ISLE[0] - 20} y={ISLE[1]} f={f - pinUS} r={70} />
+            <ImpactTicks x={ISLE[0] + 26} y={ISLE[1] + 10} f={f - pinGB} r={70} />
+          </g>
+        </Layer>
+      </PushIn>
+      <Layer>
+        <InkedStamp f={f} at={stampAt} text="1859 · SAN JUAN ISLAND" x={475} y={290} color={ink.brick} size={52} rotateDeg={-3} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat03Potatoes.tsx src/episodes/ep08/scenes/Beat03Potatoes.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat03Potatoes.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat03Potatoes.tsx	2026-12-07 22:55:45
@@ -0,0 +1,78 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Pig } from "../../../kit/figures/Pig";
+import { Farmer } from "../../../kit/figures/Settler";
+import { Fence, PotatoPatch } from "../../../kit/figures/PigWarProps";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { Layer, PushIn, Ridge, SkyBands, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
+import { Treeline } from "../../ep06/scenes/parts/Meadow";
+import { FlyingPotatoes, Ground } from "./parts/Island";
+
+const HORIZON = 820;
+const GROUND = 920;
+const FRONT = 1300;
+const PIG = { x: 700, y: 1250, s: 2.0 } as const;
+
+/** Little brick anger ticks over a head at (x, y), pulsing from `at`. */
+const AngerTicks: React.FC<{ x: number; y: number; f: number; at: number }> = ({ x, y, f, at }) => {
+  const t = f - at;
+  if (t < 0) return null;
+  const pulse = 1 + 0.15 * Math.sin(t * 0.6);
+  return (
+    <g transform={`translate(${x},${y}) scale(${Math.min(1, t / 5) * pulse})`}>
+      {[-30, 0, 30].map((a) => (
+        <g key={a} transform={`rotate(${a})`}>
+          <path d="M0,-34 L0,-74" stroke={ink.outline} strokeWidth={16} strokeLinecap="round" />
+          <path d="M0,-34 L0,-74" stroke={ink.brick} strokeWidth={8} strokeLinecap="round" />
+        </g>
+      ))}
+    </g>
+  );
+};
+
+/**
+ * Beat 3: farmer Lyman Cutlar (straw hat, suspenders) stands at his split-rail fence glaring. In his potato
+ * patch a black Berkshire happily munches, eyes shut in bliss, potatoes flying. On the oink the pig bounces
+ * and the farmer's anger ticks pop.
+ */
+export const Beat03Potatoes: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const farmerLine = segLocal(3, 1); // "an American farmer found a British pig…"
+  const oink = sfxLocal(3, "oink", 96);
+  const pan = smooth(ramp(f, farmerLine + 20, farmerLine + 56)); // camera drifts from farmer to pig
+  const camX = interpolate(pan, [0, 1], [70, -20]);
+  const hop = f >= oink && f < oink + 14 ? Math.sin(((f - oink) / 14) * Math.PI) * 26 : 0;
+  const pigX = PIG.x;
+  const pigY = PIG.y;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[540, 1150]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
+          <SkyBands y0={160} y1={HORIZON} opacity={0.5} />
+          <g transform={`translate(${camX},0)`}>
+            <Sun cx={800} cy={470} r={110} />
+            <Ridge y={HORIZON} seed={8} amp={70} />
+            <Treeline y={GROUND} seed={5} size={58} x0={-180} x1={1260} />
+            <Ground y={GROUND} x0={-300} x1={1400} />
+            <Fence x={420} y={GROUND + 60} scale={1.25} width={1000} />
+            <PotatoPatch x={560} y={1120} scale={1.5} rustle={0.15} phase={(f / 50) % 1} />
+            <PotatoPatch x={1000} y={1110} scale={1.4} rustle={0.15} phase={(f / 50 + 0.4) % 1} />
+            <Farmer x={200} y={FRONT} scale={1.95} facing="right" pose="glare" />
+            <AngerTicks x={235} y={FRONT - 610} f={f} at={oink + 4} />
+            <g transform={`translate(0,${-hop})`}>
+              <Pig x={pigX} y={pigY} scale={PIG.s} facing="left" pose="munch" phase={(f / 18) % 1} />
+              <FlyingPotatoes x={pigX - 210} y={pigY - 60} f={f} dir={-1} n={4} scale={1.3} />
+            </g>
+            {/* a low front row only at the pig's hind end, so the whole pig still reads */}
+            <PotatoPatch x={1010} y={FRONT + 10} scale={1.5} rustle={0.35 + (hop ? 0.5 : 0)} phase={(f / 40) % 1} />
+          </g>
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat04Bang.tsx src/episodes/ep08/scenes/Beat04Bang.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat04Bang.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat04Bang.tsx	2026-12-07 22:56:53
@@ -0,0 +1,93 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Pig, PIG_TAIL_ROOT } from "../../../kit/figures/Pig";
+import { Farmer } from "../../../kit/figures/Settler";
+import { Fence, PotatoPatch } from "../../../kit/figures/PigWarProps";
+import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, PushIn, SkyBands, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
+import { Flash } from "../../ep04/scenes/parts/Boston";
+import { Treeline } from "../../ep06/scenes/parts/Meadow";
+import { BangCard, Ground, SilhouetteDefs } from "./parts/Island";
+
+const GROUND = 1400;
+const PATCH_Y = 1400;
+const PATCH_S = 3.2;
+/** The hidden pig, placed so only its tail (clipped) curls up just above the front row of leaves. */
+const TAIL_PIG = { x: 846, y: 1215, s: 3.4 } as const;
+
+/**
+ * Beat 4, "So he shot it." Kept gentle: the farmer is seen ONLY as a solid ink silhouette against a big
+ * poster sun, rifle raised (no pig in that shot). On the bang a brick "BANG!" card slams in; under it the
+ * picture cuts to the potato patch, whose leaves rustle hard while a curly tail pokes out from behind the
+ * plants, wiggles once more, and goes still. Nothing else of the pig is ever seen; no blood, no wound.
+ */
+export const Beat04Bang: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const bang = sfxLocal(4, "bang", 16);
+  const cut = bang + 8; // hidden behind the BANG card
+  const cardOut = smooth(ramp(f, bang + 13, bang + 20));
+  const stillAt = cut + 18;
+  const shake = jolt(f, bang, 22, 12);
+  const flash = interpolate(f, [bang, bang + 1, bang + 6], [0, 0.85, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  // the silhouette rises into frame as the rifle comes up
+  const rise = interpolate(smooth(ramp(f, 0, 12)), [0, 1], [60, 0]);
+  // after the cut: leaves shake hard, then settle
+  const tc = f - cut;
+  const rustle = tc < 0 ? 0 : Math.max(0, 1 - tc / 22) * 0.95 + 0.05;
+  const tailStill = f >= stillAt;
+  // tail clip, in screen units (stand pose, facing right: the tail curls up and back from its root)
+  const [trx, try_] = PIG_TAIL_ROOT.stand;
+  const tcx = TAIL_PIG.x + (trx - 24) * TAIL_PIG.s;
+  const tcy = TAIL_PIG.y + (try_ - 22) * TAIL_PIG.s;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
+        {f < cut ? (
+          <Layer>
+            <HalftoneDefs />
+            <SkyDefs />
+            <SilhouetteDefs id="b4-sil" />
+            <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} />
+            <SkyBands y0={160} y1={GROUND} opacity={0.6} />
+            <Sun cx={600} cy={880} r={360} />
+            <g transform={`translate(0,${rise})`} filter="url(#b4-sil)">
+              <Treeline y={GROUND - 10} seed={4} size={70} x0={-120} x1={1220} />
+              <Fence x={700} y={GROUND + 10} scale={1.2} width={900} />
+              <Ground y={GROUND} />
+              <Farmer x={250} y={GROUND + 30} scale={2.2} facing="right" pose="aim" />
+            </g>
+          </Layer>
+        ) : (
+          <Layer>
+            <HalftoneDefs />
+            <SkyDefs />
+            <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} />
+            <SkyBands y0={160} y1={900} opacity={0.5} />
+            <Sun cx={790} cy={470} r={110} />
+            <Treeline y={910} seed={5} size={80} x0={-160} x1={1240} />
+            <Ground y={900} />
+            <PotatoPatch x={300} y={1060} scale={2.2} rustle={rustle * 0.6} phase={(f / 9) % 1} />
+            <PotatoPatch x={960} y={1050} scale={2.2} rustle={rustle * 0.6} phase={(f / 9 + 0.3) % 1} />
+            <defs>
+              <clipPath id="b4-tail">
+                <circle cx={tcx} cy={tcy} r={34 * TAIL_PIG.s} />
+              </clipPath>
+            </defs>
+            <g clipPath="url(#b4-tail)">
+              <Pig x={TAIL_PIG.x} y={TAIL_PIG.y} scale={TAIL_PIG.s} facing="right" pose="stand" phase={(f / 10) % 1} tailStill={tailStill} />
+            </g>
+            <PotatoPatch x={475} y={PATCH_Y} scale={PATCH_S} rustle={rustle} phase={(f / 8) % 1} />
+          </Layer>
+        )}
+      </PushIn>
+      <Flash opacity={flash} />
+      <Layer>
+        <g opacity={1 - cardOut} transform={`translate(475,880) scale(${1 - 0.25 * cardOut}) translate(-475,-880)`}>
+          <BangCard f={f} at={bang} x={475} y={880} />
+        </g>
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat05Offer.tsx src/episodes/ep08/scenes/Beat05Offer.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat05Offer.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat05Offer.tsx	2026-12-07 22:57:05
@@ -0,0 +1,91 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Farmer, FARMER_NOTE_AT, HbcMan } from "../../../kit/figures/Settler";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, rng, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+import { Banknote, Ground, SideTag, SplitSunburst } from "./parts/Island";
+
+const MID = 475;
+const GROUND = 1300;
+const FARMER = { x: 180, s: 1.8 } as const;
+const GRIFFIN = { x: 770, s: 1.8 } as const;
+
+/** A few mustard coins that hop out of the farmer's hand and spin back down, from `at` (beat-local). */
+const Coins: React.FC<{ x: number; y: number; f: number; at: number }> = ({ x, y, f, at }) => {
+  const t = f - at;
+  if (t < 0 || t > 30) return null;
+  const r = rng(17);
+  return (
+    <g>
+      {Array.from({ length: 4 }, (_, i) => {
+        const vx = (r() - 0.3) * 120;
+        const h = 90 + r() * 80;
+        const k = Math.min(1, t / 22);
+        const px = x + vx * k;
+        const py = y - h * 4 * k * (1 - k) + 40 * k;
+        const sq = Math.abs(Math.cos(t * 0.5 + i));
+        return (
+          <g key={i} transform={`translate(${px},${py}) scale(${0.25 + 0.75 * sq},1)`} opacity={t > 24 ? (30 - t) / 6 : 1}>
+            <circle r={19} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
+            <circle r={10} fill="none" stroke={ink.outline} strokeWidth={2.5} opacity={0.6} />
+          </g>
+        );
+      })}
+    </g>
+  );
+};
+
+/**
+ * Beat 5: the haggle as a split poster. Left, on navy rays, Cutlar holds out his "$10" (a big note pops up
+ * on the coins and the coins hop). Right, on brick rays, Griffin of the Hudson's Bay Company stands with
+ * arms crossed; on "wanted a hundred" a brick "$100" stamp slams down above him and the $10 note wilts.
+ */
+export const Beat05Offer: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const coins = sfxLocal(5, "coins", 18);
+  const stamp = sfxLocal(5, "stamp", 86);
+  const owner = segLocal(5, 1); // "The pig's owner wanted a hundred."
+  const inL = enter(f, 0, 14, 150);
+  const inR = enter(f, 6, 14, 150);
+  const note = enter(f, coins - 2, 9, 220);
+  const wilt = smooth(ramp(f, stamp + 4, stamp + 18));
+  const shake = jolt(f, stamp, 14, 12);
+  const [nx, ny] = [FARMER.x + FARMER_NOTE_AT[0] * FARMER.s, GROUND + FARMER_NOTE_AT[1] * FARMER.s];
+  // a small nod-in of Griffin as his half of the line starts
+  const huff = f >= owner ? Math.sin(smooth(ramp(f, owner, owner + 12)) * Math.PI) * 14 : 0;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[MID, 1100]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <SplitSunburst id="offer-sun" cx={MID} cy={980} rotateDeg={raysDeg(f)} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.06} />
+          <Ground y={GROUND} />
+          <g transform={`translate(${interpolate(inL, [0, 1], [-420, 0])},0)`}>
+            <Farmer x={FARMER.x} y={GROUND + 4} scale={FARMER.s} facing="right" pose="offer" />
+            {note > 0.02 && (
+              <Banknote
+                x={nx + 70}
+                y={ny - 150 + 60 * wilt}
+                text="$10"
+                scale={1.15 * note * (1 - 0.25 * wilt)}
+                rotateDeg={-8 + 26 * wilt}
+              />
+            )}
+            <Coins x={nx + 10} y={ny - 10} f={f} at={coins} />
+          </g>
+          <g transform={`translate(${interpolate(inR, [0, 1], [460, 0])},${-huff})`}>
+            <HbcMan x={GRIFFIN.x} y={GROUND + 4 + huff} scale={GRIFFIN.s} facing="left" pose="armsCrossed" />
+          </g>
+          <SideTag x={230} y={300} text="CUTLAR" color={ink.navy} opacity={smooth(ramp(f, 4, 12))} />
+          <SideTag x={740} y={300} text="GRIFFIN" color={ink.brick} opacity={smooth(ramp(f, owner - 6, owner + 2))} />
+          <InkedStamp f={f} at={stamp} text="$100" x={680} y={450} color={ink.brick} size={92} rotateDeg={8} plate />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat06Landing.tsx src/episodes/ep08/scenes/Beat06Landing.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat06Landing.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat06Landing.tsx	2026-12-07 22:58:03
@@ -0,0 +1,100 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { RowBoat, ROWBOAT_FLOOR } from "../../../kit/figures/PigWarProps";
+import { Soldier1859 } from "../../../kit/figures/Soldier1859";
+import { Warship } from "../../../kit/figures/Warship";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, SkyBands, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
+import { ImpactTicks } from "../../ep03/scenes/parts/Props";
+import { Treeline } from "../../ep06/scenes/parts/Meadow";
+import { Beach, Sea, SeaDefs, SideTag } from "./parts/Island";
+
+const HORIZON = 960;
+const SHORE = 1440;
+const BEACH_TOP = 1250;
+const PAN = 900; // world px the camera travels right, from the beach to the open water
+const FLAG = { x: 330, y: BEACH_TOP + 46 } as const;
+const BOAT = { x: 700, y: 1400, s: 1.05 } as const;
+
+/** The three British ships: world target x, waterline y, scale, frame offset after the British line starts. */
+const SHIPS = [
+  { x: 1240, y: 1150, s: 0.6, d: -4 },
+  { x: 1760, y: 1060, s: 0.46, d: 6 },
+  { x: 1480, y: 1330, s: 0.9, d: 0 },
+] as const;
+
+/**
+ * Beat 6. One seascape, panned. On "American soldiers landed on the island" a rowing boat of US infantry
+ * (navy, kepis) noses onto the beach while a third soldier marches up the sand and plants the Stars and
+ * Stripes on the drum roll. On "The British sent warships" the camera pans right over open water as three
+ * black-hulled steam-and-sail warships, guns run out, glide in from the right, brick pennants flying.
+ */
+export const Beat06Landing: React.FC<BeatProps> = ({ beatFrame: f }) => {
+  const landed = segLocal(6, 1); // "American soldiers landed on the island."
+  const british = segLocal(6, 2); // "The British sent warships."
+  const drums = sfxLocal(6, "drums", 45);
+  const ships = sfxLocal(6, "ships", 129);
+  const pan = smooth(ramp(f, british - 14, british + 16));
+  const camX = -PAN * pan;
+  const shake = jolt(f, drums, 10, 10);
+  // the boat glides in from the right and grounds just before the drum roll
+  const boatIn = smooth(ramp(f, 0, drums - 8));
+  const boatX = interpolate(boatIn, [0, 1], [BOAT.x + 520, BOAT.x]);
+  const rowing = boatIn < 1;
+  // the flag-bearer marches up the beach, then plants the flag on the drums
+  const walk = smooth(ramp(f, landed, drums));
+  const planted = f >= drums;
+  const bearerX = interpolate(walk, [0, 1], [FLAG.x + 260, FLAG.x]);
+  const hop = planted && f < drums + 10 ? Math.sin(((f - drums) / 10) * Math.PI) * 18 : 0;
+  return (
+    <Paper>
+      <Layer>
+        <HalftoneDefs />
+        <SkyDefs />
+        <SeaDefs />
+        <g transform={`translate(${shake[0]},${shake[1]})`}>
+          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
+          <SkyBands y0={160} y1={HORIZON} opacity={0.55} />
+          <Sun cx={820 + camX * 0.15} cy={520} r={100} />
+          <g transform={`translate(${camX * 0.4},0)`}>
+            <Treeline y={HORIZON + 4} seed={9} size={42} x0={-200} x1={1700} />
+          </g>
+          <g transform={`translate(${camX},0)`}>
+            <Sea y0={HORIZON} x0={-200} x1={PAN + 1300} t={f} />
+            {/* British ships, far to near */}
+            {SHIPS.map((s, i) => {
+              const t = smooth(ramp(f, british + s.d - 10, british + s.d + 40));
+              if (t <= 0) return null;
+              const x = interpolate(t, [0, 1], [s.x + 700, s.x]);
+              return <Warship key={i} x={x} y={s.y} scale={s.s} facing="left" bob={((f + i * 23) / 60) % 1} />;
+            })}
+            <Beach y={BEACH_TOP} sea={SHORE} x0={-220} edge={620} />
+            <RowBoat x={boatX} y={BOAT.y} scale={BOAT.s} facing="left" bob={(f / 50) % 1}>
+              <Soldier1859 x={-60} y={ROWBOAT_FLOOR[1]} side="us" pose="row" facing="left" phase={rowing ? (f / 24) % 1 : 0.2} />
+              <Soldier1859 x={90} y={ROWBOAT_FLOOR[1]} side="us" pose="row" facing="left" phase={rowing ? (f / 24 + 0.15) % 1 : 0.2} />
+            </RowBoat>
+            <g transform={`translate(0,${-hop})`}>
+              <Soldier1859
+                x={bearerX}
+                y={FLAG.y + hop}
+                scale={1.05}
+                side="us"
+                facing="left"
+                pose={planted ? "plantFlag" : f >= landed ? "march" : "stand"}
+                phase={planted ? (f / 30) % 1 : (f / 20) % 1}
+              />
+            </g>
+            <ImpactTicks x={FLAG.x - 60} y={FLAG.y} f={f - drums} r={90} />
+          </g>
+        </g>
+        <SideTag x={300} y={300} text="U.S. ARMY" color={ink.navy} opacity={smooth(ramp(f, landed, landed + 8)) * (1 - pan)} />
+        <SideTag x={600} y={300} text="ROYAL NAVY" color={ink.brick} opacity={smooth(ramp(f, british + 10, british + 18))} />
+        {/* the ships' bell on the ships sfx: a tiny tick over the nearest ship */}
+        <ImpactTicks x={SHIPS[2].x + camX} y={SHIPS[2].y - 470 * SHIPS[2].s} f={f - ships} r={60} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/parts/Island.tsx src/episodes/ep08/scenes/parts/Island.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/parts/Island.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/parts/Island.tsx	2026-12-07 22:53:03
@@ -0,0 +1,211 @@
+import React from "react";
+import { spring } from "remotion";
+import { bodyFont, titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { rng, W } from "../../../ep01/scenes/parts/Backdrop";
+
+/**
+ * The hook's two-nation sunburst: rays from (cx, cy), navy on the left half and brick on the right,
+ * paper between, with a thick ink seam down the middle. `id` keeps the clip ids unique per svg.
+ */
+export const SplitSunburst: React.FC<{ cx: number; cy: number; rotateDeg?: number; rays?: number; id: string }> = ({ cx, cy, rotateDeg = 0, rays = 32, id }) => {
+  const step = (Math.PI * 2) / rays;
+  const rot = (rotateDeg * Math.PI) / 180;
+  const R = 2600;
+  const ray = (i: number) => {
+    const a0 = rot + i * step;
+    const a1 = a0 + step / 2;
+    return `M${cx},${cy} L${cx + Math.cos(a0) * R},${cy + Math.sin(a0) * R} L${cx + Math.cos(a1) * R},${cy + Math.sin(a1) * R}Z`;
+  };
+  const d = Array.from({ length: rays }, (_, i) => ray(i)).join(" ");
+  return (
+    <g>
+      <defs>
+        <clipPath id={`${id}-l`}>
+          <rect x={-200} y={-200} width={cx + 200} height={2400} />
+        </clipPath>
+        <clipPath id={`${id}-r`}>
+          <rect x={cx} y={-200} width={W + 400} height={2400} />
+        </clipPath>
+      </defs>
+      <rect x={-200} y={-200} width={W + 400} height={2400} fill={ink.paper} />
+      <path d={d} fill={ink.navy} clipPath={`url(#${id}-l)`} />
+      <path d={d} fill={ink.brick} clipPath={`url(#${id}-r)`} />
+      <path d={`M${cx},-200 L${cx},2200`} stroke={ink.outline} strokeWidth={14} />
+      <path d={`M${cx},-200 L${cx},2200`} stroke={ink.paper} strokeWidth={4} />
+    </g>
+  );
+};
+
+/** A flat ground band from `y` down, khaki with a navy halftone and an inked top edge. */
+export const Ground: React.FC<{ y: number; x0?: number; x1?: number; fill?: string }> = ({ y, x0 = -200, x1 = W + 200, fill = ink.khaki }) => (
+  <g>
+    <rect x={x0} y={y} width={x1 - x0} height={2000 - y} fill={fill} />
+    <rect x={x0} y={y} width={x1 - x0} height={2000 - y} fill="url(#ht-navy)" opacity={0.3} />
+    <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={6} />
+  </g>
+);
+
+/**
+ * A big paper banknote reading "$10", for Cutlar's offer (drawn larger than the figure's own note so it
+ * reads on a phone). Centre (x, y).
+ */
+export const Banknote: React.FC<{ x: number; y: number; text: string; scale?: number; rotateDeg?: number }> = ({ x, y, text, scale = 1, rotateDeg = -8 }) => (
+  <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${scale})`}>
+    <rect x={-104} y={-52} width={208} height={104} rx={6} fill={ink.outline} transform="translate(6,7)" />
+    <rect x={-104} y={-52} width={208} height={104} rx={6} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+    <rect x={-90} y={-38} width={180} height={76} rx={4} fill="none" stroke={ink.khaki} strokeWidth={5} />
+    <circle cx={-62} cy={0} r={18} fill="url(#ht-khaki)" stroke={ink.khaki} strokeWidth={4} />
+    <circle cx={62} cy={0} r={18} fill="url(#ht-khaki)" stroke={ink.khaki} strokeWidth={4} />
+    <text x={0} y={22} textAnchor="middle" fontFamily={titleFont} fontSize={64} fill={ink.navy}>
+      {text}
+    </text>
+  </g>
+);
+
+/** Potatoes tossed up from the pig's mouth at (x, y): a few skin-coloured spuds on looping arcs. */
+export const FlyingPotatoes: React.FC<{ x: number; y: number; f: number; dir?: 1 | -1; n?: number; scale?: number }> = ({ x, y, f, dir = 1, n = 4, scale = 1 }) => {
+  const period = 26;
+  return (
+    <g>
+      {Array.from({ length: n }, (_, i) => {
+        const t = ((f + i * (period / n)) % period) / period;
+        const r = rng(i * 7 + Math.floor((f + i * (period / n)) / period) * 31);
+        const vx = (60 + r() * 120) * dir;
+        const h = 140 + r() * 120;
+        const px = x + vx * t;
+        const py = y - h * 4 * t * (1 - t) + 60 * t;
+        const rot = t * 540 * dir;
+        return (
+          <g key={i} transform={`translate(${px},${py}) rotate(${rot}) scale(${scale})`} opacity={t > 0.92 ? (1 - t) / 0.08 : 1}>
+            <ellipse cx={0} cy={0} rx={17} ry={12} fill={ink.skin} stroke={ink.outline} strokeWidth={5} />
+            <ellipse cx={0} cy={0} rx={17} ry={12} fill="url(#ht-khaki)" opacity={0.5} />
+            <circle cx={5} cy={-3} r={2.2} fill={ink.outline} />
+            <circle cx={-6} cy={3} r={1.8} fill={ink.outline} />
+          </g>
+        );
+      })}
+    </g>
+  );
+};
+
+/** SVG filter that flattens whatever it is applied to into a solid ink silhouette (alpha kept). */
+export const SilhouetteDefs: React.FC<{ id: string; color?: string }> = ({ id, color = ink.outline }) => (
+  <defs>
+    <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
+      <feFlood floodColor={color} />
+      <feComposite in2="SourceAlpha" operator="in" />
+    </filter>
+  </defs>
+);
+
+/**
+ * The beat 4 "BANG!" card: a brick comic burst with a paper core and a giant inked word, slamming in
+ * from 1.5× at `at` (beat-local). Centre (x, y); stays well inside x ≤ 950.
+ */
+export const BangCard: React.FC<{ f: number; at: number; x: number; y: number }> = ({ f, at, x, y }) => {
+  const t = f - at;
+  if (t < 0) return null;
+  const p = spring({ frame: t, fps: 30, config: { damping: 10, stiffness: 260, mass: 0.6 } });
+  const sc = 1.5 - 0.5 * p; // starts at 1.5× so the word stays inside x ≤ 950 even on the slam frame
+  const n = 18;
+  const burst = (r0: number, r1: number) =>
+    Array.from({ length: n * 2 }, (_, i) => {
+      const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
+      const rr = i % 2 ? r0 : r1 * (0.9 + 0.1 * Math.sin(i * 2.3));
+      return `${i ? "L" : "M"}${(Math.cos(a) * rr * 1.08).toFixed(1)},${(Math.sin(a) * rr * 0.86).toFixed(1)}`;
+    }).join(" ") + "Z";
+  return (
+    <g transform={`translate(${x},${y}) rotate(-6) scale(${sc})`}>
+      <path d={burst(300, 420)} fill={ink.outline} transform="translate(12,14)" />
+      <path d={burst(300, 420)} fill={ink.brick} stroke={ink.outline} strokeWidth={10} strokeLinejoin="round" />
+      <path d={burst(300, 420)} fill="url(#ht-ink)" opacity={0.2} />
+      <path d={burst(220, 300)} fill={ink.mustard} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+      {[
+        [ink.brick, 12, 13, 12],
+        [ink.outline, 6, 7, 26],
+        [ink.paper, 0, 0, 10],
+      ].map(([fill, dx, dy, sw], i) => (
+        <text
+          key={i}
+          x={0}
+          y={66}
+          textAnchor="middle"
+          fontFamily={titleFont}
+          fontSize={210}
+          textLength={560}
+          lengthAdjust="spacingAndGlyphs"
+          fill={fill as string}
+          stroke={i === 2 ? ink.outline : (fill as string)}
+          strokeWidth={sw as number}
+          strokeLinejoin="round"
+          paintOrder="stroke"
+          transform={`translate(${dx},${dy})`}
+        >
+          BANG!
+        </text>
+      ))}
+    </g>
+  );
+};
+
+/** A band of sea from y0 down to y1, navy with paper wave ticks that drift with `t` (frames). */
+export const Sea: React.FC<{ y0: number; y1?: number; x0?: number; x1?: number; t?: number; seed?: number }> = ({ y0, y1 = 2000, x0 = -200, x1 = W + 200, t = 0, seed = 11 }) => {
+  const r = rng(seed);
+  const ticks: React.ReactNode[] = [];
+  const n = Math.round((x1 - x0) / 34);
+  for (let i = 0; i < n; i++) {
+    const depth = r();
+    const ty = y0 + 16 + depth * Math.min(420, y1 - y0 - 30);
+    const span = x1 - x0;
+    const tx = x0 + ((r() * span + t * (0.4 + depth)) % span);
+    const len = 14 + depth * 26;
+    ticks.push(
+      <path key={i} d={`M${tx.toFixed(0)},${ty.toFixed(0)} q${len / 2},-8 ${len},0`} stroke={ink.paper} strokeWidth={3 + depth * 2} fill="none" strokeLinecap="round" opacity={0.65} />,
+    );
+  }
+  return (
+    <g>
+      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={ink.navy} />
+      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="url(#ht-ink)" opacity={0.2} />
+      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="url(#ht-navy2)" opacity={0.5} />
+      {ticks}
+      <path d={`M${x0},${y0} L${x1},${y0}`} stroke={ink.outline} strokeWidth={6} />
+    </g>
+  );
+};
+
+/** The sea's lighter navy2 dots (`ht-navy2`); render once per svg, with SkyDefs for `ht-ink`. */
+export const SeaDefs: React.FC = () => (
+  <defs>
+    <pattern id="ht-navy2" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
+      <circle cx={7} cy={7} r={4} fill={ink.navy2} />
+    </pattern>
+  </defs>
+);
+
+/** A sandy beach headland on the left of a sea view: top at `y`, sloping into the water at `edge`. */
+export const Beach: React.FC<{ y: number; sea: number; x0: number; edge: number }> = ({ y, sea, x0, edge }) => {
+  const d = `M${x0},${sea + 40} L${x0},${y} Q${(x0 + edge) / 2},${y - 14} ${edge - 160},${y + 6} Q${edge - 60},${y + 20} ${edge},${sea + 40}Z`;
+  return (
+    <g>
+      <path d={d} fill={ink.mustard} />
+      <path d={d} fill="url(#ht-khaki)" opacity={0.55} />
+      <path d={d} fill="none" stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+    </g>
+  );
+};
+
+/** A small Oswald tag on a paper plate (used for side labels). Centre (x, y). */
+export const SideTag: React.FC<{ x: number; y: number; text: string; color: string; opacity?: number }> = ({ x, y, text, color, opacity = 1 }) => {
+  const w = text.length * 24 + 44;
+  return (
+    <g transform={`translate(${x},${y}) rotate(-2)`} opacity={opacity}>
+      <rect x={-w / 2} y={-30} width={w} height={60} rx={6} fill={ink.outline} transform="translate(5,6)" />
+      <rect x={-w / 2} y={-30} width={w} height={60} rx={6} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
+      <text x={0} y={14} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={38} letterSpacing={3} fill={color}>
+        {text}
+      </text>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/parts/Placeholder.tsx src/episodes/ep08/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/parts/Placeholder.tsx	2026-12-07 17:48:59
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
diff --color -ruN docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/timeline.ts src/episodes/ep08/timeline.ts
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep08/timeline.ts	2026-12-07 17:48:37
@@ -0,0 +1,139 @@
+import raw from "../../../episodes/ep08-pig-war/timeline.json";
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
+ *   for i in 01 .. 11; do ffmpeg -i public/ep08/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
+ * plus a -35dB:d=0.08 pass for trailing silence: no clip has any, so each last segment ends at the clip's end.
+ * Beat 4 is a single phrase with no internal pause.
+ *
+ * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
+ * phrase count kept equal to the caption's), or the captions drift off George's pauses
+ * and the scene cues (segLocal) land on the wrong words.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [
+    [0, 1.426], // In 1859,
+    [1.651, 4.277], // America and Britain almost went to war.
+    [4.841, 5.825], // Over a pig.
+  ],
+  2: [
+    [0, 1.354], // On San Juan Island,
+    [1.628, 3.187], // between Canada and Washington,
+    [3.632, 5.388], // both countries claimed the land.
+  ],
+  3: [
+    [0, 0.622], // One day,
+    [0.837, 4.659], // an American farmer found a British pig eating his potatoes.
+  ],
+  4: [
+    [0, 1.263], // So he shot it.
+  ],
+  5: [
+    [0, 1.433], // He offered ten dollars.
+    [1.884, 3.739], // The pig's owner wanted a hundred.
+  ],
+  6: [
+    [0, 0.548], // Soon,
+    [0.747, 2.929], // American soldiers landed on the island.
+    [3.468, 5.08], // The British sent warships.
+  ],
+  7: [
+    [0, 0.781], // Before long,
+    [1.066, 5.436], // hundreds of troops faced five warships and some two thousand men.
+  ],
+  8: [
+    [0, 2.495], // But the British admiral refused to fire.
+    [3.008, 5.303], // He wasn't starting a war over a pig.
+  ],
+  9: [
+    [0, 1.609], // So both sides stayed…
+    [2.201, 3.393], // for twelve years.
+    [3.858, 5.156], // And mostly got along,
+    [5.499, 7.288], // sharing holidays and sports.
+  ],
+  10: [
+    [0, 0.674], // In the end,
+    [0.907, 2.55], // the German Kaiser settled it.
+    [3.076, 4.703], // The islands went to America.
+  ],
+  11: [
+    [0, 1.798], // Total casualties of the Pig War?
+    [2.475, 3.211], // One pig.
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
--- docs/superpowers/sdd-ep08/snap/base3/package.json	2026-12-07 17:46:00
+++ package.json	2026-12-07 22:51:19
@@ -24,11 +24,14 @@
     "stills:ep05": "node scripts/render_beat_stills.mjs ep05",
     "stills:ep06": "node scripts/render_beat_stills.mjs ep06",
     "stills:ep07": "node scripts/render_beat_stills.mjs ep07",
+    "stills:ep08": "node scripts/render_beat_stills.mjs ep08",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-great-emu-war.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-eiffel-tower-con.mp4 --codec=h264",
     "render:ep03": "remotion render src/index.ts Ep03 out/ep03-dancing-plague.mp4 --codec=h264",
     "render:ep04": "remotion render src/index.ts Ep04 out/ep04-molasses-flood.mp4 --codec=h264",
-    "render:ep05": "remotion render src/index.ts Ep05 out/ep05-war-of-the-bucket.mp4 --codec=h264"
+    "render:ep05": "remotion render src/index.ts Ep05 out/ep05-war-of-the-bucket.mp4 --codec=h264",
+    "render:ep06": "remotion render src/index.ts Ep06 out/ep06-napoleon-rabbits.mp4 --codec=h264",
+    "render:ep07": "remotion render src/index.ts Ep07 out/ep07-london-beer-flood.mp4 --codec=h264"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",
```
