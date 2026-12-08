# Task 4 review package (diff vs snap/base4)
```diff
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/Ep02.tsx src/episodes/ep02/Ep02.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/Ep02.tsx	2026-12-07 13:11:42
+++ src/episodes/ep02/Ep02.tsx	2026-12-07 13:23:21
@@ -10,7 +10,11 @@
 import { Beat04Invite } from "./scenes/Beat04Invite";
 import { Beat05Pitch } from "./scenes/Beat05Pitch";
 import { Beat06Poisson } from "./scenes/Beat06Poisson";
-import { placeholderBeat } from "./scenes/parts/Placeholder";
+import { Beat07Bribe } from "./scenes/Beat07Bribe";
+import { Beat08Train } from "./scenes/Beat08Train";
+import { Beat09Embarrassed } from "./scenes/Beat09Embarrassed";
+import { Beat10Again } from "./scenes/Beat10Again";
+import { Beat11NotForSale } from "./scenes/Beat11NotForSale";
 
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
@@ -19,12 +23,11 @@
   4: Beat04Invite,
   5: Beat05Pitch,
   6: Beat06Poisson,
-  // Beats 7-11 are built in Task 4.
-  7: placeholderBeat(7),
-  8: placeholderBeat(8),
-  9: placeholderBeat(9),
-  10: placeholderBeat(10),
-  11: placeholderBeat(11),
+  7: Beat07Bribe,
+  8: Beat08Train,
+  9: Beat09Embarrassed,
+  10: Beat10Again,
+  11: Beat11NotForSale,
 };
 
 const SFX_VOLUME = 0.6;
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat04Invite.tsx src/episodes/ep02/scenes/Beat04Invite.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat04Invite.tsx	2026-12-07 13:11:42
+++ src/episodes/ep02/scenes/Beat04Invite.tsx	2026-12-07 13:12:56
@@ -4,27 +4,17 @@
 import { HalftoneDefs } from "../../../kit/Halftone";
 import { Stamp } from "../../../kit/Stamp";
 import { ink } from "../../../kit/palette";
-import { DealerTint, Gentleman, GentlemanExpression, GentlemanVariant } from "../../../kit/figures/Gentleman";
+import { Gentleman } from "../../../kit/figures/Gentleman";
 import { BeatProps, segLocal, sfxLocal } from "../timeline";
 import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
 import { ForgedLetter } from "./parts/Letter";
 import { Chandelier, HotelWall, Table } from "./parts/Hotel";
+import { GUESTS } from "./parts/Guests";
 
 const DADO = 1010;
 const FLOOR = 1260;
 const TABLE_Y = 1200;
 const SEAT_FOOT = 1330;
-
-export type Guest = { x: number; variant: GentlemanVariant; tint?: DealerTint; facing: "left" | "right"; ex: GentlemanExpression };
-
-/** The scrap dealers around the table, left to right (Poisson is one of them). */
-export const GUESTS: Guest[] = [
-  { x: 135, variant: "dealer", tint: "khaki", facing: "right", ex: "neutral" },
-  { x: 300, variant: "dealer", tint: "brick", facing: "right", ex: "smug" },
-  { x: 475, variant: "poisson", facing: "right", ex: "eager" },
-  { x: 650, variant: "dealer", tint: "navy2", facing: "left", ex: "neutral" },
-  { x: 815, variant: "dealer", tint: "khaki", facing: "left", ex: "smug" },
-];
 
 /**
  * Beat 4: an official-looking letter writes itself under a quill, takes a wax seal and a
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat05Pitch.tsx src/episodes/ep02/scenes/Beat05Pitch.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat05Pitch.tsx	2026-12-07 13:11:42
+++ src/episodes/ep02/scenes/Beat05Pitch.tsx	2026-12-07 13:13:26
@@ -9,7 +9,7 @@
 import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
 import { Chandelier, HotelWall, Table } from "./parts/Hotel";
 import { Blueprint } from "./parts/Blueprint";
-import { GUESTS } from "./Beat04Invite";
+import { GUESTS } from "./parts/Guests";
 
 const DADO = 960;
 const FLOOR = 1200;
@@ -43,8 +43,8 @@
         <Layer>
           <HalftoneDefs />
           <SkyDefs />
-          <HotelWall dado={DADO} floor={FLOOR} winTop={450} towerInWindow={false} />
-          <Chandelier x={475} len={170} scale={0.95} deg={Math.sin(f / 24) * 1.2} />
+          <HotelWall dado={DADO} floor={FLOOR} winTop={500} towerInWindow={false} />
+          <Chandelier x={475} len={248} scale={0.85} deg={Math.sin(f / 24) * 1.2} />
           <Gentleman x={475} y={1170} scale={1.4} variant="lustig" pose={f >= toldThem ? "shush" : "whisper"} expression="smug" />
           {SIDES.slice(0, 2).map(([gi, x, y, sc, s]) => {
             const g = GUESTS[gi];
@@ -75,7 +75,8 @@
           })}
         </Layer>
       </PushIn>
-      <Stamp text="7,000 TONS" color={ink.mustard} x={BP.cx + 10} y={BP.cy - 8} rotateDeg={-9} enterFrame={stampAt} fontSize={84} />
+      {/* right of the drawn tower, so it is not struck through */}
+      <Stamp text="7,000 TONS" color={ink.mustard} x={BP.cx + 92} y={BP.cy - 20} rotateDeg={-8} enterFrame={stampAt} fontSize={56} />
     </Paper>
   );
 };
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat07Bribe.tsx src/episodes/ep02/scenes/Beat07Bribe.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat07Bribe.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat07Bribe.tsx	2026-12-07 13:16:56
@@ -0,0 +1,100 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Gentleman } from "../../../kit/figures/Gentleman";
+import { Lady } from "../../../kit/figures/Lady";
+import { BeatProps, segLocal } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs, SpeedLines } from "../../ep01/scenes/parts/Backdrop";
+import { Chandelier, HotelWall, Table } from "./parts/Hotel";
+import { NamePlate } from "./parts/Props";
+import { Envelope, SpeechBubble } from "./parts/Bits";
+import { GUESTS } from "./parts/Guests";
+
+const DADO = 1000;
+const FLOOR = 1250;
+const TABLE_Y = 1125;
+const LUSTIG_X = 235;
+const POISSON_X = 600;
+const WIFE_X = 800;
+const ENV_Y = TABLE_Y + 30;
+
+/**
+ * Beat 7, the twist: Lustig leans in and whispers his "confession" (a "CROOKED OFFICIAL" plate
+ * pops over him); on "asked for a bribe" he points at the table and Poisson slides a small
+ * envelope across. On "Now they believed him" the Poissons turn to each other and nod,
+ * "OF COURSE!", while Lustig winks at us: the joke is that the bribe made the con convincing.
+ */
+export const Beat07Bribe: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const crooked = 44; // "...he was a crooked official…" (about 1.5 s into segment 0)
+  const ask = segLocal(7, 1); // "and asked for a bribe."
+  const believed = segLocal(7, 2); // "Now they believed him."
+  const slide0 = ask + 14;
+  const slide1 = ask + 30;
+  const envX = interpolate(f, [slide0, slide1], [POISSON_X + 40, LUSTIG_X + 130], {
+    extrapolateLeft: "clamp",
+    extrapolateRight: "clamp",
+    easing: (t) => 1 - Math.pow(1 - t, 3),
+  });
+  const sliding = f >= slide0 && f < slide1 + 2;
+  const pLean = enter(f, 4, 14, 90);
+  const turned = f >= believed;
+  // the Poissons' nod: two dips after they turn to each other
+  const nod = turned && f < believed + 36 ? Math.abs(Math.sin(((f - believed - 4) / 18) * Math.PI)) * 12 : 0;
+  const poisson = GUESTS[2];
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <HotelWall dado={DADO} floor={FLOOR} winTop={500} />
+          <Chandelier x={475} len={248} scale={0.85} deg={Math.sin(f / 24) * 1.2} />
+          {/* Lustig leans in to whisper, points at the table on "a bribe", winks at us at the end */}
+          <g transform={`rotate(${pLean * 5 * (turned ? 0.4 : 1)} ${LUSTIG_X} ${FLOOR})`}>
+            <Gentleman
+              x={LUSTIG_X}
+              y={FLOOR}
+              scale={1.5}
+              variant="lustig"
+              pose={turned ? "tipHat" : f >= ask ? "point" : "whisper"}
+              expression={turned ? "wink" : "smug"}
+              cane={false}
+            />
+          </g>
+          <g transform={`translate(0,${nod})`}>
+            <Gentleman
+              x={POISSON_X}
+              y={FLOOR}
+              scale={1.5}
+              variant={poisson.variant}
+              facing={turned ? "right" : "left"}
+              pose="stand"
+              expression="eager"
+            />
+          </g>
+          <g transform={`translate(0,${nod * 0.8})`}>
+            <Lady
+              x={WIFE_X}
+              y={FLOOR}
+              scale={1.42}
+              facing="left"
+              pose={turned ? "nod" : "armsCrossed"}
+              expression={turned ? "convinced" : "suspicious"}
+            />
+          </g>
+          <Table y={TABLE_Y} foot={1345} x0={120} x1={880} depth={70} />
+          {f >= slide0 - 6 && (
+            <g>
+              {sliding && <SpeedLines x={envX + 60} y={ENV_Y} dx={-1} dy={0} len={80} spread={26} n={3} w={5} />}
+              <Envelope x={envX} y={ENV_Y} scale={1} rotateDeg={interpolate(f, [slide0, slide1], [8, -4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
+            </g>
+          )}
+          <NamePlate f={f} at={crooked} x={265} y={600} text="CROOKED OFFICIAL" size={40} rotateDeg={-6} />
+          <SpeechBubble f={f} at={believed + 6} x={700} y={560} tx={680} ty={700} text="OF COURSE!" w={370} h={136} size={60} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat08Train.tsx src/episodes/ep02/scenes/Beat08Train.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat08Train.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat08Train.tsx	2026-12-07 13:20:28
@@ -0,0 +1,122 @@
+import React from "react";
+import { AbsoluteFill, interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Gentleman } from "../../../kit/figures/Gentleman";
+import { EiffelTower } from "../../../kit/figures/EiffelTower";
+import { Train, TRAIN_WINDOW } from "../../../kit/figures/Train";
+import { BeatProps, segLocal, sfxLocal } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs, SpeedLines } from "../../ep01/scenes/parts/Backdrop";
+import { ParisSkyline } from "./parts/ParisSkyline";
+import { Briefcase } from "./parts/Briefcase";
+import { Twinkle } from "./parts/Bits";
+
+const CASE = { x: 385, y: 1290, scale: 1.04 };
+const STREET = 905;
+const RAIL = 1268;
+const TRAIN_SCALE = 0.98;
+
+/** Twinkles that pop round the case on the cha-ching: [x, y, r, delay]. */
+const TWINKLES: [number, number, number, number][] = [
+  [120, 800, 46, 0],
+  [440, 790, 54, 3],
+  [250, 600, 38, 6],
+  [540, 560, 42, 9],
+];
+
+/** The track: a cream embankment from `top`, then rails on brick sleepers at y, ballast below. */
+const Rails: React.FC<{ y: number; top: number }> = ({ y, top }) => (
+  <g>
+    <rect x={0} y={top} width={1080} height={y - top} fill={ink.paper} />
+    <rect x={0} y={top} width={1080} height={y - top} fill="url(#ht-khaki)" opacity={0.6} />
+    <rect x={0} y={y + 4} width={1080} height={1920 - y} fill={ink.khaki} />
+    <rect x={0} y={y + 4} width={1080} height={1920 - y} fill="url(#ht-navy)" opacity={0.45} />
+    {Array.from({ length: 16 }).map((_, i) => {
+      const x = i * 72 - 20;
+      return <rect key={i} x={x} y={y + 6} width={40} height={20} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />;
+    })}
+    <path d={`M0,${y + 6} L1080,${y + 6}`} stroke={ink.outline} strokeWidth={8} />
+    <path d={`M0,${y + 26} L1080,${y + 26}`} stroke={ink.outline} strokeWidth={6} />
+  </g>
+);
+
+/**
+ * Beat 8: banknote bundles drop into a briefcase, then the bribe envelope, and the case snaps
+ * shut on the cha-ching while Lustig tips his hat. On "And Lustig caught the next train" a
+ * wipe cuts to a steam train pulling out, Lustig waving from the window, as the tower recedes.
+ */
+export const Beat08Train: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const shutAt = sfxLocal(8, "chime", 55);
+  const trainSfx = sfxLocal(8, "train", 92);
+  const caught = segLocal(8, 2); // "And Lustig caught the next train out of town."
+  const cut = trainSfx - 4;
+  const wipe = interpolate(f, [cut - 2, cut + 7], [1100, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const shake = jolt(f, shutAt, 10, 10);
+  const h = f - cut;
+  // the train starts moving on "caught the next train", accelerating out to the right
+  const go = interpolate(f, [caught, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const trainX = 485 + go * go * 860;
+  const recede = interpolate(f, [cut, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const towerScale = 0.52 - recede * 0.2;
+  const towerX = 250 - recede * 70;
+  const pLustig = enter(f, 0, 14, 120);
+  return (
+    <Paper>
+      {wipe > 0 && (
+        <PushIn frame={f} duration={cut + 10} origin={[CASE.x, 1100]} shake={shake}>
+          <Layer>
+            <HalftoneDefs />
+            <SkyDefs />
+            <Sunburst cx={CASE.x} cy={1000} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+            <rect x={0} y={CASE.y - 20} width={1080} height={700} fill={ink.navy2} />
+            <rect x={0} y={CASE.y - 20} width={1080} height={700} fill="url(#ht-navy)" opacity={0.5} />
+            <path d={`M0,${CASE.y - 20} L1080,${CASE.y - 20}`} stroke={ink.outline} strokeWidth={7} />
+            <Gentleman
+              x={interpolate(pLustig, [0, 1], [1250, 810])}
+              y={CASE.y + 34}
+              scale={1.7}
+              facing="left"
+              variant="lustig"
+              pose={f >= shutAt + 6 ? "tipHat" : "stand"}
+              expression={f >= shutAt + 6 ? "wink" : "greedy"}
+            />
+            <Briefcase f={f} x={CASE.x} y={CASE.y} scale={CASE.scale} dropAt={[4, 9, 14, 19, 24, 30]} envelopeAt={42} shutAt={shutAt} />
+            {TWINKLES.map(([x, y, r, d], i) => {
+              const at = shutAt + d;
+              if (f < at) return null;
+              const p = enter(f, at, 9, 220);
+              return <Twinkle key={i} x={x} y={y} r={r * interpolate(p, [0, 1], [0.2, 1])} rotateDeg={(f - at) * 3} fill={ink.brick} />;
+            })}
+          </Layer>
+        </PushIn>
+      )}
+      {f >= cut - 2 && (
+        <AbsoluteFill style={{ transform: `translateX(${wipe}px)` }}>
+          <PushIn frame={Math.max(0, h)} duration={durationInFrames - cut} origin={[475, 1100]}>
+            <Layer>
+              <HalftoneDefs />
+              <SkyDefs />
+              <Sunburst cx={towerX} cy={760} rays={26} color={ink.paper} altColor={ink.mustard} rotateDeg={raysDeg(f, -1)} />
+              <ParisSkyline y={STREET} seed={31} near={[110, 190]} domeAt={760} clear={[towerX - 300 * towerScale, towerX + 300 * towerScale]} farRow={false} />
+              <EiffelTower x={towerX} y={STREET} scale={towerScale} />
+              <Rails y={RAIL} top={STREET} />
+              <Train
+                x={trainX}
+                y={RAIL + 6}
+                scale={TRAIN_SCALE}
+                progress={(h / 60) * (0.2 + go)}
+                passenger={
+                  <Gentleman x={TRAIN_WINDOW.cx - 16} y={TRAIN_WINDOW.sill + 84} scale={0.55} variant="lustig" pose="wave" expression="wink" cane={false} />
+                }
+              />
+              {go > 0.05 && <SpeedLines x={trainX - 470 * TRAIN_SCALE} y={RAIL - 150} dx={1} dy={0} len={110} spread={70} n={4} w={6} />}
+            </Layer>
+          </PushIn>
+          {wipe > 1 && <div style={{ position: "absolute", left: -18, top: 0, width: 18, height: 1920, background: ink.outline }} />}
+        </AbsoluteFill>
+      )}
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat09Embarrassed.tsx src/episodes/ep02/scenes/Beat09Embarrassed.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat09Embarrassed.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat09Embarrassed.tsx	2026-12-07 13:20:51
@@ -0,0 +1,68 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Gentleman } from "../../../kit/figures/Gentleman";
+import { BeatProps } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { CrumblingDeed, PolicePoster } from "./parts/Deed";
+
+const FLOOR = 1240;
+const FOOT_Y = 1320;
+const POISSON_X = 330;
+
+/** A gloomy room: navy wall with a faint spotlight on Poisson, paper skirting, brick floor. */
+const GloomyRoom: React.FC<{ spot: number }> = ({ spot }) => (
+  <g>
+    <rect x={0} y={0} width={1080} height={FLOOR} fill={ink.navy} />
+    <rect x={0} y={0} width={1080} height={FLOOR} fill="url(#ht-navy)" opacity={0.6} />
+    {Array.from({ length: 8 }).map((_, i) => (
+      <rect key={i} x={i * 140 + 30} y={0} width={8} height={FLOOR} fill={ink.navy2} opacity={0.7} />
+    ))}
+    <ellipse cx={POISSON_X} cy={FLOOR - 40} rx={330 * spot} ry={760 * spot} fill={ink.navy2} />
+    <ellipse cx={POISSON_X} cy={FLOOR - 40} rx={330 * spot} ry={760 * spot} fill="url(#ht-paper)" opacity={0.12} />
+    <rect x={0} y={FLOOR - 26} width={1080} height={26} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
+    <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill={ink.brick} />
+    <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill="url(#ht-ink)" opacity={0.3} />
+    <ellipse cx={POISSON_X} cy={FOOT_Y + 4} rx={170 * spot} ry={26} fill={ink.mustard} opacity={0.5} />
+  </g>
+);
+
+/**
+ * Beat 9: Poisson alone with his "SOLD" title deed, which shivers and crumbles to scraps; he
+ * hides his face under his hat, sweating. On the wall, a police notice stays completely blank.
+ */
+export const Beat09Embarrassed: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const crumbleAt = 24;
+  const hideAt = 40;
+  const pIn = enter(f, 0, 14, 160);
+  const spot = interpolate(pIn, [0, 1], [0.6, 1]);
+  const hiding = f >= hideAt;
+  // a small shrink and tremble once he hides
+  const shrink = hiding ? interpolate(f, [hideAt, hideAt + 12], [1, 0.95], { extrapolateRight: "clamp" }) : 1;
+  const tremble = hiding ? Math.sin(f * 1.9) * 2.5 : 0;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[POISSON_X, 1000]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <GloomyRoom spot={spot} />
+          <PolicePoster x={760} y={560} />
+          <g transform={`translate(${tremble},0) translate(${POISSON_X},${FOOT_Y}) scale(${shrink}) translate(${-POISSON_X},${-FOOT_Y})`}>
+            <Gentleman
+              x={POISSON_X}
+              y={FOOT_Y}
+              scale={1.8}
+              variant="poisson"
+              pose={hiding ? "hideFace" : "stand"}
+              expression={hiding ? "embarrassed" : f >= crumbleAt - 6 ? "shocked" : "eager"}
+            />
+          </g>
+          <CrumblingDeed f={f} x={POISSON_X + 10} y={1112} scale={0.72} crumbleAt={crumbleAt} floor={FOOT_Y} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat10Again.tsx src/episodes/ep02/scenes/Beat10Again.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat10Again.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat10Again.tsx	2026-12-07 13:23:57
@@ -0,0 +1,139 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Gentleman } from "../../../kit/figures/Gentleman";
+import { Gendarme } from "../../../kit/figures/Gendarme";
+import { EiffelTower } from "../../../kit/figures/EiffelTower";
+import { BeatProps, segLocal, sfxLocal } from "../timeline";
+import { Dust, enter, jolt, Layer, PushIn, SkyDefs, SpeedLines } from "../../ep01/scenes/parts/Backdrop";
+import { HotelWall, Table } from "./parts/Hotel";
+import { HangingSign } from "./parts/Bits";
+import { Fedora, SwivelChair } from "./parts/Escape";
+import { GUESTS } from "./parts/Guests";
+
+const DADO = 1010;
+const FLOOR = 1250;
+const TABLE_Y = 1170;
+const CHAIR = { x: 475, y: 1314, scale: 1.15 };
+const LUSTIG_SCALE = 1.25;
+const SEAT_FOOT = 1306;
+/** Where Lustig's hat sits on his head while he is seated (screen coords). */
+const HAT_HOME = { x: CHAIR.x + 6, y: 948 };
+/** Where it leaves through the window (the night sky, upper right of the panes). */
+const HAT_OUT = { x: 560, y: 600 };
+const MODEL = { x: 330, y: TABLE_Y + 22 };
+
+/**
+ * Beat 10: Lustig rolls back in on a swivel chair at a second hotel ("ANOTHER HOTEL") and
+ * puts a model tower up "FOR SALE" again. On "This time" a police whistle: gendarmes burst
+ * in from both sides, but with a puff Lustig is gone, the empty chair spinning. His hat
+ * hangs in the air a beat, then floats out of the window. Comedic; nobody is hurt.
+ */
+export const Beat10Again: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const again = segLocal(10, 1); // "and tried to sell it again."
+  const whistle = sfxLocal(10, "whistle", 110); // "This time," + whistle
+  const heard = segLocal(10, 3); // "the police heard."
+  const whoosh = sfxLocal(10, "whoosh", 175); // "He escaped anyway." hat out the window
+  const poof = whistle + 14;
+  const gone = f >= poof;
+  // Lustig rolls in on the chair from the left
+  const pRoll = enter(f, 0, 15, 90);
+  const rollX = interpolate(pRoll, [0, 1], [-300, 0]);
+  // the empty chair spins, slowing
+  const ts = Math.max(0, f - poof);
+  const spin = gone ? 0.7 * 34 * (1 - Math.exp(-ts / 34)) : 0;
+  const blur = gone ? Math.exp(-ts / 45) : 0;
+  // gendarmes: left one bursts in with the whistle, right one just after
+  const pG1 = enter(f, whistle - 8, 14, 150);
+  const pG2 = enter(f, whistle + 2, 14, 150);
+  const g1x = interpolate(pG1, [0, 1], [-260, 150]);
+  const g2x = interpolate(pG2, [0, 1], [1340, 815]);
+  const shake = jolt(f, whistle, 9, 10);
+  // the hat: hangs in the air after the puff, then sails out of the window on the whoosh
+  const hatT = interpolate(f, [whoosh - 6, whoosh + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const ease = hatT * hatT * (3 - 2 * hatT);
+  const hatX = HAT_HOME.x + (HAT_OUT.x - HAT_HOME.x) * ease + Math.sin(f / 5) * 4 * (1 - ease);
+  const hatY = HAT_HOME.y + (HAT_OUT.y - HAT_HOME.y) * ease - Math.sin(ease * Math.PI) * 60 + (gone && hatT === 0 ? Math.sin((f - poof) / 4) * 5 : 0);
+  const hatScale = interpolate(ease, [0, 1], [LUSTIG_SCALE * 0.95, 0.22]);
+  const lookUp = f >= whoosh - 4;
+  const dealer = (gi: number, x: number, facing: "left" | "right") => {
+    const g = GUESTS[gi];
+    return (
+      <Gentleman
+        x={x}
+        y={SEAT_FOOT}
+        scale={1.1}
+        variant={g.variant}
+        tint={g.tint}
+        facing={facing}
+        pose="sit"
+        expression={gone ? "shocked" : f >= again ? "greedy" : g.ex}
+      />
+    );
+  };
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1050]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <HotelWall dado={DADO} floor={FLOOR} winTop={460} plaque="ANOTHER HOTEL" towerInWindow={false} />
+          {dealer(1, 225, "right")}
+          {dealer(3, 725, "left")}
+          <g transform={`translate(${rollX},0)`}>
+            <SwivelChair x={CHAIR.x} y={CHAIR.y} scale={CHAIR.scale} spin={spin} blur={blur} />
+            {!gone && (
+              <Gentleman
+                x={CHAIR.x - 20}
+                y={SEAT_FOOT - 10}
+                scale={LUSTIG_SCALE}
+                variant="lustig"
+                pose={f >= again && f < whistle ? "point" : "sit"}
+                chair={false}
+                facing={f >= again && f < whistle ? "left" : "right"}
+                expression={f >= whistle ? "shocked" : "smug"}
+                cane={false}
+              />
+            )}
+          </g>
+          {pRoll < 0.9 && f > 1 && <SpeedLines x={CHAIR.x - 140 + rollX} y={1060} dx={1} dy={0} len={120} spread={60} n={3} w={7} />}
+          <Table y={TABLE_Y} foot={1345} x0={120} x1={830} />
+          {/* the model tower, up for sale again */}
+          {f >= again - 4 && (
+            <g transform={`translate(${MODEL.x},${MODEL.y}) scale(${enter(f, again - 4, 11, 200)}) translate(${-MODEL.x},${-MODEL.y})`}>
+              <EiffelTower x={MODEL.x} y={MODEL.y} scale={0.2} />
+            </g>
+          )}
+          <HangingSign f={f} at={again + 6} x={MODEL.x} y={MODEL.y - 62} text="FOR SALE" size={34} drop={30} spread={30} />
+          {/* the puff where Lustig was */}
+          {f >= poof && f < poof + 18 && (
+            <g opacity={interpolate(f, [poof, poof + 18], [1, 0])}>
+              <Dust x={CHAIR.x} y={1060} r={interpolate(f, [poof, poof + 10], [40, 110], { extrapolateRight: "clamp" })} />
+              <Dust x={CHAIR.x + 80} y={960} r={interpolate(f, [poof, poof + 10], [20, 70], { extrapolateRight: "clamp" })} />
+            </g>
+          )}
+          {gone && hatT < 1 && <Fedora x={hatX} y={hatY} scale={hatScale} rotateDeg={-8 + ease * 40} />}
+          {f >= whoosh && hatT < 0.9 && (
+            <SpeedLines x={hatX} y={hatY} dx={HAT_OUT.x - HAT_HOME.x} dy={HAT_OUT.y - HAT_HOME.y} len={70} spread={30} n={3} w={5} />
+          )}
+          {/* the gendarmes burst in; whistles and outrage, no contact */}
+          {f >= whistle - 8 && (
+            <Gendarme
+              x={g1x}
+              y={1340}
+              scale={1.3}
+              facing="right"
+              pose={pG1 < 0.9 ? "run" : f < heard + 10 ? "blowWhistle" : "stand"}
+              expression={lookUp ? "shocked" : "angry"}
+            />
+          )}
+          {f >= whistle + 2 && (
+            <Gendarme x={g2x} y={1340} scale={1.3} facing="left" pose={pG2 < 0.9 ? "run" : "stand"} expression={lookUp || f >= heard ? "shocked" : "angry"} />
+          )}
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat11NotForSale.tsx src/episodes/ep02/scenes/Beat11NotForSale.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat11NotForSale.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat11NotForSale.tsx	2026-12-07 13:23:15
@@ -0,0 +1,62 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { EiffelTower } from "../../../kit/figures/EiffelTower";
+import { BeatProps, segLocal } from "../timeline";
+import { enter, Layer, PushIn, raysDeg, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
+import { ParisSkyline } from "./parts/ParisSkyline";
+import { HangingSign, Twinkle } from "./parts/Bits";
+
+const STREET = 1300;
+const TOWER_X = 475;
+const TOWER_SCALE = 0.92;
+
+/** Twinkles round the tower on "Still standing.": [x, y, r, delay]. */
+const TWINKLES: [number, number, number, number][] = [
+  [300, 520, 40, 0],
+  [660, 430, 48, 4],
+  [250, 800, 30, 8],
+  [720, 760, 34, 11],
+];
+
+/**
+ * Beat 11: the tower rises, heroic, against a setting sun and a turning brick-and-mustard
+ * sunburst above a Paris skyline. Twinkles on "Still standing."; on "Still not for sale." a
+ * "NOT FOR SALE" sign swings down and hangs under its great arch.
+ */
+export const Beat11NotForSale: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const standing = segLocal(11, 1); // "Still standing."
+  const notForSale = segLocal(11, 2); // "Still not for sale."
+  const pRise = enter(f, 0, 13, 90);
+  const riseY = interpolate(pRise, [0, 1], [320, 0]);
+  const signTop = STREET - 150 * TOWER_SCALE + riseY;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[TOWER_X, 1150]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={TOWER_X} cy={1060} rays={28} color={ink.brick} altColor={ink.mustard} rotateDeg={raysDeg(f)} />
+          <Sun cx={TOWER_X} cy={1120 + riseY * 0.4} r={300} />
+          <g transform={`translate(0,${riseY})`}>
+            <EiffelTower x={TOWER_X} y={STREET} scale={TOWER_SCALE} />
+          </g>
+          <ParisSkyline y={STREET} seed={41} near={[70, 130]} domeAt={860} clear={[TOWER_X - 250, TOWER_X + 250]} farRow={false} />
+          <rect x={0} y={STREET} width={1080} height={1920 - STREET} fill={ink.navy} />
+          <rect x={0} y={STREET} width={1080} height={1920 - STREET} fill="url(#ht-navy)" opacity={0.5} />
+          {TWINKLES.map(([x, y, r, d], i) => {
+            const at = standing + d;
+            if (f < at) return null;
+            const p = enter(f, at, 9, 220);
+            const pulse = 1 + Math.sin((f - at) / 5) * 0.08;
+            return <Twinkle key={i} x={x} y={y} r={r * interpolate(p, [0, 1], [0.2, 1]) * pulse} rotateDeg={(f - at) * 2} fill={ink.paper} />;
+          })}
+          <HangingSign f={f} at={notForSale} x={TOWER_X} y={signTop} text="NOT FOR SALE" size={44} drop={46} spread={40} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/Bits.tsx src/episodes/ep02/scenes/parts/Bits.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/Bits.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/Bits.tsx	2026-12-07 13:19:13
@@ -0,0 +1,110 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { ink } from "../../../../kit/palette";
+import { titleFont } from "../../../../kit/fonts";
+import { enter } from "../../../ep01/scenes/parts/Backdrop";
+
+/** A small cream envelope with a brick wax seal, centred at (x, y); about 150 x 96 at scale 1. */
+export const Envelope: React.FC<{ x: number; y: number; scale?: number; rotateDeg?: number }> = ({ x, y, scale = 1, rotateDeg = 0 }) => (
+  <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${scale})`}>
+    <rect x={-75 + 7} y={-48 + 8} width={150} height={96} rx={6} fill={ink.outline} />
+    <rect x={-75} y={-48} width={150} height={96} rx={6} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+    <rect x={-75} y={-48} width={150} height={96} rx={6} fill="url(#ht-khaki)" opacity={0.3} />
+    <path d="M-72,-44 L0,8 L72,-44" fill="none" stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+    <path d="M-72,44 L-22,-6 M72,44 L22,-6" stroke={ink.outline} strokeWidth={3} opacity={0.5} />
+    <circle cx={0} cy={8} r={15} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />
+  </g>
+);
+
+/**
+ * An inked speech bubble with `text` (Anton), centred at (x, y), its tail pointing to (tx, ty).
+ * Pops in at `at` (beat-local).
+ */
+export const SpeechBubble: React.FC<{
+  f: number;
+  at: number;
+  x: number;
+  y: number;
+  tx: number;
+  ty: number;
+  text: string;
+  w?: number;
+  h?: number;
+  size?: number;
+  color?: string;
+  rotateDeg?: number;
+}> = ({ f, at, x, y, tx, ty, text, w = 360, h = 150, size = 76, color = ink.brick, rotateDeg = -4 }) => {
+  if (f < at) return null;
+  const p = enter(f, at, 9, 220);
+  const s = interpolate(p, [0, 1], [0.3, 1]);
+  const rx = w / 2;
+  const ry = h / 2;
+  // tail base on the bubble rim, toward the target
+  const a = Math.atan2(ty - y, tx - x);
+  const b0 = [Math.cos(a - 0.28) * rx * 0.9, Math.sin(a - 0.28) * ry * 0.9];
+  const b1 = [Math.cos(a + 0.28) * rx * 0.9, Math.sin(a + 0.28) * ry * 0.9];
+  const tail = `M${b0[0]},${b0[1]} L${tx - x},${ty - y} L${b1[0]},${b1[1]} Z`;
+  return (
+    <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${s})`}>
+      <g transform="translate(8,9)" fill={ink.outline}>
+        <ellipse rx={rx} ry={ry} />
+        <path d={tail} />
+      </g>
+      <path d={tail} fill={ink.paper} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+      <ellipse rx={rx} ry={ry} fill={ink.paper} stroke={ink.outline} strokeWidth={8} />
+      <path d={tail} fill={ink.paper} transform="scale(0.94)" />
+      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={titleFont} fontSize={size} letterSpacing={2} fill={color}>
+        {text}
+      </text>
+    </g>
+  );
+};
+
+/** A four-point twinkle star (mustard by default, inked, with an offset shadow), centred at (x, y), radius r. */
+export const Twinkle: React.FC<{ x: number; y: number; r: number; rotateDeg?: number; fill?: string }> = ({ x, y, r, rotateDeg = 0, fill = ink.mustard }) => {
+  const k = r * 0.26;
+  const d = `M0,${-r} Q${k},${-k} ${r},0 Q${k},${k} 0,${r} Q${-k},${k} ${-r},0 Q${-k},${-k} 0,${-r} Z`;
+  return (
+    <g transform={`translate(${x},${y}) rotate(${rotateDeg})`}>
+      <path d={d} fill={ink.outline} transform="translate(5,6)" />
+      <path d={d} fill={fill} stroke={ink.outline} strokeWidth={Math.max(3, r * 0.12)} strokeLinejoin="round" />
+    </g>
+  );
+};
+
+/**
+ * A plate sign hung on two strings from (x, y) (strings meet the plate `drop` px below).
+ * `text` in Anton brick on cream with a brick inner rule. Pops in at `at` and swings to rest.
+ */
+export const HangingSign: React.FC<{ f: number; at: number; x: number; y: number; text: string; drop?: number; size?: number; spread?: number }> = ({
+  f,
+  at,
+  x,
+  y,
+  text,
+  drop = 70,
+  size = 48,
+  spread = 60,
+}) => {
+  if (f < at) return null;
+  const t = f - at;
+  const p = enter(f, at, 10, 200);
+  const swing = Math.sin(t * 0.3) * 14 * Math.exp(-t / 18);
+  const s = interpolate(p, [0, 1], [0.3, 1]);
+  const w = text.length * size * 0.5 + 56;
+  const h = size + 34;
+  return (
+    <g transform={`translate(${x},${y}) rotate(${swing}) scale(${s})`}>
+      <path d={`M${-spread / 2},0 L${-w / 2 + 24},${drop} M${spread / 2},0 L${w / 2 - 24},${drop}`} stroke={ink.outline} strokeWidth={5} />
+      <circle r={9} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
+      <g transform={`translate(0,${drop})`}>
+        <rect x={-w / 2 + 8} y={9} width={w} height={h} rx={6} fill={ink.outline} />
+        <rect x={-w / 2} y={0} width={w} height={h} rx={6} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
+        <rect x={-w / 2 + 10} y={10} width={w - 20} height={h - 20} rx={3} fill="none" stroke={ink.brick} strokeWidth={4} />
+        <text x={0} y={h / 2 + size * 0.36} textAnchor="middle" fontFamily={titleFont} fontSize={size} letterSpacing={2} fill={ink.brick}>
+          {text}
+        </text>
+      </g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/Blueprint.tsx src/episodes/ep02/scenes/parts/Blueprint.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/Blueprint.tsx	2026-12-07 13:11:42
+++ src/episodes/ep02/scenes/parts/Blueprint.tsx	2026-12-07 13:13:04
@@ -3,7 +3,7 @@
 import { bodyFont } from "../../../../kit/fonts";
 
 /**
- * A tower blueprint lying on the table, centred at (cx, cy), w x h. `unroll` 0..1 reveals it
+ * A tower blueprint lying on the table (tower drawn at the left fifth, leaving the right for a stamp), centred at (cx, cy), w x h. `unroll` 0..1 reveals it
  * from the left behind a rolling paper cylinder. Paper-line drawing on navy2 with a grid.
  */
 export const Blueprint: React.FC<{ cx: number; cy: number; w: number; h: number; unroll: number }> = ({ cx, cy, w, h, unroll }) => {
@@ -48,7 +48,7 @@
           ))}
         </g>
         <rect x={x0 + 14} y={y0 + 14} width={w - 28} height={h - 28} fill="none" stroke={ink.paper} strokeWidth={3} />
-        <g transform={`translate(${cx - w * 0.12},${y0 + h - 26}) scale(${k})`} stroke={ink.paper} fill="none" strokeLinejoin="round">
+        <g transform={`translate(${x0 + w * 0.2},${y0 + h - 26}) scale(${k})`} stroke={ink.paper} fill="none" strokeLinejoin="round">
           {tower.map((d, i) => (
             <path key={i} d={d} strokeWidth={4.5 / k} />
           ))}
@@ -56,15 +56,7 @@
             <path key={`l${i}`} d={d} strokeWidth={2 / k} opacity={0.75} />
           ))}
         </g>
-        {/* dimension line */}
-        <g stroke={ink.paper} strokeWidth={2.5}>
-          <path d={`M${x0 + w * 0.72},${y0 + 34} L${x0 + w * 0.72},${y0 + h - 30}`} />
-          <path d={`M${x0 + w * 0.72 - 10},${y0 + 34} l10,-0 l10,0 M${x0 + w * 0.72 - 10},${y0 + h - 30} l20,0`} />
-        </g>
-        <text x={x0 + w * 0.72 + 14} y={y0 + h / 2} fontFamily={bodyFont} fontWeight={700} fontSize={26} letterSpacing={2} fill={ink.paper}>
-          300 M
-        </text>
-        <text x={x0 + w - 24} y={y0 + h - 26} textAnchor="end" fontFamily={bodyFont} fontWeight={500} fontSize={18} letterSpacing={2} fill={ink.paper} opacity={0.8}>
+        <text x={x0 + w - 28} y={y0 + h - 28} textAnchor="end" fontFamily={bodyFont} fontWeight={500} fontSize={18} letterSpacing={2} fill={ink.paper} opacity={0.8}>
           TOUR · PLAN 1
         </text>
         <path d={`M${x0},${y0} L${x0 + w},${y0} L${x0 + w},${y0 + h} L${x0},${y0 + h} Z`} fill="none" stroke={ink.outline} strokeWidth={6} />
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/Briefcase.tsx src/episodes/ep02/scenes/parts/Briefcase.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/Briefcase.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/Briefcase.tsx	2026-12-07 13:19:13
@@ -0,0 +1,115 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { ink } from "../../../../kit/palette";
+import { titleFont } from "../../../../kit/fonts";
+import { Envelope } from "./Bits";
+
+/** A banded bundle of franc notes, centred at (x, y), about 170 x 74 at scale 1. */
+export const NoteBundle: React.FC<{ x: number; y: number; rotateDeg?: number; scale?: number }> = ({ x, y, rotateDeg = 0, scale = 1 }) => (
+  <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${scale})`}>
+    <rect x={-85 + 6} y={-37 + 7} width={170} height={74} rx={5} fill={ink.outline} />
+    {[10, 5, 0].map((o) => (
+      <rect key={o} x={-85 + o * 0.6} y={-37 - o} width={170} height={74} rx={5} fill={o ? ink.khaki : ink.paper} stroke={ink.outline} strokeWidth={5} />
+    ))}
+    <rect x={-85} y={-37} width={170} height={74} rx={5} fill="url(#ht-khaki)" opacity={0.45} />
+    <rect x={-75} y={-28} width={150} height={56} rx={3} fill="none" stroke={ink.khaki} strokeWidth={3} />
+    <circle cx={-46} cy={0} r={18} fill="none" stroke={ink.outline} strokeWidth={3} />
+    <text x={-46} y={9} textAnchor="middle" fontFamily={titleFont} fontSize={26} fill={ink.outline}>
+      F
+    </text>
+    <rect x={-12} y={-40} width={30} height={80} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />
+    <circle cx={50} cy={0} r={13} fill={ink.khaki} opacity={0.6} />
+  </g>
+);
+
+/** Inside-the-case slots for the dropped bundles, case-local: [x, y, rotate]. */
+const SLOTS: [number, number, number][] = [
+  [-150, -300, -6],
+  [10, -305, 4],
+  [160, -296, -3],
+  [-80, -336, 8],
+  [90, -342, -7],
+  [-10, -372, 3],
+];
+
+/**
+ * A brick leather briefcase stuffed with banknotes, front view from slightly above. (x, y) is
+ * the bottom centre. `dropAt` gives the beat-local frame each bundle falls in; `envelopeAt`
+ * drops a bribe envelope on top; `shutAt` snaps the lid shut (about 4 frames), after which a
+ * few note corners still poke out of the seam.
+ */
+export const Briefcase: React.FC<{ f: number; x: number; y: number; scale?: number; dropAt: number[]; envelopeAt: number; shutAt: number }> = ({
+  f,
+  x,
+  y,
+  scale = 1,
+  dropAt,
+  envelopeAt,
+  shutAt,
+}) => {
+  const close = interpolate(f, [shutAt - 4, shutAt], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const shut = close >= 1;
+  // squash on the snap
+  const t = f - shutAt;
+  const squash = t >= 0 && t < 12 ? Math.sin(t * 0.9) * (12 - t) * 0.006 : 0;
+  const lidH = 250 * (1 - close);
+  const drop = (at: number) => {
+    const k = interpolate(f, [at, at + 7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (q) => q * q });
+    return (1 - k) * -700;
+  };
+  const front = "M-262,-262 L262,-262 L262,-18 Q262,0 244,0 L-244,0 Q-262,0 -262,-18 Z";
+  const opening = "M-262,-262 L262,-262 L240,-312 L-240,-312 Z";
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * (1 + squash)},${scale * (1 - squash)})`}>
+      {/* ground shadow */}
+      <ellipse cx={10} cy={4} rx={290} ry={18} fill={ink.outline} opacity={0.5} />
+      {!shut && (
+        <g>
+          {/* the open lid, lining toward us, folding down as it closes */}
+          <path d={`M-240,-312 L240,-312 L240,${-312 - lidH} L-240,${-312 - lidH} Z`} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+          {lidH > 60 && (
+            <path d={`M-200,${-312 - lidH * 0.35} L200,${-312 - lidH * 0.35}`} stroke={ink.mustard} strokeWidth={6} opacity={0.8} />
+          )}
+          <path d={`M-240,-312 L240,-312 L240,${-312 - lidH} L-240,${-312 - lidH} Z`} fill="url(#ht-navy)" opacity={0.4} />
+          {/* the dark inside */}
+          <path d={opening} fill={ink.outline} />
+          <path d={opening} fill="url(#ht-navy)" opacity={0.6} />
+          {SLOTS.map(([sx, sy, r], i) =>
+            i < dropAt.length && f >= dropAt[i] ? <NoteBundle key={i} x={sx} y={sy + drop(dropAt[i])} rotateDeg={r} /> : null,
+          )}
+          {f >= envelopeAt && <Envelope x={40} y={-392 + drop(envelopeAt)} rotateDeg={-10} />}
+        </g>
+      )}
+      {/* body */}
+      <path d={front} fill={ink.outline} transform="translate(10,10)" />
+      <path d={front} fill={ink.brick} />
+      <path d={front} fill="url(#ht-ink)" opacity={0.18} />
+      <path d="M-262,-150 L262,-150" stroke={ink.outline} strokeWidth={4} opacity={0.4} />
+      <path d={front} fill="none" stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+      {/* mustard corner caps */}
+      {[-1, 1].map((s) => (
+        <path key={s} d={`M${s * 262},-60 L${s * 262},-18 Q${s * 262},0 ${s * 244},0 L${s * 200},0`} fill="none" stroke={ink.mustard} strokeWidth={12} />
+      ))}
+      {shut && (
+        <g>
+          {/* the closed lid seen from above, with the handle */}
+          <path d={opening} fill={ink.brick} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+          <path d={opening} fill="url(#ht-ink)" opacity={0.25} />
+          <path d="M-80,-300 L-80,-350 Q-80,-370 -60,-370 L60,-370 Q80,-370 80,-350 L80,-300" fill="none" stroke={ink.outline} strokeWidth={26} strokeLinecap="round" />
+          <path d="M-80,-300 L-80,-350 Q-80,-370 -60,-370 L60,-370 Q80,-370 80,-350 L80,-300" fill="none" stroke={ink.khaki} strokeWidth={12} strokeLinecap="round" />
+          {/* notes and the envelope still poking out of the seam: it is stuffed */}
+          <NoteBundle x={-190} y={-282} rotateDeg={-18} scale={0.8} />
+          <NoteBundle x={190} y={-286} rotateDeg={14} scale={0.75} />
+          <Envelope x={-10} y={-276} rotateDeg={7} scale={0.72} />
+        </g>
+      )}
+      {/* clasps */}
+      {[-150, 150].map((cx) => (
+        <g key={cx}>
+          <rect x={cx - 26} y={-280} width={52} height={44} rx={6} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
+          <rect x={cx - 8} y={shut ? -276 : -262} width={16} height={18} fill={ink.outline} />
+        </g>
+      ))}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/Deed.tsx src/episodes/ep02/scenes/parts/Deed.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/Deed.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/Deed.tsx	2026-12-07 13:20:51
@@ -0,0 +1,143 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { ink } from "../../../../kit/palette";
+import { bodyFont, titleFont } from "../../../../kit/fonts";
+import { rng } from "../../../ep01/scenes/parts/Backdrop";
+
+const DW = 300;
+const DH = 380;
+const COLS = 3;
+const ROWS = 4;
+
+/** The deed's face, centred at the origin (DW x DH). */
+const DeedFace: React.FC = () => (
+  <g>
+    <rect x={-DW / 2} y={-DH / 2} width={DW} height={DH} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
+    <rect x={-DW / 2} y={-DH / 2} width={DW} height={DH} fill="url(#ht-khaki)" opacity={0.3} />
+    <rect x={-DW / 2 + 14} y={-DH / 2 + 14} width={DW - 28} height={DH - 28} fill="none" stroke={ink.navy2} strokeWidth={4} />
+    <text x={0} y={-DH / 2 + 74} textAnchor="middle" fontFamily={titleFont} fontSize={46} letterSpacing={2} fill={ink.navy}>
+      TITLE DEED
+    </text>
+    <text x={0} y={-DH / 2 + 110} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} letterSpacing={3} fill={ink.outline}>
+      LA TOUR EIFFEL
+    </text>
+    {[150, 180, 210, 240].map((y, i) => (
+      <path key={y} d={`M${-DW / 2 + 40},${-DH / 2 + y} L${DW / 2 - (i % 2 ? 70 : 40)},${-DH / 2 + y}`} stroke={ink.outline} strokeWidth={4} opacity={0.35} />
+    ))}
+    <path d={`M${DW / 2 - 130},${DH / 2 - 52} q20,-26 40,-4 t40,-6 t30,0`} stroke={ink.navy} strokeWidth={4} fill="none" />
+    {/* the SOLD stamp across it */}
+    <g transform="rotate(-14 0 40)">
+      <rect x={-104} y={6} width={208} height={80} rx={6} fill="none" stroke={ink.brick} strokeWidth={8} />
+      <text x={0} y={70} textAnchor="middle" fontFamily={titleFont} fontSize={64} letterSpacing={6} fill={ink.brick}>
+        SOLD
+      </text>
+    </g>
+  </g>
+);
+
+/**
+ * The "SOLD" title deed to the tower, held up at (x, y) by two hands, that crumbles at
+ * `crumbleAt`: it breaks into a 3 x 4 grid of scraps that tumble down to `floor` and fade.
+ */
+export const CrumblingDeed: React.FC<{ f: number; x: number; y: number; scale?: number; crumbleAt: number; floor: number }> = ({
+  f,
+  x,
+  y,
+  scale = 1,
+  crumbleAt,
+  floor,
+}) => {
+  const id = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
+  const r = React.useMemo(() => rng(7), []);
+  const pieces = React.useMemo(
+    () =>
+      Array.from({ length: COLS * ROWS }, (_, i) => {
+        const c = i % COLS;
+        const row = Math.floor(i / COLS);
+        return { c, row, delay: (ROWS - 1 - row) * 2 + r() * 4, spin: (r() - 0.5) * 160, drift: (r() - 0.5) * 120 };
+      }),
+    [r],
+  );
+  const pw = DW / COLS;
+  const ph = DH / ROWS;
+  const t = f - crumbleAt;
+  // a shiver just before it goes
+  const shiver = t > -8 && t < 0 ? Math.sin(f * 2.6) * 3 : 0;
+  const handsVisible = t < 4;
+  return (
+    <g transform={`translate(${x + shiver},${y}) scale(${scale})`}>
+      <defs>
+        <g id={`deed-${id}`}>
+          <DeedFace />
+        </g>
+        {pieces.map((p, i) => (
+          <clipPath key={i} id={`dp-${id}-${i}`}>
+            <path
+              d={`M${-DW / 2 + p.c * pw - 1},${-DH / 2 + p.row * ph - 1} l${pw + 2},${(i % 2 ? 6 : -4)} l${-2},${ph + 2} l${-pw},${i % 3 ? -5 : 4} Z`}
+            />
+          </clipPath>
+        ))}
+      </defs>
+      {t < 0 ? (
+        <use href={`#deed-${id}`} />
+      ) : (
+        pieces.map((p, i) => {
+          const tt = Math.max(0, t - p.delay);
+          const cx = -DW / 2 + (p.c + 0.5) * pw;
+          const cy = -DH / 2 + (p.row + 0.5) * ph;
+          const fall = Math.min((floor - y) / scale - cy, 2.2 * tt * tt);
+          const dx = (p.drift * tt) / 18;
+          const rot = Math.min(1, tt / 16) * p.spin;
+          const op = interpolate(tt, [12, 26], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+          if (op <= 0) return null;
+          return (
+            <g key={i} opacity={op} transform={`translate(${dx},${fall}) rotate(${rot} ${cx} ${cy})`}>
+              <g clipPath={`url(#dp-${id}-${i})`}>
+                <use href={`#deed-${id}`} />
+              </g>
+            </g>
+          );
+        })
+      )}
+      {handsVisible &&
+        [-1, 1].map((s) => (
+          <g key={s}>
+            <circle cx={s * (DW / 2 + 6) + 6} cy={46} r={30} fill={ink.outline} />
+            <circle cx={s * (DW / 2 + 6)} cy={40} r={30} fill={ink.skin} stroke={ink.outline} strokeWidth={6} />
+          </g>
+        ))}
+    </g>
+  );
+};
+
+/**
+ * A police notice pinned to the wall, centred at (x, y): brick "POLICE" header, and a body
+ * left entirely blank (dashed empty lines and a cobweb in the corner). Nobody reported anything.
+ */
+export const PolicePoster: React.FC<{ x: number; y: number; w?: number; h?: number; rotateDeg?: number }> = ({ x, y, w = 280, h = 360, rotateDeg = 3 }) => (
+  <g transform={`translate(${x},${y}) rotate(${rotateDeg})`}>
+    <rect x={-w / 2 + 10} y={-h / 2 + 12} width={w} height={h} fill={ink.outline} />
+    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
+    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#ht-khaki)" opacity={0.25} />
+    <rect x={-w / 2} y={-h / 2} width={w} height={86} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
+    <text x={0} y={-h / 2 + 66} textAnchor="middle" fontFamily={titleFont} fontSize={58} letterSpacing={6} fill={ink.paper}>
+      POLICE
+    </text>
+    <text x={0} y={-h / 2 + 124} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} letterSpacing={4} fill={ink.outline}>
+      REPORTS:
+    </text>
+    {[170, 214, 258, 302].map((yy) => (
+      <path key={yy} d={`M${-w / 2 + 34},${-h / 2 + yy} L${w / 2 - 34},${-h / 2 + yy}`} stroke={ink.outline} strokeWidth={3} strokeDasharray="10 10" opacity={0.4} />
+    ))}
+    {/* cobweb in the bottom-right corner: nothing here for a while */}
+    <g transform={`translate(${w / 2 - 6},${h / 2 - 6})`} stroke={ink.outline} strokeWidth={2} fill="none" opacity={0.6}>
+      <path d="M0,0 L-70,0 M0,0 L-62,-34 M0,0 L-34,-62 M0,0 L0,-70" />
+      <path d="M-24,0 Q-20,-12 -21,-12 Q-12,-20 -12,-21 Q-1,-24 0,-24" />
+      <path d="M-46,0 Q-40,-22 -40,-23 Q-24,-38 -23,-40 Q-2,-46 0,-46" />
+    </g>
+    {/* pins in the top corners, clear of the header text */}
+    {[-1, 1].map((k) => (
+      <circle key={k} cx={k * (w / 2 - 18)} cy={-h / 2 + 18} r={10} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
+    ))}
+  </g>
+);
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/Escape.tsx src/episodes/ep02/scenes/parts/Escape.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/Escape.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/Escape.tsx	2026-12-07 13:21:43
@@ -0,0 +1,83 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+
+/**
+ * A tufted brick swivel chair, front view, standing on the floor at (x, y). `spin` is the
+ * swivel angle in radians: the back narrows and swings round (showing its plain navy rear
+ * when turned away), and `blur` adds curved motion arcs. Seat height 120 px at scale 1.
+ */
+export const SwivelChair: React.FC<{ x: number; y: number; scale?: number; spin?: number; blur?: number }> = ({ x, y, scale = 1, spin = 0, blur = 0 }) => {
+  const c = Math.cos(spin);
+  const sx = Math.sin(spin);
+  const bw = Math.max(0.12, Math.abs(c));
+  const front = c >= 0;
+  const back = (
+    <g transform={`translate(${sx * 60},0) scale(${bw},1)`}>
+      <path d="M-86,-130 L-86,-330 Q-86,-384 0,-388 Q86,-384 86,-330 L86,-130 Z" fill={ink.outline} transform="translate(8,8)" />
+      <path d="M-86,-130 L-86,-330 Q-86,-384 0,-388 Q86,-384 86,-330 L86,-130 Z" fill={front ? ink.brick : ink.navy2} stroke={ink.outline} strokeWidth={8 * scale} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
+      <path d="M-86,-130 L-86,-330 Q-86,-384 0,-388 Q86,-384 86,-330 L86,-130 Z" fill="url(#ht-ink)" opacity={0.2} />
+      {front &&
+        [
+          [-40, -320],
+          [40, -320],
+          [0, -270],
+          [-40, -220],
+          [40, -220],
+          [0, -170],
+        ].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r={8} fill={ink.mustard} stroke={ink.outline} strokeWidth={3 * scale} vectorEffect="non-scaling-stroke" />)}
+    </g>
+  );
+  const seat = (
+    <g>
+      <ellipse cx={6} cy={-114} rx={104} ry={28} fill={ink.outline} />
+      <ellipse cx={0} cy={-120} rx={104} ry={28} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
+      <ellipse cx={0} cy={-126} rx={80} ry={14} fill={ink.mustard} opacity={0.35} />
+    </g>
+  );
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {/* post and five-star base with casters */}
+      <path d="M0,-110 L0,-24" stroke={ink.outline} strokeWidth={18} />
+      <path d="M0,-110 L0,-24" stroke={ink.khaki} strokeWidth={8} />
+      {[-1, -0.45, 0.45, 1].map((k) => (
+        <g key={k}>
+          <path d={`M0,-24 L${k * 92},-6`} stroke={ink.outline} strokeWidth={12} strokeLinecap="round" />
+          <circle cx={k * 92} cy={-2} r={9} fill={ink.outline} />
+        </g>
+      ))}
+      {front ? (
+        <>
+          {back}
+          {seat}
+        </>
+      ) : (
+        <>
+          {seat}
+          {back}
+        </>
+      )}
+      {blur > 0.05 && (
+        <g stroke={ink.outline} strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.min(1, blur)}>
+          <path d="M-140,-300 Q-170,-230 -140,-160" />
+          <path d="M140,-300 Q170,-230 140,-160" />
+          <path d="M-120,-60 Q0,-20 120,-60" />
+        </g>
+      )}
+    </g>
+  );
+};
+
+/** Lustig's navy fedora with its brick band, centred on the brim at (x, y); about 170 px wide at scale 1. */
+export const Fedora: React.FC<{ x: number; y: number; scale?: number; rotateDeg?: number }> = ({ x, y, scale = 1, rotateDeg = 0 }) => {
+  const crown = "M-52,-6 L-44,-74 Q-20,-62 0,-80 Q20,-62 44,-74 L52,-6 Z";
+  return (
+    <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${scale})`}>
+      <ellipse cx={6} cy={8} rx={86} ry={20} fill={ink.outline} />
+      <path d={crown} fill={ink.outline} transform="translate(6,6)" />
+      <ellipse cx={0} cy={0} rx={86} ry={20} fill={ink.navy2} stroke={ink.outline} strokeWidth={7} />
+      <path d={crown} fill={ink.navy2} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
+      <path d={crown} fill="url(#ht-navy)" opacity={0.5} />
+      <path d="M-50,-24 L50,-24 L51,-8 L-51,-8 Z" fill={ink.brick} stroke={ink.outline} strokeWidth={5} />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/Guests.ts src/episodes/ep02/scenes/parts/Guests.ts
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/Guests.ts	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/Guests.ts	2026-12-07 13:12:56
@@ -0,0 +1,12 @@
+import { DealerTint, GentlemanExpression, GentlemanVariant } from "../../../../kit/figures/Gentleman";
+
+export type Guest = { x: number; variant: GentlemanVariant; tint?: DealerTint; facing: "left" | "right"; ex: GentlemanExpression };
+
+/** The scrap dealers around the table, left to right (Poisson is one of them, index 2). */
+export const GUESTS: Guest[] = [
+  { x: 135, variant: "dealer", tint: "khaki", facing: "right", ex: "neutral" },
+  { x: 300, variant: "dealer", tint: "brick", facing: "right", ex: "smug" },
+  { x: 475, variant: "poisson", facing: "right", ex: "eager" },
+  { x: 650, variant: "dealer", tint: "navy2", facing: "left", ex: "neutral" },
+  { x: 815, variant: "dealer", tint: "khaki", facing: "left", ex: "smug" },
+];
diff --color -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/ParisSkyline.tsx src/episodes/ep02/scenes/parts/ParisSkyline.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/ParisSkyline.tsx	2026-12-07 13:11:42
+++ src/episodes/ep02/scenes/parts/ParisSkyline.tsx	2026-12-07 13:12:56
@@ -139,8 +139,8 @@
 }> = ({ y, seed = 11, tower, near = [130, 230], domeAt, open = false, clear, farRow = true }) => {
   const gap: [number, number] | undefined = open && tower ? [tower.x - 270 * tower.scale - 20, tower.x + 270 * tower.scale + 20] : undefined;
   const rowGap = clear ?? gap;
-  const far = React.useMemo(() => layout(seed + 7, -30, W + 40, near[0] + 50, near[1] + 70, undefined, clear), [seed, near, clear?.[0], clear?.[1]]);
-  const row = React.useMemo(() => layout(seed, -40, W + 40, near[0], near[1], domeAt, rowGap), [seed, near, domeAt, rowGap?.[0], rowGap?.[1]]);
+  const far = React.useMemo(() => layout(seed + 7, -30, W + 40, near[0] + 50, near[1] + 70, undefined, clear), [seed, near[0], near[1], clear?.[0], clear?.[1]]);
+  const row = React.useMemo(() => layout(seed, -40, W + 40, near[0], near[1], domeAt, rowGap), [seed, near[0], near[1], domeAt, rowGap?.[0], rowGap?.[1]]);
   return (
     <g>
       {/* far rooftops: one flat khaki silhouette with navy dots */}
```
