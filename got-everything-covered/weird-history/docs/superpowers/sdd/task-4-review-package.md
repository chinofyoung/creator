# Review package Task 4 (diff vs pre-task snapshot; no git)
diff --color -ruN docs/superpowers/sdd/snap/base4/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd/snap/base4/src/Root.tsx	2026-12-07 10:39:38
+++ src/Root.tsx	2026-12-07 10:43:41
@@ -1,8 +1,10 @@
 import React from "react";
-import { Still } from "remotion";
+import { Composition, Still } from "remotion";
 import StylePoster from "./styles/StylePoster";
 import { KitSheet } from "./KitSheet";
 import { CastSheet } from "./CastSheet";
+import { Ep01 } from "./episodes/ep01/Ep01";
+import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 
 export const RemotionRoot: React.FC = () => {
   return (
@@ -10,6 +12,14 @@
       <Still id="StylePoster" component={StylePoster} width={1080} height={1920} />
       <Still id="KitSheet" component={KitSheet} width={1080} height={1920} />
       <Still id="CastSheet" component={CastSheet} width={1080} height={1920} />
+      <Composition
+        id="Ep01"
+        component={Ep01}
+        durationInFrames={ep01Timeline.totalFrames}
+        fps={ep01Timeline.fps}
+        width={ep01Timeline.width}
+        height={ep01Timeline.height}
+      />
     </>
   );
 };
diff --color -ruN docs/superpowers/sdd/snap/base4/src/episodes/ep01/Ep01.tsx src/episodes/ep01/Ep01.tsx
--- docs/superpowers/sdd/snap/base4/src/episodes/ep01/Ep01.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/Ep01.tsx	2026-12-07 10:43:41
@@ -0,0 +1,79 @@
+import React from "react";
+import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
+import { Captions, CaptionLine } from "../../kit/Captions";
+import { EndCard } from "../../kit/EndCard";
+import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
+import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Farmland } from "./scenes/Beat02Farmland";
+import { Beat03Invasion } from "./scenes/Beat03Invasion";
+import { Beat04Army } from "./scenes/Beat04Army";
+import { Beat05Scatter } from "./scenes/Beat05Scatter";
+import { placeholder } from "./scenes/Placeholder";
+
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Farmland,
+  3: Beat03Invasion,
+  4: Beat04Army,
+  5: Beat05Scatter,
+  6: placeholder(6),
+  7: placeholder(7),
+  8: placeholder(8),
+  9: placeholder(9),
+  10: placeholder(10),
+};
+
+const SFX_VOLUME = 0.6;
+
+/** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
+const SceneHost: React.FC<{ Scene: React.FC<BeatProps>; durationInFrames: number }> = ({ Scene, durationInFrames }) => {
+  const frame = useCurrentFrame();
+  return <Scene beatFrame={frame} durationInFrames={durationInFrames} />;
+};
+
+const SfxClip: React.FC<{ s: Sfx }> = ({ s }) => (
+  <Sequence from={s.atFrame} layout="none">
+    <Audio src={staticFile(s.file)} volume={SFX_VOLUME} />
+  </Sequence>
+);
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
+/** Weird History Ep 1, "The Great Emu War": one scene per timeline beat, voice, sfx, captions. */
+export const Ep01: React.FC = () => {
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
diff --color -ruN docs/superpowers/sdd/snap/base4/src/episodes/ep01/scenes/Beat01Hook.tsx src/episodes/ep01/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd/snap/base4/src/episodes/ep01/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat01Hook.tsx	2026-12-07 10:44:07
@@ -0,0 +1,52 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { TitleCard } from "../../../kit/TitleCard";
+import { ink } from "../../../kit/palette";
+import { Emu } from "../../../kit/figures/Emu";
+import { BeatProps, sfxLocal } from "../timeline";
+import { Dust, enter, Field, jolt, Layer, PushIn, raysDeg, Ridge, SkyBands, SkyDefs, Sun } from "./parts/Backdrop";
+
+const HORIZON = 1190;
+const SUN: [number, number, number] = [475, 1130, 300];
+
+/**
+ * Beat 1, the hook: "THE ARMY LOST A WAR... / TO BIRDS" slams in over a rotating
+ * navy sunburst; one emu silhouette runs across the setting sun.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const slam = sfxLocal(1, "slam", 2);
+  // The giant word lands about 8 frames after the ribbon starts: jolt the camera then.
+  const shake = jolt(f, slam + 9, 16, 12);
+  const sunRise = enter(f, 0, 14, 90);
+  const sunY = interpolate(sunRise, [0, 1], [SUN[1] + 160, SUN[1]]);
+  // The emu enters from the left and crosses the sun around mid-beat.
+  const emuX = interpolate(f, [14, durationInFrames], [-180, 1180]);
+  const cycle = (f / 10) % 1;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={SUN[0]} cy={SUN[1]} rays={26} color={ink.navy2} altColor={ink.navy} rotateDeg={raysDeg(f)} />
+          <SkyBands y0={760} y1={HORIZON} opacity={0.9} />
+          <Sun cx={SUN[0]} cy={sunY} r={SUN[2]} />
+          <Ridge y={HORIZON} seed={5} amp={40} />
+          <Field horizon={HORIZON + 14} stalks={260} />
+          {/* the lone emu, inked solid against the sun */}
+          <g filter="url(#silhouette)">
+            <Emu x={emuX} y={HORIZON + 4} scale={0.95} facing="right" pose="run" expression="smug" cycle={cycle} />
+          </g>
+          {[0, 1, 2].map((i) => {
+            const age = ((f + i * 7) % 21) / 21;
+            return <Dust key={i} x={emuX - 70 - age * 120} y={HORIZON + 10 - age * 10} r={14 + age * 12} opacity={1 - age} />;
+          })}
+        </Layer>
+      </PushIn>
+      <TitleCard ribbon="THE ARMY LOST A WAR..." big="TO BIRDS" enterFrame={slam} y={390} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base4/src/episodes/ep01/scenes/Beat02Farmland.tsx src/episodes/ep01/scenes/Beat02Farmland.tsx
--- docs/superpowers/sdd/snap/base4/src/episodes/ep01/scenes/Beat02Farmland.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat02Farmland.tsx	2026-12-07 10:47:54
@@ -0,0 +1,97 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Stamp } from "../../../kit/Stamp";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Soldier } from "../../../kit/figures/Soldier";
+import { BeatProps, sfxLocal } from "../timeline";
+import { enter, Field, Layer, PushIn, raysDeg, rng, Ridge, SkyDefs, Sun, WheatStalk } from "./parts/Backdrop";
+
+const HORIZON = 900;
+const SUN = { x: 700, y: 600, r: 190 };
+
+type Stalk = { x: number; y: number; h: number; phase: number };
+
+/** Rows of wheat in perspective: [y, stalk height, gap]. Rows 0-5 sit behind the farmer. */
+const ROW_SPECS: [number, number, number][] = [
+  [935, 34, 20],
+  [975, 46, 26],
+  [1025, 62, 32],
+  [1085, 82, 40],
+  [1155, 104, 50],
+  [1235, 130, 60],
+  [1345, 200, 82],
+  [1500, 250, 100],
+  [1700, 300, 120],
+  [1920, 340, 140],
+];
+const BEHIND = 6;
+
+const ROWS: Stalk[][] = (() => {
+  const r = rng(21);
+  return ROW_SPECS.map(([y, h, gap]) => {
+    const row: Stalk[] = [];
+    for (let x = -20 + r() * gap; x < 1100; x += gap * (0.8 + r() * 0.4)) {
+      row.push({ x, y: y + (r() - 0.5) * 8, h: h * (0.85 + r() * 0.3), phase: r() * Math.PI * 2 });
+    }
+    return row;
+  });
+})();
+
+const WheatRow: React.FC<{ row: Stalk[]; f: number; skipX?: [number, number] }> = ({ row, f, skipX }) => (
+  <g>
+    {row.map((s, i) =>
+      skipX && s.x > skipX[0] && s.x < skipX[1] ? null : (
+        <WheatStalk
+          key={i}
+          x={s.x}
+          y={s.y}
+          h={s.h}
+          sway={Math.sin(f / 14 + s.phase) * s.h * 0.08 + s.h * 0.05}
+          w={Math.max(2.5, s.h * 0.025)}
+        />
+      ),
+    )}
+  </g>
+);
+
+/**
+ * Beat 2: the "1932 · WESTERN AUSTRALIA" tag stamps in; a proud veteran farmer in a
+ * slouch hat stands by golden wheat rows under a big sun.
+ */
+export const Beat02Farmland: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(2, "stamp", 12);
+  const pSun = enter(f, 0, 14, 80);
+  const pFarmer = enter(f, 6, 12, 120);
+  const farmerX = interpolate(pFarmer, [0, 1], [-300, 290]);
+  // The farmer stands between the last row behind him and the first row in front.
+  const FOOT_Y = 1295;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={HORIZON} fill={ink.paper} />
+          <g opacity={0.55}>
+            <Sunburst cx={SUN.x} cy={SUN.y} rays={30} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+          </g>
+          <rect x={0} y={0} width={1080} height={HORIZON} fill="url(#ht-mustard)" opacity={0.35} />
+          <Sun cx={SUN.x} cy={interpolate(pSun, [0, 1], [SUN.y + 120, SUN.y])} r={SUN.r} />
+          <Ridge y={HORIZON} seed={11} amp={36} />
+          <Field horizon={HORIZON + 14} stalks={60} />
+          {ROWS.slice(0, BEHIND).map((row, i) => (
+            <WheatRow key={i} row={row} f={f} />
+          ))}
+          <Soldier x={farmerX} y={FOOT_Y} scale={1.85} facing="right" pose="stand" expression="proud" hat="slouch" />
+          {ROWS.slice(BEHIND).map((row, i) => (
+            <WheatRow key={i} row={row} f={f} />
+          ))}
+        </Layer>
+      </PushIn>
+      <Stamp text="1932 · WESTERN AUSTRALIA" color={ink.brick} x={475} y={250} rotateDeg={-4} enterFrame={stampAt} fontSize={46} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base4/src/episodes/ep01/scenes/Beat03Invasion.tsx src/episodes/ep01/scenes/Beat03Invasion.tsx
--- docs/superpowers/sdd/snap/base4/src/episodes/ep01/scenes/Beat03Invasion.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat03Invasion.tsx	2026-12-07 10:47:54
@@ -0,0 +1,154 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Emu } from "../../../kit/figures/Emu";
+import { BeatProps, segLocal } from "../timeline";
+import { Dust, enter, Field, Layer, PanelFrame, PushIn, raysDeg, rng, Ridge, SkyBands, SkyDefs, WheatStalk } from "./parts/Backdrop";
+
+const HORIZON = 700;
+
+type Marcher = { x0: number; appear: number; speed: number; lane: number; phase: number };
+
+/** The flock: each emu pops up over the ridge at `appear` and runs down-left toward us. */
+const MARCHERS: Marcher[] = (() => {
+  const r = rng(303);
+  const out: Marcher[] = [];
+  const n = 84;
+  for (let i = 0; i < n; i++) {
+    out.push({
+      x0: 120 + r() * 1000,
+      appear: Math.floor(Math.pow(i / n, 0.9) * 52 + r() * 6),
+      speed: 0.75 + r() * 0.5,
+      lane: r(),
+      phase: r(),
+    });
+  }
+  return out;
+})();
+
+const marcherState = (m: Marcher, f: number) => {
+  const t = Math.max(0, f - m.appear);
+  // progress toward the viewer: 0 on the ridge, growing with time
+  const p = Math.min(1, (t * m.speed) / 95);
+  const y = HORIZON + 8 + p * (520 + m.lane * 160);
+  const scale = 0.11 + p * 0.32;
+  const x = m.x0 - t * m.speed * (2.2 + p * 2.5);
+  // rising over the ridge in the first few frames
+  const rise = interpolate(t, [0, 6], [40, 0], { extrapolateRight: "clamp" });
+  return { x, y: y + rise, scale, t };
+};
+
+/** Tiny silhouettes lining the horizon, filling in from both edges toward the middle. */
+const HORIZON_ROW: { x: number; appear: number; phase: number }[] = (() => {
+  const r = rng(77);
+  const out: { x: number; appear: number; phase: number }[] = [];
+  for (let x = 30; x < 1060; x += 16 + r() * 10) {
+    const fromEdge = Math.min(x, 1080 - x);
+    out.push({ x, appear: Math.floor(fromEdge / 11 + r() * 6), phase: r() });
+  }
+  return out;
+})();
+
+type Stalk = { x: number; h: number; eatAt: number };
+const PANEL = { x: 56, y: 770, w: 846, h: 500 };
+const PANEL_GROUND = PANEL.y + PANEL.h - 70;
+
+const PANEL_STALKS: Stalk[] = (() => {
+  const r = rng(9);
+  const out: Stalk[] = [];
+  for (let x = PANEL.x + 20; x < PANEL.x + PANEL.w; x += 38 + r() * 18) {
+    out.push({ x, h: 150 + r() * 70, eatAt: 0 });
+  }
+  return out;
+})();
+
+/**
+ * Beat 3: "Then twenty thousand emus showed up. And ate it." The horizon fills with
+ * emus marching in; then a close-up panel slides up: munching emus, wheat vanishing,
+ * a smug emu chewing.
+ */
+export const Beat03Invasion: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const ateIt = segLocal(3, 1); // "And ate it."
+  const panelAt = ateIt - 18;
+  const pPanel = enter(f, panelAt, 13, 130);
+  const panelDy = interpolate(pPanel, [0, 1], [900, 0]);
+  const cycle = (f / 10) % 1;
+  const visible = MARCHERS.filter((m) => f >= m.appear)
+    .map((m) => ({ m, s: marcherState(m, f) }))
+    .sort((a, b) => a.s.y - b.s.y);
+  // stalks get eaten one by one, outward from the hero emu
+  const eatStart = panelAt + 16;
+  const stalkGrow = (s: Stalk) => {
+    const d = Math.abs(s.x - 480);
+    const at = eatStart + d / 14;
+    return interpolate(f, [at, at + 5], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  };
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, HORIZON]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={475} cy={HORIZON} rays={26} color={ink.navy2} altColor={ink.navy} rotateDeg={raysDeg(f, -1)} />
+          <SkyBands y0={420} y1={HORIZON} opacity={0.85} />
+          {/* the far flock appears behind the ridge line */}
+          <Ridge y={HORIZON} seed={8} amp={30} />
+          <Field horizon={HORIZON + 10} stalks={200} />
+          <g filter="url(#silhouette)">
+            {HORIZON_ROW.filter((h) => f >= h.appear).map((h, i) => (
+              <Emu
+                key={i}
+                x={h.x - (f - h.appear) * 0.8}
+                y={HORIZON + 6 + interpolate(f - h.appear, [0, 5], [30, 0], { extrapolateRight: "clamp" })}
+                scale={0.085}
+                facing="left"
+                pose="run"
+                cycle={(cycle + h.phase) % 1}
+              />
+            ))}
+          </g>
+          {visible.map(({ m, s }, i) => (
+            <g key={i}>
+              {s.scale > 0.22 && <Dust x={s.x + 60 * s.scale * 2} y={s.y + 2} r={20 * s.scale * 2} opacity={0.8} />}
+              <Emu x={s.x} y={s.y} scale={s.scale} facing="left" pose="run" expression={s.scale > 0.3 ? "smug" : "neutral"} cycle={(cycle + m.phase) % 1} />
+            </g>
+          ))}
+        </Layer>
+      </PushIn>
+      {f >= panelAt && (
+        <Layer style={{ transform: `translateY(${panelDy}px) rotate(-1.5deg)`, transformOrigin: "475px 1020px" }}>
+          <HalftoneDefs />
+          <SkyDefs />
+          <defs>
+            <clipPath id="b3-panel">
+              <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} />
+            </clipPath>
+          </defs>
+          <PanelFrame x={PANEL.x} y={PANEL.y} w={PANEL.w} h={PANEL.h} fill={ink.paper} />
+          <g clipPath="url(#b3-panel)">
+            <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} fill="url(#ht-mustard)" opacity={0.6} />
+            <Sunburst cx={480} cy={PANEL_GROUND - 120} rays={22} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} radius={900} />
+            <rect x={PANEL.x} y={PANEL_GROUND} width={PANEL.w} height={80} fill={ink.khaki} />
+            <rect x={PANEL.x} y={PANEL_GROUND} width={PANEL.w} height={80} fill="url(#ht-navy)" opacity={0.5} />
+            <path d={`M${PANEL.x},${PANEL_GROUND} L${PANEL.x + PANEL.w},${PANEL_GROUND}`} stroke={ink.outline} strokeWidth={6} />
+            {PANEL_STALKS.map((s, i) => (
+              <WheatStalk key={i} x={s.x} y={PANEL_GROUND + 6} h={s.h} sway={Math.sin(f / 9 + i) * 6} grow={stalkGrow(s)} w={5} />
+            ))}
+            {/* crumbs where stalks were just eaten */}
+            {PANEL_STALKS.map((s, i) => {
+              const g = stalkGrow(s);
+              if (g >= 1 || g <= 0) return null;
+              return <Dust key={`c${i}`} x={s.x} y={PANEL_GROUND - 10} r={16} opacity={0.9} />;
+            })}
+            <Emu x={200} y={PANEL_GROUND + 20} scale={0.68} facing="right" pose="peck" expression="chewing" cycle={(f / 12) % 1} />
+            <Emu x={760} y={PANEL_GROUND + 20} scale={0.68} facing="left" pose="peck" expression="chewing" cycle={(f / 12 + 0.4) % 1} />
+            <Emu x={480} y={PANEL_GROUND + 30} scale={0.98} facing="right" pose="stand" expression="chewing" cycle={(f / 12) % 1} />
+          </g>
+        </Layer>
+      )}
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base4/src/episodes/ep01/scenes/Beat04Army.tsx src/episodes/ep01/scenes/Beat04Army.tsx
--- docs/superpowers/sdd/snap/base4/src/episodes/ep01/scenes/Beat04Army.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat04Army.tsx	2026-12-07 10:48:31
@@ -0,0 +1,115 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { bodyFont, titleFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Soldier } from "../../../kit/figures/Soldier";
+import { LewisGun } from "../../../kit/figures/LewisGun";
+import { Plate } from "../../../kit/figures/shared";
+import { BeatProps, segLocal } from "../timeline";
+import { enter, Layer, PushIn, raysDeg, SkyDefs } from "./parts/Backdrop";
+
+/** Wooden ammo crate, ground centre at (x, y), about 200 x 150 px at scale 1. */
+const AmmoCrate: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => {
+  const w = 6 / scale;
+  const off = 3 / scale;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <path d="M-104,-6 L110,-6 L120,8 L-114,8Z" fill={ink.outline} opacity={0.3} />
+      {/* lid */}
+      <Plate d="M-106,-158 L106,-158 L106,-128 L-106,-128Z" fill={ink.khaki} ht="ht-navy" htOpacity={0.5} w={w} off={off} />
+      {/* box */}
+      <Plate d="M-98,-128 L98,-128 L98,0 L-98,0Z" fill={ink.mustard} ht="ht-brick" htOpacity={0.35} w={w} off={off} />
+      <path d="M-98,-86 L98,-86 M-98,-44 L98,-44" stroke={ink.outline} strokeWidth={w * 0.5} opacity={0.5} />
+      {/* rope handles */}
+      <path d="M-98,-96 q-20,10 0,22 M98,-96 q20,10 0,22" stroke={ink.outline} strokeWidth={w} fill="none" strokeLinecap="round" />
+      {/* stencil */}
+      <rect x={-84} y={-116} width={168} height={92} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.7} />
+      <text x={0} y={-56} textAnchor="middle" fontFamily={titleFont} fontSize={60} fill={ink.brick} textLength={148} lengthAdjust="spacingAndGlyphs">
+        10,000
+      </text>
+      <text x={0} y={-32} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={19} letterSpacing={4} fill={ink.outline}>
+        ROUNDS
+      </text>
+    </g>
+  );
+};
+
+/** Springy pop-in: scale with overshoot, plus a starburst flash. */
+const Pop: React.FC<{ f: number; at: number; x: number; y: number; flashDy?: number; children: React.ReactNode }> = ({ f, at, x, y, flashDy = 80, children }) => {
+  if (f < at) return null;
+  const p = enter(f, at, 9, 220);
+  const s = interpolate(p, [0, 1], [0.2, 1]);
+  const t = f - at;
+  const flash = interpolate(t, [0, 3, 10], [0, 1, 0], { extrapolateRight: "clamp" });
+  const pts: string[] = [];
+  for (let i = 0; i < 16; i++) {
+    const a = (i / 16) * Math.PI * 2;
+    const r = i % 2 ? 50 : 105;
+    pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
+  }
+  return (
+    <g>
+      {flash > 0.01 && (
+        <g transform={`translate(${x},${y - flashDy}) scale(${0.7 + flash * 0.7})`} opacity={flash}>
+          <path d={`M${pts.join(" L")}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
+        </g>
+      )}
+      <g transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>{children}</g>
+    </g>
+  );
+};
+
+const SHELF_Y = 1225;
+
+/**
+ * Beat 4: the Major salutes in front of a sunburst; the army's whole contribution pops
+ * in poster-style, one item per word: soldier, soldier, gun, gun, a crate of 10,000.
+ */
+export const Beat04Army: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const pMajor = enter(f, 2, 12, 120);
+  const majorY = interpolate(pMajor, [0, 1], [1400, 905]);
+  const soldiersAt = segLocal(4, 2); // "two soldiers."
+  const gunsAt = segLocal(4, 3); // "Two machine guns."
+  const crateAt = segLocal(4, 4) + 8; // "And ten thousand bullets."
+  const pShelf = enter(f, soldiersAt - 10, 14, 140);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 700]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={475} cy={600} rays={28} color={ink.brick} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-brick)" opacity={0.25} />
+          {/* stage the Major stands on */}
+          <path d="M0,885 L1080,885 L1080,1920 L0,1920Z" fill={ink.khaki} />
+          <path d="M0,885 L1080,885 L1080,1920 L0,1920Z" fill="url(#ht-navy)" opacity={0.55} />
+          <path d="M0,885 L1080,885" stroke={ink.outline} strokeWidth={7} />
+          <Soldier x={475} y={majorY} scale={1.5} facing="right" pose="salute" expression="proud" hat="peaked" />
+          {/* the display shelf the reinforcements pop onto */}
+          <g transform={`translate(0,${interpolate(pShelf, [0, 1], [500, 0])})`}>
+            <path d={`M40,${SHELF_Y} L910,${SHELF_Y} L930,${SHELF_Y + 44} L20,${SHELF_Y + 44}Z`} fill={ink.outline} transform="translate(8,8)" />
+            <path d={`M40,${SHELF_Y} L910,${SHELF_Y} L930,${SHELF_Y + 44} L20,${SHELF_Y + 44}Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+          </g>
+          <Pop f={f} at={soldiersAt} x={135} y={SHELF_Y} flashDy={130}>
+            <Soldier x={135} y={SHELF_Y} scale={0.74} facing="right" pose="stand" expression="neutral" hat="slouch" />
+          </Pop>
+          <Pop f={f} at={soldiersAt + 10} x={292} y={SHELF_Y} flashDy={130}>
+            <Soldier x={292} y={SHELF_Y} scale={0.74} facing="left" pose="stand" expression="neutral" hat="slouch" />
+          </Pop>
+          <Pop f={f} at={gunsAt} x={460} y={SHELF_Y}>
+            <LewisGun x={455} y={SHELF_Y} scale={0.62} angleDeg={30} />
+          </Pop>
+          <Pop f={f} at={gunsAt + 12} x={638} y={SHELF_Y}>
+            <LewisGun x={633} y={SHELF_Y} scale={0.62} angleDeg={30} />
+          </Pop>
+          <Pop f={f} at={crateAt} x={812} y={SHELF_Y} flashDy={90}>
+            <AmmoCrate x={812} y={SHELF_Y} scale={1.05} />
+          </Pop>
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base4/src/episodes/ep01/scenes/Beat05Scatter.tsx src/episodes/ep01/scenes/Beat05Scatter.tsx
--- docs/superpowers/sdd/snap/base4/src/episodes/ep01/scenes/Beat05Scatter.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat05Scatter.tsx	2026-12-07 10:49:12
@@ -0,0 +1,197 @@
+import React from "react";
+import { Easing, interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { bodyFont, titleFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Emu } from "../../../kit/figures/Emu";
+import { Soldier } from "../../../kit/figures/Soldier";
+import { BeatProps, sfxLocal } from "../timeline";
+import { Dust, enter, Layer, PushIn, rng, SkyDefs, SpeedLines } from "./parts/Backdrop";
+
+const C: [number, number] = [475, 820]; // flock centre on the map
+
+/** Map-like field: paddock patches, fence lines, contour rings. */
+const MapField: React.FC = () => {
+  const r = rng(55);
+  const patches = [];
+  const cols = [ink.mustard, ink.khaki, ink.mustard, ink.paper];
+  for (let gy = 0; gy < 6; gy++) {
+    for (let gx = 0; gx < 4; gx++) {
+      const x = -40 + gx * 290 + (r() - 0.5) * 40;
+      const y = 120 + gy * 300 + (r() - 0.5) * 40;
+      const fill = cols[Math.floor(r() * cols.length)];
+      const d = `M${x},${y} L${x + 280 + r() * 20},${y + (r() - 0.5) * 30} L${x + 290},${y + 290} L${x - 10 + r() * 20},${y + 280}Z`;
+      patches.push(
+        <g key={`${gx}-${gy}`}>
+          <path d={d} fill={fill} opacity={fill === ink.paper ? 0.6 : 0.75} />
+          {fill !== ink.paper && <path d={d} fill={r() > 0.5 ? "url(#ht-brick)" : "url(#ht-navy)"} opacity={0.22} />}
+          {/* crop rows */}
+          {fill === ink.mustard && (
+            <path
+              d={Array.from({ length: 7 }, (_, k) => `M${x + 20},${y + 30 + k * 36} L${x + 260},${y + 24 + k * 36}`).join(" ")}
+              stroke={ink.brick}
+              strokeWidth={3}
+              opacity={0.45}
+            />
+          )}
+          <path d={d} fill="none" stroke={ink.outline} strokeWidth={3} strokeDasharray="14 9" opacity={0.6} />
+        </g>,
+      );
+    }
+  }
+  return (
+    <g>
+      <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} />
+      {patches}
+      {[160, 300, 460].map((rr, i) => (
+        <circle key={i} cx={C[0]} cy={C[1]} r={rr} fill="none" stroke={ink.navy} strokeWidth={3} opacity={0.35} strokeDasharray={i === 2 ? "4 10" : undefined} />
+      ))}
+    </g>
+  );
+};
+
+/** A small compass rose. */
+const Compass: React.FC<{ x: number; y: number }> = ({ x, y }) => (
+  <g transform={`translate(${x},${y})`}>
+    <circle r={52} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
+    <path d="M0,-46 L12,0 L0,46 L-12,0Z" fill={ink.navy} stroke={ink.outline} strokeWidth={3} />
+    <path d="M0,-46 L12,0 L-12,0Z" fill={ink.brick} />
+    <path d="M-46,0 L0,-9 L46,0 L0,9Z" fill={ink.outline} opacity={0.75} />
+    <text y={-62} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
+      N
+    </text>
+  </g>
+);
+
+type Group = { ang: number; dist: number; n: number; seed: number };
+/** Directions the flock splits into (deg, 0 = right, + = down on screen). */
+const GROUPS: Group[] = [
+  { ang: -150, dist: 400, n: 3, seed: 1 },
+  { ang: -70, dist: 360, n: 2, seed: 2 },
+  { ang: -35, dist: 380, n: 3, seed: 3 },
+  { ang: 10, dist: 380, n: 2, seed: 4 },
+  { ang: 60, dist: 420, n: 3, seed: 5 },
+  { ang: 120, dist: 400, n: 2, seed: 6 },
+  { ang: 175, dist: 400, n: 3, seed: 7 },
+];
+const GROUP_OFFSETS: [number, number][] = [
+  [0, 0],
+  [-46, -26],
+  [-38, 30],
+];
+
+/**
+ * Beat 5: a campaign-map field seen from above. The flock bursts into small groups
+ * racing outward along dashed arrows, with speed lines; the soldier in the middle spins.
+ */
+export const Beat05Scatter: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const burst = sfxLocal(5, "whoosh", 15);
+  const pTag = enter(f, 0, 12, 140);
+  const DASH = 120;
+  const prog = interpolate(f, [burst, burst + DASH], [0, 1], {
+    extrapolateLeft: "clamp",
+    extrapolateRight: "clamp",
+    easing: Easing.out(Easing.quad),
+  });
+  const drift = Math.max(0, f - burst - DASH) * 0.4; // keep creeping outward after the dash
+  const cycle = (f / 10) % 1;
+  // pre-burst: the soldier tiptoes up from below toward the tight flock
+  const soldierY = interpolate(f, [0, burst], [1180, 1040], { extrapolateRight: "clamp" });
+  const spinning = f >= burst + 4;
+  const spinFlip = Math.floor(f / 5) % 2 === 0 ? "right" : "left";
+  const arrowsDraw = interpolate(f, [burst, burst + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+
+  const emus: { x: number; y: number; dir: number; ux: number; uy: number; moving: boolean; key: string }[] = [];
+  GROUPS.forEach((g, gi) => {
+    const a = (g.ang * Math.PI) / 180;
+    const d = prog * g.dist + drift * (g.dist / 400);
+    const gx = C[0] + Math.cos(a) * d;
+    const gy = C[1] + Math.sin(a) * d * 0.95;
+    const r = rng(g.seed);
+    for (let k = 0; k < g.n; k++) {
+      // before the burst everyone is huddled in one big flock
+      const hx = C[0] + Math.cos(a) * 70 + (r() - 0.5) * 60;
+      const hy = C[1] + Math.sin(a) * 50 + (r() - 0.5) * 30;
+      const ox = GROUP_OFFSETS[k][0] * (Math.cos(a) >= 0 ? 1 : -1);
+      const oy = GROUP_OFFSETS[k][1];
+      const blend = Math.min(1, prog / 0.25);
+      const x = hx + (gx + ox - hx) * blend;
+      const y = hy + (gy + oy - hy) * blend;
+      emus.push({ x, y, dir: Math.cos(a) >= 0 ? 1 : -1, ux: Math.cos(a), uy: Math.sin(a), moving: prog > 0, key: `${gi}-${k}` });
+    }
+  });
+  emus.sort((p, q) => p.y - q.y);
+
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[C[0], C[1]]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <MapField />
+          {/* dashed campaign arrows */}
+          {GROUPS.map((g, i) => {
+            const a = (g.ang * Math.PI) / 180;
+            const len = (g.dist + 40) * arrowsDraw;
+            if (len < 10) return null;
+            const x1 = C[0] + Math.cos(a) * 90;
+            const y1 = C[1] + Math.sin(a) * 90 * 0.95;
+            const x2 = C[0] + Math.cos(a) * (90 + len);
+            const y2 = C[1] + Math.sin(a) * (90 + len) * 0.95;
+            const hx = Math.cos(a);
+            const hy = Math.sin(a);
+            const head = `M${x2 + hx * 26},${y2 + hy * 26} L${x2 - hy * 18},${y2 + hx * 18} L${x2 + hy * 18},${y2 - hx * 18}Z`;
+            return (
+              <g key={i}>
+                <path d={`M${x1},${y1} L${x2},${y2}`} stroke={ink.brick} strokeWidth={9} strokeDasharray="22 14" strokeLinecap="round" />
+                <path d={head} fill={ink.brick} stroke={ink.outline} strokeWidth={4} strokeLinejoin="round" />
+              </g>
+            );
+          })}
+          {/* the soldier's starting X on the map */}
+          <path d={`M${C[0] - 22},${C[1] - 22} l44,44 M${C[0] + 22},${C[1] - 22} l-44,44`} stroke={ink.navy} strokeWidth={10} strokeLinecap="round" opacity={0.7} />
+          {emus.map((e) => (
+            <g key={e.key}>
+              {e.moving && prog < 0.98 && <SpeedLines x={e.x - e.ux * 40} y={e.y - 45 - e.uy * 30} dx={e.ux} dy={e.uy} len={70} spread={26} n={3} w={4} />}
+              {e.moving && prog > 0.05 && prog < 0.9 && <Dust x={e.x - e.dir * 40} y={e.y} r={12} opacity={0.85} />}
+              <Emu x={e.x} y={e.y} scale={0.3} facing={e.dir > 0 ? "right" : "left"} pose="run" expression="smug" cycle={(cycle + (e.key.length % 3) * 0.3) % 1} />
+            </g>
+          ))}
+          <g transform={spinning ? `rotate(${Math.sin(f / 3) * 8} ${C[0]} ${soldierY - 120})` : undefined}>
+            <Soldier
+              x={C[0]}
+              y={soldierY}
+              scale={0.62}
+              facing={spinning ? spinFlip : "right"}
+              pose={spinning ? "spin" : "stand"}
+              expression={spinning ? "shocked" : "gritted"}
+              hat="slouch"
+            />
+          </g>
+          <Compass x={850} y={290} />
+        </Layer>
+      </PushIn>
+      {/* map legend plate */}
+      <div
+        style={{
+          position: "absolute",
+          left: 70,
+          top: 200,
+          transform: `translateX(${interpolate(pTag, [0, 1], [-500, 0])}px) rotate(-2deg)`,
+          background: ink.navy,
+          border: `6px solid ${ink.outline}`,
+          boxShadow: `9px 10px 0 ${ink.outline}`,
+          padding: "10px 26px 12px",
+          color: ink.paper,
+          fontFamily: titleFont,
+          fontSize: 58,
+          letterSpacing: 2,
+          lineHeight: 1,
+        }}
+      >
+        EMU MOVEMENTS
+      </div>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base4/src/episodes/ep01/scenes/Placeholder.tsx src/episodes/ep01/scenes/Placeholder.tsx
--- docs/superpowers/sdd/snap/base4/src/episodes/ep01/scenes/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Placeholder.tsx	2026-12-07 10:43:41
@@ -0,0 +1,19 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { titleFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { BeatProps } from "../timeline";
+
+/** Stand-in for scenes built in a later task: a plain sheet showing the beat number. */
+export const placeholder = (n: number) => {
+  const Scene: React.FC<BeatProps> = () => (
+    <Paper>
+      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingRight: 130, paddingBottom: 300 }}>
+        <div style={{ fontFamily: titleFont, fontSize: 220, color: ink.navy }}>BEAT {n}</div>
+      </AbsoluteFill>
+    </Paper>
+  );
+  Scene.displayName = `Beat${n}Placeholder`;
+  return Scene;
+};
diff --color -ruN docs/superpowers/sdd/snap/base4/src/episodes/ep01/scenes/parts/Backdrop.tsx src/episodes/ep01/scenes/parts/Backdrop.tsx
--- docs/superpowers/sdd/snap/base4/src/episodes/ep01/scenes/parts/Backdrop.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/parts/Backdrop.tsx	2026-12-07 10:43:21
@@ -0,0 +1,265 @@
+import React from "react";
+import { AbsoluteFill, interpolate, spring } from "remotion";
+import { ink } from "../../../../kit/palette";
+import { ell } from "../../../../kit/figures/shared";
+
+export const W = 1080;
+export const H = 1920;
+export const FPS = 30;
+
+/** Deterministic PRNG (mulberry32). */
+export const rng = (seed: number) => {
+  let a = seed;
+  return () => {
+    a |= 0;
+    a = (a + 0x6d2b79f5) | 0;
+    let t = Math.imul(a ^ (a >>> 15), 1 | a);
+    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
+    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
+  };
+};
+
+/** Springy 0..1 entrance from a beat-local frame (damping ~12). */
+export const enter = (frame: number, at: number, damping = 12, stiffness = 140) =>
+  spring({ frame: frame - at, fps: FPS, config: { damping, stiffness, mass: 0.8 } });
+
+/** Sunburst rotation in degrees at ~6 deg/s. */
+export const raysDeg = (frame: number, dir = 1) => (frame / FPS) * 6 * dir;
+
+/** Slow camera push-in (1 -> 1.06 over the beat) around an origin; wraps HTML layers. */
+export const PushIn: React.FC<{
+  frame: number;
+  duration: number;
+  origin?: [number, number];
+  shake?: [number, number];
+  children: React.ReactNode;
+}> = ({ frame, duration, origin = [475, 900], shake = [0, 0], children }) => {
+  const s = interpolate(frame, [0, duration], [1, 1.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  return (
+    <AbsoluteFill
+      style={{
+        transform: `translate(${shake[0]}px, ${shake[1]}px) scale(${s})`,
+        transformOrigin: `${origin[0]}px ${origin[1]}px`,
+      }}
+    >
+      {children}
+    </AbsoluteFill>
+  );
+};
+
+/** A decaying camera jolt starting at `at`. */
+export const jolt = (frame: number, at: number, amp = 14, len = 12): [number, number] => {
+  const t = frame - at;
+  if (t < 0 || t > len) return [0, 0];
+  const k = (1 - t / len) * amp;
+  return [Math.sin(t * 2.7) * k, Math.cos(t * 3.3) * k * 0.6];
+};
+
+/** A full-frame <svg> layer in screen coordinates. */
+export const Layer: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
+  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>
+    {children}
+  </svg>
+);
+
+/** Paper-dot pattern + growing-dot halftone bands, for skies. Render once per svg. */
+export const SkyDefs: React.FC = () => (
+  <defs>
+    {[2.2, 3.2, 4.2, 5.2, 6.2, 7.2].map((r, i) => (
+      <pattern key={i} id={`sky-dot-${i}`} width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
+        <circle cx={9} cy={9} r={r} fill={ink.paper} />
+      </pattern>
+    ))}
+    <pattern id="ht-paper" width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
+      <circle cx={5} cy={5} r={3} fill={ink.paper} />
+    </pattern>
+    <pattern id="ht-ink" width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
+      <circle cx={5} cy={5} r={2.6} fill={ink.outline} />
+    </pattern>
+    {/* solid off-black silhouette of whatever it is applied to */}
+    <filter id="silhouette" x="-20%" y="-20%" width="140%" height="140%">
+      <feFlood floodColor={ink.outline} result="f" />
+      <feComposite in="f" in2="SourceAlpha" operator="in" />
+    </filter>
+  </defs>
+);
+
+/** Halftone dot bands that fade a sky into the horizon (needs SkyDefs). */
+export const SkyBands: React.FC<{ y0: number; y1: number; opacity?: number }> = ({ y0, y1, opacity = 1 }) => {
+  const n = 6;
+  const h = (y1 - y0) / n;
+  return (
+    <g opacity={opacity}>
+      {Array.from({ length: n }).map((_, i) => (
+        <rect key={i} x={0} y={y0 + i * h} width={W} height={h + 1} fill={`url(#sky-dot-${i})`} />
+      ))}
+    </g>
+  );
+};
+
+/** The poster sun: brick ring, mustard core, inked. */
+export const Sun: React.FC<{ cx: number; cy: number; r: number; core?: number }> = ({ cx, cy, r, core = 0.64 }) => (
+  <g>
+    <circle cx={cx + 8} cy={cy + 6} r={r} fill={ink.outline} opacity={0.9} />
+    <circle cx={cx} cy={cy} r={r} fill={ink.brick} />
+    <circle cx={cx} cy={cy} r={r} fill="url(#ht-ink)" opacity={0.25} />
+    <circle cx={cx} cy={cy} r={r * core} fill={ink.mustard} />
+    <circle cx={cx} cy={cy} r={r * core} fill="none" stroke={ink.outline} strokeWidth={5} />
+    <circle cx={cx} cy={cy} r={r} fill="none" stroke={ink.outline} strokeWidth={7} />
+  </g>
+);
+
+/** Distant khaki ridge sitting on the horizon. */
+export const Ridge: React.FC<{ y: number; seed?: number; amp?: number; fill?: string }> = ({ y, seed = 3, amp = 50, fill = ink.khaki }) => {
+  const r = rng(seed);
+  const p: string[] = [`M-20,${y + 20}`];
+  for (let x = -20; x <= W + 40; x += 120 + r() * 80) p.push(`L${x.toFixed(0)},${(y - 18 - r() * amp).toFixed(0)}`);
+  p.push(`L${W + 40},${y + 20}Z`);
+  const d = p.join(" ");
+  return (
+    <g>
+      <path d={d} fill={fill} />
+      <path d={d} fill="url(#ht-navy)" opacity={0.55} />
+      <path d={d} fill="none" stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+    </g>
+  );
+};
+
+/** Ploughed mustard field from the horizon down, with perspective furrows and stubble. */
+export const Field: React.FC<{ horizon: number; vx?: number; seed?: number; stalks?: number; color?: string }> = ({
+  horizon,
+  vx = 475,
+  seed = 77,
+  stalks = 380,
+  color = ink.mustard,
+}) => {
+  const r = rng(seed);
+  const furrows = [];
+  for (let i = -16; i <= 16; i++) {
+    furrows.push(<path key={i} d={`M${vx + i * 7},${horizon} L${vx + i * 150},${H}`} stroke={ink.brick} strokeWidth={3} opacity={0.5} />);
+  }
+  const marks = [];
+  for (let i = 0; i < stalks; i++) {
+    const t = Math.pow(r(), 1.6);
+    const y = horizon + 10 + t * (H - horizon);
+    const x = r() * W;
+    const sc = 0.3 + t * 1.5;
+    const h = 22 * sc;
+    const lean = (r() - 0.5) * 9 * sc;
+    marks.push(
+      <path
+        key={i}
+        d={`M${x.toFixed(1)},${y.toFixed(1)} q${(lean * 0.4).toFixed(1)},${(-h * 0.6).toFixed(1)} ${lean.toFixed(1)},${(-h).toFixed(1)}`}
+        stroke={i % 3 ? ink.khaki : ink.brick}
+        strokeWidth={Math.max(2, 3 * sc)}
+        fill="none"
+        strokeLinecap="round"
+      />,
+    );
+  }
+  return (
+    <g>
+      <rect x={0} y={horizon} width={W} height={H - horizon} fill={color} />
+      <rect x={0} y={horizon} width={W} height={H - horizon} fill="url(#ht-brick)" opacity={0.35} />
+      {furrows}
+      {marks}
+      <path d={`M0,${horizon} L${W},${horizon}`} stroke={ink.outline} strokeWidth={6} />
+    </g>
+  );
+};
+
+/** One wheat stalk with an ear of grain, foot at (x, y). `grow` 0..1 shrinks it into the ground. */
+export const WheatStalk: React.FC<{ x: number; y: number; h: number; sway?: number; grow?: number; w?: number }> = ({
+  x,
+  y,
+  h,
+  sway = 0,
+  grow = 1,
+  w = 4,
+}) => {
+  if (grow <= 0.01) return null;
+  const hh = h * grow;
+  const tipX = x + sway;
+  const tipY = y - hh;
+  const ear = Math.max(6, h * 0.11);
+  const grains = [0, 1, 2, 3].map((i) => {
+    const gy = tipY + i * ear * 0.62;
+    return (
+      <g key={i}>
+        <path d={ell(tipX - ear * 0.32, gy, ear * 0.3, ear * 0.48)} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
+        <path d={ell(tipX + ear * 0.32, gy, ear * 0.3, ear * 0.48)} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
+      </g>
+    );
+  });
+  const stem = `M${x},${y} Q${x + sway * 0.2},${y - hh * 0.5} ${tipX},${tipY + ear * 1.6}`;
+  return (
+    <g>
+      <path d={stem} stroke={ink.outline} strokeWidth={w + 4} fill="none" strokeLinecap="round" />
+      <path d={stem} stroke={ink.mustard} strokeWidth={w} fill="none" strokeLinecap="round" />
+      {grow > 0.5 && grains}
+      {grow > 0.5 && (
+        <path d={`M${tipX},${tipY - ear * 0.2} l${sway * 0.1},${-ear * 1.1}`} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinecap="round" />
+      )}
+    </g>
+  );
+};
+
+/** Speed lines trailing behind something moving in direction (dx, dy). */
+export const SpeedLines: React.FC<{ x: number; y: number; dx: number; dy: number; len?: number; spread?: number; n?: number; w?: number }> = ({
+  x,
+  y,
+  dx,
+  dy,
+  len = 90,
+  spread = 50,
+  n = 3,
+  w = 5,
+}) => {
+  const l = Math.hypot(dx, dy) || 1;
+  const ux = dx / l;
+  const uy = dy / l;
+  return (
+    <g stroke={ink.outline} strokeWidth={w} strokeLinecap="round">
+      {Array.from({ length: n }).map((_, i) => {
+        const o = (i - (n - 1) / 2) * (spread / Math.max(1, n - 1)) * 2;
+        const sx = x - ux * 20 - uy * o;
+        const sy = y - uy * 20 + ux * o;
+        const ll = len * (i % 2 ? 0.7 : 1);
+        return <path key={i} d={`M${sx.toFixed(1)},${sy.toFixed(1)} l${(-ux * ll).toFixed(1)},${(-uy * ll).toFixed(1)}`} />;
+      })}
+    </g>
+  );
+};
+
+/** A puff of cartoon dust (inked cream blobs with brick halftone). */
+export const Dust: React.FC<{ x: number; y: number; r: number; opacity?: number }> = ({ x, y, r, opacity = 1 }) => {
+  const bits = [
+    [0, 0, 1],
+    [-0.9, 0.1, 0.8],
+    [0.8, 0.05, 0.75],
+    [-0.3, -0.55, 0.8],
+    [0.35, -0.45, 0.7],
+  ];
+  const sw = Math.max(2.2, r * 0.08);
+  return (
+    <g transform={`translate(${x},${y})`} opacity={opacity}>
+      {bits.map(([dx, dy, k], i) => (
+        <circle key={`s${i}`} cx={dx * r} cy={dy * r} r={k * r} fill={ink.outline} stroke={ink.outline} strokeWidth={sw * 2} />
+      ))}
+      {bits.map(([dx, dy, k], i) => (
+        <circle key={`f${i}`} cx={dx * r} cy={dy * r} r={k * r} fill={ink.paper} />
+      ))}
+      {bits.slice(0, 3).map(([dx, dy, k], i) => (
+        <circle key={`h${i}`} cx={dx * r + r * 0.12} cy={dy * r + r * 0.28} r={k * r * 0.7} fill="url(#ht-brick)" />
+      ))}
+    </g>
+  );
+};
+
+/** Inked panel frame with an off-register shadow (comic-panel inset). */
+export const PanelFrame: React.FC<{ x: number; y: number; w: number; h: number; fill?: string }> = ({ x, y, w, h, fill = ink.paper }) => (
+  <g>
+    <rect x={x + 12} y={y + 14} width={w} height={h} fill={ink.outline} />
+    <rect x={x} y={y} width={w} height={h} fill={fill} stroke={ink.outline} strokeWidth={8} />
+  </g>
+);
diff --color -ruN docs/superpowers/sdd/snap/base4/src/episodes/ep01/timeline.ts src/episodes/ep01/timeline.ts
--- docs/superpowers/sdd/snap/base4/src/episodes/ep01/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep01/timeline.ts	2026-12-07 10:42:04
@@ -0,0 +1,87 @@
+import raw from "../../../episodes/ep01-emu-war/timeline.json";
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
+/** Beat-local frame where the voice clip starts. */
+export const voLocal = (n: number) => beat(n).voStartFrame - beat(n).startFrame;
+
+/**
+ * Voiced segments of each voice clip, in seconds from the clip start.
+ * Measured with ffmpeg silencedetect (noise -35 dB, min pause 0.18 s); the pauses
+ * fall on the caption's punctuation, so captions and scene cues can follow George.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [
+    [0, 1.432],
+    [1.73, 3.151],
+    [3.782, 4.946],
+  ],
+  2: [
+    [0, 1.337],
+    [1.651, 5.44],
+  ],
+  3: [
+    [0, 2.734],
+    [3.155, 4.01],
+  ],
+  4: [
+    [0, 1.93],
+    [2.498, 3.413],
+    [3.881, 4.775],
+    [5.24, 6.318],
+    [6.679, 8.585],
+  ],
+  5: [
+    [0, 1.473],
+    [1.717, 5.61],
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
+export type BeatProps = {
+  /** Beat-local frame (0 = first frame of this beat). */
+  beatFrame: number;
+  durationInFrames: number;
+};
diff --color -ruN docs/superpowers/sdd/snap/base4/src/kit/Captions.tsx src/kit/Captions.tsx
--- docs/superpowers/sdd/snap/base4/src/kit/Captions.tsx	1970-01-01 08:00:00
+++ src/kit/Captions.tsx	2026-12-07 10:42:23
@@ -0,0 +1,158 @@
+import React from "react";
+import { interpolate, useCurrentFrame } from "remotion";
+import { bodyFont } from "./fonts";
+import { ink } from "./palette";
+
+export type CaptionLine = {
+  text: string;
+  /** Absolute frame where the voice line starts. */
+  startFrame: number;
+  /** Absolute frame (exclusive) where the voice line ends. Nothing shows after it. */
+  endFrame: number;
+  /**
+   * Optional voiced segments as absolute [start, end) frames. When there is one per
+   * punctuation phrase, each phrase's words are spread over its own segment, so the
+   * captions pause where the narrator pauses.
+   */
+  segments?: [number, number][];
+};
+
+type TimedWord = { text: string; start: number };
+type Chunk = { words: string[]; start: number; end: number };
+
+const weight = (w: string) => w.replace(/[^A-Za-z0-9']/g, "").length + 2;
+const endsPhrase = (w: string) => /[.,?!…]$/.test(w);
+
+/** Spread words over [a, b) by length weight. */
+const spread = (words: string[], a: number, b: number): TimedWord[] => {
+  const total = words.reduce((s, w) => s + weight(w), 0) || 1;
+  let acc = 0;
+  return words.map((text) => {
+    const start = a + Math.floor((acc / total) * (b - a));
+    acc += weight(text);
+    return { text, start };
+  });
+};
+
+const timeWords = (line: CaptionLine): TimedWord[] => {
+  const words = line.text.split(/\s+/).filter(Boolean);
+  const phrases: string[][] = [];
+  let cur: string[] = [];
+  for (const w of words) {
+    cur.push(w);
+    if (endsPhrase(w)) {
+      phrases.push(cur);
+      cur = [];
+    }
+  }
+  if (cur.length) phrases.push(cur);
+  const segs = line.segments;
+  if (segs && segs.length === phrases.length) {
+    return phrases.flatMap((p, i) => spread(p, segs[i][0], segs[i][1]));
+  }
+  return spread(words, line.startFrame, line.endFrame);
+};
+
+/** Short readable groups: break after punctuation, or at maxChars / maxWords. */
+export const chunkLine = (line: CaptionLine, maxChars = 22, maxWords = 4): Chunk[] => {
+  const words = timeWords(line);
+  const chunks: Chunk[] = [];
+  let cur: TimedWord[] = [];
+  const flush = () => {
+    if (!cur.length) return;
+    chunks.push({ words: cur.map((w) => w.text), start: cur[0].start, end: 0 });
+    cur = [];
+  };
+  for (const w of words) {
+    const len = cur.map((c) => c.text).join(" ").length;
+    if (cur.length && (len + 1 + w.text.length > maxChars || cur.length >= maxWords)) flush();
+    cur.push(w);
+    if (endsPhrase(w.text)) flush();
+  }
+  flush();
+  // Each chunk holds until the next starts; the last ends exactly with the voice.
+  chunks.forEach((c, i) => {
+    c.start = Math.max(line.startFrame, c.start);
+    c.end = i + 1 < chunks.length ? chunks[i + 1].start : line.endFrame;
+  });
+  return chunks.filter((c) => c.end > c.start);
+};
+
+/** Bottom edge of the caption plate (screen px). Shorts UI starts at 1498. */
+export const CAPTION_BOTTOM = 1470;
+const CENTER_X = 475; // centred between the left frame and the right 12% zone (x 950)
+const MAX_W = 860;
+
+/**
+ * Burned-in captions: Oswald 700, cream on a navy rounded plate with an off-black
+ * outline. Words with digits print in mustard. Only visible while the line is voiced.
+ */
+export const Captions: React.FC<{ lines: CaptionLine[]; fontSize?: number }> = ({ lines, fontSize = 64 }) => {
+  const frame = useCurrentFrame();
+  const chunks = React.useMemo(() => lines.flatMap((l) => chunkLine(l)), [lines]);
+  const chunk = chunks.find((c) => frame >= c.start && frame < c.end);
+  if (!chunk) return null;
+  const t = frame - chunk.start;
+  const pop = interpolate(t, [0, 3, 6], [0.86, 1.05, 1], { extrapolateRight: "clamp" });
+  return (
+    <div
+      style={{
+        position: "absolute",
+        left: CENTER_X - MAX_W / 2,
+        width: MAX_W,
+        bottom: 1920 - CAPTION_BOTTOM,
+        display: "flex",
+        justifyContent: "center",
+        pointerEvents: "none",
+      }}
+    >
+      <div
+        style={{
+          position: "relative",
+          maxWidth: MAX_W,
+          transform: `scale(${pop})`,
+          transformOrigin: "50% 100%",
+        }}
+      >
+        {/* off-register shadow plate */}
+        <div
+          style={{
+            position: "absolute",
+            inset: 0,
+            transform: "translate(9px, 10px)",
+            background: ink.outline,
+            borderRadius: 26,
+          }}
+        />
+        <div
+          style={{
+            position: "relative",
+            background: ink.navy,
+            border: `6px solid ${ink.outline}`,
+            borderRadius: 26,
+            padding: "14px 34px 18px",
+            boxSizing: "border-box",
+            fontFamily: bodyFont,
+            fontWeight: 700,
+            fontSize,
+            lineHeight: 1.12,
+            letterSpacing: 1,
+            textTransform: "uppercase",
+            textAlign: "center",
+            color: ink.paper,
+            // never more than 2 lines: chunks are at most ~22 characters
+            maxHeight: fontSize * 1.12 * 2 + 32 + 12,
+            overflow: "hidden",
+          }}
+        >
+          {chunk.words.map((w, i) => (
+            <span key={i} style={{ color: /\d/.test(w) ? ink.mustard : ink.paper }}>
+              {w}
+              {i < chunk.words.length - 1 ? " " : ""}
+            </span>
+          ))}
+        </div>
+      </div>
+    </div>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base4/src/kit/EndCard.tsx src/kit/EndCard.tsx
--- docs/superpowers/sdd/snap/base4/src/kit/EndCard.tsx	1970-01-01 08:00:00
+++ src/kit/EndCard.tsx	2026-12-07 10:42:42
@@ -0,0 +1,103 @@
+import React from "react";
+import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
+import { Paper } from "./Paper";
+import { HalftoneDefs } from "./Halftone";
+import { Sunburst } from "./Sunburst";
+import { bodyFont, titleFont } from "./fonts";
+import { ink } from "./palette";
+
+const CX = 475; // centred in the safe area (right 12% is Shorts UI)
+
+/**
+ * End card: navy sunburst, "WEIRD HISTORY" in Anton (mustard, brick extruded shadow),
+ * "Follow Got Everything Covered" in Oswald, cream. `enterFrame` is in the caller's frame space.
+ */
+export const EndCard: React.FC<{ enterFrame?: number }> = ({ enterFrame = 0 }) => {
+  const frame = useCurrentFrame();
+  const { fps } = useVideoConfig();
+  const t = frame - enterFrame;
+  const p1 = spring({ frame: t - 2, fps, config: { damping: 10, stiffness: 170, mass: 0.8 } });
+  const p2 = spring({ frame: t - 8, fps, config: { damping: 10, stiffness: 170, mass: 0.8 } });
+  const p3 = spring({ frame: t - 16, fps, config: { damping: 12, stiffness: 150 } });
+  const word = (text: string, y: number, p: number, size: number, len: number) => {
+    const s = interpolate(p, [0, 1], [2.2, 1]);
+    const layer = (fill: string, dx: number, dy: number, stroke: string, sw: number) => (
+      <text
+        x={CX}
+        y={y}
+        textAnchor="middle"
+        fontFamily={titleFont}
+        fontSize={size}
+        textLength={len}
+        lengthAdjust="spacingAndGlyphs"
+        fill={fill}
+        stroke={stroke}
+        strokeWidth={sw}
+        strokeLinejoin="round"
+        paintOrder="stroke"
+        transform={`translate(${dx},${dy})`}
+      >
+        {text}
+      </text>
+    );
+    return (
+      <g opacity={p > 0.02 ? 1 : 0} transform={`translate(${CX} ${y - size * 0.35}) scale(${s}) translate(${-CX} ${-(y - size * 0.35)})`}>
+        {layer(ink.brick, 16, 17, ink.brick, 12)}
+        {layer(ink.outline, 8, 9, ink.outline, 24)}
+        {layer(ink.mustard, 0, 0, ink.outline, 9)}
+      </g>
+    );
+  };
+  const tagY = interpolate(p3, [0, 1], [180, 0]);
+  return (
+    <Paper>
+      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
+        <HalftoneDefs />
+        <Sunburst cx={CX} cy={820} rays={28} color={ink.navy} altColor={ink.navy2} rotateDeg={(t / fps) * 6} />
+        {/* halftone vignette toward the bottom */}
+        <rect x={0} y={1180} width={1080} height={740} fill="url(#ht-navy)" opacity={0.9} />
+        <circle cx={CX} cy={820} r={380} fill={ink.navy} opacity={0.35} />
+        <g transform={`rotate(-3 ${CX} 760)`}>
+          {word("WEIRD", 760, p1, 300, 640)}
+          {word("HISTORY", 1050, p2, 300, 800)}
+        </g>
+      </svg>
+      <div
+        style={{
+          position: "absolute",
+          left: CX - 400,
+          width: 800,
+          top: 1180,
+          display: "flex",
+          justifyContent: "center",
+          transform: `translateY(${tagY}px)`,
+          opacity: p3 > 0.02 ? 1 : 0,
+        }}
+      >
+        <div style={{ position: "relative" }}>
+          <div style={{ position: "absolute", inset: 0, transform: "translate(9px,10px)", background: ink.outline, borderRadius: 18 }} />
+          <div
+            style={{
+              position: "relative",
+              background: ink.brick,
+              border: `6px solid ${ink.outline}`,
+              borderRadius: 18,
+              padding: "14px 40px 18px",
+              fontFamily: bodyFont,
+              fontWeight: 700,
+              fontSize: 56,
+              lineHeight: 1.1,
+              letterSpacing: 2,
+              color: ink.paper,
+              textAlign: "center",
+            }}
+          >
+            Follow
+            <br />
+            Got Everything Covered
+          </div>
+        </div>
+      </div>
+    </Paper>
+  );
+};
--- docs/superpowers/sdd/snap/base4/package.json	2026-12-07 10:39:38
+++ package.json	2026-12-07 10:43:41
@@ -8,7 +8,8 @@
     "still:poster": "remotion still src/index.ts StylePoster docs/screenshots/style-poster.png",
     "typecheck": "tsc --noEmit",
     "still:kit": "remotion still src/index.ts KitSheet docs/screenshots/kit-sheet.png",
-    "still:cast": "remotion still src/index.ts CastSheet docs/screenshots/cast-sheet.png"
+    "still:cast": "remotion still src/index.ts CastSheet docs/screenshots/cast-sheet.png",
+    "stills:ep01": "node scripts/render_beat_stills.mjs ep01"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",
=== NEW FILE: scripts/render_beat_stills.mjs
     1	#!/usr/bin/env node
     2	// Renders review stills for an episode: the middle frame of every beat and of the end card,
     3	// with the safe-area guides on, to docs/screenshots/<ep>-beatNN.png (end card: <ep>-endcard.png).
     4	//
     5	//   node scripts/render_beat_stills.mjs ep01
     6	//   node scripts/render_beat_stills.mjs ep01 --at 4:200 --at 3:110   # extra beat-local frames
     7	//   node scripts/render_beat_stills.mjs ep01 --only 2,5              # just these beats
     8	//
     9	// Needs the sandbox off (Chrome). Uses the same headless-shell fallback as remotion.config.ts.
    10	import fs from "node:fs";
    11	import os from "node:os";
    12	import path from "node:path";
    13	import { fileURLToPath } from "node:url";
    14	import { bundle } from "@remotion/bundler";
    15	import { renderStill, selectComposition } from "@remotion/renderer";
    16	
    17	const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
    18	const args = process.argv.slice(2);
    19	const ep = args[0];
    20	if (!ep || !/^ep\d+$/.test(ep)) {
    21	  console.error("usage: node scripts/render_beat_stills.mjs epNN [--at beat:frame]... [--only 1,2]");
    22	  process.exit(1);
    23	}
    24	const extra = [];
    25	let only = null;
    26	for (let i = 1; i < args.length; i++) {
    27	  if (args[i] === "--at") {
    28	    const [b, f] = args[++i].split(":").map(Number);
    29	    extra.push({ beat: b, local: f });
    30	  } else if (args[i] === "--only") {
    31	    only = new Set(args[++i].split(",").map(Number));
    32	  }
    33	}
    34	
    35	const epDir = fs.readdirSync(path.join(root, "episodes")).find((d) => d.startsWith(`${ep}-`));
    36	if (!epDir) throw new Error(`no episodes/${ep}-* folder`);
    37	const timeline = JSON.parse(fs.readFileSync(path.join(root, "episodes", epDir, "timeline.json"), "utf8"));
    38	const compId = ep.charAt(0).toUpperCase() + ep.slice(1); // ep01 -> Ep01
    39	const outDir = path.join(root, "docs", "screenshots");
    40	fs.mkdirSync(outDir, { recursive: true });
    41	
    42	const pad = (n) => String(n).padStart(2, "0");
    43	const jobs = [];
    44	for (const b of timeline.beats) {
    45	  if (only && !only.has(b.n)) continue;
    46	  jobs.push({ frame: b.startFrame + Math.floor(b.durationInFrames / 2), out: `${ep}-beat${pad(b.n)}.png` });
    47	}
    48	if (!only && timeline.endCard) {
    49	  const e = timeline.endCard;
    50	  jobs.push({ frame: e.startFrame + Math.floor(e.durationInFrames / 2), out: `${ep}-endcard.png` });
    51	}
    52	for (const x of extra) {
    53	  const b = timeline.beats.find((bb) => bb.n === x.beat);
    54	  if (!b) throw new Error(`no beat ${x.beat}`);
    55	  jobs.push({ frame: b.startFrame + x.local, out: `${ep}-beat${pad(b.n)}-f${x.local}.png` });
    56	}
    57	
    58	const localChrome = path.join(
    59	  os.homedir(),
    60	  ".cache/puppeteer/chrome-headless-shell/mac_arm-136.0.7103.92/chrome-headless-shell-mac-arm64/chrome-headless-shell",
    61	);
    62	const browserExecutable = fs.existsSync(localChrome) ? localChrome : null;
    63	
    64	const serveUrl = await bundle({ entryPoint: path.join(root, "src", "index.ts") });
    65	const inputProps = { guides: true };
    66	const composition = await selectComposition({ serveUrl, id: compId, inputProps, browserExecutable });
    67	for (const j of jobs) {
    68	  const output = path.join(outDir, j.out);
    69	  await renderStill({ serveUrl, composition, frame: j.frame, output, inputProps, browserExecutable, imageFormat: "png" });
    70	  console.log(`frame ${j.frame} -> docs/screenshots/${j.out}`);
    71	}
