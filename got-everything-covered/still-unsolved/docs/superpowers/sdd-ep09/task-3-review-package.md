# Ep09 Task 3 review package (other episodes excluded; Root.tsx may include Ep08/Ep10/KitSheetEp10 lines — only Ep09 is this task)
## package.json diff
```diff
--- docs/superpowers/sdd-ep09/snap/base3/package.json	2026-12-08 11:12:09
+++ package.json	2026-12-08 11:32:12
@@ -17,6 +17,7 @@
     "still:kit07": "remotion still src/index.ts KitSheetEp07 docs/screenshots/kit-sheet-ep07.png",
     "still:kit08": "remotion still src/index.ts KitSheetEp08 docs/screenshots/kit-sheet-ep08.png",
     "still:kit09": "remotion still src/index.ts KitSheetEp09 docs/screenshots/kit-sheet-ep09.png",
+    "still:kit10": "remotion still src/index.ts KitSheetEp10 docs/screenshots/kit-sheet-ep10.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
@@ -25,12 +26,15 @@
     "stills:ep06": "node scripts/render_beat_stills.mjs ep06",
     "stills:ep07": "node scripts/render_beat_stills.mjs ep07",
     "stills:ep08": "node scripts/render_beat_stills.mjs ep08",
+    "stills:ep09": "node scripts/render_beat_stills.mjs ep09",
+    "stills:ep10": "node scripts/render_beat_stills.mjs ep10",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-mary-celeste.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-roanoke.mp4 --codec=h264",
     "render:ep03": "remotion render src/index.ts Ep03 out/ep03-voynich.mp4 --codec=h264",
     "render:ep04": "remotion render src/index.ts Ep04 out/ep04-flannan-isles.mp4 --codec=h264",
     "render:ep05": "remotion render src/index.ts Ep05 out/ep05-db-cooper.mp4 --codec=h264",
-    "render:ep06": "remotion render src/index.ts Ep06 out/ep06-wow-signal.mp4 --codec=h264"
+    "render:ep06": "remotion render src/index.ts Ep06 out/ep06-wow-signal.mp4 --codec=h264",
+    "render:ep07": "remotion render src/index.ts Ep07 out/ep07-amelia-earhart.mp4 --codec=h264"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",
```
## src diff
```diff
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/Root.tsx	2026-12-08 11:12:09
+++ src/Root.tsx	2026-12-08 11:32:12
@@ -25,13 +25,19 @@
 import { timeline as ep07Timeline } from "./episodes/ep07/timeline";
 import { Ep08 } from "./episodes/ep08/Ep08";
 import { timeline as ep08Timeline } from "./episodes/ep08/timeline";
+import { Ep09 } from "./episodes/ep09/Ep09";
+import { timeline as ep09Timeline } from "./episodes/ep09/timeline";
+import { Ep10 } from "./episodes/ep10/Ep10";
+import { timeline as ep10Timeline } from "./episodes/ep10/timeline";
 import { KitSheetEp08, KIT08_W, KIT08_H } from "./KitSheetEp08";
 import { KitSheetEp09, KIT09_W, KIT09_H } from "./KitSheetEp09";
+import { KitSheetEp10, KIT10_W, KIT10_H } from "./KitSheetEp10";
 
 export const RemotionRoot: React.FC = () => (
   <>
     <Still id="KitSheetEp08" component={KitSheetEp08} width={KIT08_W} height={KIT08_H} />
     <Still id="KitSheetEp09" component={KitSheetEp09} width={KIT09_W} height={KIT09_H} />
+    <Still id="KitSheetEp10" component={KitSheetEp10} width={KIT10_W} height={KIT10_H} />
     <Still id="NoirHook" component={NoirHook} width={1080} height={1920} />
     <Still id="NoirBeat" component={NoirBeat} width={1080} height={1920} />
     <Still id="KitSheet" component={KitSheet} width={KIT_W} height={KIT_H} />
@@ -111,6 +117,24 @@
       fps={ep08Timeline.fps}
       width={ep08Timeline.width}
       height={ep08Timeline.height}
+      defaultProps={{ guides: false }}
+    />
+    <Composition
+      id="Ep09"
+      component={Ep09}
+      durationInFrames={ep09Timeline.totalFrames}
+      fps={ep09Timeline.fps}
+      width={ep09Timeline.width}
+      height={ep09Timeline.height}
+      defaultProps={{ guides: false }}
+    />
+    <Composition
+      id="Ep10"
+      component={Ep10}
+      durationInFrames={ep10Timeline.totalFrames}
+      fps={ep10Timeline.fps}
+      width={ep10Timeline.width}
+      height={ep10Timeline.height}
       defaultProps={{ guides: false }}
     />
   </>
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/Ep09.tsx src/episodes/ep09/Ep09.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/Ep09.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/Ep09.tsx	2026-12-08 11:15:50
@@ -0,0 +1,78 @@
+import React from "react";
+import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
+import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
+import { AMBIENT, BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Kryptos } from "./scenes/Beat02Kryptos";
+import { Beat03Letters } from "./scenes/Beat03Letters";
+import { Beat04Codes } from "./scenes/Beat04Codes";
+import { Beat05Solved } from "./scenes/Beat05Solved";
+import { Beat06Messages } from "./scenes/Beat06Messages";
+import { Beat07Fourth } from "./scenes/Beat07Fourth";
+import { Beat08Clues } from "./scenes/Beat08Clues";
+import { Beat09Theories } from "./scenes/Beat09Theories";
+import { Beat10Archive } from "./scenes/Beat10Archive";
+import { Beat11Open } from "./scenes/Beat11Open";
+
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Kryptos,
+  3: Beat03Letters,
+  4: Beat04Codes,
+  5: Beat05Solved,
+  6: Beat06Messages,
+  7: Beat07Fourth,
+  8: Beat08Clues,
+  9: Beat09Theories,
+  10: Beat10Archive,
+  11: Beat11Open,
+};
+
+/** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
+const SceneHost: React.FC<{ Scene: React.FC<BeatProps>; durationInFrames: number }> = ({ Scene, durationInFrames }) => {
+  const frame = useCurrentFrame();
+  return <Scene beatFrame={frame} durationInFrames={durationInFrames} />;
+};
+
+const ENDSTING = "shared/sfx/endsting.wav";
+const lengthOf = (file: string) => SFX_LEN[file];
+
+export type Ep09Props = { guides?: boolean };
+
+/** Still Unsolved Ep09, "Kryptos": one scene per timeline beat, end card, voice, sfx, beds, captions. */
+export const Ep09: React.FC<Ep09Props> = ({ guides = false }) => {
+  const { beats, endCard } = timeline;
+  const sting = endCard.sfx.find((s) => s.file === ENDSTING);
+  const oneShots = [...beats.flatMap((b) => b.sfx), ...endCard.sfx.filter((s) => s !== sting)];
+  return (
+    <AbsoluteFill style={{ backgroundColor: INK }}>
+      {beats.map((b) => (
+        <Sequence key={b.n} from={b.startFrame} durationInFrames={b.durationInFrames} name={`Beat ${b.n}`}>
+          <SceneHost Scene={SCENES[b.n]} durationInFrames={b.durationInFrames} />
+        </Sequence>
+      ))}
+      <Sequence from={endCard.startFrame} durationInFrames={endCard.durationInFrames} name="End card">
+        <EndCard
+          durationInFrames={endCard.durationInFrames}
+          sting={sting ? { file: sting.file, at: sting.atFrame - endCard.startFrame, volume: sting.volume } : false}
+        />
+      </Sequence>
+
+      <VoiceTrack
+        clips={beats.map((b) => ({
+          file: b.vo,
+          startFrame: b.voStartFrame,
+          lengthFrames: voEndFrame(b) - b.voStartFrame,
+          sectionEnd: b.startFrame + b.durationInFrames,
+        }))}
+      />
+      <SfxTrack cues={oneShots} lengthOf={lengthOf} sectionEnd={sectionEnd} />
+      {/* courtyard bed on beats 1-3 merged into one continuous bed (see mergeBeds) */}
+      <AmbientTrack beds={AMBIENT} fade={10} />
+
+      <CaptionTrack chunks={CAPTIONS} />
+      <SafeAreaGuide show={guides} />
+    </AbsoluteFill>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat01Hook.tsx src/episodes/ep09/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat01Hook.tsx	2026-12-08 11:16:53
@@ -0,0 +1,80 @@
+import React from "react";
+import {
+  CoffeeRing,
+  CourtyardScreen,
+  DeskStage,
+  Folder,
+  FountainPen,
+  MANILA,
+  Pin,
+  Print,
+  progressAt,
+  Sheet,
+  SLOW_CAMERA,
+  Stamp,
+  StencilTitle,
+  TYPE,
+  Typed,
+} from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+
+const LAMP = { cx: 540, cy: 1000 };
+
+/**
+ * Beat 1, the hook (Ep01-07 hook layout). Typed "STILL UNSOLVED · CASE 09" (typewriter), the stencil
+ * title "THE CODE / NO ONE HAS BROKEN" thuds in (first stamp cue), the courtyard print (S-curved
+ * lettered screen beside the pool) slides onto the folder with a paper clip (paper cue), and the
+ * UNSOLVED stamp lands on the second stamp cue (212), just after "publicly cracked." (phrase end 210).
+ * Courtyard bed under beats 1-3 (one continuous bed). Slow camera.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(1, "typewriter"); // 3
+  const thud = sfxLocal(1, "stamp", 0); // 24
+  const paper = sfxLocal(1, "paper"); // 69
+  const unsolved = sfxLocal(1, "stamp", 1); // 212, just after "publicly cracked."
+  const typed = progressAt(f, tw, 30);
+  // StencilTitle: line 1 lands at progress ~0.455 of a 24-frame window -> on the thud
+  const title = progressAt(f, thud - 11, 24);
+  const print = progressAt(f, paper - 3, 30);
+  // Stamp impact is at progress 0.6 of a 12-frame window
+  const stamp = progressAt(f, unsolved - 7, 12);
+  return (
+    <DeskStage frame={f} duration={d} lamp={LAMP} {...SLOW_CAMERA} seed={0.7}>
+      <CoffeeRing x={905} y={1690} r={95} opacity={0.45} />
+      <Folder x={46} y={628} w={990} h={972} rot={-1.6} tabX={40} tabW={640}>
+        {/* typed report sheet under the photo (pre-typed) */}
+        <Sheet x={56} y={40} w={860} h={880} rot={1.4}>
+          <div style={{ position: "absolute", left: 54, top: 606 }}>
+            <Typed size={36} lh={1.4} lines={["LANGLEY, VA · NOV 1990"]} />
+          </div>
+          <div style={{ position: "absolute", left: 50, right: 50, top: 592, height: 2, background: "rgba(18,20,23,0.25)" }} />
+        </Sheet>
+        <Print
+          x={70}
+          y={18}
+          w={820}
+          h={580}
+          rot={-2.2}
+          border={24}
+          enter={print}
+          from="right"
+          clip={{ x: 42 }}
+          scene={<CourtyardScreen drift={f / d} />}
+        />
+        <Stamp x={520} y={548} rot={-9} text="UNSOLVED" size={96} progress={stamp} dropScale={1.3} />
+      </Folder>
+      <FountainPen />
+      <CoffeeRing x={140} y={1560} r={70} opacity={0.32} />
+
+      {/* typed series line + stencil title on the desk above the file */}
+      <div style={{ position: "absolute", left: 70, top: 200, display: "flex", alignItems: "center", gap: 18 }}>
+        {/* a small red push pin as the bullet (red = pins only) */}
+        <div style={{ position: "relative", width: 22, height: 22 }}>
+          <Pin x={11} y={11} size={22} progress={progressAt(f, tw - 3, 8)} />
+        </div>
+        <Typed text="STILL UNSOLVED · CASE 09" size={34} color={MANILA} progress={typed} style={{ letterSpacing: 6, fontFamily: TYPE, opacity: 0.85 }} />
+      </div>
+      <StencilTitle lines={["THE CODE", { text: "NO ONE HAS BROKEN", size: 96 }]} x={70} y={252} size={110} progress={title} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat02Kryptos.tsx src/episodes/ep09/scenes/Beat02Kryptos.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat02Kryptos.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat02Kryptos.tsx	2026-12-08 11:17:07
@@ -0,0 +1,37 @@
+import React from "react";
+import { CourtyardScreen, DeskStage, PHOTO, Pin, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { COURTYARD_LABEL, COURTYARD_PRINT } from "./parts/Prints";
+
+// Typed ID card under the courtyard print, clear of its exhibit label (print bottom ~1090).
+const CARD = { x: 96, y: 1132, w: 830, h: 132, rot: -1.2 };
+
+/**
+ * Beat 2: the folder tab types "CASE NO. 1990-11 · KRYPTOS" (typewriter cue 3) over the courtyard
+ * print, now pinned in the folder as Exhibit A (it carries over from the hook). Under "Artist Jim
+ * Sanborn unveiled it in 1990" an ID card slides up (paper cue 56) and types
+ * "KRYPTOS · J. SANBORN · LANGLEY, VA" (second typewriter cue 52). Sanborn appears only as a typed name.
+ * Caption keyword KRYPTOS. Courtyard bed continues from beat 1.
+ */
+export const Beat02Kryptos: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(2, "typewriter", 0); // 3
+  const tw2 = sfxLocal(2, "typewriter", 1, 52); // 52
+  const paper = sfxLocal(2, "paper", 0, 56); // 56
+  const tab = progressAt(f, tw, 36);
+  const cardIn = progressAt(f, tw2 - 8, 10);
+  const cardType = progressAt(f, tw2 + 2, 42);
+  const c = slideIn(cardIn, "bottom", 420);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={1.6}>
+      <DeskBase tab={tab} />
+      <Print {...COURTYARD_PRINT} pin={{ x: 426, y: 18 }} label={COURTYARD_LABEL} scene={<CourtyardScreen drift={0.5 + (0.5 * f) / d} />} />
+      {cardIn > 0 ? (
+        <Sheet {...CARD} color={PHOTO} shadow={c.lift} transform={c.transform} opacity={c.opacity}>
+          <Typed text="KRYPTOS · J. SANBORN · LANGLEY, VA" x={34} y={40} size={40} progress={cardType} />
+          <Pin x={CARD.w - 46} y={20} size={30} progress={progressAt(f, paper - 2, 4)} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat03Letters.tsx src/episodes/ep09/scenes/Beat03Letters.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat03Letters.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat03Letters.tsx	2026-12-08 11:17:39
@@ -0,0 +1,44 @@
+import React from "react";
+import { CourtyardScreen, DeskStage, easeInOutCubic, Print, progressAt } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { LetterBands } from "./parts/LetterBands";
+import { COURTYARD_LABEL, COURTYARD_PRINT, LETTERS_LABEL, LETTERS_PRINT } from "./parts/Prints";
+
+/** Beat-local start of each red bracket, from the two pen-tap cues (91, 118): pairs 13 frames apart. */
+const bracketStarts = (pins: number[]) => {
+  const a = pins[0] ?? 91;
+  const b = pins[1] ?? 118;
+  return [a - 3, a + 10, b - 3, b + 10]; // 88, 101, 115, 128
+};
+const BRACKET_DRAW = 11;
+
+/**
+ * Beat 3: the close-up letter print (abstract seeded letter texture, never the real ciphertext) slides
+ * in over the courtyard print (paper cue 0) and is fully visible by ~24, under "Its copper screen is cut
+ * with hundreds of letters". Then, on "hiding four secret messages" (voiced from 91), four red marker
+ * brackets draw down the left edge one by one (88/101/115/128, 11 f each, on the pen taps 91 and 118);
+ * each band's red "K1".."K4" tag pops in only once its bracket is complete. Last tag is up by 144,
+ * before the beat ends (156). Caption keyword FOUR. Courtyard bed continues (one bed, beats 1-3).
+ */
+export const Beat03Letters: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const pins = sfxLocalAll(3, "pin");
+  const enter = progressAt(f, 0, 24);
+  const starts = bracketStarts(pins);
+  const brackets = starts.map((s) => easeInOutCubic(progressAt(f, s, BRACKET_DRAW)));
+  const tags = starts.map((s) => progressAt(f, s + BRACKET_DRAW, 5));
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={2.3}>
+      <DeskBase />
+      {enter < 1 ? <Print {...COURTYARD_PRINT} label={COURTYARD_LABEL} scene={<CourtyardScreen drift={1} />} /> : null}
+      <Print
+        {...LETTERS_PRINT}
+        enter={enter}
+        from="right"
+        pin={{ x: 426, y: 18 }}
+        label={LETTERS_LABEL}
+        scene={<LetterBands brackets={brackets} tags={tags} drift={f / d} />}
+      />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat04Codes.tsx src/episodes/ep09/scenes/Beat04Codes.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat04Codes.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat04Codes.tsx	2026-12-08 11:17:56
@@ -0,0 +1,36 @@
+import React from "react";
+import { CipherDesk, DeskStage, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { LetterBands } from "./parts/LetterBands";
+import { DESK_LABEL, DESK_PRINT, LETTERS_LABEL, LETTERS_PRINT } from "./parts/Prints";
+
+const TAG = { x: 112, y: 1150, w: 780, h: 100, rot: -1.4 };
+const ALL = [1, 1, 1, 1];
+
+/**
+ * Beat 4: the cipher desk print (two cipher wheels, pencils and graph paper under a lamp; no people)
+ * slides in over the resting, fully bracketed letter print (paper cue 0). A tag slip slides in and
+ * types "CODES DESIGNED WITH CIA HELP" (typewriter cue 60) under "a veteran CIA code expert". The
+ * expert is never named. Caption keyword CIA. No bed.
+ */
+export const Beat04Codes: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(4, "paper"); // 0
+  const tw = sfxLocal(4, "typewriter", 0, 60); // 60
+  const enter = progressAt(f, paper, 24);
+  const tagIn = progressAt(f, tw - 8, 10);
+  const tagType = progressAt(f, tw + 2, 38);
+  const t = slideIn(tagIn, "left");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 560, cy: 860 }} seed={3.7}>
+      <DeskBase />
+      {enter < 1 ? <Print {...LETTERS_PRINT} label={LETTERS_LABEL} scene={<LetterBands brackets={ALL} drift={1} />} /> : null}
+      <Print {...DESK_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={DESK_LABEL} scene={<CipherDesk drift={(0.6 * f) / d} />} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="CODES DESIGNED WITH CIA HELP" x={34} y={24} size={42} progress={tagType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat05Solved.tsx src/episodes/ep09/scenes/Beat05Solved.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat05Solved.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat05Solved.tsx	2026-12-08 11:17:39
@@ -0,0 +1,30 @@
+import React from "react";
+import { CipherDesk, DeskStage, Print, progressAt } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { PassageSlip, SLIPS } from "./parts/PassageSlips";
+import { DESK_LABEL, DESK_PRINT } from "./parts/Prints";
+
+/**
+ * Beat 5: the cipher desk print rests. Three passage slips "K1", "K2", "K3" slide in one by one, each
+ * in place one frame before its pin (pin cues 3/12/21) under "By 1999". Just after "the first three."
+ * (phrase end 113 local) the three SOLVED stamps land as a rapid triple on the stamp cues 114/116/118,
+ * each at its own height and tilt so all three read. 10-14 f dwell before the cut (beat is 128 f).
+ * Caption keyword CRACKED. No bed.
+ */
+export const Beat05Solved: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const pins = sfxLocalAll(5, "pin"); // 3, 12, 21
+  const stamps = sfxLocalAll(5, "stamp"); // 114, 116, 118
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={4.4}>
+      <DeskBase />
+      <Print {...DESK_PRINT} pin={{ x: 426, y: 18 }} label={DESK_LABEL} scene={<CipherDesk drift={0.6 + (0.4 * f) / d} />} />
+      {SLIPS.map((s, i) => {
+        const p = pins[i] ?? 3 + 9 * i;
+        const st = stamps[i] ?? 114 + 2 * i;
+        // impact at progress 0.6 of the 12-frame window = the stamp cue
+        return <PassageSlip key={s.k} s={s} enter={progressAt(f, p - 9, 8)} pin={progressAt(f, p - 3, 4)} stamp={progressAt(f, st - 7, 12)} />;
+      })}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat06Messages.tsx src/episodes/ep09/scenes/Beat06Messages.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat06Messages.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat06Messages.tsx	2026-12-08 11:23:02
@@ -0,0 +1,54 @@
+import React from "react";
+import { BuriedSpade, CipherDesk, DeskStage, PHOTO, Print, progressAt, Sheet, slideIn, TombDoorway, Typed } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { PassageSlip, SLIPS } from "./parts/PassageSlips";
+import { DESK_LABEL, DESK_PRINT, SPADE_PRINT, TOMB_PRINT } from "./parts/Prints";
+
+// Typed tags. K2's sits on the spade print's upper-left sky (clear of the spade at x ~ 0.54);
+// K3's on the tomb print's upper-right wall (clear of the door at x 0.42-0.6 and the candle low-left).
+const TAG_K2 = { x: 112, y: 398, w: 390, h: 92, rot: -2.6 };
+const TAG_K3 = { x: 440, y: 884, w: 470, h: 92, rot: -2.4 };
+
+/**
+ * Beat 6: the cipher desk print and the three stamped passage slips rest. On "One hints at something
+ * buried nearby" the spade print (a spade upright in a lawn) slides in over the top half (paper cue 0) and
+ * its tag types "K2 · BURIED?" (typewriter cue 30). On "Another retells the opening of King Tut's tomb"
+ * the tomb print (a sealed doorway lit by one candle) slides in over the bottom half (paper cue 87) and its
+ * tag types "K3 · TUT'S TOMB" (typewriter cue 118). No plaintext is quoted. Caption keyword BURIED.
+ */
+export const Beat06Messages: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const papers = sfxLocalAll(6, "paper"); // 0, 87
+  const tws = sfxLocalAll(6, "typewriter"); // 30, 118
+  const p1 = papers[0] ?? 0;
+  const p2 = papers[1] ?? 87;
+  const t1 = tws[0] ?? 30;
+  const t2 = tws[1] ?? 118;
+  const spade = progressAt(f, p1, 22);
+  const tomb = progressAt(f, p2, 22);
+  const tag1 = progressAt(f, t1 - 8, 10);
+  const tag2 = progressAt(f, t2 - 8, 10);
+  const a = slideIn(tag1, "left", 360);
+  const b = slideIn(tag2, "right", 360);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.2}>
+      <DeskBase />
+      <Print {...DESK_PRINT} pin={{ x: 426, y: 18 }} label={DESK_LABEL} scene={<CipherDesk drift={1} />} />
+      {SLIPS.map((s) => (
+        <PassageSlip key={s.k} s={s} />
+      ))}
+      <Print {...SPADE_PRINT} enter={spade} from="left" pin={{ x: 430, y: 16 }} scene={<BuriedSpade drift={f / d} />} />
+      {tag1 > 0 ? (
+        <Sheet {...TAG_K2} color={PHOTO} shadow={a.lift} transform={a.transform} opacity={a.opacity}>
+          <Typed text="K2 · BURIED?" x={30} y={22} size={44} progress={progressAt(f, t1 + 2, 24)} />
+        </Sheet>
+      ) : null}
+      <Print {...TOMB_PRINT} enter={tomb} from="right" pin={{ x: 430, y: 16 }} scene={<TombDoorway drift={progressAt(f, p2, d - p2)} />} />
+      {tag2 > 0 ? (
+        <Sheet {...TAG_K3} color={PHOTO} shadow={b.lift} transform={b.transform} opacity={b.opacity}>
+          <Typed text="K3 · TUT'S TOMB" x={30} y={22} size={44} progress={progressAt(f, t2 + 2, 28)} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat07Fourth.tsx src/episodes/ep09/scenes/Beat07Fourth.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat07Fourth.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat07Fourth.tsx	2026-12-08 11:18:06
@@ -0,0 +1,14 @@
+import React from "react";
+import { DeskStage, Print, LetterTexture } from "../../../kit";
+import { BeatProps } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+const PRINT = { w: 852, h: 718, border: 26, bottom: 72, x: 96, y: 376, rot: 0.9 } as const;
+
+/** Beat 7: PLACEHOLDER (Task 4 builds this beat). Folder and one resting print, with drift and push-in. */
+export const Beat07Fourth: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
+  <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.4}>
+    <DeskBase />
+    <Print {...PRINT} pin={{ x: 426, y: 18 }} scene={<LetterTexture labels={false} focus={1} drift={f / d} />} />
+  </DeskStage>
+);
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat08Clues.tsx src/episodes/ep09/scenes/Beat08Clues.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat08Clues.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat08Clues.tsx	2026-12-08 11:18:06
@@ -0,0 +1,14 @@
+import React from "react";
+import { DeskStage, Print, BerlinClock } from "../../../kit";
+import { BeatProps } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+const PRINT = { w: 852, h: 718, border: 26, bottom: 72, x: 96, y: 376, rot: 0.9 } as const;
+
+/** Beat 8: PLACEHOLDER (Task 4 builds this beat). Folder and one resting print, with drift and push-in. */
+export const Beat08Clues: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
+  <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.1}>
+    <DeskBase />
+    <Print {...PRINT} pin={{ x: 426, y: 18 }} scene={<BerlinClock drift={f / d} />} />
+  </DeskStage>
+);
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat09Theories.tsx src/episodes/ep09/scenes/Beat09Theories.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat09Theories.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat09Theories.tsx	2026-12-08 11:18:06
@@ -0,0 +1,14 @@
+import React from "react";
+import { DeskStage, Print, CourtyardScreen } from "../../../kit";
+import { BeatProps } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+const PRINT = { w: 852, h: 718, border: 26, bottom: 72, x: 96, y: 376, rot: 0.9 } as const;
+
+/** Beat 9: PLACEHOLDER (Task 4 builds this beat). Folder and one resting print, with drift and push-in. */
+export const Beat09Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
+  <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={9.3}>
+    <DeskBase />
+    <Print {...PRINT} pin={{ x: 426, y: 18 }} scene={<CourtyardScreen drift={f / d} />} />
+  </DeskStage>
+);
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat10Archive.tsx src/episodes/ep09/scenes/Beat10Archive.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat10Archive.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat10Archive.tsx	2026-12-08 11:18:06
@@ -0,0 +1,14 @@
+import React from "react";
+import { DeskStage, Print, ArchiveShelves } from "../../../kit";
+import { BeatProps } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+const PRINT = { w: 852, h: 718, border: 26, bottom: 72, x: 96, y: 376, rot: 0.9 } as const;
+
+/** Beat 10: PLACEHOLDER (Task 4 builds this beat). Folder and one resting print, with drift and push-in. */
+export const Beat10Archive: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
+  <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={10.2}>
+    <DeskBase />
+    <Print {...PRINT} pin={{ x: 426, y: 18 }} scene={<ArchiveShelves labels={false} drift={f / d} />} />
+  </DeskStage>
+);
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat11Open.tsx src/episodes/ep09/scenes/Beat11Open.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/Beat11Open.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/Beat11Open.tsx	2026-12-08 11:18:06
@@ -0,0 +1,14 @@
+import React from "react";
+import { DeskStage, Print, CourtyardScreen } from "../../../kit";
+import { BeatProps } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+const PRINT = { w: 852, h: 718, border: 26, bottom: 72, x: 96, y: 376, rot: 0.9 } as const;
+
+/** Beat 11: PLACEHOLDER (Task 4 builds this beat). Folder and one resting print, with drift and push-in. */
+export const Beat11Open: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
+  <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={11.6}>
+    <DeskBase />
+    <Print {...PRINT} pin={{ x: 426, y: 18 }} scene={<CourtyardScreen drift={f / d} />} />
+  </DeskStage>
+);
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/parts/DeskBase.tsx src/episodes/ep09/scenes/parts/DeskBase.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/parts/DeskBase.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/parts/DeskBase.tsx	2026-12-08 11:15:50
@@ -0,0 +1,21 @@
+import React from "react";
+import { CoffeeRing, Folder, FountainPen, TabLabel } from "../../../../kit";
+
+export const CASE_LABEL = "CASE NO. 1990-11 · KRYPTOS";
+
+/** The open case folder every evidence beat (2-11) is laid out on. Body top-left (46, 330). Wider tab for the longer label. */
+export const FOLDER = { x: 46, y: 330, w: 990, h: 1240, rot: -1.2, tabX: 40, tabW: 720 } as const;
+
+/**
+ * Desk props + the open case folder with its typed tab label. `tab` 0..1 types the label
+ * (beat 2 types it; later beats pass 1). Children render inside the folder body (folder coords).
+ */
+export const DeskBase: React.FC<{ tab?: number; pen?: boolean; children?: React.ReactNode }> = ({ tab = 1, pen = true, children }) => (
+  <>
+    <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
+    <Folder {...FOLDER} label={<TabLabel text={CASE_LABEL} size={32} progress={tab} />}>
+      {children}
+    </Folder>
+    {pen ? <FountainPen /> : null}
+  </>
+);
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/parts/LetterBands.tsx src/episodes/ep09/scenes/parts/LetterBands.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/parts/LetterBands.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/parts/LetterBands.tsx	2026-12-08 11:16:25
@@ -0,0 +1,41 @@
+import React from "react";
+import { clamp01, easeOutCubic, KRYPTOS_BANDS, LetterTexture, MARKER, PHOTO, RED } from "../../../../kit";
+
+/**
+ * Beat 3/4 letter print scene: the kit LetterTexture (pale built-in brackets and tags OFF) with four
+ * red marker brackets drawn over it in the same 0 0 800 620 box, one per KRYPTOS_BANDS band.
+ * `brackets[i]` 0..1 draws bracket i (down the left edge, then the foot flick). `tags[i]` 0..1 pops in its
+ * "K1".."K4" marker tag (40 px on a paper scrap, >= 32 px at the 800-wide image area); a tag never
+ * shows before its bracket is complete (default: shown once the bracket is complete).
+ * Red stroke is drawn without multiply so it reads on the dark plate.
+ */
+export const LetterBands: React.FC<{ brackets: number[]; tags?: number[]; drift?: number }> = ({ brackets, tags, drift = 0 }) => (
+  <>
+    <LetterTexture bands={0} labels={false} drift={drift} />
+    <svg viewBox="0 0 800 620" style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", overflow: "visible" }}>
+      {KRYPTOS_BANDS.map((b, i) => {
+        const p = clamp01(brackets[i] ?? 0);
+        if (p <= 0) return null;
+        const y0 = b.y0 * 620 + 5;
+        const y1 = b.y1 * 620 - 5;
+        const cy = b.cy * 620;
+        // marker bracket: top flick in, slight bow down the spine, foot flick out
+        const d = `M116,${y0 + 2} C108,${y0 - 1} 100,${y0} 98,${y0 + 6} C95,${cy - 4} 101,${cy + 4} 97,${y1 - 6} C99,${y1} 108,${y1 + 1} 117,${y1 - 2}`;
+        const tag = p >= 1 ? clamp01(tags ? tags[i] ?? 1 : 1) : 0;
+        return (
+          <g key={i}>
+            <path d={d} pathLength={1} fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" strokeDasharray={`${p} 2`} opacity={0.95} />
+            {tag > 0 ? (
+              <g transform={`translate(48 ${cy}) rotate(${-6 + 3 * i}) scale(${0.6 + 0.4 * easeOutCubic(tag)})`} opacity={Math.min(1, tag * 2)}>
+                <rect x={-36} y={-26} width={72} height={52} fill={PHOTO} opacity={0.96} />
+                <text x={0} y={14} textAnchor="middle" fontFamily={MARKER} fontSize={40} fill={RED}>
+                  {`K${i + 1}`}
+                </text>
+              </g>
+            ) : null}
+          </g>
+        );
+      })}
+    </svg>
+  </>
+);
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/parts/PassageSlips.tsx src/episodes/ep09/scenes/parts/PassageSlips.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/parts/PassageSlips.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/parts/PassageSlips.tsx	2026-12-08 11:21:08
@@ -0,0 +1,33 @@
+import React from "react";
+import { PHOTO, Pin, RED, Sheet, slideIn, SlideFrom, Stamp, Typed } from "../../../../kit";
+
+export const SLIP_W = 270;
+export const SLIP_H = 250;
+type Slip = { x: number; y: number; rot: number; k: string; from: SlideFrom; stamp: { x: number; y: number; rot: number } };
+
+/**
+ * Three passage slips "K1", "K2", "K3" in a row under the cipher desk print's exhibit label (frame coords).
+ * Each SOLVED stamp sits at a different height and tilt so the rapid triple reads as three hits.
+ * Stamp 44 px is ~214 px wide settled; at dropScale 1.3 its half-width is ~140, so the rightmost
+ * stamp (centre x ~ 610 + 150 = 760) spans to ~900 at the top of its drop: >= 20 px clear of x 950.
+ */
+export const SLIPS: Slip[] = [
+  { x: 92, y: 1094, rot: -2.2, k: "K1", from: "left", stamp: { x: 132, y: 194, rot: -11 } },
+  { x: 356, y: 1082, rot: 1.4, k: "K2", from: "bottom", stamp: { x: 140, y: 210, rot: -4 } },
+  { x: 610, y: 1098, rot: -1.0, k: "K3", from: "right", stamp: { x: 150, y: 188, rot: -13 } },
+];
+
+/** One pinned passage slip. `enter` slides it in, `pin` presses its pin, `stamp` drops its SOLVED stamp. */
+export const PassageSlip: React.FC<{ s: Slip; enter?: number; pin?: number; stamp?: number }> = ({ s, enter = 1, pin = 1, stamp = 1 }) => {
+  if (enter <= 0) return null;
+  const m = slideIn(enter, s.from, 420);
+  return (
+    <Sheet x={s.x} y={s.y} w={SLIP_W} h={SLIP_H} rot={s.rot} color={PHOTO} shadow={m.lift} transform={m.transform} opacity={m.opacity}>
+      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
+      <Typed text="PASSAGE" x={30} y={36} size={32} caret={false} style={{ letterSpacing: 3 }} />
+      <Typed text={s.k} x={30} y={66} size={88} caret={false} />
+      <Pin x={SLIP_W / 2 + 40} y={22} size={30} progress={pin} />
+      <Stamp x={s.stamp.x} y={s.stamp.y} text="SOLVED" size={44} rot={s.stamp.rot} dropScale={1.3} progress={stamp} />
+    </Sheet>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/parts/Prints.tsx src/episodes/ep09/scenes/parts/Prints.tsx
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/scenes/parts/Prints.tsx	1970-01-01 08:00:00
+++ src/episodes/ep09/scenes/parts/Prints.tsx	2026-12-08 11:21:31
@@ -0,0 +1,27 @@
+/**
+ * Evidence print slots (frame coords). Each image area is exactly 800 x 620 (w - 2*26 = 800,
+ * h - 26 - 72 = 620), so the kryptos-* anchors (fractions of 800 x 620) map 1:1 via printPoint and
+ * overlays drawn in a 0 0 800 620 viewBox line up with the art.
+ */
+const SLOT = { w: 852, h: 718, border: 26, bottom: 72 } as const;
+
+/** Beats 2-3 courtyard screen print (rests under the letter print as it slides in). */
+export const COURTYARD_PRINT = { ...SLOT, x: 92, y: 372, rot: -1.0 } as const;
+export const COURTYARD_LABEL = "EXHIBIT A · KRYPTOS, LANGLEY";
+
+/** Beat 3 letter-texture close-up (rests under beat 4). */
+export const LETTERS_PRINT = { ...SLOT, x: 100, y: 384, rot: 0.8 } as const;
+export const LETTERS_LABEL = "EXHIBIT B · THE CUT LETTERS";
+
+/** Beat 4 cipher desk (rests under beats 5-6). */
+export const DESK_PRINT = { ...SLOT, x: 88, y: 364, rot: -1.1 } as const;
+export const DESK_LABEL = "EXHIBIT C · CODE DESIGN";
+
+/**
+ * Beat 6 letterbox prints: image area ~808 x 448 (border 26, no label strip); the 800 x 620 scenes
+ * slice-fill it (about 86 px cropped top and bottom). Stacked, the two cover the resting desk print
+ * and slips once both have landed. Spade top, tomb below.
+ */
+const WIDE = { w: 860, h: 500, border: 26 } as const;
+export const SPADE_PRINT = { ...WIDE, x: 80, y: 352, rot: -1.2 } as const;
+export const TOMB_PRINT = { ...WIDE, x: 96, y: 842, rot: 1.0 } as const;
diff -ruN -x l docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/timeline.ts src/episodes/ep09/timeline.ts
--- docs/superpowers/sdd-ep09/snap/base3/src/episodes/ep09/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep09/timeline.ts	2026-12-08 11:15:42
@@ -0,0 +1,166 @@
+import raw from "../../../episodes/ep09-kryptos/timeline.json";
+import { AmbientBed, CaptionChunk, SfxCue, timeCaptionChunks } from "../../kit";
+
+export type Sfx = SfxCue;
+export type Beat = {
+  n: number;
+  caption: string;
+  vo: string;
+  voDurationSec: number;
+  startFrame: number;
+  durationInFrames: number;
+  voStartFrame: number;
+  sfx: Sfx[];
+};
+export type Timeline = {
+  fps: number;
+  width: number;
+  height: number;
+  totalFrames: number;
+  beats: Beat[];
+  endCard: { startFrame: number; durationInFrames: number; sfx: Sfx[] };
+  ambient: AmbientBed[];
+};
+
+/**
+ * Frame source of truth: episodes/ep09-kryptos/timeline.json (sfx frames are absolute).
+ * 2063 frames (68.8 s); the Ep09 cap is relaxed by controller ruling to 2070.
+ */
+export const timeline = raw as Timeline;
+
+export const beat = (n: number): Beat => {
+  const b = timeline.beats.find((x) => x.n === n);
+  if (!b) throw new Error(`timeline.json has no beat ${n}`);
+  return b;
+};
+
+/**
+ * Ambient beds with back-to-back entries of the same file merged into one bed, so a loop that spans
+ * several beats plays as ONE continuous AmbientTrack (no restart or fade dip at the beat cuts).
+ * Ep09: the courtyard bed on beats 1-3 (0-222, 222-378, 378-534) becomes a single 0-534 bed; the
+ * beat 7 and beat 9 courtyard beds stay separate (not contiguous).
+ */
+export const mergeBeds = (beds: AmbientBed[]): AmbientBed[] => {
+  const out: AmbientBed[] = [];
+  for (const b of beds) {
+    const prev = [...out].reverse().find((p) => p.file === b.file);
+    if (prev && prev.startFrame + prev.durationInFrames === b.startFrame && prev.volume === b.volume && prev.loop === b.loop) {
+      prev.durationInFrames += b.durationInFrames;
+    } else {
+      out.push({ ...b });
+    }
+  }
+  return out;
+};
+export const AMBIENT: AmbientBed[] = mergeBeds(timeline.ambient);
+
+/** Last frame (exclusive, absolute) of a beat's voice clip. */
+export const voEndFrame = (b: Beat) => b.voStartFrame + Math.ceil(b.voDurationSec * timeline.fps);
+
+/** Beat-local frames of every sfx in beat n whose file name contains `name`, in order. */
+export const sfxLocalAll = (n: number, name: string): number[] => {
+  const b = beat(n);
+  return b.sfx.filter((s) => s.file.includes(name)).map((s) => s.atFrame - b.startFrame);
+};
+
+/** Beat-local frame of the i-th (default first) sfx in beat n whose file contains `name`. */
+export const sfxLocal = (n: number, name: string, i = 0, fallback = 0): number => sfxLocalAll(n, name)[i] ?? fallback;
+
+/** Beat-local frame where the voice clip starts. */
+export const voLocal = (n: number) => beat(n).voStartFrame - beat(n).startFrame;
+
+/** End (exclusive, absolute) of the beat or end card that contains absolute frame `at`. */
+export const sectionEnd = (at: number) => {
+  const b = timeline.beats.find((x) => at >= x.startFrame && at < x.startFrame + x.durationInFrames);
+  if (b) return b.startFrame + b.durationInFrames;
+  return timeline.totalFrames;
+};
+
+/**
+ * Clip lengths in frames (ceil(sec * 30)), measured with ffprobe:
+ * endsting 2.48 s, folder 0.48, paper 0.53, pin 0.40, roomtone 7.40, stamp 0.60, typewriter 1.48,
+ * ep09 courtyard 4.40 (bed), tumbler 1.94, drawer 1.48.
+ * SfxTrack caps and fades any one-shot that would run past its beat.
+ */
+export const SFX_LEN: Record<string, number> = {
+  "shared/sfx/endsting.wav": 75,
+  "shared/sfx/folder.wav": 15,
+  "shared/sfx/paper.wav": 16,
+  "shared/sfx/pin.wav": 12,
+  "shared/sfx/roomtone.wav": 222,
+  "shared/sfx/stamp.wav": 18,
+  "shared/sfx/typewriter.wav": 45,
+  "ep09/sfx/courtyard.wav": 132,
+  "ep09/sfx/tumbler.wav": 59,
+  "ep09/sfx/drawer.wav": 45,
+};
+
+/**
+ * Voiced segments of each VO clip, in seconds from the clip start. Measured with
+ *   ffmpeg -i public/ep09/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
+ * Clip 07 has 0.19 s of trailing silence (last segment ends 4.205); every other last segment ends at
+ * the clip length. RE-MEASURE if any VO clip is regenerated.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [[0, 3.648], [4.261, 6.744]],
+  2: [[0, 1.353], [1.737, 4.921]],
+  3: [[0, 2.668], [3.043, 4.926]],
+  4: [[0, 3.528]],
+  5: [[0, 1.446], [1.712, 3.814]],
+  6: [[0, 2.288], [2.9, 5.557]],
+  7: [[0, 0.861], [1.172, 2.831], [3.147, 4.205]],
+  8: [[0, 0.895], [1.076, 2.62], [3.164, 3.738], [4.292, 4.771], [5.238, 5.984], [6.529, 7.031]],
+  9: [[0, 2.986], [3.615, 5.833]],
+  10: [[0, 1.283], [1.576, 4.31], [4.702, 5.893], [6.473, 7.747], [7.94, 10.079]],
+  11: [[0, 1.908], [2.452, 3.322], [3.472, 4.791]],
+};
+
+/**
+ * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
+ * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
+ */
+export const CAPTION_CHUNKS: Record<number, string[][]> = {
+  1: [["At CIA headquarters stands", "a sculpture covered in code."], ["One part has never", "been [publicly cracked]."]],
+  2: [["It's called [Kryptos]."], ["Artist Jim Sanborn", "unveiled it in 1990."]],
+  3: [["Its copper screen is cut", "with hundreds of letters,"], ["hiding [four] secret messages."]],
+  4: [["He built the codes", "with help from a veteran", "[CIA] code expert."]],
+  5: [["By 1999,"], ["code breakers had [cracked]", "the first three."]],
+  6: [["One hints at", "something [buried] nearby."], ["Another retells the opening", "of King Tut's tomb."]],
+  7: [["But the [fourth],"], ["just ninety-seven characters,"], ["refused to break."]],
+  8: [["Over the years,"], ["Sanborn released [clues]:"], ["Berlin."], ["Clock."], ["Northeast."], ["East."]],
+  9: [["Some think K4 points", "to a [final location]."], ["Others think it tells", "a story about Berlin."]],
+  10: [
+    ["In 2025,"],
+    ["two writers [found the answer]", "in his archived papers,"],
+    ["without cracking the code."],
+    ["The papers were sealed,"],
+    ["and the answer was sold", "to a private buyer."],
+  ],
+  11: [["Somebody knows what K4 says."], ["But [no one] has ever"], ["publicly cracked it."]],
+};
+
+/** Every caption chunk of the episode, absolute frames (validated against the script captions). */
+export const CAPTIONS: CaptionChunk[] = timeline.beats.flatMap((b) =>
+  timeCaptionChunks({
+    voStart: b.voStartFrame,
+    voEnd: voEndFrame(b),
+    fps: timeline.fps,
+    segments: VO_SEGMENTS[b.n],
+    chunks: CAPTION_CHUNKS[b.n],
+    caption: b.caption,
+    limit: b.startFrame + b.durationInFrames,
+  }),
+);
+
+/** Beat-local frame where caption chunk i of beat n appears (handy for syncing scene cues to words). */
+export const chunkLocal = (n: number, i: number): number => {
+  const b = beat(n);
+  const mine = CAPTIONS.filter((c) => c.start >= b.startFrame && c.start < b.startFrame + b.durationInFrames);
+  return (mine[Math.min(i, mine.length - 1)]?.start ?? b.startFrame) - b.startFrame;
+};
+
+export type BeatProps = {
+  /** Beat-local frame (0 = first frame of this beat). */
+  beatFrame: number;
+  durationInFrames: number;
+};
```
