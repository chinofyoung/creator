# Task 3 review package (diff vs snap/base3)
```diff
diff --color -ruN docs/superpowers/sdd-ep04/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/Root.tsx	2026-12-07 14:54:06
+++ src/Root.tsx	2026-12-07 14:56:47
@@ -12,6 +12,8 @@
 import { timeline as ep02Timeline } from "./episodes/ep02/timeline";
 import { Ep03 } from "./episodes/ep03/Ep03";
 import { timeline as ep03Timeline } from "./episodes/ep03/timeline";
+import { Ep04 } from "./episodes/ep04/Ep04";
+import { timeline as ep04Timeline } from "./episodes/ep04/timeline";
 
 export const RemotionRoot: React.FC = () => {
   return (
@@ -45,6 +47,14 @@
         fps={ep03Timeline.fps}
         width={ep03Timeline.width}
         height={ep03Timeline.height}
+      />
+      <Composition
+        id="Ep04"
+        component={Ep04}
+        durationInFrames={ep04Timeline.totalFrames}
+        fps={ep04Timeline.fps}
+        width={ep04Timeline.width}
+        height={ep04Timeline.height}
       />
     </>
   );
diff --color -ruN docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/Ep04.tsx src/episodes/ep04/Ep04.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/Ep04.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/Ep04.tsx	2026-12-07 14:56:47
@@ -0,0 +1,96 @@
+import React from "react";
+import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
+import { Captions, CaptionLine } from "../../kit/Captions";
+import { EndCard } from "../../kit/EndCard";
+import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
+import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Tank } from "./scenes/Beat02Tank";
+import { Beat03Paint } from "./scenes/Beat03Paint";
+import { Beat04Burst } from "./scenes/Beat04Burst";
+import { Beat05Wave } from "./scenes/Beat05Wave";
+import { Beat06Crush } from "./scenes/Beat06Crush";
+import { placeholderBeat } from "./scenes/parts/Placeholder";
+
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Tank,
+  3: Beat03Paint,
+  4: Beat04Burst,
+  5: Beat05Wave,
+  6: Beat06Crush,
+  7: placeholderBeat(7),
+  8: placeholderBeat(8),
+  9: placeholderBeat(9),
+  10: placeholderBeat(10),
+  11: placeholderBeat(11),
+};
+
+const SFX_VOLUME = 0.6;
+/**
+ * Ambient beds play quieter than the one-shots and never run past the end of their beat:
+ * the wave roar sits under George in beat 5; the winter wind is barely there.
+ */
+const AMBIENT_VOLUME: Record<string, number> = { wave: 0.8, wind: 0.2 };
+const ambientKey = (file: string) => Object.keys(AMBIENT_VOLUME).find((k) => file.includes(`/${k}.`));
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
+  const amb = ambientKey(s.file);
+  return (
+    <Sequence from={s.atFrame} durationInFrames={amb ? sectionEnd(s.atFrame) - s.atFrame : undefined} layout="none">
+      <Audio src={staticFile(s.file)} volume={amb ? AMBIENT_VOLUME[amb] : SFX_VOLUME} />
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
+/** Weird History Ep 4, "The Boston Molasses Flood": one scene per timeline beat, voice, sfx, captions. */
+export const Ep04: React.FC = () => {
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
diff --color -ruN docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat01Hook.tsx src/episodes/ep04/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat01Hook.tsx	2026-12-07 15:03:37
@@ -0,0 +1,58 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { TitleCard } from "../../../kit/TitleCard";
+import { ink } from "../../../kit/palette";
+import { Tenements } from "../../../kit/figures/Boston1919";
+import { MolassesWave } from "../../../kit/figures/MolassesWave";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { FloodSheet } from "./parts/Boston";
+
+const STREET = 1300;
+const SUN = [475, 1020] as const;
+
+/**
+ * Beat 1, the hook: "BOSTON, 1919: A WAVE OF... / MOLASSES" slams in over a brick sunburst.
+ * Below, a row of brick tenements, and a glossy dark wave rolling in from the left and curling
+ * over them in poster style. No people anywhere in the frame.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const slam = sfxLocal(1, "slam", 2);
+  const shake = jolt(f, slam + 9, 16, 12);
+  const pRise = enter(f, 0, 14, 110);
+  const riseY = interpolate(pRise, [0, 1], [300, 0]);
+  const molasses = segLocal(1, 2); // "A wave of molasses."
+  // The wave slides in from the left and keeps rolling; it rears up on "A wave of molasses."
+  const travel = smooth(ramp(f, 4, durationInFrames));
+  const waveX = interpolate(travel, [0, 1], [40, 360]);
+  const rear = smooth(ramp(f, molasses - 10, molasses + 30));
+  const waveS = 1.0 + 0.14 * travel;
+  const progress = 0.35 + 0.65 * smooth(ramp(f, 0, durationInFrames - 20));
+  const height = 0.8 + 0.14 * rear;
+  const tail = waveX + (-470 + 60) * waveS;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={SUN[0]} cy={SUN[1]} rays={28} color={ink.brick} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-paper)" opacity={0.18} />
+          <g transform={`translate(0,${riseY})`}>
+            <Tenements x={520} y={STREET} scale={0.62} variant={0} />
+            <Tenements x={930} y={STREET} scale={0.56} variant={2} />
+            <Tenements x={120} y={STREET} scale={0.5} variant={1} />
+            <Cobbles y={STREET} seed={11} />
+            <FloodSheet x0={-20} x1={tail} y={STREET + 30} level={40} phase={f / 120} />
+            <MolassesWave x={waveX} y={STREET + 30} scale={waveS} progress={progress} height={height} />
+          </g>
+        </Layer>
+      </PushIn>
+      <TitleCard ribbon="BOSTON, 1919: A WAVE OF..." big="MOLASSES" enterFrame={slam} y={300} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat02Tank.tsx src/episodes/ep04/scenes/Beat02Tank.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat02Tank.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat02Tank.tsx	2026-12-07 15:02:40
@@ -0,0 +1,62 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Stamp } from "../../../kit/Stamp";
+import { ink } from "../../../kit/palette";
+import { ElevatedRailway, Tenements } from "../../../kit/figures/Boston1919";
+import { MolassesTank } from "../../../kit/figures/MolassesTank";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { FarSkyline, Gauge, Harbor, WinterSky } from "./parts/Boston";
+
+const HORIZON = 1120;
+const STREET = 1300;
+const TANK_X = 330;
+const TANK_S = 1.45;
+const EL_X = 760;
+const EL_S = 0.72;
+/** Feed pipe from the tank's right flank up to the gauge. */
+const PIPE = `M${TANK_X + 300},760 L750,760 L750,660`;
+
+/**
+ * Beat 2: "JAN 15, 1919 · NORTH END" stamps in. A huge riveted steel tank towers over the
+ * harbor-side street, the elevated railway running past its foot with a stopped car on it.
+ * On "A giant steel tank…" the gauge pops up beside the tank and rolls up to 2,300,000 GAL.
+ */
+export const Beat02Tank: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(2, "stamp", 12);
+  const tankAt = segLocal(2, 2); // "A giant steel tank held over two million gallons of it."
+  const gaugeIn = enter(f, tankAt + 6, 11, 150);
+  const fill = smooth(ramp(f, tankAt + 14, tankAt + 76)); // rolls up through 'held over two million gallons'
+  const gy = interpolate(gaugeIn, [0, 1], [60, 0]);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[TANK_X, 760]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <WinterSky horizon={HORIZON} />
+          <FarSkyline y={HORIZON} steepleX={560} />
+          <Harbor y0={HORIZON} y1={STREET - 40} />
+          <Tenements x={1000} y={STREET - 30} scale={0.5} variant={1} />
+          <Cobbles y={STREET - 40} seed={21} />
+          <ElevatedRailway x={EL_X} y={STREET - 10} scale={EL_S} span={1100} train trainX={110} />
+          <MolassesTank x={TANK_X} y={STREET + 30} scale={TANK_S} />
+        </Layer>
+      </PushIn>
+      <Layer>
+        {gaugeIn > 0.01 && (
+          <g opacity={Math.min(1, gaugeIn * 1.5)} transform={`translate(0,${gy})`}>
+            {/* feed pipe from the tank wall to the gauge */}
+            <path d={PIPE} stroke={ink.outline} strokeWidth={26} fill="none" strokeLinejoin="round" />
+            <path d={PIPE} stroke={ink.navy} strokeWidth={14} fill="none" strokeLinejoin="round" />
+            <Gauge x={600} y={380} fill={fill} total={2300000} scale={1} />
+          </g>
+        )}
+      </Layer>
+      <Stamp text="JAN 15, 1919 · NORTH END" color={ink.brick} x={475} y={250} rotateDeg={-3} enterFrame={stampAt} fontSize={50} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat03Paint.tsx src/episodes/ep04/scenes/Beat03Paint.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat03Paint.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat03Paint.tsx	2026-12-07 14:59:05
@@ -0,0 +1,64 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { bodyFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { MolassesTank, TANK_RADIUS } from "../../../kit/figures/MolassesTank";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { WinterSky } from "./parts/Boston";
+
+const TANK_X = 520;
+const TANK_Y = 1590;
+const TANK_S = 2.6;
+/** The LEAKS? notice, in tank-local units: centre and size. */
+const TAG = { x: 60, y: -400, w: 150, h: 54, rot: -5 };
+
+/**
+ * Beat 3: close on the tank wall. Dark drips ooze from the seams; on "the company painted it
+ * brown" a roller sweeps a brown coat over them, left to right, and paints over a pinned
+ * "LEAKS?" notice. Quiet and matter-of-fact: no gag.
+ */
+export const Beat03Paint: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const paintAt = segLocal(3, 1) + 4; // "the company painted it brown to hide the drips."
+  const leak = interpolate(smooth(ramp(f, 0, 40)), [0, 1], [0.45, 1]);
+  const paint = smooth(ramp(f, paintAt, paintAt + 66));
+  const R = TANK_RADIUS;
+  const paintX = -R - 8 + paint * (2 * R + 16); // the tank's wet edge, tank-local
+  const tagIn = enter(f, 10, 12, 170);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 800]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <WinterSky horizon={1500} />
+          <MolassesTank x={TANK_X} y={TANK_Y} scale={TANK_S} leak={leak} paint={paint} />
+          <g transform={`translate(${TANK_X},${TANK_Y}) scale(${TANK_S})`}>
+            <defs>
+              <clipPath id="ep04-b3-tagclip">
+                <rect x={paintX + 4} y={-600} width={600} height={800} />
+              </clipPath>
+            </defs>
+            {tagIn > 0.01 && paint < 0.99 && (
+              <g clipPath="url(#ep04-b3-tagclip)">
+                <g transform={`translate(${TAG.x},${TAG.y}) rotate(${TAG.rot}) scale(${0.6 + 0.4 * tagIn})`} opacity={Math.min(1, tagIn * 2)}>
+                  <rect x={-TAG.w / 2 + 3} y={-TAG.h / 2 + 4} width={TAG.w} height={TAG.h} fill={ink.outline} />
+                  <rect x={-TAG.w / 2} y={-TAG.h / 2} width={TAG.w} height={TAG.h} fill={ink.paper} stroke={ink.outline} strokeWidth={2.6} />
+                  <rect x={-TAG.w / 2 + 5} y={-TAG.h / 2 + 5} width={TAG.w - 10} height={TAG.h - 10} fill="none" stroke={ink.brick} strokeWidth={1.4} />
+                  <text x={0} y={13} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={36} letterSpacing={2} fill={ink.brick}>
+                    LEAKS?
+                  </text>
+                  {/* tacks */}
+                  <circle cx={-TAG.w / 2 + 9} cy={-TAG.h / 2 + 8} r={3.2} fill={ink.mustard} stroke={ink.outline} strokeWidth={1.2} />
+                  <circle cx={TAG.w / 2 - 9} cy={-TAG.h / 2 + 8} r={3.2} fill={ink.mustard} stroke={ink.outline} strokeWidth={1.2} />
+                </g>
+              </g>
+            )}
+          </g>
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat04Burst.tsx src/episodes/ep04/scenes/Beat04Burst.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat04Burst.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat04Burst.tsx	2026-12-07 15:07:20
@@ -0,0 +1,116 @@
+import React from "react";
+import { AbsoluteFill, interpolate } from "remotion";
+import { ink } from "../../../kit/palette";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { MolassesTank, TANK_BURST_SEAM_X } from "../../../kit/figures/MolassesTank";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { ClockFace, FarSkyline, Flash, Harbor, WinterSky } from "./parts/Boston";
+
+const HORIZON = 1180;
+const STREET = 1420;
+const TANK_X = 440;
+const TANK_S = 1.9;
+const SEAM_X = TANK_X + TANK_BURST_SEAM_X * TANK_S;
+const SEAM_Y = STREET - 250 * TANK_S;
+
+// The failing seam's rivets, in tank-local units, matching MolassesTank's own layout (wall top -438,
+// bottom -58, edge bulge 22, rivet step 24 at this size): bottom rivet first, 17 in all.
+const SEAM_BOT = -58 + 21.4;
+const SEAM_TOP = -438 + 21.4;
+const SEAM_RIVETS: number[] = [];
+for (let ry = SEAM_BOT - 14; ry > SEAM_TOP + 10; ry -= 24 * 0.9) SEAM_RIVETS.push(ry);
+
+/** An 8-point mustard spark, centre (x, y), radius r (tank-local units). */
+const spark = (x: number, y: number, r: number) => {
+  const pts: string[] = [];
+  for (let i = 0; i < 16; i++) {
+    const a = (i * Math.PI) / 8;
+    const rr = i % 2 ? r * 0.36 : r * (i % 4 ? 0.7 : 1);
+    pts.push(`${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`);
+  }
+  return `M${pts.join(" L")} Z`;
+};
+
+/**
+ * Beat 4: "Just after noon, it burst." A clock reads twenty to one. The camera creeps in on the
+ * seam as its rivets pop one by one (on the rivets sfx), then on "it burst" the wall splits,
+ * a white flash, and molasses gushes from the gap. Dramatic, not funny.
+ */
+export const Beat04Burst: React.FC<BeatProps> = ({ beatFrame: f }) => {
+  const rivets = sfxLocal(4, "rivets", 2);
+  const burstAt = segLocal(4, 1); // "it burst."
+  const pop = ramp(f, rivets + 2, burstAt - 4); // rivets pop: burst 0 → 0.55
+  const split = smooth(ramp(f, burstAt - 2, burstAt + 12)); // the seam opens: 0.55 → 1
+  const burst = pop * 0.55 + split * 0.45;
+  // Camera creeps toward the seam while the rivets go, then jolts on the split.
+  const zoom = interpolate(smooth(ramp(f, 0, burstAt)), [0, 1], [1.02, 1.4]) + 0.05 * smooth(ramp(f, burstAt, burstAt + 30));
+  const shake = jolt(f, burstAt, 22, 16);
+  const tremble = f > rivets && f < burstAt ? [Math.sin(f * 2.3) * 2.5, Math.cos(f * 3.1) * 2] : [0, 0];
+  const flash = interpolate(f, [burstAt - 1, burstAt + 1, burstAt + 12], [0, 0.95, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const popped = Math.min(SEAM_RIVETS.length, Math.floor(pop * SEAM_RIVETS.length));
+  const crackTop = popped > 0 ? SEAM_RIVETS[popped - 1] - 8 : SEAM_BOT;
+  const crack = (() => {
+    let d = `M${TANK_BURST_SEAM_X},${SEAM_BOT}`;
+    const n = Math.max(1, Math.round((SEAM_BOT - crackTop) / 12));
+    for (let i = 1; i <= n; i++) d += ` L${TANK_BURST_SEAM_X + (i % 2 ? 4 : -4)},${(SEAM_BOT - ((SEAM_BOT - crackTop) * i) / n).toFixed(1)}`;
+    return d;
+  })();
+  const clockOut = 1 - ramp(f, burstAt, burstAt + 2); // gone under the flash
+  return (
+    <Paper>
+      <AbsoluteFill
+        style={{
+          transform: `translate(${shake[0] + tremble[0]}px, ${shake[1] + tremble[1]}px) scale(${zoom})`,
+          transformOrigin: `${SEAM_X}px ${SEAM_Y}px`,
+        }}
+      >
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <WinterSky horizon={HORIZON} />
+          <FarSkyline y={HORIZON} steepleX={860} />
+          <Harbor y0={HORIZON} y1={STREET} ships={false} />
+          <MolassesTank x={TANK_X} y={STREET} scale={TANK_S} paint={1} burst={burst} />
+          <Cobbles y={STREET} seed={31} />
+          {/* rivet pops, made legible at phone size: a big spark at each rivet as it goes, and a
+              crack opening up the seam behind them (the tank draws the rivet flying off) */}
+          {split < 0.05 && (
+            <g transform={`translate(${TANK_X},${STREET}) scale(${TANK_S})`}>
+              {popped > 0 && (
+                <path
+                  d={crack}
+                  fill="none"
+                  stroke={ink.outline}
+                  strokeWidth={7}
+                  strokeLinecap="round"
+                  strokeLinejoin="round"
+                />
+              )}
+              {popped > 0 && <path d={crack} fill="none" stroke={ink.mustard} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />}
+              {SEAM_RIVETS.map((ry, i) => {
+                const t = pop * SEAM_RIVETS.length - i;
+                if (t <= 0 || t > 1.2) return null;
+                const r = 34 * (1 - t / 1.2) + 10;
+                return (
+                  <g key={i}>
+                    <path d={spark(TANK_BURST_SEAM_X, ry, r)} fill={ink.mustard} stroke={ink.outline} strokeWidth={3} strokeLinejoin="round" />
+                    <circle cx={TANK_BURST_SEAM_X} cy={ry} r={r * 0.28} fill={ink.paper} />
+                  </g>
+                );
+              })}
+            </g>
+          )}
+        </Layer>
+      </AbsoluteFill>
+      <Layer>
+        <g opacity={clockOut}>
+          <ClockFace x={810} y={300} r={88} h={12} m={40} />
+        </g>
+      </Layer>
+      <Flash opacity={flash} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat05Wave.tsx src/episodes/ep04/scenes/Beat05Wave.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat05Wave.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat05Wave.tsx	2026-12-07 15:09:22
@@ -0,0 +1,120 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { bodyFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Tenements, Wagon } from "../../../kit/figures/Boston1919";
+import { Bostonian, BostonianTint } from "../../../kit/figures/Bostonian";
+import { MolassesWave, WAVE_CREST } from "../../../kit/figures/MolassesWave";
+import { BeatProps, ramp, segEndLocal, segLocal, smooth } from "../timeline";
+import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { FloodSheet, SpeedStreaks, WinterSky } from "./parts/Boston";
+
+const HORIZON = 1180;
+const STREET = 1262;
+const GROUND = STREET + 28; // the wave and the wagon ride a little in front of the kerb
+const WAGON_X = 470;
+const WAGON_S = 0.78;
+const MARKER_X = 160;
+/**
+ * Runner speed, px/frame. With the wave's path below, every runner stays at least ~410 px ahead of
+ * the toe for as long as it is on screen (checked numerically), and all are gone by ~f108.
+ */
+const RUN_SPEED = 5;
+
+/** Far-off runners, well ahead of the wave: [start x, scale, variant, tint, phase offset]. */
+const RUNNERS: [number, number, "man" | "woman", BostonianTint, number][] = [
+  [600, 0.44, "man", "navy", 0],
+  [690, 0.42, "woman", "navy2", 0.4],
+  [780, 0.45, "man", "khaki", 0.7],
+  [860, 0.42, "woman", "khaki", 0.2],
+];
+
+/**
+ * Beat 5: the wave roars left to right down an empty cobbled street, rolling and rearing as it
+ * comes, the street drowned behind it. Tiny figures far ahead run off the right edge long before
+ * it gets near them. A "~25 FT" dimension line rides the crest on "maybe twenty-five feet high".
+ * At the end it rolls over a parked wagon (no horse). No one is ever touched by the wave.
+ */
+export const Beat05Wave: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const d = durationInFrames;
+  const t = ramp(f, 0, d);
+  const waveX = interpolate(t, [0, 1], [-380, 330]);
+  const waveS = interpolate(t, [0, 1], [1.5, 1.66]);
+  const height = 0.88;
+  const progress = 0.3 + 0.7 * t;
+  const toe = waveX + (240 + 190 * smooth(progress)) * waveS; // the front toe, screen x
+  const tail = waveX + (-470 + 70) * waveS;
+  const crestTop = GROUND - WAVE_CREST * (0.7 + 0.42 * smooth(progress)) * height * waveS;
+  // a heavy, low rumble in the camera
+  const rumble: [number, number] = [Math.sin(f * 1.9) * 3, Math.cos(f * 2.6) * 2.4];
+  // ~25 FT marker, on "maybe twenty-five feet high,"
+  const mIn = smooth(ramp(f, segLocal(5, 1) - 2, segLocal(5, 1) + 8));
+  const mOut = 1 - ramp(f, segEndLocal(5, 1) + 30, segEndLocal(5, 1) + 40);
+  const mOp = Math.min(mIn, mOut);
+  const mx = MARKER_X; // a fixed measuring rod at the left; its top tracks the crest
+  // the wagon: the toe reaches its back wheel, it rolls onto its side and is shoved along
+  const hit = Math.max(0, toe - (WAGON_X - 150 * WAGON_S));
+  const tip = smooth(Math.min(1, hit / 120));
+  const wagonX = WAGON_X + Math.max(0, hit - 40) * 0.6;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={d} origin={[475, 1000]} shake={rumble}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <WinterSky horizon={HORIZON} />
+          <Tenements x={-180} y={STREET} scale={1.3} variant={2} />
+          <Tenements x={500} y={STREET} scale={1.36} variant={0} />
+          <Tenements x={1180} y={STREET} scale={1.28} variant={1} />
+          <Cobbles y={STREET} seed={41} />
+          <defs>
+            {/* a thin paper halo so the small runners separate from the brick facades */}
+            <filter id="ep04-b5-halo" x="-30%" y="-30%" width="160%" height="160%">
+              <feMorphology in="SourceAlpha" operator="dilate" radius={3.5} result="d" />
+              <feFlood floodColor={ink.paper} result="p" />
+              <feComposite in="p" in2="d" operator="in" result="h" />
+              <feMerge>
+                <feMergeNode in="h" />
+                <feMergeNode in="SourceGraphic" />
+              </feMerge>
+            </filter>
+          </defs>
+          {/* runners: far ahead and getting away; drawn only while they are on screen */}
+          <g filter="url(#ep04-b5-halo)">
+          {RUNNERS.map(([x0, s, variant, tint, ph], i) => {
+            const x = x0 + f * RUN_SPEED;
+            if (x > 1140) return null;
+            return <Bostonian key={i} x={x} y={STREET + 14} scale={s} variant={variant} tint={tint} pose="run" phase={(f / 13 + ph) % 1} />;
+          })}
+          </g>
+          <Wagon x={wagonX} y={GROUND} scale={WAGON_S} tip={tip} />
+          <SpeedStreaks x0={toe - 60} x1={toe + 280} y0={crestTop + 40} y1={GROUND - 30} t={f} n={8} seed={5} opacity={0.85} />
+          <FloodSheet x0={-30} x1={tail} y={GROUND} level={46} phase={f / 90} />
+          <MolassesWave x={waveX} y={GROUND} scale={waveS} progress={progress} height={height} />
+          {mOp > 0.01 && (
+            <g opacity={mOp}>
+              <g stroke={ink.outline} strokeWidth={13} strokeLinecap="round">
+                <path d={`M${mx},${GROUND - 6} L${mx},${crestTop}`} />
+                <path d={`M${mx - 26},${crestTop} L${mx + 26},${crestTop} M${mx - 26},${GROUND - 6} L${mx + 26},${GROUND - 6}`} />
+              </g>
+              <g stroke={ink.paper} strokeWidth={5} strokeLinecap="round">
+                <path d={`M${mx},${GROUND - 6} L${mx},${crestTop}`} strokeDasharray="18 12" />
+                <path d={`M${mx - 24},${crestTop} L${mx + 24},${crestTop} M${mx - 24},${GROUND - 6} L${mx + 24},${GROUND - 6}`} />
+              </g>
+              <g transform={`translate(${mx},${crestTop - 64})`}>
+                <rect x={-104} y={-38} width={208} height={76} rx={10} fill={ink.outline} transform="translate(7,8)" />
+                <rect x={-104} y={-38} width={208} height={76} rx={10} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+                <text x={0} y={20} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={54} letterSpacing={3} fill={ink.brick}>
+                  ~25 FT
+                </text>
+              </g>
+            </g>
+          )}
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat06Crush.tsx src/episodes/ep04/scenes/Beat06Crush.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat06Crush.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat06Crush.tsx	2026-12-07 15:06:29
@@ -0,0 +1,74 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ElevatedRailway, Tenements, WoodenBuilding } from "../../../kit/figures/Boston1919";
+import { MolassesWave } from "../../../kit/figures/MolassesWave";
+import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { FarSkyline, FloodSheet, SpeedStreaks, WinterSky } from "./parts/Boston";
+
+const HORIZON = 1180;
+const STREET = 1262;
+const GROUND = STREET + 28;
+const HOUSE_X = 540;
+const HOUSE_S = 1.75;
+const EL_X = 1560;
+const EL_S = 1.45;
+const EL_SPAN = 700;
+/** Final camera offset (world → screen): the trestle's buckling column ends up mid-frame. */
+const CAM_END = -1085;
+
+/**
+ * Beat 6: "It crushed buildings and bent the steel of the elevated railway." One wide street,
+ * panned. The wave slams a wooden building flat (on the crash sfx), then the camera follows it
+ * right to the elevated railway, where the middle column buckles and the girder kinks under a
+ * stopped train car. Empty street; no people.
+ */
+export const Beat06Crush: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const crash = sfxLocal(6, "crash", 12);
+  const t = ramp(f, 0, durationInFrames);
+  const waveX = interpolate(f, [0, crash, 70, durationInFrames], [-420, -150, 1000, 1200], { extrapolateRight: "clamp" });
+  const waveS = 1.55;
+  const progress = 0.55 + 0.45 * t;
+  const bendAt = 64;
+  const bend = smooth(ramp(f, bendAt, bendAt + 26));
+  // the wave spends itself on the trestle: lower and flatter once it reaches the columns
+  const height = interpolate(f, [0, 60, 100], [0.9, 0.86, 0.6], { extrapolateRight: "clamp" });
+  const collapse = smooth(ramp(f, crash, crash + 26));
+  const cam = interpolate(smooth(ramp(f, 34, 72)), [0, 1], [0, CAM_END]);
+  const shake = [jolt(f, crash, 18, 14), jolt(f, bendAt + 4, 16, 14)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]]);
+  const toe = waveX + (240 + 190 * smooth(progress)) * waveS;
+  const tail = waveX + (-470 + 70) * waveS;
+  return (
+    <Paper>
+      <Layer>
+        <HalftoneDefs />
+        <SkyDefs />
+        <g transform={`translate(${shake[0]},${shake[1]})`}>
+          <WinterSky horizon={HORIZON} />
+          <g transform={`translate(${cam},0)`}>
+            <FarSkyline y={HORIZON - 40} steepleX={980} />
+            <Tenements x={-120} y={STREET} scale={1.2} variant={1} />
+            <Tenements x={1180} y={STREET} scale={1.15} variant={2} />
+            <Tenements x={1900} y={STREET} scale={1.2} variant={0} />
+            {[-1, 0, 1, 2].map((k) => (
+              <g key={k} transform={`translate(${k * 1080},0)`}>
+                <Cobbles y={STREET} seed={51} />
+              </g>
+            ))}
+            <FloodSheet x0={-260} x1={tail} y={GROUND} level={46} phase={f / 90} />
+            <SpeedStreaks x0={toe - 40} x1={toe + 240} y0={GROUND - 380} y1={GROUND - 30} t={f} n={7} seed={7} opacity={0.8 * (1 - bend)} />
+            <MolassesWave x={waveX} y={GROUND} scale={waveS} progress={progress} height={height} />
+            {/* the building is drawn over the wave, so it is seen being shoved over and flattened */}
+            <WoodenBuilding x={HOUSE_X} y={GROUND} scale={HOUSE_S} collapse={collapse} />
+            {collapse > 0.6 && <FloodSheet x0={HOUSE_X - 330} x1={HOUSE_X + 330} y={GROUND + 6} level={22} phase={f / 80} />}
+            <ElevatedRailway x={EL_X} y={GROUND + 6} scale={EL_S} span={EL_SPAN} bend={bend} train trainX={-120} />
+            {toe > EL_X - EL_SPAN / 2 * EL_S && <FloodSheet x0={EL_X - (EL_SPAN / 2) * EL_S - 60} x1={Math.min(toe - 30, EL_X + (EL_SPAN / 2) * EL_S + 80)} y={GROUND + 10} level={26} phase={f / 70} />}
+          </g>
+        </g>
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/parts/Boston.tsx src/episodes/ep04/scenes/parts/Boston.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/parts/Boston.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/parts/Boston.tsx	2026-12-07 15:02:00
@@ -0,0 +1,222 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import { bodyFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { MolassesPool } from "../../../../kit/figures/MolassesWave";
+import { rng, W } from "../../../ep01/scenes/parts/Backdrop";
+
+/** Pale January sky: paper, with a cold navy halftone at the top and khaki haze at the horizon. */
+export const WinterSky: React.FC<{ horizon: number }> = ({ horizon }) => (
+  <g>
+    <rect x={0} y={0} width={W} height={horizon + 4} fill={ink.paper} />
+    <rect x={0} y={0} width={W} height={Math.min(420, horizon)} fill="url(#ht-navy)" opacity={0.22} />
+    <rect x={0} y={0} width={W} height={Math.min(200, horizon)} fill="url(#ht-navy)" opacity={0.25} />
+    <rect x={0} y={horizon - 240} width={W} height={240} fill="url(#ht-khaki)" opacity={0.45} />
+  </g>
+);
+
+/** A small steamship silhouette in navy2, waterline at (x, y). */
+const Steamer: React.FC<{ x: number; y: number; s: number; flip?: boolean }> = ({ x, y, s, flip }) => (
+  <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
+    <path d="M-90,0 L-100,-22 L100,-22 L80,0 Z M-50,-22 L-50,-40 L30,-40 L30,-22 Z M-14,-40 L-14,-74 L4,-74 L4,-40 Z M50,-22 L50,-86 L54,-86 L54,-22 Z" fill={ink.navy2} />
+    <path d="M-14,-66 L4,-66" stroke={ink.brick} strokeWidth={6} />
+  </g>
+);
+
+/** Boston Harbor along the back of the street: a navy band with paper wave ticks and two steamers. */
+export const Harbor: React.FC<{ y0: number; y1: number; ships?: boolean }> = ({ y0, y1, ships = true }) => {
+  const r = rng(19);
+  const ticks: React.ReactNode[] = [];
+  for (let i = 0; i < 26; i++) {
+    const tx = r() * W;
+    const ty = y0 + 12 + r() * (y1 - y0 - 20);
+    ticks.push(<path key={i} d={`M${tx.toFixed(0)},${ty.toFixed(0)} l18,0`} stroke={ink.paper} strokeWidth={3} strokeLinecap="round" opacity={0.6} />);
+  }
+  return (
+    <g>
+      {ships && (
+        <>
+          <Steamer x={150} y={y0 + 4} s={0.7} />
+          <Steamer x={880} y={y0 + 4} s={0.55} flip />
+        </>
+      )}
+      <rect x={0} y={y0} width={W} height={y1 - y0} fill={ink.navy} />
+      <rect x={0} y={y0} width={W} height={y1 - y0} fill="url(#ht-ink)" opacity={0.25} />
+      {ticks}
+      <path d={`M0,${y0} L${W},${y0}`} stroke={ink.outline} strokeWidth={5} />
+    </g>
+  );
+};
+
+/** Full-frame white-out (paper), for the burst. */
+export const Flash: React.FC<{ opacity: number }> = ({ opacity }) =>
+  opacity <= 0.01 ? null : <AbsoluteFill style={{ backgroundColor: ink.paper, opacity }} />;
+
+/** Horizontal speed streaks across a band, scrolling with `t` (frames). */
+export const SpeedStreaks: React.FC<{ x0: number; x1: number; y0: number; y1: number; t: number; n?: number; seed?: number; opacity?: number }> = ({
+  x0,
+  x1,
+  y0,
+  y1,
+  t,
+  n = 9,
+  seed = 4,
+  opacity = 1,
+}) => {
+  if (x1 <= x0) return null;
+  const r = rng(seed);
+  return (
+    <g stroke={ink.outline} strokeLinecap="round" opacity={opacity}>
+      {Array.from({ length: n }).map((_, i) => {
+        const yy = y0 + r() * (y1 - y0);
+        const len = 70 + r() * 110;
+        const sp = 18 + r() * 14;
+        const span = x1 - x0 + len;
+        const xx = x0 + ((((r() * span + t * sp) % span) + span) % span) - len;
+        return <path key={i} d={`M${xx.toFixed(1)},${yy.toFixed(1)} l${len.toFixed(0)},0`} strokeWidth={4 + (i % 3)} />;
+      })}
+    </g>
+  );
+};
+
+/** The flooded street left behind the wave: a molasses sheet from x0 to x1 at street level. */
+export const FloodSheet: React.FC<{ x0: number; x1: number; y: number; level: number; phase?: number }> = ({ x0, x1, y, level, phase }) =>
+  x1 - x0 < 20 ? null : <MolassesPool x={(x0 + x1) / 2} y={y} width={x1 - x0} level={level} phase={phase} />;
+
+const fmtNum = (n: number) => Math.round(n).toLocaleString("en-US");
+
+/**
+ * The tank gauge: a round dial (needle sweeps with `fill` 0..1) over a counter plate that rolls up
+ * to `total` gallons. Drawn in screen units, top-left anchor (x, y); about 300 px wide, 360 tall.
+ */
+export const Gauge: React.FC<{ x: number; y: number; fill: number; total: number; scale?: number }> = ({ x, y, fill, total, scale = 1 }) => {
+  const cx = 150;
+  const cy = 130;
+  const R = 112;
+  const a0 = 215; // degrees, clockwise from +x: 0 sits at lower-left
+  const sweep = 250;
+  const pt = (deg: number, rr: number) => {
+    const a = (deg * Math.PI) / 180;
+    return [cx + Math.cos(a) * rr, cy - Math.sin(a) * rr];
+  };
+  const ticks = Array.from({ length: 11 }).map((_, i) => {
+    const d = a0 - (sweep * i) / 10;
+    const [ax, ay] = pt(d, R - 12);
+    const [bx, by] = pt(d, R - (i % 5 === 0 ? 40 : 28));
+    return <path key={i} d={`M${ax.toFixed(1)},${ay.toFixed(1)} L${bx.toFixed(1)},${by.toFixed(1)}`} stroke={ink.outline} strokeWidth={i % 5 === 0 ? 7 : 4} strokeLinecap="round" />;
+  });
+  // angles run counter-clockwise from +x (y up); the range runs clockwise from lower-left to lower-right
+  const nd = a0 - sweep * fill;
+  const [nx, ny] = pt(nd, R - 26);
+  const label = `${fmtNum(total * fill)} GAL`;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {/* stand-off pipe */}
+      <rect x={cx - 14} y={cy + R - 6} width={28} height={70} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+      {/* dial */}
+      <circle cx={cx + 9} cy={cy + 10} r={R + 12} fill={ink.outline} />
+      <circle cx={cx} cy={cy} r={R + 12} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
+      <circle cx={cx} cy={cy} r={R - 4} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+      {/* red zone near the top of the range */}
+      <path
+        d={`M${pt(a0 - sweep * 0.82, R - 10).join(",")} A${R - 10},${R - 10} 0 0,1 ${pt(a0 - sweep, R - 10).join(",")}`}
+        stroke={ink.brick}
+        strokeWidth={14}
+        fill="none"
+      />
+      {ticks}
+      <path d={`M${cx},${cy} L${nx.toFixed(1)},${ny.toFixed(1)}`} stroke={ink.outline} strokeWidth={12} strokeLinecap="round" />
+      <path d={`M${cx},${cy} L${nx.toFixed(1)},${ny.toFixed(1)}`} stroke={ink.brick} strokeWidth={6} strokeLinecap="round" />
+      <circle cx={cx} cy={cy} r={14} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
+      {/* counter plate */}
+      <g transform={`translate(0,${cy + R + 56})`}>
+        <rect x={-30 + 9} y={10} width={360} height={92} rx={12} fill={ink.outline} />
+        <rect x={-30} y={0} width={360} height={92} rx={12} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+        <rect x={-18} y={12} width={336} height={68} rx={6} fill="none" stroke={ink.mustard} strokeWidth={3} />
+        <text
+          x={150}
+          y={66}
+          textAnchor="middle"
+          fontFamily={bodyFont}
+          fontWeight={700}
+          fontSize={50}
+          letterSpacing={2}
+          fill={ink.mustard}
+          textLength={300}
+          lengthAdjust="spacingAndGlyphs"
+        >
+          {label}
+        </text>
+      </g>
+    </g>
+  );
+};
+
+/** A plain round clock face (no numerals), hands at h:m. Centre (x, y), radius r. */
+export const ClockFace: React.FC<{ x: number; y: number; r: number; h: number; m: number }> = ({ x, y, r, h, m }) => {
+  const hand = (deg: number, len: number, wdt: number, c: string) => {
+    const a = ((deg - 90) * Math.PI) / 180;
+    return (
+      <g>
+        <path d={`M${x},${y} l${(Math.cos(a) * len).toFixed(1)},${(Math.sin(a) * len).toFixed(1)}`} stroke={ink.outline} strokeWidth={wdt + 5} strokeLinecap="round" />
+        <path d={`M${x},${y} l${(Math.cos(a) * len).toFixed(1)},${(Math.sin(a) * len).toFixed(1)}`} stroke={c} strokeWidth={wdt} strokeLinecap="round" />
+      </g>
+    );
+  };
+  return (
+    <g>
+      <circle cx={x + 8} cy={y + 9} r={r} fill={ink.outline} />
+      <circle cx={x} cy={y} r={r} fill={ink.navy2} stroke={ink.outline} strokeWidth={7} />
+      <circle cx={x} cy={y} r={r * 0.82} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
+      {Array.from({ length: 12 }).map((_, i) => {
+        const a = (i * 30 * Math.PI) / 180;
+        const r0 = r * (i % 3 === 0 ? 0.6 : 0.68);
+        return (
+          <path
+            key={i}
+            d={`M${(x + Math.sin(a) * r0).toFixed(1)},${(y - Math.cos(a) * r0).toFixed(1)} L${(x + Math.sin(a) * r * 0.76).toFixed(1)},${(y - Math.cos(a) * r * 0.76).toFixed(1)}`}
+            stroke={ink.outline}
+            strokeWidth={i % 3 === 0 ? 6 : 3.5}
+            strokeLinecap="round"
+          />
+        );
+      })}
+      {hand((h % 12) * 30 + m * 0.5, r * 0.4, 8, ink.outline)}
+      {hand(m * 6, r * 0.62, 5, ink.brick)}
+      <circle cx={x} cy={y} r={6} fill={ink.mustard} stroke={ink.outline} strokeWidth={3} />
+    </g>
+  );
+};
+
+/**
+ * The far North End: a flat navy2 silhouette of rooftops, chimneys and water tanks, with the
+ * Old North Church steeple, standing on `y`. `offset` slides it (for pans; it repeats every 1080).
+ */
+export const FarSkyline: React.FC<{ y: number; offset?: number; steepleX?: number; color?: string }> = ({ y, offset = 0, steepleX = 700, color = ink.navy2 }) => {
+  const r = rng(77);
+  const blocks: string[] = [];
+  let x = -60;
+  while (x < W + 60) {
+    const w = 70 + r() * 110;
+    const h = 90 + r() * 150;
+    blocks.push(`M${x.toFixed(0)},${y} L${x.toFixed(0)},${(y - h).toFixed(0)} L${(x + w).toFixed(0)},${(y - h).toFixed(0)} L${(x + w).toFixed(0)},${y} Z`);
+    if (r() > 0.45) {
+      const cx = x + 10 + r() * (w - 30);
+      blocks.push(`M${cx.toFixed(0)},${(y - h).toFixed(0)} l0,-34 l16,0 l0,34 Z`);
+    }
+    x += w - 6;
+  }
+  const sx = steepleX;
+  const steeple = `M${sx - 46},${y} L${sx - 46},${y - 230} L${sx - 30},${y - 250} L${sx - 30},${y - 330} L${sx - 20},${y - 340} L${sx - 20},${y - 390} L${sx - 8},${y - 400} L${sx},${y - 520} L${sx + 8},${y - 400} L${sx + 20},${y - 390} L${sx + 20},${y - 340} L${sx + 30},${y - 330} L${sx + 30},${y - 250} L${sx + 46},${y - 230} L${sx + 46},${y} Z`;
+  return (
+    <g transform={`translate(${offset},0)`}>
+      {[0, 1080, 2160].map((k) => (
+        <g key={k} transform={`translate(${k},0)`}>
+          <path d={blocks.join(" ")} fill={color} />
+        </g>
+      ))}
+      <path d={steeple} fill={color} />
+      <path d={`M${sx - 12},${y - 300} l0,-24 a12,12 0 0,1 24,0 l0,24 Z`} fill={ink.paper} opacity={0.5} />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/parts/Placeholder.tsx src/episodes/ep04/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/parts/Placeholder.tsx	2026-12-07 14:56:47
@@ -0,0 +1,20 @@
+import React from "react";
+import { Paper } from "../../../../kit/Paper";
+import { bodyFont, titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { beat } from "../../timeline";
+
+/** A stand-in scene for a beat that is not built yet: the beat number and its caption. */
+export const placeholderBeat = (n: number): React.FC => {
+  const Placeholder: React.FC = () => (
+    <Paper>
+      <div style={{ position: "absolute", left: 80, top: 360, width: 800, textAlign: "center", color: ink.outline }}>
+        <div style={{ fontFamily: titleFont, fontSize: 140, color: ink.brick }}>BEAT {n}</div>
+        <div style={{ fontFamily: bodyFont, fontWeight: 700, fontSize: 48, marginTop: 30, textTransform: "uppercase" }}>
+          {beat(n).caption}
+        </div>
+      </div>
+    </Paper>
+  );
+  return Placeholder;
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/timeline.ts src/episodes/ep04/timeline.ts
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep04/timeline.ts	2026-12-07 14:56:26
@@ -0,0 +1,138 @@
+import raw from "../../../episodes/ep04-molasses-flood/timeline.json";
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
+ *   for i in 01 .. 11; do ffmpeg -i public/ep04/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
+ * Beat 6 has no pause (one phrase, one run). Beat 8: the short pause inside "Rescue took days."
+ * (4.811–5.026 s) is merged into one segment, because it is one caption phrase (3 phrases, 4 runs).
+ * Every other beat has exactly one voiced run per phrase. No clip has trailing silence ≥ 0.18 s.
+ *
+ * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
+ * phrase count kept equal to the caption's), or the captions drift off George's pauses
+ * and the scene cues (segLocal) land on the wrong words.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [
+    [0, 1.313], // In 1919,
+    [1.584, 3.44], // a wave swept through Boston.
+    [4.004, 5.631], // A wave of molasses.
+  ],
+  2: [
+    [0, 1.022], // It was January,
+    [1.315, 2.19], // in the North End.
+    [2.788, 6.598], // A giant steel tank held over two million gallons of it.
+  ],
+  3: [
+    [0, 1.773], // The tank leaked so badly,
+    [1.977, 4.672], // the company painted it brown to hide the drips.
+  ],
+  4: [
+    [0, 1.157], // Just after noon,
+    [1.478, 2.319], // it burst.
+  ],
+  5: [
+    [0, 1.371], // A wall of molasses,
+    [1.654, 3.42], // maybe twenty-five feet high,
+    [3.67, 6.523], // rushed down the street faster than people could run.
+  ],
+  6: [[0, 4.074]], // It crushed buildings and bent the steel of the elevated railway.
+  7: [
+    [0, 1.699], // Twenty-one people died.
+    [2.155, 4.127], // About a hundred and fifty were hurt.
+  ],
+  8: [
+    [0, 1.177], // In the winter cold,
+    [1.439, 3.576], // the molasses turned thick as glue.
+    [4.128, 5.627], // Rescue took days. (inner pause 4.811–5.026 merged)
+  ],
+  9: [
+    [0, 1.874], // The company blamed anarchists.
+    [2.338, 4.013], // The court blamed the tank.
+  ],
+  10: [
+    [0, 1.928], // The case helped change the rules.
+    [2.428, 5.946], // Now engineers must sign off that structures are safe.
+  ],
+  11: [
+    [0, 1.059], // And for decades,
+    [1.245, 2.022], // locals said,
+    [2.396, 3.662], // on hot summer days…
+    [4.063, 6.256], // the North End still smelled sweet.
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
--- docs/superpowers/sdd-ep04/snap/base3/package.json	2026-12-07 14:54:06
+++ package.json	2026-12-07 14:56:47
@@ -15,6 +15,7 @@
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
+    "stills:ep04": "node scripts/render_beat_stills.mjs ep04",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-great-emu-war.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-eiffel-tower-con.mp4 --codec=h264",
     "render:ep03": "remotion render src/index.ts Ep03 out/ep03-dancing-plague.mp4 --codec=h264"
```
