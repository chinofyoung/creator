# Ep06 Task 3 review package (diff vs snap/base3; ep05 excluded)
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/Root.tsx	2026-12-08 09:35:21
+++ src/Root.tsx	2026-12-08 09:39:44
@@ -18,6 +18,8 @@
 import { timeline as ep04Timeline } from "./episodes/ep04/timeline";
 import { Ep05 } from "./episodes/ep05/Ep05";
 import { timeline as ep05Timeline } from "./episodes/ep05/timeline";
+import { Ep06 } from "./episodes/ep06/Ep06";
+import { timeline as ep06Timeline } from "./episodes/ep06/timeline";
 
 export const RemotionRoot: React.FC = () => (
   <>
@@ -72,6 +74,15 @@
       fps={ep05Timeline.fps}
       width={ep05Timeline.width}
       height={ep05Timeline.height}
+      defaultProps={{ guides: false }}
+    />
+    <Composition
+      id="Ep06"
+      component={Ep06}
+      durationInFrames={ep06Timeline.totalFrames}
+      fps={ep06Timeline.fps}
+      width={ep06Timeline.width}
+      height={ep06Timeline.height}
       defaultProps={{ guides: false }}
     />
   </>
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/Ep06.tsx src/episodes/ep06/Ep06.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/Ep06.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/Ep06.tsx	2026-12-08 09:37:40
@@ -0,0 +1,73 @@
+import React from "react";
+import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
+import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
+import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02BigEar } from "./scenes/Beat02BigEar";
+import { Beat03Ehman } from "./scenes/Beat03Ehman";
+import { Beat04Wow } from "./scenes/Beat04Wow";
+import { Beat05Duration } from "./scenes/Beat05Duration";
+import { Beat06Hydrogen } from "./scenes/Beat06Hydrogen";
+import { makePlaceholder } from "./scenes/parts/Placeholder";
+
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). Beats 7-11: Task 4. */
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02BigEar,
+  3: Beat03Ehman,
+  4: Beat04Wow,
+  5: Beat05Duration,
+  6: Beat06Hydrogen,
+  7: makePlaceholder(7, "SAGITTARIUS CHART + PIN"),
+  8: makePlaceholder(8, "3 SEARCH SLIPS · NO SIGNAL"),
+  9: makePlaceholder(9, "3 THEORY CARDS · UNPROVEN"),
+  10: makePlaceholder(10, "2024 STUDY · UNPROVEN"),
+  11: makePlaceholder(11, "EMPTY FIELD · CASE OPEN"),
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
+export type Ep06Props = { guides?: boolean };
+
+/** Still Unsolved Ep06, "The Wow! Signal": one scene per timeline beat, end card, voice, sfx, beds, captions. */
+export const Ep06: React.FC<Ep06Props> = ({ guides = false }) => {
+  const { beats, endCard, ambient } = timeline;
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
+      <AmbientTrack beds={ambient} fade={10} />
+
+      <CaptionTrack chunks={CAPTIONS} />
+      <SafeAreaGuide show={guides} />
+    </AbsoluteFill>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat01Hook.tsx src/episodes/ep06/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat01Hook.tsx	2026-12-08 09:38:04
@@ -0,0 +1,79 @@
+import React from "react";
+import {
+  BigEarNight,
+  CoffeeRing,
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
+ * Beat 1, the hook (Ep01-05 hook layout). Typed "STILL UNSOLVED · CASE 06" (typewriter), the stencil
+ * title "THE SIGNAL FROM SPACE" thuds in (first stamp cue), the Big Ear night print slides onto the
+ * folder with a paper clip (paper cue), and the UNSOLVED stamp lands on the second stamp cue.
+ * Static bed under this beat. Slow camera.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(1, "typewriter"); // 3
+  const thud = sfxLocal(1, "stamp", 0); // 24
+  const paper = sfxLocal(1, "paper"); // 67
+  const unsolved = sfxLocal(1, "stamp", 1); // 189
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
+            <Typed size={36} lh={1.4} lines={["BIG EAR · 15 AUG 1977"]} />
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
+          scene={<BigEarNight drift={f / d} />}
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
+        <Typed text="STILL UNSOLVED · CASE 06" size={34} color={MANILA} progress={typed} style={{ letterSpacing: 6, fontFamily: TYPE, opacity: 0.85 }} />
+      </div>
+      <StencilTitle lines={["THE SIGNAL", { text: "FROM SPACE", size: 116 }]} x={70} y={252} size={110} progress={title} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat02BigEar.tsx src/episodes/ep06/scenes/Beat02BigEar.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat02BigEar.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat02BigEar.tsx	2026-12-08 09:38:04
@@ -0,0 +1,36 @@
+import React from "react";
+import { BigEarField, BigEarNight, DeskStage, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
+import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+
+// The hook's night print, resting in the folder from the cut so it never reads empty.
+const NIGHT = { x: 90, y: 420, w: 680, h: 520, rot: 2.4, border: 24 };
+const PR = { ...BIG_PRINT, rot: -1 };
+const CARD = { x: 130, y: 1172, w: 700, h: 120, rot: -1.6 };
+
+/**
+ * Beat 2: the folder tab types "CASE NO. 1977-08 · BIG EAR" (first typewriter cue) over the resting
+ * night print. The Big Ear field print (reflector field and tilted lattice wall) slides in (paper cue)
+ * as "Big Ear" is spoken. A typed card, "BIG EAR · OHIO STATE UNIV.", types on the second typewriter cue.
+ */
+export const Beat02BigEar: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const [tw1, tw2] = sfxLocalAll(2, "typewriter"); // 3, 52
+  const paper = sfxLocal(2, "paper"); // 27
+  const tab = progressAt(f, tw1, 36);
+  const enter = progressAt(f, paper - 3, 24);
+  const cardIn = progressAt(f, tw2 - 12, 12);
+  const cardType = progressAt(f, tw2, 34);
+  const c = slideIn(cardIn, "left");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={1.6}>
+      <DeskBase tab={tab} />
+      <Print {...NIGHT} scene={<BigEarNight drift={0.5} />} />
+      <Print {...PR} enter={enter} from="right" pin={{ x: 466, y: 18 }} label="EXHIBIT A · BIG EAR, OHIO" scene={<BigEarField drift={f / d} />} />
+      {cardIn > 0 ? (
+        <Sheet {...CARD} color={PHOTO} shadow={c.lift} transform={c.transform} opacity={c.opacity}>
+          <Typed text="BIG EAR · OHIO STATE UNIV." x={36} y={34} size={44} progress={cardType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat03Ehman.tsx src/episodes/ep06/scenes/Beat03Ehman.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat03Ehman.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat03Ehman.tsx	2026-12-08 09:38:04
@@ -0,0 +1,32 @@
+import React from "react";
+import { DeskStage, PHOTO, PrintoutStack, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+
+const PR = { ...BIG_PRINT, rot: 1.2 };
+const TAG = { x: 200, y: 1168, w: 700, h: 130, rot: 2 };
+
+/**
+ * Beat 3: the print of the fanfold printout stack under the desk lamp slides in (paper cue) with the
+ * dot-matrix printer burst under it. As "volunteer astronomer Jerry Ehman" is spoken, a tag slip types
+ * "J. EHMAN / VOLUNTEER ASTRONOMER" (typewriter cue). Name only: no portrait, no figure.
+ */
+export const Beat03Ehman: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(3, "paper"); // 0
+  const tw = sfxLocal(3, "typewriter"); // 34
+  const enter = progressAt(f, paper, 24);
+  const tagIn = progressAt(f, tw - 12, 12);
+  const tagType = progressAt(f, tw, 40);
+  const t = slideIn(tagIn, "right");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={2.3}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="left" pin={{ x: 466, y: 18 }} label="EXHIBIT B · PRINTOUTS, AUG 1977" scene={<PrintoutStack drift={f / d} />} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed lines={["J. EHMAN", "VOLUNTEER ASTRONOMER"]} x={34} y={14} size={40} lh={1.25} progress={tagType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat04Wow.tsx src/episodes/ep06/scenes/Beat04Wow.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat04Wow.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat04Wow.tsx	2026-12-08 09:38:22
@@ -0,0 +1,35 @@
+import React from "react";
+import { DeskStage, easeInOutCubic, Print, progressAt, WowPrintout } from "../../../kit";
+import { BeatProps, chunkLocal, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+/**
+ * Close-up printout slot, bigger than BIG_PRINT so the signature visual fills the folder. Image area
+ * 948 x 742 (1.278, vs the scene's 1.290: `slice` crops ~5 px a side). Rightmost printout character
+ * (col 11, 40 px in the viewBox) ends near x 902 at rest, inside the x 950 safe line.
+ */
+const PR = { x: 40, y: 410, w: 1000, h: 840, rot: -0.8, border: 26, bottom: 72 };
+
+/**
+ * Beat 4, the signature visual: the close-up printout card slides in (paper cue) with "6EQUJ5" running
+ * down one column, readable from the start. On "he circled it" the red loop draws round the column over
+ * the radio tone; on the spoken "Wow!" the red "Wow!" is written beside it (pin cue = pen tap).
+ * Both marks are WowPrintout's own built-in red pen (no kit MarkerCircle stacked on it). Caption keyword WOW!.
+ */
+export const Beat04Wow: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(4, "paper"); // 0
+  const tone = sfxLocal(4, "tone"); // 66
+  const pen = sfxLocal(4, "pin"); // 142, on "Wow!"
+  const circledAt = chunkLocal(4, 1); // "he circled it" pill, 69
+  const enter = progressAt(f, paper, 24);
+  // the loop starts with the "he circled it" pill (just after the tone swells) and closes in ~1.2 s
+  const circle = easeInOutCubic(progressAt(f, Math.max(tone, circledAt) + 2, 36));
+  // "Wow!" is written in the pause before the word and finishes on it (pen tap)
+  const note = easeInOutCubic(progressAt(f, pen - 14, 16));
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 560, cy: 820 }} seed={3.7}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="right" pin={{ x: 500, y: 18 }} label="EXHIBIT C · PRINTOUT, 15 AUG 1977" scene={<WowPrintout circle={circle} note={note} />} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat05Duration.tsx src/episodes/ep06/scenes/Beat05Duration.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat05Duration.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat05Duration.tsx	2026-12-08 09:49:51
@@ -0,0 +1,43 @@
+import React from "react";
+import { DeskStage, easeInOutCubic, PHOTO, Pin, Print, progressAt, RED, rotPt, Sheet, SkySweep, slideIn, Typed, WowPrintout } from "../../../kit";
+import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { SWEEP_LABEL, SWEEP_PRINT } from "./parts/Sweep";
+
+// beat 4's marked printout, resting in the folder from the cut until the sweep print covers it
+const REST = { x: 70, y: 560, w: 880, h: 700, rot: -1.6, border: 24 };
+const CARD = { x: 130, y: 384, w: 780, h: 140, rot: -1.4 };
+
+/**
+ * Beat 5: a typed card slides in (first paper cue) and types "DURATION · 72 SECONDS" (typewriter cue)
+ * as "seventy-two seconds" is spoken (the SkySweep diagram has no "72 s" text, so the card carries it).
+ * On "exactly as long as Big Ear could watch" the sky-sweep diagram print slides in (second paper cue)
+ * and is pinned (pin cue); the source then drifts through Big Ear's fixed beam and the inset trace
+ * draws its rise and fall over the rest of the line. Beat 4's marked printout rests underneath until then. Static bed under this beat.
+ */
+export const Beat05Duration: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const [paper1, paper2] = sfxLocalAll(5, "paper"); // 0, 72
+  const tw = sfxLocal(5, "typewriter"); // 3
+  const pin = sfxLocal(5, "pin"); // 96
+  const cardIn = progressAt(f, paper1, 14);
+  const cardType = progressAt(f, tw, 40);
+  const enter = progressAt(f, paper2 - 3, 22);
+  const sweep = 0.06 + 0.9 * easeInOutCubic(progressAt(f, pin, d - pin - 6));
+  const c = slideIn(cardIn, "left");
+  const pr = SWEEP_PRINT;
+  const [px, py] = rotPt([pr.x + pr.w / 2, pr.y + 18], [pr.x + pr.w / 2, pr.y + pr.h / 2], pr.rot);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={4.4}>
+      <DeskBase />
+      {enter < 1 ? <Print {...REST} scene={<WowPrintout />} /> : null}
+      <Print {...SWEEP_PRINT} enter={enter} from="right" label={SWEEP_LABEL} scene={<SkySweep sweep={sweep} drift={f / d} />} />
+      {enter >= 1 ? <Pin x={px} y={py} progress={progressAt(f, pin - 3, 4)} /> : null}
+      {cardIn > 0 ? (
+        <Sheet {...CARD} color={PHOTO} shadow={c.lift} transform={c.transform} opacity={c.opacity}>
+          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 12, background: RED, opacity: 0.8 }} />
+          <Typed text="DURATION · 72 SECONDS" x={36} y={42} size={50} progress={cardType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat06Hydrogen.tsx src/episodes/ep06/scenes/Beat06Hydrogen.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/Beat06Hydrogen.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/Beat06Hydrogen.tsx	2026-12-08 09:38:56
@@ -0,0 +1,41 @@
+import React from "react";
+import { DeskStage, MarkerNote, PHOTO, Pin, Print, progressAt, RED, Sheet, SkySweep, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { SWEEP_LABEL, SWEEP_PRINT } from "./parts/Sweep";
+
+const CARD = { x: 100, y: 640, w: 840, h: 340, rot: 1.6 };
+const L1 = "1420 MHz";
+const L2 = "HYDROGEN LINE";
+
+/**
+ * Beat 6: over the resting sky-sweep print, a frequency card slides in (paper cue) and types
+ * "1420 MHz" then "HYDROGEN LINE" (typewriter cue), finishing before "hydrogen" is spoken. On "a channel
+ * some scientists thought..." the card is pinned (pin cue) and the red marker note "WHY HERE?" is
+ * written under it. Caption keyword HYDROGEN. Static bed under this beat.
+ */
+export const Beat06Hydrogen: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(6, "paper"); // 0
+  const tw = sfxLocal(6, "typewriter"); // 3
+  const pin = sfxLocal(6, "pin"); // 86
+  const cardIn = progressAt(f, paper, 14);
+  const t1 = progressAt(f, tw, 18);
+  const t2 = progressAt(f, tw + 20, 26);
+  const note = progressAt(f, pin + 2, 22);
+  const c = slideIn(cardIn, "right");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.2}>
+      <DeskBase />
+      <Print {...SWEEP_PRINT} label={SWEEP_LABEL} scene={<SkySweep sweep={0.96} drift={0.5 + f / d / 2} />} />
+      {cardIn > 0 ? (
+        <Sheet {...CARD} color={PHOTO} shadow={c.lift} transform={c.transform} opacity={c.opacity}>
+          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 14, background: RED, opacity: 0.8 }} />
+          <Typed text={L1} x={44} y={50} size={120} progress={t1} caret={t2 <= 0} style={{ letterSpacing: 2 }} />
+          <Typed text={L2} x={50} y={226} size={60} progress={t2} />
+          <Pin x={420} y={34} size={34} progress={progressAt(f, pin - 3, 4)} />
+        </Sheet>
+      ) : null}
+      <MarkerNote text="WHY HERE?" x={330} y={1010} size={96} rot={-6} progress={note} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/parts/DeskBase.tsx src/episodes/ep06/scenes/parts/DeskBase.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/parts/DeskBase.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/parts/DeskBase.tsx	2026-12-08 09:37:28
@@ -0,0 +1,28 @@
+import React from "react";
+import { CoffeeRing, Folder, FountainPen, TabLabel } from "../../../../kit";
+
+export const CASE_LABEL = "CASE NO. 1977-08 · BIG EAR";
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
+
+/**
+ * Full-size evidence print slot (frame coords). Image area 880 x 682 = 800:620, so the scene anchors
+ * (WOW_COLUMN, SKY_SWEEP, ...) map exactly via printPoint. Label margin 72.
+ */
+export const BIG_PRINT = { x: 74, y: 372, w: 932, h: 780, border: 26, bottom: 72 } as const;
+
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/parts/Placeholder.tsx src/episodes/ep06/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/parts/Placeholder.tsx	2026-12-08 09:37:28
@@ -0,0 +1,24 @@
+import React from "react";
+import { DeskStage, MARKER, RED, Sheet, Typed } from "../../../../kit";
+import { BeatProps } from "../../timeline";
+import { DeskBase } from "./DeskBase";
+
+/**
+ * Stand-in for beats Task 4 still has to build (7-11): the desk, the folder and a typed note.
+ * Replace by creating scenes/BeatNN*.tsx and swapping it into SCENES in Ep06.tsx.
+ */
+export const makePlaceholder = (n: number, what: string): React.FC<BeatProps> => {
+  const P: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
+    <DeskStage frame={f} duration={d} seed={n} lamp={{ cx: 540, cy: 900 }}>
+      <DeskBase />
+      <Sheet x={140} y={520} w={760} h={420} rot={-2}>
+        <Typed lines={[`BEAT ${String(n).padStart(2, "0")} · TO BUILD`, what]} x={40} y={50} size={40} lh={1.5} />
+        <div style={{ position: "absolute", left: 40, top: 230, fontFamily: MARKER, fontSize: 64, color: RED, transform: "rotate(-6deg)" }}>
+          PLACEHOLDER
+        </div>
+      </Sheet>
+    </DeskStage>
+  );
+  P.displayName = `Beat${n}Placeholder`;
+  return P;
+};
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/parts/Sweep.tsx src/episodes/ep06/scenes/parts/Sweep.tsx
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/scenes/parts/Sweep.tsx	1970-01-01 08:00:00
+++ src/episodes/ep06/scenes/parts/Sweep.tsx	2026-12-08 09:38:56
@@ -0,0 +1,3 @@
+/** The beat 5 sky-sweep print slot, resting under beat 6's frequency card. Image area 808 x 622 (1.299). */
+export const SWEEP_PRINT = { x: 110, y: 560, w: 860, h: 720, rot: 1.2, border: 26, bottom: 72 } as const;
+export const SWEEP_LABEL = "EXHIBIT D · BEAM SWEEP";
diff -ruN -x l docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/timeline.ts src/episodes/ep06/timeline.ts
--- docs/superpowers/sdd-ep06/snap/base3/src/episodes/ep06/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep06/timeline.ts	2026-12-08 09:37:21
@@ -0,0 +1,138 @@
+import raw from "../../../episodes/ep06-wow-signal/timeline.json";
+import { AmbientBed, CaptionChunk, SfxCue, timeCaptionChunks } from "../../kit";
+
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
+/** Frame source of truth: episodes/ep06-wow-signal/timeline.json (sfx frames are absolute). 1969 frames. */
+export const timeline = raw as Timeline;
+
+export const beat = (n: number): Beat => {
+  const b = timeline.beats.find((x) => x.n === n);
+  if (!b) throw new Error(`timeline.json has no beat ${n}`);
+  return b;
+};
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
+ * ep06 printer 2.00, tone 2.18, static 4.40 (bed).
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
+  "ep06/sfx/printer.wav": 60,
+  "ep06/sfx/tone.wav": 66,
+  "ep06/sfx/static.wav": 132,
+};
+
+/**
+ * Voiced segments of each VO clip, in seconds from the clip start. Measured with
+ *   ffmpeg -i public/ep06/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
+ * No clip has leading or trailing silence above 0.15 s, so each last segment ends at the clip length.
+ * RE-MEASURE if any VO clip is regenerated.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [[0, 1.544], [1.94, 4.91], [5.406, 7.085]],
+  2: [[0, 1.297], [1.682, 4.773]],
+  3: [[0, 0.86], [1.124, 5.049]],
+  4: [[0, 2.099], [2.308, 4.251], [4.747, 5.494]],
+  5: [[0, 2.005], [2.394, 5.947]],
+  6: [[0, 2.447], [2.842, 5.706]],
+  7: [[0, 2.885]],
+  8: [[0, 3.066], [3.627, 4.851]],
+  9: [[0, 1.616], [2.109, 3.62], [4.083, 6.079]],
+  10: [[0, 3.431], [3.994, 5.376]],
+  11: [[0, 1.27], [1.863, 4.372]],
+};
+
+/**
+ * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
+ * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
+ * Beats 7-11 keywords are provisional (Task 4 builds those scenes).
+ */
+export const CAPTION_CHUNKS: Record<number, string[][]> = {
+  1: [["In 1977,"], ["a radio telescope caught", "a [signal] from deep space."], ["It has never been heard again."]],
+  2: [["It came from [Big Ear],"], ["a radio telescope", "run by Ohio State University."]],
+  3: [["Days later,"], ["volunteer astronomer [Jerry Ehman]", "was checking the computer printouts."]],
+  4: [["He spotted a burst so strong,"], ["he circled it", "and wrote one word:"], ["[Wow!]"]],
+  5: [["It lasted [seventy-two seconds],"], ["exactly as long as Big Ear", "could watch one spot in the sky."]],
+  6: [["And it sat right at", "the frequency of [hydrogen],"], ["a channel some scientists", "thought aliens might use."]],
+  7: [["It seemed to come from", "the direction of [Sagittarius]."]],
+  8: [["Astronomers listened to that spot", "again and again."], ["It [never came back]."]],
+  9: [["Was it [interference] from Earth?"], ["Something natural in space?"], ["Or a message", "from someone out there?"]],
+  10: [["One recent study suggests", "a flare from a [hydrogen cloud]."], ["But no one has proven it."]],
+  11: [["Big Ear is gone now."], ["But the Wow! signal", "has [never been explained]."]],
+};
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
--- docs/superpowers/sdd-ep06/snap/base3/package.json	2026-12-08 09:35:21
+++ package.json	2026-12-08 09:39:44
@@ -19,6 +19,7 @@
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
     "stills:ep04": "node scripts/render_beat_stills.mjs ep04",
     "stills:ep05": "node scripts/render_beat_stills.mjs ep05",
+    "stills:ep06": "node scripts/render_beat_stills.mjs ep06",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-mary-celeste.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-roanoke.mp4 --codec=h264",
     "render:ep03": "remotion render src/index.ts Ep03 out/ep03-voynich.mp4 --codec=h264",
