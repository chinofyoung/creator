# Ep06 Task 4 review package (diff vs snap/base4)
diff -ruN docs/superpowers/sdd-ep06/snap/base4/ep06/Ep06.tsx src/episodes/ep06/Ep06.tsx
--- docs/superpowers/sdd-ep06/snap/base4/ep06/Ep06.tsx	2026-12-08 09:55:21
+++ src/episodes/ep06/Ep06.tsx	2026-12-08 10:02:56
@@ -8,9 +8,13 @@
 import { Beat04Wow } from "./scenes/Beat04Wow";
 import { Beat05Duration } from "./scenes/Beat05Duration";
 import { Beat06Hydrogen } from "./scenes/Beat06Hydrogen";
-import { makePlaceholder } from "./scenes/parts/Placeholder";
+import { Beat07Sagittarius } from "./scenes/Beat07Sagittarius";
+import { Beat08NeverAgain } from "./scenes/Beat08NeverAgain";
+import { Beat09Theories } from "./scenes/Beat09Theories";
+import { Beat10Study } from "./scenes/Beat10Study";
+import { Beat11Unexplained } from "./scenes/Beat11Unexplained";
 
-/** Beat number -> scene (each gets its beat-local frame; see BeatProps). Beats 7-11: Task 4. */
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
   2: Beat02BigEar,
@@ -18,11 +22,11 @@
   4: Beat04Wow,
   5: Beat05Duration,
   6: Beat06Hydrogen,
-  7: makePlaceholder(7, "SAGITTARIUS CHART + PIN"),
-  8: makePlaceholder(8, "3 SEARCH SLIPS · NO SIGNAL"),
-  9: makePlaceholder(9, "3 THEORY CARDS · UNPROVEN"),
-  10: makePlaceholder(10, "2024 STUDY · UNPROVEN"),
-  11: makePlaceholder(11, "EMPTY FIELD · CASE OPEN"),
+  7: Beat07Sagittarius,
+  8: Beat08NeverAgain,
+  9: Beat09Theories,
+  10: Beat10Study,
+  11: Beat11Unexplained,
 };
 
 /** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
diff -ruN docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/Beat01Hook.tsx src/episodes/ep06/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/Beat01Hook.tsx	2026-12-08 09:55:21
+++ src/episodes/ep06/scenes/Beat01Hook.tsx	2026-12-08 10:03:07
@@ -30,7 +30,7 @@
   const tw = sfxLocal(1, "typewriter"); // 3
   const thud = sfxLocal(1, "stamp", 0); // 24
   const paper = sfxLocal(1, "paper"); // 67
-  const unsolved = sfxLocal(1, "stamp", 1); // 189
+  const unsolved = sfxLocal(1, "stamp", 1); // 224, just after "heard again."
   const typed = progressAt(f, tw, 30);
   // StencilTitle: line 1 lands at progress ~0.455 of a 24-frame window -> on the thud
   const title = progressAt(f, thud - 11, 24);
diff -ruN docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/Beat06Hydrogen.tsx src/episodes/ep06/scenes/Beat06Hydrogen.tsx
--- docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/Beat06Hydrogen.tsx	2026-12-08 09:55:21
+++ src/episodes/ep06/scenes/Beat06Hydrogen.tsx	2026-12-08 10:02:56
@@ -12,7 +12,7 @@
  * Beat 6: over the resting sky-sweep print, a frequency card slides in (paper cue) and types
  * "1420 MHz" then "HYDROGEN LINE" (typewriter cue), finishing before "hydrogen" is spoken. On "a channel
  * some scientists thought..." the card is pinned (pin cue) and the red marker note "WHY HERE?" is
- * written under it. Caption keyword HYDROGEN. Static bed under this beat.
+ * written above it, in the clear folder space. Caption keyword HYDROGEN. Static bed under this beat.
  */
 export const Beat06Hydrogen: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
   const paper = sfxLocal(6, "paper"); // 0
@@ -35,7 +35,8 @@
           <Pin x={420} y={34} size={34} progress={progressAt(f, pin - 3, 4)} />
         </Sheet>
       ) : null}
-      <MarkerNote text="WHY HERE?" x={330} y={1010} size={96} rot={-6} progress={note} />
+      {/* in the clear folder space above the card, off the print's beam tower and source marker */}
+      <MarkerNote text="WHY HERE?" x={300} y={410} size={96} rot={-5} progress={note} />
     </DeskStage>
   );
 };
diff -ruN docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/Beat07Sagittarius.tsx src/episodes/ep06/scenes/Beat07Sagittarius.tsx
--- docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/Beat07Sagittarius.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat07Sagittarius.tsx	2026-12-08 10:01:33
@@ -0,0 +1,34 @@
+import React from "react";
+import { DeskStage, PHOTO, Pin, Print, progressAt, SagittariusChart, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { CHART_LABEL, CHART_PRINT, CHART_SOURCE } from "./parts/Chart";
+
+const TAG = { x: 120, y: 1176, w: 500, h: 124, rot: -1.6 };
+
+/**
+ * Beat 7: the Sagittarius star chart print slides in (paper cue) and its teapot lines draw in. The tag
+ * "SAGITTARIUS" types (typewriter cue). On "Sagittarius" (pin cue, local 62) a red pin goes into the
+ * signal direction, inside the chart's own dashed ring. Static bed under this beat.
+ */
+export const Beat07Sagittarius: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(7, "paper"); // 0
+  const tw = sfxLocal(7, "typewriter", 0, 27); // 27
+  const pin = sfxLocal(7, "pin", 0, 62); // 62, on "Sagittarius"
+  const enter = progressAt(f, paper, 20);
+  const lines = progressAt(f, paper + 12, 36);
+  const tagIn = progressAt(f, tw - 9, 10);
+  const t = slideIn(tagIn, "left");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.1}>
+      <DeskBase />
+      <Print {...CHART_PRINT} enter={enter} from="right" label={CHART_LABEL} scene={<SagittariusChart lines={lines} drift={f / d} />} />
+      {enter >= 1 ? <Pin x={CHART_SOURCE[0]} y={CHART_SOURCE[1]} size={36} progress={progressAt(f, pin - 3, 5)} /> : null}
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="SAGITTARIUS" x={36} y={28} size={58} progress={progressAt(f, tw, 24)} style={{ letterSpacing: 2 }} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/Beat08NeverAgain.tsx src/episodes/ep06/scenes/Beat08NeverAgain.tsx
--- docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/Beat08NeverAgain.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat08NeverAgain.tsx	2026-12-08 10:06:58
@@ -0,0 +1,50 @@
+import React from "react";
+import { DeskStage, PHOTO, Pin, Print, progressAt, RED, SagittariusChart, Sheet, slideIn, Stamp, Typed } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { CHART_LABEL, CHART_PRINT, CHART_SOURCE } from "./parts/Chart";
+
+type Slip = { x: number; y: number; rot: number; year: string; from: "left" | "right" | "bottom" };
+const W = 270; // slips overlap a little, so the chart's label strip doesn't peek between them
+const H = 240;
+// Three search slips in a row over the foot of the chart. Rightmost stamp drop stays >= 20 px clear of x 950.
+const SLIPS: Slip[] = [
+  { x: 92, y: 1060, rot: -2.4, year: "1977", from: "left" },
+  { x: 356, y: 1052, rot: 1.6, year: "1995", from: "bottom" },
+  { x: 610, y: 1064, rot: -1.2, year: "2012", from: "right" },
+];
+
+/**
+ * Beat 8: the Sagittarius chart rests in the folder, still pinned at the signal direction ("that
+ * spot"). Three search slips "1977", "1995", "2012" slide in one by one, each visible before its pin
+ * (pin cues 3/24/45). Just after "It never came back." the three NO SIGNAL stamps land as a rapid
+ * triple (stamp cues 147/153/159). Static bed under this beat.
+ */
+export const Beat08NeverAgain: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const pins = sfxLocalAll(8, "pin"); // 3, 24, 45
+  const stamps = sfxLocalAll(8, "stamp"); // 147, 153, 159
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={8.3}>
+      <DeskBase />
+      <Print {...CHART_PRINT} label={CHART_LABEL} scene={<SagittariusChart drift={0.5 + f / d / 2} />} />
+      <Pin x={CHART_SOURCE[0]} y={CHART_SOURCE[1]} size={36} />
+      {SLIPS.map((s, i) => {
+        const p = pins[i] ?? 3 + 21 * i;
+        const st = stamps[i] ?? 147 + 6 * i;
+        // fully in one frame before its pin (slip 1 is already mid-slide at the cut)
+        const enter = progressAt(f, p - 9, 8);
+        if (enter <= 0) return null;
+        const m = slideIn(enter, s.from, 420);
+        return (
+          <Sheet key={s.year} x={s.x} y={s.y} w={W} h={H} rot={s.rot} color={PHOTO} shadow={m.lift} transform={m.transform} opacity={m.opacity}>
+            <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
+            <Typed text="SEARCH" x={30} y={34} size={32} caret={false} style={{ letterSpacing: 3 }} />
+            <Typed text={s.year} x={30} y={76} size={78} caret={false} />
+            <Pin x={W / 2} y={22} size={30} progress={progressAt(f, p - 3, 4)} />
+            <Stamp x={W / 2} y={190} text="NO SIGNAL" size={34} rot={-10 + 4 * i} dropScale={1.3} progress={progressAt(f, st - 7, 12)} />
+          </Sheet>
+        );
+      })}
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/Beat09Theories.tsx src/episodes/ep06/scenes/Beat09Theories.tsx
--- docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/Beat09Theories.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat09Theories.tsx	2026-12-08 10:02:18
@@ -0,0 +1,46 @@
+import React from "react";
+import { DeskStage, IndexCard, progressAt, Stamp } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+const CARDS: { box: Box; title: string; line: string; from: "left" | "right" }[] = [
+  { box: { x: 74, y: 392, w: 842, h: 286, rot: -1.4 }, title: "THEORY 1 · EARTH INTERFERENCE", line: "A SIGNAL FROM THE GROUND?", from: "right" },
+  { box: { x: 84, y: 704, w: 832, h: 286, rot: 1.1 }, title: "THEORY 2 · NATURAL SOURCE", line: "SOMETHING IN SPACE?", from: "left" },
+  { box: { x: 70, y: 1016, w: 846, h: 286, rot: -0.9 }, title: "THEORY 3 · A MESSAGE", line: "FROM SOMEONE OUT THERE?", from: "right" },
+];
+
+/**
+ * Beat 9, the theories, presented as theories. Each card slides in as its question starts (paper cues
+ * 0/63/122) and is stamped UNPROVEN just after that question ends (stamp cues 50/110/184). The same
+ * stamp on all three: none is favoured, and the third claims nothing. No bed (by design).
+ */
+export const Beat09Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const papers = sfxLocalAll(9, "paper"); // 0, 63, 122
+  const stamps = sfxLocalAll(9, "stamp"); // 50, 110, 184
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={9.2}>
+      <DeskBase />
+      {CARDS.map((c, i) => {
+        const a = papers[i] ?? i * 61;
+        const s = stamps[i] ?? a + 50;
+        return (
+          <IndexCard
+            key={c.title}
+            {...c.box}
+            title={c.title}
+            titleSize={40}
+            lines={[c.line]}
+            size={38}
+            enter={progressAt(f, a - 2, 20)}
+            typeProgress={progressAt(f, a + 4, 24)}
+            from={c.from}
+            pin={{ x: c.box.w - 56, y: 24 }}
+          >
+            <Stamp x={560} y={196} text="UNPROVEN" size={58} rot={-8} dropScale={1.3} progress={progressAt(f, s - 7, 12)} />
+          </IndexCard>
+        );
+      })}
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/Beat10Study.tsx src/episodes/ep06/scenes/Beat10Study.tsx
--- docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/Beat10Study.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat10Study.tsx	2026-12-08 10:06:44
@@ -0,0 +1,38 @@
+import React from "react";
+import { DeskStage, PHOTO, Pin, Print, progressAt, RED, SagittariusChart, Sheet, slideIn, SLOW_CAMERA, Stamp, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { CHART_LABEL, CHART_PRINT, CHART_SOURCE } from "./parts/Chart";
+
+const SLIP = { x: 104, y: 820, w: 820, h: 420, rot: 1.4 };
+const LINES = ["2024 STUDY", "HYDROGEN CLOUD?"];
+
+/**
+ * Beat 10, hedged: "one recent study suggests". The chart rests in the folder (the signal direction
+ * pinned). A typed slip slides in (paper cue) and types "2024 STUDY / HYDROGEN CLOUD?" plus
+ * "ONE POSSIBLE NATURAL CAUSE" (typewriter cue). Just after "But no one has proven it." it is stamped
+ * UNPROVEN (stamp cue, local 163). Static bed under this beat. Slow camera.
+ */
+export const Beat10Study: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(10, "paper"); // 0
+  const tw = sfxLocal(10, "typewriter", 0, 12); // 12
+  const stamp = sfxLocal(10, "stamp", 0, 163); // 163
+  const slipIn = progressAt(f, paper, 16);
+  const s = slideIn(slipIn, "right");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={10.6}>
+      <DeskBase />
+      <Print {...CHART_PRINT} label={CHART_LABEL} scene={<SagittariusChart drift={f / d} />} />
+      <Pin x={CHART_SOURCE[0]} y={CHART_SOURCE[1]} size={36} />
+      {slipIn > 0 ? (
+        <Sheet {...SLIP} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
+          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 14, background: RED, opacity: 0.8 }} />
+          <Typed lines={LINES} x={44} y={48} size={72} lh={1.25} progress={progressAt(f, tw, 40)} caret={f < tw + 44} />
+          <Typed text="ONE POSSIBLE NATURAL CAUSE" x={48} y={238} size={34} caret={false} progress={progressAt(f, tw + 44, 22)} style={{ letterSpacing: 1 }} />
+          <Pin x={SLIP.w / 2} y={34} size={34} progress={progressAt(f, paper + 12, 4)} />
+          <Stamp x={540} y={350} text="UNPROVEN" size={72} rot={-8} dropScale={1.3} progress={progressAt(f, stamp - 7, 12)} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/Beat11Unexplained.tsx src/episodes/ep06/scenes/Beat11Unexplained.tsx
--- docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/Beat11Unexplained.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat11Unexplained.tsx	2026-12-08 10:06:44
@@ -0,0 +1,128 @@
+import React from "react";
+import {
+  BigEarField,
+  CoffeeRing,
+  DeskStage,
+  easeInOutCubic,
+  EMPTY_FIELD_TAG,
+  EmptyField,
+  Folder,
+  FountainPen,
+  lerp,
+  PHOTO,
+  Pin,
+  Print,
+  PrintoutStack,
+  progressAt,
+  RedString,
+  rotPt,
+  SagittariusChart,
+  seg,
+  SkySweep,
+  SLOW_CAMERA,
+  Stamp,
+  TabLabel,
+  Typed,
+  WowPrintout,
+} from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { CASE_LABEL, FOLDER } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+const B = 18; // exhibit border
+// Every exhibit, small and label-free, in folder-body coords (990 x 1240). The empty field is last.
+// Image areas are ~800:620. The printout keeps its own red loop and "Wow!" (no kit marks stacked on it).
+const EXHIBITS: (Box & { scene: React.ReactNode })[] = [
+  { x: 40, y: 50, w: 430, h: 334, rot: -3, scene: <BigEarField /> },
+  { x: 525, y: 70, w: 420, h: 326, rot: 2.5, scene: <WowPrintout /> },
+  { x: 60, y: 450, w: 420, h: 326, rot: 2, scene: <SagittariusChart /> },
+  { x: 535, y: 455, w: 400, h: 311, rot: -2.5, scene: <SkySweep sweep={0.96} /> },
+  { x: 50, y: 850, w: 420, h: 326, rot: -1.5, scene: <PrintoutStack /> },
+  { x: 520, y: 820, w: 430, h: 334, rot: 2, scene: null }, // the empty field (drawn per frame, with its tag)
+];
+const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 20], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
+const PINS = EXHIBITS.map(pinOf);
+// String runs from the field along the bottom row, up the left side and across the top into the printout,
+// whose pin is only ever reached from the left, so no string crosses the red loop round 6EQUJ5.
+// A short branch links the field up to the sky-sweep print.
+const STRING_MAIN = [5, 4, 2, 0, 1];
+const STRING_BRANCH = [5, 3];
+const FIELD = EXHIBITS[5];
+const IMG = { w: FIELD.w - 2 * B, h: FIELD.h - 2 * B };
+const TAG_SIZE = 38;
+
+// The field print centre in frame coords (the folder div is rotated about its own centre, tab included).
+const TAB_H = 74;
+const FOLDER_C: [number, number] = [FOLDER.x + FOLDER.w / 2, FOLDER.y - TAB_H + (FOLDER.h + TAB_H) / 2];
+const FIELD_C = rotPt([FOLDER.x + FIELD.x + FIELD.w / 2, FOLDER.y + FIELD.y + FIELD.h / 2], FOLDER_C, FOLDER.rot);
+// Camera (as Ep04/05 beat 11): open close on the empty field (scale ZOOM, its centre at FOCUS), then
+// pull back to the whole folder (scale 0.84 about (540, 950)) after "Big Ear is gone now."
+const ZOOM = 2.0;
+const FOCUS: [number, number] = [520, 760];
+const END = { s: 0.84, o: [540, 950] as const };
+const PULL = { start: 44, frames: 34 };
+// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
+// pops in when the swing starts. The swing runs straight through 0.5 and never holds there.
+const SWING = 26;
+const SLAP = 1; // the folder clip's slap is ~1 frame in (measured)
+
+/**
+ * Beat 11. Close on the empty field where Big Ear stood, tagged "DEMOLISHED 1998" (typewriter cue).
+ * After "gone now" the camera pulls back to the whole folder, every exhibit linked by red string (from
+ * the pin cue, "But the Wow signal"). The cover swings shut during the last words and slaps on the
+ * folder cue just after "explained"; CASE OPEN thuds onto the cover on the stamp cue right after, and
+ * the lamp flickers once. Slow camera. No bed (by design).
+ */
+export const Beat11Unexplained: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(11, "typewriter", 0, 3); // 3
+  const pin = sfxLocal(11, "pin", 0, 66); // 66
+  const fold = sfxLocal(11, "folder", 0, 132); // 132 = VO end
+  const stamp = sfxLocal(11, "stamp", 0, 137); // 137
+  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
+  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * FIELD_C; end: o + 0.84 (p - o)
+  const s = lerp(ZOOM, END.s, t);
+  const tx = lerp(FOCUS[0] - ZOOM * FIELD_C[0], END.o[0] * (1 - END.s), t);
+  const ty = lerp(FOCUS[1] - ZOOM * FIELD_C[1], END.o[1] * (1 - END.s), t);
+  const swingStart = fold + SLAP - SWING; // the cover lands on the slap
+  const string = progressAt(f, pin - 4, Math.max(8, swingStart - 6 - (pin - 4)));
+  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
+  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
+  const flick = stamp + 8;
+  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
+  const tagX = Math.max(10, EMPTY_FIELD_TAG.x * IMG.w - 140);
+  const tagY = EMPTY_FIELD_TAG.y * IMG.h - 26;
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.6} flicker={flicker}>
+      <div style={{ position: "absolute", inset: 0, transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`, transformOrigin: "0 0" }}>
+        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
+        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
+          {EXHIBITS.map(({ scene, ...b }, i) =>
+            i === 5 ? (
+              <Print key={i} {...b} border={B}>
+                <EmptyField w={IMG.w} h={IMG.h} drift={0.2 + 0.6 * (f / d)} />
+                <Typed
+                  text="DEMOLISHED 1998"
+                  x={tagX}
+                  y={tagY}
+                  size={TAG_SIZE}
+                  progress={progressAt(f, tw, 24)}
+                  caret={false}
+                  style={{ background: PHOTO, padding: "4px 10px", whiteSpace: "nowrap" }}
+                />
+              </Print>
+            ) : (
+              <Print key={i} {...b} border={B} scene={scene} />
+            ),
+          )}
+          {PINS.map(([x, y], i) => (
+            <Pin key={i} x={x} y={y} size={30} progress={i === 5 ? progressAt(f, pin - 3, 5) : 1} />
+          ))}
+          <RedString pts={STRING_MAIN.map((i) => PINS[i])} sag={30} progress={string} />
+          <RedString pts={STRING_BRANCH.map((i) => PINS[i])} sag={24} progress={progressAt(f, pin - 4, 14)} />
+        </Folder>
+        <FountainPen />
+        <Stamp x={FOLDER.x + FOLDER.w / 2 - 40} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={112} rot={-8} dropScale={1.3} progress={stampP} />
+      </div>
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/parts/Chart.tsx src/episodes/ep06/scenes/parts/Chart.tsx
--- docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/parts/Chart.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/parts/Chart.tsx	2026-12-08 10:01:33
@@ -0,0 +1,8 @@
+import { SAGITTARIUS_POINTS, printPoint } from "../../../../kit";
+import { BIG_PRINT } from "./DeskBase";
+
+/** The beat 7 Sagittarius chart print (full-size slot, exact 800:620 image), resting in beats 8 and 10. */
+export const CHART_PRINT = { ...BIG_PRINT, rot: -1 } as const;
+export const CHART_LABEL = "EXHIBIT E · SAGITTARIUS";
+/** Frame coords of the signal direction on the resting chart (the red pin target). */
+export const CHART_SOURCE = printPoint(CHART_PRINT, SAGITTARIUS_POINTS.source.x, SAGITTARIUS_POINTS.source.y);
diff -ruN docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/parts/Placeholder.tsx src/episodes/ep06/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep06/snap/base4/ep06/scenes/parts/Placeholder.tsx	2026-12-08 09:55:21
+++ src/episodes/ep06/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
@@ -1,24 +0,0 @@
-import React from "react";
-import { DeskStage, MARKER, RED, Sheet, Typed } from "../../../../kit";
-import { BeatProps } from "../../timeline";
-import { DeskBase } from "./DeskBase";
-
-/**
- * Stand-in for beats Task 4 still has to build (7-11): the desk, the folder and a typed note.
- * Replace by creating scenes/BeatNN*.tsx and swapping it into SCENES in Ep06.tsx.
- */
-export const makePlaceholder = (n: number, what: string): React.FC<BeatProps> => {
-  const P: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
-    <DeskStage frame={f} duration={d} seed={n} lamp={{ cx: 540, cy: 900 }}>
-      <DeskBase />
-      <Sheet x={140} y={520} w={760} h={420} rot={-2}>
-        <Typed lines={[`BEAT ${String(n).padStart(2, "0")} · TO BUILD`, what]} x={40} y={50} size={40} lh={1.5} />
-        <div style={{ position: "absolute", left: 40, top: 230, fontFamily: MARKER, fontSize: 64, color: RED, transform: "rotate(-6deg)" }}>
-          PLACEHOLDER
-        </div>
-      </Sheet>
-    </DeskStage>
-  );
-  P.displayName = `Beat${n}Placeholder`;
-  return P;
-};
diff -ruN docs/superpowers/sdd-ep06/snap/base4/ep06/timeline.ts src/episodes/ep06/timeline.ts
--- docs/superpowers/sdd-ep06/snap/base4/ep06/timeline.ts	2026-12-08 09:55:21
+++ src/episodes/ep06/timeline.ts	2026-12-08 10:01:33
@@ -23,7 +23,7 @@
   ambient: AmbientBed[];
 };
 
-/** Frame source of truth: episodes/ep06-wow-signal/timeline.json (sfx frames are absolute). 1969 frames. */
+/** Frame source of truth: episodes/ep06-wow-signal/timeline.json (sfx frames are absolute). 1980 frames (66 s). */
 export const timeline = raw as Timeline;
 
 export const beat = (n: number): Beat => {
--- docs/superpowers/sdd-ep06/snap/base4/timeline.json	2026-12-08 09:55:21
+++ episodes/ep06-wow-signal/timeline.json	2026-12-08 10:01:10
@@ -2,7 +2,7 @@
   "fps": 30,
   "width": 1080,
   "height": 1920,
-  "totalFrames": 1969,
+  "totalFrames": 1980,
   "beats": [
     {
       "n": 1,
@@ -10,7 +10,7 @@
       "vo": "ep06/vo/01.wav",
       "voDurationSec": 7.085,
       "startFrame": 0,
-      "durationInFrames": 230,
+      "durationInFrames": 242,
       "voStartFrame": 9,
       "sfx": [
         {
@@ -30,7 +30,7 @@
         },
         {
           "file": "shared/sfx/stamp.wav",
-          "atFrame": 189,
+          "atFrame": 224,
           "volume": 1.0
         }
       ]
@@ -40,23 +40,23 @@
       "caption": "It came from Big Ear, a radio telescope run by Ohio State University.",
       "vo": "ep06/vo/02.wav",
       "voDurationSec": 4.773,
-      "startFrame": 230,
-      "durationInFrames": 151,
-      "voStartFrame": 230,
+      "startFrame": 242,
+      "durationInFrames": 148,
+      "voStartFrame": 242,
       "sfx": [
         {
           "file": "shared/sfx/typewriter.wav",
-          "atFrame": 233,
+          "atFrame": 245,
           "volume": 0.6
         },
         {
           "file": "shared/sfx/paper.wav",
-          "atFrame": 257,
+          "atFrame": 269,
           "volume": 0.8
         },
         {
           "file": "shared/sfx/typewriter.wav",
-          "atFrame": 282,
+          "atFrame": 294,
           "volume": 0.6
         }
       ]
@@ -66,23 +66,23 @@
       "caption": "Days later, volunteer astronomer Jerry Ehman was checking the computer printouts.",
       "vo": "ep06/vo/03.wav",
       "voDurationSec": 5.049,
-      "startFrame": 381,
-      "durationInFrames": 159,
-      "voStartFrame": 381,
+      "startFrame": 390,
+      "durationInFrames": 156,
+      "voStartFrame": 390,
       "sfx": [
         {
           "file": "shared/sfx/paper.wav",
-          "atFrame": 381,
+          "atFrame": 390,
           "volume": 0.8
         },
         {
           "file": "ep06/sfx/printer.wav",
-          "atFrame": 385,
+          "atFrame": 394,
           "volume": 1.0
         },
         {
           "file": "shared/sfx/typewriter.wav",
-          "atFrame": 415,
+          "atFrame": 424,
           "volume": 0.6
         }
       ]
@@ -92,23 +92,23 @@
       "caption": "He spotted a burst so strong, he circled it and wrote one word: Wow!",
       "vo": "ep06/vo/04.wav",
       "voDurationSec": 5.494,
-      "startFrame": 540,
-      "durationInFrames": 191,
-      "voStartFrame": 540,
+      "startFrame": 546,
+      "durationInFrames": 176,
+      "voStartFrame": 546,
       "sfx": [
         {
           "file": "shared/sfx/paper.wav",
-          "atFrame": 540,
+          "atFrame": 546,
           "volume": 0.8
         },
         {
           "file": "ep06/sfx/tone.wav",
-          "atFrame": 606,
+          "atFrame": 612,
           "volume": 1.0
         },
         {
           "file": "shared/sfx/pin.wav",
-          "atFrame": 682,
+          "atFrame": 688,
           "volume": 0.8
         }
       ]
@@ -118,28 +118,28 @@
       "caption": "It lasted seventy-two seconds, exactly as long as Big Ear could watch one spot in the sky.",
       "vo": "ep06/vo/05.wav",
       "voDurationSec": 5.947,
-      "startFrame": 731,
-      "durationInFrames": 186,
-      "voStartFrame": 731,
+      "startFrame": 722,
+      "durationInFrames": 183,
+      "voStartFrame": 722,
       "sfx": [
         {
           "file": "shared/sfx/paper.wav",
-          "atFrame": 731,
+          "atFrame": 722,
           "volume": 0.8
         },
         {
           "file": "shared/sfx/typewriter.wav",
-          "atFrame": 734,
+          "atFrame": 725,
           "volume": 0.6
         },
         {
           "file": "shared/sfx/paper.wav",
-          "atFrame": 803,
+          "atFrame": 794,
           "volume": 0.8
         },
         {
           "file": "shared/sfx/pin.wav",
-          "atFrame": 827,
+          "atFrame": 818,
           "volume": 0.8
         }
       ]
@@ -149,23 +149,23 @@
       "caption": "And it sat right at the frequency of hydrogen, a channel some scientists thought aliens might use.",
       "vo": "ep06/vo/06.wav",
       "voDurationSec": 5.706,
-      "startFrame": 917,
-      "durationInFrames": 179,
-      "voStartFrame": 917,
+      "startFrame": 905,
+      "durationInFrames": 176,
+      "voStartFrame": 905,
       "sfx": [
         {
           "file": "shared/sfx/paper.wav",
-          "atFrame": 917,
+          "atFrame": 905,
           "volume": 0.8
         },
         {
           "file": "shared/sfx/typewriter.wav",
-          "atFrame": 920,
+          "atFrame": 908,
           "volume": 0.6
         },
         {
           "file": "shared/sfx/pin.wav",
-          "atFrame": 1003,
+          "atFrame": 991,
           "volume": 0.8
         }
       ]
@@ -175,23 +175,23 @@
       "caption": "It seemed to come from the direction of Sagittarius.",
       "vo": "ep06/vo/07.wav",
       "voDurationSec": 2.885,
-      "startFrame": 1096,
-      "durationInFrames": 95,
-      "voStartFrame": 1096,
+      "startFrame": 1081,
+      "durationInFrames": 91,
+      "voStartFrame": 1081,
       "sfx": [
         {
           "file": "shared/sfx/paper.wav",
-          "atFrame": 1096,
+          "atFrame": 1081,
           "volume": 0.8
         },
         {
           "file": "shared/sfx/typewriter.wav",
-          "atFrame": 1123,
+          "atFrame": 1108,
           "volume": 0.6
         },
         {
           "file": "shared/sfx/pin.wav",
-          "atFrame": 1147,
+          "atFrame": 1143,
           "volume": 0.8
         }
       ]
@@ -201,38 +201,38 @@
       "caption": "Astronomers listened to that spot again and again. It never came back.",
       "vo": "ep06/vo/08.wav",
       "voDurationSec": 4.851,
-      "startFrame": 1191,
-      "durationInFrames": 154,
-      "voStartFrame": 1191,
+      "startFrame": 1172,
+      "durationInFrames": 177,
+      "voStartFrame": 1172,
       "sfx": [
         {
           "file": "shared/sfx/pin.wav",
-          "atFrame": 1194,
+          "atFrame": 1175,
           "volume": 0.8
         },
         {
           "file": "shared/sfx/pin.wav",
-          "atFrame": 1215,
+          "atFrame": 1196,
           "volume": 0.8
         },
         {
           "file": "shared/sfx/pin.wav",
-          "atFrame": 1236,
+          "atFrame": 1217,
           "volume": 0.8
         },
         {
           "file": "shared/sfx/stamp.wav",
-          "atFrame": 1302,
+          "atFrame": 1319,
           "volume": 1.0
         },
         {
           "file": "shared/sfx/stamp.wav",
-          "atFrame": 1314,
+          "atFrame": 1325,
           "volume": 1.0
         },
         {
           "file": "shared/sfx/stamp.wav",
-          "atFrame": 1326,
+          "atFrame": 1331,
           "volume": 1.0
         }
       ]
@@ -242,38 +242,38 @@
       "caption": "Was it interference from Earth? Something natural in space? Or a message from someone out there?",
       "vo": "ep06/vo/09.wav",
       "voDurationSec": 6.079,
-      "startFrame": 1345,
-      "durationInFrames": 190,
-      "voStartFrame": 1345,
+      "startFrame": 1349,
+      "durationInFrames": 202,
+      "voStartFrame": 1349,
       "sfx": [
         {
           "file": "shared/sfx/paper.wav",
-          "atFrame": 1345,
+          "atFrame": 1349,
           "volume": 0.8
         },
         {
           "file": "shared/sfx/stamp.wav",
-          "atFrame": 1390,
+          "atFrame": 1399,
           "volume": 1.0
         },
         {
           "file": "shared/sfx/paper.wav",
-          "atFrame": 1408,
+          "atFrame": 1412,
           "volume": 0.8
         },
         {
           "file": "shared/sfx/stamp.wav",
-          "atFrame": 1447,
+          "atFrame": 1459,
           "volume": 1.0
         },
         {
           "file": "shared/sfx/paper.wav",
-          "atFrame": 1467,
+          "atFrame": 1471,
           "volume": 0.8
         },
         {
           "file": "shared/sfx/stamp.wav",
-          "atFrame": 1516,
+          "atFrame": 1533,
           "volume": 1.0
         }
       ]
@@ -283,23 +283,23 @@
       "caption": "One recent study suggests a flare from a hydrogen cloud. But no one has proven it.",
       "vo": "ep06/vo/10.wav",
       "voDurationSec": 5.376,
-      "startFrame": 1535,
-      "durationInFrames": 169,
-      "voStartFrame": 1535,
+      "startFrame": 1551,
+      "durationInFrames": 181,
+      "voStartFrame": 1551,
       "sfx": [
         {
           "file": "shared/sfx/paper.wav",
-          "atFrame": 1535,
+          "atFrame": 1551,
           "volume": 0.8
         },
         {
           "file": "shared/sfx/typewriter.wav",
-          "atFrame": 1547,
+          "atFrame": 1563,
           "volume": 0.6
         },
         {
           "file": "shared/sfx/stamp.wav",
-          "atFrame": 1682,
+          "atFrame": 1714,
           "volume": 1.0
         }
       ]
@@ -309,45 +309,45 @@
       "caption": "Big Ear is gone now. But the Wow! signal has never been explained.",
       "vo": "ep06/vo/11.wav",
       "voDurationSec": 4.372,
-      "startFrame": 1704,
-      "durationInFrames": 175,
-      "voStartFrame": 1704,
+      "startFrame": 1732,
+      "durationInFrames": 158,
+      "voStartFrame": 1732,
       "sfx": [
         {
           "file": "shared/sfx/paper.wav",
-          "atFrame": 1704,
+          "atFrame": 1732,
           "volume": 0.8
         },
         {
           "file": "shared/sfx/typewriter.wav",
-          "atFrame": 1707,
+          "atFrame": 1735,
           "volume": 0.6
         },
         {
           "file": "shared/sfx/pin.wav",
-          "atFrame": 1770,
+          "atFrame": 1798,
           "volume": 0.8
         },
         {
           "file": "shared/sfx/folder.wav",
-          "atFrame": 1824,
+          "atFrame": 1864,
           "volume": 0.9
         },
         {
           "file": "shared/sfx/stamp.wav",
-          "atFrame": 1836,
+          "atFrame": 1869,
           "volume": 1.0
         }
       ]
     }
   ],
   "endCard": {
-    "startFrame": 1879,
+    "startFrame": 1890,
     "durationInFrames": 90,
     "sfx": [
       {
         "file": "shared/sfx/endsting.wav",
-        "atFrame": 1885,
+        "atFrame": 1896,
         "volume": 0.7
       }
     ]
@@ -356,56 +356,56 @@
     {
       "file": "shared/sfx/roomtone.wav",
       "startFrame": 0,
-      "durationInFrames": 1969,
+      "durationInFrames": 1980,
       "volume": 0.18,
       "loop": true
     },
     {
       "file": "ep06/sfx/static.wav",
       "startFrame": 0,
-      "durationInFrames": 230,
+      "durationInFrames": 242,
       "volume": 0.2,
       "loop": true
     },
     {
       "file": "ep06/sfx/static.wav",
-      "startFrame": 230,
-      "durationInFrames": 151,
+      "startFrame": 242,
+      "durationInFrames": 148,
       "volume": 0.2,
       "loop": true
     },
     {
       "file": "ep06/sfx/static.wav",
-      "startFrame": 731,
-      "durationInFrames": 186,
+      "startFrame": 722,
+      "durationInFrames": 183,
       "volume": 0.2,
       "loop": true
     },
     {
       "file": "ep06/sfx/static.wav",
-      "startFrame": 917,
-      "durationInFrames": 179,
+      "startFrame": 905,
+      "durationInFrames": 176,
       "volume": 0.2,
       "loop": true
     },
     {
       "file": "ep06/sfx/static.wav",
-      "startFrame": 1096,
-      "durationInFrames": 95,
+      "startFrame": 1081,
+      "durationInFrames": 91,
       "volume": 0.2,
       "loop": true
     },
     {
       "file": "ep06/sfx/static.wav",
-      "startFrame": 1191,
-      "durationInFrames": 154,
+      "startFrame": 1172,
+      "durationInFrames": 177,
       "volume": 0.2,
       "loop": true
     },
     {
       "file": "ep06/sfx/static.wav",
-      "startFrame": 1535,
-      "durationInFrames": 169,
+      "startFrame": 1551,
+      "durationInFrames": 181,
       "volume": 0.2,
       "loop": true
     }
===== build_timeline.py (current)
import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep06-wow-signal'
EPN = 'ep06'  # public/<EPN> prefix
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
        eg = extra_gaps.get(i + 1, 0.0)  # may be negative (a trim), but never cuts into the VO
        if gap + eg < 0:
            raise ValueError(f'beat {i + 1}: gap {gap} + extra {eg} < 0 would cut the VO')
        sec = lead + d + gap + eg + (tail if i == last else 0.0)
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
       'printer': 1.0, 'tone': 1.0}  # printer/tone stored quiet via gain_db (lines.json)
ROOMTONE_VOL = 0.18
STATIC_VOL = 0.2
STATIC_BEATS = (1, 2, 5, 6, 7, 8, 10)


def place_sfx(tl):
    """SFX atFrame values are ABSOLUTE composition frames; file paths are relative to public/.
    Offsets are seconds into each beat's VO wav, from silencedetect (-35 dB, 0.1 s) phrase boundaries.
    Choices are documented in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    v = lambda n, sec: b[n]['voStartFrame'] + round(sec * 30)
    vo_end = lambda n: b[n]['voStartFrame'] + math.ceil(b[n]['voDurationSec'] * 30)  # exclusive
    def s(name, at):
        f = f'ep06/sfx/{name}.wav' if name in ('printer', 'tone') else f'shared/sfx/{name}.wav'
        return {'file': f, 'atFrame': int(at), 'volume': VOL[name]}
    b[1]['sfx'] = [s('typewriter', b[1]['startFrame'] + 3),   # STILL UNSOLVED · CASE 06 typed
                   s('stamp', v(1, 0.5)),                    # title thud, on "In nineteen seventy-seven"
                   s('paper', v(1, 1.95)),                   # Big Ear print slides in, after "seventy-seven,"
                   s('stamp', vo_end(1) + 2)]                # UNSOLVED, local 224: just after "heard again." (clip end local 222)
    b[2]['sfx'] = [s('typewriter', v(2, 0.1)),               # tab types
                   s('paper', v(2, 0.9)),                    # Big Ear print
                   s('typewriter', v(2, 1.75))]              # BIG EAR · OHIO STATE UNIV. card, "run by Ohio State"
    b[3]['sfx'] = [s('paper', v(3, 0.0)),                    # fanfold stack print
                   s('printer', v(3, 0.15)),                 # printer burst under the printout
                   s('typewriter', v(3, 1.15))]              # J. EHMAN card after "Days later,"
    b[4]['sfx'] = [s('paper', v(4, 0.0)),                    # close-up printout card
                   s('tone', v(4, 2.2)),                     # radio tone starts ~0.1 s before "he circled it" (phrase gap 2.10-2.31 s)
                   s('pin', v(4, 4.75))]                     # marker writes "Wow!" on the last word
    b[5]['sfx'] = [s('paper', v(5, 0.0)),                    # duration card
                   s('typewriter', v(5, 0.1)),               # DURATION · 72 SECONDS typed
                   s('paper', v(5, 2.4)),                    # sky-sweep diagram print
                   s('pin', v(5, 3.2))]                      # fixed point marked
    b[6]['sfx'] = [s('paper', v(6, 0.0)),                    # frequency card
                   s('typewriter', v(6, 0.1)),               # 1420 MHz line typed
                   s('pin', v(6, 2.85))]                     # WHY HERE? marker note
    b[7]['sfx'] = [s('paper', v(7, 0.0)),                    # Sagittarius chart print
                   s('typewriter', v(7, 0.9)),               # SAGITTARIUS tag
                   s('pin', v(7, 2.07))]                     # red pin at the source area, local 62, on "Sagittarius"
    b[8]['sfx'] = [s('pin', v(8, 0.1)), s('pin', v(8, 0.8)), s('pin', v(8, 1.5)),     # three slips pinned
                   # NO SIGNAL x3, a rapid triple just after "It never came back." (clip end local 146): 147/153/159
                   s('stamp', vo_end(8) + 1), s('stamp', vo_end(8) + 7), s('stamp', vo_end(8) + 13)]
    # UNPROVEN just after each question ends (silencedetect 1.616 / 3.620 s, clip end 6.079 s): 50/110/184
    b[9]['sfx'] = [s('paper', v(9, 0.0)), s('stamp', v(9, 1.67)),   # THEORY 1, after "from Earth?"
                   s('paper', v(9, 2.1)), s('stamp', v(9, 3.67)),   # THEORY 2, after "in space?"
                   s('paper', v(9, 4.05)), s('stamp', vo_end(9) + 1)]  # THEORY 3, after "out there?"
    b[10]['sfx'] = [s('paper', v(10, 0.0)),                  # 2024 study slip
                    s('typewriter', v(10, 0.4)),
                    s('stamp', vo_end(10) + 1)]              # UNPROVEN, local 163: just after "proven it."
    b[11]['sfx'] = [s('paper', v(11, 0.0)),                  # empty-field print
                    s('typewriter', v(11, 0.1)),             # DEMOLISHED 1998 tag
                    s('pin', v(11, 2.2)),                    # string links exhibits
                    s('folder', vo_end(11)),                 # local 132: folder slap (clip frame ~1) right after "explained"
                    s('stamp', vo_end(11) + 5)]              # local 137: CASE OPEN just after the slap and the last word
    tl['endCard']['sfx'] = [s('endsting', tl['endCard']['startFrame'] + 6)]
    return tl


def ambient(tl):
    amb = [{'file': 'shared/sfx/roomtone.wav', 'startFrame': 0, 'durationInFrames': tl['totalFrames'],
            'volume': ROOMTONE_VOL, 'loop': True}]
    for bt in tl['beats']:
        if bt['n'] in STATIC_BEATS:
            amb.append({'file': 'ep06/sfx/static.wav', 'startFrame': bt['startFrame'],
                        'durationInFrames': bt['durationInFrames'], 'volume': STATIC_VOL, 'loop': True})
    return amb


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.25, holds=None):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    # Holds (s): 1/8/9/10 so each late stamp's 18 f clip fits its beat; 11 for the folder + CASE OPEN.
    # Trims (negative): beats 2, 3, 5, 6, 7 and beat 4's breath, to stay within 1980 frames (66 s).
    eg = {1: 0.4, 2: -0.1, 3: -0.1, 4: 0.1, 5: -0.1, 6: -0.1, 7: -0.13, 8: 0.78, 9: 0.4, 10: 0.4, 11: 0.24}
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
