# Ep02 Task 4 review package (diff of src/episodes/ep02 and ep02 timeline.json vs snap/base4)
diff -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/Ep02.tsx src/episodes/ep02/Ep02.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/Ep02.tsx	2026-12-08 02:17:10
+++ src/episodes/ep02/Ep02.tsx	2026-12-08 02:23:02
@@ -8,9 +8,13 @@
 import { Beat04Armada } from "./scenes/Beat04Armada";
 import { Beat05Deserted } from "./scenes/Beat05Deserted";
 import { Beat06Croatoan } from "./scenes/Beat06Croatoan";
-import { makePlaceholder } from "./scenes/parts/Placeholder";
+import { Beat07NoCross } from "./scenes/Beat07NoCross";
+import { Beat08Island } from "./scenes/Beat08Island";
+import { Beat09Storm } from "./scenes/Beat09Storm";
+import { Beat10Theories } from "./scenes/Beat10Theories";
+import { Beat11StillDigging } from "./scenes/Beat11StillDigging";
 
-/** Beat number -> scene (each gets its beat-local frame; see BeatProps). Task 4 replaces 7-11. */
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
   2: Beat02Roanoke,
@@ -18,11 +22,11 @@
   4: Beat04Armada,
   5: Beat05Deserted,
   6: Beat06Croatoan,
-  7: makePlaceholder(7, "NO CROSS · NONE STAMP"),
-  8: makePlaceholder(8, "CROATOAN ISLAND · DUSK"),
-  9: makePlaceholder(9, "STORM · NEVER RETURNED"),
-  10: makePlaceholder(10, "THREE THEORIES"),
-  11: makePlaceholder(11, "DIG · CASE OPEN"),
+  7: Beat07NoCross,
+  8: Beat08Island,
+  9: Beat09Storm,
+  10: Beat10Theories,
+  11: Beat11StillDigging,
 };
 
 /** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
diff -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat03VirginiaDare.tsx src/episodes/ep02/scenes/Beat03VirginiaDare.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat03VirginiaDare.tsx	2026-12-08 02:17:10
+++ src/episodes/ep02/scenes/Beat03VirginiaDare.tsx	2026-12-08 02:21:07
@@ -3,7 +3,7 @@
 import { BeatProps, sfxLocalAll } from "../timeline";
 import { DeskBase } from "./parts/DeskBase";
 
-const TITLE = "BIRTH RECORD · ROANOKE";
+const TITLE = "COLONY RECORD · ROANOKE";
 const LINES = ["VIRGINIA DARE · B. AUG 1587", "GRANDDAUGHTER OF J. WHITE"];
 // The title is pre-typed on the card; the typewriter cue types the two record lines.
 const ALL = TITLE.length + LINES.reduce((n, l) => n + l.length, 0);
diff -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat06Croatoan.tsx src/episodes/ep02/scenes/Beat06Croatoan.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat06Croatoan.tsx	2026-12-08 02:17:10
+++ src/episodes/ep02/scenes/Beat06Croatoan.tsx	2026-12-08 02:21:07
@@ -2,10 +2,8 @@
 import { CarvedPost, DeskStage, Print, progressAt } from "../../../kit";
 import { BeatProps, sfxLocal } from "../timeline";
 import { DeskBase } from "./parts/DeskBase";
+import { POST_LABEL, POST_PRINT } from "./parts/PostPrint";
 
-// image area 908 x 704 (= 800:620, so CARVED_POST_WORD maps exactly); label margin 72
-export const POST_PRINT = { x: 46, y: 370, w: 960, h: 802, rot: -1.2, border: 26, bottom: 72 };
-
 /**
  * CarvedPost carves letter i over the first 40% of its 1/8 slot, so the last letter is whole at
  * reveal 0.925 (the last ~7.5% is idle). The first cut starts on the carve cue (88, as "Croatoan" is
@@ -29,7 +27,7 @@
   return (
     <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 - 60 * lean }} seed={5.0} push={0.045}>
       <DeskBase />
-      <Print {...POST_PRINT} enter={enter} from="right" pin={{ x: 480, y: 18 }} label="EXHIBIT B · THE POST" scene={<CarvedPost reveal={reveal} />} />
+      <Print {...POST_PRINT} enter={enter} from="right" pin={{ x: 480, y: 18 }} label={POST_LABEL} scene={<CarvedPost reveal={reveal} />} />
     </DeskStage>
   );
 };
diff -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat07NoCross.tsx src/episodes/ep02/scenes/Beat07NoCross.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat07NoCross.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat07NoCross.tsx	2026-12-08 07:25:26
@@ -0,0 +1,61 @@
+import React from "react";
+import { CARVED_POST_WORD, CarvedPost, DeskStage, easeInOutCubic, IndexCard, lerp, Pin, Print, printPoint, progressAt, RedString, rotPt, Stamp } from "../../../kit";
+import { beat, BeatProps, chunkLocal, sfxLocal } from "../timeline";
+import { CarryCamera } from "./parts/CarryCamera";
+import { DeskBase } from "./parts/DeskBase";
+import { MarkerCross } from "./parts/MarkerCross";
+import { POST_LABEL, POST_PRINT } from "./parts/PostPrint";
+
+// The post print eases from its beat 6 spot to the top right (image area 648 x 502, ~800:620).
+const POST_SMALL = { ...POST_PRINT, x: 240, y: 344, w: 700, h: 600, rot: 1.5 };
+const CARD = { x: 80, y: 962, w: 830, h: 368, rot: -2 };
+const CARD_PIN: [number, number] = [770, 26];
+const TITLE = "THE AGREEMENT · 1587";
+const LINES = ["IF IN DISTRESS:", "CARVE A CROSS"];
+// Beat 6's camera (see Beat06Croatoan): held over the cut so CROATOAN doesn't jump.
+const B6 = { push: 0.045, seed: 5.0 };
+const B7 = { seed: 6.4 };
+
+/**
+ * Beat 7: opens on beat 6's last framing, the post print with CROATOAN whole. The print eases up to
+ * the top right as the agreement card slides in and types "IF IN DISTRESS: CARVE A CROSS"
+ * (typewriter cue). On "they'd carve a cross" the marker draws a cross; on "no cross" NONE is stamped
+ * (stamp cue); red string runs from the card to the word on the post and is pinned (pin cue).
+ */
+export const Beat07NoCross: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(7, "typewriter"); // 0
+  const stamp = sfxLocal(7, "stamp"); // 153
+  const pin = sfxLocal(7, "pin"); // 164
+  const move = easeInOutCubic(progressAt(f, 6, 26));
+  const post = {
+    ...POST_SMALL,
+    x: lerp(POST_PRINT.x, POST_SMALL.x, move),
+    y: lerp(POST_PRINT.y, POST_SMALL.y, move),
+    w: lerp(POST_PRINT.w, POST_SMALL.w, move),
+    h: lerp(POST_PRINT.h, POST_SMALL.h, move),
+    rot: lerp(POST_PRINT.rot, POST_SMALL.rot, move),
+  };
+  const enter = progressAt(f, 8, 22);
+  const type = progressAt(f, tw + 10, 42);
+  const cross = progressAt(f, chunkLocal(7, 2) + 10, 18);
+  const stampP = progressAt(f, stamp - 7, 12); // impact at progress 0.6 -> on the cue
+  const string = progressAt(f, pin - 14, 14);
+  const from = rotPt([CARD.x + CARD_PIN[0], CARD.y + CARD_PIN[1]], [CARD.x + CARD.w / 2, CARD.y + CARD.h / 2], CARD.rot);
+  // pinned just under the word's right half, so the string never crosses the letters
+  const to = printPoint(POST_SMALL, CARVED_POST_WORD.x + CARVED_POST_WORD.w * 0.72, CARVED_POST_WORD.y + CARVED_POST_WORD.h + 0.07);
+  const b6 = beat(6).durationInFrames;
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 800 + 60 * move }} seed={B7.seed}>
+      <CarryCamera prev={{ ...B6, frame: b6 - 1, duration: b6 }} cur={{ ...B7, frame: f, duration: d }} release={move}>
+        <DeskBase />
+        <Print {...post} pin={{ x: post.w / 2, y: 18 }} label={POST_LABEL} scene={<CarvedPost />} />
+        <IndexCard {...CARD} title={TITLE} lines={LINES} size={50} titleSize={36} typeProgress={type} enter={enter} from="left" pin={{ x: CARD_PIN[0], y: CARD_PIN[1] }}>
+          <MarkerCross x={700} y={140} size={110} progress={cross} />
+          <Stamp x={560} y={296} text="NONE" size={96} rot={-8} dropScale={1.4} progress={stampP} />
+        </IndexCard>
+        <RedString from={from} to={to} sag={40} progress={string} />
+        <Pin x={to[0]} y={to[1]} size={34} progress={progressAt(f, pin - 3, 5)} />
+      </CarryCamera>
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat08Island.tsx src/episodes/ep02/scenes/Beat08Island.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat08Island.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat08Island.tsx	2026-12-08 02:21:56
@@ -0,0 +1,40 @@
+import React from "react";
+import { CroatoanShoreDusk, DeskStage, OUTER_BANKS_POINTS, OuterBanksMap, Pin, Print, printPoint, progressAt, RED } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+// Map print: image area 648 x 502 (= 800:620, >= 600 wide so the map tags read >= 32 px).
+const MAP = { x: 60, y: 350, w: 700, h: 554, rot: -1.5, border: 26 };
+// Where the map's route ends, just above Croatoan (fractions of the scene box; see roanoke-map ROUTE).
+const ROUTE_END = { x: OUTER_BANKS_POINTS.croatoan.x - 24 / 800, y: OUTER_BANKS_POINTS.croatoan.y - 22 / 620 };
+// The shore print sits below the map, clear of the CROATOAN tag and the island.
+const SHORE = { x: 300, y: 900, w: 640, h: 430, rot: 2 };
+
+/**
+ * Beat 8: the Outer Banks map slides in (first paper cue) with Croatoan highlighted, and a red dotted
+ * marker line runs from Roanoke south to Croatoan, pinned at the island (pin cue) on "nearby island".
+ * On "home to friendly Native people" a print of the island shore at dusk slides in (second paper
+ * cue): trees, houses and cook-fire smoke, no figures. Wind bed under this beat.
+ */
+export const Beat08Island: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const [paper1, paper2] = sfxLocalAll(8, "paper"); // 0, 70
+  const [pin] = sfxLocalAll(8, "pin"); // 36
+  const map = progressAt(f, paper1, 20);
+  const route = progressAt(f, paper1 + 12, pin - paper1 - 14);
+  const shore = progressAt(f, paper2 - 2, 24);
+  const [px, py] = printPoint(MAP, ROUTE_END.x, ROUTE_END.y);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.3}>
+      <DeskBase />
+      <Print
+        {...MAP}
+        enter={map}
+        from="right"
+        clip={{ x: 60 }}
+        scene={<OuterBanksMap highlight="croatoan" route progress={route} routeColor={RED} drift={f / d} />}
+      />
+      {map >= 1 ? <Pin x={px} y={py} size={34} progress={progressAt(f, pin - 3, 5)} /> : null}
+      <Print {...SHORE} enter={shore} from="right" pin={{ x: 320, y: 18 }} label="CROATOAN ISLAND · DUSK" scene={<CroatoanShoreDusk drift={f / d} />} />
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat09Storm.tsx src/episodes/ep02/scenes/Beat09Storm.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat09Storm.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat09Storm.tsx	2026-12-08 02:22:16
@@ -0,0 +1,32 @@
+import React from "react";
+import { DeskStage, Print, progressAt, StormShip } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+// Tall print (image area 848 x 784, slice-cropped from 800:620; the heeled ship stays centred); label margin 72.
+const PRINT = { x: 60, y: 372, w: 900, h: 882, rot: -1.6 };
+
+/**
+ * Beat 9: the storm print slides in (paper cue) on "A storm stopped White from searching there": a
+ * galleon heeled between dark swells. On "He never came back" its tag types "WHITE NEVER RETURNED"
+ * (typewriter cue). Storm bed under this beat.
+ */
+export const Beat09Storm: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(9, "paper"); // 0
+  const tw = sfxLocal(9, "typewriter"); // 78
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.1}>
+      <DeskBase />
+      <Print
+        {...PRINT}
+        enter={progressAt(f, paper, 24)}
+        from="left"
+        pin={{ x: 450, y: 18 }}
+        label="WHITE NEVER RETURNED"
+        labelSize={40}
+        labelProgress={progressAt(f, tw, 26)}
+        scene={<StormShip drift={f / d} />}
+      />
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat10Theories.tsx src/episodes/ep02/scenes/Beat10Theories.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat10Theories.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat10Theories.tsx	2026-12-08 07:26:11
@@ -0,0 +1,60 @@
+import React from "react";
+import { DeskStage, EmptyPalisade, IndexCard, MarkerArrow, OUTER_BANKS_POINTS, OuterBanksMap, Print, progressAt, CroatoanShoreDusk, SLOW_CAMERA, Stamp } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+// Print on each card's left (card coords): image area 324 x 196.
+const PRINT = { x: 28, y: 100, w: 360, h: 214, rot: -1.5, border: 18 };
+// Map print's moved-inland arrow, from Roanoke west across the sound to the mainland (print coords).
+const IMG = { w: PRINT.w - 2 * PRINT.border, h: PRINT.h - 2 * PRINT.border };
+// The map is slice-cropped (800:620 into 324:196), so map y fractions are rescaled about the centre.
+const mapPt = (fx: number, fy: number): [number, number] => {
+  const s = IMG.w / 800;
+  return [PRINT.border + fx * IMG.w, PRINT.border + IMG.h / 2 + (fy - 0.5) * 620 * s];
+};
+const INLAND_FROM = mapPt(OUTER_BANKS_POINTS.roanoke.x - 0.03, OUTER_BANKS_POINTS.roanoke.y + 0.02);
+const INLAND_TO = mapPt(0.2, 0.42);
+
+const CARDS: { box: Box; title: string; from: "left" | "right"; scene: (f: number) => React.ReactNode; arrow?: boolean }[] = [
+  { box: { x: 70, y: 346, w: 846, h: 330, rot: -1.6 }, title: "THEORY 1 · JOINED THE CROATOAN", from: "right", scene: (dr) => <CroatoanShoreDusk drift={dr} /> },
+  { box: { x: 80, y: 690, w: 836, h: 330, rot: 1.2 }, title: "THEORY 2 · MOVED INLAND", from: "left", scene: () => <OuterBanksMap labels={false} highlight="roanoke" />, arrow: true },
+  { box: { x: 70, y: 1034, w: 846, h: 330, rot: -1.2 }, title: "THEORY 3 · DISEASE OR ATTACK", from: "right", scene: (dr) => <EmptyPalisade drift={dr} /> },
+];
+
+/**
+ * Beat 10, the theories. Three cards stack down the folder, one per paper cue ("joined the Croatoan
+ * people", "moved inland", "died of disease or attack"); each is stamped UNPROVEN on its stamp cue.
+ * Theory 1 shows the island at dusk, peaceful (no figures); theory 2 a map with a red dotted arrow
+ * inland; theory 3 the empty palisade. Titles are pre-typed (no typewriter cue). Slow camera.
+ */
+export const Beat10Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const papers = sfxLocalAll(10, "paper"); // 0, 100, 152
+  const stamps = sfxLocalAll(10, "stamp"); // 81, 145, 198
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} {...SLOW_CAMERA} seed={9.4}>
+      <DeskBase />
+      {CARDS.map((c, i) => {
+        const a = papers[i] ?? i * 70;
+        const s = stamps[i] ?? a + 45;
+        const enter = progressAt(f, a - 2, 22);
+        return (
+          <IndexCard key={c.title} {...c.box} title={c.title} titleSize={38} enter={enter} from={c.from} pin={{ x: c.box.w - 56, y: 24 }}>
+            <Print {...PRINT} scene={c.scene(f / d)} />
+            {c.arrow ? (
+              <MarkerArrow
+                from={[PRINT.x + INLAND_FROM[0], PRINT.y + INLAND_FROM[1]]}
+                to={[PRINT.x + INLAND_TO[0], PRINT.y + INLAND_TO[1]]}
+                bend={0.2}
+                dashed
+                strokeWidth={6}
+                progress={progressAt(f, a + 18, 20)}
+              />
+            ) : null}
+            <Stamp x={610} y={214} text="UNPROVEN" size={60} rot={-9} dropScale={1.3} progress={progressAt(f, s - 7, 12)} />
+          </IndexCard>
+        );
+      })}
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat11StillDigging.tsx src/episodes/ep02/scenes/Beat11StillDigging.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/Beat11StillDigging.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat11StillDigging.tsx	2026-12-08 07:20:56
@@ -0,0 +1,101 @@
+import React from "react";
+import {
+  CarvedPost,
+  CoffeeRing,
+  DeskStage,
+  DigTrench,
+  easeInOutCubic,
+  EmptyPalisade,
+  Folder,
+  FountainPen,
+  IndexCard,
+  lerp,
+  OuterBanksMap,
+  Pin,
+  Print,
+  progressAt,
+  RED,
+  RedString,
+  rotPt,
+  seg,
+  SLOW_CAMERA,
+  Stamp,
+  StormShip,
+  TabLabel,
+} from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { CASE_LABEL, FOLDER } from "./parts/DeskBase";
+import { MarkerCross } from "./parts/MarkerCross";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+// Every exhibit, small and label-free, in folder-body coords (990 x 1240). The dig trench is last.
+const EXHIBITS: (Box & { scene?: React.ReactNode })[] = [
+  { x: 40, y: 50, w: 430, h: 330, rot: -3, scene: <EmptyPalisade /> },
+  { x: 525, y: 70, w: 420, h: 320, rot: 2.5, scene: <OuterBanksMap labels={false} highlight="croatoan" route routeColor={RED} /> },
+  { x: 535, y: 450, w: 400, h: 290, rot: -2.5 }, // the agreement card
+  { x: 60, y: 450, w: 420, h: 330, rot: 2, scene: <CarvedPost /> },
+  { x: 50, y: 850, w: 420, h: 320, rot: -1.5, scene: <StormShip /> },
+  { x: 520, y: 820, w: 430, h: 340, rot: 2, scene: <DigTrench /> },
+];
+const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 20], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
+const PINS = EXHIBITS.map(pinOf);
+
+// Camera: open close on the dig-trench print (scale ZOOM, its centre at FOCUS on screen), then pull
+// back to the whole folder (scale 0.84 about (540, 950)) after "still digging".
+const DIG = EXHIBITS[5];
+const DIG_C: [number, number] = [FOLDER.x + DIG.x + DIG.w / 2, FOLDER.y + DIG.y + DIG.h / 2];
+const ZOOM = 1.6;
+const FOCUS: [number, number] = [520, 820];
+const END = { s: 0.84, o: [540, 950] as const };
+const PULL = { start: 50, frames: 50 };
+// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
+// pops in when the swing starts. The swing never holds near 0.5.
+const SWING = 26;
+
+/**
+ * Beat 11. Close on the dig trench print (dig cue): strata, a pot shard, a trowel. After "still
+ * digging" the camera pulls back to the whole folder, every exhibit linked by red string (from the pin
+ * cue). On "no one knows" the folder closes (its swing ends on the folder cue's slap). CASE OPEN thuds
+ * onto the cover on the stamp cue, just after "colony", and the lamp flickers once. Slow camera.
+ */
+export const Beat11StillDigging: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const pin = sfxLocal(11, "pin"); // 73
+  const fold = sfxLocal(11, "folder"); // 135
+  const stamp = sfxLocal(11, "stamp"); // 177, just after "colony"
+  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
+  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * DIG_C; end: o + 0.84 (p - o)
+  const s = lerp(ZOOM, END.s, t);
+  const tx = lerp(FOCUS[0] - ZOOM * DIG_C[0], END.o[0] * (1 - END.s), t);
+  const ty = lerp(FOCUS[1] - ZOOM * DIG_C[1], END.o[1] * (1 - END.s), t);
+  const string = progressAt(f, pin, 36);
+  const swingStart = fold - SWING + 9; // cover lands ~9 frames into the folder clip (the slap)
+  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
+  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
+  const flick = stamp + 10;
+  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.6} flicker={flicker}>
+      <div style={{ position: "absolute", inset: 0, transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`, transformOrigin: "0 0" }}>
+        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
+        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
+          {EXHIBITS.map(({ scene, ...b }, i) =>
+            scene ? (
+              <Print key={i} {...b} border={18} scene={scene} />
+            ) : (
+              <IndexCard key={i} {...b} title="" lines={[]} size={34}>
+                <MarkerCross x={b.w / 2 - 70} y={b.h / 2 + 10} size={120} />
+                <Stamp x={b.w / 2 + 80} y={b.h / 2 + 40} text="NONE" size={54} rot={-10} />
+              </IndexCard>
+            ),
+          )}
+          {PINS.map(([x, y], i) => (
+            <Pin key={i} x={x} y={y} size={30} progress={i === 0 ? progressAt(f, pin - 3, 5) : 1} />
+          ))}
+          <RedString pts={PINS} sag={30} progress={string} />
+        </Folder>
+        <FountainPen />
+        <Stamp x={FOLDER.x + FOLDER.w / 2 - 10} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={120} rot={-8} dropScale={1.3} progress={stampP} />
+      </div>
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/CarryCamera.tsx src/episodes/ep02/scenes/parts/CarryCamera.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/CarryCamera.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/CarryCamera.tsx	2026-12-08 02:21:22
@@ -0,0 +1,31 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import { CAMERA, CameraOpts, cameraTransform } from "../../../../kit";
+
+type Cam = CameraOpts & { frame: number; duration: number };
+
+/**
+ * Holds the previous beat's last camera framing across a cut. Children are drawn as if still under
+ * `prev`'s camera while inside `cur`'s; `release` 0..1 eases that hold away to the current camera.
+ * Both cameras must share the default origin. (Only the children are held; the desk texture is not.)
+ */
+export const CarryCamera: React.FC<{ prev: Cam; cur: Cam; release: number; children?: React.ReactNode }> = ({
+  prev,
+  cur,
+  release,
+  children,
+}) => {
+  const a = cameraTransform(prev.frame, prev.duration, prev);
+  const b = cameraTransform(cur.frame, cur.duration, cur);
+  const k = 1 - release;
+  // screen = O + T + s (p - O). Want cur ∘ W == prev, so W = translate((Ta - Tb) / sb) scale(sa / sb) about O.
+  const tx = (k * (a.dx - b.dx)) / b.scale;
+  const ty = (k * (a.dy - b.dy)) / b.scale;
+  const s = 1 + k * (a.scale / b.scale - 1);
+  const [ox, oy] = CAMERA.origin;
+  return (
+    <AbsoluteFill style={{ transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(5)})`, transformOrigin: `${ox}px ${oy}px` }}>
+      {children}
+    </AbsoluteFill>
+  );
+};
diff -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/MarkerCross.tsx src/episodes/ep02/scenes/parts/MarkerCross.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/MarkerCross.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/MarkerCross.tsx	2026-12-08 02:21:22
@@ -0,0 +1,35 @@
+import React from "react";
+import { RED, seg } from "../../../../kit";
+
+/**
+ * A hand-drawn red marker cross centred on (x, y), in the parent's coords. progress 0..1 draws the
+ * upright stroke, then the crossbar.
+ */
+export const MarkerCross: React.FC<{ x: number; y: number; size?: number; rot?: number; progress?: number }> = ({
+  x,
+  y,
+  size = 120,
+  rot = -6,
+  progress = 1,
+}) => {
+  if (progress <= 0) return null;
+  const h = size / 2;
+  const strokes = [
+    { d: `M${-h * 0.04},${-h} Q${h * 0.06},0 ${h * 0.02},${h}`, p: seg(progress, 0, 0.5) },
+    { d: `M${-h * 0.78},${-h * 0.24} Q0,${-h * 0.32} ${h * 0.8},${-h * 0.2}`, p: seg(progress, 0.5, 1) },
+  ];
+  return (
+    <svg
+      width={size * 1.4}
+      height={size * 1.4}
+      viewBox={`${-size * 0.7} ${-size * 0.7} ${size * 1.4} ${size * 1.4}`}
+      style={{ position: "absolute", left: x - size * 0.7, top: y - size * 0.7, transform: `rotate(${rot}deg)`, overflow: "visible", mixBlendMode: "multiply" }}
+    >
+      {strokes.map((st, i) =>
+        st.p > 0 ? (
+          <path key={i} d={st.d} pathLength={1} fill="none" stroke={RED} strokeWidth={size * 0.1} strokeLinecap="round" strokeDasharray={`${st.p} 2`} opacity={0.92} />
+        ) : null,
+      )}
+    </svg>
+  );
+};
diff -ruN docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/PostPrint.tsx src/episodes/ep02/scenes/parts/PostPrint.tsx
--- docs/superpowers/sdd-ep02/snap/base4/src/episodes/ep02/scenes/parts/PostPrint.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/PostPrint.tsx	2026-12-08 02:21:06
@@ -0,0 +1,8 @@
+/**
+ * The CarvedPost close-up print's geometry at rest in beat 6 (frame coords). Beat 7 opens with the
+ * print exactly here, so the whole word carries over the cut. Image area 908 x 704 (= 800:620, so
+ * CARVED_POST_WORD maps exactly); label margin 72.
+ */
+export const POST_PRINT = { x: 46, y: 370, w: 960, h: 802, rot: -1.2, border: 26, bottom: 72 };
+
+export const POST_LABEL = "EXHIBIT B · THE POST";
--- docs/superpowers/sdd-ep02/snap/base4/timeline.json	2026-12-08 02:17:11
+++ episodes/ep02-roanoke/timeline.json	2026-12-08 02:20:58
@@ -305,7 +305,7 @@
         },
         {
           "file": "shared/sfx/stamp.wav",
-          "atFrame": 1823,
+          "atFrame": 1841,
           "volume": 1.0
         }
       ]
@@ -340,14 +340,7 @@
     {
       "file": "ep02/sfx/wind.wav",
       "startFrame": 694,
-      "durationInFrames": 185,
-      "volume": 0.25,
-      "loop": true
-    },
-    {
-      "file": "ep02/sfx/wind.wav",
-      "startFrame": 879,
-      "durationInFrames": 138,
+      "durationInFrames": 323,
       "volume": 0.25,
       "loop": true
     },
