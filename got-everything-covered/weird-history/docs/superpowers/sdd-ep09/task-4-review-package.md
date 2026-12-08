# Task 4 review package (diff of src/episodes/ep09 vs snap/base4)
```diff
diff --color -ruN docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/Ep09.tsx src/episodes/ep09/Ep09.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/Ep09.tsx	2026-12-07 23:16:32
+++ src/episodes/ep09/Ep09.tsx	2026-12-07 23:18:19
@@ -10,7 +10,11 @@
 import { Beat04WarEnds } from "./scenes/Beat04WarEnds";
 import { Beat05Leaflets } from "./scenes/Beat05Leaflets";
 import { Beat06Decades } from "./scenes/Beat06Decades";
-import { placeholderBeat } from "./scenes/parts/Placeholder";
+import { Beat07Memorial } from "./scenes/Beat07Memorial";
+import { Beat08Found } from "./scenes/Beat08Found";
+import { Beat09Refuses } from "./scenes/Beat09Refuses";
+import { Beat10Order } from "./scenes/Beat10Order";
+import { Beat11Over } from "./scenes/Beat11Over";
 
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
@@ -19,11 +23,11 @@
   4: Beat04WarEnds,
   5: Beat05Leaflets,
   6: Beat06Decades,
-  7: placeholderBeat(7),
-  8: placeholderBeat(8),
-  9: placeholderBeat(9),
-  10: placeholderBeat(10),
-  11: placeholderBeat(11),
+  7: Beat07Memorial,
+  8: Beat08Found,
+  9: Beat09Refuses,
+  10: Beat10Order,
+  11: Beat11Over,
 };
 
 const SFX_VOLUME = 0.6;
@@ -35,13 +39,18 @@
 /**
  * One-shots that would run past their beat: capped at the beat's end with a FADE-frame fade.
  * Measured (ffprobe): rustle.wav is 1.48 s from 1244, so it would run +14 f into beat 9 (ends 1289, beat 8
- * ends 1275). Every other clip ends inside its beat: jungle 4.0 s (0 → 120, 601 → 721, 775 → 895,
- * 1100 → 1220), slam 1.0 s → 32, stamp 0.6 s (247 → 265, 415 → 433, 1558 → 1576), paper 1.48 s → 551,
+ * ends 1275). Every other clip ends inside its beat: slam 1.0 s → 32, stamp 0.6 s (247 → 265, 415 → 433, 1558 → 1576), paper 1.48 s → 551,
  * leaflets 2.0 s → 663, pages 2.48 s → 916 (< 923), end-card ding 1.0 s → 1803.
  * Beats 7 and 11 have no sfx at all.
  */
 const CAPPED = ["rustle"];
 const FADE = 10;
+/**
+ * Beds that loop to fill their whole beat: jungle.wav is only 4.0 s (120 f) but beats 1, 5, 6 and 8 run
+ * 148–235 f, so a single play stopped mid-beat. It is laid back to back (LOOP_LEN-frame copies) from its
+ * entry to the end of its beat, at the same level, and faded out over the beat's last FADE frames.
+ */
+const LOOPED: Record<string, number> = { jungle: 120 };
 const keyOf = (file: string, keys: string[]) => keys.find((k) => file.includes(`/${k}.`));
 const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
 
@@ -61,6 +70,21 @@
   const amb = keyOf(s.file, Object.keys(AMBIENT_VOLUME));
   // a per-entry `volume` in timeline.json wins over the defaults
   const base = s.volume ?? (amb ? AMBIENT_VOLUME[amb] : SFX_VOLUME);
+  const loopKey = keyOf(s.file, Object.keys(LOOPED));
+  if (loopKey) {
+    const len = sectionEnd(s.atFrame) - s.atFrame;
+    const step = LOOPED[loopKey];
+    const fade = Math.min(FADE, len);
+    return (
+      <>
+        {Array.from({ length: Math.ceil(len / step) }, (_, k) => (
+          <Sequence key={k} from={s.atFrame + k * step} durationInFrames={Math.min(step, len - k * step)} layout="none">
+            <Audio src={staticFile(s.file)} volume={(f) => base * clamp01((len - (k * step + f)) / fade)} />
+          </Sequence>
+        ))}
+      </>
+    );
+  }
   if (keyOf(s.file, CAPPED)) {
     const len = sectionEnd(s.atFrame) - s.atFrame;
     const fade = Math.min(FADE, len);
diff --color -ruN docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat01Hook.tsx src/episodes/ep09/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat01Hook.tsx	2026-12-07 23:16:32
+++ src/episodes/ep09/scenes/Beat01Hook.tsx	2026-12-07 23:26:00
@@ -45,7 +45,8 @@
               <JungleLayer x={880} y={GROUND + 10} width={420 / 0.8} depth={0.2} scale={0.8} seed={19} sway={swayOf(f, 0.5)} />
               <rect x={-200} y={GROUND} width={1480} height={700} />
               <g transform={`translate(${ONODA.x},${GROUND}) scale(${ONODA.s})`}>
-                <Rifle butt={[-50, -96]} muzzle={[-84, -366]} w={4} off={0} lod={false} />
+                {/* slung lower and shorter than the kit's slung rifle so the muzzle clears the bottom of "29" even at the end of the push-in */}
+                <Rifle butt={[-44, -60]} muzzle={[-70, -278]} w={4} off={0} lod={false} />
               </g>
               <Onoda x={ONODA.x} y={GROUND} scale={ONODA.s} facing="right" pose="stand" rifle={false} />
             </g>
diff --color -ruN docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat06Decades.tsx src/episodes/ep09/scenes/Beat06Decades.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat06Decades.tsx	2026-12-07 23:16:32
+++ src/episodes/ep09/scenes/Beat06Decades.tsx	2026-12-07 23:18:26
@@ -14,8 +14,8 @@
 
 /**
  * Page tear frames (beat-local). Three slow flips on "So he stayed in the jungle." (1946 → 1949), then the
- * pages sfx starts the fast run on "For years. Then decades.": the remaining 24 pages, accelerating, so the
- * pad lands on 1973 a few frames before the beat ends.
+ * pages sfx starts the fast run on "For years. Then decades.": the remaining 24 pages, fastest at first and
+ * slowing as they go (the gaps grow), so the pad settles on 1973 a few frames before the beat ends.
  */
 const flipsFrom = (fast: number): number[] => {
   const slow = [18, 36, 52];
diff --color -ruN docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat07Memorial.tsx src/episodes/ep09/scenes/Beat07Memorial.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat07Memorial.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat07Memorial.tsx	2026-12-07 23:18:43
@@ -0,0 +1,34 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { ShoreMemorial } from "../../../kit/figures/JungleProps";
+import { BeatProps, ramp } from "../timeline";
+import { Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { DuskSky, IslandSilhouette, Shore } from "./parts/Dusk";
+
+const HORIZON = 1060;
+const SHORE = 1250;
+
+/**
+ * Beat 7: "Tragically, about thirty islanders were killed during his long holdout." Sober and still. Lubang at
+ * dusk as a dark silhouette across the water; on the near shore, a quiet row of small candles and flowers.
+ * No figures, no weapons, no SFX, no camera move: the only motion is the slow candle flicker. The scene eases
+ * in from a slight dim, then holds through the pause after the line.
+ */
+export const Beat07Memorial: React.FC<BeatProps> = ({ beatFrame: f }) => {
+  const dim = 0.45 * (1 - ramp(f, 0, 14));
+  return (
+    <Paper>
+      <Layer>
+        <HalftoneDefs />
+        <SkyDefs />
+        <DuskSky horizon={HORIZON} />
+        <IslandSilhouette horizon={HORIZON} />
+        <Shore y={SHORE} />
+        <ShoreMemorial x={475} y={SHORE + 34} width={560} scale={1.4} flicker={(f / 60) % 1} />
+        {dim > 0 && <rect x={0} y={0} width={1080} height={1920} fill={ink.outline} opacity={dim} />}
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat08Found.tsx src/episodes/ep09/scenes/Beat08Found.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat08Found.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat08Found.tsx	2026-12-07 23:22:57
@@ -0,0 +1,52 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Onoda } from "../../../kit/figures/Onoda";
+import { Suzuki } from "../../../kit/figures/Suzuki";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Canopy, Fronds, JungleBackdrop } from "./parts/Jungle";
+import { Tag } from "./parts/Props";
+
+const GROUND = 1300;
+const S = 1.85;
+const SUZUKI_END = 300;
+const ONODA_END = 760;
+
+/**
+ * Beat 8: "In 1974, a young Japanese traveller went looking for him. And found him." Norio Suzuki (sunhat,
+ * backpack) pushes through the fronds from the left and stops in the clearing, looking about. On "And found
+ * him." the older Onoda (age 1: faded, patched, grey) steps out of the jungle on the right, rifle
+ * upright at his side, stern. The two stand facing each other.
+ */
+export const Beat08Found: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const found = segLocal(8, 2); // "And found him."
+  const walkEnd = 118;
+  const walking = f < walkEnd;
+  const sx = interpolate(smooth(ramp(f, 4, walkEnd)), [0, 1], [-170, SUZUKI_END]);
+  // Onoda steps out of the jungle on the right (off-frame until then), with a small step bob as he comes
+  const t = ramp(f, found - 10, found + 18);
+  const ox = interpolate(smooth(t), [0, 1], [1230, ONODA_END]);
+  const bob = t > 0 && t < 1 ? -Math.abs(Math.sin(t * Math.PI * 4)) * 10 : 0;
+  const tagPop = enter(f, 6, 12, 180);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[530, 1150]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <JungleBackdrop f={f} ground={GROUND} />
+          <Onoda x={ox} y={GROUND + bob} scale={S} facing="left" age={1} pose="shake" phase={0} />
+          <Suzuki x={sx} y={GROUND} scale={S} facing="right" pose={walking ? "walk" : "stand"} phase={(f / 30) % 1} />
+          <Fronds f={f} />
+          <Canopy f={f} />
+        </Layer>
+      </PushIn>
+      <Layer>
+        <Tag x={475} y={250} text="1974" color={ink.navy} pop={tagPop} size={50} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat09Refuses.tsx src/episodes/ep09/scenes/Beat09Refuses.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat09Refuses.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat09Refuses.tsx	2026-12-07 23:22:57
@@ -0,0 +1,45 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Onoda } from "../../../kit/figures/Onoda";
+import { BeatProps, ramp, segEndLocal, segLocal, smooth } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Fronds, JungleBackdrop } from "./parts/Jungle";
+import { RouteMap } from "./parts/RouteMap";
+
+const GROUND = 1300;
+const MAP = { x: 470, y: 420, s: 0.8 } as const;
+
+/**
+ * Beat 9: "Onoda still wouldn't surrender. Not unless his commanding officer ordered it." In the clearing the
+ * older Onoda shakes his head slowly, rifle held upright at his side. Above him a poster map card: on "Not
+ * unless his commanding officer ordered it." a dotted brick line draws from Lubang back to Japan.
+ */
+export const Beat09Refuses: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const refuseEnd = segEndLocal(9, 0);
+  const unless = segLocal(9, 1);
+  // two slow head shakes through "Onoda still wouldn't surrender.", ending at rest
+  const SHAKE = 26;
+  const shakes = Math.min(2, Math.floor(refuseEnd / SHAKE));
+  const phase = f >= 6 && f < 6 + shakes * SHAKE ? ((f - 6) / SHAKE) % 1 : 0;
+  const mapIn = enter(f, 2, 15, 110);
+  const mapY = interpolate(mapIn, [0, 1], [-420, MAP.y]);
+  const route = smooth(ramp(f, unless + 4, unless + 56));
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[520, 1200]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <JungleBackdrop f={f} ground={GROUND} />
+          <Onoda x={500} y={GROUND} scale={1.85} facing="right" age={1} pose="shake" phase={phase} />
+          <Fronds f={f} />
+        </Layer>
+      </PushIn>
+      <Layer>
+        <RouteMap x={MAP.x} y={mapY} route={route} rot={-2} scale={MAP.s} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat10Order.tsx src/episodes/ep09/scenes/Beat10Order.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat10Order.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat10Order.tsx	2026-12-07 23:21:02
@@ -0,0 +1,47 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Onoda } from "../../../kit/figures/Onoda";
+import { Taniguchi } from "../../../kit/figures/Taniguchi";
+import { BeatProps, segLocal, sfxLocal } from "../timeline";
+import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+import { Canopy, Fronds, JungleBackdrop } from "./parts/Jungle";
+import { Tag } from "./parts/Props";
+
+const GROUND = 1300;
+const S = 1.85;
+
+/**
+ * Beat 10: "So his old commander, now a bookseller, flew out and read him the order." Major Taniguchi (navy
+ * suit, glasses, a book under his arm) stands in the clearing opposite the older Onoda; a "BOOKSELLER" tag pops
+ * on "now a bookseller". On "flew out and read him the order." he lifts the sheet and reads; Onoda stands
+ * stern and still, listening. On the stamp sfx, "ORDER · MARCH 9, 1974" thumps on.
+ */
+export const Beat10Order: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(10, "stamp", 126);
+  const bookseller = segLocal(10, 1);
+  const reads = segLocal(10, 2);
+  const shake = jolt(f, stampAt, 6, 10);
+  const tagPop = enter(f, bookseller, 12, 180);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[520, 1150]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <JungleBackdrop f={f} ground={GROUND} />
+          <Taniguchi x={290} y={GROUND} scale={S} facing="right" pose={f >= reads ? "read" : "stand"} />
+          <Onoda x={770} y={GROUND} scale={S} facing="left" age={1} pose="shake" phase={0} />
+          <Fronds f={f} />
+          <Canopy f={f} y={330} />
+        </Layer>
+      </PushIn>
+      <Layer>
+        <Tag x={290} y={640} text="BOOKSELLER" color={ink.navy} pop={f >= bookseller ? tagPop : 0} size={40} />
+        <InkedStamp f={f} at={stampAt} text="ORDER · MARCH 9, 1974" x={470} y={300} color={ink.brick} size={42} rotateDeg={-4} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat11Over.tsx src/episodes/ep09/scenes/Beat11Over.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat11Over.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat11Over.tsx	2026-12-07 23:24:42
@@ -0,0 +1,66 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Onoda } from "../../../kit/figures/Onoda";
+import { JungleLayer } from "../../../kit/figures/JungleProps";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { JungleFloor, swayOf } from "./parts/Jungle";
+
+const GROUND = 1300;
+/** Sun and figure share one centre line, as in the hook (beat 1): a bookend, now in colour and at sunrise. */
+const SUN_X = 475;
+
+/**
+ * Beat 11: "After twenty-nine years, Hiroo Onoda's war was finally over." The older Onoda salutes on "After
+ * twenty-nine years,", then on "Hiroo Onoda's war was finally over." bows slightly and offers his sword upright
+ * in both hands. Behind him the hook's navy sunburst gives way to a pale sunrise that widens out from the sun: the sun climbs over a
+ * dark tree line. Quiet: no SFX, only a slow push-in.
+ */
+export const Beat11Over: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const over = segLocal(11, 1);
+  const handOver = f >= over + 4;
+  const soft = smooth(ramp(f, 24, 150));
+  const sunY = interpolate(smooth(ramp(f, 10, 170)), [0, 1], [GROUND + 140, GROUND - 330]);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[520, 1100]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          {/* the hook's navy rays, fading out */}
+          <Sunburst cx={SUN_X} cy={sunY} rays={28} color={ink.navy} altColor={ink.paper} rotateDeg={raysDeg(f) * 0.3} />
+          {/* the sunrise: pale paper sky and soft mustard rays, revealed in a circle that widens out from the sun
+              (a radial wipe rather than a crossfade, so the navy never muddies into grey) */}
+          <defs>
+            <clipPath id="ep09-sunrise">
+              <circle cx={SUN_X} cy={sunY} r={soft * 1500} />
+            </clipPath>
+          </defs>
+          <g clipPath="url(#ep09-sunrise)">
+            <rect x={-100} y={-100} width={1280} height={GROUND + 100} fill={ink.paper} />
+            <g opacity={0.35}>
+              <Sunburst cx={SUN_X} cy={sunY} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f) * 0.3} />
+            </g>
+          </g>
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
+          {/* the rising sun */}
+          <circle cx={SUN_X + 10} cy={sunY + 10} r={210} fill={ink.outline} />
+          <circle cx={SUN_X} cy={sunY} r={210} fill={ink.brick} />
+          <circle cx={SUN_X} cy={sunY} r={168} fill={ink.mustard} />
+          <circle cx={SUN_X} cy={sunY} r={168} fill="url(#ht-brick)" opacity={0.2} />
+          <circle cx={SUN_X} cy={sunY} r={210} fill="none" stroke={ink.outline} strokeWidth={7} />
+          {/* a dark tree line on the horizon, in front of the sun */}
+          <g filter="url(#silhouette)">
+            <JungleLayer x={540} y={GROUND + 20} width={1500 / 0.7} depth={0.6} scale={0.7} seed={29} sway={swayOf(f, 0.3)} />
+          </g>
+          <JungleFloor y={GROUND} />
+          <Onoda x={SUN_X - 20} y={GROUND} scale={2.1} facing="right" age={1} pose={handOver ? "handOver" : "salute"} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/parts/Dusk.tsx src/episodes/ep09/scenes/parts/Dusk.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/parts/Dusk.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/parts/Dusk.tsx	2026-12-07 23:23:42
@@ -0,0 +1,125 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+import { W } from "../../../ep01/scenes/parts/Backdrop";
+
+/** A few fixed stars (x, y, r) in the upper dusk sky. */
+const STARS: [number, number, number][] = [
+  [120, 230, 4],
+  [300, 330, 3],
+  [520, 210, 3.5],
+  [700, 300, 3],
+  [860, 200, 4],
+  [210, 470, 2.5],
+  [620, 430, 2.5],
+  [900, 420, 3],
+];
+
+/**
+ * Dusk over the sea, horizon at `horizon` (needs HalftoneDefs + SkyDefs): navy high up, navy2 lower, a brick
+ * band and a thin mustard glow on the horizon, joined by halftone dot bands; a low brick sun half sunk behind
+ * the island; a few still paper stars. Below the horizon, still navy water with a few paper glints.
+ */
+export const DuskSky: React.FC<{ horizon: number }> = ({ horizon: h }) => (
+  <g>
+    <rect x={-100} y={-100} width={W + 200} height={h + 100} fill={ink.navy} />
+    <rect x={-100} y={h - 520} width={W + 200} height={520} fill={ink.navy2} />
+    <rect x={-100} y={h - 600} width={W + 200} height={120} fill="url(#ht-navy)" />
+    <rect x={-100} y={h - 200} width={W + 200} height={200} fill={ink.brick} />
+    <rect x={-100} y={h - 270} width={W + 200} height={110} fill="url(#ht-brick)" />
+    <rect x={-100} y={h - 60} width={W + 200} height={60} fill={ink.mustard} />
+    <rect x={-100} y={h - 100} width={W + 200} height={60} fill="url(#ht-mustard)" />
+    {STARS.map(([x, y, r], i) => (
+      <circle key={i} cx={x} cy={y} r={r} fill={ink.paper} opacity={0.85} />
+    ))}
+    {/* the low sun, half below the horizon */}
+    <circle cx={800} cy={h + 10} r={120} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
+    <circle cx={800} cy={h + 10} r={120} fill="url(#ht-brick)" opacity={0.5} />
+    {/* the water */}
+    <rect x={-100} y={h} width={W + 200} height={1920 - h} fill={ink.navy} />
+    <rect x={-100} y={h} width={W + 200} height={1920 - h} fill="url(#ht-navy)" opacity={0.6} />
+    <path d={`M-100,${h} L${W + 100},${h}`} stroke={ink.outline} strokeWidth={6} />
+    {/* sun glints and a few still swell lines */}
+    {[
+      [800, h + 34, 150],
+      [790, h + 70, 110],
+      [810, h + 104, 70],
+      [230, h + 60, 90],
+      [470, h + 120, 120],
+      [140, h + 150, 70],
+    ].map(([x, y, len], i) => (
+      <path key={i} d={`M${x - len / 2},${y} L${x + len / 2},${y}`} stroke={i < 3 ? ink.mustard : ink.paper} strokeWidth={6} strokeLinecap="round" opacity={i < 3 ? 0.8 : 0.35} />
+    ))}
+  </g>
+);
+
+/** One palm silhouette: base (x, y), height h, leaning `lean` px at the top. */
+const Palm: React.FC<{ x: number; y: number; h: number; lean: number }> = ({ x, y, h, lean }) => {
+  const tx = x + lean;
+  const ty = y - h;
+  const frond = (dx: number, dy: number) =>
+    `M${tx},${ty} Q${tx + dx * 0.5},${ty + dy * 0.2 - 26} ${tx + dx},${ty + dy} Q${tx + dx * 0.45},${ty + dy * 0.2 - 6} ${tx},${ty}Z`;
+  return (
+    <g fill={ink.outline} stroke={ink.outline} strokeLinejoin="round">
+      <path d={`M${x - 7},${y} Q${x + lean * 0.2},${y - h * 0.6} ${tx - 3},${ty} L${tx + 3},${ty} Q${x + lean * 0.2 + 10},${y - h * 0.6} ${x + 7},${y}Z`} strokeWidth={2} />
+      {[
+        [-92, 30],
+        [-70, -26],
+        [-14, -44],
+        [52, -34],
+        [92, 26],
+        [30, 52],
+        [-40, 56],
+      ].map(([dx, dy], i) => (
+        <path key={i} d={frond(dx, dy)} strokeWidth={3} />
+      ))}
+    </g>
+  );
+};
+
+/** Height of the island above the horizon at x: two rounded hills and a low spit on the right. */
+const crest = (x: number) =>
+  Math.max(
+    240 * Math.exp(-(((x - 400) / 190) ** 2)),
+    150 * Math.exp(-(((x - 640) / 110) ** 2)),
+    50 * Math.exp(-(((x - 790) / 60) ** 2)),
+  );
+
+/**
+ * Lubang as a dark ink silhouette sitting on the horizon: two rounded hills with a fine bumpy tree line and a
+ * few palms rooted on the crest. Stops short of the right safe-area edge so the low sun shows beside it.
+ */
+export const IslandSilhouette: React.FC<{ horizon: number }> = ({ horizon: h }) => {
+  const xs = Array.from({ length: 89 }, (_, i) => 20 + i * 10);
+  const hill = `M${xs.map((x) => `${x},${(h - crest(x)).toFixed(1)}`).join(" L")} L880,${h} L20,${h}Z`;
+  return (
+    <g>
+      <path d={hill} fill={ink.outline} />
+      {Array.from({ length: 27 }, (_, i) => {
+        const x = 110 + i * 26;
+        const r = 14 + ((i * 7) % 5) * 2.5;
+        return crest(x) > 24 ? <circle key={i} cx={x} cy={h - crest(x) + r * 0.55} r={r} fill={ink.outline} /> : null;
+      })}
+      {[
+        [330, 110, -18],
+        [460, 130, 14],
+        [650, 96, 20],
+        [790, 80, 16],
+      ].map(([x, ph, lean]) => (
+        <Palm key={x} x={x} y={h - crest(x) + 8} h={ph} lean={lean} />
+      ))}
+    </g>
+  );
+};
+
+/** The near shore, top edge at `y`: dusky khaki sand under a navy halftone, an inked edge and a paper foam line. */
+export const Shore: React.FC<{ y: number }> = ({ y }) => {
+  const edge = `M-100,${y + 10} C160,${y - 14} 360,${y + 8} 560,${y - 6} C760,${y - 18} 920,${y + 4} ${W + 100},${y - 4}`;
+  return (
+    <g>
+      <path d={`${edge} L${W + 100},2000 L-100,2000Z`} fill={ink.khaki} />
+      <path d={`${edge} L${W + 100},2000 L-100,2000Z`} fill="url(#ht-navy)" opacity={0.6} />
+      <path d={edge} transform="translate(0,-10)" stroke={ink.paper} strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />
+      <path d={edge} stroke={ink.outline} strokeWidth={6} fill="none" />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/parts/Placeholder.tsx src/episodes/ep09/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/parts/Placeholder.tsx	2026-12-07 23:16:32
+++ src/episodes/ep09/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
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
diff --color -ruN docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/parts/RouteMap.tsx src/episodes/ep09/scenes/parts/RouteMap.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/parts/RouteMap.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/parts/RouteMap.tsx	2026-12-07 23:22:57
@@ -0,0 +1,120 @@
+import React from "react";
+import { bodyFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+
+type Pt = [number, number];
+
+/** Card half-size, local units (card spans -HW..HW, -HH..HH). */
+const HW = 380;
+const HH = 270;
+
+/** The Philippine islands, as in the kit map (Luzon, Mindoro, Lubang, Palawan, Panay, Negros, Samar), drawn small. */
+const PH = [
+  "M-60,-300 L-20,-312 L10,-296 L14,-250 L0,-214 L24,-180 L10,-150 L30,-120 L70,-110 L118,-86 L150,-54 L140,-34 L104,-50 L80,-70 L50,-60 L30,-80 L0,-60 L-30,-74 L-60,-60 L-78,-90 L-66,-130 L-86,-170 L-74,-220 L-80,-262Z",
+  "M-96,-12 L-64,-24 L-40,-6 L-36,30 L-56,62 L-84,58 L-98,24Z",
+  "M-128,-44 L-110,-46 L-106,-34 L-124,-30Z",
+  "M-108,58 L-94,72 L-136,150 L-184,224 L-218,270 L-240,258 L-214,206 L-166,134Z",
+  "M-20,40 L22,34 L30,60 L2,90 L-24,76Z",
+  "M36,70 L54,74 L58,120 L44,170 L26,160 L34,118Z",
+  "M120,0 L168,-4 L176,40 L150,70 L120,60Z",
+];
+const PH_AT: Pt = [-120, 150];
+const PH_S = 0.42;
+/** Lubang on the card (kit MAP_LUBANG through the PH transform). */
+const LUBANG: Pt = [PH_AT[0] - 118 * PH_S, PH_AT[1] - 38 * PH_S];
+
+/** Japan, simplified: Kyushu, Shikoku, Honshu, Hokkaido (card-local). */
+const JP = [
+  "M150,-6 L176,-22 L188,2 L172,32 L148,24Z",
+  "M196,-26 L236,-36 L242,-16 L204,-10Z",
+  "M168,-38 L208,-58 L248,-70 L276,-100 L290,-142 L298,-182 L318,-194 L326,-160 L316,-118 L302,-80 L272,-48 L240,-42 L206,-40 L180,-26Z",
+  "M302,-214 L330,-244 L360,-238 L352,-206 L322,-200Z",
+];
+const TOKYO: Pt = [294, -98];
+const CTRL: Pt = [40, -150];
+
+const bez = (t: number): Pt => {
+  const u = 1 - t;
+  return [
+    u * u * LUBANG[0] + 2 * u * t * CTRL[0] + t * t * TOKYO[0],
+    u * u * LUBANG[1] + 2 * u * t * CTRL[1] + t * t * TOKYO[1],
+  ];
+};
+const DOTS = 30;
+
+const Label: React.FC<{ x: number; y: number; text: string; color: string; size?: number; anchor?: "middle" | "end" }> = ({ x, y, text, color, size = 34, anchor = "middle" }) => (
+  <text
+    x={x}
+    y={y}
+    textAnchor={anchor}
+    fontFamily={bodyFont}
+    fontWeight={700}
+    fontSize={size}
+    letterSpacing={3}
+    fill={color}
+    stroke={ink.paper}
+    strokeWidth={8}
+    paintOrder="stroke"
+    strokeLinejoin="round"
+  >
+    {text}
+  </text>
+);
+
+/**
+ * A poster map card, centre (x, y): the Philippines bottom left with Lubang ringed in brick, Japan top right
+ * with a mustard star at Tokyo, and a dotted brick line that draws itself from the island back to Japan as
+ * `route` goes 0 → 1. Drawn in the scene (the kit map has no Japan).
+ */
+export const RouteMap: React.FC<{ x: number; y: number; route: number; rot?: number; scale?: number }> = ({ x, y, route, rot = 0, scale = 1 }) => {
+  const shown = Math.floor(route * DOTS + 1e-6);
+  const k = ink.outline;
+  return (
+    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
+      <defs>
+        <clipPath id="ep09-route-card">
+          <rect x={-HW + 16} y={-HH + 16} width={HW * 2 - 32} height={HH * 2 - 32} />
+        </clipPath>
+      </defs>
+      <rect x={-HW} y={-HH} width={HW * 2} height={HH * 2} fill={k} transform="translate(14,16)" />
+      <rect x={-HW} y={-HH} width={HW * 2} height={HH * 2} fill={ink.paper} stroke={k} strokeWidth={7} />
+      <rect x={-HW} y={-HH} width={HW * 2} height={HH * 2} fill="url(#ht-navy)" opacity={0.22} />
+      <rect x={-HW + 16} y={-HH + 16} width={HW * 2 - 32} height={HH * 2 - 32} fill="none" stroke={ink.navy} strokeWidth={4} />
+      <g clipPath="url(#ep09-route-card)">
+        <g stroke={ink.navy} strokeWidth={2} opacity={0.35}>
+          {[-200, 0, 200].map((gx) => (
+            <path key={gx} d={`M${gx},${-HH} L${gx},${HH}`} />
+          ))}
+          {[-120, 60, 200].map((gy) => (
+            <path key={gy} d={`M${-HW},${gy} L${HW},${gy}`} />
+          ))}
+        </g>
+        <g transform={`translate(${PH_AT[0]},${PH_AT[1]}) scale(${PH_S})`}>
+          {PH.map((d, i) => (
+            <path key={i} d={d} fill={ink.khaki} stroke={k} strokeWidth={i === 2 ? 8 : 12} strokeLinejoin="round" />
+          ))}
+        </g>
+        {JP.map((d, i) => (
+          <path key={i} d={d} fill={ink.khaki} stroke={k} strokeWidth={5} strokeLinejoin="round" />
+        ))}
+      </g>
+      {/* the dotted route, island → Japan */}
+      {Array.from({ length: shown }, (_, i) => {
+        const [px, py] = bez((i + 1) / (DOTS + 1));
+        return <circle key={i} cx={px} cy={py} r={6.5} fill={ink.brick} stroke={k} strokeWidth={2.5} />;
+      })}
+      <circle cx={LUBANG[0]} cy={LUBANG[1]} r={24} fill="none" stroke={ink.brick} strokeWidth={7} />
+      <Label x={LUBANG[0] - 34} y={LUBANG[1] + 12} text="LUBANG" color={ink.brick} anchor="end" />
+      {route > 0.97 && (
+        <path
+          d={`M${TOKYO[0]},${TOKYO[1] - 22} L${TOKYO[0] + 6},${TOKYO[1] - 7} L${TOKYO[0] + 21},${TOKYO[1] - 7} L${TOKYO[0] + 9},${TOKYO[1] + 3} L${TOKYO[0] + 14},${TOKYO[1] + 19} L${TOKYO[0]},${TOKYO[1] + 9} L${TOKYO[0] - 14},${TOKYO[1] + 19} L${TOKYO[0] - 9},${TOKYO[1] + 3} L${TOKYO[0] - 21},${TOKYO[1] - 7} L${TOKYO[0] - 6},${TOKYO[1] - 7}Z`}
+          fill={ink.mustard}
+          stroke={k}
+          strokeWidth={3}
+          strokeLinejoin="round"
+        />
+      )}
+      <Label x={236} y={78} text="JAPAN" color={ink.navy} />
+    </g>
+  );
+};
```
