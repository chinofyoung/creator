# Task 4 review package (diff of src/episodes/ep10 vs snap/base4)
```diff
diff --color -ruN docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/Ep10.tsx src/episodes/ep10/Ep10.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/Ep10.tsx	2026-12-07 23:59:27
+++ src/episodes/ep10/Ep10.tsx	2026-12-08 00:04:44
@@ -10,7 +10,11 @@
 import { Beat04Stink } from "./scenes/Beat04Stink";
 import { Beat05Parliament } from "./scenes/Beat05Parliament";
 import { Beat06Curtains } from "./scenes/Beat06Curtains";
-import { placeholderBeat } from "./scenes/parts/Placeholder";
+import { Beat07Move } from "./scenes/Beat07Move";
+import { Beat08Disease } from "./scenes/Beat08Disease";
+import { Beat09Approved } from "./scenes/Beat09Approved";
+import { Beat10Bazalgette } from "./scenes/Beat10Bazalgette";
+import { Beat11StillWork } from "./scenes/Beat11StillWork";
 
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
@@ -19,11 +23,11 @@
   4: Beat04Stink,
   5: Beat05Parliament,
   6: Beat06Curtains,
-  7: placeholderBeat(7),
-  8: placeholderBeat(8),
-  9: placeholderBeat(9),
-  10: placeholderBeat(10),
-  11: placeholderBeat(11),
+  7: Beat07Move,
+  8: Beat08Disease,
+  9: Beat09Approved,
+  10: Beat10Bazalgette,
+  11: Beat11StillWork,
 };
 
 const SFX_VOLUME = 0.6;
diff --color -ruN docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat07Move.tsx src/episodes/ep10/scenes/Beat07Move.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat07Move.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat07Move.tsx	2026-12-08 00:07:51
@@ -0,0 +1,67 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { MP } from "../../../kit/figures/Victorian";
+import { Chamber } from "../../../kit/figures/Westminster";
+import { BeatProps, ramp, segEndLocal, smooth } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { StinkTrio } from "./parts/Stink";
+import { EvacMap, MAP_CITY } from "./parts/Props";
+
+const FLOOR = 1330;
+const MAP = { x: 150, y: 330, w: 700, h: 520 } as const;
+/** The gesturing MP and the pointing hand (MP rig: gesture hand at local [104, -258]). */
+const GM = { x: 165, s: 1.3 } as const;
+const HAND: [number, number] = [GM.x + 104 * GM.s, FLOOR - 258 * GM.s];
+
+/**
+ * Beat 7. "Some even talked about moving Parliament out of London." In the Commons, a map is pinned up over the
+ * Speaker's chair. A stern MP taps London on it with a long pointer, and a brick dotted arrow draws itself out of the
+ * smoky city to a "?" flag in the countryside. The two MPs opposite, fists clamped to their noses, nod along hopefully.
+ * Stink keeps seeping up off the floor between them. This beat has no sfx.
+ */
+export const Beat07Move: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const end = segEndLocal(7, 0);
+  const mapIn = enter(f, 0, 13, 150);
+  const route = smooth(ramp(f, 30, end - 12));
+  // the pointer taps London, then follows the arrow out
+  const tip0: [number, number] = [MAP.x + MAP.w * MAP_CITY[0] + 62, MAP.y + MAP.h * MAP_CITY[1] - 14];
+  const tip1: [number, number] = [MAP.x + MAP.w * 0.8, MAP.y + MAP.h * 0.34];
+  const tap = f < 30 ? Math.abs(Math.sin((f / 30) * Math.PI * 3)) * 18 : 0;
+  const tip: [number, number] = [tip0[0] + (tip1[0] - tip0[0]) * route, tip0[1] + (tip1[1] - tip0[1]) * route - tap];
+  // the others nod hopefully: little bows about their feet, out of step
+  const nod = (k: number) => (f > 24 ? Math.max(0, Math.sin(((f - 24) / 11) * Math.PI + k)) * 4 : 0);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 900]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={1920} fill={ink.navy} />
+          <Chamber x={540} y={FLOOR} width={1080} />
+          <rect x={0} y={FLOOR} width={1080} height={620} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} />
+          <rect x={0} y={FLOOR} width={1080} height={620} fill="url(#ht-navy)" opacity={0.5} />
+          <g transform={`translate(0,${interpolate(mapIn, [0, 1], [-700, 0])})`}>
+            {/* hanging cords */}
+            <path d={`M${MAP.x + 90},${MAP.y} L${MAP.x + MAP.w / 2},${MAP.y - 120} L${MAP.x + MAP.w - 90},${MAP.y}`} stroke={ink.outline} strokeWidth={6} fill="none" />
+            <EvacMap x={MAP.x} y={MAP.y} w={MAP.w} h={MAP.h} progress={route} f={f} />
+          </g>
+          <StinkTrio x={520} y={FLOOR + 30} f={f} scale={0.85} length={360} spread={46} grow={smooth(ramp(f, 4, 30))} seed={3} />
+          <MP x={GM.x} y={FLOOR} scale={GM.s} facing="right" pose="gesture" variant={2} />
+          {/* the long pointer, hand to map */}
+          <path d={`M${HAND[0]},${HAND[1]} L${tip[0]},${tip[1]}`} stroke={ink.outline} strokeWidth={16} strokeLinecap="round" />
+          <path d={`M${HAND[0]},${HAND[1]} L${tip[0]},${tip[1]}`} stroke={ink.khaki} strokeWidth={7} strokeLinecap="round" />
+          <circle cx={tip[0]} cy={tip[1]} r={8} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />
+          <g transform={`rotate(${-nod(0)} 690 ${FLOOR})`}>
+            <MP x={690} y={FLOOR} scale={1.25} facing="left" pose="cough" variant={0} />
+          </g>
+          <g transform={`rotate(${-nod(1.6)} 900 ${FLOOR})`}>
+            <MP x={900} y={FLOOR} scale={1.25} facing="left" pose="cough" variant={1} />
+          </g>
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat08Disease.tsx src/episodes/ep10/scenes/Beat08Disease.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat08Disease.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat08Disease.tsx	2026-12-08 00:06:42
@@ -0,0 +1,88 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Gentleman1858 } from "../../../kit/figures/Victorian";
+import { VictorianSkyline, WaterGlass } from "../../../kit/figures/StinkProps";
+import { BeatProps, ramp, segEndLocal, segLocal, smooth } from "../timeline";
+import { enter, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+import { PaperSky } from "./parts/London";
+import { StinkTrio } from "./parts/Stink";
+import { CrossOut, ScribbleRing } from "./parts/Props";
+
+const SKY = 1150;
+const STREET = 1330;
+const BAD = { x: 470, y: 300 } as const;
+const DIRTY = { x: 470, y: 560 } as const;
+const GLASS_Y = 1320;
+
+/**
+ * Beat 8, disease mentioned once, with no imagery of the sick. "Many feared the smell itself spread disease": a
+ * gentleman pinches his nose in the street while stink trios curl round him, under a "BAD AIR?" tag. In the pause, two
+ * brick slashes cross the tag out. "The real danger was the dirty water": cut to a big murky glass of Thames water on a
+ * mustard sunburst (specks and little comma germs, nothing worse), and on "dirty water" a "DIRTY WATER" tag thumps on
+ * and gets a brick ring scribbled round it. This beat has no sfx.
+ */
+export const Beat08Disease: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const feared = segEndLocal(8, 0);
+  const real = segLocal(8, 1); // "The real danger was the dirty water."
+  const realEnd = segEndLocal(8, 1);
+  // "dirty water" is the last four of nine syllables
+  const dirtyAt = real + Math.round(((realEnd - real) * 5) / 9) - 4;
+  const cross = ramp(f, feared + 2, feared + 14);
+  const cut = real - 1;
+  const glass = f >= cut;
+  const tg = f - cut;
+  const glassIn = enter(f, cut, 11, 160);
+  const ring = smooth(ramp(f, dirtyAt + 8, dirtyAt + 24));
+  const flash = tg >= 0 && tg < 4 ? interpolate(tg, [0, 4], [0.6, 0]) : 0;
+  return (
+    <Paper>
+      {!glass ? (
+        <PushIn frame={f} duration={durationInFrames} origin={[420, 1000]}>
+          <Layer>
+            <HalftoneDefs />
+            <SkyDefs />
+            <PaperSky y1={SKY} opacity={0.5} />
+            <VictorianSkyline x={540} y={SKY} width={1300} />
+            <rect x={-20} y={SKY} width={1120} height={800} fill={ink.khaki} stroke={ink.outline} strokeWidth={8} />
+            <rect x={-20} y={SKY} width={1120} height={800} fill="url(#ht-navy)" opacity={0.3} />
+            <StinkTrio x={150} y={STREET + 10} f={f} scale={0.9} length={760} grow={smooth(ramp(f, 0, 26))} seed={1} fade={80} puffs />
+            <StinkTrio x={790} y={STREET + 10} f={f} scale={0.95} length={820} grow={smooth(ramp(f, 8, 34))} seed={4} fade={80} puffs />
+            <StinkTrio x={620} y={900} f={f} scale={0.85} length={300} spread={44} rotate={-35} grow={smooth(ramp(f, 20, 46))} seed={6} fade={110} />
+            <Gentleman1858 x={440} y={STREET} scale={1.9} facing="right" pose="pinch" />
+          </Layer>
+        </PushIn>
+      ) : (
+        <PushIn frame={tg} duration={durationInFrames - cut} origin={[475, 1000]}>
+          <Layer>
+            <HalftoneDefs />
+            <SkyDefs />
+            <Sunburst cx={475} cy={1020} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+            <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.05} />
+            <rect x={-20} y={GLASS_Y - 10} width={1120} height={700} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} />
+            <rect x={-20} y={GLASS_Y - 10} width={1120} height={700} fill="url(#ht-navy)" opacity={0.5} />
+            <g transform={`translate(475,${GLASS_Y}) scale(${glassIn}) translate(-475,${-GLASS_Y})`}>
+              <WaterGlass x={475} y={GLASS_Y} scale={2.8} murk={1} />
+              {/* a few slow bubbles rising in the murk */}
+              {[0, 1, 2].map((i) => {
+                const t = ((tg / 40 + i * 0.37) % 1);
+                return <circle key={i} cx={420 + i * 60} cy={GLASS_Y - 60 - t * 380} r={8 + i * 2} fill="none" stroke={ink.outline} strokeWidth={4} opacity={1 - t} />;
+              })}
+            </g>
+          </Layer>
+        </PushIn>
+      )}
+      <Layer>
+        <InkedStamp f={f} at={2} text="BAD AIR?" x={BAD.x} y={BAD.y} color={ink.navy} size={84} rotateDeg={-4} plate />
+        <CrossOut cx={BAD.x} cy={BAD.y} w={520} h={130} t={cross} />
+        <InkedStamp f={f} at={dirtyAt} text="DIRTY WATER" x={DIRTY.x} y={DIRTY.y} color={ink.brick} size={64} rotateDeg={3} plate />
+        <ScribbleRing cx={DIRTY.x} cy={DIRTY.y + 4} rx={330} ry={112} t={ring} />
+        {flash > 0 && <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} opacity={flash} />}
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat09Approved.tsx src/episodes/ep10/scenes/Beat09Approved.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat09Approved.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat09Approved.tsx	2026-12-08 00:06:52
@@ -0,0 +1,70 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { MP, MPPose } from "../../../kit/figures/Victorian";
+import { Chamber } from "../../../kit/figures/Westminster";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+import { Gavel, RolledPlan } from "./parts/Props";
+
+const BENCH = 1060;
+const TABLE = 1130;
+const PLAN = { x: 430, y: 1210, w: 560 } as const;
+/** Back-row MPs on the benches: [x, variant, facing, frames after "Parliament approved" that the hand shoots up]. */
+const VOTERS: [number, 0 | 1 | 2, "left" | "right", number][] = [
+  [120, 1, "right", 0],
+  [330, 0, "right", 5],
+  [640, 2, "left", 2],
+  [880, 0, "left", 7],
+];
+
+/**
+ * Beat 9. "So, in just weeks, Parliament approved a massive new sewer system." In the Commons, four MPs on the benches
+ * still flap and cough; on "Parliament approved" their hands shoot up one after another with a hop ("Aye!"). In front,
+ * on the Table of the House, a rolled sewer plan unrolls; the Speaker's gavel swings up and bangs down (gavel sfx), and
+ * a brick "APPROVED" stamp thumps onto the plan (stamp sfx) with a camera jolt.
+ */
+export const Beat09Approved: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const approved = segLocal(9, 2); // "Parliament approved a massive new sewer system."
+  const gavelAt = sfxLocal(9, "gavel", 75);
+  const stampAt = sfxLocal(9, "stamp", 84);
+  const open = smooth(ramp(f, 6, 40));
+  const swing = f < gavelAt ? smooth(ramp(f, gavelAt - 22, gavelAt - 6)) * (1 - smooth(ramp(f, gavelAt - 3, gavelAt))) : 0;
+  const shake = jolt(f, stampAt, 14, 12);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={1920} fill={ink.navy} />
+          <Chamber x={540} y={BENCH + 40} width={1080} />
+          {VOTERS.map(([x, variant, facing, lag], i) => {
+            const up = f >= approved + lag;
+            const t = f - approved - lag;
+            const hop = t >= 0 && t < 10 ? Math.sin((t / 10) * Math.PI) * 26 : 0;
+            const pose: MPPose = up ? "vote" : i % 2 ? "fan" : "cough";
+            return (
+              <g key={x} transform={`translate(0,${-hop})`}>
+                <MP x={x} y={BENCH} scale={1.15} facing={facing} pose={pose} variant={variant} phase={((f + i * 3) / 8) % 1} />
+              </g>
+            );
+          })}
+          {/* the Table of the House, in the foreground */}
+          <path d={`M-20,${TABLE} L1100,${TABLE} L1100,1920 L-20,1920 Z`} fill={ink.khaki} stroke={ink.outline} strokeWidth={9} />
+          <rect x={-20} y={TABLE} width={1120} height={800} fill="url(#ht-khaki)" opacity={0.6} />
+          <path d={`M-20,${TABLE + 26} L1100,${TABLE + 26}`} stroke={ink.outline} strokeWidth={5} opacity={0.6} />
+          <g transform={`translate(0,${(1 - enter(f, 0, 14, 150)) * 300})`}>
+            <RolledPlan x={PLAN.x} y={PLAN.y} w={PLAN.w} open={open} />
+          </g>
+          <Gavel x={830} y={TABLE + 60} swing={swing} hit={f - gavelAt} scale={1.2} />
+        </Layer>
+      </PushIn>
+      <Layer>
+        <InkedStamp f={f} at={stampAt} text="APPROVED" x={PLAN.x} y={PLAN.y - 10} color={ink.brick} size={96} rotateDeg={-8} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat10Bazalgette.tsx src/episodes/ep10/scenes/Beat10Bazalgette.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat10Bazalgette.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat10Bazalgette.tsx	2026-12-08 00:08:22
@@ -0,0 +1,83 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { bodyFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Bazalgette } from "../../../kit/figures/Victorian";
+import { SEWER_MAIN_DEPTH, SewerCrossSection } from "../../../kit/figures/StinkProps";
+import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
+import { enter, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { InkedStamp } from "../../ep05/scenes/parts/Rivals";
+
+const SEC = { x: 520, y: 640, w: 900 } as const;
+const MAIN_Y = SEC.y + SEWER_MAIN_DEPTH * SEC.w;
+const BZ = { x: 170, s: 0.95 } as const;
+/** Zoom-in framing before the pull-back: Bazalgette's middle (FOCUS) sits at screen SPOT, ZOOM× up. */
+const ZOOM = 2.2;
+const FOCUS: [number, number] = [BZ.x + 20, SEC.y - 190];
+const SPOT: [number, number] = [290, 920];
+
+/**
+ * Beat 10, the payoff. "Engineer Joseph Bazalgette": tight on Bazalgette standing proud on a London street, rolled plan
+ * held up like a baton, over a turning mustard sunburst, with a brick name ribbon. The camera pulls back to show the
+ * whole street, and on the dig sfx the ground is cut away in a growing circle from the great egg-shaped main outward,
+ * revealing his brick tunnels branching under the houses ("built over a thousand miles of sewers"), with clods of earth
+ * flying off the reveal edge. A brick "1,000+ MILES" tag thumps on above the rooftops.
+ */
+export const Beat10Bazalgette: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const digAt = sfxLocal(10, "dig", 58);
+  const pull = smooth(ramp(f, digAt - 20, digAt + 4));
+  const z = ZOOM + (1 - ZOOM) * pull;
+  const tx = (SPOT[0] - ZOOM * FOCUS[0]) * (1 - pull);
+  const ty = (SPOT[1] - ZOOM * FOCUS[1]) * (1 - pull);
+  const reveal = smooth(ramp(f, digAt, digAt + 62));
+  const milesAt = digAt + 34;
+  const nameIn = enter(f, 4, 12, 170);
+  const nameOut = smooth(ramp(f, digAt - 20, digAt - 8));
+  // the reveal circle's edge on screen (SewerCrossSection: r = reveal × 1050 local, local = width / 1000)
+  const edgeR = reveal * 1050 * (SEC.w / 1000);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 900]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <g transform={`translate(${tx},${ty}) scale(${z})`}>
+            <Sunburst cx={BZ.x + 60} cy={SEC.y - 220} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+            <rect x={-400} y={-400} width={1900} height={2800} fill="url(#ht-ink)" opacity={0.05} />
+            <SewerCrossSection x={SEC.x} y={SEC.y} width={SEC.w} reveal={reveal} />
+            {/* clods of earth flung off the reveal's edge while it grows */}
+            {reveal > 0.02 &&
+              reveal < 0.98 &&
+              [0, 1, 2, 3, 4, 5].map((i) => {
+                const a = -Math.PI / 2 + (i - 2.5) * 0.9 + Math.sin(f / 6 + i) * 0.1;
+                const r = edgeR + ((f * 3 + i * 17) % 40);
+                const cx = SEC.x + Math.cos(a) * r;
+                const cy = MAIN_Y + Math.sin(a) * r;
+                const inside = cx > SEC.x - SEC.w / 2 && cx < SEC.x + SEC.w / 2 && cy > SEC.y + 40 && cy < SEC.y + 0.95 * SEC.w;
+                return inside ? <circle key={i} cx={cx} cy={cy} r={9 + (i % 3) * 3} fill={ink.khaki} stroke={ink.outline} strokeWidth={4} /> : null;
+              })}
+            <Bazalgette x={BZ.x} y={SEC.y + 6} scale={BZ.s} facing="right" pose="proud" />
+          </g>
+        </Layer>
+      </PushIn>
+      <Layer>
+        {nameOut < 1 && (
+          <g opacity={1 - nameOut} transform={`translate(${interpolate(nameIn, [0, 1], [-900, 0])},0)`}>
+            <path d="M100,294 L840,280 L822,340 L840,400 L100,386 L118,340 Z" fill={ink.outline} transform="translate(8,9)" />
+            <path d="M100,294 L840,280 L822,340 L840,400 L100,386 L118,340 Z" fill={ink.brick} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
+            <text x={470} y={364} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={64} letterSpacing={4} fill={ink.paper}>
+              JOSEPH BAZALGETTE
+            </text>
+            <text x={470} y={452} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={40} letterSpacing={8} fill={ink.outline}>
+              ENGINEER
+            </text>
+          </g>
+        )}
+        <InkedStamp f={f} at={milesAt} text="1,000+ MILES" x={590} y={300} color={ink.brick} size={62} rotateDeg={-4} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat11StillWork.tsx src/episodes/ep10/scenes/Beat11StillWork.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat11StillWork.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat11StillWork.tsx	2026-12-08 00:09:06
@@ -0,0 +1,126 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Gentleman1858 } from "../../../kit/figures/Victorian";
+import { SEWER_MAIN_DEPTH, SewerCrossSection, StinkRibbon, VictorianSkyline } from "../../../kit/figures/StinkProps";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { PaperSky } from "./parts/London";
+import { PopBurst } from "./parts/Props";
+
+const STREET = 660;
+const SEC = { x: 540, w: 920 } as const;
+const S = SEC.w / 1000;
+/** Channel of the great main, on screen (SewerCrossSection: main centre at depth 0.56 w, channel ~+140 local below). */
+const CHANNEL_Y = STREET + (SEWER_MAIN_DEPTH * 1000 + 140) * S;
+/** The street drain grate the last little whiff comes up out of (SewerCrossSection grate at local x -76). */
+const GRATE_X = SEC.x - 76 * S;
+const GENT = { x: 250, s: 1.25 } as const;
+const RIB_S = 1;
+const RIB_LEN = 250;
+
+/**
+ * Beat 11, the button. "And they still work today": modern London (the Shard, the Gherkin, the Eye among the old
+ * landmarks) stands on the street, and under it the same old brick tunnels still carry water along (moving paper
+ * chevrons in the great main). The gentleman from beat 1 is still on the street, pinching his nose out of habit.
+ * "All thanks to a really bad smell": one tiny stink ribbon puffs up out of a drain grate beside him, wobbles, and
+ * POPS (pop sfx). He lets go of his nose and smiles, with a little hop and a few sparkle ticks.
+ */
+export const Beat11StillWork: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const thanks = segLocal(11, 1); // "All thanks to a really bad smell."
+  const popAt = sfxLocal(11, "pop", 109);
+  const rise = smooth(ramp(f, thanks, popAt - 14));
+  const squash = f < popAt ? 1 - 0.35 * smooth(ramp(f, popAt - 6, popAt)) : 0;
+  const len = RIB_LEN * rise;
+  const relieved = f >= popAt + 4;
+  const tr = f - popAt - 4;
+  const hop = tr >= 0 && tr < 12 ? Math.sin((tr / 12) * Math.PI) * 22 : 0;
+  const shake = jolt(f, popAt, 6, 8);
+  // a closer push onto the gentleman for the button
+  const push = 1 + 0.28 * smooth(ramp(f, thanks - 10, popAt));
+  const skyIn = interpolate(enter(f, 0, 14, 120), [0, 1], [120, 0]);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[GENT.x + 60, STREET - 120]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <defs>
+            {/* a paper cut-out edge round the gentleman, so his navy coat reads against the navy skyline */}
+            <filter id="b11-halo" x="-30%" y="-30%" width="160%" height="160%">
+              <feMorphology in="SourceAlpha" operator="dilate" radius={9} result="fat" />
+              <feFlood floodColor={ink.paper} />
+              <feComposite in2="fat" operator="in" result="edge" />
+              <feMerge>
+                <feMergeNode in="edge" />
+                <feMergeNode in="SourceGraphic" />
+              </feMerge>
+            </filter>
+          </defs>
+          <g transform={`translate(${GENT.x + 90},${STREET - 200}) scale(${push}) translate(${-(GENT.x + 90)},${-(STREET - 200)})`}>
+          <PaperSky y1={STREET} opacity={0.45} />
+          <g transform={`translate(0,${skyIn})`}>
+            <VictorianSkyline x={540} y={STREET} width={1100} modern />
+          </g>
+          {/* the ground and street, full-bleed behind the section */}
+          <rect x={-20} y={STREET} width={1120} height={1300} fill={ink.khaki} stroke={ink.outline} strokeWidth={8} />
+          <rect x={-20} y={STREET} width={1120} height={1300} fill="url(#ht-khaki)" opacity={0.7} />
+          <defs>
+            <clipPath id="b11-under">
+              <rect x={-20} y={STREET} width={1120} height={1300} />
+            </clipPath>
+          </defs>
+          <g clipPath="url(#b11-under)">
+            <SewerCrossSection x={SEC.x} y={STREET} width={SEC.w} reveal={1} />
+          </g>
+          <rect x={-20} y={STREET} width={1120} height={40 * S} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+          <rect x={-20} y={STREET} width={1120} height={40 * S} fill="url(#ht-navy)" opacity={0.5} />
+          <rect x={GRATE_X - 16 * S} y={STREET + 30 * S} width={32 * S} height={10 * S} fill={ink.outline} />
+          {/* water still running through the main */}
+          {[0, 1, 2].map((i) => {
+            const t = (f / 45 + i / 3) % 1;
+            const cx = SEC.x - 80 * S + t * 160 * S;
+            return (
+              <path key={i} d={`M${cx - 8},${CHANNEL_Y - 9} l12,9 l-12,9`} stroke={ink.paper} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(t * Math.PI)} />
+            );
+          })}
+          {/* the last little whiff, up out of the grate */}
+          {f < popAt && len > 4 && (
+            <g transform={`translate(${GRATE_X},${STREET}) scale(${1 + (1 - squash) * 0.4},${squash}) translate(${-GRATE_X},${-STREET})`}>
+              <StinkRibbon x={GRATE_X + Math.sin(f / 5) * 4} y={STREET - 8} scale={RIB_S} phase={(f / 30) % 1} length={len} />
+            </g>
+          )}
+          {/* a little puff of khaki at the grate, so the whiff comes off it rather than rooting in it */}
+          {f < popAt && len > 4 &&
+            [-22, 0, 22].map((dx, i) => {
+              const r = (11 + (i === 1 ? 6 : 0)) * Math.min(1, rise * 3) * (1 + 0.12 * Math.sin(f / 4 + i));
+              return <circle key={dx} cx={GRATE_X + dx} cy={STREET - 10 - (i === 1 ? 8 : 0)} r={r} fill={i === 1 ? ink.mustard : ink.khaki} stroke={ink.outline} strokeWidth={4} />;
+            })}
+          <PopBurst x={GRATE_X} y={STREET - 8 - RIB_LEN * RIB_S * 0.6} t={f - popAt} size={2} />
+          <g transform={`translate(0,${-hop})`}>
+            <g filter="url(#b11-halo)">
+              <Gentleman1858 x={GENT.x} y={STREET + 18} scale={GENT.s} facing="right" pose={relieved ? "relief" : "pinch"} />
+            </g>
+          </g>
+          {relieved && tr < 40 && (
+            <g opacity={1 - Math.max(0, (tr - 24) / 16)} stroke={ink.outline} strokeWidth={5} strokeLinecap="round">
+              {[
+                [GENT.x - 90, STREET - 360, -30],
+                [GENT.x + 95, STREET - 400, 20],
+                [GENT.x + 120, STREET - 320, 60],
+              ].map(([sx, sy, deg], i) => (
+                <g key={i} transform={`translate(${sx},${sy - Math.min(tr, 20) * 0.6}) rotate(${deg})`}>
+                  <path d="M0,-16 L0,16 M-16,0 L16,0" stroke={ink.outline} strokeWidth={11} />
+                  <path d="M0,-14 L0,14 M-14,0 L14,0" stroke={ink.mustard} strokeWidth={5} />
+                </g>
+              ))}
+            </g>
+          )}
+          </g>
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/parts/Placeholder.tsx src/episodes/ep10/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/parts/Placeholder.tsx	2026-12-07 23:59:27
+++ src/episodes/ep10/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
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
diff --color -ruN docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/parts/Props.tsx src/episodes/ep10/scenes/parts/Props.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/parts/Props.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/parts/Props.tsx	2026-12-08 00:06:42
@@ -0,0 +1,208 @@
+import React from "react";
+import { bodyFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+
+const K = ink.outline;
+
+/**
+ * Beat 7's map, pinned up in the Commons: a parchment board (x, y = top-left; w × h) with the Thames winding in from
+ * the left to a smoky little LONDON, khaki hills and trees off to the right, and a brick dotted arrow that draws itself
+ * from London out to a "?" flag in the countryside as `progress` goes 0..1. `f` wiggles the city's stink ticks.
+ * Returns MAP_CITY (board-local) so a pointer can tap it.
+ */
+export const MAP_CITY: [number, number] = [0.3, 0.62];
+export const EvacMap: React.FC<{ x: number; y: number; w: number; h: number; progress: number; f: number }> = ({ x, y, w, h, progress, f }) => {
+  const [cx, cy] = [w * MAP_CITY[0], h * MAP_CITY[1]];
+  const end: [number, number] = [w * 0.86, h * 0.3];
+  const ctrl: [number, number] = [w * 0.58, h * 0.2];
+  const N = 16;
+  const pts = Array.from({ length: N + 1 }, (_, i) => {
+    const t = 0.12 + (i / N) * 0.84;
+    const a = (1 - t) * (1 - t);
+    const b = 2 * (1 - t) * t;
+    const c = t * t;
+    return [a * cx + b * ctrl[0] + c * end[0], a * cy + b * ctrl[1] + c * end[1]] as [number, number];
+  });
+  const shown = Math.floor(progress * (N + 1));
+  const [ex, ey] = pts[N];
+  const [px, py] = pts[N - 1];
+  const ang = (Math.atan2(ey - py, ex - px) * 180) / Math.PI;
+  const wig = Math.sin(f / 5) * 3;
+  return (
+    <g transform={`translate(${x},${y})`}>
+      {/* board shadow, frame, parchment */}
+      <rect x={14} y={16} width={w} height={h} rx={10} fill={K} />
+      <rect x={0} y={0} width={w} height={h} rx={10} fill={ink.paper} stroke={K} strokeWidth={9} />
+      <rect x={0} y={0} width={w} height={h} rx={10} fill="url(#ht-khaki)" opacity={0.25} />
+      <rect x={18} y={18} width={w - 36} height={h - 36} rx={6} fill="none" stroke={ink.brick} strokeWidth={5} />
+      {/* hills and trees out in the country */}
+      <path d={`M${w * 0.5},${h * 0.5} Q${w * 0.64},${h * 0.36} ${w * 0.78},${h * 0.48} Q${w * 0.88},${h * 0.4} ${w - 22},${h * 0.46} L${w - 22},${h * 0.56} L${w * 0.5},${h * 0.56} Z`} fill={ink.khaki} stroke={K} strokeWidth={5} />
+      {[
+        [0.6, 0.45],
+        [0.7, 0.5],
+        [0.9, 0.47],
+        [0.55, 0.22],
+        [0.7, 0.14],
+      ].map(([tx, ty], i) => (
+        <g key={i}>
+          <path d={`M${w * tx},${h * ty} l0,24`} stroke={K} strokeWidth={5} />
+          <circle cx={w * tx} cy={h * ty - 6} r={15} fill={ink.mustard} stroke={K} strokeWidth={4} />
+        </g>
+      ))}
+      {/* the Thames winding into town */}
+      <path d={`M18,${h * 0.78} C${w * 0.12},${h * 0.7} ${w * 0.2},${h * 0.86} ${cx},${cy + 40} S${w * 0.55},${h * 0.8} ${w * 0.7},${h * 0.86} S${w - 40},${h * 0.8} ${w - 18},${h * 0.84}`} fill="none" stroke={K} strokeWidth={30} strokeLinecap="round" />
+      <path d={`M18,${h * 0.78} C${w * 0.12},${h * 0.7} ${w * 0.2},${h * 0.86} ${cx},${cy + 40} S${w * 0.55},${h * 0.8} ${w * 0.7},${h * 0.86} S${w - 40},${h * 0.8} ${w - 18},${h * 0.84}`} fill="none" stroke={ink.khaki} strokeWidth={20} strokeLinecap="round" />
+      {/* London: a huddle of roofs in a brick ring, with stink ticks wafting off it */}
+      <ellipse cx={cx} cy={cy} rx={88} ry={56} fill={ink.navy2} stroke={ink.brick} strokeWidth={7} />
+      {[-54, -22, 10, 42].map((dx, i) => (
+        <path key={dx} d={`M${cx + dx},${cy + 22} l0,${-26 - (i % 2) * 10} l14,-14 l14,14 l0,${26 + (i % 2) * 10} Z`} fill={i % 2 ? ink.navy : ink.mustard} stroke={K} strokeWidth={4} strokeLinejoin="round" />
+      ))}
+      {[-40, 0, 40].map((dx, i) => (
+        <path key={dx} d={`M${cx + dx + wig * (i - 1)},${cy - 50} q12,-14 0,-28 t0,-28`} fill="none" stroke={ink.khaki} strokeWidth={9} strokeLinecap="round" />
+      ))}
+      {[-40, 0, 40].map((dx, i) => (
+        <path key={`k${dx}`} d={`M${cx + dx + wig * (i - 1)},${cy - 50} q12,-14 0,-28 t0,-28`} fill="none" stroke={K} strokeWidth={3} strokeLinecap="round" opacity={0.8} />
+      ))}
+      <text x={cx - 60} y={cy + 98} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={38} letterSpacing={4} fill={K}>
+        LONDON
+      </text>
+      {/* the escape route */}
+      {pts.slice(0, shown).map(([a, b], i) => (
+        <circle key={i} cx={a} cy={b} r={8} fill={ink.brick} stroke={K} strokeWidth={3} />
+      ))}
+      {progress >= 1 && (
+        <g transform={`translate(${ex},${ey}) rotate(${ang})`}>
+          <path d="M-6,-24 L30,0 L-6,24 Z" fill={ink.brick} stroke={K} strokeWidth={5} strokeLinejoin="round" />
+        </g>
+      )}
+      {/* the "?" flag out in the country */}
+      <g transform={`translate(${w * 0.88},${h * 0.46})`}>
+        <path d="M0,0 L0,-118" stroke={K} strokeWidth={6} />
+        <path d="M0,-118 L70,-100 L0,-80 Z" fill={ink.mustard} stroke={K} strokeWidth={5} strokeLinejoin="round" />
+        <text x={24} y={-86} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={30} fill={K}>
+          ?
+        </text>
+      </g>
+    </g>
+  );
+};
+
+/**
+ * The rolled-up sewer plan from beat 9, lying on the table: a navy blueprint sheet with paper tunnel lines branching
+ * off a thick main, rolled into paper scrolls at both ends. Centre (x, y), about w × 0.42w.
+ */
+export const RolledPlan: React.FC<{ x: number; y: number; w: number; open?: number }> = ({ x, y, w, open = 1 }) => {
+  const sw = w * (0.18 + 0.82 * open);
+  const h = w * 0.42;
+  const r = h * 0.13;
+  const scroll = (sx: number) => (
+    <g>
+      <rect x={sx - r} y={-h / 2 - 10} width={r * 2} height={h + 20} rx={r} fill={ink.paper} stroke={K} strokeWidth={7} />
+      <path d={`M${sx + r * 0.35},${-h / 2} L${sx + r * 0.35},${h / 2}`} stroke={ink.khaki} strokeWidth={r * 0.6} opacity={0.8} />
+      <ellipse cx={sx} cy={-h / 2 - 6} rx={r - 3} ry={7} fill={ink.khaki} stroke={K} strokeWidth={4} />
+    </g>
+  );
+  return (
+    <g transform={`translate(${x},${y})`}>
+      <rect x={-sw / 2 + 12} y={-h / 2 + 14} width={sw} height={h} fill={K} />
+      <rect x={-sw / 2} y={-h / 2} width={sw} height={h} fill={ink.navy2} stroke={K} strokeWidth={7} />
+      <rect x={-sw / 2} y={-h / 2} width={sw} height={h} fill="url(#ht-navy)" opacity={0.4} />
+      <g opacity={open}>
+        <path d={`M${-sw * 0.42},${h * 0.08} Q0,${-h * 0.04} ${sw * 0.42},${h * 0.1}`} stroke={ink.paper} strokeWidth={10} fill="none" />
+        {[-0.3, -0.12, 0.06, 0.24].map((t) => (
+          <path key={t} d={`M${sw * t},${h * 0.04} L${sw * t - 10},${-h * 0.34} M${sw * t},${h * 0.06} L${sw * t + 14},${h * 0.36}`} stroke={ink.paper} strokeWidth={4} fill="none" />
+        ))}
+        <ellipse cx={sw * 0.34} cy={h * 0.09} rx={18} ry={22} fill="none" stroke={ink.paper} strokeWidth={6} />
+        <path d={`M${-sw * 0.44},${-h * 0.4} l${sw * 0.18},0 M${-sw * 0.44},${-h * 0.32} l${sw * 0.12},0`} stroke={ink.mustard} strokeWidth={5} />
+      </g>
+      {scroll(-sw / 2)}
+      {scroll(sw / 2)}
+    </g>
+  );
+};
+
+/**
+ * The Speaker's gavel striking a round sound block. (x, y) = top centre of the block; `swing` 0 = head down on the
+ * block, 1 = raised. `hit` frames since impact (impact lines for 8 frames).
+ */
+export const Gavel: React.FC<{ x: number; y: number; swing: number; hit: number; scale?: number }> = ({ x, y, swing, hit, scale = 1 }) => {
+  const pivot: [number, number] = [150, -20];
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <ellipse cx={8} cy={30} rx={90} ry={22} fill={K} />
+      <rect x={-90} y={0} width={180} height={30} fill={ink.navy} stroke={K} strokeWidth={6} />
+      <ellipse cx={0} cy={0} rx={90} ry={22} fill={ink.khaki} stroke={K} strokeWidth={6} />
+      <g transform={`rotate(${-48 * swing} ${pivot[0]} ${pivot[1]})`}>
+        <path d={`M-10,-40 L${pivot[0] + 20},-34`} stroke={K} strokeWidth={22} strokeLinecap="round" />
+        <path d={`M-10,-40 L${pivot[0] + 20},-34`} stroke={ink.khaki} strokeWidth={11} strokeLinecap="round" />
+        <rect x={-60} y={-80} width={92} height={60} rx={10} fill={ink.brick} stroke={K} strokeWidth={7} />
+        <path d="M-40,-80 L-40,-20 M12,-80 L12,-20" stroke={ink.mustard} strokeWidth={6} />
+      </g>
+      {hit >= 0 && hit < 8 && (
+        <g opacity={1 - hit / 8} stroke={K} strokeWidth={7} strokeLinecap="round">
+          {[-150, -120, -60, -30].map((deg) => {
+            const a = (deg * Math.PI) / 180;
+            const r0 = 110 + hit * 4;
+            return <path key={deg} d={`M${Math.cos(a) * r0 - 14},${Math.sin(a) * r0 * 0.6 - 30} l${Math.cos(a) * 40},${Math.sin(a) * 26}`} />;
+          })}
+        </g>
+      )}
+    </g>
+  );
+};
+
+/** A hand-drawn brick ring scribbled round (cx, cy), drawing on as `t` goes 0..1 (overshoots its start a little). */
+export const ScribbleRing: React.FC<{ cx: number; cy: number; rx: number; ry: number; t: number }> = ({ cx, cy, rx, ry, t }) => {
+  if (t <= 0) return null;
+  const n = 48;
+  const d = Array.from({ length: n + 1 }, (_, i) => {
+    const a = -2.6 + (i / n) * Math.PI * 2.25;
+    const k = 1 + 0.06 * Math.sin(i * 0.9) + (i / n) * 0.08;
+    return `${i ? "L" : "M"}${(cx + Math.cos(a) * rx * k).toFixed(1)},${(cy + Math.sin(a) * ry * k).toFixed(1)}`;
+  }).join(" ");
+  return (
+    <g>
+      <path d={d} fill="none" stroke={K} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${t} 2`} />
+      <path d={d} fill="none" stroke={ink.brick} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${t} 2`} />
+    </g>
+  );
+};
+
+/** Two brick slashes crossing out a w × h box centred at (cx, cy): the first draws over t 0..0.5, the second 0.5..1. */
+export const CrossOut: React.FC<{ cx: number; cy: number; w: number; h: number; t: number }> = ({ cx, cy, w, h, t }) => {
+  if (t <= 0) return null;
+  const s1 = Math.min(1, t * 2);
+  const s2 = Math.max(0, Math.min(1, t * 2 - 1));
+  const line = (x0: number, y0: number, x1: number, y1: number, s: number) =>
+    s > 0 && (
+      <g>
+        <path d={`M${x0},${y0} L${x0 + (x1 - x0) * s},${y0 + (y1 - y0) * s}`} stroke={K} strokeWidth={30} strokeLinecap="round" />
+        <path d={`M${x0},${y0} L${x0 + (x1 - x0) * s},${y0 + (y1 - y0) * s}`} stroke={ink.brick} strokeWidth={18} strokeLinecap="round" />
+      </g>
+    );
+  return (
+    <g>
+      {line(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, s1)}
+      {line(cx + w / 2, cy - h / 2, cx - w / 2, cy + h / 2, s2)}
+    </g>
+  );
+};
+
+/** A small cartoon "pop!": ticks bursting out of (x, y) and three puffs flying apart; `t` frames since the pop (0..14). */
+export const PopBurst: React.FC<{ x: number; y: number; t: number; size?: number }> = ({ x, y, t, size = 1 }) => {
+  if (t < 0 || t > 14) return null;
+  const k = t / 14;
+  return (
+    <g opacity={1 - k * k} transform={`translate(${x},${y}) scale(${size})`}>
+      {Array.from({ length: 8 }, (_, i) => {
+        const a = (i / 8) * Math.PI * 2 + 0.2;
+        const r0 = 18 + k * 40;
+        return <path key={i} d={`M${Math.cos(a) * r0},${Math.sin(a) * r0} L${Math.cos(a) * (r0 + 24)},${Math.sin(a) * (r0 + 24)}`} stroke={K} strokeWidth={6} strokeLinecap="round" />;
+      })}
+      {[0, 1, 2].map((i) => {
+        const a = -Math.PI / 2 + (i - 1) * 1.1;
+        return <circle key={i} cx={Math.cos(a) * (12 + k * 46)} cy={Math.sin(a) * (12 + k * 46)} r={9 * (1 - k * 0.6)} fill={i === 1 ? ink.mustard : ink.khaki} stroke={K} strokeWidth={4} />;
+      })}
+    </g>
+  );
+};
```
