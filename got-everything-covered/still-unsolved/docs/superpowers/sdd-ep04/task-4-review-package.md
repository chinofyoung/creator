# Ep04 Task 4 review package (diff vs snap/base4)
diff -ruN docs/superpowers/sdd-ep04/snap/base4/ep04/Ep04.tsx src/episodes/ep04/Ep04.tsx
--- docs/superpowers/sdd-ep04/snap/base4/ep04/Ep04.tsx	2026-12-08 08:59:23
+++ src/episodes/ep04/Ep04.tsx	2026-12-08 09:05:02
@@ -8,7 +8,11 @@
 import { Beat04LightOut } from "./scenes/Beat04LightOut";
 import { Beat05Relief } from "./scenes/Beat05Relief";
 import { Beat06Empty } from "./scenes/Beat06Empty";
-import { makePlaceholder } from "./scenes/parts/Placeholder";
+import { Beat07Oilskins } from "./scenes/Beat07Oilskins";
+import { Beat08WestLanding } from "./scenes/Beat08WestLanding";
+import { Beat09NoBodies } from "./scenes/Beat09NoBodies";
+import { Beat10Theories } from "./scenes/Beat10Theories";
+import { Beat11StillShines } from "./scenes/Beat11StillShines";
 
 /** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
 const SCENES: Record<number, React.FC<BeatProps>> = {
@@ -18,11 +22,11 @@
   4: Beat04LightOut,
   5: Beat05Relief,
   6: Beat06Empty,
-  7: makePlaceholder(7, "OILSKINS · HANGING"),
-  8: makePlaceholder(8, "WEST LANDING · 110 FT UP"),
-  9: makePlaceholder(9, "BODIES: NEVER FOUND"),
-  10: makePlaceholder(10, "TWO THEORIES · UNPROVEN"),
-  11: makePlaceholder(11, "BEAM AT DUSK · CASE OPEN"),
+  7: Beat07Oilskins,
+  8: Beat08WestLanding,
+  9: Beat09NoBodies,
+  10: Beat10Theories,
+  11: Beat11StillShines,
 };
 
 /** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
@@ -41,6 +45,9 @@
   const { beats, endCard, ambient } = timeline;
   const sting = endCard.sfx.find((s) => s.file === ENDSTING);
   const oneShots = [...beats.flatMap((b) => b.sfx), ...endCard.sfx.filter((s) => s !== sting)];
+  // per-cue hard caps (timeline.json endFrame): SfxTrack caps and fades a clip at its section end
+  const caps = new Map(oneShots.filter((s) => s.endFrame !== undefined).map((s) => [s.atFrame, s.endFrame as number]));
+  const cueEnd = (at: number) => Math.min(sectionEnd(at), caps.get(at) ?? Infinity);
   return (
     <AbsoluteFill style={{ backgroundColor: INK }}>
       {beats.map((b) => (
@@ -63,7 +70,7 @@
           sectionEnd: b.startFrame + b.durationInFrames,
         }))}
       />
-      <SfxTrack cues={oneShots} lengthOf={lengthOf} sectionEnd={sectionEnd} />
+      <SfxTrack cues={oneShots} lengthOf={lengthOf} sectionEnd={cueEnd} />
       <AmbientTrack beds={ambient} fade={10} />
 
       <CaptionTrack chunks={CAPTIONS} />
diff -ruN docs/superpowers/sdd-ep04/snap/base4/ep04/scenes/Beat06Empty.tsx src/episodes/ep04/scenes/Beat06Empty.tsx
--- docs/superpowers/sdd-ep04/snap/base4/ep04/scenes/Beat06Empty.tsx	2026-12-08 08:59:23
+++ src/episodes/ep04/scenes/Beat06Empty.tsx	2026-12-08 09:03:33
@@ -1,6 +1,6 @@
 import React from "react";
 import { DeskStage, KeepersKitchen, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
-import { BeatProps, sfxLocal } from "../timeline";
+import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
 import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
 
 const PR = { ...BIG_PRINT, rot: 1 };
@@ -11,17 +11,17 @@
 /**
  * Beat 6: the keepers' kitchen print (bare table, one upright chair, cold range, stopped wall clock;
  * the hand position is decoration, never captioned) slides in (paper cue). A checklist slip types
- * "KEEPERS: NONE" on "empty" and then "CLOCK: STOPPED" heading into "the clock had stopped", both
- * inside the one typewriter cue; the clock sfx ticks and stops under it. Caption keyword EMPTY.
+ * "KEEPERS: NONE" on "empty" (first typewriter cue) and "CLOCK: STOPPED" on "the clock had stopped"
+ * (second cue); the clock sfx ticks in the pause and its last tick lands on "stopped". Caption keyword EMPTY.
  */
 export const Beat06Empty: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
   const paper = sfxLocal(6, "paper"); // 0
-  const tw = sfxLocal(6, "typewriter"); // 9
+  const [tw = 9, tw2 = tw + 48] = sfxLocalAll(6, "typewriter"); // 9, 57 (on "the clock had stopped")
   const enter = progressAt(f, paper, 24);
   const listIn = progressAt(f, tw - 9, 10);
-  // line 1 types over 9-29; line 2 over 36-54, still inside the 45-frame typewriter clip
+  // line 1 types over 9-29 (first typewriter cue); line 2 over 57-75 on its own cue, finishing on "stopped"
   const n1 = Math.round(progressAt(f, tw, 20) * L1.length);
-  const n2 = Math.round(progressAt(f, tw + 27, 18) * L2.length);
+  const n2 = Math.round(progressAt(f, tw2, 18) * L2.length);
   const type = (n1 + n2) / (L1.length + L2.length);
   const s = slideIn(listIn, "left");
   return (
diff -ruN docs/superpowers/sdd-ep04/snap/base4/ep04/scenes/Beat07Oilskins.tsx src/episodes/ep04/scenes/Beat07Oilskins.tsx
--- docs/superpowers/sdd-ep04/snap/base4/ep04/scenes/Beat07Oilskins.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat07Oilskins.tsx	2026-12-08 09:04:39
@@ -0,0 +1,47 @@
+import React from "react";
+import { coatCentre, CoatHooks, DeskStage, MarkerCircle, MarkerNote, PHOTO, Print, printPoint, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+
+const PR = { ...BIG_PRINT, rot: -1.2 };
+// Image area of BIG_PRINT is exactly 800:620, so the scene's fractional anchors map 1:1.
+const IMG_W = BIG_PRINT.w - 2 * BIG_PRINT.border;
+const IMG_H = BIG_PRINT.h - BIG_PRINT.border - BIG_PRINT.bottom;
+const COAT = coatCentre(2); // the left-behind oilskin (coats fill from the right)
+const SLIP = { x: 110, y: 1152, w: 600, h: 160, rot: -1.5 };
+const LINES = ["OILSKINS GONE: 2", "LEFT ON HOOK: 1"];
+
+/**
+ * Beat 7, the clue that doesn't add up. The coat-hook print slides in (paper cue): two bare hooks, one
+ * oilskin still hanging on hook 2. A slip types "OILSKINS GONE: 2 / LEFT ON HOOK: 1" (typewriter cue,
+ * on "two sets of oilskins were gone"). On "hanging" (pin cue) red marker circles the remaining coat
+ * and a "?" is scrawled in the gap under the empty hooks. Caption keyword HANGING.
+ */
+export const Beat07Oilskins: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(7, "paper"); // 0
+  const tw = sfxLocal(7, "typewriter", 0, 15); // 15
+  const mark = sfxLocal(7, "pin", 0, 99); // 99, on "hanging"
+  const enter = progressAt(f, paper, 24);
+  const slipIn = progressAt(f, tw - 9, 10);
+  const s = slideIn(slipIn, "left");
+  const [cx, cy] = printPoint(PR, COAT.x, COAT.y);
+  // the "?" sits between the two bare hooks, below their tips
+  const [qx, qy] = printPoint(PR, 0.39, 0.5);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.4}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="right" pin={{ x: 466, y: 18 }} label="EXHIBIT E · OILSKINS, 26 DEC" scene={<CoatHooks coats={1} />} />
+      {enter >= 1 ? (
+        <>
+          <MarkerCircle x={cx} y={cy} rx={COAT.rx * IMG_W + 30} ry={COAT.ry * IMG_H + 10} progress={progressAt(f, mark - 2, 14)} seed={3} />
+          <MarkerNote text="?" x={qx - 40} y={qy - 80} size={130} rot={-8} progress={progressAt(f, mark + 10, 8)} />
+        </>
+      ) : null}
+      {slipIn > 0 ? (
+        <Sheet {...SLIP} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
+          <Typed lines={LINES} x={36} y={18} size={44} lh={1.3} progress={progressAt(f, tw, 30)} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep04/snap/base4/ep04/scenes/Beat08WestLanding.tsx src/episodes/ep04/scenes/Beat08WestLanding.tsx
--- docs/superpowers/sdd-ep04/snap/base4/ep04/scenes/Beat08WestLanding.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat08WestLanding.tsx	2026-12-08 09:08:00
@@ -0,0 +1,49 @@
+import React from "react";
+import { coatCentre, CoatHooks, DeskStage, MarkerCircle, PHOTO, Pin, Print, printPoint, progressAt, RedString, Sheet, slideIn, Typed, WEST_LANDING_CREVICE, WestLanding } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+
+const PR = { ...BIG_PRINT, rot: 1 };
+// The beat 7 coat print, small, parked lower left (image area 226 x 174 ~ 800:620, so coatCentre maps).
+const COAT_PR = { x: 96, y: 1138, w: 262, h: 210, rot: -4, border: 18 };
+const COAT = coatCentre(2);
+const TAG = { x: 470, y: 1160, w: 440, h: 152, rot: 2 };
+
+/**
+ * Beat 8: the west landing print slides in (paper cue): stair, bent railings, the emptied crevice high
+ * on the cliff (its own dashed ring marks it; no red circle stacked on it). The beat 7 coat print sits
+ * small at lower left, still circled. On "railings" the tag types "WEST LANDING / 110 FT UP"
+ * (typewriter cue). From "heavy box" red string runs from the coat up to the crevice and is pinned on
+ * "high on the cliff" (pin cue). Storm bed under beats 8-9.
+ */
+export const Beat08WestLanding: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(8, "paper"); // 0
+  const tw = sfxLocal(8, "typewriter", 0, 39); // 39, on "railings"
+  const pin = sfxLocal(8, "pin", 0, 124); // 124, on "high"
+  const enter = progressAt(f, paper, 24);
+  const coatIn = progressAt(f, paper + 6, 20);
+  const tagIn = progressAt(f, tw - 9, 10);
+  const t = slideIn(tagIn, "right");
+  const from = printPoint(COAT_PR, COAT.x, COAT.y - COAT.ry * 0.55);
+  const to = printPoint(PR, WEST_LANDING_CREVICE.x, WEST_LANDING_CREVICE.y);
+  const [cx, cy] = printPoint(COAT_PR, COAT.x, COAT.y);
+  const imgW = COAT_PR.w - 2 * COAT_PR.border;
+  const imgH = COAT_PR.h - 2 * COAT_PR.border;
+  const stringStart = pin - 34; // "heavy box"
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.2}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="right" pin={{ x: 466, y: 18 }} label="EXHIBIT F · WEST LANDING" scene={<WestLanding drift={f / d} />} />
+      <Print {...COAT_PR} enter={coatIn} from="left" scene={<CoatHooks coats={1} />} />
+      {coatIn >= 1 ? <MarkerCircle x={cx} y={cy} rx={COAT.rx * imgW + 8} ry={COAT.ry * imgH + 4} strokeWidth={4} seed={3} /> : null}
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed lines={["WEST LANDING", "110 FT UP"]} x={36} y={18} size={46} lh={1.3} progress={progressAt(f, tw, 26)} />
+        </Sheet>
+      ) : null}
+      <Pin x={from[0]} y={from[1]} size={28} progress={progressAt(f, stringStart - 3, 4)} />
+      <RedString from={from} to={to} sag={40} progress={progressAt(f, stringStart, pin - 2 - stringStart)} />
+      <Pin x={to[0]} y={to[1]} size={32} progress={progressAt(f, pin - 3, 5)} />
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep04/snap/base4/ep04/scenes/Beat09NoBodies.tsx src/episodes/ep04/scenes/Beat09NoBodies.tsx
--- docs/superpowers/sdd-ep04/snap/base4/ep04/scenes/Beat09NoBodies.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat09NoBodies.tsx	2026-12-08 09:04:39
@@ -0,0 +1,30 @@
+import React from "react";
+import { DeskStage, EmptySeaCliffs, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+
+const PR = { ...BIG_PRINT, rot: -1 };
+const SLIP = { x: 110, y: 1160, w: 700, h: 120, rot: -1.5 };
+
+/**
+ * Beat 9: a print of empty sea between the cliffs slides in (paper cue); a slip types
+ * "BODIES: NEVER FOUND" (typewriter cue). Nothing in the water. Storm bed continues from beat 8.
+ */
+export const Beat09NoBodies: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(9, "paper"); // 0
+  const tw = sfxLocal(9, "typewriter", 0, 6); // 6
+  const enter = progressAt(f, paper, 20);
+  const slipIn = progressAt(f, tw - 4, 8);
+  const s = slideIn(slipIn, "left");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={9.3}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="left" pin={{ x: 466, y: 18 }} label="EXHIBIT G · BELOW THE CLIFFS" scene={<EmptySeaCliffs drift={f / d} />} />
+      {slipIn > 0 ? (
+        <Sheet {...SLIP} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
+          <Typed text="BODIES: NEVER FOUND" x={36} y={26} size={52} progress={progressAt(f, tw, 28)} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep04/snap/base4/ep04/scenes/Beat10Theories.tsx src/episodes/ep04/scenes/Beat10Theories.tsx
--- docs/superpowers/sdd-ep04/snap/base4/ep04/scenes/Beat10Theories.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat10Theories.tsx	2026-12-08 09:07:10
@@ -0,0 +1,41 @@
+import React from "react";
+import { DeskStage, EmptySeaCliffs, IndexCard, Print, progressAt, SLOW_CAMERA, Stamp, Typed, WestLanding } from "../../../kit";
+import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+// Print on each card's left (card coords): image area 404 x 274.
+const PRINT = { x: 28, y: 104, w: 440, h: 310, rot: -1.5, border: 18 };
+const CARDS: { box: Box; title: string; note: string; from: "left" | "right" }[] = [
+  { box: { x: 70, y: 380, w: 846, h: 440, rot: -1.6 }, title: "THEORY 1 · FREAK WAVE", note: "OFFICIAL REPORT", from: "right" },
+  { box: { x: 80, y: 856, w: 836, h: 440, rot: 1.2 }, title: "THEORY 2 · A RESCUE GONE WRONG", note: "OTHERS SUGGEST", from: "left" },
+];
+
+/**
+ * Beat 10, the theories, presented as theories. Card 1 (paper cue): FREAK WAVE, the official report's
+ * conclusion, over the west landing print (its surf lifts on the wave sfx); stamped UNPROVEN. Card 2
+ * (second paper cue): A RESCUE GONE WRONG over the empty sea; stamped UNPROVEN. Same stamp on both:
+ * neither is favoured. No figures. Slow camera.
+ */
+export const Beat10Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const papers = sfxLocalAll(10, "paper"); // 0, 117
+  const stamps = sfxLocalAll(10, "stamp"); // 90, 210
+  const wave = sfxLocal(10, "wave", 0, 57); // 57, on "huge wave"
+  const scenes = [<WestLanding drift={0.2 + 0.8 * progressAt(f, wave - 4, 24)} />, <EmptySeaCliffs drift={f / d} />];
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} {...SLOW_CAMERA} seed={10.4}>
+      <DeskBase />
+      {CARDS.map((c, i) => {
+        const a = papers[i] ?? i * 117;
+        const s = stamps[i] ?? a + 90;
+        return (
+          <IndexCard key={c.title} {...c.box} title={c.title} titleSize={40} enter={progressAt(f, a - 2, 22)} from={c.from} pin={{ x: c.box.w - 56, y: 24 }}>
+            <Print {...PRINT} scene={scenes[i]} />
+            <Typed text={c.note} x={500} y={130} size={34} />
+            <Stamp x={620} y={300} text="UNPROVEN" size={58} rot={-9} dropScale={1.3} progress={progressAt(f, s - 7, 12)} />
+          </IndexCard>
+        );
+      })}
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep04/snap/base4/ep04/scenes/Beat11StillShines.tsx src/episodes/ep04/scenes/Beat11StillShines.tsx
--- docs/superpowers/sdd-ep04/snap/base4/ep04/scenes/Beat11StillShines.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat11StillShines.tsx	2026-12-08 09:05:02
@@ -0,0 +1,98 @@
+import React from "react";
+import {
+  CoatHooks,
+  CoffeeRing,
+  DeskStage,
+  easeInOutCubic,
+  Folder,
+  FountainPen,
+  HebridesMap,
+  IndexCard,
+  KeepersKitchen,
+  lerp,
+  LighthouseBeamDusk,
+  Pin,
+  Print,
+  progressAt,
+  RedString,
+  rotPt,
+  seg,
+  SLOW_CAMERA,
+  Stamp,
+  TabLabel,
+  WestLanding,
+} from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { CASE_LABEL, FOLDER } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+// Every exhibit, small and label-free, in folder-body coords (990 x 1240). The beam print is last.
+const EXHIBITS: (Box & { scene?: React.ReactNode })[] = [
+  { x: 40, y: 50, w: 430, h: 330, rot: -3, scene: <HebridesMap highlight="flannan" labels={false} /> },
+  { x: 525, y: 70, w: 420, h: 320, rot: 2.5, scene: <KeepersKitchen /> },
+  { x: 535, y: 450, w: 400, h: 290, rot: -2.5 }, // the roster card, names only
+  { x: 60, y: 450, w: 420, h: 330, rot: 2, scene: <CoatHooks coats={1} /> },
+  { x: 50, y: 850, w: 420, h: 320, rot: -1.5, scene: <WestLanding /> },
+  { x: 520, y: 820, w: 430, h: 340, rot: 2 }, // the beam at dusk (scene drawn per frame)
+];
+const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 20], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
+const PINS = EXHIBITS.map(pinOf);
+
+// Camera (as Ep03 beat 11): open close on the beam print (scale ZOOM, its centre at FOCUS on screen),
+// then pull back to the whole folder (scale 0.84 about (540, 950)) after "The light still shines today."
+const BEAM = EXHIBITS[5];
+const BEAM_C: [number, number] = [FOLDER.x + BEAM.x + BEAM.w / 2, FOLDER.y + BEAM.y + BEAM.h / 2];
+const ZOOM = 2.6;
+const FOCUS: [number, number] = [520, 700];
+const END = { s: 0.84, o: [540, 950] as const };
+const PULL = { start: 56, frames: 34 };
+// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
+// pops in when the swing starts. The swing runs straight through and never holds near 0.5.
+const SWING = 26;
+
+/**
+ * Beat 11. Close on the lighthouse beam at dusk (the light still shines). After "today" the camera
+ * pulls back to the whole folder, every exhibit linked by red string (from the pin cue, on "But no one
+ * knows"). The folder closes, its swing ending on the folder cue's slap. CASE OPEN thuds onto the cover
+ * on the stamp cue, one frame after the VO ends, and the lamp flickers once. Slow camera.
+ */
+export const Beat11StillShines: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const pin = sfxLocal(11, "pin", 0, 75); // 75
+  const fold = sfxLocal(11, "folder", 0, 120); // 120
+  const stamp = sfxLocal(11, "stamp", 0, 171); // 171 = VO end + 1
+  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
+  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * BEAM_C; end: o + 0.84 (p - o)
+  const s = lerp(ZOOM, END.s, t);
+  const tx = lerp(FOCUS[0] - ZOOM * BEAM_C[0], END.o[0] * (1 - END.s), t);
+  const ty = lerp(FOCUS[1] - ZOOM * BEAM_C[1], END.o[1] * (1 - END.s), t);
+  const swingStart = fold - SWING + 9; // cover lands ~9 frames into the folder clip (the slap)
+  const string = progressAt(f, pin - 4, Math.max(8, swingStart - (pin - 4)));
+  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
+  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
+  const flick = stamp + 10;
+  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.4} flicker={flicker}>
+      <div style={{ position: "absolute", inset: 0, transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`, transformOrigin: "0 0" }}>
+        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
+        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
+          {EXHIBITS.map(({ scene, ...b }, i) =>
+            i === 5 ? (
+              <Print key={i} {...b} border={18} scene={<LighthouseBeamDusk drift={0.2 + 0.6 * (f / d)} />} />
+            ) : scene ? (
+              <Print key={i} {...b} border={18} scene={scene} />
+            ) : (
+              <IndexCard key={i} {...b} title="KEEPERS ON DUTY" lines={["J. DUCAT", "T. MARSHALL", "D. MACARTHUR"]} size={32} titleSize={36} />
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
diff -ruN docs/superpowers/sdd-ep04/snap/base4/ep04/timeline.ts src/episodes/ep04/timeline.ts
--- docs/superpowers/sdd-ep04/snap/base4/ep04/timeline.ts	2026-12-08 08:59:23
+++ src/episodes/ep04/timeline.ts	2026-12-08 09:03:29
@@ -1,7 +1,8 @@
 import raw from "../../../episodes/ep04-flannan-isles/timeline.json";
 import { AmbientBed, CaptionChunk, SfxCue, timeCaptionChunks } from "../../kit";
 
-export type Sfx = SfxCue;
+/** endFrame (absolute, exclusive) is an optional hard cap: Ep04 fades the clip out into it. */
+export type Sfx = SfxCue & { endFrame?: number };
 export type Beat = {
   n: number;
   caption: string;
@@ -56,9 +57,9 @@
 /**
  * Clip lengths in frames (ceil(sec * 30)), measured with ffprobe:
  * endsting 2.48 s, folder 0.48, paper 0.53, pin 0.40, roomtone 7.40, stamp 0.60, typewriter 1.48,
- * ep04 clock 1.60, wave 2.00, storm 4.40 (bed).
- * Every one-shot in timeline.json currently ends inside its beat (beat 3's last typewriter 457+45 = 502,
- * exactly the beat end); SfxTrack caps and fades any that won't.
+ * ep04 clock 1.60 (ticks at 0, 0.87, 1.17 s, silent after 1.30), wave 2.00, storm 4.40 (bed).
+ * Every one-shot in timeline.json ends inside its beat. Beat 3's last typewriter (457+45 = 502, the cut)
+ * carries endFrame 498 so it fades out before the cut; SfxTrack caps and fades any that would overrun.
  */
 export const SFX_LEN: Record<string, number> = {
   "shared/sfx/endsting.wav": 75,
--- docs/superpowers/sdd-ep04/snap/base4/timeline.json	2026-12-08 08:59:23
+++ episodes/ep04-flannan-isles/timeline.json	2026-12-08 09:03:16
@@ -98,7 +98,8 @@
         {
           "file": "shared/sfx/typewriter.wav",
           "atFrame": 457,
-          "volume": 0.6
+          "volume": 0.6,
+          "endFrame": 498
         }
       ]
     },
@@ -170,8 +171,13 @@
         },
         {
           "file": "ep04/sfx/clock.wav",
-          "atFrame": 766,
+          "atFrame": 783,
           "volume": 0.8
+        },
+        {
+          "file": "shared/sfx/typewriter.wav",
+          "atFrame": 796,
+          "volume": 0.6
         }
       ]
     },
@@ -188,10 +194,15 @@
           "file": "shared/sfx/paper.wav",
           "atFrame": 912,
           "volume": 0.8
+        },
+        {
+          "file": "shared/sfx/typewriter.wav",
+          "atFrame": 927,
+          "volume": 0.6
         },
         {
           "file": "shared/sfx/pin.wav",
-          "atFrame": 984,
+          "atFrame": 1011,
           "volume": 0.8
         }
       ]
@@ -217,7 +228,7 @@
         },
         {
           "file": "shared/sfx/pin.wav",
-          "atFrame": 1142,
+          "atFrame": 1185,
           "volume": 0.8
         }
       ]
@@ -305,7 +316,7 @@
         },
         {
           "file": "shared/sfx/stamp.wav",
-          "atFrame": 1704,
+          "atFrame": 1707,
           "volume": 1.0
         }
       ]
@@ -347,16 +358,9 @@
     {
       "file": "ep04/sfx/storm.wav",
       "startFrame": 1061,
-      "durationInFrames": 174,
+      "durationInFrames": 239,
       "volume": 0.25,
       "loop": true
-    },
-    {
-      "file": "ep04/sfx/storm.wav",
-      "startFrame": 1235,
-      "durationInFrames": 65,
-      "volume": 0.25,
-      "loop": true
     }
   ]
 }
\ No newline at end of file
===== build_timeline.py (current)
import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep04-flannan-isles'
EPN = 'ep04'  # public/<EPN> prefix
EP = f'{ROOT}/episodes/{EP_DIR}'
PUB = f'{ROOT}/public'
FPS = 30


def plan_beats(vo_durations, fps=30, lead_in=0.3, gap=0.35, tail=0.4, end_card=3.0, extra_gaps=None):
    extra_gaps = extra_gaps or {}  # {beat n: extra seconds of hold after that line}
    beats = []
    f0 = 0
    last = len(vo_durations) - 1
    for i, d in enumerate(vo_durations):
        lead = lead_in if i == 0 else 0.0
        sec = lead + d + gap + extra_gaps.get(i + 1, 0.0) + (tail if i == last else 0.0)
        dur = math.ceil(sec * fps)
        beats.append({
            'n': i + 1,
            'voDurationSec': round(d, 3),
            'startFrame': f0,
            'durationInFrames': dur,
            'voStartFrame': f0 + round(lead * fps),
            'sfx': [],
        })
        f0 += dur
    ec = round(end_card * fps)
    return {'fps': fps, 'width': 1080, 'height': 1920,
            'totalFrames': f0 + ec, 'beats': beats,
            'endCard': {'startFrame': f0, 'durationInFrames': ec}}


VOL = {'typewriter': 0.6, 'paper': 0.8, 'pin': 0.8, 'stamp': 1.0, 'folder': 0.9, 'endsting': 0.7,
       'wave': 0.5, 'clock': 0.8}
ROOMTONE_VOL = 0.18
STORM_VOL = 0.25
STORM_BEATS = (1, 5, 8, 9)
EP_SFX = ('wave', 'clock')


def place_sfx(tl):
    """SFX atFrame values are ABSOLUTE composition frames; file paths are relative to public/.
    Offsets are seconds into each beat's VO wav, from silencedetect (-35 dB, 0.1 s) phrase boundaries.
    Choices are documented in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    v = lambda n, sec: b[n]['voStartFrame'] + round(sec * 30)
    def s(name, at, end=None):
        f = f'ep04/sfx/{name}.wav' if name in EP_SFX else f'shared/sfx/{name}.wav'
        cue = {'file': f, 'atFrame': int(at), 'volume': VOL[name]}
        if end is not None:  # hard cap (absolute, exclusive); the episode fades the clip out into it
            cue['endFrame'] = int(end)
        return cue
    vo_end = lambda n: b[n]['voStartFrame'] + math.ceil(b[n]['voDurationSec'] * 30)
    beat_end = lambda n: b[n]['startFrame'] + b[n]['durationInFrames']
    b[1]['sfx'] = [s('typewriter', b[1]['startFrame'] + 3),   # STILL UNSOLVED · CASE 04 typed
                   s('stamp', v(1, 0.6)),                    # title thud, on "three lighthouse keepers"
                   s('paper', v(1, 1.95)),                   # lighthouse print slides in, after "vanished"
                   s('stamp', v(1, 4.4))]                    # UNSOLVED lands near "Scottish island"
    b[2]['sfx'] = [s('typewriter', v(2, 0.1)),               # tab types
                   s('paper', v(2, 1.0)),                    # map print
                   s('pin', v(2, 2.0)),                      # Eilean Mor circled
                   s('typewriter', v(2, 3.0))]               # EILEAN MOR note typed
    b[3]['sfx'] = [s('paper', v(3, 0.0)),                    # roster card
                   s('typewriter', v(3, 0.3)),               # KEEPERS ON DUTY
                   s('typewriter', v(3, 1.9)),               # James Ducat (phrase boundary 1.89)
                   s('typewriter', v(3, 3.08)),              # Thomas Marshall
                   s('typewriter', v(3, 4.15), beat_end(3) - 4)]  # Donald MacArthur; capped 4 f before the cut
    b[4]['sfx'] = [s('paper', v(4, 0.0)),                    # steamer print
                   s('typewriter', v(4, 1.4))]               # 15 DEC 1900 tag, after pause
    b[5]['sfx'] = [s('paper', v(5, 0.0)),                    # relief ship print
                   s('paper', v(5, 1.8)),                    # calendar slip
                   s('typewriter', v(5, 2.0))]               # 11 DAYS typed
    b[6]['sfx'] = [s('paper', v(6, 0.0)),                    # kitchen print
                   s('typewriter', v(6, 0.3)),               # checklist
                   s('clock', v(6, 1.45)),                   # 3 ticks (clip 0, 0.87, 1.17 s): pause, "had", last on "stopped"
                   s('typewriter', v(6, 1.9))]               # CLOCK: STOPPED typed on "the clock had stopped"
    b[7]['sfx'] = [s('paper', v(7, 0.0)),                    # coat hooks print
                   s('typewriter', v(7, 0.5)),               # OILSKINS GONE: 2 / LEFT ON HOOK: 1 slip
                   s('pin', v(7, 3.3))]                      # red marker circles the coat, on "hanging" (RMS onset 3.3 s)
    b[8]['sfx'] = [s('paper', v(8, 0.0)),                    # west landing print
                   s('typewriter', v(8, 1.3)),               # WEST LANDING tag
                   s('pin', v(8, 4.13))]                     # string (drawn from "heavy box") pinned on "high on the cliff"
    b[9]['sfx'] = [s('paper', v(9, 0.0)),                    # empty sea print
                   s('typewriter', v(9, 0.2))]               # BODIES: NEVER FOUND
    b[10]['sfx'] = [s('paper', v(10, 0.0)),                  # theory card 1
                    s('wave', v(10, 1.9)),                   # on "a huge wave"
                    s('stamp', v(10, 3.0)),                  # UNPROVEN
                    s('paper', v(10, 3.9)),                  # theory card 2, after pause
                    s('stamp', v(10, 7.0))]                  # UNPROVEN
    b[11]['sfx'] = [s('paper', v(11, 0.0)),                  # beam print
                    s('pin', v(11, 2.5)),                    # string links exhibits
                    s('folder', v(11, 4.0)),                 # folder closes
                    s('stamp', vo_end(11) + 1)]              # CASE OPEN 1 f after the VO ends (silencedetect: clip end 5.654 s)
    tl['endCard']['sfx'] = [s('endsting', tl['endCard']['startFrame'] + 6)]
    return tl


def ambient(tl):
    amb = [{'file': 'shared/sfx/roomtone.wav', 'startFrame': 0, 'durationInFrames': tl['totalFrames'],
            'volume': ROOMTONE_VOL, 'loop': True}]
    # one continuous bed per run of consecutive storm beats (8+9 merge: no dip / loop restart at the cut)
    for bt in tl['beats']:
        if bt['n'] not in STORM_BEATS:
            continue
        last = amb[-1]
        if last['file'] == 'ep04/sfx/storm.wav' and last['startFrame'] + last['durationInFrames'] == bt['startFrame']:
            last['durationInFrames'] += bt['durationInFrames']
        else:
            amb.append({'file': 'ep04/sfx/storm.wav', 'startFrame': bt['startFrame'],
                        'durationInFrames': bt['durationInFrames'], 'volume': STORM_VOL, 'loop': True})
    return amb


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.25, holds=None):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    eg = {7: 0.5, 11: 0.8}
    eg.update(holds or {})
    tl = place_sfx(plan_beats(durs, gap=gap, extra_gaps=eg))
    for bt, l in zip(tl['beats'], lines):
        bt['caption'] = l['caption']
        bt['vo'] = f"{EPN}/vo/{l['n']:02d}.wav"
    order = ['n', 'caption', 'vo', 'voDurationSec', 'startFrame', 'durationInFrames', 'voStartFrame', 'sfx']
    tl['beats'] = [{k: b[k] for k in order} for b in tl['beats']]
    tl['ambient'] = ambient(tl)
    all_sfx = [x for b in tl['beats'] for x in b['sfx']] + tl['endCard'].get('sfx', []) + tl['ambient']
    for x in all_sfx:
        if probe(x['file']) <= 0:
            raise SystemExit(f"missing or empty sfx: {x['file']}")
    json.dump(tl, open(f'{EP}/timeline.json', 'w'), indent=2, ensure_ascii=False)
    for b in tl['beats']:
        for x in b['sfx']:
            end = x['atFrame'] + math.ceil(probe(x['file']) * FPS)
            over = end - (b['startFrame'] + b['durationInFrames'])
            if over > 0:
                print('overrun beat', b['n'], x['file'], '+', over)
    print('totalFrames', tl['totalFrames'], 'sec', round(tl['totalFrames'] / FPS, 2))
    for b in tl['beats']:
        print(b['n'], b['voDurationSec'], b['startFrame'], b['durationInFrames'])
    return tl


if __name__ == '__main__':
    main()
