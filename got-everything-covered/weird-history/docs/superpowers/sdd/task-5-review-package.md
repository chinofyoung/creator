# Review package Task 5 (diff vs pre-task snapshot; no git)
diff --color -ruN docs/superpowers/sdd/snap/base5/src/episodes/ep01/Ep01.tsx src/episodes/ep01/Ep01.tsx
--- docs/superpowers/sdd/snap/base5/src/episodes/ep01/Ep01.tsx	2026-12-07 10:56:16
+++ src/episodes/ep01/Ep01.tsx	2026-12-07 10:59:43
@@ -9,7 +9,11 @@
 import { Beat03Invasion } from "./scenes/Beat03Invasion";
 import { Beat04Army } from "./scenes/Beat04Army";
 import { Beat05Scatter } from "./scenes/Beat05Scatter";
-import { placeholder } from "./scenes/Placeholder";
+import { Beat06Truck } from "./scenes/Beat06Truck";
+import { Beat07Tanks } from "./scenes/Beat07Tanks";
+import { Beat08Retreat } from "./scenes/Beat08Retreat";
+import { Beat09Denied } from "./scenes/Beat09Denied";
+import { Beat10Undefeated } from "./scenes/Beat10Undefeated";
 
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
@@ -17,11 +21,11 @@
   3: Beat03Invasion,
   4: Beat04Army,
   5: Beat05Scatter,
-  6: placeholder(6),
-  7: placeholder(7),
-  8: placeholder(8),
-  9: placeholder(9),
-  10: placeholder(10),
+  6: Beat06Truck,
+  7: Beat07Tanks,
+  8: Beat08Retreat,
+  9: Beat09Denied,
+  10: Beat10Undefeated,
 };
 
 const SFX_VOLUME = 0.6;
diff --color -ruN docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/Beat06Truck.tsx src/episodes/ep01/scenes/Beat06Truck.tsx
--- docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/Beat06Truck.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat06Truck.tsx	2026-12-07 11:04:43
@@ -0,0 +1,191 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { titleFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Emu } from "../../../kit/figures/Emu";
+import { Soldier } from "../../../kit/figures/Soldier";
+import { Truck } from "../../../kit/figures/Truck";
+import { BeatProps, segLocal, sfxLocal } from "../timeline";
+import { Dust, enter, Field, Layer, PushIn, raysDeg, rng, Ridge, SkyBands, SkyDefs, SpeedLines, Sun } from "./parts/Backdrop";
+import { GunnerRig } from "./parts/GunnerRig";
+
+const HORIZON = 860;
+const SUN = { x: 800, y: 830, r: 220 };
+const TRUCK_Y = 1190;
+const TRUCK_S = 1;
+
+type Runner = { spawn: number; lane: number; phase: number; dx: number };
+
+/** The overtaking flock: each emu enters from the right edge and races down-left past the truck. */
+const RUNNERS: Runner[] = (() => {
+  const r = rng(606);
+  const out: Runner[] = [];
+  const n = 30;
+  for (let i = 0; i < n; i++) {
+    out.push({ spawn: Math.floor((i / n) * 118 + r() * 8), lane: r(), phase: r(), dx: r() * 160 });
+  }
+  return out;
+})();
+
+const runnerState = (m: Runner, t: number) => {
+  // 60% of the flock passes behind the truck, the rest in front, all on a slight diagonal
+  const y0 = m.lane < 0.6 ? 900 + (m.lane / 0.6) * 250 : 1222 + ((m.lane - 0.6) / 0.4) * 90;
+  const k = (y0 - 900) / 412; // 0 far .. 1 near
+  const scale = 0.2 + k * 0.42;
+  const speed = 15 + k * 15;
+  const travel = t * speed;
+  const x = 1150 + m.dx - travel;
+  const y = y0 + travel * 0.07;
+  return { x, y, scale, speed };
+};
+
+/** Small rocks scrolling past under the wheels: the "bumpy fields". */
+const ROCKS = (() => {
+  const r = rng(61);
+  return Array.from({ length: 9 }, (_, i) => ({ x0: i * 150 + r() * 80, y: TRUCK_Y + 20 + r() * 110, s: 0.7 + r() * 0.6 }));
+})();
+
+/**
+ * Beat 6, the approved test-frame composition animated: the gun truck bounces across the
+ * field, the gunner flails, and the emus stream past it on a diagonal and leave it in dust.
+ * "The truck… could not." The truck hops, coughs and stalls.
+ */
+export const Beat06Truck: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const emusAt = segLocal(6, 1) - 8; // "The emus could run fifty kilometres an hour"
+  const bumpyAt = segLocal(6, 2); // "over bumpy fields."
+  const truckAt = segLocal(6, 3); // "The truck…"
+  const couldNot = segLocal(6, 4); // "could not."
+  const rattle = sfxLocal(6, "rattle", 154);
+
+  const pIn = enter(f, 0, 14, 90);
+  const pPlate = enter(f, segLocal(6, 1) + 22, 12, 140);
+  const stalled = f >= couldNot + 6;
+  // the truck creeps left; it stops dead once it stalls
+  const creep = Math.min(f, couldNot + 6) * 0.7;
+  const truckX = interpolate(pIn, [0, 1], [1350, 600]) - creep;
+  // bounce amplitude: idle judder, harder once the emus arrive, wild on the bumpy fields
+  const amp = f < emusAt ? 0.28 : f < bumpyAt ? 0.5 : f < truckAt ? 0.95 : 0.6;
+  let bounce = stalled ? 0 : Math.abs(Math.sin(f / 3.1)) * amp + (Math.sin(f / 1.7) > 0.8 ? 0.15 : 0);
+  // "The truck…": one big hopeless hop
+  const hop = interpolate(f, [truckAt, truckAt + 7, truckAt + 15], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  bounce = Math.max(bounce, hop);
+  // "could not.": a final clunk, then nothing
+  const clunk = interpolate(f, [couldNot, couldNot + 3, couldNot + 8], [0, 0.5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  if (f >= couldNot) bounce = clunk;
+  const wheelPhase = (Math.min(f, couldNot + 6) / 9) % 1;
+
+  // the gunner: aims while it's calm, flails when the emus pour past, slumps at the end
+  const panic = f >= emusAt + 10 && f < couldNot;
+  const gunnerPose = f >= couldNot ? "slump" : panic ? "panic" : "gunner";
+  const gunnerFace = f >= couldNot ? "glum" : panic ? "shocked" : "gritted";
+  const gunnerFlip = panic && Math.floor(f / 5) % 2 === 1;
+  // the jolts knock the gun up at the sky: the rattle goes harmlessly upward
+  const kick = interpolate(f, [rattle - 8, rattle, rattle + 40, rattle + 52], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const gunAngle = (f >= couldNot ? 186 : 166) - kick * 52 + Math.sin(f / 2.3) * 6 * bounce;
+  const puffs = [0, 5, 9, 16, 21, 33].map((d) => rattle + d).filter((t) => f >= t && f < t + 14);
+
+  const cycle = (f / 8) % 1;
+  const visible = RUNNERS.filter((m) => f >= emusAt + m.spawn)
+    .map((m) => ({ m, s: runnerState(m, f - emusAt - m.spawn) }))
+    .filter(({ s }) => s.x > -260);
+  const behind = visible.filter(({ s }) => s.y < TRUCK_Y).sort((a, b) => a.s.y - b.s.y);
+  const front = visible.filter(({ s }) => s.y >= TRUCK_Y).sort((a, b) => a.s.y - b.s.y);
+  const drawRunner = ({ m, s }: { m: Runner; s: ReturnType<typeof runnerState> }, i: number) => (
+    <g key={i}>
+      <Dust x={s.x + 95 * s.scale} y={s.y - 4} r={34 * s.scale} opacity={0.9} />
+      {s.scale > 0.45 && <SpeedLines x={s.x + 150 * s.scale} y={s.y - 190 * s.scale} dx={-1} dy={0.28} len={130 * s.scale} spread={60 * s.scale} n={3} w={5} />}
+      <Emu x={s.x} y={s.y} scale={s.scale} facing="left" pose="run" expression="smug" cycle={(cycle + m.phase) % 1} />
+    </g>
+  );
+
+  // the dust the flock leaves behind hangs over the truck at the end
+  const dustHang = interpolate(f, [truckAt - 30, truckAt], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const cough = f >= couldNot + 2 ? interpolate(f - couldNot - 2, [0, 22], [0, 1], { extrapolateRight: "clamp" }) : 0;
+  const tailX = truckX + 340 * TRUCK_S; // tailgate end (truck faces left)
+
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1100]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={475} cy={HORIZON} rays={26} color={ink.navy2} altColor={ink.navy} rotateDeg={raysDeg(f)} />
+          <SkyBands y0={560} y1={HORIZON} opacity={0.9} />
+          <Sun cx={SUN.x} cy={SUN.y} r={SUN.r} />
+          <Ridge y={HORIZON} seed={14} amp={44} />
+          <Field horizon={HORIZON + 10} stalks={300} />
+          {/* rocks scrolling right under the wheels */}
+          {ROCKS.map((k, i) => {
+            const x = ((k.x0 + (stalled ? couldNot + 6 : f) * 6) % 1350) - 130;
+            return (
+              <g key={i} transform={`translate(${x},${k.y}) scale(${k.s})`}>
+                <path d="M-26,0 Q-24,-22 -4,-24 Q22,-24 28,0Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+                <path d="M-12,-14 q8,-5 16,0" stroke={ink.outline} strokeWidth={3} fill="none" strokeLinecap="round" />
+              </g>
+            );
+          })}
+          {behind.map(drawRunner)}
+          {/* kicked-up dust behind the wheels while it still moves */}
+          {!stalled &&
+            [0, 1, 2].map((i) => {
+              const age = ((f + i * 6) % 18) / 18;
+              return <Dust key={i} x={tailX + 20 + age * 120} y={TRUCK_Y - 10 - age * 30} r={22 + age * 26} opacity={1 - age} />;
+            })}
+          <Truck
+            x={truckX}
+            y={TRUCK_Y}
+            scale={TRUCK_S}
+            facing="left"
+            bounce={bounce}
+            wheelPhase={wheelPhase}
+            withGun={false}
+            crew={
+              <GunnerRig
+                f={f}
+                pose={gunnerPose}
+                expression={gunnerFace}
+                flip={gunnerFlip}
+                gunAngle={gunAngle}
+                puffs={puffs}
+                popAt={segLocal(6, 0) + 30}
+              />
+            }
+          />
+          {/* the engine gives up: a sad puff of steam rising off the bonnet */}
+          {cough > 0 && cough < 1 && (
+            <Dust x={truckX - 230 * TRUCK_S - cough * 30} y={TRUCK_Y - 300 * TRUCK_S - cough * 150} r={26 + cough * 46} opacity={1 - cough * 0.7} />
+          )}
+          {front.map(drawRunner)}
+          {/* the flock's dust cloud rolling off down-left, and the haze it leaves */}
+          {dustHang > 0 &&
+            [0, 1, 2, 3, 4].map((i) => (
+              <Dust key={`h${i}`} x={40 + i * 110 - (f - truckAt) * 0.6} y={1250 + (i % 2) * 50} r={(60 + (i % 3) * 18) * dustHang} opacity={0.85 * dustHang} />
+            ))}
+        </Layer>
+      </PushIn>
+      {/* poster stat plate, in on "fifty kilometres an hour" */}
+      <div
+        style={{
+          position: "absolute",
+          left: 70,
+          top: 210,
+          transform: `translateX(${interpolate(pPlate, [0, 1], [-800, 0])}px) rotate(-2deg)`,
+          background: ink.navy,
+          border: `6px solid ${ink.outline}`,
+          boxShadow: `9px 10px 0 ${ink.outline}`,
+          padding: "12px 28px 14px",
+          color: ink.paper,
+          fontFamily: titleFont,
+          lineHeight: 1,
+        }}
+      >
+        <div style={{ fontSize: 46, letterSpacing: 3 }}>EMU TOP SPEED</div>
+        <div style={{ fontSize: 118, letterSpacing: 2, color: ink.mustard, marginTop: 6 }}>50 KM/H</div>
+      </div>
+    </Paper>
+  );
+};
+
diff --color -ruN docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/Beat07Tanks.tsx src/episodes/ep01/scenes/Beat07Tanks.tsx
--- docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/Beat07Tanks.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat07Tanks.tsx	2026-12-07 11:05:49
@@ -0,0 +1,146 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { titleFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Emu } from "../../../kit/figures/Emu";
+import { BeatProps, voLocal } from "../timeline";
+import { enter, jolt, Layer, PanelFrame, PushIn, raysDeg, SkyDefs } from "./parts/Backdrop";
+
+const PANEL = { x: 84, y: 196, w: 790, h: 1040 };
+const GROUND = 1080;
+
+/**
+ * A WWI "tank" silhouette with no guns: the rhomboid hull with its track running all the way
+ * round, rivets and a hatch. Ground centre at (x, y), about 640 x 250 px at scale 1.
+ * `trackPhase` 0..1 scrolls the track links.
+ */
+const Tank: React.FC<{ x: number; y: number; scale?: number; trackPhase: number }> = ({ x, y, scale = 1, trackPhase }) => {
+  const hull = "M-320,-120 L-250,-250 L230,-250 L330,-40 L280,0 L-260,0 Z";
+  const inner = "M-276,-118 L-224,-214 L206,-214 L284,-52 L252,-30 L-236,-30 Z";
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <path d={hull} fill={ink.outline} transform="translate(12,12)" />
+      <path d={hull} fill={ink.navy2} stroke={ink.outline} strokeWidth={9} strokeLinejoin="round" />
+      {/* the track links running round the hull */}
+      <path
+        d={hull}
+        fill="none"
+        stroke={ink.paper}
+        strokeWidth={5}
+        strokeDasharray="14 22"
+        strokeDashoffset={-trackPhase * 36}
+        opacity={0.75}
+      />
+      <path d={inner} fill={ink.khaki} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
+      <path d={inner} fill="url(#ht-navy)" opacity={0.45} />
+      {/* road wheels */}
+      {[-180, -90, 0, 90, 180].map((wx) => (
+        <g key={wx}>
+          <circle cx={wx} cy={-74} r={30} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+          <circle cx={wx} cy={-74} r={9} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
+        </g>
+      ))}
+      {/* rivet rows */}
+      {Array.from({ length: 12 }, (_, i) => (
+        <circle key={i} cx={-200 + i * 36} cy={-190} r={5} fill={ink.outline} />
+      ))}
+      {/* hatch on the roof */}
+      <path d="M-40,-250 L-30,-282 L50,-282 L60,-250Z" fill={ink.navy2} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
+    </g>
+  );
+};
+
+/** Laurel sprig made of leaf ellipses along an arc (mirror with dir = -1). */
+const Laurel: React.FC<{ x: number; y: number; dir: 1 | -1 }> = ({ x, y, dir }) => (
+  <g transform={`translate(${x},${y}) scale(${dir},1)`}>
+    <path d="M0,0 Q-60,-60 -40,-170" stroke={ink.outline} strokeWidth={6} fill="none" strokeLinecap="round" />
+    {Array.from({ length: 6 }, (_, i) => {
+      const t = i / 5;
+      const px = -60 * 2 * t * (1 - t) - 40 * t * t + 0;
+      const py = -60 * 2 * t * (1 - t) - 170 * t * t;
+      return (
+        <g key={i} transform={`translate(${px},${py}) rotate(${-40 + t * 30})`}>
+          <ellipse cx={-22} cy={0} rx={22} ry={9} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
+          <ellipse cx={14} cy={-10} rx={18} ry={8} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} transform="rotate(-50 14 -10)" />
+        </g>
+      );
+    })}
+  </g>
+);
+
+/**
+ * Beat 7: "The commander said the birds could face machine guns like tanks." A WWI
+ * recruitment-style panel: a heroic emu standing proud in front of a gunless tank, sunburst
+ * behind, and the caption plate "LIKE TANKS" slamming in on the words.
+ */
+export const Beat07Tanks: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const v = voLocal(7);
+  // "like tanks." lands about 2.95 s into the clip (word-weight estimate over the single phrase)
+  const plateAt = v + 86;
+  const pPanel = enter(f, 0, 13, 120);
+  const panelDy = interpolate(pPanel, [0, 1], [1300, 0]);
+  const panelRot = interpolate(pPanel, [0, 1], [6, -1.5]);
+  const pEmu = enter(f, 10, 11, 110);
+  const pTank = enter(f, 4, 14, 90);
+  const pPlate = enter(f, plateAt, 10, 220);
+  const shake = jolt(f, plateAt + 3, 12, 12);
+  // the hero puffs his chest a little on "like tanks"
+  const puff = interpolate(f - plateAt, [0, 4, 14], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const emuS = 1.75 * interpolate(pEmu, [0, 1], [0.6, 1]) * (1 + puff * 0.05);
+  const breath = Math.sin(f / 9) * 4;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 700]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          {/* the wall the poster is pasted on */}
+          <rect x={0} y={0} width={1080} height={1920} fill={ink.khaki} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-navy)" opacity={0.35} />
+        </Layer>
+        <Layer style={{ transform: `translateY(${panelDy}px) rotate(${panelRot}deg)`, transformOrigin: "475px 716px" }}>
+          <HalftoneDefs />
+          <SkyDefs />
+          <defs>
+            <clipPath id="b7-panel">
+              <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} />
+            </clipPath>
+          </defs>
+          <PanelFrame x={PANEL.x} y={PANEL.y} w={PANEL.w} h={PANEL.h} fill={ink.paper} />
+          <g clipPath="url(#b7-panel)">
+            <Sunburst cx={475} cy={GROUND - 260} rays={28} color={ink.brick} altColor={ink.paper} rotateDeg={raysDeg(f)} radius={1200} />
+            <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} fill="url(#ht-brick)" opacity={0.3} />
+            {/* ground band */}
+            <rect x={PANEL.x} y={GROUND} width={PANEL.w} height={PANEL.y + PANEL.h - GROUND} fill={ink.mustard} />
+            <rect x={PANEL.x} y={GROUND} width={PANEL.w} height={PANEL.y + PANEL.h - GROUND} fill="url(#ht-brick)" opacity={0.4} />
+            <path d={`M${PANEL.x},${GROUND} L${PANEL.x + PANEL.w},${GROUND}`} stroke={ink.outline} strokeWidth={7} />
+            <g opacity={interpolate(pTank, [0, 1], [0, 1])} transform={`translate(${interpolate(pTank, [0, 1], [-500, 0])},0)`}>
+              <Tank x={470} y={GROUND + 6} scale={0.86} trackPhase={(f / 14) % 1} />
+            </g>
+            <Laurel x={190} y={GROUND - 250} dir={1} />
+            <Laurel x={760} y={GROUND - 250} dir={-1} />
+            <g transform={`translate(0,${breath * 0.3})`}>
+              <Emu x={500} y={GROUND + 18} scale={emuS} facing="right" pose="heroic" expression="smug" cycle={(f / 30) % 1} />
+            </g>
+          </g>
+          {/* poster's inner double rule */}
+          <rect x={PANEL.x + 22} y={PANEL.y + 22} width={PANEL.w - 44} height={PANEL.h - 44} fill="none" stroke={ink.outline} strokeWidth={4} />
+          {/* the "LIKE TANKS" caption plate */}
+          {f >= plateAt && (
+            <g transform={`translate(475 ${PANEL.y + PANEL.h - 120}) scale(${interpolate(pPlate, [0, 1], [1.8, 1])}) rotate(-2)`} opacity={Math.min(1, (f - plateAt) / 3)}>
+              <path d="M-360,-80 L360,-92 L344,-6 L360,78 L-360,90 L-344,4Z" fill={ink.outline} transform="translate(10,12)" />
+              <path d="M-360,-80 L360,-92 L344,-6 L360,78 L-360,90 L-344,4Z" fill={ink.navy} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+              <path d="M-316,-62 L316,-72 M-316,64 L316,72" stroke={ink.paper} strokeWidth={3} opacity={0.7} />
+              <text x={0} y={48} textAnchor="middle" fontFamily={titleFont} fontSize={136} fill={ink.mustard} textLength={600} lengthAdjust="spacingAndGlyphs" stroke={ink.outline} strokeWidth={6} paintOrder="stroke">
+                LIKE TANKS
+              </text>
+            </g>
+          )}
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/Beat08Retreat.tsx src/episodes/ep01/scenes/Beat08Retreat.tsx
--- docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/Beat08Retreat.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat08Retreat.tsx	2026-12-07 11:04:02
@@ -0,0 +1,91 @@
+import React from "react";
+import { Easing, interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Emu } from "../../../kit/figures/Emu";
+import { Soldier } from "../../../kit/figures/Soldier";
+import { Truck, TRUCK_BED } from "../../../kit/figures/Truck";
+import { BeatProps, segLocal } from "../timeline";
+import { Dust, enter, Field, Layer, PanelFrame, PushIn, raysDeg, Ridge, SkyBands, SkyDefs, Sun } from "./parts/Backdrop";
+import { CAMPAIGN_DAYS, FlipCalendar } from "./parts/Calendar";
+
+const HORIZON = 1010;
+const SUN = { x: 230, y: 990, r: 190 };
+
+/** The emus that stay behind to watch them go. */
+const WATCHERS = [
+  { x: 655, y: 1325, s: 0.6, phase: 0.1 },
+  { x: 770, y: 1345, s: 0.72, phase: 0.5 },
+  { x: 870, y: 1315, s: 0.56, phase: 0.8 },
+];
+
+/**
+ * Beat 8: "After about a month, the army packed up and went home." The truck trundles
+ * away to the left, small, its crew slumped, while the emus watch smugly. A corner
+ * calendar flips from 2 Nov to 10 Dec 1932 through "After about a month,".
+ */
+export const Beat08Retreat: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const wentHome = segLocal(8, 1); // "the army packed up and went home."
+  const pCal = enter(f, 0, 13, 150);
+  const flip = interpolate(f, [6, wentHome + 6], [0, CAMPAIGN_DAYS.length - 1], {
+    extrapolateLeft: "clamp",
+    extrapolateRight: "clamp",
+    easing: Easing.inOut(Easing.quad),
+  });
+  // away to the left and into the distance
+  const u = f / durationInFrames;
+  const truckX = interpolate(u, [0, 1], [470, 110]);
+  const truckY = interpolate(u, [0, 1], [1215, 1150]);
+  const truckS = interpolate(u, [0, 1], [0.56, 0.42]);
+  const bounce = Math.abs(Math.sin(f / 4)) * 0.35;
+  const tailX = truckX + 340 * truckS;
+  const calX = interpolate(pCal, [0, 1], [-400, 78]);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[400, 1100]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          {/* dusk: brick and mustard rays, the sun going down where they're headed */}
+          <Sunburst cx={SUN.x} cy={SUN.y} rays={26} color={ink.brick} altColor={ink.mustard} rotateDeg={raysDeg(f, -1)} />
+          <rect x={0} y={0} width={1080} height={HORIZON} fill="url(#ht-brick)" opacity={0.3} />
+          <SkyBands y0={700} y1={HORIZON} opacity={0.75} />
+          <Sun cx={SUN.x} cy={SUN.y} r={SUN.r} />
+          <Ridge y={HORIZON} seed={21} amp={38} />
+          <Field horizon={HORIZON + 10} stalks={240} color={ink.khaki} />
+          {/* dust trail stretching back along the road */}
+          {[0, 1, 2, 3].map((i) => {
+            const age = ((f + i * 5) % 20) / 20;
+            return <Dust key={i} x={tailX + 10 + age * 140 * truckS * 2} y={truckY - 6 - age * 22} r={(16 + age * 22) * truckS * 2} opacity={1 - age} />;
+          })}
+          <Truck
+            x={truckX}
+            y={truckY}
+            scale={truckS}
+            facing="left"
+            bounce={bounce}
+            wheelPhase={(f / 12) % 1}
+            crew={
+              <g>
+                <Soldier x={TRUCK_BED.x0 + 70} y={TRUCK_BED.floorY} scale={0.62} facing="left" pose="slump" expression="glum" hat="slouch" />
+                <Soldier x={TRUCK_BED.gunnerX - 40} y={TRUCK_BED.floorY} scale={0.62} facing="left" pose="slump" expression="glum" hat="slouch" />
+              </g>
+            }
+          />
+          {WATCHERS.map((e, i) => (
+            <Emu key={i} x={e.x} y={e.y - Math.max(0, Math.sin(f / 7 + i * 2)) * 6} scale={e.s} facing="left" pose="stand" expression="smug" cycle={(f / 30 + e.phase) % 1} />
+          ))}
+        </Layer>
+      </PushIn>
+      {/* corner panel: the calendar flipping through the campaign */}
+      <Layer style={{ transform: `translateX(${calX - 78}px) rotate(-3deg)`, transformOrigin: "220px 330px" }}>
+        <HalftoneDefs />
+        <PanelFrame x={60} y={176} w={330} h={350} fill={ink.navy} />
+        <rect x={60} y={176} width={330} height={350} fill="url(#ht-khaki)" opacity={0.25} />
+        <FlipCalendar x={95} y={226} index={flip} w={260} h={270} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/Beat09Denied.tsx src/episodes/ep01/scenes/Beat09Denied.tsx
--- docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/Beat09Denied.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat09Denied.tsx	2026-12-07 11:04:02
@@ -0,0 +1,64 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Stamp } from "../../../kit/Stamp";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { beat, BeatProps } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyBands, SkyDefs } from "./parts/Backdrop";
+import { TelegramSlip } from "./parts/Telegram";
+
+const TO = "TO: MINISTER FOR DEFENCE, CANBERRA";
+
+/** The three requests (farmers asked again in 1934, 1943 and 1948), top to bottom. */
+const SLIPS = [
+  { y: 430, rot: -3, fromX: -1100, year: "1934", message: "EMUS BACK STOP SEND HELP STOP", stampX: 640, stampRot: -14 },
+  { y: 800, rot: 2.2, fromX: 1100, year: "1943", message: "EMUS STILL HERE STOP HELP STOP", stampX: 610, stampRot: 9 },
+  { y: 1150, rot: -1.6, fromX: -1100, year: "1948", message: "MORE EMUS STOP PLEASE HELP STOP", stampX: 620, stampRot: -8 },
+];
+
+/** Beat-local frames of the three stamp sfx (timeline atFrame values are absolute). */
+const stampFrames = (): number[] => {
+  const b = beat(9);
+  const s = b.sfx.filter((x) => x.file.includes("stamp")).map((x) => x.atFrame - b.startFrame);
+  return [0, 1, 2].map((i) => s[i] ?? 41 + i * 41);
+};
+
+/**
+ * Beat 9: "Farmers asked for help again. Several times. The army said no." Three telegram
+ * slips slide in one after another; each is stamped DENIED in brick red right on its stamp sfx.
+ */
+export const Beat09Denied: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stamps = stampFrames();
+  // each slip arrives a little before its stamp; each thump jolts the camera
+  const shake = stamps.map((s) => jolt(f, s, 10, 10)).reduce<[number, number]>((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 800]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={475} cy={800} rays={28} color={ink.navy2} altColor={ink.navy} rotateDeg={raysDeg(f)} />
+          <SkyBands y0={1250} y1={1920} opacity={0.6} />
+          {SLIPS.map((s, i) => {
+            const at = stamps[i] - 18;
+            if (f < at) return null;
+            const p = enter(f, at, 13, 150);
+            const x = interpolate(p, [0, 1], [s.fromX, 0]);
+            // the slip squashes a touch under the stamp
+            const squash = interpolate(f - stamps[i], [0, 2, 7], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+            return (
+              <g key={i} transform={`translate(${475 + x},${s.y}) rotate(${s.rot}) scale(${1 + squash * 0.02},${1 - squash * 0.03})`}>
+                <TelegramSlip year={s.year} to={TO} message={s.message} />
+              </g>
+            );
+          })}
+        </Layer>
+        {SLIPS.map((s, i) => (
+          <Stamp key={i} text="DENIED" color={ink.brick} x={s.stampX} y={s.y + 18} rotateDeg={s.rot + s.stampRot} enterFrame={stamps[i]} fontSize={92} />
+        ))}
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/Beat10Undefeated.tsx src/episodes/ep01/scenes/Beat10Undefeated.tsx
--- docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/Beat10Undefeated.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat10Undefeated.tsx	2026-12-07 11:06:05
@@ -0,0 +1,98 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Emu, EmuPose } from "../../../kit/figures/Emu";
+import { BeatProps, segLocal } from "../timeline";
+import { enter, Field, Layer, PushIn, raysDeg, Ridge, SkyBands, SkyDefs, Sun } from "./parts/Backdrop";
+
+const TOP = { x: 475, y: 1020 };
+const SUN = { x: 475, y: 820, r: 300 };
+
+/** Height of the hill's top edge at x (a smooth dome peaking at TOP). */
+const hillY = (x: number) => {
+  const d = (x - TOP.x) / 700;
+  return TOP.y + 300 * d * d;
+};
+
+const hillPath = (() => {
+  const p: string[] = [];
+  for (let x = -40; x <= 1120; x += 20) p.push(`${x},${hillY(x).toFixed(1)}`);
+  return `M${p.join(" L")} L1120,1960 L-40,1960Z`;
+})();
+
+/** Everything above the hill's edge (plus a little lip): figures pop up from behind the crest. */
+const abovePath = (() => {
+  const p: string[] = [];
+  for (let x = 1120; x >= -40; x -= 20) p.push(`${x},${(hillY(x) + 26).toFixed(1)}`);
+  return `M-40,-200 L1120,-200 L${p.join(" L")}Z`;
+})();
+
+type Pal = { x: number; s: number; facing: "left" | "right"; pose: EmuPose; at: number };
+/** The rest of the flock, popping up on the slopes on "Still there." (at = frames after the cue). */
+const PALS: Pal[] = [
+  { x: 300, s: 0.56, facing: "right", pose: "heroic", at: 6 },
+  { x: 650, s: 0.56, facing: "left", pose: "heroic", at: 2 },
+  { x: 175, s: 0.66, facing: "right", pose: "stand", at: 0 },
+  { x: 765, s: 0.64, facing: "left", pose: "stand", at: 4 },
+  { x: 115, s: 0.7, facing: "right", pose: "lookBack", at: 9 },
+  { x: 885, s: 0.62, facing: "left", pose: "stand", at: 12 },
+];
+
+/**
+ * Beat 10: "The emus? Still there. Undefeated." Sunset, a sunburst, and the hero emu on the
+ * hilltop with a smug half-lidded look. The flock pops up around him on "Still there.", and
+ * on "Undefeated." the rays flare and he puffs up.
+ */
+export const Beat10Undefeated: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stillThere = segLocal(10, 1);
+  const undefeated = segLocal(10, 2);
+  const pHero = enter(f, 0, 12, 110);
+  const heroRise = interpolate(pHero, [0, 1], [260, 0]);
+  const flare = interpolate(f - undefeated, [0, 4, 30], [0, 1, 0.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const puff = interpolate(f - undefeated, [0, 5, 16], [0, 1, 0.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const heroS = 1.25 * (1 + puff * 0.06);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[TOP.x, 800]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={SUN.x} cy={SUN.y} rays={28} color={ink.brick} altColor={ink.mustard} rotateDeg={raysDeg(f) * (1 + flare)} />
+          {/* flare: a second, brighter ray set fading in on "Undefeated." */}
+          <g opacity={flare * 0.6}>
+            <Sunburst cx={SUN.x} cy={SUN.y} rays={14} color={ink.paper} altColor="none" rotateDeg={-raysDeg(f) + 6} />
+          </g>
+          <rect x={0} y={0} width={1080} height={1200} fill="url(#ht-brick)" opacity={0.28} />
+          <SkyBands y0={980} y1={1240} opacity={0.6} />
+          <Sun cx={SUN.x} cy={SUN.y} r={SUN.r * (1 + flare * 0.04)} />
+          <Ridge y={1240} seed={33} amp={40} />
+          <Field horizon={1250} stalks={160} color={ink.mustard} />
+          {/* the hill */}
+          <path d={hillPath} fill={ink.khaki} />
+          <path d={hillPath} fill="url(#ht-navy)" opacity={0.5} />
+          <path d={hillPath} fill="none" stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+          <defs>
+            <clipPath id="b10-above">
+              <path d={abovePath} />
+            </clipPath>
+          </defs>
+          <g clipPath="url(#b10-above)">
+          {PALS.map((p, i) => {
+            const at = stillThere + p.at;
+            if (f < at) return null;
+            const pp = enter(f, at, 10, 200);
+            const y = hillY(p.x) + 14 + interpolate(pp, [0, 1], [120, 0]);
+            return <Emu key={i} x={p.x} y={y} scale={p.s} facing={p.facing} pose={p.pose} expression="smug" cycle={(f / 30 + i * 0.17) % 1} />;
+          })}
+          <g transform={`translate(0,${heroRise})`}>
+            <Emu x={TOP.x - 10} y={TOP.y + 16} scale={heroS} facing="right" pose="heroic" expression="smug" cycle={(f / 30) % 1} />
+          </g>
+          </g>
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/parts/Calendar.tsx src/episodes/ep01/scenes/parts/Calendar.tsx
--- docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/parts/Calendar.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/parts/Calendar.tsx	2026-12-07 11:04:02
@@ -0,0 +1,56 @@
+import React from "react";
+import { bodyFont, titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+
+export type CalPage = { month: string; day: number };
+
+/** The campaign's days: 2 Nov 1932 to 10 Dec 1932. */
+export const CAMPAIGN_DAYS: CalPage[] = [
+  ...Array.from({ length: 29 }, (_, i) => ({ month: "NOV 1932", day: i + 2 })),
+  ...Array.from({ length: 10 }, (_, i) => ({ month: "DEC 1932", day: i + 1 })),
+];
+
+const Page: React.FC<{ p: CalPage; w: number; h: number }> = ({ p, w, h }) => (
+  <g>
+    <rect x={0} y={0} width={w} height={h} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+    <rect x={0} y={0} width={w} height={62} fill={ink.brick} stroke={ink.outline} strokeWidth={6} />
+    <text x={w / 2} y={46} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={38} letterSpacing={3} fill={ink.paper}>
+      {p.month}
+    </text>
+    <text x={w / 2} y={h - 30} textAnchor="middle" fontFamily={titleFont} fontSize={h - 120} fill={ink.navy}>
+      {p.day}
+    </text>
+  </g>
+);
+
+/**
+ * A wall calendar block whose pages tear off and flip away. `index` is the (fractional)
+ * page being torn: page floor(index) is mid-flip with progress frac(index); the next one sits under it.
+ * Top-left corner at (x, y).
+ */
+export const FlipCalendar: React.FC<{ x: number; y: number; index: number; w?: number; h?: number }> = ({ x, y, index, w = 260, h = 270 }) => {
+  const last = CAMPAIGN_DAYS.length - 1;
+  const i = Math.max(0, Math.min(last, Math.floor(index)));
+  const t = i >= last ? 0 : index - i;
+  const cur = CAMPAIGN_DAYS[i];
+  const next = CAMPAIGN_DAYS[Math.min(last, i + 1)];
+  // the torn page swings up over the binding and falls off to the left
+  const sy = Math.cos(t * Math.PI);
+  return (
+    <g transform={`translate(${x},${y})`}>
+      <rect x={10} y={14} width={w} height={h} fill={ink.outline} />
+      {/* page stack edge */}
+      <rect x={4} y={6} width={w} height={h} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
+      <Page p={t > 0 ? next : cur} w={w} h={h} />
+      {t > 0 && (
+        <g transform={`translate(${-t * 24},${-t * 8}) rotate(${-t * 8}) scale(1,${sy})`} opacity={1 - t * 0.6}>
+          {sy > 0 ? <Page p={cur} w={w} h={h} /> : <rect x={0} y={0} width={w} height={h} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />}
+        </g>
+      )}
+      {/* binding rings */}
+      {[0.25, 0.5, 0.75].map((k) => (
+        <rect key={k} x={w * k - 8} y={-18} width={16} height={36} rx={8} fill={ink.navy2} stroke={ink.outline} strokeWidth={5} />
+      ))}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/parts/GunnerRig.tsx src/episodes/ep01/scenes/parts/GunnerRig.tsx
--- docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/parts/GunnerRig.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/parts/GunnerRig.tsx	2026-12-07 10:59:43
@@ -0,0 +1,65 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { ink } from "../../../../kit/palette";
+import { LewisGun, LEWIS_PIVOT_H } from "../../../../kit/figures/LewisGun";
+import { Soldier, SoldierExpression, SoldierPose } from "../../../../kit/figures/Soldier";
+import { TRUCK_BED } from "../../../../kit/figures/Truck";
+import { Dust } from "./Backdrop";
+
+/** Truck-local gun placement (same spot as the Truck's built-in gun). */
+const GUN = { x: -180, y: -236, s: 0.7 };
+
+/** Truck-local muzzle point for a barrel angle (deg, 0 = forward/right in truck-local space). */
+export const gunMuzzle = (angleDeg: number, along = 1): [number, number] => {
+  const a = (angleDeg * Math.PI) / 180;
+  const len = 192 * GUN.s * along;
+  return [GUN.x + Math.cos(a) * len, GUN.y - LEWIS_PIVOT_H * GUN.s - Math.sin(a) * len];
+};
+
+/**
+ * Crew for the Truck's bed (truck-local coordinates, drawn as if facing right): the gunner
+ * plus a Lewis gun whose angle we control, so jolts can knock it up at the empty sky.
+ * `puffs` are frames when a smoke puff left the muzzle; `popAt` flashes a starburst behind the gun.
+ */
+export const GunnerRig: React.FC<{
+  f: number;
+  pose: SoldierPose;
+  expression: SoldierExpression;
+  flip?: boolean;
+  gunAngle: number;
+  puffs?: number[];
+  popAt?: number;
+}> = ({ f, pose, expression, flip, gunAngle, puffs = [], popAt }) => {
+  const flash = popAt === undefined ? 0 : interpolate(f - popAt, [0, 3, 12], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const star: string[] = [];
+  for (let i = 0; i < 16; i++) {
+    const a = (i / 16) * Math.PI * 2;
+    const r = i % 2 ? 60 : 130;
+    star.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
+  }
+  const [px, py] = gunMuzzle(gunAngle, 0.35);
+  return (
+    <g>
+      {flash > 0.01 && (
+        <g transform={`translate(${px},${py}) scale(${0.6 + flash * 0.8})`} opacity={flash}>
+          <path d={`M${star.join(" L")}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
+        </g>
+      )}
+      <Soldier
+        x={TRUCK_BED.gunnerX}
+        y={TRUCK_BED.floorY}
+        scale={0.62}
+        facing={flip ? "right" : "left"}
+        pose={pose}
+        expression={expression}
+        hat="slouch"
+      />
+      <LewisGun x={GUN.x} y={GUN.y} scale={GUN.s} angleDeg={gunAngle} />
+      {puffs.map((t, i) => {
+        const age = (f - t) / 14;
+        const [mx, my] = gunMuzzle(gunAngle, 1.15 + age * 0.9);
+        return <Dust key={i} x={mx} y={my - age * 20} r={16 + age * 22} opacity={1 - age} />;
+      })}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/parts/Telegram.tsx src/episodes/ep01/scenes/parts/Telegram.tsx
--- docs/superpowers/sdd/snap/base5/src/episodes/ep01/scenes/parts/Telegram.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/parts/Telegram.tsx	2026-12-07 11:01:22
@@ -0,0 +1,50 @@
+import React from "react";
+import { bodyFont, titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+
+export const SLIP_W = 780;
+export const SLIP_H = 290;
+
+/**
+ * A 1930s telegram slip, centred at (0, 0) of its group: brick "TELEGRAM" header with the
+ * year, a "TO:" line and a pasted-strip message in capitals.
+ */
+export const TelegramSlip: React.FC<{ year: string; to: string; message: string }> = ({ year, to, message }) => {
+  const x0 = -SLIP_W / 2;
+  const y0 = -SLIP_H / 2;
+  return (
+    <g>
+      <rect x={x0 + 12} y={y0 + 14} width={SLIP_W} height={SLIP_H} fill={ink.outline} />
+      <rect x={x0} y={y0} width={SLIP_W} height={SLIP_H} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
+      <rect x={x0} y={y0} width={SLIP_W} height={SLIP_H} fill="url(#ht-mustard)" opacity={0.25} />
+      {/* header */}
+      <rect x={x0} y={y0} width={SLIP_W} height={78} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
+      <text x={x0 + 32} y={y0 + 62} fontFamily={titleFont} fontSize={62} letterSpacing={4} fill={ink.paper}>
+        TELEGRAM
+      </text>
+      <text x={x0 + SLIP_W - 32} y={y0 + 56} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={40} letterSpacing={3} fill={ink.mustard}>
+        {year}
+      </text>
+      <text x={x0 + 32} y={y0 + 130} fontFamily={bodyFont} fontWeight={500} fontSize={30} letterSpacing={2} fill={ink.navy}>
+        {to}
+      </text>
+      <path d={`M${x0 + 32},${y0 + 146} L${x0 + SLIP_W - 32},${y0 + 146}`} stroke={ink.navy} strokeWidth={3} strokeDasharray="10 8" />
+      {/* the pasted ticker-tape message strip */}
+      <rect x={x0 + 28} y={y0 + 172} width={SLIP_W - 56} height={70} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
+      <text
+        x={0}
+        y={y0 + 224}
+        textAnchor="middle"
+        fontFamily={bodyFont}
+        fontWeight={700}
+        fontSize={42}
+        letterSpacing={2}
+        fill={ink.outline}
+        textLength={SLIP_W - 100}
+        lengthAdjust="spacingAndGlyphs"
+      >
+        {message}
+      </text>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base5/src/episodes/ep01/timeline.ts src/episodes/ep01/timeline.ts
--- docs/superpowers/sdd/snap/base5/src/episodes/ep01/timeline.ts	2026-12-07 10:56:16
+++ src/episodes/ep01/timeline.ts	2026-12-07 10:57:21
@@ -71,6 +71,32 @@
     [0, 1.473],
     [1.717, 5.61],
   ],
+  // Beats 6-10: same measurement, e.g.
+  //   ffmpeg -i public/ep01/vo/06.wav -af silencedetect=noise=-35dB:d=0.18 -f null -
+  // One segment per caption phrase. If the VO is regenerated these MUST be re-measured,
+  // or the captions drift off George's pauses.
+  6: [
+    [0, 2.068], // So they put a gun on a truck.
+    [2.665, 5.168], // The emus could run fifty kilometres an hour,
+    [5.429, 6.71], // over bumpy fields.
+    [7.212, 7.72], // The truck…
+    [8.132, 8.66], // could not.
+  ],
+  7: [[0, 3.742]],
+  8: [
+    [0, 1.241], // After about a month,
+    [1.506, 3.537], // the army packed up and went home. (a 0.2 s breath at 2.55 s is inside this phrase)
+  ],
+  9: [
+    [0, 1.819], // Farmers asked for help again.
+    [2.283, 3.254], // Several times.
+    [3.814, 5.09], // The army said no.
+  ],
+  10: [
+    [0, 0.817], // The emus?
+    [1.247, 2.01], // Still there.
+    [2.426, 3.376], // Undefeated.
+  ],
 };
 
 /** Beat-local frame where voiced segment i of beat n starts. */
