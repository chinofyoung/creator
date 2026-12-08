# Ep04 Task 1 review package (diff vs snap/base1)
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base1/src/KitSheetEp04.tsx src/KitSheetEp04.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/KitSheetEp04.tsx	1970-01-01 08:00:00
+++ src/KitSheetEp04.tsx	2026-12-08 08:38:48
@@ -0,0 +1,82 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import {
+  CoatHooks,
+  coatCentre,
+  Desk,
+  EmptySeaCliffs,
+  Grain,
+  HebridesMap,
+  INK,
+  KeepersKitchen,
+  LampAndVignette,
+  LighthouseBeamDusk,
+  LighthouseStorm,
+  MANILA,
+  MarkerCircle,
+  MarkerNote,
+  Print,
+  ReliefShipSeas,
+  SteamerDarkLight,
+  StencilTitle,
+  Typed,
+  WEST_LANDING_CREVICE,
+  WestLanding,
+} from "./kit";
+
+export const KIT04_W = 2160;
+export const KIT04_H = 3360;
+
+const SCENES: [string, React.ReactNode][] = [
+  ["LIGHTHOUSE STORM", <LighthouseStorm />],
+  ["HEBRIDES MAP · FLANNAN", <HebridesMap />],
+  ["HEBRIDES MAP · LEWIS", <HebridesMap highlight="lewis" />],
+  ["STEAMER DARK LIGHT", <SteamerDarkLight />],
+  ["RELIEF SHIP SEAS", <ReliefShipSeas />],
+  ["KEEPERS KITCHEN", <KeepersKitchen />],
+  ["COAT HOOKS · 0", <CoatHooks coats={0} />],
+  ["COAT HOOKS · 1", <CoatHooks coats={1} />],
+  ["COAT HOOKS · 3", <CoatHooks coats={3} />],
+  ["WEST LANDING", <WestLanding />],
+  ["EMPTY SEA CLIFFS", <EmptySeaCliffs />],
+  ["LIGHTHOUSE BEAM DUSK", <LighthouseBeamDusk drift={0.5} />],
+];
+
+const COLS = 3;
+const PW = 680;
+const PH = 540;
+const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });
+
+/** Ep04 (Flannan Isles) evidence art: every new scene, mid-states and two overlay-anchor checks. */
+export const KitSheetEp04: React.FC = () => {
+  const bw = 640;
+  const bh = (bw * 620) / 800;
+  const slot = (i: number) => ({ x: 50 + (i % COLS) * 710 + 20, y: 300 + Math.floor(i / COLS) * 600 + 10 });
+  const a = slot(12);
+  const b = slot(13);
+  const coat = coatCentre(2);
+  return (
+    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
+      <Desk cx={1080} cy={1700} w={KIT04_W} h={KIT04_H * 1.15} />
+      <StencilTitle lines={["CASE 04 · FLANNAN ISLES"]} x={60} y={70} size={110} />
+      <Typed text="EP04 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
+      {SCENES.map(([name, scene], i) => {
+        const { x, y } = cell(i);
+        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
+      })}
+      {/* anchor check 1: the left-behind coat circled, with "?" */}
+      <div style={{ position: "absolute", left: a.x, top: a.y, width: bw, height: bh, overflow: "hidden" }}>
+        <CoatHooks w={bw} h={bh} coats={1} />
+        <MarkerCircle x={coat.x * bw} y={coat.y * bh} rx={coat.rx * bw + 30} ry={coat.ry * bh + 10} />
+        <MarkerNote text="?" x={coat.x * bw - 250} y={coat.y * bh - 120} size={90} />
+      </div>
+      {/* anchor check 2: the emptied crevice at the west landing */}
+      <div style={{ position: "absolute", left: b.x, top: b.y, width: bw, height: bh, overflow: "hidden" }}>
+        <WestLanding w={bw} h={bh} />
+        <MarkerCircle x={WEST_LANDING_CREVICE.x * bw} y={WEST_LANDING_CREVICE.y * bh} rx={WEST_LANDING_CREVICE.r * bw + 10} />
+      </div>
+      <LampAndVignette cx={1080} cy={1700} w={KIT04_W} h={KIT04_H * 1.15} />
+      <Grain seed={7} w={KIT04_W} h={KIT04_H} />
+    </AbsoluteFill>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/Root.tsx	2026-12-08 08:34:26
+++ src/Root.tsx	2026-12-08 08:38:48
@@ -5,6 +5,7 @@
 import { KitSheet, KIT_W, KIT_H } from "./KitSheet";
 import { KitSheetEp02, KIT02_W, KIT02_H } from "./KitSheetEp02";
 import { KitSheetEp03, KIT03_W, KIT03_H } from "./KitSheetEp03";
+import { KitSheetEp04, KIT04_W, KIT04_H } from "./KitSheetEp04";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 import { Ep02 } from "./episodes/ep02/Ep02";
@@ -19,6 +20,7 @@
     <Still id="KitSheet" component={KitSheet} width={KIT_W} height={KIT_H} />
     <Still id="KitSheetEp02" component={KitSheetEp02} width={KIT02_W} height={KIT02_H} />
     <Still id="KitSheetEp03" component={KitSheetEp03} width={KIT03_W} height={KIT03_H} />
+    <Still id="KitSheetEp04" component={KitSheetEp04} width={KIT04_W} height={KIT04_H} />
     <Composition
       id="Ep01"
       component={Ep01}
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base1/src/kit/scenes/flannan-interior.tsx src/kit/scenes/flannan-interior.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/kit/scenes/flannan-interior.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/flannan-interior.tsx	2026-12-08 08:38:01
@@ -0,0 +1,175 @@
+import React from "react";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+const CLOCK = { x: 400, y: 190, r: 92 };
+
+/** The wall clock face in KeepersKitchen, as fractions of the 800 x 620 box (for a MarkerCircle). */
+export const KITCHEN_CLOCK = { x: CLOCK.x / 800, y: CLOCK.y / 620, r: CLOCK.r / 800 };
+
+/**
+ * Beat 6: the keepers' kitchen. A big stopped wall clock over a bare table, an upright chair,
+ * and a cold range with its door shut. Nothing on the table; no figures.
+ * hour/minute set the stopped hands (default 8 and 45, the hands only, no claim about the real time).
+ */
+export const KeepersKitchen: React.FC<SceneProps & { hour?: number; minute?: number }> = ({ w, h, hour = 8, minute = 45 }) => {
+  const id = useIds("flkitchen");
+  const ma = (minute / 60) * 360;
+  const ha = ((hour % 12) / 12) * 360 + (minute / 60) * 30;
+  const hand = (a: number, len: number) => {
+    const rad = ((a - 90) * Math.PI) / 180;
+    return `M${CLOCK.x},${CLOCK.y} L${CLOCK.x + Math.cos(rad) * len},${CLOCK.y + Math.sin(rad) * len}`;
+  };
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("wall")} cx="0.5" cy="0.3" r="0.75">
+          <stop offset="0" stopColor={D5} />
+          <stop offset="0.6" stopColor={D3} />
+          <stop offset="1" stopColor={D1} />
+        </radialGradient>
+        <linearGradient id={id("floor")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <Blur id={id("b")} sd={6} />
+      </defs>
+      <rect width={800} height={460} fill={`url(#${id("wall")})`} />
+      <HalftoneBands id={id("wht")} x={0} y={0} w={800} h={460} bands={6} maxR={2.4} minR={0.5} color={D0} opacity={0.3} dir="up" />
+      {/* tongue-and-groove dado */}
+      <rect y={330} width={800} height={130} fill={D2} />
+      <g stroke={D1} strokeWidth={2}>
+        {Array.from({ length: 27 }).map((_, i) => (
+          <line key={i} x1={i * 30 + 6} y1={334} x2={i * 30 + 6} y2={460} />
+        ))}
+      </g>
+      <rect y={324} width={800} height={10} fill={D1} />
+      <rect y={460} width={800} height={160} fill={`url(#${id("floor")})`} />
+      {/* range at left: cold, door shut, flue up the wall */}
+      <g fill={D0}>
+        <rect x={34} y={0} width={34} height={300} />
+        <rect x={10} y={296} width={150} height={20} />
+        <rect x={20} y={316} width={130} height={170} />
+      </g>
+      <rect x={40} y={340} width={90} height={60} fill={D1} />
+      <rect x={52} y={420} width={66} height={44} fill={D1} />
+      <circle cx={112} cy={370} r={4} fill={D3} />
+      {/* clock: case, pendulum box, face, stopped hands */}
+      <rect x={CLOCK.x - 18} y={CLOCK.y + CLOCK.r - 6} width={36} height={60} fill={D0} />
+      <circle cx={CLOCK.x + 3} cy={CLOCK.y + 4} r={CLOCK.r + 16} fill={D0} opacity={0.35} filter={`url(#${id("b")})`} />
+      <circle cx={CLOCK.x} cy={CLOCK.y} r={CLOCK.r + 14} fill={D0} />
+      <circle cx={CLOCK.x} cy={CLOCK.y} r={CLOCK.r} fill={D6} />
+      <g stroke={D0} strokeLinecap="round">
+        {Array.from({ length: 12 }).map((_, i) => {
+          const a = (i / 12) * Math.PI * 2;
+          const r0 = i % 3 === 0 ? CLOCK.r - 24 : CLOCK.r - 16;
+          return (
+            <line
+              key={i}
+              x1={CLOCK.x + Math.cos(a) * r0}
+              y1={CLOCK.y + Math.sin(a) * r0}
+              x2={CLOCK.x + Math.cos(a) * (CLOCK.r - 6)}
+              y2={CLOCK.y + Math.sin(a) * (CLOCK.r - 6)}
+              strokeWidth={i % 3 === 0 ? 7 : 4}
+            />
+          );
+        })}
+        <path d={hand(ha, CLOCK.r * 0.5)} strokeWidth={10} />
+        <path d={hand(ma, CLOCK.r * 0.78)} strokeWidth={6} />
+      </g>
+      <circle cx={CLOCK.x} cy={CLOCK.y} r={7} fill={D0} />
+      {/* bare table */}
+      <g fill={D0}>
+        <rect x={250} y={392} width={330} height={18} />
+        <rect x={262} y={410} width={14} height={120} />
+        <rect x={554} y={410} width={14} height={120} />
+        <rect x={300} y={410} width={10} height={100} opacity={0.7} />
+        <rect x={520} y={410} width={10} height={100} opacity={0.7} />
+      </g>
+      {/* one upright chair, tucked in at right */}
+      <g fill={D0}>
+        <rect x={604} y={300} width={12} height={232} />
+        <rect x={604} y={300} width={70} height={12} />
+        <rect x={604} y={334} width={70} height={8} />
+        <rect x={596} y={418} width={98} height={12} />
+        <rect x={680} y={430} width={12} height={102} />
+      </g>
+      {/* shelf with two lamps / tins, right wall */}
+      <rect x={640} y={150} width={140} height={10} fill={D0} />
+      <rect x={660} y={110} width={26} height={40} fill={D1} />
+      <rect x={710} y={120} width={40} height={30} fill={D1} />
+    </svg>
+  );
+};
+
+/** Hook peg anchors in CoatHooks, as fractions of the 800 x 620 box, left to right. */
+const HOOK_X = [230, 400, 570];
+const HOOK_Y = 170;
+export const COAT_HOOKS = HOOK_X.map((x) => ({ x: x / 800, y: HOOK_Y / 620 }));
+/** Centre of a hanging coat body on hook i, as fractions (for the red circle round the left-behind coat). */
+export const coatCentre = (i: number) => ({ x: HOOK_X[i] / 800, y: (HOOK_Y + 220) / 620, rx: 110 / 800, ry: 200 / 620 });
+
+/** A long oilskin coat hanging from a peg at (x, y). */
+const Oilskin: React.FC<{ x: number; y: number }> = ({ x, y }) => (
+  <g>
+    <path
+      d={`M${x - 14},${y + 6} Q${x},${y - 4} ${x + 14},${y + 6} L${x + 46},${y + 26} L${x + 66},${y + 56} L${x + 86},${y + 230} L${x + 66},${y + 236} L${x + 58},${y + 120} L${x + 74},${y + 380} L${x - 74},${y + 380} L${x - 58},${y + 120} L${x - 66},${y + 236} L${x - 86},${y + 230} L${x - 66},${y + 56} L${x - 46},${y + 26} Z`}
+      fill={D0}
+    />
+    {/* collar, front opening, buttons, gloss */}
+    <path d={`M${x - 26},${y + 18} L${x},${y + 70} L${x + 26},${y + 18}`} stroke={D2} strokeWidth={4} fill="none" />
+    <path d={`M${x},${y + 70} L${x + 4},${y + 378}`} stroke={D2} strokeWidth={3} />
+    {[120, 180, 240, 300].map((dy) => (
+      <circle key={dy} cx={x - 14} cy={y + dy} r={5} fill={D3} />
+    ))}
+    <path d={`M${x - 44},${y + 90} Q${x - 52},${y + 220} ${x - 46},${y + 360}`} stroke={D4} strokeWidth={6} fill="none" opacity={0.45} strokeLinecap="round" />
+    <path d={`M${x + 34},${y + 110} Q${x + 40},${y + 220} ${x + 36},${y + 340}`} stroke={D4} strokeWidth={4} fill="none" opacity={0.3} strokeLinecap="round" />
+  </g>
+);
+
+/**
+ * Beat 7: three coat hooks on a board. `coats` (0..3) hang from the right: with coats=1 the
+ * left two hooks are bare and one oilskin hangs on the right hook (index 2).
+ */
+export const CoatHooks: React.FC<SceneProps & { coats?: number }> = ({ w, h, coats = 1 }) => {
+  const id = useIds("flhooks");
+  const n = Math.max(0, Math.min(3, Math.round(coats)));
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("wall")} cx="0.5" cy="0.35" r="0.8">
+          <stop offset="0" stopColor={D6} />
+          <stop offset="0.55" stopColor={D4} />
+          <stop offset="1" stopColor={D2} />
+        </radialGradient>
+        <Blur id={id("b")} sd={7} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("wall")})`} />
+      <HalftoneBands id={id("wht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.4} color={D0} opacity={0.28} dir="up" />
+      {/* whitewashed stone courses */}
+      <g stroke={D3} strokeWidth={2} opacity={0.5}>
+        {[70, 250, 330, 410, 490, 570].map((y) => (
+          <line key={y} x1={0} y1={y} x2={800} y2={y} />
+        ))}
+      </g>
+      {/* the hook board */}
+      <rect x={110} y={140} width={580} height={56} fill={D1} />
+      <rect x={110} y={140} width={580} height={8} fill={D3} />
+      <circle cx={130} cy={168} r={6} fill={D0} />
+      <circle cx={670} cy={168} r={6} fill={D0} />
+      {HOOK_X.map((x, i) => {
+        const has = i >= 3 - n;
+        return (
+          <g key={x}>
+            {/* shadow + iron double hook */}
+            {!has ? <path d={`M${x + 8},${HOOK_Y + 8} l0,52 q0,26 26,22`} stroke={D0} strokeWidth={10} fill="none" opacity={0.25} filter={`url(#${id("b")})`} /> : null}
+            <circle cx={x} cy={HOOK_Y} r={13} fill={D0} />
+            <path d={`M${x},${HOOK_Y} l0,52 q0,26 26,22 M${x},${HOOK_Y + 14} q-10,-34 -24,-30`} stroke={D0} strokeWidth={9} fill="none" strokeLinecap="round" />
+            {has ? <Oilskin x={x} y={HOOK_Y + 30} /> : null}
+          </g>
+        );
+      })}
+      {/* floor line */}
+      <rect y={580} width={800} height={40} fill={D1} />
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base1/src/kit/scenes/flannan-island.tsx src/kit/scenes/flannan-island.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/kit/scenes/flannan-island.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/flannan-island.tsx	2026-12-08 08:40:12
@@ -0,0 +1,158 @@
+import React from "react";
+import { rng } from "../inks";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { WaveDashes } from "./flannan-shapes";
+
+// West landing stair: one long flight down the cliff face, then a short turn onto the landing.
+const S0: [number, number] = [150, 92];
+const S1: [number, number] = [540, 404];
+const S2: [number, number] = [590, 452];
+const CREVICE = { x: 330, y: 142 };
+
+/**
+ * The high crevice (where the equipment box was torn away) in WestLanding, as fractions of the
+ * 800 x 620 scene box, plus a radius, for a MarkerCircle or a tag.
+ */
+export const WEST_LANDING_CREVICE = { x: CREVICE.x / 800, y: CREVICE.y / 620, r: 62 / 800 };
+
+const lerpPts = (a: [number, number], b: [number, number], n: number) =>
+  Array.from({ length: n + 1 }).map((_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n] as [number, number]);
+
+/** Beat 8: the west landing. Cliff face, a zig-zag stair down to the landing, railings bent, the high crevice emptied. */
+export const WestLanding: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("flwest");
+  const sw = drift * 18;
+  const stair = `M${S0} L${S1} L${S2} L700,452`;
+  // one flight: straight railing at the top, a bent and twisted span, straight again at the foot
+  const all = lerpPts(S0, S1, 14);
+  const railA = all.slice(0, 6);
+  const railB = all.slice(5);
+  const RO = -24; // railing height above the stair line
+  const bentFrom = railB[3];
+  const bentTo = railB[7];
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("cliff")} x1="0" y1="0" x2="1" y2="0">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="1" stopColor={D2} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <Blur id={id("b")} sd={12} />
+        <Blur id={id("b4")} sd={4} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={360} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.4} />
+      {/* sea horizon behind */}
+      <rect y={360} width={800} height={260} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("seaht")} x={0} y={360} w={800} h={260} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
+      <WaveDashes seed={441} hz={360} depth={240} n={40} />
+      {/* the cliff */}
+      <path d="M0,620 L0,62 L120,56 L250,70 L400,62 L500,78 L548,92 L566,150 L590,196 L600,262 L630,318 L650,400 L690,452 L716,620 Z" fill={`url(#${id("cliff")})`} />
+      <HalftoneBands id={id("cht")} x={0} y={40} w={720} h={580} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.35} dir="up" />
+      {/* rock strata, sloping with the bedding */}
+      <g stroke={D0} strokeWidth={3} fill="none" opacity={0.6}>
+        <path d="M0,170 L120,160 L260,190 M0,260 L90,250 L200,290 M0,360 L110,350 L300,400 M0,460 L160,450 L380,500 M360,250 L470,270 L580,300 M400,360 L520,380 M80,540 L300,560" />
+        <path d="M60,170 L80,250 M220,290 L240,360 M420,270 L440,350 M140,450 L120,540" />
+      </g>
+      {/* turf on top, torn up in clods at the right */}
+      <path d="M0,62 L120,56 L250,70 L400,62 L440,68 L440,80 L400,74 L250,82 L120,68 L0,74 Z" fill={D3} />
+      <g fill={D3}>
+        <path d="M456,64 l26,-12 l10,10 l-24,10 Z" />
+        <path d="M500,70 l20,-4 l6,12 l-22,4 Z" />
+        <path d="M530,86 l18,-8 l8,10 l-18,6 Z" />
+      </g>
+      {/* concrete landing stage at the foot */}
+      <path d="M430,452 L716,452 L716,486 L420,486 Z" fill={D3} />
+      <path d="M420,486 L716,486 L716,500 L420,500 Z" fill={D1} />
+      {/* the stair */}
+      <path d={stair} stroke={D4} strokeWidth={22} fill="none" strokeLinejoin="round" />
+      <path d={stair} stroke={D1} strokeWidth={22} fill="none" strokeDasharray="2.5 9" opacity={0.7} />
+      {/* railings */}
+      <g stroke={D0} strokeWidth={4.5} fill="none" strokeLinecap="round">
+        <polyline points={railA.map(([x, y]) => `${x},${y + RO}`).join(" ")} />
+        {railA.map(([x, y], i) => (
+          <line key={`a${i}`} x1={x} y1={y + RO} x2={x} y2={y} />
+        ))}
+        <polyline points={railB.slice(0, 4).map(([x, y]) => `${x},${y + RO}`).join(" ")} />
+        <polyline points={railB.slice(7).map(([x, y]) => `${x},${y + RO}`).join(" ")} />
+        {railB.map(([x, y], i) =>
+          i > 3 && i < 7 ? null : <line key={`b${i}`} x1={x} y1={y + RO} x2={x} y2={y} />,
+        )}
+        {/* the bent span: posts knocked flat seaward, rail twisted */}
+        <path
+          d={`M${bentFrom[0]},${bentFrom[1] + RO} C${bentFrom[0] + 40},${bentFrom[1] + 30} ${bentFrom[0] + 70},${bentFrom[1] - 60} ${bentFrom[0] + 100},${bentFrom[1] + 10} S${bentTo[0] - 10},${bentTo[1] + 40} ${bentTo[0]},${bentTo[1] + RO}`}
+          strokeWidth={5.5}
+        />
+        <path d={`M${railB[4][0]},${railB[4][1]} l26,-10 M${railB[5][0]},${railB[5][1]} l30,4 M${railB[6][0]},${railB[6][1]} l20,-18`} />
+      </g>
+      {/* the high crevice, emptied, with a ring */}
+      <path d={`M${CREVICE.x - 40},${CREVICE.y - 8} L${CREVICE.x + 30},${CREVICE.y - 18} L${CREVICE.x + 42},${CREVICE.y + 4} L${CREVICE.x - 34},${CREVICE.y + 16} Z`} fill={D0} />
+      <path d={`M${CREVICE.x - 34},${CREVICE.y + 16} L${CREVICE.x + 42},${CREVICE.y + 4}`} stroke={D3} strokeWidth={2} />
+      <circle cx={CREVICE.x} cy={CREVICE.y} r={62} fill="none" stroke={D6} strokeWidth={3} strokeDasharray="10 8" opacity={0.85} />
+      {/* surf breaking on the landing */}
+      <g filter={`url(#${id("b4")})`} fill={D5}>
+        <path d={`M380,520 Q440,${470 - sw} 500,500 Q560,${450 - sw} 640,492 Q700,470 760,500 L800,540 L360,560 Z`} opacity={0.6} />
+      </g>
+      <path d="M0,560 Q140,530 300,556 Q460,584 620,548 Q720,528 800,546 L800,620 L0,620 Z" fill={D0} />
+      <path d="M300,556 Q460,584 620,548" stroke={D5} strokeWidth={3} fill="none" opacity={0.6} />
+    </svg>
+  );
+};
+
+/** Beat 9: no bodies. Looking down past two dark cliff edges onto empty grey sea, surf at the foot. */
+export const EmptySeaCliffs: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("flcliffs");
+  const r = rng(451);
+  const hz = 150;
+  const dx = drift * 40;
+  const foam = Array.from({ length: 26 }).map(() => ({ x: 250 + r() * 300, y: 420 + r() * 170, w: 20 + r() * 50 }));
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D5} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="0.6" stopColor={D2} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <Blur id={id("b")} sd={12} />
+        <Blur id={id("b3")} sd={3} />
+      </defs>
+      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={4} maxR={2.4} minR={0.5} color={D0} opacity={0.4} />
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("seaht")} x={0} y={hz} w={800} h={620 - hz} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
+      <WaveDashes seed={452} hz={hz} depth={300} n={60} dx={dx} />
+      <ellipse cx={400} cy={hz + 6} rx={420} ry={14} fill={D6} opacity={0.5} filter={`url(#${id("b")})`} />
+      {/* foam drifting in the gap below */}
+      <g fill={D5} opacity={0.4}>
+        {foam.map((f, i) => (
+          <rect key={i} x={f.x + dx * 0.5} y={f.y} width={f.w} height={3} rx={1.5} />
+        ))}
+      </g>
+      {/* left cliff, near and tall */}
+      <path d="M0,620 L0,110 L110,130 L190,200 L230,300 L250,420 L300,540 L330,620 Z" fill={D0} />
+      <path d="M0,110 L110,130 L190,200 L196,214 L104,146 L0,128 Z" fill={D2} />
+      <path d="M150,260 L200,330 M120,400 L190,470 M220,500 L260,580" stroke={D1} strokeWidth={4} fill="none" />
+      {/* right cliff, farther */}
+      <path d="M800,620 L800,200 L700,214 L640,270 L604,360 L580,470 L540,560 L520,620 Z" fill={D1} />
+      <path d="M800,200 L700,214 L640,270 L634,284 L696,228 L800,214 Z" fill={D3} />
+      {/* surf at both feet */}
+      <g filter={`url(#${id("b3")})`} fill={D5} opacity={0.7}>
+        <path d="M250,560 Q290,530 320,566 Q340,590 350,620 L280,620 Z" />
+        <path d="M560,520 Q530,500 520,540 Q510,580 500,620 L560,620 Z" />
+      </g>
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base1/src/kit/scenes/flannan-map.tsx src/kit/scenes/flannan-map.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/kit/scenes/flannan-map.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/flannan-map.tsx	2026-12-08 08:38:24
@@ -0,0 +1,115 @@
+import React from "react";
+import { INK, PHOTO } from "../inks";
+import { TYPE } from "../fonts";
+import { Blur, D0, D1, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+// Window: lon -8.2..-5.0, lat 58.7..57.4, onto 800 x 620 (cos-lat corrected, ~0.53).
+const X = (lon: number) => (lon + 8.2) * 250;
+const Y = (lat: number) => (58.7 - lat) * 472;
+const poly = (pts: [number, number][]) => "M" + pts.map(([lo, la]) => `${X(lo).toFixed(1)},${Y(la).toFixed(1)}`).join(" L") + " Z";
+
+// Simplified Lewis and Harris (one island), North Uist, Skye and the mainland coast.
+const LEWIS: [number, number][] = [
+  [-6.26, 58.52], [-6.17, 58.42], [-6.21, 58.33], [-6.13, 58.26], [-6.36, 58.21], [-6.34, 58.12], [-6.45, 58.0],
+  [-6.62, 57.92], [-6.74, 57.84], [-6.92, 57.76], [-7.06, 57.73], [-7.12, 57.8], [-6.96, 57.9], [-7.08, 57.98],
+  [-7.12, 58.1], [-6.98, 58.2], [-6.82, 58.28], [-6.58, 58.38], [-6.4, 58.47],
+];
+const NUIST: [number, number][] = [
+  [-7.56, 57.66], [-7.3, 57.71], [-7.1, 57.68], [-7.04, 57.56], [-7.2, 57.47], [-7.46, 57.5], [-7.55, 57.4], [-7.4, 57.3], [-7.6, 57.3],
+];
+const SKYE: [number, number][] = [
+  [-6.3, 57.7], [-6.16, 57.62], [-6.05, 57.48], [-5.82, 57.38], [-5.7, 57.27], [-6.3, 57.27], [-6.55, 57.36],
+  [-6.7, 57.45], [-6.62, 57.5], [-6.42, 57.47], [-6.38, 57.6],
+];
+const MAINLAND: [number, number][] = [
+  [-5.0, 58.8], [-5.02, 58.63], [-5.12, 58.5], [-5.24, 58.38], [-5.36, 58.24], [-5.26, 58.12], [-5.44, 57.98],
+  [-5.62, 57.9], [-5.82, 57.84], [-5.66, 57.74], [-5.82, 57.6], [-5.62, 57.52], [-5.66, 57.42], [-5.5, 57.3],
+  [-4.8, 57.3], [-4.8, 58.8],
+];
+// Flannan Isles: Eilean Mòr plus a scatter of skerries.
+const FLANNAN = { x: X(-7.59), y: Y(58.29) };
+const LEWIS_C = { x: X(-6.6), y: Y(58.2) };
+
+/** Island centres in HebridesMap as fractions of the 800 x 620 box (for a MarkerCircle). */
+export const HEBRIDES_POINTS = {
+  flannan: { x: FLANNAN.x / 800, y: FLANNAN.y / 620 },
+  lewis: { x: LEWIS_C.x / 800, y: LEWIS_C.y / 620 },
+};
+
+const Tag: React.FC<{ x: number; y: number; text: string; size?: number; dim?: boolean }> = ({ x, y, text, size = 40, dim }) => {
+  const wpx = text.length * size * 0.62 + 24;
+  return (
+    <g opacity={dim ? 0.7 : 1}>
+      <rect x={x} y={y} width={wpx} height={size * 1.35} fill={PHOTO} />
+      <text x={x + 12} y={y + size * 1.02} fontFamily={TYPE} fontSize={size} fill={INK} letterSpacing={1}>
+        {text}
+      </text>
+    </g>
+  );
+};
+
+/**
+ * Beat 2: the Outer Hebrides. The Flannan Isles sit alone in the Atlantic, west of Lewis.
+ * highlight: which gets the lit halo, ring and full-strength tag ("flannan" default, "lewis", or "none").
+ * labels: show the EILEAN MÒR and LEWIS tags.
+ */
+export const HebridesMap: React.FC<SceneProps & { highlight?: "flannan" | "lewis" | "none"; labels?: boolean }> = ({
+  w,
+  h,
+  highlight = "flannan",
+  labels = true,
+}) => {
+  const id = useIds("hebmap");
+  const hi = highlight === "lewis" ? LEWIS_C : highlight === "flannan" ? FLANNAN : null;
+  const ringR = highlight === "lewis" ? 120 : 44;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="1" y2="1">
+          <stop offset="0" stopColor={D5} />
+          <stop offset="1" stopColor={D4} />
+        </linearGradient>
+        <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={1} />
+          <stop offset="0.6" stopColor={D6} stopOpacity={0.6} />
+          <stop offset="1" stopColor={D6} stopOpacity={0} />
+        </radialGradient>
+        <Blur id={id("b")} sd={6} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.5} color={D3} opacity={0.5} />
+      {/* graticule every half degree */}
+      <g stroke={D3} strokeWidth={1.2} opacity={0.55}>
+        {[-8, -7.5, -7, -6.5, -6, -5.5].map((lo) => (
+          <line key={lo} x1={X(lo)} y1={0} x2={X(lo)} y2={620} />
+        ))}
+        {[58.5, 58, 57.5].map((la) => (
+          <line key={la} x1={0} y1={Y(la)} x2={800} y2={Y(la)} />
+        ))}
+      </g>
+      {hi ? <ellipse cx={hi.x} cy={hi.y} rx={ringR + 60} ry={ringR + 60} fill={`url(#${id("halo")})`} /> : null}
+      {/* land */}
+      <g fill={D0} stroke={D1} strokeWidth={2} strokeLinejoin="round">
+        <path d={poly(MAINLAND)} />
+        <path d={poly(SKYE)} />
+        <path d={poly(NUIST)} />
+        <path d={poly(LEWIS)} />
+      </g>
+      {/* the Flannan Isles: Eilean Mòr and skerries */}
+      <g fill={D0}>
+        <ellipse cx={FLANNAN.x} cy={FLANNAN.y} rx={9} ry={6} />
+        <circle cx={FLANNAN.x - 16} cy={FLANNAN.y - 8} r={3.5} />
+        <circle cx={FLANNAN.x + 14} cy={FLANNAN.y + 9} r={3} />
+        <circle cx={FLANNAN.x - 8} cy={FLANNAN.y + 14} r={3} />
+        <circle cx={FLANNAN.x + 6} cy={FLANNAN.y - 14} r={2.5} />
+      </g>
+      {hi ? <circle cx={hi.x} cy={hi.y} r={ringR} fill="none" stroke={D0} strokeWidth={3} strokeDasharray="10 8" opacity={0.8} /> : null}
+      {labels ? (
+        <>
+          <Tag x={FLANNAN.x - 120} y={FLANNAN.y + 62} text="EILEAN MÒR" dim={highlight !== "flannan"} />
+          <Tag x={LEWIS_C.x - 66} y={LEWIS_C.y - 28} text="LEWIS" dim={highlight !== "lewis"} />
+        </>
+      ) : null}
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base1/src/kit/scenes/flannan-sea.tsx src/kit/scenes/flannan-sea.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/kit/scenes/flannan-sea.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/flannan-sea.tsx	2026-12-08 08:39:30
@@ -0,0 +1,188 @@
+import React from "react";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { ISLAND_PATH, LighthouseStation, Rain, Steamer, WaveDashes } from "./flannan-shapes";
+
+/** Beat 1 hook: the lighthouse on its cliff-top rock in a gale, surf breaking white at the foot. */
+export const LighthouseStorm: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("flstorm");
+  const sw = drift * 24;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="0.55" stopColor={D2} />
+          <stop offset="1" stopColor={D4} />
+        </linearGradient>
+        <linearGradient id={id("swell")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <Blur id={id("b")} sd={12} />
+        <Blur id={id("b4")} sd={4} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={430} bands={7} maxR={3} minR={0.6} color={D0} opacity={0.45} />
+      {/* pale break in the sky behind the tower */}
+      <ellipse cx={470} cy={230} rx={340} ry={80} fill={D5} opacity={0.55} filter={`url(#${id("b")})`} />
+      {/* far sea */}
+      <path d="M0,470 Q160,452 320,468 Q480,484 640,462 Q720,452 800,466 L800,620 L0,620 Z" fill={D3} />
+      <HalftoneBands id={id("seaht")} x={0} y={450} w={800} h={170} bands={4} maxR={2.8} minR={0.8} color={D0} opacity={0.5} dir="up" />
+      {/* the rock and station */}
+      <path d={ISLAND_PATH(250, 720, 380, 580)} fill={D0} />
+      <path d="M300,460 L330,500 L320,560 M650,420 L670,480 L660,540" stroke={D1} strokeWidth={4} fill="none" />
+      <g transform="translate(470,382) scale(1.15)">
+        <LighthouseStation fill={D0} glass={D4} />
+      </g>
+      {/* surf exploding against the foot of the rock */}
+      <g filter={`url(#${id("b4")})`} fill={D5}>
+        <path d={`M200,520 Q230,${440 - sw} 280,470 Q300,${400 - sw} 340,452 Q360,500 380,540 L200,560 Z`} opacity={0.75} />
+        <path d={`M640,520 Q680,${430 - sw} 720,470 Q750,${410 - sw} 780,480 L800,560 L640,560 Z`} opacity={0.6} />
+      </g>
+      {/* foreground swell */}
+      <path d="M0,540 Q120,500 240,530 Q360,560 480,524 Q600,494 800,530 L800,620 L0,620 Z" fill={`url(#${id("swell")})`} />
+      <path d="M0,540 Q120,500 240,530 Q360,560 480,524" stroke={D5} strokeWidth={4} fill="none" opacity={0.6} />
+      <Rain seed={401} opacity={0.32} />
+      <path d="M0,0 L800,0 L800,50 Q700,76 610,58 Q520,80 430,60 Q330,82 240,62 Q140,78 60,58 L0,64 Z" fill={D0} />
+    </svg>
+  );
+};
+
+/** Beat 4: night, 15 Dec 1900. A steamer with lit portholes passes the island; its lantern is dark. */
+export const SteamerDarkLight: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("flsteam");
+  const hz = 380;
+  const dx = drift * 40;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D0} />
+          <stop offset="0.7" stopColor={D1} />
+          <stop offset="1" stopColor={D3} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <Blur id={id("b")} sd={12} />
+        <Blur id={id("b2")} sd={2} />
+      </defs>
+      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={hz} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.4} />
+      {/* thin moonlit cloud band */}
+      <ellipse cx={300} cy={150} rx={260} ry={26} fill={D3} opacity={0.5} filter={`url(#${id("b")})`} />
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("seaht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
+      <WaveDashes seed={411} hz={hz} depth={230} dx={dx} color={D4} />
+      {/* the island on the horizon, right; dark station, no light */}
+      <path d={ISLAND_PATH(500, 790, hz - 70, hz + 4)} fill={D0} />
+      <g transform={`translate(650,${hz - 70}) scale(0.62)`}>
+        <LighthouseStation fill={D0} glass={D0} />
+      </g>
+      {/* the steamer, nearer, left of centre, heading right */}
+      <g transform={`translate(${250 + dx * 0.3},${hz + 112}) scale(0.82)`}>
+        <path d="M-200,4 L230,4 L210,30 L-180,30 Z" fill={D0} opacity={0.35} filter={`url(#${id("b2")})`} />
+        <Steamer fill={D0} ports smoke={D2} />
+      </g>
+      {/* porthole reflections */}
+      <g fill={D5} opacity={0.35}>
+        {[-150, -110, -70, -30, 10, 50, 90].map((x) => (
+          <rect key={x} x={250 + dx * 0.3 + x * 0.82 - 2} y={hz + 124} width={4} height={18} />
+        ))}
+      </g>
+    </svg>
+  );
+};
+
+/** Beat 5: the relief steamer pitching bow-up between heavy swells, spray over the fo'c'sle. */
+export const ReliefShipSeas: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("flrelief");
+  const sway = drift * 20;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D1} />
+          <stop offset="0.6" stopColor={D3} />
+          <stop offset="1" stopColor={D4} />
+        </linearGradient>
+        <linearGradient id={id("swell")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <Blur id={id("b")} sd={10} />
+        <Blur id={id("b3")} sd={3} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={400} bands={7} maxR={3} minR={0.6} color={D0} opacity={0.45} />
+      <rect x={-40} y={330} width={880} height={40} rx={20} fill={D5} opacity={0.45} filter={`url(#${id("b")})`} />
+      {/* far swell line */}
+      <path d="M0,390 Q100,350 210,378 Q320,404 430,360 Q540,330 650,372 Q730,396 800,370 L800,620 L0,620 Z" fill={D2} />
+      <HalftoneBands id={id("seaht")} x={0} y={350} w={800} h={270} bands={5} maxR={2.8} minR={0.8} color={D0} opacity={0.5} dir="up" />
+      {/* the steamer climbing a swell, bow up */}
+      <g transform={`translate(${390 + sway * 0.3},418) rotate(-13) scale(0.86)`}>
+        <Steamer fill={D0} smoke={D2} />
+      </g>
+      {/* spray over the bow */}
+      <path d="M560,330 Q590,270 620,300 Q650,250 672,310 Q700,290 706,350 L580,370 Z" fill={D5} opacity={0.6} filter={`url(#${id("b3")})`} />
+      {/* big foreground swell hiding the lower hull */}
+      <path d="M0,452 Q90,404 190,430 Q300,462 380,430 Q460,398 540,446 Q640,500 740,450 Q780,434 800,440 L800,620 L0,620 Z" fill={`url(#${id("swell")})`} />
+      <path d="M190,430 Q300,462 380,430 Q460,398 540,446" stroke={D5} strokeWidth={5} fill="none" opacity={0.7} />
+      <path d="M0,550 Q150,506 300,546 Q450,584 600,540 Q700,512 800,540 L800,620 L0,620 Z" fill={D0} />
+      <path d="M0,550 Q150,506 300,546" stroke={D4} strokeWidth={3} fill="none" opacity={0.5} />
+      <Rain seed={421} n={70} opacity={0.3} slant={0.45} />
+      <path d="M0,0 L800,0 L800,70 Q700,100 600,80 Q500,108 400,84 Q300,110 200,82 Q100,104 0,80 Z" fill={D1} />
+    </svg>
+  );
+};
+
+/** Beat 11: dusk, today. The station on its rock in silhouette, the lantern lit, one long beam. drift swings the beam. */
+export const LighthouseBeamDusk: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("flbeam");
+  const hz = 430;
+  const lx = 470;
+  const ly = 346 - 212 * 0.84;
+  const ang = -8 - drift * 14;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D1} />
+          <stop offset="0.55" stopColor={D3} />
+          <stop offset="1" stopColor={D6} />
+        </linearGradient>
+        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D4} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <linearGradient id={id("beam")} gradientUnits="userSpaceOnUse" x1={lx} y1={0} x2={lx - 560} y2={0}>
+          <stop offset="0" stopColor={D6} stopOpacity={0.85} />
+          <stop offset="1" stopColor={D6} stopOpacity={0} />
+        </linearGradient>
+        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={1} />
+          <stop offset="1" stopColor={D6} stopOpacity={0} />
+        </radialGradient>
+        <Blur id={id("b")} sd={14} />
+        <Blur id={id("b3")} sd={3} />
+      </defs>
+      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("skyht")} x={0} y={0} w={800} h={300} bands={6} maxR={2.8} minR={0.5} color={D0} opacity={0.45} />
+      <ellipse cx={200} cy={hz - 10} rx={320} ry={50} fill={D6} opacity={0.6} filter={`url(#${id("b")})`} />
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
+      <HalftoneBands id={id("seaht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
+      <WaveDashes seed={431} hz={hz} depth={180} n={50} />
+      {/* the beam, out to the left over the sea */}
+      <g transform={`rotate(${ang} ${lx} ${ly})`} filter={`url(#${id("b3")})`}>
+        <path d={`M${lx},${ly - 4} L${lx - 560},${ly - 62} L${lx - 560},${ly + 52} L${lx},${ly + 4} Z`} fill={`url(#${id("beam")})`} />
+      </g>
+      <circle cx={lx} cy={ly} r={40} fill={`url(#${id("glow")})`} />
+      {/* rock and station */}
+      <path d={ISLAND_PATH(300, 700, 346, hz + 40)} fill={D0} />
+      <g transform={`translate(${lx},346) scale(0.84)`}>
+        <LighthouseStation fill={D0} glass={D6} />
+      </g>
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base1/src/kit/scenes/flannan-shapes.tsx src/kit/scenes/flannan-shapes.tsx
--- docs/superpowers/sdd-ep04/snap/base1/src/kit/scenes/flannan-shapes.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/flannan-shapes.tsx	2026-12-08 08:35:46
@@ -0,0 +1,120 @@
+import React from "react";
+import { rng } from "../inks";
+import { D0, D5, D6 } from "./tones";
+
+/**
+ * Flannan-style lighthouse station, base at y=0: a short stone tower with gallery and lantern,
+ * the keepers' single-storey block and a low compound wall beside it.
+ * Tower from y=0 to -190, gallery at -190, lantern -190..-232, dome to -248, vent ball at -256.
+ * The lamp centre is (0,-212). `glass` is the lantern colour (D0 = dark, D6 = lit).
+ */
+export const LighthouseStation: React.FC<{ fill?: string; glass?: string; house?: boolean }> = ({ fill = D0, glass = D0, house = true }) => (
+  <g>
+    {house ? (
+      <g fill={fill}>
+        {/* compound wall */}
+        <rect x={-150} y={-30} width={300} height={30} />
+        {/* keepers' block, pitched roof and chimneys */}
+        <path d="M-136,-30 L-136,-74 L-80,-104 L-24,-74 L-24,-30 Z" />
+        <rect x={-120} y={-112} width={12} height={26} />
+        <path d="M24,-30 L24,-70 L72,-94 L120,-70 L120,-30 Z" />
+        <rect x={92} y={-104} width={11} height={22} />
+      </g>
+    ) : null}
+    {/* tower */}
+    <path d="M-27,0 L-20,-190 L20,-190 L27,0 Z" fill={fill} />
+    {/* gallery */}
+    <rect x={-32} y={-194} width={64} height={8} fill={fill} />
+    <path d="M-30,-194 L-30,-206 M30,-194 L30,-206 M-30,-206 L30,-206 M-15,-194 L-15,-206 M15,-194 L15,-206 M0,-194 L0,-206" stroke={fill} strokeWidth={2.4} />
+    {/* lantern glass, astragals, dome, vent */}
+    <rect x={-16} y={-230} width={32} height={36} fill={glass} />
+    <path d="M-16,-230 L-16,-194 M-5,-230 L-5,-194 M5,-230 L5,-194 M16,-230 L16,-194" stroke={fill} strokeWidth={2.6} />
+    <path d="M-20,-230 Q0,-256 20,-230 Z" fill={fill} />
+    <circle cx={0} cy={-256} r={4} fill={fill} />
+    <rect x={-1.5} y={-268} width={3} height={12} fill={fill} />
+  </g>
+);
+
+/**
+ * Small coastal steamer around 1900, waterline at y=0, bow to the right (x ~ 240), stern x ~ -220.
+ * One raked funnel (top about (-6,-170)), two masts, a deckhouse. `ports` lights the portholes.
+ */
+export const Steamer: React.FC<{ fill?: string; ports?: boolean; smoke?: string }> = ({ fill = D0, ports = false, smoke }) => (
+  <g>
+    {smoke ? (
+      <g fill={smoke}>
+        <ellipse cx={-60} cy={-196} rx={60} ry={22} />
+        <ellipse cx={-140} cy={-206} rx={70} ry={20} opacity={0.8} />
+        <ellipse cx={-230} cy={-212} rx={80} ry={18} opacity={0.6} />
+      </g>
+    ) : null}
+    <g stroke={fill} strokeWidth={2.4} fill="none">
+      <path d="M118,-210 L238,-44 M118,-210 L40,-58 M-128,-176 L-214,-48 M-128,-176 L-40,-62 M118,-200 L-128,-168" />
+    </g>
+    <g fill={fill}>
+      {/* masts */}
+      <rect x={114} y={-212} width={7} height={170} />
+      <rect x={-131} y={-178} width={6} height={140} />
+      {/* funnel, raked aft */}
+      <path d="M-24,-64 L-14,-168 L14,-170 L16,-64 Z" />
+      <rect x={-18} y={-176} width={36} height={10} />
+      {/* deckhouse and bridge */}
+      <rect x={-80} y={-76} width={150} height={30} />
+      <rect x={30} y={-104} width={46} height={30} />
+      <rect x={24} y={-110} width={58} height={8} />
+      {/* hull: raised fo'c'sle, straight stem, counter stern */}
+      <path d="M-222,-52 L-150,-50 L60,-46 L150,-52 L248,-66 L236,0 L-196,0 Q-214,-20 -222,-52 Z" />
+    </g>
+    {ports ? (
+      <g fill={D6}>
+        {[-150, -110, -70, -30, 10, 50, 90].map((x) => (
+          <circle key={x} cx={x} cy={-26} r={4.5} />
+        ))}
+        <rect x={38} y={-98} width={10} height={9} />
+        <rect x={56} y={-98} width={10} height={9} />
+      </g>
+    ) : null}
+  </g>
+);
+
+/** Rain streaks over the whole 800 x 620 box. */
+export const Rain: React.FC<{ seed: number; n?: number; opacity?: number; slant?: number }> = ({ seed, n = 90, opacity = 0.35, slant = 0.35 }) => {
+  const r = rng(seed);
+  const drops = Array.from({ length: n }).map(() => ({ x: r() * 900 - 50, y: r() * 600, l: 30 + r() * 50 }));
+  return (
+    <g stroke={D5} strokeWidth={1.6} opacity={opacity}>
+      {drops.map((d, i) => (
+        <line key={i} x1={d.x} y1={d.y} x2={d.x - d.l * slant} y2={d.y + d.l} />
+      ))}
+    </g>
+  );
+};
+
+/** Short pale wave dashes on a sea band hz..bottom, larger and brighter toward the viewer. */
+export const WaveDashes: React.FC<{ seed: number; hz: number; depth: number; n?: number; dx?: number; color?: string }> = ({
+  seed,
+  hz,
+  depth,
+  n = 60,
+  dx = 0,
+  color = D5,
+}) => {
+  const r = rng(seed);
+  const waves = Array.from({ length: n }).map(() => {
+    const y = hz + 6 + Math.pow(r(), 1.5) * depth;
+    const k = (y - hz) / depth;
+    return { x: r() * 860 - 30, y, w: 10 + k * 70 + r() * 24, o: 0.1 + k * 0.3 };
+  });
+  return (
+    <g>
+      {waves.map((v, i) => (
+        <rect key={i} x={v.x + dx * (0.4 + (i % 3) * 0.3)} y={v.y} width={v.w} height={2.2} rx={1} fill={color} opacity={v.o} />
+      ))}
+    </g>
+  );
+};
+
+/** Jagged cliff-top island mass: a rock with a flat top for the station. */
+export const ISLAND_PATH = (x0: number, x1: number, top: number, base: number) =>
+  `M${x0},${base} L${x0 + 20},${top + 70} L${x0 + 60},${top + 30} L${x0 + 110},${top + 8} L${x1 - 120},${top} L${x1 - 60},${top + 14} L${x1 - 30},${top + 50} L${x1 - 10},${top + 96} L${x1},${base} Z`;
+
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base1/src/kit/scenes/index.ts src/kit/scenes/index.ts
--- docs/superpowers/sdd-ep04/snap/base1/src/kit/scenes/index.ts	2026-12-08 08:34:26
+++ src/kit/scenes/index.ts	2026-12-08 08:38:28
@@ -15,3 +15,8 @@
 export type { GlyphWord, GlyphRow } from "./voynich-glyphs";
 export { ManuscriptSpread, ClosedVellumBook, OddPlant, StarChart, PipesPools } from "./voynich-pages";
 export { CrownLetter, CodebreakerDesk, FrequencyChart, NewsSlips, LibraryVault, FREQ_CHART_TOP, NEWS_SLIPS } from "./voynich-objects";
+export { LighthouseStation, Steamer } from "./flannan-shapes";
+export { LighthouseStorm, SteamerDarkLight, ReliefShipSeas, LighthouseBeamDusk } from "./flannan-sea";
+export { HebridesMap, HEBRIDES_POINTS } from "./flannan-map";
+export { KeepersKitchen, CoatHooks, KITCHEN_CLOCK, COAT_HOOKS, coatCentre } from "./flannan-interior";
+export { WestLanding, EmptySeaCliffs, WEST_LANDING_CREVICE } from "./flannan-island";
--- docs/superpowers/sdd-ep04/snap/base1/package.json	2026-12-08 08:34:26
+++ package.json	2026-12-08 08:38:48
@@ -11,6 +11,7 @@
     "still:kit": "remotion still src/index.ts KitSheet docs/screenshots/kit-sheet.png",
     "still:kit02": "remotion still src/index.ts KitSheetEp02 docs/screenshots/kit-sheet-ep02.png",
     "still:kit03": "remotion still src/index.ts KitSheetEp03 docs/screenshots/kit-sheet-ep03.png",
+    "still:kit04": "remotion still src/index.ts KitSheetEp04 docs/screenshots/kit-sheet-ep04.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
