# Task 4 review package (diff vs snap/base4)
```diff
diff --color -ruN docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/Ep04.tsx src/episodes/ep04/Ep04.tsx
--- docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/Ep04.tsx	2026-12-07 15:14:43
+++ src/episodes/ep04/Ep04.tsx	2026-12-07 15:24:33
@@ -10,7 +10,11 @@
 import { Beat04Burst } from "./scenes/Beat04Burst";
 import { Beat05Wave } from "./scenes/Beat05Wave";
 import { Beat06Crush } from "./scenes/Beat06Crush";
-import { placeholderBeat } from "./scenes/parts/Placeholder";
+import { Beat07Toll } from "./scenes/Beat07Toll";
+import { Beat08Rescue } from "./scenes/Beat08Rescue";
+import { Beat09Court } from "./scenes/Beat09Court";
+import { Beat10Rules } from "./scenes/Beat10Rules";
+import { Beat11Sweet } from "./scenes/Beat11Sweet";
 
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
@@ -19,11 +23,11 @@
   4: Beat04Burst,
   5: Beat05Wave,
   6: Beat06Crush,
-  7: placeholderBeat(7),
-  8: placeholderBeat(8),
-  9: placeholderBeat(9),
-  10: placeholderBeat(10),
-  11: placeholderBeat(11),
+  7: Beat07Toll,
+  8: Beat08Rescue,
+  9: Beat09Court,
+  10: Beat10Rules,
+  11: Beat11Sweet,
 };
 
 const SFX_VOLUME = 0.6;
diff --color -ruN docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/Beat05Wave.tsx src/episodes/ep04/scenes/Beat05Wave.tsx
--- docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/Beat05Wave.tsx	2026-12-07 15:14:43
+++ src/episodes/ep04/scenes/Beat05Wave.tsx	2026-12-07 15:16:52
@@ -55,8 +55,14 @@
   const mOut = 1 - ramp(f, segEndLocal(5, 1) + 30, segEndLocal(5, 1) + 40);
   const mOp = Math.min(mIn, mOut);
   const mx = MARKER_X; // a fixed measuring rod at the left; its top tracks the crest
-  // the wagon: the toe reaches its back wheel, it rolls onto its side and is shoved along
-  const hit = Math.max(0, toe - (WAGON_X - 150 * WAGON_S));
+  // the wagon: the wave's body (not its thin leading foot) reaches the wagon's back, then it rolls
+  // onto its side and is shoved along. bodyFront tracks the wave path's near-ground front point
+  // (k[12] in MolassesWave: x 166 → 226 → 282 over progress 0 → 0.5 → 1), which is where the wave
+  // is already as tall as the wagon bed; the toe itself is a sliver a few px high.
+  const half = progress < 0.5 ? smooth(progress * 2) : smooth((progress - 0.5) * 2);
+  const bodyFrontLocal = progress < 0.5 ? 166 + 60 * half : 226 + 56 * half;
+  const bodyFront = waveX + bodyFrontLocal * waveS;
+  const hit = Math.max(0, bodyFront - (WAGON_X - 150 * WAGON_S));
   const tip = smooth(Math.min(1, hit / 120));
   const wagonX = WAGON_X + Math.max(0, hit - 40) * 0.6;
   return (
diff --color -ruN docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/Beat07Toll.tsx src/episodes/ep04/scenes/Beat07Toll.tsx
--- docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/Beat07Toll.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat07Toll.tsx	2026-12-07 15:25:18
@@ -0,0 +1,73 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { bodyFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Tenements, Wagon } from "../../../kit/figures/Boston1919";
+import { MolassesPool } from "../../../kit/figures/MolassesWave";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { FarSkyline, WinterSky } from "./parts/Boston";
+
+const HORIZON = 1180;
+const STREET = 1262;
+/** The still flood: its surface sits just over the tenements' stoops (14 units × 1.3). */
+const SURFACE = STREET - 24;
+const POOL_BOTTOM = STREET + 200;
+
+/**
+ * Beat 7: "Twenty-one people died. About a hundred and fifty were hurt."
+ * Quiet. The same street after the wave, empty and still, drowned in dark molasses up to the
+ * doorsteps, the overturned wagon half sunk in it. A plain paper card states the toll. No stamp,
+ * no slam, no SFX: the scene rises out of dark, the card fades in and out, and the only motion
+ * is a very slow push and the glints drifting on the surface.
+ */
+export const Beat07Toll: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const rise = 1 - smooth(ramp(f, 0, 22)); // fade up from dark
+  const cardIn = smooth(ramp(f, 8, 40));
+  const line2In = smooth(ramp(f, segLocal(7, 1) - 6, segLocal(7, 1) + 22));
+  const cardOut = 1 - smooth(ramp(f, d - 30, d - 6));
+  const card = Math.min(cardIn, cardOut);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={d} origin={[475, 1150]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <WinterSky horizon={HORIZON} />
+          <FarSkyline y={HORIZON - 40} steepleX={760} />
+          <Tenements x={-150} y={STREET} scale={1.3} variant={1} />
+          <Tenements x={520} y={STREET} scale={1.34} variant={2} />
+          <Tenements x={1190} y={STREET} scale={1.28} variant={0} />
+          <Cobbles y={STREET} seed={71} />
+          {/* the overturned wagon, half sunk */}
+          <Wagon x={650} y={STREET + 120} scale={0.7} tip={1} />
+          <MolassesPool x={540} y={POOL_BOTTOM} width={1180} level={POOL_BOTTOM - SURFACE} phase={f / 600} />
+          {/* a quiet, grey wash over everything: no hard contrast in this beat */}
+          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} opacity={0.16} />
+        </Layer>
+      </PushIn>
+      {card > 0.01 && (
+        <Layer style={{ opacity: card }}>
+          <g transform="translate(475,340)">
+            <rect x={-350 + 10} y={-150 + 12} width={700} height={300} fill={ink.outline} opacity={0.85} />
+            <rect x={-350} y={-150} width={700} height={300} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+            <rect x={-330} y={-130} width={660} height={260} fill="none" stroke={ink.outline} strokeWidth={2} opacity={0.5} />
+            <text x={0} y={-12} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={92} letterSpacing={4} fill={ink.outline}>
+              21 LIVES LOST
+            </text>
+            <g opacity={line2In}>
+              <path d="M-60,26 L60,26" stroke={ink.outline} strokeWidth={3} opacity={0.6} />
+              <text x={0} y={102} textAnchor="middle" fontFamily={bodyFont} fontWeight={500} fontSize={64} letterSpacing={4} fill={ink.navy}>
+                ~150 INJURED
+              </text>
+            </g>
+          </g>
+        </Layer>
+      )}
+      {rise > 0.01 && <AbsoluteFill style={{ backgroundColor: ink.outline, opacity: rise }} />}
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/Beat08Rescue.tsx src/episodes/ep04/scenes/Beat08Rescue.tsx
--- docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/Beat08Rescue.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat08Rescue.tsx	2026-12-07 15:28:37
@@ -0,0 +1,89 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Tenements } from "../../../kit/figures/Boston1919";
+import { MolassesPool } from "../../../kit/figures/MolassesWave";
+import { MolassesDefs, MolassesPlate } from "../../../kit/figures/molasses";
+import { Rescuer, RESCUER_KNEE_Y, RescuerProps } from "../../../kit/figures/Rescuer";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { FarSkyline } from "./parts/Boston";
+import { DayCounter, DuskSky, FrostEdges, Thermometer } from "./parts/Winter";
+
+const HORIZON = 1150;
+const STREET = 1240;
+/** Depth of the pool band drawn in front of each wader, from his knees down past his boots. */
+const BAND = 260;
+
+type Wader = Pick<RescuerProps, "variant" | "pose" | "facing"> & { x: number; y: number; s: number; drift: number; ph: number; deep?: number };
+
+/**
+ * Back to front. Each wades knee-deep: the pool in front of them reaches their knees. `deep`
+ * raises the surface a little more (local units) for the rope-hauler, whose braced front boot
+ * sits higher than a wading step.
+ */
+const WADERS: Wader[] = [
+  { x: 810, y: 1300, s: 0.92, variant: "sailor", pose: "wade", facing: "left", drift: -0.35, ph: 0.3 },
+  { x: 240, y: 1372, s: 1.2, variant: "firefighter", pose: "wade", facing: "right", drift: 0.45, ph: 0 },
+  { x: 600, y: 1475, s: 1.5, variant: "sailor", pose: "pullRope", facing: "right", drift: 0, ph: 0.55, deep: 24 },
+];
+/** Lantern position relative to a wading firefighter's feet, local units (from the cast sheet). */
+const LANTERN: [number, number] = [104, -96];
+
+/**
+ * Beat 8: "In the winter cold, the molasses turned thick as glue. Rescue took days."
+ * Dusk on the flooded street. Frost creeps in from the frame edges and a thermometer's column
+ * sinks to just above freezing. Firefighters and sailors in boots wade knee-deep through the
+ * molasses with a lantern and a rope, slowly (it is thick as glue). On "Rescue took days." a day
+ * counter ticks 1 → 4. Respectful and plain: no gags.
+ */
+export const Beat08Rescue: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const cold = smooth(ramp(f, 0, segLocal(8, 1) + 10));
+  const temp = interpolate(cold, [0, 1], [46, 33]);
+  const days = segLocal(8, 2); // "Rescue took days."
+  const tick = (at: number) => smooth(ramp(f, at, at + 8));
+  const day = 1 + tick(days + 2) + tick(days + 16) + tick(days + 30);
+  const counterIn = smooth(ramp(f, 14, 30));
+  const slow = f / 64; // thick as glue: everything moves slowly
+  return (
+    <Paper>
+      <PushIn frame={f} duration={d} origin={[475, 1200]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <DuskSky horizon={HORIZON} />
+          <FarSkyline y={HORIZON - 30} steepleX={420} color={ink.navy} />
+          <Tenements x={-120} y={STREET} scale={1.15} variant={0} />
+          <Tenements x={560} y={STREET} scale={1.2} variant={1} />
+          <Tenements x={1200} y={STREET} scale={1.1} variant={2} />
+          {/* dusk over the buildings */}
+          <rect x={0} y={0} width={1080} height={STREET} fill={ink.navy} opacity={0.42} />
+          {/* the molasses-drowned street, back edge at the kerb */}
+          <MolassesDefs id="ep04-b8" screen={1} />
+          <MolassesPlate d={`M-60,${STREET + 100} L1140,${STREET + 100} L1140,1940 L-60,1940 Z`} id="ep04-b8" w={0} off={0} stroke={false} />
+          <MolassesPool x={540} y={STREET + 120} width={1200} level={136} phase={slow / 8} />
+          {WADERS.map((w, i) => {
+            const x = w.x + w.drift * f;
+            const surface = w.y + (RESCUER_KNEE_Y - (w.deep ?? 0)) * w.s - 4;
+            return (
+              <g key={i}>
+                {w.variant === "firefighter" && (
+                  <circle cx={x + LANTERN[0] * w.s} cy={w.y + LANTERN[1] * w.s} r={90 * w.s} fill={ink.mustard} opacity={0.22 + 0.04 * Math.sin(f / 5)} />
+                )}
+                <Rescuer x={x} y={w.y} scale={w.s} variant={w.variant} pose={w.pose} facing={w.facing} phase={(slow + w.ph) % 1} ropeLength={420} />
+                <MolassesPool x={540} y={surface + BAND} width={1200} level={BAND} phase={slow / 6 + i * 0.3} />
+              </g>
+            );
+          })}
+        </Layer>
+      </PushIn>
+      <Layer>
+        <FrostEdges grow={cold} />
+        <Thermometer x={90} y={230} temp={temp} />
+        <DayCounter x={700} y={240} day={day} opacity={counterIn} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/Beat09Court.tsx src/episodes/ep04/scenes/Beat09Court.tsx
--- docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/Beat09Court.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat09Court.tsx	2026-12-07 15:28:50
@@ -0,0 +1,84 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Gentleman } from "../../../kit/figures/Gentleman";
+import { Blueprint, BENCH_TOP, Judge, JudgeBench } from "../../../kit/figures/Courtroom";
+import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { BombPoster, CourtWall, Easel } from "./parts/Court";
+
+const DADO = 640;
+const FLOOR = 1010;
+const BENCH = { x: 440, s: 1.35 };
+const EASEL_X = 715;
+const LEDGE = 1390;
+const POSTER_S = 1.12;
+const BP_S = 0.98;
+const MAN = { x: 215, y: 1490, s: 1.6 };
+
+type Cam = { z: number; o: [number, number] };
+/** Opening: close on the company man and his exhibit. */
+const CAM_MAN: Cam = { z: 1.1, o: [470, 1420] };
+/** On the gavel: the whole room, judge included. */
+const CAM_ROOM: Cam = { z: 1, o: [475, 900] };
+/** For the stamp: in on the blueprint so UNSAFE reads at phone size. */
+const CAM_BP: Cam = { z: 1.32, o: [830, 1577] }; // blueprint lands at x≈420–940, y≈955–1330, above the caption plate
+
+const camAt = (a: Cam, b: Cam, t: number): Cam => ({
+  z: interpolate(t, [0, 1], [a.z, b.z]),
+  o: [interpolate(t, [0, 1], [a.o[0], b.o[0]]), interpolate(t, [0, 1], [a.o[1], b.o[1]])],
+});
+
+/**
+ * Beat 9: "The company blamed anarchists. The court blamed the tank."
+ * Courtroom. Close on the company man pointing at his exhibit, a "BOMB?" poster on an easel.
+ * The camera pulls back to the judge's bench; on the gavel sfx the judge's gavel falls and the
+ * poster drops off the easel, revealing the tank's blueprint. The camera moves in on it and it is
+ * stamped UNSAFE on the stamp sfx. A courtroom stamp is the only stamp; no gags.
+ */
+export const Beat09Court: React.FC<BeatProps> = ({ beatFrame: f }) => {
+  const gavelAt = sfxLocal(9, "gavel", 64);
+  const stampAt = sfxLocal(9, "stamp", 79);
+  const pull = smooth(ramp(f, gavelAt - 20, gavelAt - 3));
+  const push = smooth(ramp(f, gavelAt + 4, stampAt - 2));
+  const cam = push > 0 ? camAt(CAM_ROOM, CAM_BP, push) : camAt(CAM_MAN, CAM_ROOM, pull);
+  const gavel = ramp(f, gavelAt - 7, gavelAt);
+  const fall = ramp(f, gavelAt + 1, gavelAt + 13);
+  const stamp = ramp(f, stampAt - 1, stampAt + 4);
+  const shake = [jolt(f, gavelAt, 9, 10), jolt(f, stampAt, 8, 10)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]]);
+  const pointing = f < gavelAt - 12;
+  const t = `translate(${shake[0]},${shake[1]}) translate(${cam.o[0]},${cam.o[1]}) scale(${cam.z}) translate(${-cam.o[0]},${-cam.o[1]})`;
+  return (
+    <Paper>
+      <Layer>
+        <HalftoneDefs />
+        <SkyDefs />
+        <g transform={t}>
+          <CourtWall dado={DADO} floor={FLOOR} />
+          <JudgeBench x={BENCH.x} y={FLOOR} scale={BENCH.s} />
+          <Judge x={BENCH.x} y={FLOOR - BENCH_TOP * BENCH.s} scale={BENCH.s} gavel={gavel} />
+          <Easel x={EASEL_X} y={MAN.y} top={900} ledgeY={LEDGE} />
+          <Blueprint x={EASEL_X} y={LEDGE} scale={BP_S} stamp stampProgress={stamp} />
+          {fall < 1 && (
+            <g
+              opacity={1 - smooth(ramp(f, gavelAt + 5, gavelAt + 13))}
+              transform={`translate(${-40 * fall},${520 * fall * fall}) rotate(${-16 * fall} ${EASEL_X} ${LEDGE})`}
+            >
+              <BombPoster x={EASEL_X} y={LEDGE} scale={POSTER_S} spark={0.5 + 0.5 * Math.sin(f * 1.7)} />
+            </g>
+          )}
+          <Gentleman
+            x={MAN.x}
+            y={MAN.y}
+            scale={MAN.s}
+            variant="dealer"
+            tint="navy2"
+            pose={pointing ? "point" : "stand"}
+            expression={pointing ? "smug" : "neutral"}
+          />
+        </g>
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/Beat10Rules.tsx src/episodes/ep04/scenes/Beat10Rules.tsx
--- docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/Beat10Rules.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat10Rules.tsx	2026-12-07 15:29:06
@@ -0,0 +1,105 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Stamp } from "../../../kit/Stamp";
+import { bodyFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Gentleman } from "../../../kit/figures/Gentleman";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { DraftingTable, OfficeWall, PanelLabel, SHEET, SIG, Signature, sigPoint, SturdyTank, WritingHand } from "./parts/Drafting";
+
+const FLOOR = 1300;
+const ENGINEER = { x: 250, y: 1490, s: 1.9 };
+
+/**
+ * Beat 10: "The case helped change the rules. Now engineers must sign off that structures are safe."
+ * Wide: an engineer (Ep 2's dealer Gentleman, brick jacket and spectacles) at a drafting table,
+ * pen in hand. On "Now engineers must sign off…" cut close on the plan sheet: his hand signs the
+ * approval panel, the "CERTIFIED ENGINEER" stamp lands on its sfx, then a new, sturdy tank
+ * (squat, thick-walled, heavily ringed and riveted) is drawn onto the sheet.
+ */
+export const Beat10Rules: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const cut = segLocal(10, 1) - 3; // "Now engineers must sign off…"
+  const stampAt = sfxLocal(10, "stamp", 130);
+  return f < cut ? <Wide f={f} cut={cut} /> : <CloseUp f={f} cut={cut} stampAt={stampAt} d={d} />;
+};
+
+const Wide: React.FC<{ f: number; cut: number }> = ({ f, cut }) => {
+  // the pen nib, at the end of the pointing finger (dealer point pose: hand at SF + [94, 2])
+  const hx = ENGINEER.x + 139 * ENGINEER.s;
+  const hy = ENGINEER.y - 200 * ENGINEER.s;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={cut * 2} origin={[560, 1100]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <OfficeWall floor={FLOOR} />
+          <DraftingTable x0={470} x1={950} top={620} bottom={1160} y={1490} />
+          <Gentleman x={ENGINEER.x} y={ENGINEER.y} scale={ENGINEER.s} variant="dealer" tint="brick" pose="point" expression="neutral" />
+          {/* pen in his hand */}
+          <path d={`M${hx - 6},${hy + 8} L${hx + 58},${hy - 24}`} stroke={ink.outline} strokeWidth={16} strokeLinecap="round" />
+          <path d={`M${hx - 6},${hy + 8} L${hx + 58},${hy - 24}`} stroke={ink.navy} strokeWidth={8} strokeLinecap="round" />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
+
+const CloseUp: React.FC<{ f: number; cut: number; stampAt: number; d: number }> = ({ f, cut, stampAt, d }) => {
+  const signStart = cut + 10;
+  const signEnd = stampAt - 12;
+  const sign = ramp(f, signStart, signEnd);
+  const [nx, ny] = sigPoint(Math.min(1, sign));
+  // the hand comes in from the lower right, signs, and withdraws before the stamp
+  const handIn = smooth(ramp(f, cut, signStart));
+  const handOut = smooth(ramp(f, signEnd + 2, stampAt - 2));
+  const away = (1 - handIn) + handOut;
+  const hand: [number, number] = [nx + 520 * away, ny + 640 * away];
+  const draw = ramp(f, stampAt + 6, d - 6);
+  const shake = jolt(f, stampAt, 8, 10);
+  const { x0, x1, top, fieldBottom, bottom } = SHEET;
+  return (
+    <Paper>
+      <Layer style={{ transform: `translate(${shake[0]}px, ${shake[1]}px)` }}>
+        <HalftoneDefs />
+        <SkyDefs />
+        {/* the board around the sheet */}
+        <rect x={0} y={0} width={1080} height={1920} fill={ink.khaki} />
+        <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-khaki)" opacity={0.6} />
+        <rect x={x0 + 14} y={top + 16} width={x1 - x0} height={bottom - top} fill={ink.outline} />
+        {/* drawing field */}
+        <rect x={x0} y={top} width={x1 - x0} height={fieldBottom - top} fill={ink.navy2} stroke={ink.outline} strokeWidth={7} />
+        <g stroke={ink.paper} strokeWidth={1.5} opacity={0.18}>
+          {Array.from({ length: Math.floor((x1 - x0) / 40) }).map((_, i) => (
+            <path key={`v${i}`} d={`M${x0 + 40 * (i + 1)},${top} L${x0 + 40 * (i + 1)},${fieldBottom}`} />
+          ))}
+          {Array.from({ length: Math.floor((fieldBottom - top) / 40) }).map((_, i) => (
+            <path key={`h${i}`} d={`M${x0},${top + 40 * (i + 1)} L${x1},${top + 40 * (i + 1)}`} />
+          ))}
+        </g>
+        <text x={(x0 + x1) / 2} y={top + 66} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={40} letterSpacing={6} fill={ink.paper} opacity={0.9}>
+          STORAGE TANK · STRUCTURAL PLAN
+        </text>
+        {/* faint construction guides waiting for the drawing */}
+        <g stroke={ink.paper} strokeWidth={3} strokeDasharray="14 12" opacity={0.28} fill="none">
+          <path d={`M${(x0 + x1) / 2},${top + 110} L${(x0 + x1) / 2},${fieldBottom - 30}`} />
+          <path d={`M${x0 + 60},${fieldBottom - 70} L${x1 - 60},${fieldBottom - 70}`} />
+          <path d={`M${(x0 + x1) / 2 - 300},${fieldBottom - 70} L${(x0 + x1) / 2 - 300},${fieldBottom - 420} M${(x0 + x1) / 2 + 300},${fieldBottom - 70} L${(x0 + x1) / 2 + 300},${fieldBottom - 420}`} />
+        </g>
+        <SturdyTank cx={(x0 + x1) / 2} base={fieldBottom - 70} p={draw} />
+        {/* approval panel */}
+        <rect x={x0} y={fieldBottom} width={x1 - x0} height={bottom - fieldBottom} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
+        <rect x={x0 + 18} y={fieldBottom + 18} width={x1 - x0 - 36} height={bottom - fieldBottom - 36} fill="none" stroke={ink.navy} strokeWidth={3} />
+        <PanelLabel x={x0 + 50} y={SIG.y - 2} text="SIGNED" size={30} />
+        <path d={`M${SIG.x0},${SIG.y} L${SIG.x1 + 60},${SIG.y}`} stroke={ink.navy} strokeWidth={4} />
+        <PanelLabel x={(SIG.x0 + SIG.x1 + 60) / 2} y={SIG.y + 44} text="ENGINEER OF RECORD" size={26} anchor="middle" />
+        <Signature t={sign} />
+        {away < 1.4 && <WritingHand x={hand[0]} y={hand[1]} />}
+      </Layer>
+      <Stamp text="CERTIFIED ENGINEER" color={ink.brick} x={(x0 + x1) / 2} y={fieldBottom + 140} rotateDeg={-5} enterFrame={stampAt} fontSize={50} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/Beat11Sweet.tsx src/episodes/ep04/scenes/Beat11Sweet.tsx
--- docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/Beat11Sweet.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat11Sweet.tsx	2026-12-07 15:29:06
@@ -0,0 +1,101 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Tenements } from "../../../kit/figures/Boston1919";
+import { Bostonian, BostonianTint, BostonianVariant } from "../../../kit/figures/Bostonian";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { Layer, PushIn, SkyBands, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { FarSkyline } from "./parts/Boston";
+
+const HORIZON = 1180;
+const STREET = 1262;
+
+/** Strollers: [start x, foot y, scale, variant, tint, facing, speed px/f, phase]. */
+const STROLLERS: [number, number, number, BostonianVariant, BostonianTint, "left" | "right", number, number][] = [
+  [60, STREET + 100, 1.06, "woman", "navy2", "right", 0.7, 0],
+  [250, STREET + 110, 1.1, "man", "khaki", "right", 0.7, 0.5],
+  [980, STREET + 170, 1.24, "man", "navy", "left", -0.8, 0.25],
+  [740, STREET + 60, 0.9, "woman", "brick", "left", -0.5, 0.7],
+];
+
+/** [x, delay frames, height] of the smell lines rising from the cobbles. */
+const WISPS: [number, number, number][] = [
+  [130, 0, 230],
+  [300, 34, 260],
+  [470, 12, 240],
+  [640, 48, 270],
+  [810, 22, 230],
+  [390, 66, 200],
+  [730, 80, 210],
+];
+const CYCLE = 96;
+
+/** One gentle smell line: a soft wavy stroke that rises from the street and fades as it goes. */
+const Wisp: React.FC<{ x: number; y: number; h: number; t: number; f: number }> = ({ x, y, h, t, f }) => {
+  const o = Math.min(1, Math.sin(Math.PI * t) * 1.3);
+  if (o <= 0.02) return null;
+  const rise = t * 150;
+  const pts = Array.from({ length: 24 }).map((_, i) => {
+    const k = i / 23;
+    const yy = y - rise - k * h;
+    const xx = x + Math.sin(k * Math.PI * 3 + f / 18) * (12 + 10 * k);
+    return `${xx.toFixed(1)},${yy.toFixed(1)}`;
+  });
+  const d = `M${pts.join(" L")}`;
+  return (
+    <g opacity={o}>
+      <path d={d} fill="none" stroke={ink.paper} strokeWidth={20} strokeLinecap="round" opacity={0.75} />
+      <path d={d} fill="none" stroke={ink.brick} strokeWidth={9} strokeLinecap="round" />
+    </g>
+  );
+};
+
+/**
+ * Beat 11: "And for decades, locals said, on hot summer days… the North End still smelled sweet."
+ * The same North End street, in summer, under a warm mustard sunset. A few Bostonians stroll
+ * slowly. From "on hot summer days…" gentle wavy smell lines start rising from the cobbles.
+ * Gentle and slightly wistful, not a joke: no faces pulled, no SFX.
+ */
+export const Beat11Sweet: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const smellIn = smooth(ramp(f, segLocal(11, 2) - 10, segLocal(11, 3) + 10));
+  return (
+    <Paper>
+      <PushIn frame={f} duration={d} origin={[475, 1200]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          {/* warm sunset sky */}
+          <rect x={0} y={0} width={1080} height={HORIZON + 4} fill={ink.mustard} />
+          <rect x={0} y={0} width={1080} height={520} fill="url(#ht-brick)" opacity={0.55} />
+          <SkyBands y0={520} y1={HORIZON} opacity={0.5} />
+          {/* a low, pale evening sun */}
+          <circle cx={600 + 8} cy={640 + 8} r={200} fill={ink.outline} opacity={0.85} />
+          <circle cx={600} cy={640} r={200} fill={ink.paper} />
+          <circle cx={600} cy={640} r={200} fill="url(#ht-mustard)" opacity={0.55} />
+          <circle cx={600} cy={640} r={200} fill="none" stroke={ink.outline} strokeWidth={7} />
+          <circle cx={600} cy={640} r={240} fill="none" stroke={ink.paper} strokeWidth={6} opacity={0.5} strokeDasharray="4 18" strokeLinecap="round" />
+          <FarSkyline y={HORIZON - 40} steepleX={300} color={ink.brick} />
+          <Tenements x={-170} y={STREET} scale={1.12} variant={2} />
+          <Tenements x={1210} y={STREET} scale={1.12} variant={0} />
+          <Tenements x={600} y={STREET} scale={0.9} variant={1} />
+          <Cobbles y={STREET} seed={111} />
+          {/* summer warmth over everything */}
+          <rect x={0} y={0} width={1080} height={1920} fill={ink.mustard} opacity={0.22} style={{ mixBlendMode: "multiply" }} />
+          {smellIn > 0.01 && (
+            <g opacity={smellIn}>
+              {WISPS.map(([x, delay, h], i) => {
+                const t = (((f - delay) % CYCLE) + CYCLE) % CYCLE / CYCLE;
+                return <Wisp key={i} x={x} y={STREET + 150 + (i % 3) * 40} h={h} t={t} f={f + i * 13} />;
+              })}
+            </g>
+          )}
+          {[...STROLLERS].sort((a, b) => a[1] - b[1]).map(([x0, y, s, variant, tint, facing, v, ph], i) => (
+            <Bostonian key={i} x={x0 + v * f} y={y} scale={s} variant={variant} tint={tint} facing={facing} pose="stroll" phase={(f / 34 + ph) % 1} />
+          ))}
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/parts/Court.tsx src/episodes/ep04/scenes/parts/Court.tsx
--- docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/parts/Court.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/parts/Court.tsx	2026-12-07 15:26:03
@@ -0,0 +1,83 @@
+import React from "react";
+import { titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { W } from "../../../ep01/scenes/parts/Backdrop";
+
+/**
+ * A plain 1919 courtroom wall: paper plaster with a khaki halftone, two navy pilasters, a dark
+ * brick wainscot with panels from `dado` down to the `floor`, and a navy floor.
+ */
+export const CourtWall: React.FC<{ dado: number; floor: number }> = ({ dado, floor }) => (
+  <g>
+    <rect x={0} y={0} width={W} height={floor} fill={ink.paper} />
+    <rect x={0} y={0} width={W} height={floor} fill="url(#ht-khaki)" opacity={0.35} />
+    <rect x={0} y={0} width={W} height={260} fill="url(#ht-navy)" opacity={0.18} />
+    {[90, 990].map((px) => (
+      <g key={px}>
+        <rect x={px - 50} y={0} width={100} height={dado} fill={ink.navy2} stroke={ink.outline} strokeWidth={6} />
+        <rect x={px - 50} y={0} width={100} height={dado} fill="url(#ht-navy)" opacity={0.5} />
+        <path d={`M${px - 26},0 L${px - 26},${dado} M${px + 26},0 L${px + 26},${dado}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
+      </g>
+    ))}
+    {/* wainscot */}
+    <rect x={0} y={dado} width={W} height={floor - dado} fill={ink.brick} />
+    <rect x={0} y={dado} width={W} height={floor - dado} fill="url(#ht-navy)" opacity={0.55} />
+    {Array.from({ length: 6 }).map((_, i) => (
+      <rect key={i} x={30 + i * 175} y={dado + 34} width={140} height={floor - dado - 68} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.6} />
+    ))}
+    <path d={`M0,${dado} L${W},${dado}`} stroke={ink.outline} strokeWidth={10} />
+    <path d={`M0,${dado + 8} L${W},${dado + 8}`} stroke={ink.mustard} strokeWidth={3} opacity={0.6} />
+    {/* floor */}
+    <rect x={0} y={floor} width={W} height={1920 - floor} fill={ink.navy} />
+    <rect x={0} y={floor} width={W} height={1920 - floor} fill="url(#ht-ink)" opacity={0.3} />
+    {Array.from({ length: 9 }).map((_, i) => (
+      <path key={i} d={`M${-200 + i * 180},1920 L${120 + i * 120},${floor}`} stroke={ink.outline} strokeWidth={3} opacity={0.45} />
+    ))}
+    <path d={`M0,${floor} L${W},${floor}`} stroke={ink.outline} strokeWidth={8} />
+  </g>
+);
+
+/** A wooden easel: two splayed legs and a back leg, a ledge at `ledgeY`. Feet on `y`, centre `x`. */
+export const Easel: React.FC<{ x: number; y: number; top: number; ledgeY: number }> = ({ x, y, top, ledgeY }) => (
+  <g stroke={ink.outline} strokeLinecap="round">
+    <path d={`M${x},${top} L${x + 30},${y}`} strokeWidth={22} />
+    <path d={`M${x},${top} L${x + 30},${y}`} strokeWidth={12} stroke={ink.navy2} />
+    {[-1, 1].map((s) => (
+      <g key={s}>
+        <path d={`M${x + s * 40},${top} L${x + s * 150},${y}`} strokeWidth={26} />
+        <path d={`M${x + s * 40},${top} L${x + s * 150},${y}`} strokeWidth={15} stroke={ink.khaki} />
+      </g>
+    ))}
+    <rect x={x - 200} y={ledgeY} width={400} height={26} fill={ink.khaki} strokeWidth={6} />
+  </g>
+);
+
+/**
+ * The company's exhibit: a pinned paper poster with a round black bomb, a lit fuse, and "BOMB?".
+ * Bottom centre at (x, y); about 340 × 420.
+ */
+export const BombPoster: React.FC<{ x: number; y: number; spark: number; scale?: number }> = ({ x, y, spark, scale = 1 }) => (
+  <g transform={`translate(${x},${y}) scale(${scale})`}>
+    <rect x={-170 + 10} y={-420 + 12} width={340} height={420} fill={ink.outline} opacity={0.85} />
+    <rect x={-170} y={-420} width={340} height={420} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+    <rect x={-150} y={-400} width={300} height={380} fill="none" stroke={ink.brick} strokeWidth={4} />
+    {/* bomb */}
+    <circle cx={8} cy={-268} r={86} fill={ink.outline} />
+    <circle cx={-22} cy={-298} r={22} fill={ink.paper} opacity={0.35} />
+    <rect x={-22} y={-372} width={52} height={30} rx={4} fill={ink.navy2} stroke={ink.outline} strokeWidth={5} transform="rotate(20 4 -357)" />
+    <path d="M30,-372 Q60,-404 92,-380" stroke={ink.outline} strokeWidth={7} fill="none" strokeLinecap="round" />
+    {/* fuse spark */}
+    <g transform={`translate(96,-384) scale(${0.8 + 0.3 * spark})`}>
+      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
+        <path key={a} d="M0,0 L22,0" transform={`rotate(${a})`} stroke={a % 90 ? ink.mustard : ink.brick} strokeWidth={6} strokeLinecap="round" />
+      ))}
+      <circle r={8} fill={ink.mustard} stroke={ink.outline} strokeWidth={3} />
+    </g>
+    <text x={0} y={-56} textAnchor="middle" fontFamily={titleFont} fontSize={118} letterSpacing={3} fill={ink.brick}>
+      BOMB?
+    </text>
+    {[[-150, -400], [150, -400]].map(([px, py]) => (
+      <circle key={px} cx={px} cy={py} r={9} fill={ink.brick} stroke={ink.outline} strokeWidth={3} />
+    ))}
+  </g>
+);
diff --color -ruN docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/parts/Drafting.tsx src/episodes/ep04/scenes/parts/Drafting.tsx
--- docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/parts/Drafting.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/parts/Drafting.tsx	2026-12-07 15:27:07
@@ -0,0 +1,165 @@
+import React from "react";
+import { bodyFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { W } from "../../../ep01/scenes/parts/Backdrop";
+
+/** A drafting office wall: paper with a khaki halftone, a tall window with daylight, a navy floor. */
+export const OfficeWall: React.FC<{ floor: number }> = ({ floor }) => (
+  <g>
+    <rect x={0} y={0} width={W} height={floor} fill={ink.paper} />
+    <rect x={0} y={0} width={W} height={floor} fill="url(#ht-khaki)" opacity={0.3} />
+    {/* window */}
+    <g transform="translate(90,220) scale(0.9)">
+      <rect x={10} y={12} width={360} height={520} fill={ink.outline} />
+      <rect x={0} y={0} width={360} height={520} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} />
+      <rect x={0} y={0} width={360} height={520} fill="url(#ht-paper)" opacity={0.35} />
+      <path d="M180,0 L180,520 M0,260 L360,260" stroke={ink.outline} strokeWidth={10} />
+      <path d="M40,470 L40,330 L110,330 L110,470 M210,470 L210,300 L300,300 L300,470" fill="none" stroke={ink.navy} strokeWidth={6} opacity={0.6} />
+    </g>
+    <rect x={0} y={floor} width={W} height={1920 - floor} fill={ink.navy} />
+    <rect x={0} y={floor} width={W} height={1920 - floor} fill="url(#ht-ink)" opacity={0.3} />
+    <path d={`M0,${floor} L${W},${floor}`} stroke={ink.outline} strokeWidth={8} />
+  </g>
+);
+
+/**
+ * A drafting table seen from the front: an A-frame of khaki legs from the floor `y`, a tilted
+ * board with a pencil ledge, and a small version of the plan sheet pinned to it. The board's
+ * face spans x0..x1 and top..bottom.
+ */
+export const DraftingTable: React.FC<{ x0: number; x1: number; top: number; bottom: number; y: number }> = ({ x0, x1, top, bottom, y }) => {
+  const cx = (x0 + x1) / 2;
+  return (
+    <g>
+      <g stroke={ink.outline} strokeLinecap="round">
+        {[-1, 1].map((s) => (
+          <g key={s}>
+            <path d={`M${cx + s * 120},${bottom} L${cx + s * 240},${y}`} strokeWidth={28} />
+            <path d={`M${cx + s * 120},${bottom} L${cx + s * 240},${y}`} strokeWidth={16} stroke={ink.khaki} />
+          </g>
+        ))}
+        <path d={`M${cx - 190},${y - 160} L${cx + 190},${y - 160}`} strokeWidth={20} />
+        <path d={`M${cx - 190},${y - 160} L${cx + 190},${y - 160}`} strokeWidth={10} stroke={ink.khaki} />
+      </g>
+      {/* board */}
+      <rect x={x0 + 12} y={top + 14} width={x1 - x0} height={bottom - top} fill={ink.outline} />
+      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={ink.khaki} stroke={ink.outline} strokeWidth={7} />
+      {/* the sheet */}
+      <rect x={x0 + 34} y={top + 30} width={x1 - x0 - 68} height={(bottom - top) * 0.62} fill={ink.navy2} stroke={ink.outline} strokeWidth={4} />
+      <rect x={x0 + 34} y={top + 30 + (bottom - top) * 0.62} width={x1 - x0 - 68} height={(bottom - top) * 0.3} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
+      <g stroke={ink.paper} strokeWidth={3} opacity={0.5}>
+        {Array.from({ length: 6 }).map((_, i) => (
+          <path key={i} d={`M${x0 + 60},${top + 70 + i * 30} L${x1 - 60 - (i % 3) * 60},${top + 70 + i * 30}`} />
+        ))}
+      </g>
+      {/* pencil ledge and T-square */}
+      <rect x={x0 - 10} y={bottom - 6} width={x1 - x0 + 20} height={22} fill={ink.navy} stroke={ink.outline} strokeWidth={5} />
+      <rect x={x0 - 30} y={top + 160} width={x1 - x0 - 40} height={18} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
+      <rect x={x0 - 40} y={top + 130} width={24} height={80} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
+      {/* lamp */}
+      <path d={`M${x1 - 20},${top} L${x1 - 70},${top - 150} L${x1 - 180},${top - 190}`} stroke={ink.outline} strokeWidth={10} fill="none" strokeLinecap="round" />
+      <path d={`M${x1 - 180},${top - 190} l-70,40 l40,50 Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+    </g>
+  );
+};
+
+/** The plan sheet in close-up. Navy2 drawing field on top, a pasted paper approval panel below. */
+export const SHEET = { x0: 90, x1: 920, top: 170, fieldBottom: 830, bottom: 1320 };
+export const SIG = { x0: 300, x1: 780, y: 1210 };
+
+/** A point on the engineer's signature at t (0..1): cursive loops of varying size along the line. */
+export const sigPoint = (t: number): [number, number] => {
+  const u = t * 7;
+  const amp = 14 + 22 * Math.abs(Math.sin(t * 9 + 0.6)) + (t < 0.14 ? 26 : 0); // a tall capital first
+  const x = SIG.x0 + 20 + (SIG.x1 - SIG.x0 - 70) * t + 16 * Math.cos(2 * Math.PI * u) - 16;
+  const y = SIG.y - 34 - amp * Math.sin(2 * Math.PI * u) - 12 * Math.sin(Math.PI * t * 3);
+  return [x, y];
+};
+
+/** The signature drawn up to `t`, plus a closing underline flourish from t 0.92. */
+export const Signature: React.FC<{ t: number }> = ({ t }) => {
+  if (t <= 0) return null;
+  const n = Math.max(2, Math.round(160 * Math.min(1, t)));
+  const pts = Array.from({ length: n }).map((_, i) => sigPoint((i / (n - 1)) * Math.min(1, t)));
+  const d = `M${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L")}`;
+  const fl = Math.max(0, Math.min(1, (t - 0.92) / 0.08));
+  return (
+    <g fill="none" stroke={ink.navy} strokeLinecap="round" strokeLinejoin="round">
+      <path d={d} strokeWidth={7} />
+      {fl > 0 && <path d={`M${SIG.x1 - 40},${SIG.y - 18} Q${SIG.x0 + 200},${SIG.y - 2} ${SIG.x0 + 20},${SIG.y - 12}`} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - fl} />}
+    </g>
+  );
+};
+
+/**
+ * The engineer's writing hand: a brick sleeve with a paper cuff coming in from the lower right,
+ * a skin hand gripping a fountain pen whose nib is at (x, y).
+ */
+export const WritingHand: React.FC<{ x: number; y: number }> = ({ x, y }) => (
+  <g transform={`translate(${x},${y}) rotate(-8)`} strokeLinejoin="round" strokeLinecap="round">
+    {/* sleeve */}
+    <path d="M70,120 L420,560 L620,420 L190,40 Z" fill={ink.outline} transform="translate(10,12)" />
+    <path d="M70,120 L420,560 L620,420 L190,40 Z" fill={ink.brick} stroke={ink.outline} strokeWidth={8} />
+    <path d="M70,120 L420,560 L620,420 L190,40 Z" fill="url(#ht-navy)" opacity={0.35} />
+    <path d="M70,120 L118,180 L240,96 L190,40 Z" fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
+    {/* hand */}
+    <path d="M20,40 Q34,14 70,22 L120,40 Q156,58 140,100 Q120,140 84,132 L40,108 Q10,86 20,40 Z" fill={ink.skin} stroke={ink.outline} strokeWidth={7} />
+    <path d="M40,64 Q62,58 86,72 M46,86 Q70,82 92,96" fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.6} />
+    {/* pen */}
+    <path d="M0,0 L14,-6 L74,54 L60,68 Z" fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+    <path d="M0,0 L14,-6 L22,2 L8,8 Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
+    <path d="M52,46 L66,60" stroke={ink.mustard} strokeWidth={6} />
+    {/* thumb over the pen */}
+    <path d="M30,28 Q44,8 66,18 Q74,30 58,40 Q42,46 30,28 Z" fill={ink.skin} stroke={ink.outline} strokeWidth={6} />
+  </g>
+);
+
+/** Small paper label text on the approval panel. */
+export const PanelLabel: React.FC<{ x: number; y: number; text: string; size?: number; anchor?: "start" | "middle" }> = ({ x, y, text, size = 30, anchor = "start" }) => (
+  <text x={x} y={y} textAnchor={anchor} fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={3} fill={ink.navy}>
+    {text}
+  </text>
+);
+
+/**
+ * The new, sturdy tank, drawn on in paper line (`p` 0..1): a broad, squat cylinder with a doubled
+ * (thick) wall, heavy stiffening rings, close rivet seams, a wide footing, then dimension lines.
+ * Centre-bottom of the footing at (cx, base).
+ */
+export const SturdyTank: React.FC<{ cx: number; base: number; p: number }> = ({ cx, base, p }) => {
+  const hw = 300; // half width: wider than tall, like the real thing
+  const wallTop = base - 340;
+  const foot = base - 40;
+  const seg = (a: number, b: number) => Math.max(0, Math.min(1, (p - a) / (b - a)));
+  const line = (d: string, a: number, b: number, sw = 7, key?: string) => {
+    const q = seg(a, b);
+    if (q <= 0) return null;
+    return <path key={key ?? d} d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - q} strokeWidth={sw} />;
+  };
+  const rings = [0.2, 0.4, 0.6, 0.8].map((k) => wallTop + (foot - wallTop) * k);
+  const rivets = seg(0.62, 0.8);
+  return (
+    <g stroke={ink.paper} fill="none" strokeLinecap="round" strokeLinejoin="round">
+      {/* footing */}
+      {line(`M${cx - hw - 50},${base} L${cx + hw + 50},${base} L${cx + hw + 30},${foot} L${cx - hw - 30},${foot} Z`, 0, 0.16, 8)}
+      {/* outer and inner wall: a thick shell */}
+      {line(`M${cx - hw},${foot} L${cx - hw},${wallTop} Q${cx},${wallTop + 36} ${cx + hw},${wallTop} L${cx + hw},${foot}`, 0.1, 0.36, 9)}
+      {line(`M${cx - hw + 18},${foot} L${cx - hw + 18},${wallTop + 14} M${cx + hw - 18},${foot} L${cx + hw - 18},${wallTop + 14}`, 0.28, 0.42, 4)}
+      {/* roof */}
+      {line(`M${cx - hw - 10},${wallTop} L${cx},${wallTop - 90} L${cx + hw + 10},${wallTop}`, 0.34, 0.48, 8)}
+      {/* stiffening rings, heavy */}
+      {rings.map((ry, i) => line(`M${cx - hw},${ry} Q${cx},${ry + 36} ${cx + hw},${ry}`, 0.44 + i * 0.05, 0.56 + i * 0.05, 7, `r${i}`))}
+      {/* close rivet seams */}
+      {rivets > 0 && (
+        <g fill={ink.paper} stroke="none" opacity={rivets}>
+          {[-200, -100, 0, 100, 200].flatMap((sx) =>
+            Array.from({ length: 9 }).map((_, j) => <circle key={`${sx}-${j}`} cx={cx + sx} cy={wallTop + 40 + j * ((foot - wallTop - 60) / 8)} r={5} />),
+          )}
+        </g>
+      )}
+      {/* dimension lines */}
+      {line(`M${cx - hw},${base + 34} L${cx + hw},${base + 34} M${cx - hw},${base + 22} L${cx - hw},${base + 46} M${cx + hw},${base + 22} L${cx + hw},${base + 46}`, 0.78, 0.92, 4)}
+      {line(`M${cx + hw + 50},${foot} L${cx + hw + 50},${wallTop} M${cx + hw + 38},${foot} L${cx + hw + 62},${foot} M${cx + hw + 38},${wallTop} L${cx + hw + 62},${wallTop}`, 0.84, 1, 4)}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/parts/Placeholder.tsx src/episodes/ep04/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/parts/Placeholder.tsx	2026-12-07 15:14:43
+++ src/episodes/ep04/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
@@ -1,20 +0,0 @@
-import React from "react";
-import { Paper } from "../../../../kit/Paper";
-import { bodyFont, titleFont } from "../../../../kit/fonts";
-import { ink } from "../../../../kit/palette";
-import { beat } from "../../timeline";
-
-/** A stand-in scene for a beat that is not built yet: the beat number and its caption. */
-export const placeholderBeat = (n: number): React.FC => {
-  const Placeholder: React.FC = () => (
-    <Paper>
-      <div style={{ position: "absolute", left: 80, top: 360, width: 800, textAlign: "center", color: ink.outline }}>
-        <div style={{ fontFamily: titleFont, fontSize: 140, color: ink.brick }}>BEAT {n}</div>
-        <div style={{ fontFamily: bodyFont, fontWeight: 700, fontSize: 48, marginTop: 30, textTransform: "uppercase" }}>
-          {beat(n).caption}
-        </div>
-      </div>
-    </Paper>
-  );
-  return Placeholder;
-};
diff --color -ruN docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/parts/Winter.tsx src/episodes/ep04/scenes/parts/Winter.tsx
--- docs/superpowers/sdd-ep04/snap/base4/src/episodes/ep04/scenes/parts/Winter.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/parts/Winter.tsx	2026-12-07 15:20:07
@@ -0,0 +1,169 @@
+import React from "react";
+import { bodyFont, titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { rng, W, H } from "../../../ep01/scenes/parts/Backdrop";
+
+/** A cold dusk sky: navy at the top, navy2 halftone toward a pale khaki band at the horizon. */
+export const DuskSky: React.FC<{ horizon: number }> = ({ horizon }) => (
+  <g>
+    <rect x={0} y={0} width={W} height={horizon + 4} fill={ink.navy2} />
+    <rect x={0} y={0} width={W} height={horizon * 0.55} fill={ink.navy} opacity={0.75} />
+    <rect x={0} y={horizon - 300} width={W} height={300} fill="url(#ht-paper)" opacity={0.35} />
+    <rect x={0} y={horizon - 140} width={W} height={140} fill="url(#ht-paper)" opacity={0.45} />
+  </g>
+);
+
+/** A six-armed frost crystal, centre (x, y), arm length r. */
+const Crystal: React.FC<{ x: number; y: number; r: number; rot?: number }> = ({ x, y, r, rot = 0 }) => (
+  <g transform={`translate(${x},${y}) rotate(${rot})`} stroke={ink.paper} strokeLinecap="round">
+    {[0, 60, 120].map((a) => (
+      <path key={a} d={`M${-r},0 L${r},0`} transform={`rotate(${a})`} strokeWidth={Math.max(2.5, r / 7)} />
+    ))}
+    {[0, 60, 120, 180, 240, 300].map((a) => (
+      <path key={`b${a}`} d={`M${r * 0.55},0 l${r * 0.22},${-r * 0.22} M${r * 0.55},0 l${r * 0.22},${r * 0.22}`} transform={`rotate(${a})`} strokeWidth={Math.max(2, r / 10)} />
+    ))}
+  </g>
+);
+
+/**
+ * Frost creeping in from the frame edges: jagged paper ice along all four sides (heavier in the
+ * corners), a dotted rime band inside it, and a few crystals. `grow` 0..1 pushes it inward.
+ */
+export const FrostEdges: React.FC<{ grow: number; seed?: number }> = ({ grow, seed = 3 }) => {
+  const r = rng(seed);
+  const depth = (base: number, corner: number, u: number) => (base + corner * Math.pow(Math.abs(u - 0.5) * 2, 4)) * (0.55 + 0.45 * grow);
+  const edge = (side: "top" | "bottom" | "left" | "right") => {
+    const horiz = side === "top" || side === "bottom";
+    const len = horiz ? W : H;
+    const n = horiz ? 26 : 40;
+    const pts: string[] = [];
+    for (let i = 0; i <= n; i++) {
+      const u = i / n;
+      const dd = depth(26, 150, u) * (i % 2 ? 0.5 + r() * 0.3 : 1 + r() * 0.4);
+      const a = u * len;
+      if (side === "top") pts.push(`${a.toFixed(0)},${dd.toFixed(0)}`);
+      if (side === "bottom") pts.push(`${a.toFixed(0)},${(H - dd).toFixed(0)}`);
+      if (side === "left") pts.push(`${dd.toFixed(0)},${a.toFixed(0)}`);
+      if (side === "right") pts.push(`${(W - dd).toFixed(0)},${a.toFixed(0)}`);
+    }
+    const close =
+      side === "top" ? `L${W},0 L0,0 Z` : side === "bottom" ? `L${W},${H} L0,${H} Z` : side === "left" ? `L0,${H} L0,0 Z` : `L${W},${H} L${W},0 Z`;
+    return `M${pts.join(" L")} ${close}`;
+  };
+  const crystals: [number, number, number][] = [
+    [80, 120, 34],
+    [210, 70, 20],
+    [990, 140, 30],
+    [870, 60, 18],
+    [60, 1780, 30],
+    [1010, 1820, 34],
+    [70, 960, 16],
+    [1015, 760, 18],
+  ];
+  return (
+    <g>
+      {(["top", "bottom", "left", "right"] as const).map((s) => (
+        <g key={s}>
+          <path d={edge(s)} fill="url(#ht-paper)" opacity={0.6} transform={s === "top" ? "translate(0,18)" : s === "bottom" ? "translate(0,-18)" : s === "left" ? "translate(18,0)" : "translate(-18,0)"} />
+          <path d={edge(s)} fill={ink.paper} opacity={0.92} stroke={ink.navy2} strokeWidth={3} strokeLinejoin="round" />
+        </g>
+      ))}
+      <g opacity={0.5 + 0.5 * grow}>
+        {crystals.map(([x, y, cr], i) => (
+          <Crystal key={i} x={x} y={y} r={cr} rot={i * 17} />
+        ))}
+      </g>
+    </g>
+  );
+};
+
+/**
+ * A wall thermometer in °F: a paper plate with ticks from 20° to 60°, a glass tube and a brick
+ * bulb. `temp` sets the column. The 32° line is marked FREEZING. Top-left anchor; ~170×560.
+ */
+export const Thermometer: React.FC<{ x: number; y: number; temp: number }> = ({ x, y, temp }) => {
+  const t0 = 20;
+  const t1 = 60;
+  const yTop = 70;
+  const yBot = 450;
+  const ty = (t: number) => yBot - ((t - t0) / (t1 - t0)) * (yBot - yTop);
+  const tubeX = 70;
+  const col = Math.max(t0 - 4, Math.min(t1, temp));
+  return (
+    <g transform={`translate(${x},${y})`}>
+      <rect x={10} y={12} width={170} height={560} rx={26} fill={ink.outline} />
+      <rect x={0} y={0} width={170} height={560} rx={26} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+      <text x={85} y={50} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} fill={ink.navy}>
+        °F
+      </text>
+      {/* ticks */}
+      {Array.from({ length: (t1 - t0) / 2 + 1 }).map((_, i) => {
+        const t = t0 + i * 2;
+        const major = t % 10 === 0;
+        return <path key={t} d={`M${tubeX + 22},${ty(t)} l${major ? 28 : 14},0`} stroke={ink.outline} strokeWidth={major ? 4 : 2.5} />;
+      })}
+      {[20, 40, 50, 60].map((t) => (
+        <text key={t} x={tubeX + 56} y={ty(t) + 11} fontFamily={bodyFont} fontWeight={500} fontSize={30} fill={ink.outline}>
+          {t}
+        </text>
+      ))}
+      {/* freezing mark */}
+      <path d={`M${tubeX - 34},${ty(32)} L${tubeX + 62},${ty(32)}`} stroke={ink.navy2} strokeWidth={6} />
+      <text x={tubeX + 66} y={ty(32) + 12} fontFamily={titleFont} fontSize={36} fill={ink.navy2}>
+        32
+      </text>
+      {/* tube */}
+      <rect x={tubeX - 14} y={yTop - 24} width={28} height={yBot - yTop + 40} rx={14} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+      <rect x={tubeX - 7} y={ty(col)} width={14} height={yBot + 16 - ty(col)} fill={ink.brick} />
+      <circle cx={tubeX} cy={yBot + 42} r={34} fill={ink.brick} stroke={ink.outline} strokeWidth={6} />
+      <circle cx={tubeX - 10} cy={yBot + 32} r={8} fill={ink.paper} opacity={0.6} />
+      <g transform={`translate(85,${yBot + 104})`}>
+        <text x={0} y={0} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={26} letterSpacing={2} fill={ink.navy2}>
+          FREEZING
+        </text>
+      </g>
+    </g>
+  );
+};
+
+/**
+ * A tear-off day counter plate: "DAY n", where the number rolls up to the next value over 8
+ * frames at each tick. `day` may be fractional (2.5 = halfway from 2 to 3). Centre-top anchor.
+ */
+export const DayCounter: React.FC<{ x: number; y: number; day: number; opacity?: number }> = ({ x, y, day, opacity = 1 }) => {
+  const n = Math.floor(day);
+  const frac = day - n;
+  const cardW = 150;
+  const cardH = 170;
+  return (
+    <g transform={`translate(${x},${y})`} opacity={opacity}>
+      <rect x={-200 + 10} y={12} width={400} height={230} rx={14} fill={ink.outline} />
+      <rect x={-200} y={0} width={400} height={230} rx={14} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+      <text x={-88} y={150} textAnchor="middle" fontFamily={titleFont} fontSize={96} letterSpacing={2} fill={ink.paper}>
+        DAY
+      </text>
+      <defs>
+        <clipPath id="ep04-daycard">
+          <rect x={30} y={30} width={cardW} height={cardH} rx={8} />
+        </clipPath>
+      </defs>
+      <rect x={30} y={30} width={cardW} height={cardH} rx={8} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
+      <g clipPath="url(#ep04-daycard)">
+        {[n, n + 1].map((v, i) => (
+          <text
+            key={v}
+            x={30 + cardW / 2}
+            y={30 + cardH / 2 + 50 + (i - frac) * cardH}
+            textAnchor="middle"
+            fontFamily={titleFont}
+            fontSize={140}
+            fill={ink.brick}
+          >
+            {v}
+          </text>
+        ))}
+      </g>
+      <path d={`M36,${30 + cardH / 2} L${24 + cardW},${30 + cardH / 2}`} stroke={ink.outline} strokeWidth={2} opacity={0.4} />
+    </g>
+  );
+};
```
