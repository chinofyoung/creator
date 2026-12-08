```diff
diff --color -ruN docs/superpowers/sdd-ep06/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/Root.tsx	2026-12-07 16:36:31
+++ src/Root.tsx	2026-12-07 16:42:50
@@ -19,6 +19,8 @@
 import { timeline as ep04Timeline } from "./episodes/ep04/timeline";
 import { Ep05 } from "./episodes/ep05/Ep05";
 import { timeline as ep05Timeline } from "./episodes/ep05/timeline";
+import { Ep06 } from "./episodes/ep06/Ep06";
+import { timeline as ep06Timeline } from "./episodes/ep06/timeline";
 
 export const RemotionRoot: React.FC = () => {
   return (
@@ -71,6 +73,14 @@
         fps={ep05Timeline.fps}
         width={ep05Timeline.width}
         height={ep05Timeline.height}
+      />
+      <Composition
+        id="Ep06"
+        component={Ep06}
+        durationInFrames={ep06Timeline.totalFrames}
+        fps={ep06Timeline.fps}
+        width={ep06Timeline.width}
+        height={ep06Timeline.height}
       />
     </>
   );
diff --color -ruN docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/Ep06.tsx src/episodes/ep06/Ep06.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/Ep06.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/Ep06.tsx	2026-12-07 16:39:08
@@ -0,0 +1,112 @@
+import React from "react";
+import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
+import { Captions, CaptionLine } from "../../kit/Captions";
+import { EndCard } from "../../kit/EndCard";
+import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
+import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Treaty } from "./scenes/Beat02Treaty";
+import { Beat03Berthier } from "./scenes/Beat03Berthier";
+import { Beat04Cages } from "./scenes/Beat04Cages";
+import { Beat05Charge } from "./scenes/Beat05Charge";
+import { Beat06Climb } from "./scenes/Beat06Climb";
+import { placeholderBeat } from "./scenes/parts/Placeholder";
+
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Treaty,
+  3: Beat03Berthier,
+  4: Beat04Cages,
+  5: Beat05Charge,
+  6: Beat06Climb,
+  7: placeholderBeat(7),
+  8: placeholderBeat(8),
+  9: placeholderBeat(9),
+  10: placeholderBeat(10),
+  11: placeholderBeat(11),
+};
+
+const SFX_VOLUME = 0.6;
+/** Ambient beds play quieter than the one-shots: the rabbit-swarm hop under beats 5 and 7. */
+const AMBIENT_VOLUME: Record<string, number> = { hop: 0.35 };
+/**
+ * Clips that would run past their beat: capped at the beat's end and faded out over the last
+ * FADE frames. Measured overruns: beat 5 hop +30, beat 7 hop +22, beat 8 carriage +41,
+ * beat 11 wahwah +14 frames.
+ */
+const CAPPED = ["hop", "carriage", "wahwah"];
+const FADE = 10;
+const keyOf = (file: string, keys: string[]) => keys.find((k) => file.includes(`/${k}.`));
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
+  const capped = keyOf(s.file, CAPPED);
+  // a per-entry `volume` in timeline.json wins over the defaults
+  const base = s.volume ?? (amb ? AMBIENT_VOLUME[amb] : SFX_VOLUME);
+  if (capped) {
+    const len = sectionEnd(s.atFrame) - s.atFrame;
+    const fade = Math.min(FADE, len);
+    return (
+      <Sequence from={s.atFrame} durationInFrames={len} layout="none">
+        <Audio src={staticFile(s.file)} volume={(f) => base * Math.max(0, Math.min(1, (len - f) / fade))} />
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
+/** Weird History Ep 6, "Napoleon's Rabbit Attack": one scene per timeline beat, voice, sfx, captions. */
+export const Ep06: React.FC = () => {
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
diff --color -ruN docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat01Hook.tsx src/episodes/ep06/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat01Hook.tsx	2026-12-07 16:44:40
@@ -0,0 +1,69 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { TitleCard } from "../../../kit/TitleCard";
+import { ink } from "../../../kit/palette";
+import { Napoleon } from "../../../kit/figures/Napoleon";
+import { Rabbit } from "../../../kit/figures/Rabbit";
+import { BeatProps, ramp, segLocal, sfxLocal } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Tufts } from "./parts/Meadow";
+
+const GROUND = 1330;
+const NAP_X = 430;
+const NAP_S = 1.95;
+
+/**
+ * Beat 1, the hook: "NAPOLEON WAS ATTACKED BY..." / "RABBITS" slams in over a navy sunburst.
+ * Below, Napoleon's silhouette stands hand-in-coat against a big mustard sun, and one small
+ * paper rabbit sits at his boot. On "By rabbits." the rabbit hops up beside the boot and turns smug.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const slam = sfxLocal(1, "slam", 2);
+  const byRabbits = segLocal(1, 2); // "By rabbits."
+  const shake = jolt(f, slam + 9, 16, 12);
+  const rise = interpolate(enter(f, 0, 14, 110), [0, 1], [380, 0]);
+  // the rabbit: sits with twitching ears, then one hop toward the boot and a smug look
+  const hopT = ramp(f, byRabbits - 6, byRabbits + 8);
+  const hopping = hopT > 0 && hopT < 1;
+  const rx = interpolate(hopT, [0, 1], [720, 600]);
+  const pose = hopping ? "hop" : hopT >= 1 ? "smug" : "sit";
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={NAP_X} cy={1000} rays={28} color={ink.navy} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-paper)" opacity={0.18} />
+          <g transform={`translate(0,${rise})`}>
+            {/* the big poster sun behind him */}
+            <circle cx={NAP_X + 10} cy={1000} r={300} fill={ink.outline} transform="translate(10,10)" />
+            <circle cx={NAP_X + 10} cy={1000} r={300} fill={ink.mustard} stroke={ink.outline} strokeWidth={8} />
+            <circle cx={NAP_X + 10} cy={1000} r={300} fill="url(#ht-brick)" opacity={0.28} />
+            <circle cx={NAP_X + 10} cy={1000} r={250} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.5} />
+            {/* a low grassy rise */}
+            <path d={`M-40,${GROUND + 20} Q300,${GROUND - 40} 540,${GROUND - 20} Q800,${GROUND - 4} 1120,${GROUND + 10} L1120,1960 L-40,1960Z`} fill={ink.khaki} stroke={ink.outline} strokeWidth={7} />
+            <path d={`M-40,${GROUND + 20} Q300,${GROUND - 40} 540,${GROUND - 20} Q800,${GROUND - 4} 1120,${GROUND + 10} L1120,1960 L-40,1960Z`} fill="url(#ht-navy)" opacity={0.2} />
+            <Tufts y0={GROUND + 10} y1={1560} n={26} seed={4} />
+            <g filter="url(#silhouette)">
+              <Napoleon x={NAP_X} y={GROUND - 22} scale={NAP_S} pose="handInCoat" facing="right" />
+            </g>
+            <Rabbit
+              x={rx}
+              y={GROUND - 16 - Math.sin(hopT * Math.PI) * 30}
+              scale={1.2}
+              facing="left"
+              pose={pose}
+              phase={hopping ? hopT : (f / 34) % 1}
+              tint="paper"
+            />
+          </g>
+        </Layer>
+      </PushIn>
+      <TitleCard ribbon="NAPOLEON WAS ATTACKED BY..." big="RABBITS" enterFrame={slam} y={250} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat02Treaty.tsx src/episodes/ep06/scenes/Beat02Treaty.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat02Treaty.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat02Treaty.tsx	2026-12-07 16:44:56
@@ -0,0 +1,80 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Napoleon } from "../../../kit/figures/Napoleon";
+import { Rabbit } from "../../../kit/figures/Rabbit";
+import { TreatyScroll } from "../../../kit/figures/HuntProps";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs, SkyBands, Sun } from "../../ep01/scenes/parts/Backdrop";
+import { Hills, Plain, Swoosh } from "../../ep05/scenes/parts/Italy";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+import { CampTable, Treeline, Tufts } from "./parts/Meadow";
+
+const HORIZON = 800;
+const GROUND = 1300;
+const NAP_X = 560;
+const NAP_S = 1.9;
+const TABLE_X = 250;
+const TABLE_Y = 1090;
+const RABBIT: [number, number] = [880, 930];
+
+/**
+ * Beat 2: "1807 · FRANCE". At a campaign table in a summer meadow, Napoleon signs the Treaty of
+ * Tilsit with a looping flourish, then on "and wanted to celebrate with a rabbit hunt" turns and
+ * points across the meadow, where a rabbit pops up out of the grass.
+ */
+export const Beat02Treaty: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(2, "stamp", 12);
+  const celebrate = segLocal(2, 1); // "and wanted to celebrate with a rabbit hunt."
+  const inT = enter(f, 0, 14, 120);
+  const signed = smooth(ramp(f, 14, 56));
+  const pointing = f >= celebrate + 2;
+  const popAt = celebrate + 20;
+  const pop = enter(f, popAt, 10, 220);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[520, 1100]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
+          <SkyBands y0={HORIZON - 420} y1={HORIZON} opacity={0.35} />
+          <Sun cx={800} cy={560} r={110} />
+          <rect x={0} y={HORIZON - 300} width={1080} height={300} fill="url(#ht-mustard)" opacity={0.3} />
+          <Hills y={HORIZON} seed={12} amp={34} fill={ink.khaki} />
+          <Treeline y={HORIZON + 4} seed={7} size={44} />
+          <Plain y={HORIZON} seed={21} />
+          <Tufts y0={HORIZON + 20} y1={1700} n={40} seed={9} />
+          {/* the rabbit in the meadow he points at */}
+          {f >= popAt && (
+            <g transform={`translate(0,${(1 - pop) * 50})`}>
+              <Rabbit x={RABBIT[0]} y={RABBIT[1]} scale={0.8} facing="left" pose="sit" phase={(f - popAt) / 26} tint="khaki" />
+            </g>
+          )}
+          {/* the tuft it pops out of */}
+          <path d={`M${RABBIT[0] - 70},${RABBIT[1] + 8} Q${RABBIT[0] - 40},${RABBIT[1] - 34} ${RABBIT[0] - 6},${RABBIT[1] + 2} Q${RABBIT[0] + 30},${RABBIT[1] - 40} ${RABBIT[0] + 66},${RABBIT[1] + 8}Z`} fill={ink.khaki} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+          <g transform={`translate(${interpolate(inT, [0, 1], [-560, 0])},0)`}>
+            <CampTable x={TABLE_X} y={TABLE_Y} w={320} h={210} />
+            <TreatyScroll x={TABLE_X} y={TABLE_Y - 34} scale={1.12} signed={signed} />
+            <Napoleon
+              x={NAP_X}
+              y={GROUND}
+              scale={NAP_S}
+              facing={pointing ? "right" : "left"}
+              pose={pointing ? "point" : "sign"}
+              expression={pointing ? "proud" : "smug"}
+            />
+            {pointing && (
+              <Swoosh x={NAP_X + 250} y={GROUND - 470} dir={1} n={3} len={50} opacity={ramp(f, celebrate + 2, celebrate + 8) * (1 - ramp(f, celebrate + 24, celebrate + 34))} />
+            )}
+          </g>
+        </Layer>
+      </PushIn>
+      <Layer>
+        <InkedStamp f={f} at={stampAt} text="1807 · FRANCE" x={475} y={300} color={ink.brick} size={64} rotateDeg={-3} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat03Berthier.tsx src/episodes/ep06/scenes/Beat03Berthier.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat03Berthier.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat03Berthier.tsx	2026-12-07 16:45:06
@@ -0,0 +1,91 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Berthier } from "../../../kit/figures/Berthier";
+import { RabbitCrate } from "../../../kit/figures/HuntProps";
+import { BeatProps, ramp, segLocal, sfxLocal } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs, SkyBands } from "../../ep01/scenes/parts/Backdrop";
+import { Hills, Plain } from "../../ep05/scenes/parts/Italy";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+import { NameTag, Treeline, Tufts } from "./parts/Meadow";
+
+const HORIZON = 760;
+const GROUND = 1300;
+const B_X = 230;
+const B_S = 2.0;
+const CS = 0.72; // front crate scale (~144 x 122 px)
+const ROW = 122;
+
+/** The front stack, bottom row first: [x, ground y, drop-in frame offset]. */
+const FRONT: [number, number, number][] = [
+  [590, GROUND, 0],
+  [738, GROUND, 4],
+  [886, GROUND, 8],
+  [664, GROUND - ROW, 12],
+  [812, GROUND - ROW, 16],
+  [738, GROUND - 2 * ROW, 20],
+];
+
+/** Far stacks receding to the horizon: rows of [y, scale, count, x0, step]. */
+const FAR: [number, number, number, number, number][] = [
+  [HORIZON + 30, 0.17, 15, 420, 38],
+  [HORIZON + 70, 0.22, 12, 400, 50],
+  [HORIZON + 125, 0.29, 9, 390, 66],
+  [HORIZON + 195, 0.37, 7, 380, 84],
+];
+
+/**
+ * Beat 3: Berthier, plumed hat and clipboard, ticks down his list beside a pyramid of rabbit
+ * crates, ears poking out of every lid. His name tag pops on "Berthier". On "Some say three
+ * thousand rabbits..." row after row of far crates drops in to the horizon and "~3,000?" stamps.
+ */
+export const Beat03Berthier: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(3, "stamp", 108);
+  const name = segLocal(3, 1); // "Berthier,"
+  const some = segLocal(3, 3); // "Some say three thousand rabbits..."
+  const inT = enter(f, 0, 14, 120);
+  const ticks = Math.min(5, Math.floor(ramp(f, 10, durationInFrames - 20) * 6));
+  const frontDrop = (at: number) => {
+    const p = enter(f, 4 + at, 11, 200);
+    return { y: interpolate(p, [0, 1], [-900, 0]), show: f >= 4 + at };
+  };
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[600, 1150]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
+          <SkyBands y0={HORIZON - 420} y1={HORIZON} opacity={0.35} />
+          <rect x={0} y={HORIZON - 280} width={1080} height={280} fill="url(#ht-mustard)" opacity={0.3} />
+          <Hills y={HORIZON} seed={31} amp={30} />
+          <Treeline y={HORIZON + 2} seed={15} size={36} x0={-60} x1={380} />
+          <Plain y={HORIZON} seed={27} />
+          <Tufts y0={HORIZON + 30} y1={1700} n={34} seed={13} />
+          {/* far crates: row after row drops in on "Some say three thousand" */}
+          {FAR.map(([y, s, n, x0, step], row) =>
+            Array.from({ length: n }, (_, i) => {
+              const at = some + row * 6 + i * 2;
+              if (f < at) return null;
+              const p = enter(f, at, 11, 220);
+              return <RabbitCrate key={`${row}-${i}`} x={x0 + i * step + (row % 2) * step * 0.5} y={y - (1 - p) * 300} scale={s} />;
+            }),
+          )}
+          {FRONT.map(([x, y, at], i) => {
+            const d = frontDrop(at);
+            return d.show ? <RabbitCrate key={i} x={x} y={y + d.y} scale={CS} /> : null;
+          })}
+          <g transform={`translate(${interpolate(inT, [0, 1], [-420, 0])},0)`}>
+            <Berthier x={B_X} y={GROUND} scale={B_S} facing="right" pose="tick" phase={(f / 16) % 1} ticks={ticks} />
+          </g>
+          <NameTag f={f} at={name} x={300} y={560} title="BERTHIER" sub="CHIEF OF STAFF" rotateDeg={-3} />
+        </Layer>
+      </PushIn>
+      <Layer>
+        <InkedStamp f={f} at={stampAt} text="~3,000?" x={640} y={330} color={ink.brick} size={110} rotateDeg={6} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat04Cages.tsx src/episodes/ep06/scenes/Beat04Cages.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat04Cages.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat04Cages.tsx	2026-12-07 16:46:59
@@ -0,0 +1,68 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Napoleon } from "../../../kit/figures/Napoleon";
+import { Hunter } from "../../../kit/figures/Hunter";
+import { RabbitCrate } from "../../../kit/figures/HuntProps";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs, SkyBands, Sun } from "../../ep01/scenes/parts/Backdrop";
+import { Hills, Plain } from "../../ep05/scenes/parts/Italy";
+import { Notes, Treeline, Tufts } from "./parts/Meadow";
+
+const HORIZON = 640;
+const CRATE_Y = 1250;
+const CRATE_S = 0.78;
+const B4_CRATES = [560, 725, 890];
+const HUNTER_Y = 905;
+const HUNTERS: [number, 0 | 1 | 2][] = [
+  [330, 0],
+  [450, 1],
+  [570, 2],
+  [690, 0],
+  [810, 1],
+  [930, 2],
+];
+const NAP: [number, number, number] = [235, 1300, 1.5];
+
+/**
+ * Beat 4: the hunt is set. Three rabbit crates in the foreground; behind, the hunters stand in line,
+ * muskets shouldered (muzzles up, never levelled), and on "The hunters got ready." snap to attention. Napoleon
+ * stands proudly at the front, hand in coat. The crate doors drop open one after another on the
+ * cages sfx; the hunting-horn fanfare sends notes floating up.
+ */
+export const Beat04Cages: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const cages = sfxLocal(4, "cages", 3);
+  const fanfare = sfxLocal(4, "fanfare", 18);
+  const ready = segLocal(4, 1); // "The hunters got ready."
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[520, 1150]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
+          <SkyBands y0={HORIZON - 420} y1={HORIZON} opacity={0.35} />
+          <rect x={0} y={HORIZON - 280} width={1080} height={280} fill="url(#ht-mustard)" opacity={0.3} />
+          <Sun cx={790} cy={400} r={105} />
+          <Hills y={HORIZON} seed={41} amp={36} />
+          <Treeline y={HORIZON + 2} seed={23} size={40} />
+          <Plain y={HORIZON} seed={33} />
+          <Tufts y0={HORIZON + 30} y1={1700} n={36} seed={17} />
+          {HUNTERS.map(([x, v], i) => {
+            // muskets stay shouldered throughout; on "got ready" each man snaps to attention down the line
+            const t = (f - ready - 2 - i * 2) / 7;
+            const snap = t > 0 && t < 1 ? Math.sin(t * Math.PI) * 14 : 0;
+            return <Hunter key={i} x={x} y={HUNTER_Y - snap} scale={0.85} facing="left" pose="shoulder" variant={v} />;
+          })}
+          {B4_CRATES.map((x, i) => {
+            const open = smooth(ramp(f, cages + i * 4, cages + i * 4 + 9));
+            return <RabbitCrate key={i} x={x} y={CRATE_Y} scale={CRATE_S} open={open} />;
+          })}
+          <Notes f={f} at={fanfare} x={930} y={HUNTER_Y - 250} n={5} dir={-1} />
+          <Napoleon x={NAP[0]} y={NAP[1]} scale={NAP[2] * (0.98 + 0.02 * enter(f, 0, 14, 120))} facing="right" pose="handInCoat" expression="proud" />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat05Charge.tsx src/episodes/ep06/scenes/Beat05Charge.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat05Charge.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat05Charge.tsx	2026-12-07 16:46:25
@@ -0,0 +1,87 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Napoleon } from "../../../kit/figures/Napoleon";
+import { RabbitCrate } from "../../../kit/figures/HuntProps";
+import { BeatProps, segLocal } from "../timeline";
+import { jolt, Layer, PushIn, SkyDefs, SkyBands } from "../../ep01/scenes/parts/Backdrop";
+import { Hills, Plain } from "../../ep05/scenes/parts/Italy";
+import { ChargeSpec, chargeRabbits, RabbitList } from "./parts/Charge";
+import { Treeline, Tufts } from "./parts/Meadow";
+
+const HORIZON = 560;
+const CRATE_Y = 730;
+const CRATE_S = 0.5;
+const CRATES = [470, 585, 700, 815, 930];
+const DOORS: [number, number][] = CRATES.map((x) => [x, CRATE_Y + 6]);
+const NAP: [number, number, number] = [240, 1300, 1.5];
+
+const PERSPECTIVE = { yFar: CRATE_Y, yNear: 1380, sFar: 0.26, sNear: 1.05 };
+
+/**
+ * Beat 5: the rabbits come out of the crates... and sit there, ears twitching ("didn't run away").
+ * Then on "They ran straight at Napoleon." the whole crowd turns and charges at him and at the
+ * camera, a growing tide (loiterers plus a fresh stream still pouring from the crates). Napoleon,
+ * hand in coat in the foreground, keeps the pose but his face drops to shock. No rabbit is touched.
+ */
+export const Beat05Charge: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const charge = segLocal(5, 1); // "They ran straight at Napoleon."
+  const loiterers: ChargeSpec = {
+    doors: DOORS,
+    count: 70,
+    seed: 51,
+    emerge: [0, 44],
+    loiter: [400, 1010, CRATE_Y + 20, CRATE_Y + 190],
+    charge: [charge - 4, charge + 18],
+    target: [-160, 640, 1320, 1900],
+    dur: [34, 50],
+    ...PERSPECTIVE,
+  };
+  const stream: ChargeSpec = {
+    doors: DOORS,
+    count: 110,
+    seed: 52,
+    emerge: [charge - 2, durationInFrames + 30],
+    charge: [charge - 2, durationInFrames],
+    target: [-200, 720, 1320, 1950],
+    dur: [36, 54],
+    ...PERSPECTIVE,
+  };
+  const rabbits = [...chargeRabbits(loiterers, f), ...chargeRabbits(stream, f)].sort((a, b) => a.y - b.y);
+  const behind = rabbits.filter((r) => r.y <= NAP[1]);
+  const front = rabbits.filter((r) => r.y > NAP[1]);
+  const shocked = f >= charge + 8;
+  const shake = jolt(f, charge + 8, 8, 10);
+  const tremble = shocked ? Math.sin(f * 2.4) * 2 : 0;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[420, 1250]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
+          <SkyBands y0={HORIZON - 420} y1={HORIZON} opacity={0.35} />
+          <rect x={0} y={HORIZON - 280} width={1080} height={280} fill="url(#ht-mustard)" opacity={0.3} />
+          <Hills y={HORIZON} seed={41} amp={36} />
+          <Treeline y={HORIZON + 2} seed={23} size={34} />
+          <Plain y={HORIZON} seed={33} />
+          <Tufts y0={HORIZON + 30} y1={1700} n={36} seed={17} />
+          {CRATES.map((x, i) => (
+            <RabbitCrate key={i} x={x} y={CRATE_Y} scale={CRATE_S} open={1} rabbits={false} />
+          ))}
+          <RabbitList items={behind} />
+          <Napoleon
+            x={NAP[0] + tremble}
+            y={NAP[1]}
+            scale={NAP[2]}
+            facing="right"
+            pose="handInCoat"
+            expression={shocked ? "shocked" : "proud"}
+          />
+          <RabbitList items={front} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat06Climb.tsx src/episodes/ep06/scenes/Beat06Climb.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat06Climb.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat06Climb.tsx	2026-12-07 16:45:21
@@ -0,0 +1,120 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Napoleon } from "../../../kit/figures/Napoleon";
+import { Rabbit, RabbitSwarm } from "../../../kit/figures/Rabbit";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Plain } from "../../ep05/scenes/parts/Italy";
+import { Tufts } from "./parts/Meadow";
+
+const HORIZON = 1060;
+const GROUND = 1330;
+const NX = 470;
+const NS = 2.45;
+/**
+ * Where the kit's hatRabbit sits in the hand-in-coat pose, Napoleon-local: (-8, BICORNE_TOP + 7) in head
+ * space, through the hat lift (-9), the head's 1.12 scale and -4° tilt, the body's -2° lean about the hip
+ * and the UP shift. The rabbit is then 0.7 × 1.12 of Napoleon's scale, tilted -6°.
+ */
+const HAT_SEAT: [number, number] = [-21, -336];
+const HAT_RABBIT_S = 0.7 * 1.12 * 2.45;
+/** Napoleon-local → screen. */
+const at = (lx: number, ly: number): [number, number] => [NX + lx * NS, GROUND + ly * NS];
+
+/** Climbers: [local x, local y start, local y end, start frame offset from "up his legs", facing, tint]. */
+const CLIMBERS: [number, number, number, number, "left" | "right", "khaki" | "paper"][] = [
+  [-44, -30, -150, -24, "right", "khaki"],
+  [50, -16, -118, -10, "left", "paper"],
+  [-18, -4, -66, 4, "right", "paper"],
+  [30, -2, -44, 14, "left", "khaki"],
+];
+
+/** Boot-hoppers: [start frame, arc height px, tint]. They hop right → left over the boots. */
+const HOPPERS: [number, number, "khaki" | "paper"][] = [
+  [0, 210, "khaki"],
+  [13, 250, "paper"],
+  [27, 190, "khaki"],
+  [41, 240, "khaki"],
+  [55, 220, "paper"],
+  [69, 200, "khaki"],
+  [83, 260, "paper"],
+  [97, 230, "khaki"],
+];
+const HOP_LEN = 26;
+
+/**
+ * Beat 6: close on Napoleon, frozen mid-pose (hand in coat) and aghast. Rabbits flood past his
+ * boots, hop clean over them, and on "up his legs" start climbing his greatcoat; one bounds up
+ * from his shoulder to sit smugly on the bicorne. Nobody gets hurt: they just climb.
+ */
+export const Beat06Climb: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const legs = segLocal(6, 1); // "hopping over boots and up his legs."
+  const tremble = Math.sin(f * 2.2) * 2.5;
+  // the hat rabbit: a leap from the right shoulder to the crown, then it rides the hat (hatRabbit)
+  const leapAt = legs + 30;
+  const leapT = ramp(f, leapAt, leapAt + 12);
+  const onHat = f >= leapAt + 12;
+  const sh = at(52, -228);
+  const seat = at(HAT_SEAT[0], HAT_SEAT[1]);
+  const flow = (f / 30) * 0.32;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[NX, 1000]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
+          <g opacity={0.35}>
+            <Sunburst cx={NX} cy={720} rays={26} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f, -1) * 3} />
+          </g>
+          <rect x={0} y={HORIZON - 300} width={1080} height={300} fill="url(#ht-mustard)" opacity={0.35} />
+          <Plain y={HORIZON} seed={61} />
+          <Tufts y0={HORIZON + 30} y1={1800} n={30} seed={19} />
+          {/* the far tide behind him */}
+          <RabbitSwarm x={540} y={GROUND - 90} width={1500} depth={200} count={90} progress={flow * 0.8} seed={61} facing="left" rabbitScale={0.62} />
+          <RabbitSwarm x={540} y={GROUND - 10} width={1400} depth={60} count={26} progress={flow} seed={62} facing="left" rabbitScale={0.85} />
+          <Napoleon x={NX + tremble} y={GROUND} scale={NS} facing="right" pose="handInCoat" expression="shocked" />
+          {/* climbers on the boots and greatcoat */}
+          {CLIMBERS.map(([lx, y0, y1, off, facing, tint], i) => {
+            const start = legs + off;
+            if (f < start) return null;
+            const t = smooth(ramp(f, start, start + 70));
+            const [x, y] = at(lx, y0 + (y1 - y0) * t);
+            return <Rabbit key={i} x={x + tremble} y={y} scale={1.0} facing={facing} pose="climb" phase={(f - start) / 10} tint={tint} />;
+          })}
+          {/* the hat rabbit: drawn here in screen space rather than with Napoleon's hatRabbit prop
+              (the nested kit rabbit's outlines over-thicken at close-up scale) */}
+          {onHat && (
+            <g transform={`translate(${tremble},0) rotate(-6 ${seat[0]} ${seat[1]})`}>
+              <Rabbit x={seat[0]} y={seat[1]} scale={HAT_RABBIT_S} facing="right" pose="smug" phase={(f - leapAt) / 30} tint="paper" />
+            </g>
+          )}
+          {leapT > 0 && !onHat && (
+            <Rabbit
+              x={sh[0] + (seat[0] - sh[0]) * leapT}
+              y={sh[1] + (seat[1] - sh[1]) * leapT - Math.sin(leapT * Math.PI) * 120}
+              scale={HAT_RABBIT_S}
+              facing="left"
+              pose="hop"
+              phase={0.2 + leapT * 0.6}
+              tint="paper"
+            />
+          )}
+          {/* boot-hoppers: big foreground rabbits bounding over his boots */}
+          {HOPPERS.map(([s0, h, tint], i) => {
+            const t = (f - s0) / HOP_LEN;
+            if (t < 0 || t > 1) return null;
+            const x = 900 - t * 860;
+            const arc = Math.sin(t * Math.PI) * h;
+            return <Rabbit key={i} x={x} y={GROUND + 30 - arc} scale={1.05} facing="left" pose="hop" phase={0.15 + t * 0.7} tint={tint} />;
+          })}
+          {/* the near tide, in front */}
+          <RabbitSwarm x={540} y={GROUND + 190} width={1400} depth={90} count={22} progress={flow * 1.15} seed={63} facing="left" rabbitScale={1.15} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/parts/Charge.tsx src/episodes/ep06/scenes/parts/Charge.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/parts/Charge.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/parts/Charge.tsx	2026-12-07 16:40:23
@@ -0,0 +1,97 @@
+import React from "react";
+import { Rabbit, RabbitPose, RabbitTint } from "../../../../kit/figures/Rabbit";
+import { rng } from "../../../ep01/scenes/parts/Backdrop";
+
+/**
+ * A perspective rabbit charge: rabbits pop out of crate doors far away, may loiter (sit, ears
+ * twitching) and then hop and run toward the viewer, growing as they come. Pure geometry, no
+ * contact: rabbits only ever hop, sit and run. Back-to-front sorted.
+ */
+
+export type ChargeRabbit = { key: number; x: number; y: number; s: number; facing: "left" | "right"; pose: RabbitPose; phase: number; tint: RabbitTint };
+
+export type ChargeSpec = {
+  /** Crate doors (screen points on the ground) the rabbits come out of. */
+  doors: [number, number][];
+  count: number;
+  seed: number;
+  /** Beat-local frame window over which rabbits emerge. */
+  emerge: [number, number];
+  /** Where the loiterers sit (a band around the doors): [x0, x1, y0, y1]. Omit: no loitering. */
+  loiter?: [number, number, number, number];
+  /** Beat-local frame window over which they set off in the charge. */
+  charge: [number, number];
+  /** Target band the charge heads for: [x0, x1, y0, y1] (put y beyond the frame to run them out). */
+  target: [number, number, number, number];
+  /** Charge duration range in frames. */
+  dur?: [number, number];
+  /** Perspective: rabbit scale at y = yFar and at y = yNear. */
+  yFar: number;
+  yNear: number;
+  sFar: number;
+  sNear: number;
+};
+
+const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
+
+export const chargeRabbits = (spec: ChargeSpec, f: number): ChargeRabbit[] => {
+  const r = rng(spec.seed * 7919 + 3);
+  const [d0, d1] = spec.dur ?? [36, 52];
+  const out: ChargeRabbit[] = [];
+  for (let i = 0; i < spec.count; i++) {
+    const door = spec.doors[Math.floor(r() * spec.doors.length) % spec.doors.length];
+    const emergeAt = lerp(spec.emerge[0], spec.emerge[1], (i + r()) / spec.count);
+    const lo = spec.loiter;
+    const loiter: [number, number] = lo ? [lerp(lo[0], lo[1], r()), lerp(lo[2], lo[3], r())] : door;
+    const chargeAt = Math.max(emergeAt + (lo ? 12 : 0), lerp(spec.charge[0], spec.charge[1], r()));
+    const tgt: [number, number] = [lerp(spec.target[0], spec.target[1], r()), lerp(spec.target[2], spec.target[3], r())];
+    const D = lerp(d0, d1, r());
+    const run = r() < 0.35;
+    const tint: RabbitTint = r() < 0.7 ? "khaki" : "paper";
+    const off = r();
+    const jit = 0.9 + r() * 0.2;
+    if (f < emergeAt) continue;
+    let x: number;
+    let y: number;
+    let pose: RabbitPose;
+    let phase: number;
+    let dirX: number;
+    const E = lo ? 12 : 0;
+    if (f < emergeAt + E) {
+      const t = (f - emergeAt) / E;
+      x = lerp(door[0], loiter[0], t);
+      y = lerp(door[1], loiter[1], t);
+      pose = "hop";
+      phase = t % 1;
+      dirX = loiter[0] - door[0];
+    } else if (f < chargeAt) {
+      x = loiter[0];
+      y = loiter[1];
+      pose = "sit";
+      phase = ((f + off * 40) / 40) % 1;
+      dirX = tgt[0] - loiter[0];
+    } else {
+      const u = (f - chargeAt) / D;
+      if (u > 1) continue;
+      const e = Math.pow(u, 1.5);
+      x = lerp(loiter[0], tgt[0], e);
+      y = lerp(loiter[1], tgt[1], e);
+      pose = run ? "run" : "hop";
+      phase = ((f - chargeAt) / (run ? 9 : 12) + off) % 1;
+      dirX = tgt[0] - loiter[0];
+    }
+    const depth = (y - spec.yFar) / (spec.yNear - spec.yFar);
+    const s = lerp(spec.sFar, spec.sNear, Math.max(0, Math.min(1.25, depth))) * jit;
+    out.push({ key: i, x, y, s, facing: dirX < 0 ? "left" : "right", pose, phase, tint });
+  }
+  return out.sort((a, b) => a.y - b.y);
+};
+
+/** Draws a list of charge rabbits (lite below `liteBelow` scale). */
+export const RabbitList: React.FC<{ items: ChargeRabbit[]; liteBelow?: number }> = ({ items, liteBelow = 0.45 }) => (
+  <g>
+    {items.map((b) => (
+      <Rabbit key={b.key} x={b.x} y={b.y} scale={b.s} facing={b.facing} pose={b.pose} phase={b.phase} tint={b.tint} lite={b.s < liteBelow} />
+    ))}
+  </g>
+);
diff --color -ruN docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/parts/Meadow.tsx src/episodes/ep06/scenes/parts/Meadow.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/parts/Meadow.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/parts/Meadow.tsx	2026-12-07 16:39:48
@@ -0,0 +1,142 @@
+import React from "react";
+import { spring } from "remotion";
+import { bodyFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { rng, W } from "../../../ep01/scenes/parts/Backdrop";
+
+/** A row of round inked trees along the horizon (poster blobs, navy2 with a navy halftone). */
+export const Treeline: React.FC<{ y: number; seed?: number; x0?: number; x1?: number; size?: number; fill?: string }> = ({
+  y,
+  seed = 3,
+  x0 = -60,
+  x1 = W + 60,
+  size = 60,
+  fill = ink.navy2,
+}) => {
+  const r = rng(seed);
+  const trees: React.ReactNode[] = [];
+  for (let x = x0, i = 0; x < x1; i++) {
+    const s = size * (0.7 + r() * 0.6);
+    const tall = r() < 0.35;
+    const cy = y - s * (tall ? 1.3 : 0.85);
+    trees.push(
+      <g key={i}>
+        <path d={`M${x},${y} L${x},${cy}`} stroke={ink.outline} strokeWidth={6} />
+        {tall ? (
+          <ellipse cx={x} cy={cy} rx={s * 0.55} ry={s * 1.05} fill={fill} stroke={ink.outline} strokeWidth={5} />
+        ) : (
+          <circle cx={x} cy={cy} r={s * 0.8} fill={fill} stroke={ink.outline} strokeWidth={5} />
+        )}
+        <circle cx={x - s * 0.15} cy={cy - s * 0.1} r={s * 0.55} fill="url(#ht-navy)" opacity={0.6} />
+      </g>,
+    );
+    x += s * (0.9 + r() * 0.7);
+  }
+  return <g>{trees}</g>;
+};
+
+/** Grass tufts scattered over a ground band [y0, y1], bigger toward the viewer. */
+export const Tufts: React.FC<{ y0: number; y1: number; n?: number; seed?: number; color?: string; sway?: number }> = ({
+  y0,
+  y1,
+  n = 30,
+  seed = 5,
+  color = ink.outline,
+  sway = 0,
+}) => {
+  const r = rng(seed);
+  return (
+    <g>
+      {Array.from({ length: n }, (_, i) => {
+        const t = Math.pow(r(), 0.8);
+        const y = y0 + t * (y1 - y0);
+        const x = r() * W;
+        const h = 10 + t * 30;
+        const sw = sway * (0.5 + r());
+        return (
+          <path
+            key={i}
+            d={`M${x - h * 0.5},${y} Q${x - h * 0.4 + sw},${y - h * 0.6} ${x - h * 0.6 + sw},${y - h} M${x},${y} Q${x + sw},${y - h * 0.8} ${x + sw * 1.3},${y - h * 1.3} M${x + h * 0.5},${y} Q${x + h * 0.4 + sw},${y - h * 0.6} ${x + h * 0.7 + sw},${y - h * 0.9}`}
+            fill="none"
+            stroke={color}
+            strokeWidth={2 + t * 3}
+            strokeLinecap="round"
+            opacity={0.55}
+          />
+        );
+      })}
+    </g>
+  );
+};
+
+/** A campaign table with a brick cloth, seen from the front. Top centre at (x, y). */
+export const CampTable: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 360, h = 190 }) => (
+  <g>
+    <path d={`M${x - w / 2 + 30},${y} L${x - w / 2 + 40},${y + h} M${x + w / 2 - 30},${y} L${x + w / 2 - 40},${y + h}`} stroke={ink.outline} strokeWidth={14} strokeLinecap="round" />
+    <rect x={x - w / 2 + 6} y={y - 24} width={w} height={34} rx={4} fill={ink.outline} />
+    <path d={`M${x - w / 2},${y - 30} L${x + w / 2},${y - 30} L${x + w / 2 + 6},${y + 70} L${x - w / 2 - 6},${y + 70}Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+    <path d={`M${x - w / 2},${y - 30} L${x + w / 2},${y - 30} L${x + w / 2 + 6},${y + 70} L${x - w / 2 - 6},${y + 70}Z`} fill="url(#ht-navy)" opacity={0.25} />
+    <path d={`M${x - w / 2 - 4},${y + 52} L${x + w / 2 + 4},${y + 52}`} stroke={ink.mustard} strokeWidth={6} />
+    {/* fringe */}
+    {Array.from({ length: Math.floor(w / 22) }, (_, i) => {
+      const fx = x - w / 2 + 8 + i * 22;
+      return <path key={i} d={`M${fx},${y + 70} L${fx},${y + 82}`} stroke={ink.mustard} strokeWidth={5} strokeLinecap="round" />;
+    })}
+  </g>
+);
+
+/** A small Oswald name label on an inked paper plate that pops in at `at` (beat-local). */
+export const NameTag: React.FC<{ f: number; at: number; x: number; y: number; title: string; sub?: string; rotateDeg?: number }> = ({
+  f,
+  at,
+  x,
+  y,
+  title,
+  sub,
+  rotateDeg = -3,
+}) => {
+  const t = f - at;
+  if (t < 0) return null;
+  const p = spring({ frame: t, fps: 30, config: { damping: 11, stiffness: 200, mass: 0.6 } });
+  const w = Math.max(title.length * 34, (sub?.length ?? 0) * 19) + 60;
+  const h = sub ? 118 : 80;
+  return (
+    <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${p})`}>
+      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={ink.outline} transform="translate(7,8)" />
+      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+      <text x={0} y={sub ? -4 : 20} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={56} letterSpacing={3} fill={ink.navy}>
+        {title}
+      </text>
+      {sub && (
+        <text x={0} y={40} textAnchor="middle" fontFamily={bodyFont} fontWeight={500} fontSize={30} letterSpacing={4} fill={ink.brick}>
+          {sub}
+        </text>
+      )}
+    </g>
+  );
+};
+
+/** Little inked music notes rising and drifting from (x, y) from `at` on (the hunting-horn fanfare). */
+export const Notes: React.FC<{ f: number; at: number; x: number; y: number; n?: number; dir?: 1 | -1 }> = ({ f, at, x, y, n = 4, dir = 1 }) => {
+  const t = f - at;
+  if (t < 0) return null;
+  return (
+    <g>
+      {Array.from({ length: n }, (_, i) => {
+        const tt = t - i * 7;
+        if (tt < 0 || tt > 50) return null;
+        const k = tt / 50;
+        const nx = x + dir * (30 + tt * 2.6) + Math.sin(tt / 5 + i) * 10;
+        const ny = y - tt * 3.2 - i * 6;
+        const op = k < 0.8 ? 1 : (1 - k) / 0.2;
+        const s = 1 + (i % 2) * 0.2;
+        return (
+          <g key={i} opacity={op} transform={`translate(${nx},${ny}) scale(${s}) rotate(${-10 + i * 8})`}>
+            <ellipse cx={0} cy={0} rx={11} ry={8} fill={ink.outline} transform="rotate(-20)" />
+            <path d="M9,-2 L9,-44 Q20,-38 24,-26" fill="none" stroke={ink.outline} strokeWidth={5} strokeLinecap="round" />
+          </g>
+        );
+      })}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/parts/Placeholder.tsx src/episodes/ep06/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/parts/Placeholder.tsx	2026-12-07 16:39:18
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
diff --color -ruN docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/timeline.ts src/episodes/ep06/timeline.ts
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep06/timeline.ts	2026-12-07 16:38:52
@@ -0,0 +1,134 @@
+import raw from "../../../episodes/ep06-napoleon-rabbits/timeline.json";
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
+ *   for i in 01 .. 11; do ffmpeg -i public/ep06/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
+ * Beat 3 has four phrases but only one -35dB pause (before "Some say"); its first run was split
+ * with a finer pass (noise=-30dB:d=0.08: gaps at 1.119–1.313 and 1.896–1.996).
+ * Beat 11's last phrase holds a 0.19 s dip between "by" and "bunnies" (3.682–3.869), merged.
+ * Beat 7 has 0.25 s of trailing silence (3.300–3.555); the segment ends at 3.300.
+ *
+ * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
+ * phrase count kept equal to the caption's), or the captions drift off George's pauses
+ * and the scene cues (segLocal) land on the wrong words.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [
+    [0, 1.245], // In 1807,
+    [1.504, 3.374], // Napoleon Bonaparte was attacked.
+    [3.968, 4.954], // By rabbits.
+  ],
+  2: [
+    [0, 2.097], // He'd just signed a big peace treaty,
+    [2.302, 4.53], // and wanted to celebrate with a rabbit hunt.
+  ],
+  3: [
+    [0, 1.119], // His chief of staff,
+    [1.313, 1.896], // Berthier,
+    [1.996, 2.606], // set it up.
+    [3.219, 6.198], // Some say three thousand rabbits were rounded up.
+  ],
+  4: [
+    [0, 1.174], // The cages opened.
+    [1.696, 3.042], // The hunters got ready.
+  ],
+  5: [
+    [0, 1.742], // But the rabbits didn't run away.
+    [2.22, 4.043], // They ran straight at Napoleon.
+  ],
+  6: [
+    [0, 0.891], // Hundreds of them,
+    [1.27, 3.428], // hopping over boots and up his legs.
+  ],
+  7: [
+    [0, 1.464], // The men swung whips.
+    [1.914, 3.3], // The rabbits kept coming.
+  ],
+  8: [
+    [0, 1.96], // The Emperor of France retreated…
+    [2.321, 3.231], // to his carriage.
+  ],
+  9: [
+    [0, 0.609], // The problem?
+    [1.154, 3.824], // Berthier had bought tame rabbits from farmers.
+    [4.344, 6.071], // They thought Napoleon had food.
+  ],
+  10: [
+    [0, 0.585], // At least,
+    [0.812, 3.329], // that's how one general told it in his memoirs.
+  ],
+  11: [
+    [0, 1.681], // Europe's greatest general.
+    [2.291, 2.946], // Defeated…
+    [3.493, 4.5], // by bunnies.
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
--- docs/superpowers/sdd-ep06/snap/base3/package.json	2026-12-07 16:36:31
+++ package.json	2026-12-07 16:42:50
@@ -20,10 +20,12 @@
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
     "stills:ep04": "node scripts/render_beat_stills.mjs ep04",
     "stills:ep05": "node scripts/render_beat_stills.mjs ep05",
+    "stills:ep06": "node scripts/render_beat_stills.mjs ep06",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-great-emu-war.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-eiffel-tower-con.mp4 --codec=h264",
     "render:ep03": "remotion render src/index.ts Ep03 out/ep03-dancing-plague.mp4 --codec=h264",
-    "render:ep04": "remotion render src/index.ts Ep04 out/ep04-molasses-flood.mp4 --codec=h264"
+    "render:ep04": "remotion render src/index.ts Ep04 out/ep04-molasses-flood.mp4 --codec=h264",
+    "render:ep05": "remotion render src/index.ts Ep05 out/ep05-war-of-the-bucket.mp4 --codec=h264"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",
```
