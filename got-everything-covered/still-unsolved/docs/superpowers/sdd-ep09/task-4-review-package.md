# Ep09 Task 4 review package (other episodes excluded). Audio-dir change: drawer SFX cue moved 1668->1710 in episodes/ep09-kryptos/timeline.json, build_timeline.py, audio-report.md (no audio snapshot; inspect directly).
```diff
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat06Messages.tsx src/episodes/ep09/scenes/Beat06Messages.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat06Messages.tsx	2026-12-08 11:53:02
+++ src/episodes/ep09/scenes/Beat06Messages.tsx	2026-12-08 11:58:46
@@ -8,8 +8,8 @@
 // Typed tags. K2's sits on the spade print's upper-left sky (clear of the spade at x ~ 0.54);
 // K3's is a two-line tag on the tomb print's lower-right brick wall, clear of the door (frame x ~460-610)
 // and the candle (low-left). Text right edge ~908.
-const TAG_K2 = { x: 112, y: 398, w: 390, h: 92, rot: -2.6 };
-const TAG_K3 = { x: 636, y: 1146, w: 300, h: 146, rot: -2.4 };
+export const TAG_K2 = { x: 112, y: 398, w: 390, h: 92, rot: -2.6 };
+export const TAG_K3 = { x: 636, y: 1146, w: 300, h: 146, rot: -2.4 };
 
 /**
  * Beat 6: the cipher desk print and the three stamped passage slips rest. On "One hints at something
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat07Fourth.tsx src/episodes/ep09/scenes/Beat07Fourth.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat07Fourth.tsx	2026-12-08 11:53:02
+++ src/episodes/ep09/scenes/Beat07Fourth.tsx	2026-12-08 11:59:16
@@ -1,14 +1,61 @@
 import React from "react";
-import { DeskStage, Print, LetterTexture } from "../../../kit";
-import { BeatProps } from "../timeline";
+import { BuriedSpade, CipherDesk, DeskStage, easeInOutCubic, PHOTO, Print, progressAt, Sheet, TombDoorway, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { TAG_K2, TAG_K3 } from "./Beat06Messages";
 import { DeskBase } from "./parts/DeskBase";
+import { K4Band } from "./parts/K4Band";
+import { PassageSlip, SLIPS } from "./parts/PassageSlips";
+import { DESK_LABEL, DESK_PRINT, K4_LABEL, K4_PRINT, SPADE_PRINT, TOMB_PRINT } from "./parts/Prints";
 
-const PRINT = { w: 852, h: 718, border: 26, bottom: 72, x: 96, y: 376, rot: 0.9 } as const;
-
-/** Beat 7: PLACEHOLDER (Task 4 builds this beat). Folder and one resting print, with drift and push-in. */
-export const Beat07Fourth: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
-  <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.4}>
-    <DeskBase />
-    <Print {...PRINT} pin={{ x: 426, y: 18 }} scene={<LetterTexture labels={false} focus={1} drift={f / d} />} />
-  </DeskStage>
+/** Beat 6's finished stack (desk print, stamped slips, spade and tomb prints with their tags), at rest. */
+export const MessagesRest: React.FC = () => (
+  <>
+    <Print {...DESK_PRINT} pin={{ x: 426, y: 18 }} label={DESK_LABEL} scene={<CipherDesk drift={1} />} />
+    {SLIPS.map((s) => (
+      <PassageSlip key={s.k} s={s} />
+    ))}
+    <Print {...SPADE_PRINT} pin={{ x: 430, y: 16 }} scene={<BuriedSpade drift={1} />} />
+    <Sheet {...TAG_K2} color={PHOTO}>
+      <Typed text="K2 · BURIED?" x={30} y={22} size={44} caret={false} />
+    </Sheet>
+    <Print {...TOMB_PRINT} pin={{ x: 436, y: 16 }} scene={<TombDoorway drift={1} />} />
+    <Sheet {...TAG_K3} color={PHOTO}>
+      <Typed lines={["K3 ·", "TUT'S TOMB"]} x={26} y={18} size={44} lh={1.25} caret={false} />
+    </Sheet>
+  </>
 );
+
+/** Beat-local cues of the K4 print's marks; beat 8 shows the print finished (all 1). */
+export const k4Marks = (f: number, tumbler: number) => ({
+  focus: easeInOutCubic(progressAt(f, 6, 22)), // "But the fourth," (0-26): the K4 band lifts, the rest dims
+  tag: progressAt(f, 22, 6),
+  ring: easeInOutCubic(progressAt(f, tumbler, 22)), // "just ninety-seven characters" (35-85), on the dial clicks
+  num: progressAt(f, tumbler + 24, 6),
+});
+
+/**
+ * Beat 7: the K4 print (the same abstract letter texture, never the real ciphertext) slides in over
+ * beat 6's resting stack (paper cue 0). On "But the fourth," the K4 band lifts and the rest dims, and a
+ * red "K4" scrap pops in beside it; on "just ninety-seven characters" a flat red marker loop is drawn
+ * round the band with the dial clicks (tumbler cue 35) and a red "97" scrap lands on the loop. "refused
+ * to break" plays over the finished exhibit with the push-in. Caption keyword FOURTH. Courtyard bed.
+ */
+export const Beat07Fourth: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(7, "paper"); // 0
+  const tumbler = sfxLocal(7, "tumbler", 0, 35); // 35
+  const enter = progressAt(f, paper, 24);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.4}>
+      <DeskBase />
+      <MessagesRest />
+      <Print
+        {...K4_PRINT}
+        enter={enter}
+        from="right"
+        pin={{ x: 426, y: 18 }}
+        label={K4_LABEL}
+        scene={<K4Band {...k4Marks(f, tumbler)} drift={f / d} />}
+      />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat08Clues.tsx src/episodes/ep09/scenes/Beat08Clues.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat08Clues.tsx	2026-12-08 11:53:02
+++ src/episodes/ep09/scenes/Beat08Clues.tsx	2026-12-08 11:59:52
@@ -1,14 +1,40 @@
 import React from "react";
-import { DeskStage, Print, BerlinClock } from "../../../kit";
-import { BeatProps } from "../timeline";
+import { DeskStage, Print, progressAt } from "../../../kit";
+import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
 import { DeskBase } from "./parts/DeskBase";
+import { ClueBoard } from "./parts/ClueBoard";
+import { K4Band } from "./parts/K4Band";
+import { K4_LABEL, K4_PRINT } from "./parts/Prints";
 
-const PRINT = { w: 852, h: 718, border: 26, bottom: 72, x: 96, y: 376, rot: 0.9 } as const;
+const DONE = { focus: 1, tag: 1, ring: 1, num: 1 };
 
-/** Beat 8: PLACEHOLDER (Task 4 builds this beat). Folder and one resting print, with drift and push-in. */
-export const Beat08Clues: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
-  <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.1}>
-    <DeskBase />
-    <Print {...PRINT} pin={{ x: 426, y: 18 }} scene={<BerlinClock drift={f / d} />} />
-  </DeskStage>
-);
+/** Beat 7's finished K4 print, at rest (beats 8-9 lay the clue board over it). */
+export const K4Rest: React.FC = () => <Print {...K4_PRINT} pin={{ x: 426, y: 18 }} label={K4_LABEL} scene={<K4Band {...DONE} drift={1} />} />;
+
+/**
+ * Beat 8, the "doesn't add up" beat: the Berlin world-clock print slides in over the resting K4 print
+ * (paper cue 0) on "Over the years, Sanborn released clues". Then the four clue slips are pinned one by
+ * one as each word is said: BERLIN, CLOCK, NORTHEAST, EAST (pin cues 94/128/157/195; each slip is in
+ * place one frame before its pin). As each new slip is pinned, red string runs to it from the last
+ * one. After "East." the red marker note "WHAT DO THEY MEAN?" is written under them. Keyword CLUES.
+ */
+export const Beat08Clues: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(8, "paper"); // 0
+  const cues = sfxLocalAll(8, "pin");
+  const pins = [0, 1, 2, 3].map((i) => cues[i] ?? [94, 128, 157, 195][i]);
+  const segs = [1, 2, 3].map((i) => progressAt(f, pins[i], 8)); // string to slip i as it is pinned
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.2}>
+      <DeskBase />
+      <K4Rest />
+      <ClueBoard
+        clock={progressAt(f, paper, 24)}
+        slips={pins.map((p) => progressAt(f, p - 9, 8))}
+        pins={pins.map((p) => progressAt(f, p - 3, 4))}
+        string={(segs[0] + segs[1] + segs[2]) / 3}
+        note={progressAt(f, pins[3] + 4, 14)}
+        drift={f / d}
+      />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat09Theories.tsx src/episodes/ep09/scenes/Beat09Theories.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat09Theories.tsx	2026-12-08 11:53:02
+++ src/episodes/ep09/scenes/Beat09Theories.tsx	2026-12-08 11:59:52
@@ -1,14 +1,30 @@
 import React from "react";
-import { DeskStage, Print, CourtyardScreen } from "../../../kit";
-import { BeatProps } from "../timeline";
+import { DeskStage, progressAt } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { K4Rest } from "./Beat08Clues";
 import { DeskBase } from "./parts/DeskBase";
+import { ClueBoard } from "./parts/ClueBoard";
+import { CARDS, TheoryCard } from "./parts/TheoryCards";
 
-const PRINT = { w: 852, h: 718, border: 26, bottom: 72, x: 96, y: 376, rot: 0.9 } as const;
-
-/** Beat 9: PLACEHOLDER (Task 4 builds this beat). Folder and one resting print, with drift and push-in. */
-export const Beat09Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
-  <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={9.3}>
-    <DeskBase />
-    <Print {...PRINT} pin={{ x: 426, y: 18 }} scene={<CourtyardScreen drift={f / d} />} />
-  </DeskStage>
-);
+/**
+ * Beat 9, the theories, presented as theories: over the resting clue board, each card slides in as its
+ * phrase starts (paper cues 0/108) and is stamped UNPROVEN just after that phrase ends ("location."
+ * ends 90 -> stamp cue 92; "Berlin." ends 174 -> stamp cue 176; 10 f dwell to the cut). Same stamp on
+ * both: neither is favoured. Caption keyword FINAL LOCATION. Courtyard bed.
+ */
+export const Beat09Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const papers = sfxLocalAll(9, "paper"); // 0, 108
+  const stamps = sfxLocalAll(9, "stamp"); // 92, 176
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={9.3}>
+      <DeskBase />
+      <K4Rest />
+      <ClueBoard />
+      {CARDS.map((_, i) => {
+        const a = papers[i] ?? [0, 108][i];
+        const s = stamps[i] ?? [92, 176][i];
+        return <TheoryCard key={i} i={i} enter={progressAt(f, a - 2, 20)} type={progressAt(f, a + 4, 24)} stamp={progressAt(f, s - 7, 12)} />;
+      })}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat10Archive.tsx src/episodes/ep09/scenes/Beat10Archive.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat10Archive.tsx	2026-12-08 11:53:02
+++ src/episodes/ep09/scenes/Beat10Archive.tsx	2026-12-08 12:05:27
@@ -1,14 +1,72 @@
 import React from "react";
-import { DeskStage, Print, ArchiveShelves } from "../../../kit";
-import { BeatProps } from "../timeline";
+import { ARCHIVE_BOX, ArchiveShelves, clamp01, DeskStage, MarkerNote, PHOTO, Print, progressAt, RED, Sheet, slideIn, SLOW_CAMERA, Stamp, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
 import { DeskBase } from "./parts/DeskBase";
+import { loopPath } from "./parts/K4Band";
+import { ARCHIVE_LABEL, ARCHIVE_PRINT } from "./parts/Prints";
 
-const PRINT = { w: 852, h: 718, border: 26, bottom: 72, x: 96, y: 376, rot: 0.9 } as const;
+// Typed slip under the archive print (28 chars at 42 px ~ 706 px). Right edge 902.
+const SLIP = { x: 112, y: 1034, w: 790, h: 100, rot: -1.2 };
+const BX = ARCHIVE_BOX.x * 800;
+const BY = ARCHIVE_BOX.y * 620;
 
-/** Beat 10: PLACEHOLDER (Task 4 builds this beat). Folder and one resting print, with drift and push-in. */
-export const Beat10Archive: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
-  <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={10.2}>
-    <DeskBase />
-    <Print {...PRINT} pin={{ x: 426, y: 18 }} scene={<ArchiveShelves labels={false} drift={f / d} />} />
-  </DeskStage>
-);
+/**
+ * Beat 10 (slow camera). Hard reset to the clean folder (as Ep08 beat 10): the archive-shelves print
+ * slides in (paper cue 0);
+ * its built-in typed tag "SANBORN PAPERS" (42 px at this 1:1 slot) hangs from the one pulled-out box.
+ * On "two writers found the answer" the slip "2025 · FOUND, NOT DECIPHERED" slides in and types
+ * (typewriter cue 50), and on "in his archived papers" a red marker loop rings that box (no built-in
+ * ring on this piece). On "sealed" (drawer cue 214, its clunk peaks ~4 f in) the marker note "PAPERS
+ * SEALED" is written on the folder. NOT PUBLIC thuds onto the folder under it just after "buyer." (phrase
+ * end 301, stamp cue 303; 10 f dwell). Nobody is named. Caption keyword ARCHIVED PAPERS. No bed.
+ */
+export const Beat10Archive: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(10, "paper"); // 0
+  const tw = sfxLocal(10, "typewriter", 0, 50); // 50
+  const drawer = sfxLocal(10, "drawer", 0, 214); // 214
+  const stamp = sfxLocal(10, "stamp", 0, 303); // 303
+  const enter = progressAt(f, paper, 24);
+  const slipIn = progressAt(f, tw - 8, 10);
+  const s = slideIn(slipIn, "left");
+  const ring = progressAt(f, 100, 18); // "in his archived papers" ~ 98-129
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} {...SLOW_CAMERA} seed={10.6}>
+      <DeskBase />
+      <Print
+        {...ARCHIVE_PRINT}
+        enter={enter}
+        from="right"
+        pin={{ x: 426, y: 18 }}
+        label={ARCHIVE_LABEL}
+        scene={
+          <>
+            <ArchiveShelves drift={f / d} />
+            {ring > 0 ? (
+              <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }}>
+                <path
+                  d={loopPath(BX + 6, BY, 78, 74, 4)}
+                  pathLength={1}
+                  fill="none"
+                  stroke={RED}
+                  strokeWidth={8}
+                  strokeLinecap="round"
+                  strokeDasharray={`${clamp01(ring)} 2`}
+                  opacity={0.95}
+                />
+              </svg>
+            ) : null}
+          </>
+        }
+      />
+      {slipIn > 0 ? (
+        <Sheet {...SLIP} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
+          <Typed text="2025 · FOUND, NOT DECIPHERED" x={34} y={24} size={42} progress={progressAt(f, tw + 2, 40)} caret={f < tw + 46} />
+        </Sheet>
+      ) : null}
+      <MarkerNote text="PAPERS SEALED" x={150} y={1144} size={50} rot={-2} progress={progressAt(f, drawer, 20)} />
+      {/* on the manila under the note (reads full red, unlike over the dark print). ~470 px wide settled;
+          at dropScale 1.3 its right edge stays <= ~830, >= 20 px clear of x 950 */}
+      <Stamp x={520} y={1262} text="NOT PUBLIC" size={72} rot={-6} dropScale={1.3} progress={progressAt(f, stamp - 7, 12)} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat11Open.tsx src/episodes/ep09/scenes/Beat11Open.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/Beat11Open.tsx	2026-12-08 11:53:02
+++ src/episodes/ep09/scenes/Beat11Open.tsx	2026-12-08 12:00:32
@@ -1,14 +1,123 @@
 import React from "react";
-import { DeskStage, Print, CourtyardScreen } from "../../../kit";
-import { BeatProps } from "../timeline";
-import { DeskBase } from "./parts/DeskBase";
+import {
+  ArchiveShelves,
+  BerlinClock,
+  BuriedSpade,
+  CipherDesk,
+  CoffeeRing,
+  CourtyardScreen,
+  DeskStage,
+  easeInOutCubic,
+  Folder,
+  FountainPen,
+  lerp,
+  LetterTexture,
+  PHOTO,
+  Pin,
+  Print,
+  progressAt,
+  RED,
+  RedString,
+  rotPt,
+  seg,
+  Sheet,
+  slideIn,
+  SLOW_CAMERA,
+  Stamp,
+  TabLabel,
+  TombDoorway,
+  Typed,
+} from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { CASE_LABEL, FOLDER } from "./parts/DeskBase";
 
-const PRINT = { w: 852, h: 718, border: 26, bottom: 72, x: 96, y: 376, rot: 0.9 } as const;
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+const B = 16; // exhibit border
+// Every exhibit, small and label-free, in folder-body coords (990 x 1240). Image areas ~800:620.
+// Built-in tags are off (LetterTexture, ArchiveShelves): too small at this size.
+const EXHIBITS: (Box & { scene: React.ReactNode })[] = [
+  { x: 40, y: 50, w: 282, h: 226, rot: -2.5, scene: <CourtyardScreen drift={0.6} /> },
+  { x: 356, y: 40, w: 282, h: 226, rot: 1.8, scene: <LetterTexture labels={false} drift={0.5} /> },
+  { x: 668, y: 56, w: 282, h: 226, rot: -1.5, scene: <CipherDesk drift={1} /> },
+  { x: 50, y: 350, w: 282, h: 226, rot: 2, scene: <BuriedSpade drift={1} /> },
+  { x: 360, y: 342, w: 282, h: 226, rot: -1.8, scene: <TombDoorway drift={1} /> },
+  { x: 664, y: 356, w: 282, h: 226, rot: 2.4, scene: <LetterTexture labels={false} focus={1} drift={1} /> },
+  { x: 180, y: 650, w: 282, h: 226, rot: -2, scene: <BerlinClock drift={1} /> },
+  { x: 520, y: 644, w: 282, h: 226, rot: 1.6, scene: <ArchiveShelves labels={false} drift={1} /> },
+];
+// The status slip, bottom centre (22 chars ~ 528 px at 40 px; 33.6 px effective after the pull-back).
+const SLIP: Box = { x: 190, y: 960, w: 600, h: 130, rot: -1.4 };
+const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 18], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
+const PINS = EXHIBITS.map(pinOf);
+const SLIP_PIN = pinOf(SLIP);
+// One string snaking from the slip through every exhibit: slip -> archive -> clock -> spade -> courtyard
+// -> letters -> desk -> K4 close-up -> tomb.
+const CHAIN: [number, number][] = [SLIP_PIN, ...[7, 6, 3, 0, 1, 2, 5, 4].map((i) => PINS[i])];
 
-/** Beat 11: PLACEHOLDER (Task 4 builds this beat). Folder and one resting print, with drift and push-in. */
-export const Beat11Open: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
-  <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={11.6}>
-    <DeskBase />
-    <Print {...PRINT} pin={{ x: 426, y: 18 }} scene={<CourtyardScreen drift={f / d} />} />
-  </DeskStage>
-);
+// The slip centre in frame coords (the folder div is rotated about its own centre, tab included).
+const TAB_H = 74;
+const FOLDER_C: [number, number] = [FOLDER.x + FOLDER.w / 2, FOLDER.y - TAB_H + (FOLDER.h + TAB_H) / 2];
+const SLIP_C = rotPt([FOLDER.x + SLIP.x + SLIP.w / 2, FOLDER.y + SLIP.y + SLIP.h / 2], FOLDER_C, FOLDER.rot);
+// Camera (as Ep08 beat 11): open close on the slip (scale ZOOM, its centre at FOCUS; the typed line
+// stays inside x ~152..918), then pull back to the whole folder (scale 0.84 about (540, 950)) after
+// "Somebody knows what K4 says." (ends 57).
+const ZOOM = 1.45;
+const FOCUS: [number, number] = [535, 760];
+const END = { s: 0.84, o: [540, 950] as const };
+const PULL = { start: 60, frames: 34 };
+// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
+// pops in when the swing starts. The swing runs straight through 0.5 and never holds there.
+const SWING = 26;
+const SLAP = 1; // the shared folder clip peaks ~1 frame in (measured, RMS per frame)
+
+/**
+ * Beat 11. Close on the slip "K4 · ANSWER NOT PUBLIC" as it slides in (paper cue 0) under "Somebody
+ * knows what K4 says." Then the camera pulls back to the whole folder, every exhibit linked by red string
+ * (from the pin cue 73, "But no one..."). The cover swings shut during "publicly cracked" and slaps on
+ * the folder cue (142 = VO end, "it."); CASE OPEN thuds onto the cover on the stamp cue right after
+ * (145, +3), and the lamp flickers once. 19 f dwell. Slow camera. Keyword NO ONE. No bed.
+ */
+export const Beat11Open: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(11, "paper"); // 0
+  const pin = sfxLocal(11, "pin", 0, 73); // 73
+  const fold = sfxLocal(11, "folder", 0, 142); // 142
+  const stamp = sfxLocal(11, "stamp", 0, 145); // 145
+  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
+  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * SLIP_C; end: o + 0.84 (p - o)
+  const s = lerp(ZOOM, END.s, t);
+  const tx = lerp(FOCUS[0] - ZOOM * SLIP_C[0], END.o[0] * (1 - END.s), t);
+  const ty = lerp(FOCUS[1] - ZOOM * SLIP_C[1], END.o[1] * (1 - END.s), t);
+  const slipIn = progressAt(f, paper, 16);
+  const m = slideIn(slipIn, "bottom", 360);
+  const swingStart = fold + SLAP - SWING; // the cover lands on the slap (117 -> 143)
+  const string = progressAt(f, pin - 4, Math.max(8, swingStart - 6 - (pin - 4)));
+  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
+  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
+  const flick = stamp + 8;
+  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.6} flicker={flicker}>
+      <div style={{ position: "absolute", inset: 0, transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`, transformOrigin: "0 0" }}>
+        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
+        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
+          {EXHIBITS.map(({ scene, ...b }, i) => (
+            <Print key={i} {...b} border={B} scene={scene} />
+          ))}
+          {slipIn > 0 ? (
+            <Sheet {...SLIP} color={PHOTO} shadow={m.lift} transform={m.transform} opacity={m.opacity}>
+              <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
+              <Typed text="K4 · ANSWER NOT PUBLIC" x={36} y={44} size={40} caret={false} />
+            </Sheet>
+          ) : null}
+          {PINS.map(([x, y], i) => (
+            <Pin key={i} x={x} y={y} size={28} />
+          ))}
+          <Pin x={SLIP_PIN[0]} y={SLIP_PIN[1]} size={30} progress={progressAt(f, pin - 3, 5)} />
+          <RedString pts={CHAIN} sag={26} progress={string} />
+        </Folder>
+        <FountainPen />
+        <Stamp x={FOLDER.x + FOLDER.w / 2 - 40} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={112} rot={-8} dropScale={1.3} progress={stampP} />
+      </div>
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/parts/ClueBoard.tsx src/episodes/ep09/scenes/parts/ClueBoard.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/parts/ClueBoard.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/parts/ClueBoard.tsx	2026-12-08 12:03:27
@@ -0,0 +1,50 @@
+import React from "react";
+import { BerlinClock, MarkerNote, PHOTO, Pin, Print, RED, RedString, rotPt, Sheet, slideIn, SlideFrom, Typed } from "../../../../kit";
+import { CLOCK_LABEL, CLOCK_PRINT } from "./Prints";
+
+type Clue = { x: number; y: number; w: number; rot: number; word: string; year: string; from: SlideFrom };
+const SLIP_H = 140;
+/**
+ * The four clue slips in a 2 x 2 grid under the Berlin clock print, pinned in the order released and laid
+ * round the grid so the string never crosses a word: BERLIN (top left), CLOCK (top right), NORTHEAST
+ * (bottom right), EAST (bottom left). Row 1 overlaps the K4 print's foot so none of it shows between the
+ * slips. Typed words only; they are clues to K4's plaintext and are never placed in any ciphertext.
+ * Right edges <= 940 (no type past ~760).
+ */
+export const CLUES: Clue[] = [
+  { x: 84, y: 990, w: 436, rot: -1.4, word: "BERLIN", year: "CLUE · 2010", from: "left" },
+  { x: 500, y: 984, w: 440, rot: 1.1, word: "CLOCK", year: "CLUE · 2014", from: "right" },
+  { x: 520, y: 1146, w: 410, rot: -1.2, word: "NORTHEAST", year: "CLUE · 2020", from: "right" },
+  { x: 100, y: 1140, w: 400, rot: 1.0, word: "EAST", year: "CLUE · 2020", from: "left" },
+];
+const PIN_DX = 46; // pins near each slip's top-right corner, on the red bar
+/** Pin point of each slip in frame coords (rotated with the slip). */
+export const CLUE_PINS: [number, number][] = CLUES.map((c) => rotPt([c.x + c.w - PIN_DX, c.y + 16], [c.x + c.w / 2, c.y + SLIP_H / 2], c.rot));
+
+export type ClueState = { clock?: number; slips?: number[]; pins?: number[]; string?: number; note?: number; drift?: number };
+
+/**
+ * Beat 8-9 board: the Berlin world-clock print (slides in with `clock`), the four clue slips (`slips[i]`
+ * slides slip i in, `pins[i]` presses its pin), red string joining them in order (`string` 0..1) and the
+ * red marker note "WHAT DO THEY MEAN?" on the folder under them (`note`). Defaults: everything at rest.
+ */
+export const ClueBoard: React.FC<ClueState> = ({ clock = 1, slips = [1, 1, 1, 1], pins = [1, 1, 1, 1], string = 1, note = 1, drift = 1 }) => (
+  <>
+    <Print {...CLOCK_PRINT} enter={clock} from="right" pin={{ x: 430, y: 16 }} label={CLOCK_LABEL} scene={<BerlinClock drift={drift} />} />
+    {CLUES.map((c, i) => {
+      const e = slips[i] ?? 1;
+      if (e <= 0) return null;
+      const m = slideIn(e, c.from, 420);
+      return (
+        <Sheet key={c.word} x={c.x} y={c.y} w={c.w} h={SLIP_H} rot={c.rot} color={PHOTO} shadow={m.lift} transform={m.transform} opacity={m.opacity}>
+          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
+          <Typed text={c.year} x={30} y={26} size={32} caret={false} style={{ letterSpacing: 2 }} />
+          <Typed text={c.word} x={30} y={64} size={56} caret={false} />
+          <Pin x={c.w - PIN_DX} y={16} size={30} progress={pins[i] ?? 1} />
+        </Sheet>
+      );
+    })}
+    <RedString pts={CLUE_PINS} sag={22} progress={string} />
+    <MarkerNote text="WHAT DO THEY MEAN?" x={160} y={1284} size={50} rot={-2} progress={note} />
+  </>
+);
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/parts/K4Band.tsx src/episodes/ep09/scenes/parts/K4Band.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/parts/K4Band.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/parts/K4Band.tsx	2026-12-08 11:59:02
@@ -0,0 +1,65 @@
+import React from "react";
+import { clamp01, easeOutCubic, KRYPTOS_BANDS, LetterTexture, MARKER, PHOTO, RED } from "../../../../kit";
+
+/**
+ * Hand-drawn marker loop (overshoots its start like a real marker) as an SVG path in the caller's
+ * coords. Same shape idea as the kit MarkerCircle, but drawn inside a scene's viewBox and without
+ * multiply, so the red reads on the dark plate.
+ */
+export const loopPath = (cx: number, cy: number, rx: number, ry: number, seed = 1) => {
+  const n = 44;
+  const a0 = -Math.PI * 1.08;
+  const pts: [number, number][] = [];
+  for (let i = 0; i <= n; i++) {
+    const t = i / n;
+    const a = a0 + t * Math.PI * 2.2;
+    const k = 1 + 0.035 * Math.sin(3 * a + seed) - 0.05 * t;
+    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k * (1 + 0.05 * t)]);
+  }
+  return pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
+};
+
+/** A red marker word on a pale paper scrap (scene coords; 1:1 at the 800-wide image area, so >= 32 px). */
+export const Scrap: React.FC<{ x: number; y: number; text: string; rot: number; p: number; w?: number }> = ({ x, y, text, rot, p, w = 72 }) =>
+  p > 0 ? (
+    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.6 + 0.4 * easeOutCubic(p)})`} opacity={Math.min(1, p * 2)}>
+      <rect x={-w / 2} y={-27} width={w} height={54} fill={PHOTO} opacity={0.96} />
+      <text x={0} y={15} textAnchor="middle" fontFamily={MARKER} fontSize={42} fill={RED}>
+        {text}
+      </text>
+    </g>
+  ) : null;
+
+const K4 = KRYPTOS_BANDS[3];
+// K4 band in the 0 0 800 620 box: rows ~504..581, text x 120..780. The band sits low in the print, so
+// the loop is flat (ry 40: 502..590 at most, inside the 620 image) and wide (x ~114..790).
+const CY = K4.cy * 620;
+const CX = 452;
+
+/**
+ * Beat 7-8 K4 print scene: the kit LetterTexture (built-in brackets and tags off) with `focus` lifting
+ * the short fourth band; then a red marker "K4" scrap beside it (`tag`), a flat red loop drawn round
+ * the band (`ring`), and a "97" scrap on the loop's upper right (`num`). Never the real ciphertext.
+ */
+export const K4Band: React.FC<{ focus: number; tag: number; ring: number; num: number; drift?: number }> = ({ focus, tag, ring, num, drift = 0 }) => (
+  <>
+    <LetterTexture bands={0} focus={focus} labels={false} drift={drift} />
+    <svg viewBox="0 0 800 620" style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", overflow: "visible" }}>
+      <Scrap x={50} y={CY} text="K4" rot={-5} p={tag} />
+      {ring > 0 ? (
+        <path
+          d={loopPath(CX, CY, 340, 40, 2)}
+          pathLength={1}
+          fill="none"
+          stroke={RED}
+          strokeWidth={8}
+          strokeLinecap="round"
+          strokeLinejoin="round"
+          strokeDasharray={`${clamp01(ring)} 2`}
+          opacity={0.95}
+        />
+      ) : null}
+      <Scrap x={724} y={462} text="97" rot={6} p={num} w={76} />
+    </svg>
+  </>
+);
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/parts/Prints.tsx src/episodes/ep09/scenes/parts/Prints.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/parts/Prints.tsx	2026-12-08 11:53:02
+++ src/episodes/ep09/scenes/parts/Prints.tsx	2026-12-08 12:05:20
@@ -26,3 +26,22 @@
 export const SPADE_PRINT = { ...WIDE, x: 80, y: 352, rot: -1.2 } as const;
 // Tomb print is a little larger (872 x 520) so its edges fully hide the beat 5 slips beneath.
 export const TOMB_PRINT = { ...WIDE, w: 872, h: 520, x: 84, y: 840, rot: 1.0 } as const;
+
+/** Beat 7 K4 close-up (rests under beat 8). Same 800 x 620 image area as the letter print. */
+export const K4_PRINT = { ...SLOT, x: 94, y: 380, rot: -0.7 } as const;
+export const K4_LABEL = "EXHIBIT D · PASSAGE K4";
+
+/**
+ * Beat 8 Berlin clock: full width over the K4 print (image 808 x 542; the 800 x 620 scene slice-fills it,
+ * ~42 px cropped top and bottom, orbit model still in). The clue slips cover the K4 print's foot below it.
+ */
+export const CLOCK_PRINT = { w: 860, h: 640, border: 26, bottom: 72, x: 90, y: 346, rot: -1.2 } as const;
+export const CLOCK_LABEL = "EXHIBIT E · BERLIN CLOCK";
+
+/**
+ * Beat 10 archive shelves: a slightly shorter print (image 800 x 562; the scene slice-fills it at 1:1,
+ * ~29 px cropped top and bottom), leaving the folder below for the slip, the marker note and the stamp.
+ * The built-in "SANBORN PAPERS" tag stays 42 px (1:1) and inside the crop.
+ */
+export const ARCHIVE_PRINT = { ...SLOT, h: 660, x: 98, y: 356, rot: 0.9 } as const;
+export const ARCHIVE_LABEL = "EXHIBIT F · ARCHIVED PAPERS";
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/parts/TheoryCards.tsx src/episodes/ep09/scenes/parts/TheoryCards.tsx
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/scenes/parts/TheoryCards.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/parts/TheoryCards.tsx	2026-12-08 11:59:52
@@ -0,0 +1,33 @@
+import React from "react";
+import { IndexCard, Stamp } from "../../../../kit";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+/** The two theory cards (as Ep08 beat 10). Lines are questions: theories, not findings. */
+export const CARDS: { box: Box; title: string; line: string; from: "left" | "right" }[] = [
+  { box: { x: 74, y: 430, w: 842, h: 330, rot: -1.3 }, title: "THEORY 1 · A FINAL LOCATION", line: "A PLACE STILL TO BE FOUND?", from: "right" },
+  { box: { x: 84, y: 820, w: 832, h: 330, rot: 1.1 }, title: "THEORY 2 · A BERLIN STORY", line: "A TALE SET IN BERLIN?", from: "left" },
+];
+
+/**
+ * Card i: `enter` slides it in, `type` types it, `stamp` drops its UNPROVEN stamp (impact at 0.6).
+ * Stamp 64 px centred at card x 540: settled ~380 px wide; at dropScale 1.3 its right edge stays
+ * <= ~880 in frame coords (card x 74 / 84), >= 20 px clear of x 950.
+ */
+export const TheoryCard: React.FC<{ i: number; enter?: number; type?: number; stamp?: number }> = ({ i, enter = 1, type = 1, stamp = 1 }) => {
+  const c = CARDS[i];
+  return (
+    <IndexCard
+      {...c.box}
+      title={c.title}
+      titleSize={40}
+      lines={[c.line]}
+      size={38}
+      enter={enter}
+      typeProgress={type}
+      from={c.from}
+      pin={{ x: c.box.w - 56, y: 24 }}
+    >
+      <Stamp x={540} y={236} text="UNPROVEN" size={64} rot={-8} dropScale={1.3} progress={stamp} />
+    </IndexCard>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/timeline.ts src/episodes/ep09/timeline.ts
--- docs/superpowers/sdd-ep09/snap/base4/src/episodes/ep09/timeline.ts	2026-12-08 11:53:02
+++ src/episodes/ep09/timeline.ts	2026-12-08 12:00:41
@@ -132,7 +132,7 @@
   9: [["Some think K4 points", "to a [final location]."], ["Others think it tells", "a story about Berlin."]],
   10: [
     ["In 2025,"],
-    ["two writers [found the answer]", "in his archived papers,"],
+    ["two writers found the answer", "in his [archived papers],"],
     ["without cracking the code."],
     ["The papers were sealed,"],
     ["and the answer was sold", "to a private buyer."],
```
