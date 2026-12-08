```diff
diff --color -ruN docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/Ep07.tsx src/episodes/ep07/Ep07.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/Ep07.tsx	2026-12-07 17:08:21
+++ src/episodes/ep07/Ep07.tsx	2026-12-07 17:14:54
@@ -10,7 +10,11 @@
 import { Beat04Burst } from "./scenes/Beat04Burst";
 import { Beat05Wave } from "./scenes/Beat05Wave";
 import { Beat06Houses } from "./scenes/Beat06Houses";
-import { placeholderBeat } from "./scenes/parts/Placeholder";
+import { Beat07Toll } from "./scenes/Beat07Toll";
+import { Beat08Myth } from "./scenes/Beat08Myth";
+import { Beat09Inquest } from "./scenes/Beat09Inquest";
+import { Beat10Refund } from "./scenes/Beat10Refund";
+import { Beat11Today } from "./scenes/Beat11Today";
 
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
@@ -19,11 +23,11 @@
   4: Beat04Burst,
   5: Beat05Wave,
   6: Beat06Houses,
-  7: placeholderBeat(7),
-  8: placeholderBeat(8),
-  9: placeholderBeat(9),
-  10: placeholderBeat(10),
-  11: placeholderBeat(11),
+  7: Beat07Toll,
+  8: Beat08Myth,
+  9: Beat09Inquest,
+  10: Beat10Refund,
+  11: Beat11Today,
 };
 
 const SFX_VOLUME = 0.6;
diff --color -ruN docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat07Toll.tsx src/episodes/ep07/scenes/Beat07Toll.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat07Toll.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat07Toll.tsx	2026-12-07 17:16:33
@@ -0,0 +1,57 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { GeorgianHouse } from "../../../kit/figures/Georgian";
+import { BeatProps, ramp, smooth } from "../timeline";
+import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { FarRooftops, LondonSky, PorterSheet } from "./parts/London";
+import { TollCard } from "./parts/Aftermath";
+
+const HORIZON = 1060;
+const STREET = 1290;
+/** Ankle-deep: the still porter only just covers the doorsteps. */
+const LEVEL = 34;
+
+/**
+ * Beat 7: "Eight people lost their lives."
+ * Quiet. The lane after the flood, empty and still, lying ankle-deep in dark porter; where two
+ * houses stood there is a low heap of rubble. A plain paper card states the toll. No figures, no
+ * stamp, no slam, no SFX: the scene rises out of dark, the card fades in and out, and the only
+ * motion is a very slow push and the foam drifting on the surface.
+ */
+export const Beat07Toll: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const rise = 1 - smooth(ramp(f, 0, 22)); // fade up from dark
+  const cardIn = smooth(ramp(f, 8, 40));
+  const cardOut = 1 - smooth(ramp(f, d - 30, d - 6));
+  const card = Math.min(cardIn, cardOut);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={d} origin={[475, 1180]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <LondonSky horizon={HORIZON} />
+          <FarRooftops y={HORIZON} spireX={640} seed={71} />
+          <Cobbles y={HORIZON} seed={77} />
+          <GeorgianHouse x={95} y={STREET + 10} scale={1.3} variant={0} />
+          {/* where the two houses stood: one low heap of rubble */}
+          <GeorgianHouse x={430} y={STREET + 12} scale={1.15} variant={2} collapse={1} />
+          <GeorgianHouse x={610} y={STREET + 12} scale={1.15} variant={1} collapse={1} />
+          <GeorgianHouse x={900} y={STREET + 10} scale={1.3} variant={1} />
+          <PorterSheet x0={-60} x1={1140} y={STREET + 220} level={LEVEL + 220} phase={f / 900} />
+          {/* a quiet, grey wash over everything: no hard contrast in this beat */}
+          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} opacity={0.18} />
+        </Layer>
+      </PushIn>
+      {card > 0.01 && (
+        <Layer style={{ opacity: card }}>
+          <TollCard x={475} y={360} text="8 LIVES LOST" />
+        </Layer>
+      )}
+      {rise > 0.01 && <AbsoluteFill style={{ backgroundColor: ink.outline, opacity: rise }} />}
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat08Myth.tsx src/episodes/ep07/scenes/Beat08Myth.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat08Myth.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat08Myth.tsx	2026-12-07 17:17:56
@@ -0,0 +1,101 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { GeorgianHouse } from "../../../kit/figures/Georgian";
+import { Londoner, LondonerPose, LondonerVariant } from "../../../kit/figures/Londoner";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { FarRooftops, PorterSheet } from "./parts/London";
+import { MythTag, PrintDefs, PrintMount, PrintRule, PrintTitle, Tankard } from "./parts/Aftermath";
+
+/** The image area of the old print (screen px). */
+const P = { x0: 150, y0: 380, x1: 800, y1: 1100 };
+const BACK = 790; // the far pavement / house line inside the print
+const GUTTER = 1000; // bottom of the porter in the gutter
+const FAR = 958; // feet of the row standing at the far kerb
+const FRONT = 1096;
+
+/** Figures in the print: [x, foot y, scale, variant, pose, facing, tankard?]. */
+const CROWD: [number, number, number, LondonerVariant, LondonerPose, 1 | -1, boolean][] = [
+  [215, FAR, 0.78, "man", "stand", 1, true],
+  [395, FAR + 2, 0.78, "woman", "point", 1, false],
+  [580, FAR, 0.78, "worker", "stand", -1, true],
+  [745, FAR + 2, 0.78, "man", "stand", -1, true],
+  [300, FRONT, 0.92, "worker", "stand", 1, true],
+  [670, FRONT + 2, 0.92, "woman", "stand", -1, false],
+];
+
+/** Where a standing Londoner's front fist sits, figure-local (see Londoner `hang`). */
+const FIST: [number, number] = [26, -148];
+
+/**
+ * Beat 8: "Later stories claimed crowds drank from the gutters. Historians say there's little proof."
+ * An old print hangs on a plain wall: a faded, brown-grey engraving of a St Giles street with people
+ * standing at a gutter of porter, tankards in hand. It is framed as a later telling, not celebrated.
+ * On "Historians say there's little proof." a paper "MYTH?" tag swings in on its pin and the image
+ * pales; at the end the whole print fades away. Only the wind (from the timeline) under it; no SFX.
+ */
+export const Beat08Myth: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const doubt = segLocal(8, 1); // "Historians say there's little proof."
+  const printIn = smooth(ramp(f, 0, 16));
+  const printOut = 1 - smooth(ramp(f, d - 36, d - 6));
+  const print = Math.min(printIn, printOut);
+  const tag = ramp(f, doubt - 4, doubt + 32);
+  const pale = 0.3 + 0.3 * smooth(ramp(f, doubt, doubt + 50));
+  return (
+    <Paper>
+      <PushIn frame={f} duration={d} origin={[475, 760]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <PrintDefs />
+          {/* a plain plaster wall */}
+          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-khaki)" opacity={0.3} />
+          <rect x={0} y={0} width={1080} height={300} fill="url(#ht-navy)" opacity={0.12} />
+          <g opacity={print}>
+            <PrintMount x0={P.x0} y0={P.y0} x1={P.x1} y1={P.y1} pad={56} />
+            <defs>
+              <clipPath id="ep07-print-clip">
+                <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} />
+              </clipPath>
+            </defs>
+            <g clipPath="url(#ep07-print-clip)">
+              <g filter="url(#print-sepia)">
+                <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} fill={ink.paper} />
+                <FarRooftops y={BACK - 200} spireX={640} seed={83} />
+                <GeorgianHouse x={190} y={BACK} scale={0.9} variant={0} />
+                <GeorgianHouse x={390} y={BACK} scale={0.9} variant={1} />
+                <GeorgianHouse x={585} y={BACK} scale={0.9} variant={2} />
+                <GeorgianHouse x={785} y={BACK} scale={0.9} variant={0} />
+                <Cobbles y={BACK} seed={88} />
+                <PorterSheet x0={P.x0 - 20} x1={P.x1 + 20} y={GUTTER} level={34} phase={0.3} />
+                {CROWD.map(([x, y, s, v, pose, dir, mug], i) => (
+                  <g key={i}>
+                    <Londoner x={x} y={y} scale={s} variant={v} pose={pose} facing={dir} />
+                    {mug && <Tankard x={x + dir * FIST[0] * s} y={y + FIST[1] * s} s={s * 1.3} dir={dir} />}
+                  </g>
+                ))}
+              </g>
+              {/* engraver's hatch, foxing and age: the image pales as the doubt is voiced */}
+              <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} fill="url(#print-hatch)" opacity={0.12} />
+              <rect x={P.x0} y={P.y0} width={P.x1 - P.x0} height={P.y1 - P.y0} fill={ink.paper} opacity={pale} />
+              {[
+                [230, 470, 46],
+                [720, 560, 30],
+                [640, 1040, 38],
+              ].map(([cx, cy, r], i) => (
+                <circle key={i} cx={cx} cy={cy} r={r} fill="url(#ht-khaki)" opacity={0.5} />
+              ))}
+            </g>
+            <PrintRule x0={P.x0} y0={P.y0} x1={P.x1} y1={P.y1} />
+            <PrintTitle x={(P.x0 + P.x1) / 2} y={P.y1 + 92} text="THE BEER FLOOD · ST GILES" />
+            <MythTag x={470} y={560} t={tag} f={f} />
+          </g>
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat09Inquest.tsx src/episodes/ep07/scenes/Beat09Inquest.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat09Inquest.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat09Inquest.tsx	2026-12-07 17:18:27
@@ -0,0 +1,60 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { BENCH_TOP, Judge, JudgeBench } from "../../../kit/figures/Courtroom";
+import { InquestDoc } from "../../../kit/figures/Ledger";
+import { Londoner } from "../../../kit/figures/Londoner";
+import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { CourtWall } from "../../ep04/scenes/parts/Court";
+import { JuryBox } from "./parts/Rooms";
+
+const DADO = 640;
+const FLOOR = 1010;
+const BENCH = { x: 640, s: 1.35 };
+const JURY = { top: 1190, bottom: 1500 };
+/** The verdict: from the bench desk, sliding forward to fill the lower frame above the caption. */
+const DOC_FROM = { x: 600, y: FLOOR - BENCH_TOP * BENCH.s + 12, s: 0.32 };
+const DOC_TO = { x: 590, y: 1330, s: 1.95 };
+
+/**
+ * Beat 9: "An inquest called it an act of God. Nobody was to blame."
+ * The coroner's inquest: the judge at his bench, three plain jurors in the box. On the gavel sfx
+ * the gavel falls; the verdict sheet slides forward off the bench and fills the frame, and
+ * "ACT OF GOD" is stamped across it on the stamp sfx. Told straight: no gags, no faces pulled.
+ */
+export const Beat09Inquest: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const gavelAt = sfxLocal(9, "gavel", 64);
+  const stampAt = sfxLocal(9, "stamp", 75);
+  const gavel = ramp(f, gavelAt - 7, gavelAt);
+  const slide = smooth(ramp(f, gavelAt - 2, stampAt - 1));
+  const stamp = ramp(f, stampAt - 1, stampAt + 4);
+  const shake = [jolt(f, gavelAt, 8, 10), jolt(f, stampAt, 10, 10)].reduce((a, b) => [a[0] + b[0], a[1] + b[1]]);
+  const z = interpolate(f, [0, d], [1.04, 1.0]);
+  const doc = {
+    x: interpolate(slide, [0, 1], [DOC_FROM.x, DOC_TO.x]),
+    y: interpolate(slide, [0, 1], [DOC_FROM.y, DOC_TO.y]),
+    s: interpolate(slide, [0, 1], [DOC_FROM.s, DOC_TO.s]),
+  };
+  const t = `translate(${shake[0]},${shake[1]}) translate(475,700) scale(${z}) translate(-475,-700)`;
+  return (
+    <Paper>
+      <Layer>
+        <HalftoneDefs />
+        <SkyDefs />
+        <g transform={t}>
+          <CourtWall dado={DADO} floor={FLOOR} />
+          <JudgeBench x={BENCH.x} y={FLOOR} scale={BENCH.s} />
+          <Judge x={BENCH.x} y={FLOOR - BENCH_TOP * BENCH.s} scale={BENCH.s} gavel={gavel} facing="left" />
+          {/* the jurors, standing in their box, faced toward the bench */}
+          <Londoner x={90} y={JURY.top + 112} scale={1} variant="man" pose="stand" facing="right" />
+          <Londoner x={225} y={JURY.top + 122} scale={1} variant="worker" pose="stand" facing="right" />
+          <Londoner x={355} y={JURY.top + 112} scale={1} variant="man" pose="stand" facing="right" />
+          <JuryBox x0={-30} x1={440} top={JURY.top} bottom={JURY.bottom} />
+          {slide > 0 && <InquestDoc x={doc.x} y={doc.y} scale={doc.s} stamp stampProgress={stamp} />}
+        </g>
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat10Refund.tsx src/episodes/ep07/scenes/Beat10Refund.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat10Refund.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat10Refund.tsx	2026-12-07 17:21:41
@@ -0,0 +1,55 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Londoner } from "../../../kit/figures/Londoner";
+import { CoinPouch, LedgerPage } from "../../../kit/figures/Ledger";
+import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
+import { jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { ClerkArm, CountingRoom, Desk } from "./parts/Rooms";
+
+const DADO = 1060;
+const DESK = { x0: -40, x1: 1120, top: 1150, bottom: 1520 };
+const OWNER = { x: 250, y: 1300, s: 1.75 };
+const LEDGER = { x: 610, s: 1.5 };
+const POUCH = { x: 840, s: 1.15 };
+
+/**
+ * Beat 10: "And the brewery even got its beer tax refunded."
+ * The brewery's counting house, its chimney smoking beyond the window. The owner stands at his
+ * desk; an excise ledger page slides across to him, "DUTY REFUNDED" is stamped on it (stamp sfx),
+ * and a clerk's hand pushes a small purse of coin over the desk. He gives a small nod. Dry, not
+ * gloating: his face stays neutral. He is drawn in 1814 dress (Londoner "man": top hat, tailcoat).
+ */
+export const Beat10Refund: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const stampAt = sfxLocal(10, "stamp", 63);
+  const ledgerIn = smooth(ramp(f, 4, 22));
+  const ledgerX = interpolate(ledgerIn, [0, 1], [1320, LEDGER.x]);
+  const stamp = ramp(f, stampAt - 1, stampAt + 4);
+  const pouchAt = stampAt + 4;
+  const pouchIn = smooth(ramp(f, pouchAt, pouchAt + 12));
+  const armOut = smooth(ramp(f, pouchAt + 13, pouchAt + 23));
+  const pouchX = interpolate(pouchIn, [0, 1], [1260, POUCH.x]);
+  // a small, courteous bow once the purse lands: tilt forward about his feet and back
+  const nod = Math.sin(Math.PI * ramp(f, pouchAt + 13, pouchAt + 27)) * 4;
+  const shake = jolt(f, stampAt, 9, 10);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={d} origin={[475, 1000]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <CountingRoom dado={DADO} win={{ x0: 560, x1: 900, top: 250, sill: 720 }} f={f} />
+          <g transform={`rotate(${nod} ${OWNER.x} ${OWNER.y})`}>
+            <Londoner x={OWNER.x} y={OWNER.y} scale={OWNER.s} variant="man" pose="stand" facing="right" />
+          </g>
+          <Desk x0={DESK.x0} x1={DESK.x1} top={DESK.top} bottom={DESK.bottom} />
+          {/* the excise page stands on the desk, propped for him to read */}
+          <LedgerPage x={ledgerX} y={DESK.top + 4} scale={LEDGER.s} stamp stampProgress={stamp} />
+          {pouchIn > 0 && <CoinPouch x={pouchX} y={DESK.top + 8} scale={POUCH.s} />}
+          {pouchIn > 0 && armOut < 1 && <ClerkArm hx={pouchX + 60 + 400 * armOut} hy={DESK.top - 60} />}
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat11Today.tsx src/episodes/ep07/scenes/Beat11Today.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat11Today.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat11Today.tsx	2026-12-07 17:17:11
@@ -0,0 +1,60 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { Plaque, TheatreFacade } from "../../../kit/figures/Georgian";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { Layer, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { EveningSky, ModernBlock, Passerby, Pavement, StreetLamp } from "./parts/Today";
+
+const STREET = 1262;
+const THEATRE = { x: 585, s: 1.05 };
+const PLAQUE = { x: 150, y: 1040, s: 1.4 };
+/** Push-in on "Few who pass by…": about the plaque's side, so the marquee type stays left of x 950. */
+const ZOOM = { to: 1.12, o: [170, 1000] as [number, number] };
+
+/** Passers-by: [start x, foot y, height, speed px/f, coat, bag?, long coat?, phase offset]. */
+const WALKERS: [number, number, number, number, string, boolean, boolean, number][] = [
+  [-40, STREET + 30, 128, 1.25, ink.navy2, false, true, 0],
+  [380, STREET + 26, 120, -1.1, ink.brick, true, false, 0.4],
+  [820, STREET + 34, 132, -1.3, ink.khaki, false, true, 0.7],
+  [160, STREET + 62, 146, 1.05, ink.brick, false, false, 0.2],
+  [1000, STREET + 66, 150, -1.2, ink.navy, true, true, 0.55],
+];
+
+/**
+ * Beat 11: "Today, a theatre stands where the brewery was. Few who pass by know what happened here."
+ * Evening on the same spot now: a generic theatre front (no real name or logo) whose marquee bulbs
+ * light in a chase, plain modern blocks either side, a street lamp. Tiny passers-by stroll past in
+ * both directions without looking up. On "Few who pass by…" the camera eases toward the small
+ * round plaque on the neighbouring wall, and a glint crosses it.
+ */
+export const Beat11Today: React.FC<BeatProps> = ({ beatFrame: f }) => {
+  const few = segLocal(11, 2); // "Few who pass by know what happened here."
+  const lights = ramp(f, 4, 44);
+  const push = smooth(ramp(f, few - 10, few + 60));
+  const z = interpolate(push, [0, 1], [1, ZOOM.to]);
+  const glint = ramp(f, few + 24, few + 58);
+  const cam = `translate(${ZOOM.o[0]},${ZOOM.o[1]}) scale(${z}) translate(${-ZOOM.o[0]},${-ZOOM.o[1]})`;
+  return (
+    <Paper>
+      <Layer>
+        <HalftoneDefs />
+        <SkyDefs />
+        <g transform={cam}>
+          <EveningSky horizon={STREET} />
+          <ModernBlock x0={-60} x1={262} top={560} y={STREET} fill={ink.brick} seed={5} />
+          <ModernBlock x0={850} x1={1140} top={640} y={STREET} fill={ink.navy2} seed={9} />
+          <TheatreFacade x={THEATRE.x} y={STREET} scale={THEATRE.s} lights={lights} />
+          <Plaque x={PLAQUE.x} y={PLAQUE.y} scale={PLAQUE.s} glint={glint} />
+          <Pavement y={STREET} />
+          <StreetLamp x={965} y={STREET + 40} h={520} />
+          {WALKERS.map(([x0, y, h, v, coat, bag, long, ph], i) => (
+            <Passerby key={i} x={x0 + v * f} y={y} h={h} phase={(f / 34 + ph) % 1} dir={v > 0 ? 1 : -1} coat={coat} bag={bag} long={long} />
+          ))}
+        </g>
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/parts/Aftermath.tsx src/episodes/ep07/scenes/parts/Aftermath.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/parts/Aftermath.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/parts/Aftermath.tsx	2026-12-07 17:17:56
@@ -0,0 +1,115 @@
+import React from "react";
+import { bodyFont, titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+
+/**
+ * Ep07 aftermath pieces: the plain toll card (beat 7), and the "old print" of the gutter myth
+ * (beat 8): a tritone print filter in ink colours only, an engraver's hatch, a print mount, a
+ * small tankard, and the paper "MYTH?" tag.
+ */
+
+/** A plain paper card with one line of type, centred on (x, y). No stamp, no ornament. */
+export const TollCard: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
+  <g transform={`translate(${x},${y})`}>
+    <rect x={-350 + 10} y={-110 + 12} width={700} height={220} fill={ink.outline} opacity={0.85} />
+    <rect x={-350} y={-110} width={700} height={220} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+    <rect x={-330} y={-90} width={660} height={180} fill="none" stroke={ink.outline} strokeWidth={2} opacity={0.5} />
+    <text x={0} y={34} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={96} letterSpacing={4} fill={ink.outline}>
+      {text}
+    </text>
+  </g>
+);
+
+/**
+ * `#print-sepia`: maps luminance onto a tritone of the episode inks (outline → khaki → paper), so
+ * a full-colour group turns into a faded brown-grey old print without leaving the palette.
+ */
+export const PrintDefs: React.FC = () => (
+  <defs>
+    <filter id="print-sepia" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
+      <feColorMatrix type="matrix" values="0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0 0 0 1 0" />
+      <feComponentTransfer>
+        <feFuncR type="table" tableValues="0.098 0.604 0.949" />
+        <feFuncG type="table" tableValues="0.082 0.561 0.902" />
+        <feFuncB type="table" tableValues="0.102 0.337 0.784" />
+      </feComponentTransfer>
+    </filter>
+    <pattern id="print-hatch" width={9} height={9} patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
+      <path d="M0,4.5 L9,4.5" stroke={ink.outline} strokeWidth={1.4} />
+    </pattern>
+  </defs>
+);
+
+/** The print's mount: a paper card with a drop shadow, a plate-mark and a double rule round the image. */
+export const PrintMount: React.FC<{ x0: number; y0: number; x1: number; y1: number; pad: number }> = ({ x0, y0, x1, y1, pad }) => {
+  const w = x1 - x0;
+  const h = y1 - y0;
+  return (
+    <g>
+      <rect x={x0 - pad + 14} y={y0 - pad + 16} width={w + 2 * pad} height={h + 2 * pad + 70} fill={ink.outline} opacity={0.75} />
+      <rect x={x0 - pad} y={y0 - pad} width={w + 2 * pad} height={h + 2 * pad + 70} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+      <rect x={x0 - pad} y={y0 - pad} width={w + 2 * pad} height={h + 2 * pad + 70} fill="url(#ht-khaki)" opacity={0.25} />
+      {/* plate-mark pressed into the paper */}
+      <rect x={x0 - 14} y={y0 - 14} width={w + 28} height={h + 28} fill="none" stroke={ink.khaki} strokeWidth={3} opacity={0.8} />
+    </g>
+  );
+};
+
+/** The double rule drawn over the image's edge (drawn after the image). */
+export const PrintRule: React.FC<{ x0: number; y0: number; x1: number; y1: number }> = ({ x0, y0, x1, y1 }) => (
+  <g fill="none" stroke={ink.outline}>
+    <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} strokeWidth={5} />
+    <rect x={x0 - 8} y={y0 - 8} width={x1 - x0 + 16} height={y1 - y0 + 16} strokeWidth={1.6} opacity={0.7} />
+  </g>
+);
+
+/** A small engraved title under the image, in the print's margin. */
+export const PrintTitle: React.FC<{ x: number; y: number; text: string }> = ({ x, y, text }) => (
+  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={500} fontSize={30} letterSpacing={6} fill={ink.outline} opacity={0.75}>
+    {text}
+  </text>
+);
+
+/**
+ * A small wooden tankard hanging from a hand at (x, y) (the handle in the fist), `s` = scale of the
+ * figure holding it; `dir` = the figure's facing. About 36 × 42 units at s = 1.
+ */
+export const Tankard: React.FC<{ x: number; y: number; s: number; dir?: 1 | -1 }> = ({ x, y, s, dir = 1 }) => (
+  <g transform={`translate(${x},${y}) scale(${s * dir},${s})`}>
+    {/* held side-on by its handle: the loop in the fist, the body just in front of the hand */}
+    <path d="M8,-10 Q-10,4 8,18" fill="none" stroke={ink.outline} strokeWidth={10} strokeLinecap="round" />
+    <path d="M8,-10 Q-10,4 8,18" fill="none" stroke={ink.khaki} strokeWidth={4} strokeLinecap="round" />
+    <path d="M6,-16 L36,-16 L35,26 L7,26 Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+    <path d="M7,-6 L35,-6 M7,16 L35,16" stroke={ink.navy} strokeWidth={4} />
+    <path d="M3,-16 L39,-16" stroke={ink.outline} strokeWidth={6} strokeLinecap="round" />
+  </g>
+);
+
+/**
+ * The paper tag that reads "MYTH?": a luggage-tag card hanging by a short string from a pin at
+ * (x, y), its eyelet end up. `t` 0..1 = how far it has swung in and settled (0 = hidden),
+ * `f` for a faint sway. The card hangs down-right at about 24 degrees once settled.
+ */
+export const MythTag: React.FC<{ x: number; y: number; t: number; f: number; text?: string }> = ({ x, y, t, f, text = "MYTH?" }) => {
+  if (t <= 0) return null;
+  // a damped swing that settles at the hanging angle
+  const k = 1 - t;
+  const swing = 24 - 50 * k * Math.cos(k * 6) + Math.sin(f / 22) * 1.2;
+  const W = 340;
+  const H = 150;
+  const L = 40; // string length to the eyelet
+  const card = `M${L},${-H / 2 + 34} L${L + 34},${-H / 2} L${L + W},${-H / 2} L${L + W},${H / 2} L${L + 34},${H / 2} L${L},${H / 2 - 34} Z`;
+  return (
+    <g transform={`translate(${x},${y}) rotate(${swing})`} opacity={Math.min(1, t * 3)}>
+      <path d={`M0,0 L${L + 26},0`} stroke={ink.outline} strokeWidth={4} />
+      <path d={card} fill={ink.outline} transform="translate(8,9)" opacity={0.85} />
+      <path d={card} fill={ink.paper} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+      <path d={card} fill="url(#ht-khaki)" opacity={0.2} />
+      <circle cx={L + 26} cy={0} r={11} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
+      <text x={L + 52 + (W - 52) / 2} y={30} textAnchor="middle" fontFamily={titleFont} fontSize={84} letterSpacing={4} fill={ink.brick}>
+        {text}
+      </text>
+      <circle r={10} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/parts/Placeholder.tsx src/episodes/ep07/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/parts/Placeholder.tsx	2026-12-07 17:08:21
+++ src/episodes/ep07/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
@@ -1,23 +0,0 @@
-import React from "react";
-import { Paper } from "../../../../kit/Paper";
-import { titleFont } from "../../../../kit/fonts";
-import { ink } from "../../../../kit/palette";
-import { BeatProps } from "../../timeline";
-
-/** Stand-in for a beat that is not built yet (beats 7–11 until Task 4). */
-export const placeholderBeat = (n: number): React.FC<BeatProps> => {
-  const P: React.FC<BeatProps> = () => (
-    <Paper>
-      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
-        <text x={475} y={900} textAnchor="middle" fontFamily={titleFont} fontSize={140} fill={ink.navy}>
-          BEAT {n}
-        </text>
-        <text x={475} y={1010} textAnchor="middle" fontFamily={titleFont} fontSize={60} fill={ink.brick}>
-          PLACEHOLDER
-        </text>
-      </svg>
-    </Paper>
-  );
-  P.displayName = `Beat${String(n).padStart(2, "0")}Placeholder`;
-  return P;
-};
diff --color -ruN docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/parts/Rooms.tsx src/episodes/ep07/scenes/parts/Rooms.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/parts/Rooms.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/parts/Rooms.tsx	2026-12-07 17:13:30
@@ -0,0 +1,103 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+import { W } from "../../../ep01/scenes/parts/Backdrop";
+import { FarRooftops, Smoke } from "./London";
+
+/**
+ * Ep07 interiors: the inquest's jury box (beat 9), and the brewery's counting house (beat 10):
+ * panelled wall, a window onto the brewery chimney, the owner's desk and a clerk's arm.
+ */
+
+/** A panelled wooden jury box front from x0 to x1, its rail at `top`, down to `bottom`. */
+export const JuryBox: React.FC<{ x0: number; x1: number; top: number; bottom: number }> = ({ x0, x1, top, bottom }) => {
+  const n = Math.max(1, Math.round((x1 - x0) / 150));
+  const pw = (x1 - x0) / n;
+  return (
+    <g>
+      <rect x={x0 + 10} y={top + 12} width={x1 - x0} height={bottom - top} fill={ink.outline} opacity={0.85} />
+      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
+      <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill="url(#ht-navy)" opacity={0.5} />
+      {Array.from({ length: n }).map((_, i) => (
+        <rect key={i} x={x0 + i * pw + 22} y={top + 50} width={pw - 44} height={bottom - top - 80} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.6} />
+      ))}
+      {/* the rail */}
+      <rect x={x0 - 14} y={top - 8} width={x1 - x0 + 28} height={28} rx={6} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+      <path d={`M${x0 - 4},${top} L${x1 + 4},${top}`} stroke={ink.mustard} strokeWidth={3} opacity={0.6} />
+    </g>
+  );
+};
+
+/**
+ * The counting house: a khaki-washed plaster wall over a navy dado, and one tall sash window
+ * (x0..x1, top..sill) looking out on the far rooftops and the brewery's smoking chimney.
+ */
+export const CountingRoom: React.FC<{ dado: number; win: { x0: number; x1: number; top: number; sill: number }; f: number }> = ({ dado, win, f }) => {
+  const { x0, x1, top, sill } = win;
+  const ww = x1 - x0;
+  const cx = (x0 + x1) / 2;
+  return (
+    <g>
+      <rect x={0} y={0} width={W} height={1920} fill={ink.paper} />
+      <rect x={0} y={0} width={W} height={1920} fill="url(#ht-khaki)" opacity={0.45} />
+      <rect x={0} y={0} width={W} height={260} fill="url(#ht-navy)" opacity={0.16} />
+      {/* window: the view, then the frame and glazing bars */}
+      <defs>
+        <clipPath id="ep07-counting-win">
+          <rect x={x0} y={top} width={ww} height={sill - top} />
+        </clipPath>
+      </defs>
+      <rect x={x0 + 12} y={top + 12} width={ww} height={sill - top} fill={ink.outline} opacity={0.85} />
+      <g clipPath="url(#ep07-counting-win)">
+        <rect x={x0} y={top} width={ww} height={sill - top} fill={ink.paper} />
+        <rect x={x0} y={top} width={ww} height={sill - top} fill="url(#ht-navy)" opacity={0.18} />
+        <FarRooftops y={sill + 20} spireX={x0 + ww * 0.25} seed={95} />
+        {/* the brewery chimney */}
+        <rect x={cx + 40} y={top + 120} width={46} height={sill - top} fill={ink.brick} stroke={ink.outline} strokeWidth={5} />
+        <rect x={cx + 40} y={top + 120} width={46} height={sill - top} fill="url(#ht-brick)" opacity={0.5} />
+        <rect x={cx + 34} y={top + 112} width={58} height={16} fill={ink.navy} stroke={ink.outline} strokeWidth={4} />
+        <Smoke x={cx + 63} y={top + 104} t={f} scale={0.9} />
+      </g>
+      <rect x={x0} y={top} width={ww} height={sill - top} fill="none" stroke={ink.outline} strokeWidth={14} />
+      <rect x={x0} y={top} width={ww} height={sill - top} fill="none" stroke={ink.paper} strokeWidth={5} />
+      <path
+        d={`M${cx},${top} L${cx},${sill} M${x0},${top + (sill - top) / 2} L${x1},${top + (sill - top) / 2} M${x0},${top + (sill - top) / 4} L${x1},${top + (sill - top) / 4} M${x0},${top + (3 * (sill - top)) / 4} L${x1},${top + (3 * (sill - top)) / 4}`}
+        stroke={ink.navy}
+        strokeWidth={7}
+      />
+      <rect x={x0 - 24} y={sill} width={ww + 48} height={24} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+      {/* dado */}
+      <rect x={0} y={dado} width={W} height={1920 - dado} fill={ink.navy} />
+      <rect x={0} y={dado} width={W} height={1920 - dado} fill="url(#ht-ink)" opacity={0.2} />
+      <path d={`M0,${dado} L${W},${dado}`} stroke={ink.outline} strokeWidth={10} />
+      <path d={`M0,${dado + 9} L${W},${dado + 9}`} stroke={ink.mustard} strokeWidth={3} opacity={0.6} />
+    </g>
+  );
+};
+
+/** The owner's broad desk seen from the front: a khaki-leather top edge and a panelled brick front. */
+export const Desk: React.FC<{ x0: number; x1: number; top: number; bottom: number }> = ({ x0, x1, top, bottom }) => (
+  <g>
+    <rect x={x0 + 12} y={top + 14} width={x1 - x0} height={bottom - top} fill={ink.outline} opacity={0.85} />
+    <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill={ink.brick} stroke={ink.outline} strokeWidth={7} />
+    <rect x={x0} y={top} width={x1 - x0} height={bottom - top} fill="url(#ht-navy)" opacity={0.45} />
+    {[0, 1, 2].map((i) => {
+      const pw = (x1 - x0 - 80) / 3;
+      return <rect key={i} x={x0 + 40 + i * pw + 14} y={top + 70} width={pw - 28} height={bottom - top - 110} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.55} />;
+    })}
+    <rect x={x0 - 20} y={top - 6} width={x1 - x0 + 40} height={40} rx={6} fill={ink.khaki} stroke={ink.outline} strokeWidth={7} />
+    <rect x={x0 - 20} y={top - 6} width={x1 - x0 + 40} height={40} rx={6} fill="url(#ht-navy)" opacity={0.25} />
+    <path d={`M${x0 - 10},${top + 2} L${x1 + 10},${top + 2}`} stroke={ink.paper} strokeWidth={3} opacity={0.5} />
+  </g>
+);
+
+/** A clerk's arm reaching in from the right edge, the hand at (hx, hy): navy sleeve, paper cuff. */
+export const ClerkArm: React.FC<{ hx: number; hy: number }> = ({ hx, hy }) => (
+  <g strokeLinecap="round" strokeLinejoin="round">
+    <path d={`M1200,${hy - 60} L${hx + 70},${hy - 6}`} stroke={ink.outline} strokeWidth={64} />
+    <path d={`M1200,${hy - 60} L${hx + 70},${hy - 6}`} stroke={ink.navy} strokeWidth={50} />
+    <path d={`M${hx + 86},${hy - 26} L${hx + 70},${hy + 14}`} stroke={ink.outline} strokeWidth={30} />
+    <path d={`M${hx + 86},${hy - 26} L${hx + 70},${hy + 14}`} stroke={ink.paper} strokeWidth={18} />
+    <ellipse cx={hx + 34} cy={hy} rx={40} ry={24} fill={ink.skin} stroke={ink.outline} strokeWidth={7} />
+    <path d={`M${hx + 10},${hy - 8} L${hx + 34},${hy - 8} M${hx + 8},${hy + 6} L${hx + 30},${hy + 6}`} stroke={ink.outline} strokeWidth={3} opacity={0.6} />
+  </g>
+);
diff --color -ruN docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/parts/Today.tsx src/episodes/ep07/scenes/parts/Today.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/parts/Today.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/parts/Today.tsx	2026-12-07 17:14:23
@@ -0,0 +1,113 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+import { rng, W, H } from "../../../ep01/scenes/parts/Backdrop";
+
+/**
+ * Ep07 present day (beat 11): an evening sky, plain modern street blocks with lit windows, a
+ * paved pavement, a street lamp, and tiny faceless passers-by in modern coats.
+ */
+
+/** Evening: navy overhead, a navy2 band, and a low mustard glow at the horizon; a few stars. */
+export const EveningSky: React.FC<{ horizon: number }> = ({ horizon }) => {
+  const r = rng(41);
+  return (
+    <g>
+      <rect x={0} y={0} width={W} height={horizon + 4} fill={ink.navy} />
+      <rect x={0} y={horizon - 640} width={W} height={640} fill={ink.navy2} opacity={0.9} />
+      <rect x={0} y={horizon - 640} width={W} height={180} fill="url(#ht-navy)" opacity={0.6} />
+      <rect x={0} y={horizon - 300} width={W} height={300} fill={ink.mustard} opacity={0.35} />
+      <rect x={0} y={horizon - 300} width={W} height={300} fill="url(#ht-mustard)" opacity={0.6} />
+      {Array.from({ length: 14 }).map((_, i) => (
+        <circle key={i} cx={40 + r() * 1000} cy={180 + r() * 420} r={2 + r() * 2.5} fill={ink.paper} opacity={0.75} />
+      ))}
+    </g>
+  );
+};
+
+/**
+ * A plain modern block from x0 to x1, top `top`, standing on `y`: flat brick or navy2 face with a
+ * grid of windows, some lit mustard (deterministic from `seed`).
+ */
+export const ModernBlock: React.FC<{ x0: number; x1: number; top: number; y: number; fill?: string; seed?: number }> = ({ x0, x1, top, y, fill = ink.brick, seed = 3 }) => {
+  const r = rng(seed);
+  const w = x1 - x0;
+  const cols = Math.max(1, Math.floor((w - 30) / 70));
+  const rows = Math.max(1, Math.floor((y - top - 200) / 90));
+  const gap = (w - cols * 40) / (cols + 1);
+  const wins: React.ReactNode[] = [];
+  for (let rr = 0; rr < rows; rr++)
+    for (let c = 0; c < cols; c++) {
+      const lit = r() < 0.45;
+      wins.push(
+        <rect key={`${rr}-${c}`} x={x0 + gap + c * (40 + gap)} y={top + 50 + rr * 90} width={40} height={56} fill={lit ? ink.mustard : ink.navy} stroke={ink.outline} strokeWidth={4} />,
+      );
+    }
+  return (
+    <g>
+      <rect x={x0 + 10} y={top + 10} width={w} height={y - top} fill={ink.outline} opacity={0.85} />
+      <rect x={x0} y={top} width={w} height={y - top} fill={fill} stroke={ink.outline} strokeWidth={7} />
+      <rect x={x0} y={top} width={w} height={y - top} fill="url(#ht-navy)" opacity={0.45} />
+      {wins}
+      {/* shop band at street level */}
+      <rect x={x0} y={y - 150} width={w} height={150} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+      <rect x={x0 + 20} y={y - 120} width={w - 40} height={120} fill={ink.mustard} opacity={0.55} stroke={ink.outline} strokeWidth={4} />
+    </g>
+  );
+};
+
+/** Paved pavement from `y` down: khaki flags with ink joints, a paper kerb line near the bottom. */
+export const Pavement: React.FC<{ y: number }> = ({ y }) => {
+  const d: string[] = [];
+  for (let k = 0, yy = y + 40; yy < H; k++, yy += 40 + k * 14) d.push(`M0,${yy} L${W},${yy}`);
+  for (let i = -6; i <= 12; i++) d.push(`M${475 + i * 90},${y} L${475 + i * 260},${H}`);
+  return (
+    <g>
+      <rect x={0} y={y} width={W} height={H - y} fill={ink.khaki} />
+      <rect x={0} y={y} width={W} height={H - y} fill="url(#ht-navy)" opacity={0.35} />
+      <path d={d.join(" ")} stroke={ink.outline} strokeWidth={3} opacity={0.45} />
+      <path d={`M0,${y} L${W},${y}`} stroke={ink.outline} strokeWidth={6} />
+    </g>
+  );
+};
+
+/** A plain modern street lamp: post from y up to y - h, a glowing head. */
+export const StreetLamp: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
+  <g>
+    <circle cx={x - 40} cy={y - h + 18} r={70} fill={ink.mustard} opacity={0.25} />
+    <path d={`M${x},${y} L${x},${y - h} Q${x},${y - h - 30} ${x - 40},${y - h - 30}`} fill="none" stroke={ink.outline} strokeWidth={16} strokeLinecap="round" />
+    <path d={`M${x},${y} L${x},${y - h} Q${x},${y - h - 30} ${x - 40},${y - h - 30}`} fill="none" stroke={ink.navy2} strokeWidth={7} strokeLinecap="round" />
+    <path d={`M${x - 70},${y - h - 30} L${x - 10},${y - h - 30} L${x - 20},${y - h - 8} L${x - 60},${y - h - 8} Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+  </g>
+);
+
+/**
+ * A tiny passer-by in a modern coat, seen side-on and faceless (a flat silhouette with one ink
+ * colour for the coat). Foot point (x, y); `h` = height in px; `phase` 0..1 = walk cycle.
+ */
+export const Passerby: React.FC<{ x: number; y: number; h: number; phase: number; dir: 1 | -1; coat: string; bag?: boolean; long?: boolean }> = ({
+  x,
+  y,
+  h,
+  phase,
+  dir,
+  coat,
+  bag = false,
+  long = false,
+}) => {
+  const s = h / 100;
+  const a = phase * Math.PI * 2;
+  const step = Math.sin(a) * 12;
+  const bob = -Math.abs(Math.cos(a)) * 1.5;
+  return (
+    <g transform={`translate(${x},${y + bob * s}) scale(${s * dir},${s})`} strokeLinecap="round" strokeLinejoin="round">
+      <path d={`M0,-46 L${step},0 M0,-46 L${-step},0`} stroke={ink.outline} strokeWidth={9} />
+      <path d={`M0,-46 L${step},0 M0,-46 L${-step},0`} stroke={ink.navy} strokeWidth={4.5} />
+      <path d={`M-10,-82 Q-12,-60 ${long ? -12 : -9},${long ? -30 : -42} L${long ? 12 : 9},${long ? -30 : -42} Q12,-60 10,-82 Z`} fill={coat} stroke={ink.outline} strokeWidth={4} />
+      <path d={`M2,-78 L${4 - step * 0.6},-50`} stroke={ink.outline} strokeWidth={8} />
+      <path d={`M2,-78 L${4 - step * 0.6},-50`} stroke={coat} strokeWidth={4} />
+      {bag && <rect x={2 - step * 0.6} y={-50} width={12} height={14} rx={2} fill={ink.brick} stroke={ink.outline} strokeWidth={3} />}
+      <circle cx={0} cy={-92} r={9} fill={ink.skin} stroke={ink.outline} strokeWidth={4} />
+      <path d="M-9,-95 Q-6,-104 2,-103 Q9,-102 9,-94 Z" fill={ink.outline} />
+    </g>
+  );
+};
```
