# Ep03 Task 3 review package (diff vs snap/base3; excludes concurrent src/episodes/ep02)
diff -ruN -x ep02 -x longform docs/superpowers/sdd-ep03/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/Root.tsx	2026-12-08 02:14:53
+++ src/Root.tsx	2026-12-08 02:20:35
@@ -9,6 +9,8 @@
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 import { Ep02 } from "./episodes/ep02/Ep02";
 import { timeline as ep02Timeline } from "./episodes/ep02/timeline";
+import { Ep03 } from "./episodes/ep03/Ep03";
+import { timeline as ep03Timeline } from "./episodes/ep03/timeline";
 
 export const RemotionRoot: React.FC = () => (
   <>
@@ -33,6 +35,15 @@
       fps={ep02Timeline.fps}
       width={ep02Timeline.width}
       height={ep02Timeline.height}
+      defaultProps={{ guides: false }}
+    />
+    <Composition
+      id="Ep03"
+      component={Ep03}
+      durationInFrames={ep03Timeline.totalFrames}
+      fps={ep03Timeline.fps}
+      width={ep03Timeline.width}
+      height={ep03Timeline.height}
       defaultProps={{ guides: false }}
     />
   </>
diff -ruN -x ep02 -x longform docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/Ep03.tsx src/episodes/ep03/Ep03.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/Ep03.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/Ep03.tsx	2026-12-08 02:18:43
@@ -0,0 +1,73 @@
+import React from "react";
+import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
+import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
+import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Voynich } from "./scenes/Beat02Voynich";
+import { Beat03Dated } from "./scenes/Beat03Dated";
+import { Beat04Alphabet } from "./scenes/Beat04Alphabet";
+import { Beat05Drawings } from "./scenes/Beat05Drawings";
+import { Beat06Emperor } from "./scenes/Beat06Emperor";
+import { makePlaceholder } from "./scenes/parts/Placeholder";
+
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). Task 4 replaces 7-11. */
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Voynich,
+  3: Beat03Dated,
+  4: Beat04Alphabet,
+  5: Beat05Drawings,
+  6: Beat06Emperor,
+  7: makePlaceholder(7, "CODEBREAKERS · FAILED"),
+  8: makePlaceholder(8, "GLYPH FREQUENCIES"),
+  9: makePlaceholder(9, "THREE THEORIES · UNPROVEN"),
+  10: makePlaceholder(10, "SOLVED! · REJECTED"),
+  11: makePlaceholder(11, "MS 408 · CASE OPEN"),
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
+export type Ep03Props = { guides?: boolean };
+
+/** Still Unsolved Ep03, "The Voynich Manuscript": one scene per timeline beat, end card, voice, sfx, beds, captions. */
+export const Ep03: React.FC<Ep03Props> = ({ guides = false }) => {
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
diff -ruN -x ep02 -x longform docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat01Hook.tsx src/episodes/ep03/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat01Hook.tsx	2026-12-08 02:29:45
@@ -0,0 +1,79 @@
+import React from "react";
+import {
+  CoffeeRing,
+  DeskStage,
+  Folder,
+  FountainPen,
+  MANILA,
+  ManuscriptSpread,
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
+ * Beat 1, the hook (Ep01/Ep02 hook layout). Typed "STILL UNSOLVED · CASE 03" (typewriter), the stencil
+ * title "THE BOOK NO ONE CAN READ" thuds in (first stamp cue), the open-manuscript print slides onto the
+ * folder with a paper clip on "old book" (pages cue), and the UNSOLVED stamp lands on "can read"
+ * (second stamp cue). Slow camera.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(1, "typewriter"); // 3
+  const thud = sfxLocal(1, "stamp", 0); // 27
+  const pages = sfxLocal(1, "pages"); // 66
+  const unsolved = sfxLocal(1, "stamp", 1); // 109
+  const typed = progressAt(f, tw, 30);
+  // StencilTitle: line 1 lands at progress ~0.455 of a 24-frame window -> on the thud
+  const title = progressAt(f, thud - 11, 24);
+  const print = progressAt(f, pages - 3, 30);
+  // Stamp impact is at progress 0.6 of a 12-frame window
+  const stamp = progressAt(f, unsolved - 7, 12);
+  return (
+    <DeskStage frame={f} duration={d} lamp={LAMP} {...SLOW_CAMERA} seed={0.7}>
+      <CoffeeRing x={905} y={1690} r={95} opacity={0.45} />
+      <Folder x={46} y={628} w={990} h={972} rot={-1.6} tabX={40} tabW={640}>
+        {/* typed report sheet under the photo (pre-typed) */}
+        <Sheet x={56} y={40} w={860} h={880} rot={1.4}>
+          <div style={{ position: "absolute", left: 54, top: 606 }}>
+            <Typed size={36} lh={1.4} lines={["~240 VELLUM PAGES · UNDECIPHERED"]} />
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
+          scene={<ManuscriptSpread drift={f / d} />}
+        />
+        <Stamp x={590} y={548} rot={-9} text="UNSOLVED" size={96} progress={stamp} />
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
+        <Typed text="STILL UNSOLVED · CASE 03" size={34} color={MANILA} progress={typed} style={{ letterSpacing: 6, fontFamily: TYPE, opacity: 0.85 }} />
+      </div>
+      <StencilTitle lines={["THE BOOK", { text: "NO ONE CAN READ", size: 116 }]} x={70} y={252} size={110} progress={title} />
+    </DeskStage>
+  );
+};
diff -ruN -x ep02 -x longform docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat02Voynich.tsx src/episodes/ep03/scenes/Beat02Voynich.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat02Voynich.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat02Voynich.tsx	2026-12-08 02:19:07
@@ -0,0 +1,43 @@
+import React from "react";
+import { ClosedVellumBook, DeskStage, IndexCard, ManuscriptSpread, Print, progressAt } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { BOOK_PRINT, DeskBase } from "./parts/DeskBase";
+
+// The hook's spread print, resting in the folder from the cut so it never reads empty (image ~1.29:1).
+const SPREAD = { x: 70, y: 400, w: 700, h: 570, rot: 2.6, border: 24 };
+
+/**
+ * Beat 2: the folder tab types "CASE NO. MS 408 · VOYNICH" (typewriter cue) over the resting spread
+ * print. On "the book dealer" the acquisition card slides in and is pinned (paper cue; pre-typed, no
+ * typewriter here). On "bought it in 1912" the closed vellum book print lands over the spread with the
+ * page-turn (pages cue). Library bed under this beat.
+ */
+export const Beat02Voynich: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(2, "typewriter"); // 3
+  const paper = sfxLocal(2, "paper"); // 56
+  const pages = sfxLocal(2, "pages"); // 87
+  const tab = progressAt(f, tw, 36);
+  const card = progressAt(f, paper - 4, 22);
+  const book = progressAt(f, pages - 4, 26);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={1.6}>
+      <DeskBase tab={tab} />
+      <Print {...SPREAD} scene={<ManuscriptSpread />} />
+      <Print {...BOOK_PRINT} enter={book} from="right" pin={{ x: 410, y: 18 }} label="EXHIBIT A · MS 408" scene={<ClosedVellumBook drift={f / d} />} />
+      <IndexCard
+        x={80}
+        y={1090}
+        w={840}
+        h={250}
+        rot={-1.8}
+        title="ACQUIRED 1912"
+        lines={["W. VOYNICH, BOOK DEALER"]}
+        size={46}
+        titleSize={40}
+        enter={card}
+        from="left"
+        pin={{ x: 790, y: 24 }}
+      />
+    </DeskStage>
+  );
+};
diff -ruN -x ep02 -x longform docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat03Dated.tsx src/episodes/ep03/scenes/Beat03Dated.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat03Dated.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat03Dated.tsx	2026-12-08 02:30:01
@@ -0,0 +1,36 @@
+import React from "react";
+import { ClosedVellumBook, DeskStage, INK, PHOTO, Print, progressAt, RED, Sheet, slideIn, Stamp, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { BOOK_PRINT, DeskBase } from "./parts/DeskBase";
+
+const CARD = { x: 100, y: 850, w: 820, h: 440, rot: 1.6 };
+
+/**
+ * Beat 3: the lab-report card slides in over the resting book print (paper cue). Its header is
+ * pre-typed; the typewriter cue types "RADIOCARBON · VELLUM" and a big "1404–1438". On
+ * "fourteen-hundreds" the red DATED stamp lands (stamp cue).
+ */
+export const Beat03Dated: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(3, "paper"); // 3
+  const tw = sfxLocal(3, "typewriter"); // 27
+  const thud = sfxLocal(3, "stamp"); // 69
+  const enter = progressAt(f, paper - 3, 22);
+  const type = progressAt(f, tw, 34);
+  const stamp = progressAt(f, thud - 7, 12);
+  const s = slideIn(enter, "left");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={2.3}>
+      <DeskBase />
+      <Print {...BOOK_PRINT} pin={{ x: 410, y: 18 }} label="EXHIBIT A · MS 408" scene={<ClosedVellumBook drift={0.5 + f / d / 2} />} />
+      {enter > 0 ? (
+        <Sheet {...CARD} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
+          <Typed text="LAB REPORT · UNIV. OF ARIZONA · 2009" x={40} y={34} size={32} color={INK} />
+          <div style={{ position: "absolute", left: 0, right: 0, top: 90, height: 3, background: RED, opacity: 0.75 }} />
+          <Typed text="RADIOCARBON · VELLUM" x={40} y={120} size={52} progress={Math.min(1, type * 1.8)} style={{ letterSpacing: 2 }} />
+          <Typed text="1404–1438" x={34} y={210} size={120} progress={Math.max(0, type * 1.8 - 0.8)} style={{ letterSpacing: 4 }} />
+          <Stamp x={590} y={370} rot={-7} text="DATED" size={92} progress={stamp} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x ep02 -x longform docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat04Alphabet.tsx src/episodes/ep03/scenes/Beat04Alphabet.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat04Alphabet.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat04Alphabet.tsx	2026-12-08 02:19:51
@@ -0,0 +1,44 @@
+import React from "react";
+import { DeskStage, GLYPH_LINE_WORD, GlyphLine, MarkerCircle, MarkerNote, Pin, Print, printPoint, progressAt, rotPt } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+// Image area 880 x 682 (= 800:620, so GLYPH_LINE_WORD maps exactly); label margin 72.
+const PR = { x: 74, y: 372, w: 932, h: 780, rot: -1, border: 26, bottom: 72 };
+const IW = PR.w - 2 * PR.border;
+const IH = PR.h - PR.border - PR.bottom;
+
+/** The circled word is fully written at reveal ~0.4; the red marks wait for this. */
+const WORD_WRITTEN = 0.45;
+/** Scratch clip is 45 frames: the glyphs write on across it. */
+const WRITE_SPAN = 45;
+
+/**
+ * Beat 4: the close-up glyph print slides in (paper cue) on vellum that is still blank. On "writing"
+ * (scratch cue) four rows of invented script write on stroke by stroke. On "no one recognizes" a red
+ * pin presses into the print (pin cue) and the red marker circles one word, then writes a "?" above
+ * it, both only after the word is written. Caption keyword ALPHABET.
+ */
+export const Beat04Alphabet: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(4, "paper"); // 0
+  const scratch = sfxLocal(4, "scratch"); // 21
+  const pin = sfxLocal(4, "pin"); // 63
+  const enter = progressAt(f, paper, 22);
+  const reveal = progressAt(f, scratch, WRITE_SPAN);
+  const marks = reveal >= WORD_WRITTEN && f >= pin;
+  const circle = marks ? progressAt(f, pin + 1, 18) : 0;
+  const note = marks ? progressAt(f, pin + 17, 12) : 0;
+  const [wx, wy] = printPoint(PR, GLYPH_LINE_WORD.x, GLYPH_LINE_WORD.y);
+  const rx = (GLYPH_LINE_WORD.w * IW) / 2 + 26;
+  const ry = (GLYPH_LINE_WORD.h * IH) / 2 + 18;
+  const [px, py] = rotPt([PR.x + PR.w / 2, PR.y + 18], [PR.x + PR.w / 2, PR.y + PR.h / 2], PR.rot);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 820 }} seed={3.7} push={0.045}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="left" label="EXHIBIT B · FOLIO DETAIL" scene={<GlyphLine reveal={reveal} />} />
+      {enter >= 1 ? <Pin x={px} y={py} progress={progressAt(f, pin - 3, 4)} /> : null}
+      <MarkerCircle x={wx} y={wy} rx={rx} ry={ry} rot={PR.rot - 4} progress={circle} strokeWidth={9} seed={2} />
+      <MarkerNote text="?" x={wx - 30} y={wy - ry - 138} size={120} rot={6} progress={note} />
+    </DeskStage>
+  );
+};
diff -ruN -x ep02 -x longform docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat05Drawings.tsx src/episodes/ep03/scenes/Beat05Drawings.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat05Drawings.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat05Drawings.tsx	2026-12-08 02:20:06
@@ -0,0 +1,54 @@
+import React from "react";
+import { DeskStage, OddPlant, PipesPools, Pin, Print, progressAt, rotPt, StarChart } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+type Geom = { x: number; y: number; w: number; h: number; rot: number };
+
+// Unlabelled prints (no typewriter cue in this beat), image areas ~1.25-1.35:1. Later prints overlap
+// only the image of earlier ones; the third reaches below the caption line as image only (no type).
+const PLANT: Geom = { x: 60, y: 350, w: 560, h: 460, rot: -3 };
+const CHART: Geom = { x: 430, y: 560, w: 500, h: 420, rot: 3.5 };
+const POOLS: Geom = { x: 110, y: 900, w: 640, h: 500, rot: -1.5 };
+
+/** Pin position: top centre of a resting print, in frame coords. */
+const pinAt = (g: Geom): [number, number] => rotPt([g.x + g.w / 2, g.y + 18], [g.x + g.w / 2, g.y + g.h / 2], g.rot);
+
+const Pinned: React.FC<{ g: Geom; f: number; slide: number; pin: number; from: "left" | "right"; scene: React.ReactNode }> = ({
+  g,
+  f,
+  slide,
+  pin,
+  from,
+  scene,
+}) => {
+  const enter = progressAt(f, slide, Math.max(10, pin - slide - 1));
+  const [px, py] = pinAt(g);
+  return (
+    <>
+      <Print {...g} enter={enter} from={from} scene={scene} />
+      {enter >= 1 ? <Pin x={px} y={py} progress={progressAt(f, pin - 3, 4)} /> : null}
+    </>
+  );
+};
+
+/**
+ * Beat 5: three manuscript prints are pinned one by one, each sliding in on its page/paper cue and
+ * pinned on the following pin cue: the odd plant with tangled roots ("plants that don't seem to
+ * exist"), the circular star chart ("Star charts"), then the pipes and pools ("Strange tubes and
+ * pools"; the bathers are only tiny dots at the waterline).
+ */
+export const Beat05Drawings: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const [pages] = sfxLocalAll(5, "pages"); // 2
+  const [paper1, paper2] = sfxLocalAll(5, "paper"); // 50, 99
+  const [pin1, pin2, pin3] = sfxLocalAll(5, "pin"); // 14, 58, 108
+  const drift = f / d;
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={4.4}>
+      <DeskBase />
+      <Pinned g={PLANT} f={f} slide={pages - 2} pin={pin1} from="left" scene={<OddPlant drift={drift} />} />
+      <Pinned g={CHART} f={f} slide={paper1 - 3} pin={pin2} from="right" scene={<StarChart drift={drift} />} />
+      <Pinned g={POOLS} f={f} slide={paper2 - 3} pin={pin3} from="left" scene={<PipesPools drift={drift} />} />
+    </DeskStage>
+  );
+};
diff -ruN -x ep02 -x longform docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat06Emperor.tsx src/episodes/ep03/scenes/Beat06Emperor.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/Beat06Emperor.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat06Emperor.tsx	2026-12-08 02:20:26
@@ -0,0 +1,51 @@
+import React from "react";
+import { CrownLetter, DeskStage, MarkerNote, Pin, PHOTO, Print, progressAt, Sheet } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+// Image area 868 x 682 (~1.27:1); label margin 72.
+const PR = { x: 60, y: 370, w: 920, h: 780, rot: 1.2, border: 26, bottom: 72 };
+const SUM = "…600 DUCATS…";
+
+/** The letter's faded line, typed: unrevealed characters stay as no-break spaces so the centred line holds still. */
+const typedSum = (p: number) => {
+  const n = Math.round(Math.max(0, Math.min(1, p)) * SUM.length);
+  return SUM.slice(0, n) + " ".repeat(SUM.length - n);
+};
+
+/**
+ * Beat 6: an old letter print slides in (paper cue), its cursive lines unreadable, with a slate crown
+ * seal. The typewriter cue types the one faded line, "…600 DUCATS…". On "a fortune" a slip drops in, is
+ * pinned (pin cue) and the red marker writes "LEGEND?" on it: the story is only said, not proven.
+ */
+export const Beat06Emperor: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(6, "paper"); // 0
+  const tw = sfxLocal(6, "typewriter"); // 27
+  const pin = sfxLocal(6, "pin"); // 60
+  const enter = progressAt(f, paper, 24);
+  const sum = progressAt(f, tw, 26);
+  const drop = progressAt(f, pin - 10, 10);
+  const note = progressAt(f, pin - 1, 14);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.2}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="right" pin={{ x: 460, y: 18 }} label="LETTER · 1665/66" scene={<CrownLetter text={typedSum(sum)} />} />
+      {drop > 0 ? (
+        <Sheet
+          x={470}
+          y={1168}
+          w={430}
+          h={150}
+          rot={-4}
+          color={PHOTO}
+          transform={`translateY(${(1 - drop) * -50}px)`}
+          opacity={Math.min(1, drop * 4)}
+          shadow={1 + (1 - drop)}
+        >
+          <MarkerNote text="LEGEND?" x={34} y={22} size={84} rot={-3} progress={note} />
+          <Pin x={396} y={22} size={30} progress={progressAt(f, pin - 3, 4)} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x ep02 -x longform docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/parts/DeskBase.tsx src/episodes/ep03/scenes/parts/DeskBase.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/parts/DeskBase.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/parts/DeskBase.tsx	2026-12-08 02:18:42
@@ -0,0 +1,24 @@
+import React from "react";
+import { CoffeeRing, Folder, FountainPen, TabLabel } from "../../../../kit";
+
+export const CASE_LABEL = "CASE NO. MS 408 · VOYNICH";
+
+/** The open case folder every evidence beat (2-11) is laid out on. Body top-left (46, 330). */
+export const FOLDER = { x: 46, y: 330, w: 990, h: 1240, rot: -1.2, tabX: 40, tabW: 640 } as const;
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
+/** The closed-vellum-book print: lands in beat 2 (pages cue) and rests under beat 3's lab card. */
+export const BOOK_PRINT = { x: 120, y: 380, w: 820, h: 702, rot: -2.4 } as const;
diff -ruN -x ep02 -x longform docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/parts/Placeholder.tsx src/episodes/ep03/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/parts/Placeholder.tsx	2026-12-08 02:18:42
@@ -0,0 +1,24 @@
+import React from "react";
+import { DeskStage, MARKER, RED, Sheet, Typed } from "../../../../kit";
+import { BeatProps } from "../../timeline";
+import { DeskBase } from "./DeskBase";
+
+/**
+ * Stand-in for beats Task 4 still has to build: the desk, the folder and a typed note.
+ * Replace by creating scenes/BeatNN*.tsx and swapping it into SCENES in Ep03.tsx.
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
diff -ruN -x ep02 -x longform docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/timeline.ts src/episodes/ep03/timeline.ts
--- docs/superpowers/sdd-ep03/snap/base3/src/episodes/ep03/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep03/timeline.ts	2026-12-08 02:18:32
@@ -0,0 +1,138 @@
+import raw from "../../../episodes/ep03-voynich/timeline.json";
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
+/** Frame source of truth: episodes/ep03-voynich/timeline.json (sfx frames are absolute). 1745 frames. */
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
+ * pages 1.85, scratch 1.48, library 4.40.
+ * Every one-shot in timeline.json currently ends inside its beat (pages 225+56 < 291); SfxTrack caps
+ * and fades any that won't.
+ */
+export const SFX_LEN: Record<string, number> = {
+  "shared/sfx/endsting.wav": 75,
+  "shared/sfx/folder.wav": 15,
+  "shared/sfx/paper.wav": 16,
+  "shared/sfx/pin.wav": 12,
+  "shared/sfx/roomtone.wav": 222,
+  "shared/sfx/stamp.wav": 18,
+  "shared/sfx/typewriter.wav": 45,
+  "ep03/sfx/pages.wav": 56,
+  "ep03/sfx/scratch.wav": 45,
+  "ep03/sfx/library.wav": 132,
+};
+
+/**
+ * Voiced segments of each VO clip, in seconds from the clip start. Measured with
+ *   ffmpeg -i public/ep03/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
+ * No clip has leading or trailing silence above 0.15 s, so each last segment ends at the clip length.
+ * RE-MEASURE if any VO clip is regenerated.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [[0, 4.044]],
+  2: [[0, 1.848], [2.235, 4.841]],
+  3: [[0, 2.872]],
+  4: [[0, 3.458]],
+  5: [[0, 2.83], [3.302, 4.253], [4.622, 6.528]],
+  6: [[0, 2.954]],
+  7: [[0, 1.12], [1.404, 4.337], [4.508, 5.198], [5.81, 6.542]],
+  8: [[0, 1.708], [1.992, 3.107]],
+  9: [[0, 1.789], [2.193, 3.153], [3.561, 5.204]],
+  10: [[0, 2.819], [3.343, 5.185]],
+  11: [[0, 2.037], [2.523, 3.218], [3.541, 5.514]],
+};
+
+/**
+ * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
+ * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
+ */
+export const CAPTION_CHUNKS: Record<number, string[][]> = {
+  1: [["There's a [600-year-old book]", "that nobody on Earth can read."]],
+  2: [["It's called the", "[Voynich Manuscript],"], ["after the book dealer", "who bought it in 1912."]],
+  3: [["Its pages were made", "in the [early 1400s]."]],
+  4: [["It's full of writing", "in an [alphabet]", "no one recognizes."]],
+  5: [["And drawings of plants", "that [don't seem to exist]."], ["Star charts."], ["Strange tubes and pools."]],
+  6: [["It's said an emperor", "once paid [a fortune] for it."]],
+  7: [["Top codebreakers,"], ["including those who cracked", "secret codes", "in World War Two,"], ["tried to read it."], ["They [failed]."]],
+  8: [["The writing follows [patterns],"], ["like a real language."]],
+  9: [["So is it a secret code?"], ["A lost language?"], ["Or a [brilliant hoax]?"]],
+  10: [["Every few years someone", "claims they've [cracked it]."], ["None has convinced", "the experts."]],
+  11: [["It sits in a library", "at Yale today."], ["And still,"], ["[no one can read]", "a single word."]],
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
--- docs/superpowers/sdd-ep03/snap/base3/package.json	2026-12-08 02:14:53
+++ package.json	2026-12-08 02:20:35
@@ -12,7 +12,11 @@
     "still:kit02": "remotion still src/index.ts KitSheetEp02 docs/screenshots/kit-sheet-ep02.png",
     "still:kit03": "remotion still src/index.ts KitSheetEp03 docs/screenshots/kit-sheet-ep03.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
-    "stills:ep02": "node scripts/render_beat_stills.mjs ep02"
+    "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
+    "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
+    "render:ep01": "remotion render src/index.ts Ep01 out/ep01-mary-celeste.mp4 --codec=h264",
+    "render:ep02": "remotion render src/index.ts Ep02 out/ep02-roanoke.mp4 --codec=h264",
+    "render:ep03": "remotion render src/index.ts Ep03 out/ep03-voynich.mp4 --codec=h264"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",
