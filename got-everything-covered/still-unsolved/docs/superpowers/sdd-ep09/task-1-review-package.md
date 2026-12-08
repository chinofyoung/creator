# Ep09 Task 1 review package (concurrent Ep07/Ep08 episode edits excluded; Root.tsx may include Ep08 composition lines — not this task)

## package.json diff
```diff
--- docs/superpowers/sdd-ep09/snap/base1/package.json	2026-12-08 10:59:18
+++ package.json	2026-12-08 11:05:00
@@ -16,6 +16,7 @@
     "still:kit06": "remotion still src/index.ts KitSheetEp06 docs/screenshots/kit-sheet-ep06.png",
     "still:kit07": "remotion still src/index.ts KitSheetEp07 docs/screenshots/kit-sheet-ep07.png",
     "still:kit08": "remotion still src/index.ts KitSheetEp08 docs/screenshots/kit-sheet-ep08.png",
+    "still:kit09": "remotion still src/index.ts KitSheetEp09 docs/screenshots/kit-sheet-ep09.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
@@ -23,6 +24,7 @@
     "stills:ep05": "node scripts/render_beat_stills.mjs ep05",
     "stills:ep06": "node scripts/render_beat_stills.mjs ep06",
     "stills:ep07": "node scripts/render_beat_stills.mjs ep07",
+    "stills:ep08": "node scripts/render_beat_stills.mjs ep08",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-mary-celeste.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-roanoke.mp4 --codec=h264",
     "render:ep03": "remotion render src/index.ts Ep03 out/ep03-voynich.mp4 --codec=h264",
```

## src diff
```diff
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base1/src/KitSheetEp09.tsx src/KitSheetEp09.tsx
--- docs/superpowers/sdd-ep09/snap/base1/src/KitSheetEp09.tsx	1970-01-01 08:00:00
+++ src/KitSheetEp09.tsx	2026-12-08 11:06:41
@@ -0,0 +1,89 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import {
+  ARCHIVE_BOX,
+  ArchiveShelves,
+  BerlinClock,
+  BuriedSpade,
+  CipherDesk,
+  CourtyardScreen,
+  Desk,
+  Grain,
+  INK,
+  KRYPTOS_BANDS,
+  LampAndVignette,
+  LetterTexture,
+  MANILA,
+  MarkerCircle,
+  MarkerNote,
+  PHOTO,
+  Print,
+  StencilTitle,
+  TombDoorway,
+  Typed,
+} from "./kit";
+
+export const KIT09_W = 2160;
+export const KIT09_H = 3360;
+
+const SCENES: [string, React.ReactNode][] = [
+  ["COURTYARD SCREEN", <CourtyardScreen drift={0.2} />],
+  ["LETTERS · BANDS 0", <LetterTexture />],
+  ["LETTERS · BANDS 0.6", <LetterTexture bands={0.6} />],
+  ["LETTERS · BANDS 1", <LetterTexture bands={1} />],
+  ["LETTERS · FOCUS 1", <LetterTexture bands={1} focus={1} />],
+  ["CIPHER DESK", <CipherDesk drift={0.3} />],
+  ["BURIED SPADE", <BuriedSpade drift={0.3} />],
+  ["TOMB DOORWAY", <TombDoorway drift={0.2} />],
+  ["BERLIN CLOCK", <BerlinClock drift={0.2} />],
+  ["ARCHIVE SHELVES", <ArchiveShelves />],
+  ["ARCHIVE · LABELS OFF", <ArchiveShelves labels={false} drift={0.5} />],
+  ["COURTYARD · DRIFT 0.7", <CourtyardScreen drift={0.7} />],
+];
+
+const COLS = 3;
+const PW = 680;
+const PH = 540;
+const cell = (i: number) => ({ x: 50 + (i % COLS) * 710, y: 300 + Math.floor(i / COLS) * 600 });
+
+/** Ep09 (Kryptos) evidence art: every new scene, mid-states and three overlay-anchor checks. */
+export const KitSheetEp09: React.FC = () => {
+  const bw = 640;
+  const bh = (bw * 620) / 800;
+  const slot = (i: number) => ({ x: cell(i).x + 20, y: cell(i).y + 10 });
+  const a = slot(12);
+  const b = slot(13);
+  const c = slot(14);
+  const k4 = KRYPTOS_BANDS[3];
+  const ab = ARCHIVE_BOX;
+  return (
+    <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
+      <Desk cx={1080} cy={1700} w={KIT09_W} h={KIT09_H * 1.15} />
+      <StencilTitle lines={["CASE 09 · THE CODE NO ONE HAS BROKEN"]} x={60} y={70} size={100} />
+      <Typed text="EP09 EVIDENCE ART · KIT SHEET" x={64} y={210} size={34} color={MANILA} style={{ opacity: 0.75, letterSpacing: 2 }} />
+      {SCENES.map(([name, scene], i) => {
+        const { x, y } = cell(i);
+        return <Print key={name} x={x} y={y} w={PW} h={PH} rot={i % 2 ? 1 : -1} scene={scene} label={name} labelSize={34} pin={i % 3 === 1} />;
+      })}
+      {/* anchor check 1: tags off, red loop round the K4 band, marker "97" */}
+      <div style={{ position: "absolute", left: a.x, top: a.y, width: bw, height: bh, overflow: "hidden" }}>
+        <LetterTexture w={bw} h={bh} bands={1} focus={1} labels={false} />
+        <MarkerCircle x={((k4.x0 + k4.x1) / 2) * bw} y={k4.cy * bh} rx={((k4.x1 - k4.x0) / 2) * bw * 1.04} ry={((k4.y1 - k4.y0) / 2) * bh * 1.5} rot={-2} />
+        <MarkerNote text="97" x={14} y={k4.y0 * bh - 92} size={64} rot={-8} />
+      </div>
+      {/* anchor check 2: world clock with the clue-board marker note */}
+      <div style={{ position: "absolute", left: b.x, top: b.y, width: bw, height: bh, overflow: "hidden" }}>
+        <BerlinClock w={bw} h={bh} />
+        <MarkerNote text="WHAT DO THEY MEAN?" x={30} y={bh - 110} size={46} rot={-4} />
+      </div>
+      {/* anchor check 3: shelves, built-in tag off, typed tag and red loop on the box */}
+      <div style={{ position: "absolute", left: c.x, top: c.y, width: bw, height: bh, overflow: "hidden" }}>
+        <ArchiveShelves w={bw} h={bh} labels={false} />
+        <MarkerCircle x={ab.x * bw} y={ab.y * bh} rx={58} ry={66} rot={-4} />
+        <Typed text="SANBORN PAPERS" x={30} y={bh - 90} size={34} caret={false} style={{ background: PHOTO, padding: "4px 10px" }} />
+      </div>
+      <LampAndVignette cx={1080} cy={1700} w={KIT09_W} h={KIT09_H * 1.15} />
+      <Grain seed={12} w={KIT09_W} h={KIT09_H} />
+    </AbsoluteFill>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep09/snap/base1/src/Root.tsx	2026-12-08 10:59:18
+++ src/Root.tsx	2026-12-08 11:05:00
@@ -23,11 +23,15 @@
 import { timeline as ep06Timeline } from "./episodes/ep06/timeline";
 import { Ep07 } from "./episodes/ep07/Ep07";
 import { timeline as ep07Timeline } from "./episodes/ep07/timeline";
+import { Ep08 } from "./episodes/ep08/Ep08";
+import { timeline as ep08Timeline } from "./episodes/ep08/timeline";
 import { KitSheetEp08, KIT08_W, KIT08_H } from "./KitSheetEp08";
+import { KitSheetEp09, KIT09_W, KIT09_H } from "./KitSheetEp09";
 
 export const RemotionRoot: React.FC = () => (
   <>
     <Still id="KitSheetEp08" component={KitSheetEp08} width={KIT08_W} height={KIT08_H} />
+    <Still id="KitSheetEp09" component={KitSheetEp09} width={KIT09_W} height={KIT09_H} />
     <Still id="NoirHook" component={NoirHook} width={1080} height={1920} />
     <Still id="NoirBeat" component={NoirBeat} width={1080} height={1920} />
     <Still id="KitSheet" component={KitSheet} width={KIT_W} height={KIT_H} />
@@ -98,6 +102,15 @@
       fps={ep07Timeline.fps}
       width={ep07Timeline.width}
       height={ep07Timeline.height}
+      defaultProps={{ guides: false }}
+    />
+    <Composition
+      id="Ep08"
+      component={Ep08}
+      durationInFrames={ep08Timeline.totalFrames}
+      fps={ep08Timeline.fps}
+      width={ep08Timeline.width}
+      height={ep08Timeline.height}
       defaultProps={{ guides: false }}
     />
   </>
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base1/src/kit/scenes/index.ts src/kit/scenes/index.ts
--- docs/superpowers/sdd-ep09/snap/base1/src/kit/scenes/index.ts	2026-12-08 10:59:18
+++ src/kit/scenes/index.ts	2026-12-08 11:04:02
@@ -36,3 +36,6 @@
 export { CrtStatic, NewsDeskTv, BlankFigureTv, LivingRoomTv, BLANK_FIGURE_HEAD } from "./intrusion-tv";
 export { ChicagoTowers, BroadcastTower, MicrowaveDish, CHICAGO_ANTENNAS, TOWER_BEACON, MICROWAVE_DISH } from "./intrusion-city";
 export { SwitchRack, SWITCH_PIVOT } from "./intrusion-rack";
+export { CourtyardScreen, LetterTexture, randomLetters, COURTYARD_SCREEN, KRYPTOS_BANDS } from "./kryptos-screen";
+export { CipherDesk, BuriedSpade, TombDoorway, BURIED_SPADE, TOMB_CANDLE } from "./kryptos-objects";
+export { BerlinClock, ArchiveShelves, BERLIN_CLOCK, ARCHIVE_BOX } from "./kryptos-places";
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base1/src/kit/scenes/kryptos-objects.tsx src/kit/scenes/kryptos-objects.tsx
--- docs/superpowers/sdd-ep09/snap/base1/src/kit/scenes/kryptos-objects.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/kryptos-objects.tsx	2026-12-08 11:06:41
@@ -0,0 +1,235 @@
+import React from "react";
+import { rng } from "../inks";
+import { TITLE } from "../fonts";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { DeskLamp, TreeLine } from "./wow-shapes";
+
+const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
+
+/** A cipher wheel at (0,0): outer ring of alphabet ticks, a rotated inner disc, a hub. */
+const CipherWheel: React.FC<{ r: number; turn: number }> = ({ r, turn }) => (
+  <g>
+    <ellipse cx={6} cy={10} rx={r} ry={r} fill={D0} opacity={0.5} />
+    <circle r={r} fill={D3} stroke={D0} strokeWidth={4} />
+    <circle r={r * 0.66} fill={D4} stroke={D0} strokeWidth={3} transform={`rotate(${turn})`} />
+    {ABC.map((c, i) => {
+      const a = (i / 26) * 360;
+      return (
+        <g key={i} transform={`rotate(${a})`}>
+          <line x1={0} y1={-r} x2={0} y2={-r + 8} stroke={D0} strokeWidth={2} />
+          <text x={0} y={-r + 22} textAnchor="middle" fontFamily={TITLE} fontSize={r * 0.13} fill={D0}>
+            {c}
+          </text>
+          <text x={0} y={-r * 0.66 + 16} textAnchor="middle" fontFamily={TITLE} fontSize={r * 0.11} fill={D1} transform={`rotate(${turn})`}>
+            {ABC[(i + 7) % 26]}
+          </text>
+        </g>
+      );
+    })}
+    <circle r={r * 0.16} fill={D1} />
+    <circle r={r * 0.06} fill={D5} />
+  </g>
+);
+
+/** A pencil lying along +x from (0,0), length len. */
+const Pencil: React.FC<{ len: number }> = ({ len }) => (
+  <g>
+    <rect x={0} y={-8} width={len - 40} height={16} fill={D3} stroke={D0} strokeWidth={2} />
+    <line x1={0} y1={0} x2={len - 40} y2={0} stroke={D4} strokeWidth={3} opacity={0.7} />
+    <rect x={-22} y={-8} width={22} height={16} fill={D1} />
+    <path d={`M${len - 40},-8 L${len},0 L${len - 40},8 Z`} fill={D5} />
+    <path d={`M${len - 12},-2.4 L${len},0 L${len - 12},2.4 Z`} fill={D0} />
+  </g>
+);
+
+/**
+ * Beat 4: a work desk under a lamp: a sheet of graph paper with pencilled rows, two cipher wheels
+ * and two pencils in the lamp's pool of light. drift 0..1 turns the wheels' inner discs a little.
+ */
+export const CipherDesk: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("krydesk");
+  const r = rng(9031);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("pool")} cx="0.52" cy="0.6" r="0.55">
+          <stop offset="0" stopColor={D5} stopOpacity={0.55} />
+          <stop offset="1" stopColor={D5} stopOpacity={0} />
+        </radialGradient>
+      </defs>
+      <rect width={800} height={620} fill={D0} />
+      <rect y={170} width={800} height={450} fill={D1} />
+      <rect y={170} width={800} height={620} fill={`url(#${id("pool")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.5} color={D0} opacity={0.35} />
+      {/* graph paper */}
+      <g transform="translate(300,230) rotate(-6)">
+        <rect x={6} y={8} width={360} height={270} fill={D0} opacity={0.4} />
+        <rect width={360} height={270} fill={D5} />
+        <g stroke={D4} strokeWidth={1}>
+          {Array.from({ length: 19 }).map((_, i) => (
+            <line key={`v${i}`} x1={i * 20} y1={0} x2={i * 20} y2={270} />
+          ))}
+          {Array.from({ length: 14 }).map((_, i) => (
+            <line key={`h${i}`} x1={0} y1={i * 20} x2={360} y2={i * 20} />
+          ))}
+        </g>
+        <g stroke={D2} strokeWidth={3} strokeLinecap="round">
+          {Array.from({ length: 6 }).map((_, row) =>
+            Array.from({ length: 11 }).map((_, c) =>
+              r() > 0.2 ? <line key={`${row}-${c}`} x1={24 + c * 30} y1={36 + row * 40} x2={24 + c * 30 + 8 + r() * 8} y2={36 + row * 40 - 6} /> : null,
+            ),
+          )}
+        </g>
+      </g>
+      <g transform="translate(250,480)">
+        <CipherWheel r={110} turn={18 + drift * 40} />
+      </g>
+      <g transform="translate(660,480)">
+        <CipherWheel r={78} turn={-30 - drift * 30} />
+      </g>
+      <g transform="translate(470,500) rotate(-14)">
+        <Pencil len={230} />
+      </g>
+      <g transform="translate(620,250) rotate(112)">
+        <Pencil len={190} />
+      </g>
+      <g transform="translate(60,410) scale(0.85)">
+        <DeskLamp fill={D0} bulb={D6} />
+      </g>
+    </svg>
+  );
+};
+
+/** BuriedSpade's blade, where it enters the lawn (fractions of the 800 x 620 box). */
+export const BURIED_SPADE = { x: 430 / 800, y: 470 / 620 };
+
+/**
+ * Beat 6: a spade stuck upright in a mown lawn at dusk, a small mound of turned earth at its foot,
+ * a tree line on the horizon. drift 0..1 slides the low clouds.
+ */
+export const BuriedSpade: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("kryspade");
+  const hz = 360;
+  const bx = BURIED_SPADE.x * 800;
+  const by = BURIED_SPADE.y * 620;
+  const r = rng(9041);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D5} />
+        </linearGradient>
+        <linearGradient id={id("lawn")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <Blur id={id("b")} sd={10} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      <g fill={D3} opacity={0.5} filter={`url(#${id("b")})`}>
+        <rect x={-60 + drift * 60} y={120} width={380} height={18} rx={9} />
+        <rect x={420 + drift * 40} y={190} width={420} height={14} rx={7} />
+      </g>
+      <TreeLine seed={9042} x0={-20} x1={820} y={hz} hMin={40} hMax={110} fill={D1} />
+      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("lawn")})`} />
+      {/* mowing stripes */}
+      <g fill={D0} opacity={0.18}>
+        {[0, 2, 4].map((i) => (
+          <path key={i} d={`M${400 + (i - 3) * 60},${hz} L${400 + (i - 2) * 60},${hz} L${400 + (i - 2) * 300},620 L${400 + (i - 3) * 300},620 Z`} />
+        ))}
+      </g>
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={2.4} minR={0.4} color={D0} opacity={0.35} dir="up" />
+      <g stroke={D0} strokeWidth={2} opacity={0.5}>
+        {Array.from({ length: 60 }).map((_, i) => {
+          const x = r() * 800;
+          const y = hz + 30 + r() * 230;
+          return <line key={i} x1={x} y1={y} x2={x + (r() - 0.5) * 6} y2={y - 6 - r() * 6} />;
+        })}
+      </g>
+      <ellipse cx={bx + 10} cy={by + 26} rx={170} ry={22} fill={D0} opacity={0.35} filter={`url(#${id("b")})`} />
+      {/* turned earth */}
+      <path d={`M${bx - 120},${by + 18} Q${bx - 60},${by - 26} ${bx + 10},${by - 4} Q${bx + 80},${by - 20} ${bx + 120},${by + 16} Z`} fill={D0} />
+      <g fill={D1}>
+        <circle cx={bx - 70} cy={by + 2} r={7} />
+        <circle cx={bx + 60} cy={by} r={6} />
+      </g>
+      {/* the spade, leaning slightly */}
+      <g transform={`translate(${bx},${by}) rotate(8)`} fill={D0}>
+        <path d="M-30,0 L-30,-58 Q0,-70 30,-58 L30,0 Z" />
+        <rect x={-6} y={-300} width={12} height={250} />
+        <line x1={-3} y1={-292} x2={-3} y2={-70} stroke={D4} strokeWidth={2.5} opacity={0.6} />
+        <path d="M-30,-300 L30,-300 L30,-350 L-30,-350 Z M-19,-310 L19,-310 L19,-340 L-19,-340 Z" fillRule="evenodd" />
+      </g>
+    </svg>
+  );
+};
+
+/** TombDoorway's candle flame (fractions of the 800 x 620 box). */
+export const TOMB_CANDLE = { x: 190 / 800, y: 446 / 620 };
+
+/**
+ * Beat 6: a sealed doorway in a stone wall, the opening plastered over and pressed with rows of oval
+ * seal marks, a single candle on the floor throwing a warm-pale glow up the stones. drift 0..1
+ * flickers the flame.
+ */
+export const TombDoorway: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("krytomb");
+  const floor = 540;
+  const cx = TOMB_CANDLE.x * 800;
+  const cy = TOMB_CANDLE.y * 620;
+  const fl = 1 + 0.08 * Math.sin(drift * 40);
+  const r = rng(9051);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("glow")} cx={cx / 800} cy={cy / 620} r="0.75" gradientUnits="objectBoundingBox">
+          <stop offset="0" stopColor={D6} stopOpacity={0.55} />
+          <stop offset="0.5" stopColor={D4} stopOpacity={0.15} />
+          <stop offset="1" stopColor={D0} stopOpacity={0} />
+        </radialGradient>
+        <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D6} stopOpacity={0.8} />
+          <stop offset="1" stopColor={D6} stopOpacity={0} />
+        </radialGradient>
+      </defs>
+      <rect width={800} height={620} fill={D1} />
+      {/* stone courses */}
+      <g fill={D2} stroke={D0} strokeWidth={3}>
+        {Array.from({ length: 9 }).map((_, row) =>
+          Array.from({ length: 7 }).map((_, c) => {
+            const bw = 130;
+            const x = c * bw - (row % 2 ? 65 : 0) - 20 + (r() - 0.5) * 6;
+            return <rect key={`${row}-${c}`} x={x} y={row * 62} width={bw - 4} height={58} opacity={0.6 + r() * 0.4} />;
+          }),
+        )}
+      </g>
+      {/* doorway: jambs, lintel, plastered seal */}
+      <rect x={270} y={110} width={260} height={floor - 110} fill={D0} />
+      <rect x={290} y={150} width={220} height={floor - 150} fill={D3} />
+      <rect x={240} y={96} width={320} height={58} fill={D2} stroke={D0} strokeWidth={4} />
+      <g fill="none" stroke={D2} strokeWidth={3}>
+        {Array.from({ length: 5 }).map((_, row) =>
+          Array.from({ length: 3 }).map((_, c) => <ellipse key={`${row}-${c}`} cx={340 + c * 60} cy={200 + row * 66} rx={20} ry={28} />),
+        )}
+      </g>
+      <g stroke={D2} strokeWidth={2} opacity={0.6}>
+        <path d="M300,420 L350,446 L338,500" fill="none" />
+      </g>
+      <rect width={800} height={620} fill={`url(#${id("glow")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.5} color={D0} opacity={0.4} />
+      <rect y={floor} width={800} height={620 - floor} fill={D0} />
+      <rect y={floor} width={800} height={6} fill={D2} />
+      {/* the candle */}
+      <ellipse cx={cx} cy={floor + 4} rx={40} ry={7} fill={D1} />
+      <rect x={cx - 13} y={cy + 24} width={26} height={floor - cy - 20} fill={D5} />
+      <rect x={cx + 4} y={cy + 24} width={9} height={floor - cy - 20} fill={D4} />
+      <line x1={cx} y1={cy + 24} x2={cx} y2={cy + 12} stroke={D0} strokeWidth={2} />
+      <circle cx={cx} cy={cy} r={70 * fl} fill={`url(#${id("halo")})`} />
+      <g transform={`translate(${cx},${cy + 14}) scale(1,${fl})`}>
+        <path d="M0,-38 Q12,-14 9,-4 Q6,6 0,6 Q-6,6 -9,-4 Q-12,-14 0,-38 Z" fill={D6} />
+        <path d="M0,-18 Q5,-8 4,-2 Q2,3 0,3 Q-2,3 -4,-2 Q-5,-8 0,-18 Z" fill={D4} />
+      </g>
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base1/src/kit/scenes/kryptos-places.tsx src/kit/scenes/kryptos-places.tsx
--- docs/superpowers/sdd-ep09/snap/base1/src/kit/scenes/kryptos-places.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/kryptos-places.tsx	2026-12-08 11:03:58
@@ -0,0 +1,195 @@
+import React from "react";
+import { INK, PHOTO, rng } from "../inks";
+import { TYPE } from "../fonts";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+
+/** BerlinClock anchors: the clock drum and the orbit model on top (fractions of the 800 x 620 box). */
+export const BERLIN_CLOCK = { drum: { x: 360 / 800, y: 262 / 620 }, top: { x: 360 / 800, y: 120 / 620 } };
+
+/**
+ * Beat 8: a world-clock column on a wide paved plaza: a stepped base, a slim column, a segmented
+ * drum, and an orbit model (a ball with three rings) on a rod above it; a needle-and-ball TV tower
+ * stands on the skyline behind. drift 0..1 turns the drum's panel light and the orbit balls.
+ */
+export const BerlinClock: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("kryclock");
+  const ground = 500;
+  const cx = BERLIN_CLOCK.drum.x * 800;
+  const dy = BERLIN_CLOCK.drum.y * 620;
+  const ty = BERLIN_CLOCK.top.y * 620;
+  const panels = 10;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D5} />
+        </linearGradient>
+        <linearGradient id={id("plaza")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D3} />
+          <stop offset="1" stopColor={D1} />
+        </linearGradient>
+        <Blur id={id("b")} sd={10} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={ground} bands={7} maxR={2.4} minR={0.4} color={D0} opacity={0.35} />
+      {/* TV tower and low blocks on the skyline */}
+      <g fill={D2}>
+        <rect x={620} y={70} width={4} height={60} />
+        <path d={`M614,${ground} L617,180 L627,180 L630,${ground} Z`} />
+        <circle cx={622} cy={196} r={30} />
+        <rect x={606} y={222} width={32} height={8} />
+      </g>
+      <g fill={D2} opacity={0.85}>
+        {[[0, 120], [90, 80], [160, 140], [470, 90], [690, 120], [760, 70]].map(([x, hh]) => (
+          <rect key={x} x={x} y={ground - hh} width={92} height={hh} />
+        ))}
+      </g>
+      {/* paved plaza in perspective */}
+      <rect y={ground} width={800} height={620 - ground} fill={`url(#${id("plaza")})`} />
+      <g stroke={D1} strokeWidth={2} opacity={0.7}>
+        {Array.from({ length: 13 }).map((_, i) => (
+          <line key={i} x1={cx + (i - 6) * 30} y1={ground} x2={cx + (i - 6) * 190} y2={620} />
+        ))}
+        {[520, 550, 590].map((y) => (
+          <line key={y} x1={0} y1={y} x2={800} y2={y} />
+        ))}
+      </g>
+      <ellipse cx={cx + 30} cy={ground + 30} rx={140} ry={16} fill={D0} opacity={0.4} filter={`url(#${id("b")})`} />
+      {/* base and column */}
+      <g fill={D0}>
+        <rect x={cx - 70} y={ground + 6} width={140} height={18} />
+        <rect x={cx - 50} y={ground - 10} width={100} height={18} />
+        <rect x={cx - 14} y={dy + 40} width={28} height={ground - dy - 48} />
+      </g>
+      {/* drum */}
+      <ellipse cx={cx} cy={dy + 40} rx={96} ry={14} fill={D0} />
+      <rect x={cx - 96} y={dy - 40} width={192} height={80} fill={D1} />
+      {Array.from({ length: panels + 1 }).map((_, i) => {
+        const o = (drift * 3) % 1;
+        const a0 = Math.max(0, (Math.PI * (i - 1 + o)) / panels);
+        const a1 = Math.min(Math.PI, (Math.PI * (i + o)) / panels);
+        const x0 = cx - 96 * Math.cos(a0);
+        const x1 = cx - 96 * Math.cos(a1);
+        if (x1 <= x0) return null;
+        const lit = Math.sin((a0 + a1) / 2 - 0.5);
+        return (
+          <g key={i}>
+            <rect x={x0} y={dy - 40} width={x1 - x0} height={80} fill={lit > 0 ? D4 : D2} opacity={0.4 + 0.5 * Math.abs(lit)} />
+            <line x1={x0} y1={dy - 40} x2={x0} y2={dy + 40} stroke={D0} strokeWidth={2} />
+            <g stroke={D0} strokeWidth={2} opacity={0.6}>
+              <line x1={x0 + (x1 - x0) * 0.25} y1={dy - 22} x2={x0 + (x1 - x0) * 0.75} y2={dy - 22} />
+              <line x1={x0 + (x1 - x0) * 0.25} y1={dy + 4} x2={x0 + (x1 - x0) * 0.65} y2={dy + 4} />
+            </g>
+          </g>
+        );
+      })}
+      <ellipse cx={cx} cy={dy - 40} rx={96} ry={14} fill={D2} stroke={D0} strokeWidth={3} />
+      <ellipse cx={cx} cy={dy + 40} rx={96} ry={14} fill="none" stroke={D0} strokeWidth={3} />
+      {/* orbit model */}
+      <line x1={cx} y1={dy - 44} x2={cx} y2={ty} stroke={D0} strokeWidth={6} />
+      <g transform={`translate(${cx},${ty - 30})`} fill="none" stroke={D0} strokeWidth={4}>
+        {[0, 60, 120].map((a, i) => {
+          const t = drift * Math.PI * 2 + i * 2.1;
+          return (
+            <g key={a} transform={`rotate(${a})`}>
+              <ellipse rx={62} ry={20} />
+              <circle cx={62 * Math.cos(t)} cy={20 * Math.sin(t)} r={6} fill={D0} />
+            </g>
+          );
+        })}
+        <circle r={14} fill={D0} />
+        <circle cx={-4} cy={-4} r={4} fill={D5} stroke="none" />
+      </g>
+    </svg>
+  );
+};
+
+/** ArchiveShelves: the tagged box (fractions of the 800 x 620 box). */
+export const ARCHIVE_BOX = { x: 418 / 800, y: 316 / 620 };
+
+/**
+ * Beat 10: rows of archive shelving under a hanging lamp, packed with document boxes; one box in the
+ * middle bay is lighter and pulled half out. labels shows one built-in typed tag "SANBORN PAPERS"
+ * (42 px in the box) hung on a string from that box; turn off to overlay your own.
+ */
+export const ArchiveShelves: React.FC<SceneProps & { labels?: boolean }> = ({ w, h, drift = 0, labels = true }) => {
+  const id = useIds("kryarch");
+  const r = rng(9061);
+  const shelves = [150, 260, 370, 480];
+  const bays = [
+    [40, 270],
+    [290, 520],
+    [540, 770],
+  ];
+  const bx = ARCHIVE_BOX.x * 800;
+  const by = ARCHIVE_BOX.y * 620;
+  const tag = "SANBORN PAPERS";
+  const ts = 42;
+  const tw = tag.length * ts * 0.6 + 20;
+  const tx = 400 - tw / 2;
+  const tyTop = 470;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <radialGradient id={id("lamp")} cx="0.5" cy="0.25" r="0.65">
+          <stop offset="0" stopColor={D5} stopOpacity={0.5} />
+          <stop offset="1" stopColor={D5} stopOpacity={0} />
+        </radialGradient>
+      </defs>
+      <rect width={800} height={620} fill={D0} />
+      <rect width={800} height={620} fill={`url(#${id("lamp")})`} />
+      {bays.map(([x0, x1], b) => (
+        <g key={b}>
+          <rect x={x0} y={40} width={x1 - x0} height={560} fill={D1} />
+          {shelves.map((sy, s) => {
+            const boxes: React.ReactNode[] = [];
+            let x = x0 + 8;
+            let k = 0;
+            while (x < x1 - 30) {
+              const bw = 40 + r() * 26;
+              const w2 = Math.min(bw, x1 - 8 - x);
+              const special = b === 1 && s === 1 && k === 2;
+              const bh = 78 + r() * 10;
+              if (!special) {
+                boxes.push(
+                  <g key={k}>
+                    <rect x={x} y={sy + 100 - bh} width={w2 - 4} height={bh} fill={r() > 0.5 ? D2 : D3} />
+                    <rect x={x + w2 * 0.2} y={sy + 100 - bh + 14} width={w2 * 0.5} height={14} fill={D4} opacity={0.7} />
+                  </g>,
+                );
+              }
+              x += w2;
+              k++;
+            }
+            return <g key={s}>{boxes}</g>;
+          })}
+          {shelves.map((sy) => (
+            <rect key={sy} x={x0} y={sy + 100} width={x1 - x0} height={10} fill={D0} />
+          ))}
+          <rect x={x0} y={40} width={8} height={560} fill={D0} />
+          <rect x={x1 - 8} y={40} width={8} height={560} fill={D0} />
+        </g>
+      ))}
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.5} color={D0} opacity={0.4} />
+      {/* the pulled-out box, lit */}
+      <rect x={bx - 36} y={by - 48} width={84} height={98} fill={D5} stroke={D0} strokeWidth={3} />
+      <rect x={bx - 36} y={by - 48} width={84} height={14} fill={D6} />
+      <rect x={bx - 20} y={by - 16} width={48} height={18} fill={D3} />
+      {/* hanging lamp */}
+      <line x1={400 + drift * 6} y1={0} x2={400 + drift * 6} y2={22} stroke={D0} strokeWidth={3} />
+      <path d={`M${370 + drift * 6},40 L${430 + drift * 6},40 L${416 + drift * 6},20 L${384 + drift * 6},20 Z`} fill={D0} />
+      <ellipse cx={400 + drift * 6} cy={40} rx={30} ry={5} fill={D6} />
+      {labels ? (
+        <g>
+          <line x1={bx + 6} y1={by + 50} x2={400} y2={tyTop} stroke={PHOTO} strokeWidth={2.5} opacity={0.9} />
+          <rect x={tx} y={tyTop} width={tw} height={ts * 1.35} fill={PHOTO} />
+          <circle cx={400} cy={tyTop + 10} r={4} fill={INK} />
+          <text x={tx + 10} y={tyTop + ts * 1.04} fontFamily={TYPE} fontSize={ts} fill={INK} letterSpacing={1}>
+            {tag}
+          </text>
+        </g>
+      ) : null}
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base1/src/kit/scenes/kryptos-screen.tsx src/kit/scenes/kryptos-screen.tsx
--- docs/superpowers/sdd-ep09/snap/base1/src/kit/scenes/kryptos-screen.tsx	1970-01-01 08:00:00
+++ src/kit/scenes/kryptos-screen.tsx	2026-12-08 11:06:41
@@ -0,0 +1,223 @@
+import React from "react";
+import { INK, PHOTO, rng } from "../inks";
+import { TITLE, TYPE } from "../fonts";
+import { clamp01 } from "../anim";
+import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
+import { RoundTree } from "./wow-shapes";
+
+/** Seeded random capital letters: abstract texture only, never the real ciphertext. */
+export const randomLetters = (seed: number, n: number) => {
+  const r = rng(seed);
+  return Array.from({ length: n }).map(() => String.fromCharCode(65 + Math.floor(r() * 26)));
+};
+
+/** CourtyardScreen anchor: middle of the S-curved screen (fractions of the 800 x 620 box). */
+export const COURTYARD_SCREEN = { x: 430 / 800, y: 330 / 620 };
+
+/**
+ * Beat 1: a quiet courtyard: a building wall with windows behind, a tall S-curved screen standing on
+ * the plaza with an abstract letter texture cut over it, a petrified-wood trunk on its left and a
+ * still pool in front. The screen is drawn in the slate inks, lit and shadowed along its curve.
+ * drift 0..1 moves the ripples on the pool.
+ */
+export const CourtyardScreen: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
+  const id = useIds("kryyard");
+  const ground = 470;
+  const x0 = 200;
+  const x1 = 700;
+  const steps = 46;
+  const col = Array.from({ length: steps + 1 }).map((_, i) => {
+    const t = i / steps;
+    const d = Math.sin(t * Math.PI * 2);
+    const yb = ground + 22 * d;
+    const yt = yb - 300 * (1 + 0.2 * d);
+    return { x: x0 + (x1 - x0) * t, yt, yb, lit: Math.cos(t * Math.PI * 2) };
+  });
+  const outline =
+    `M${col.map((c) => `${c.x.toFixed(1)},${c.yt.toFixed(1)}`).join(" L")} ` +
+    `L${[...col].reverse().map((c) => `${c.x.toFixed(1)},${c.yb.toFixed(1)}`).join(" L")} Z`;
+  const tiny = randomLetters(9011, 18);
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="1" stopColor={D4} />
+        </linearGradient>
+        <pattern id={id("let")} width={90} height={26} patternUnits="userSpaceOnUse">
+          {tiny.map((c, i) => (
+            <text key={i} x={(i % 9) * 10 + (i > 8 ? 5 : 0)} y={i > 8 ? 24 : 11} fontFamily={TITLE} fontSize={11} fill={D5}>
+              {c}
+            </text>
+          ))}
+        </pattern>
+        <clipPath id={id("clip")}>
+          <path d={outline} />
+        </clipPath>
+        <Blur id={id("b")} sd={10} />
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
+      {/* building behind: a long wall with rows of windows */}
+      <rect x={0} y={90} width={800} height={ground - 90} fill={D1} />
+      <g fill={D2} opacity={0.8}>
+        {[120, 200, 280, 360].map((y) =>
+          Array.from({ length: 13 }).map((_, i) => <rect key={`${y}-${i}`} x={14 + i * 62} y={y} width={40} height={52} />),
+        )}
+      </g>
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={ground} bands={6} maxR={2.5} minR={0.5} color={D0} opacity={0.4} />
+      {/* plaza */}
+      <rect y={ground - 6} width={800} height={620 - ground + 6} fill={D2} />
+      <g stroke={D1} strokeWidth={2} opacity={0.6}>
+        {[500, 540, 590].map((y) => (
+          <line key={y} x1={0} y1={y} x2={800} y2={y} />
+        ))}
+      </g>
+      <g transform={`translate(46,${ground})`}>
+        <RoundTree h={260} fill={D0} seed={4} />
+      </g>
+      <g transform={`translate(740,${ground})`}>
+        <RoundTree h={240} fill={D0} seed={7} />
+      </g>
+      {/* screen shadow on the plaza */}
+      <ellipse cx={460} cy={ground + 22} rx={260} ry={18} fill={D0} opacity={0.5} filter={`url(#${id("b")})`} />
+      {/* the S-curved screen: shaded strips, then the letter texture */}
+      <g clipPath={`url(#${id("clip")})`}>
+        <rect x={x0} y={90} width={x1 - x0} height={430} fill={D2} />
+        {col.slice(0, -1).map((c, i) => (
+          <rect
+            key={i}
+            x={c.x}
+            y={90}
+            width={(x1 - x0) / steps + 0.6}
+            height={430}
+            fill={c.lit > 0 ? D4 : D0}
+            opacity={Math.abs(c.lit) * (c.lit > 0 ? 0.55 : 0.6)}
+          />
+        ))}
+        <rect x={x0} y={90} width={x1 - x0} height={430} fill={`url(#${id("let")})`} opacity={0.75} />
+      </g>
+      <path d={outline} fill="none" stroke={D0} strokeWidth={4} />
+      {/* petrified-wood trunk: a squat log section standing upright */}
+      <g transform={`translate(150,${ground + 8})`}>
+        <path d="M-44,0 L-40,-150 Q0,-166 40,-150 L46,0 Q0,12 -44,0 Z" fill={D0} />
+        <ellipse cx={0} cy={-152} rx={40} ry={11} fill={D3} />
+        <ellipse cx={0} cy={-152} rx={24} ry={6} fill="none" stroke={D2} strokeWidth={2} />
+        <g stroke={D2} strokeWidth={3} opacity={0.8} fill="none">
+          <path d="M-26,-140 Q-30,-70 -22,-6" />
+          <path d="M-4,-142 Q2,-80 -6,-4" />
+          <path d="M20,-140 Q26,-60 24,-4" />
+        </g>
+      </g>
+      {/* still pool in front */}
+      <ellipse cx={560} cy={560} rx={190} ry={34} fill={D1} />
+      <ellipse cx={560} cy={556} rx={176} ry={26} fill={D4} opacity={0.55} />
+      <g stroke={D5} strokeWidth={2} opacity={0.5} fill="none">
+        {[0, 1, 2].map((i) => {
+          const k = (drift + i / 3) % 1;
+          return <ellipse key={i} cx={600} cy={556} rx={20 + k * 120} ry={3 + k * 16} opacity={1 - k} />;
+        })}
+      </g>
+    </svg>
+  );
+};
+
+const ROWS = 14;
+const COLS = 24;
+const ROW0 = 72;
+const PITCH = 38.5;
+const BAND_ROWS: [number, number][] = [
+  [0, 2],
+  [3, 6],
+  [7, 11],
+  [12, 13],
+];
+const rowTop = (r: number) => ROW0 + r * PITCH - 30;
+
+/** The four bands of LetterTexture as fractions of the 800 x 620 box: y0/y1 edges, cy centre; x0/x1 text span. */
+export const KRYPTOS_BANDS = BAND_ROWS.map(([a, b]) => ({
+  y0: rowTop(a) / 620,
+  y1: (rowTop(b) + PITCH) / 620,
+  cy: (rowTop(a) + rowTop(b) + PITCH) / 2 / 620,
+  x0: 120 / 800,
+  x1: 780 / 800,
+}));
+
+/**
+ * Beats 3 and 7: a close-up of the cut screen: rows of seeded random stencil letters glowing through
+ * a dark plate. bands 0..1 draws pale brackets down the left edge round the four bands in turn;
+ * focus 0..1 dims the first three bands and lifts the short fourth (K4) band. labels shows built-in
+ * typed tags "K1".."K4" (42 px in the box) beside the brackets; turn off to overlay marker labels.
+ */
+export const LetterTexture: React.FC<SceneProps & { bands?: number; focus?: number; labels?: boolean }> = ({
+  w,
+  h,
+  drift = 0,
+  bands = 0,
+  focus = 0,
+  labels = true,
+}) => {
+  const id = useIds("krylet");
+  const letters = randomLetters(9021, ROWS * COLS);
+  const f = clamp01(focus);
+  const bandOf = (r: number) => BAND_ROWS.findIndex(([a, b]) => r >= a && r <= b);
+  const ts = 42;
+  return (
+    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
+      <defs>
+        <linearGradient id={id("plate")} x1="0" y1="0" x2="1" y2="1">
+          <stop offset="0" stopColor={D2} />
+          <stop offset="0.5" stopColor={D1} />
+          <stop offset="1" stopColor={D0} />
+        </linearGradient>
+        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
+          <stop offset="0" stopColor={D5} stopOpacity={0.5} />
+          <stop offset="1" stopColor={D5} stopOpacity={0} />
+        </radialGradient>
+      </defs>
+      <rect width={800} height={620} fill={`url(#${id("plate")})`} />
+      <ellipse cx={300 + drift * 200} cy={260} rx={420} ry={260} fill={`url(#${id("glow")})`} />
+      {/* lift behind the K4 band */}
+      <rect x={110} y={rowTop(12) - 2} width={690} height={PITCH * 2 + 4} fill={D3} opacity={0.55 * f} />
+      <g fontFamily={TITLE} fontSize={31} fontWeight={800}>
+        {Array.from({ length: ROWS }).map((_, r) => {
+          const k4 = bandOf(r) === 3;
+          return (
+            <g key={r} fill={k4 ? D6 : D5} opacity={k4 ? 0.85 + 0.15 * f : 0.85 - 0.55 * f}>
+              {Array.from({ length: COLS }).map((_, c) => (
+                <text key={c} x={124 + c * 27.5} y={ROW0 + r * PITCH}>
+                  {letters[r * COLS + c]}
+                </text>
+              ))}
+            </g>
+          );
+        })}
+      </g>
+      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.5} color={D0} opacity={0.35} />
+      {/* brackets */}
+      <g stroke={D6} strokeWidth={4} fill="none" strokeLinecap="round">
+        {BAND_ROWS.map(([a, b], i) => {
+          const p = clamp01(bands * 4 - i);
+          if (p <= 0) return null;
+          const y0 = rowTop(a) + 4;
+          const y1 = rowTop(b) + PITCH - 4;
+          const ym = y0 + (y1 - y0) * p;
+          return <path key={i} d={`M112,${y0} L98,${y0} L98,${ym}${p >= 1 ? ` L112,${y1}` : ""}`} opacity={0.9} />;
+        })}
+      </g>
+      {labels
+        ? BAND_ROWS.map(([a, b], i) => {
+            if (clamp01(bands * 4 - i) < 1) return null;
+            const cy = (rowTop(a) + rowTop(b) + PITCH) / 2;
+            return (
+              <g key={i}>
+                <rect x={10} y={cy - ts * 0.68} width={ts * 1.24 + 16} height={ts * 1.36} fill={PHOTO} />
+                <text x={18} y={cy + ts * 0.34} fontFamily={TYPE} fontSize={ts} fill={INK}>
+                  {`K${i + 1}`}
+                </text>
+              </g>
+            );
+          })
+        : null}
+    </svg>
+  );
+};
```
