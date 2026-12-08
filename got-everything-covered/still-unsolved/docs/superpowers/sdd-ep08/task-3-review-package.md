# Ep08 Task 3 review package (concurrent Ep07/Ep09/Ep10 edits excluded; Root.tsx may include KitSheetEp09/Ep09/KitSheetEp10 lines — not this task)

## package.json diff
```diff
--- docs/superpowers/sdd-ep08/snap/base3/package.json	2026-12-08 10:59:43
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
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/Root.tsx	2026-12-08 10:59:43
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
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/Ep08.tsx src/episodes/ep08/Ep08.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/Ep08.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/Ep08.tsx	2026-12-08 11:04:51
@@ -0,0 +1,73 @@
+import React from "react";
+import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
+import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
+import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Chicago } from "./scenes/Beat02Chicago";
+import { Beat03Black } from "./scenes/Beat03Black";
+import { Beat04Figure } from "./scenes/Beat04Figure";
+import { Beat05SignalCut } from "./scenes/Beat05SignalCut";
+import { Beat06StrikesAgain } from "./scenes/Beat06StrikesAgain";
+import { makePlaceholder } from "./scenes/parts/Placeholder";
+
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). Beats 7-11: Task 4. */
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Chicago,
+  3: Beat03Black,
+  4: Beat04Figure,
+  5: Beat05SignalCut,
+  6: Beat06StrikesAgain,
+  7: makePlaceholder(7, "TOWER · ABOUT 90 SECONDS"),
+  8: makePlaceholder(8, "MICROWAVE LINK · WHO HAD THE GEAR?"),
+  9: makePlaceholder(9, "FCC · UNIDENTIFIED"),
+  10: makePlaceholder(10, "TWO THEORIES · UNPROVEN x2"),
+  11: makePlaceholder(11, "STATUTE 1992 · CASE OPEN"),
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
+export type Ep08Props = { guides?: boolean };
+
+/** Still Unsolved Ep08, "The Night TV Was Hijacked" (1987 Chicago broadcast intrusion): one scene per timeline beat, end card, voice, sfx, beds, captions. */
+export const Ep08: React.FC<Ep08Props> = ({ guides = false }) => {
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
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat01Hook.tsx src/episodes/ep08/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat01Hook.tsx	2026-12-08 11:03:32
@@ -0,0 +1,80 @@
+import React from "react";
+import {
+  CoffeeRing,
+  CrtStatic,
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
+ * Beat 1, the hook (Ep01-07 hook layout). Typed "STILL UNSOLVED · CASE 08" (typewriter), the stencil
+ * title "THE NIGHT TV / WAS HIJACKED" thuds in (first stamp cue), the CRT-static print (an old set
+ * glowing with snow in a dark room) slides onto the folder with a paper clip (paper cue), and the
+ * UNSOLVED stamp lands on the second stamp cue, just after "never caught." TV static bed under this
+ * beat. Slow camera. The static re-rolls with drift (slate and fog only).
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(1, "typewriter"); // 3
+  const thud = sfxLocal(1, "stamp", 0); // 24
+  const paper = sfxLocal(1, "paper"); // 60
+  const unsolved = sfxLocal(1, "stamp", 1); // 213, just after "never caught." (ends 211)
+  const typed = progressAt(f, tw, 30);
+  // StencilTitle: line 1 lands at progress ~0.455 of a 24-frame window -> on the thud
+  const title = progressAt(f, thud - 11, 24);
+  const print = progressAt(f, paper - 3, 30);
+  // Stamp impact is at progress 0.6 of a 12-frame window
+  const stamp = progressAt(f, unsolved - 7, 12);
+  return (
+    <DeskStage frame={f} duration={d} lamp={LAMP} {...SLOW_CAMERA} seed={0.8}>
+      <CoffeeRing x={905} y={1690} r={95} opacity={0.45} />
+      <Folder x={46} y={628} w={990} h={972} rot={-1.6} tabX={40} tabW={640}>
+        {/* typed report sheet under the photo (pre-typed) */}
+        <Sheet x={56} y={40} w={860} h={880} rot={1.4}>
+          <div style={{ position: "absolute", left: 54, top: 606 }}>
+            <Typed size={36} lh={1.4} lines={["CHICAGO · 22 NOV 1987"]} />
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
+          scene={<CrtStatic drift={f / d} />}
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
+        <Typed text="STILL UNSOLVED · CASE 08" size={34} color={MANILA} progress={typed} style={{ letterSpacing: 6, fontFamily: TYPE, opacity: 0.85 }} />
+      </div>
+      <StencilTitle lines={["THE NIGHT TV", { text: "WAS HIJACKED", size: 112 }]} x={70} y={252} size={110} progress={title} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat02Chicago.tsx src/episodes/ep08/scenes/Beat02Chicago.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat02Chicago.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat02Chicago.tsx	2026-12-08 11:03:51
@@ -0,0 +1,39 @@
+import React from "react";
+import { ChicagoTowers, CrtStatic, DeskStage, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { SKYLINE_LABEL, SKYLINE_PRINT } from "./parts/Prints";
+
+// The hook's CRT print, resting in the folder from the cut so it never reads empty.
+const REST = { x: 100, y: 470, w: 820, h: 580, rot: 2.2, border: 24 };
+// "WGN-TV · CHICAGO" slip under the skyline print (16 chars x ~0.56 em at 46 px ~ 412 px + margins).
+const TAG = { x: 340, y: 1168, w: 500, h: 100, rot: 1.6 };
+
+/**
+ * Beat 2: the folder tab types "CASE NO. 1987-11 · CHICAGO" (typewriter cue) over the resting CRT
+ * print. The Chicago skyline print (night, broadcast antennas on the two tallest towers, built-in
+ * "TV ANTENNAS" tag at its designed 42 px) slides in (paper cue). On "W G N T V" the typed tag slip
+ * "WGN-TV · CHICAGO" slides up and types (second typewriter cue). Haze drifts across the skyline.
+ */
+export const Beat02Chicago: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(2, "typewriter", 0); // 3
+  const paper = sfxLocal(2, "paper"); // 27
+  const tw2 = sfxLocal(2, "typewriter", 1, 114); // 114, on "W G N T V"
+  const tab = progressAt(f, tw, 36);
+  const enter = progressAt(f, paper - 3, 24);
+  const tagIn = progressAt(f, tw2 - 8, 10);
+  const tagType = progressAt(f, tw2, 30);
+  const t = slideIn(tagIn, "bottom", 360);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={1.7}>
+      <DeskBase tab={tab} />
+      {enter < 1 ? <Print {...REST} scene={<CrtStatic drift={1 + f / d} />} /> : null}
+      <Print {...SKYLINE_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={SKYLINE_LABEL} scene={<ChicagoTowers drift={f / d} />} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="WGN-TV · CHICAGO" x={40} y={22} size={46} progress={tagType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat03Black.tsx src/episodes/ep08/scenes/Beat03Black.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat03Black.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat03Black.tsx	2026-12-08 11:03:51
@@ -0,0 +1,38 @@
+import React from "react";
+import { ChicagoTowers, DeskStage, NewsDeskTv, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { NEWS_LABEL, NEWS_PRINT, SKYLINE_LABEL, SKYLINE_PRINT } from "./parts/Prints";
+
+// "9:14 PM · SPORTS" slip under the news print (16 chars ~ 412 px at 46 px).
+const TAG = { x: 120, y: 1170, w: 500, h: 100, rot: -1.6 };
+
+/**
+ * Beat 3: the news-desk TV print (an empty studio desk on the tube) slides in over the resting skyline
+ * print (paper cue). The tag slip types "9:14 PM · SPORTS" (typewriter cue) under "At nine fourteen
+ * p.m., during the sports report". On "went black" (crtoff cue, 116) the picture cuts to black in
+ * ~4 frames (a faint dying line on the way) and the room glow dies with it; it stays black to the cut.
+ * Caption keyword BLACK. TV static bed under this beat.
+ */
+export const Beat03Black: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(3, "paper"); // 0
+  const tw = sfxLocal(3, "typewriter"); // 12
+  const crt = sfxLocal(3, "crtoff", 0, 116); // 116, on "went black"
+  const enter = progressAt(f, paper, 24);
+  const tagIn = progressAt(f, tw - 6, 12);
+  const tagType = progressAt(f, tw, 34);
+  const black = progressAt(f, crt - 1, 4);
+  const t = slideIn(tagIn, "left");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 560, cy: 860 }} seed={2.9}>
+      <DeskBase />
+      {enter < 1 ? <Print {...SKYLINE_PRINT} label={SKYLINE_LABEL} scene={<ChicagoTowers drift={1} />} /> : null}
+      <Print {...NEWS_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={NEWS_LABEL} scene={<NewsDeskTv drift={f / d} black={black} />} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="9:14 PM · SPORTS" x={40} y={22} size={46} progress={tagType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat04Figure.tsx src/episodes/ep08/scenes/Beat04Figure.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat04Figure.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat04Figure.tsx	2026-12-08 11:04:11
@@ -0,0 +1,59 @@
+import React from "react";
+import { BlankFigureTv, DeskStage, easeInOutCubic, NewsDeskTv, PHOTO, Print, progressAt, Sheet, slideIn, SLATE, TV_SCREEN, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { FIGURE_LABEL, FIGURE_PRINT, NEWS_LABEL, NEWS_PRINT } from "./parts/Prints";
+
+// Pre-typed slip that slides on with the second paper cue (22 chars ~ 542 px at 44 px).
+const TAG = { x: 290, y: 1172, w: 620, h: 100, rot: 1.6 };
+
+// BlankFigureTv draws its set at translate(400,300) scale(1.36); this is the same tube face (copied
+// from intrusion-shapes' SCREEN_D) so the black cover sits exactly on the glass.
+const S = TV_SCREEN;
+const SCREEN_D = `M${S.x + 34},${S.y} Q${S.x + S.w / 2},${S.y - 8} ${S.x + S.w - 34},${S.y} Q${S.x + S.w},${S.y} ${S.x + S.w},${S.y + 34}
+  Q${S.x + S.w + 7},${S.y + S.h / 2} ${S.x + S.w},${S.y + S.h - 34} Q${S.x + S.w},${S.y + S.h} ${S.x + S.w - 34},${S.y + S.h}
+  Q${S.x + S.w / 2},${S.y + S.h + 8} ${S.x + 34},${S.y + S.h} Q${S.x},${S.y + S.h} ${S.x},${S.y + S.h - 34}
+  Q${S.x - 7},${S.y + S.h / 2} ${S.x},${S.y + 34} Q${S.x},${S.y} ${S.x + 34},${S.y} Z`;
+
+/** The blank-figure TV with its tube still black (cover 1) fading up to the figure (cover 0). */
+const FadingFigure: React.FC<{ drift: number; cover: number }> = ({ drift, cover }) => (
+  <>
+    <BlankFigureTv drift={drift} />
+    {cover > 0 ? (
+      <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%" }}>
+        {/* the room glow is still dead while the tube is black */}
+        <rect width={800} height={620} fill={SLATE} opacity={0.4 * cover} />
+        <path d={SCREEN_D} transform="translate(400,300) scale(1.36)" fill={SLATE} opacity={cover} />
+      </svg>
+    ) : null}
+  </>
+);
+
+/**
+ * Beat 4: a second print of the same set slides in over the resting (black) news print (paper cue),
+ * its tube still black. On "appeared" the blank, featureless head-and-shoulders silhouette fades up
+ * in front of the vertical metal stripes (frames 28-54) and sways slightly with drift. No face, no
+ * mask detail, no glasses: the kit art is a plain dark shape. On the second paper cue (72, after
+ * "appeared,") a pre-typed slip "MASKED FIGURE · ON AIR" slides on. Caption keyword MASKED.
+ * TV static bed under this beat.
+ */
+export const Beat04Figure: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(4, "paper", 0); // 0
+  const paper2 = sfxLocal(4, "paper", 1, 72); // 72
+  const enter = progressAt(f, paper, 22);
+  const cover = 1 - easeInOutCubic(progressAt(f, 28, 26));
+  const tagIn = progressAt(f, paper2 - 2, 14);
+  const t = slideIn(tagIn, "right");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={3.4}>
+      <DeskBase />
+      {enter < 1 ? <Print {...NEWS_PRINT} label={NEWS_LABEL} scene={<NewsDeskTv drift={1} black={1} />} /> : null}
+      <Print {...FIGURE_PRINT} enter={enter} from="left" pin={{ x: 426, y: 18 }} label={FIGURE_LABEL} scene={<FadingFigure drift={f / d} cover={cover} />} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="MASKED FIGURE · ON AIR" x={40} y={24} size={44} caret={false} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat05SignalCut.tsx src/episodes/ep08/scenes/Beat05SignalCut.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat05SignalCut.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat05SignalCut.tsx	2026-12-08 11:04:37
@@ -0,0 +1,40 @@
+import React from "react";
+import { BlankFigureTv, DeskStage, easeInOutCubic, PHOTO, Print, progressAt, Sheet, slideIn, SwitchRack, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { FIGURE_LABEL, FIGURE_PRINT, RACK_LABEL, RACK_PRINT } from "./parts/Prints";
+
+// "SIGNAL CUT · UNDER 30 SEC" slip (25 chars ~ 616 px at 44 px). Right edge 890.
+const TAG = { x: 190, y: 1168, w: 700, h: 100, rot: -1.4 };
+
+/**
+ * Beat 5: the control-room rack print (monitor full of snow, meters, the big frequency switch) slides
+ * in over the resting blank-figure print (paper cue). On "only a buzz" (buzz cue, 46) the monitor's
+ * static chatters (re-rolled every frame for the 2 s buzz) and the meters jump. On "cut it off" the
+ * big switch flips over (frames 100-114) and the monitor's snow clears. The tag slip types
+ * "SIGNAL CUT · UNDER 30 SEC" (typewriter cue, 96). Caption keyword BUZZ.
+ */
+export const Beat05SignalCut: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(5, "paper"); // 0
+  const buzz = sfxLocal(5, "buzz", 0, 46); // 46, on "only a buzz"
+  const tw = sfxLocal(5, "typewriter"); // 96
+  const enter = progressAt(f, paper, 22);
+  // drift drives the rack's static seed (floor(drift*24)) and meters: race it while the buzz plays
+  const chatter = f >= buzz && f < buzz + 60 ? (f - buzz) / 24 : f >= buzz + 60 ? 60 / 24 : 0;
+  const flip = easeInOutCubic(progressAt(f, 100, 14));
+  const tagIn = progressAt(f, tw - 8, 10);
+  const tagType = progressAt(f, tw, 40);
+  const t = slideIn(tagIn, "left");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={4.6}>
+      <DeskBase />
+      {enter < 1 ? <Print {...FIGURE_PRINT} label={FIGURE_LABEL} scene={<BlankFigureTv drift={1} />} /> : null}
+      <Print {...RACK_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={RACK_LABEL} scene={<SwitchRack drift={f / d + chatter} flip={flip} />} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="SIGNAL CUT · UNDER 30 SEC" x={36} y={24} size={44} progress={tagType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat06StrikesAgain.tsx src/episodes/ep08/scenes/Beat06StrikesAgain.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/Beat06StrikesAgain.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat06StrikesAgain.tsx	2026-12-08 11:10:37
@@ -0,0 +1,45 @@
+import React from "react";
+import { BlankFigureTv, DeskStage, LivingRoomTv, PHOTO, Pin, Print, printPoint, progressAt, RedString, Sheet, slideIn, SwitchRack, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { FIGURE_SMALL, FIGURE_PIN, LIVING_LABEL, LIVING_PRINT, LIVING_TV, RACK_LABEL, RACK_PRINT } from "./parts/Prints";
+
+// "WTTW · 11 PM" slip left of the small print (12 chars ~ 310 px at 46 px).
+const TAG = { x: 150, y: 1170, w: 400, h: 100, rot: -2 };
+
+/**
+ * Beat 6: the living-room print (an armchair from behind facing a set glowing with snow) slides in
+ * over the resting rack print (paper cue), and the beat 4 blank-figure print slides in small at lower
+ * right: the first hijacked TV. From "it struck again" red string runs from the small print's top border up
+ * to the living-room set and is pinned (pin cue, 51). On "W T T W" the tag slip types "WTTW · 11 PM"
+ * (typewriter cue, 87). No programme imagery on the set: snow only. TV static bed under this beat.
+ */
+export const Beat06StrikesAgain: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(6, "paper"); // 0
+  const pin = sfxLocal(6, "pin", 0, 51); // 51, "it struck again"
+  const tw = sfxLocal(6, "typewriter", 0, 87); // 87, on "W T T W"
+  const enter = progressAt(f, paper, 24);
+  const smallIn = progressAt(f, paper + 6, 18);
+  const tagIn = progressAt(f, tw - 8, 10);
+  const tagType = progressAt(f, tw, 26);
+  const t = slideIn(tagIn, "left");
+  const from = printPoint(FIGURE_SMALL, FIGURE_PIN.x, FIGURE_PIN.y);
+  const to = printPoint(LIVING_PRINT, LIVING_TV.x, LIVING_TV.y);
+  const stringStart = pin - 22;
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 840 }} seed={5.5}>
+      <DeskBase />
+      {enter < 1 ? <Print {...RACK_PRINT} label={RACK_LABEL} scene={<SwitchRack drift={1} flip={1} />} /> : null}
+      <Print {...LIVING_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={LIVING_LABEL} scene={<LivingRoomTv drift={f / d} />} />
+      <Print {...FIGURE_SMALL} enter={smallIn} from="right" scene={<BlankFigureTv drift={0.25} />} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="WTTW · 11 PM" x={40} y={22} size={46} progress={tagType} />
+        </Sheet>
+      ) : null}
+      <Pin x={from[0]} y={from[1]} size={28} progress={progressAt(f, stringStart - 3, 4)} />
+      <RedString from={from} to={to} sag={40} progress={progressAt(f, stringStart, pin - 2 - stringStart)} />
+      <Pin x={to[0]} y={to[1]} size={32} progress={progressAt(f, pin - 3, 5)} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/parts/DeskBase.tsx src/episodes/ep08/scenes/parts/DeskBase.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/parts/DeskBase.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/parts/DeskBase.tsx	2026-12-08 11:02:57
@@ -0,0 +1,21 @@
+import React from "react";
+import { CoffeeRing, Folder, FountainPen, TabLabel } from "../../../../kit";
+
+export const CASE_LABEL = "CASE NO. 1987-11 · CHICAGO";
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
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/parts/Placeholder.tsx src/episodes/ep08/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/parts/Placeholder.tsx	2026-12-08 11:02:57
@@ -0,0 +1,24 @@
+import React from "react";
+import { DeskStage, MARKER, RED, Sheet, Typed } from "../../../../kit";
+import { BeatProps } from "../../timeline";
+import { DeskBase } from "./DeskBase";
+
+/**
+ * Stand-in for beats Task 4 still has to build: the desk, the folder and a typed note.
+ * Replace by creating scenes/BeatNN*.tsx and swapping it into SCENES in Ep08.tsx.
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
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/parts/Prints.tsx src/episodes/ep08/scenes/parts/Prints.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/parts/Prints.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/parts/Prints.tsx	2026-12-08 11:10:37
@@ -0,0 +1,36 @@
+/**
+ * Evidence print slots (frame coords). Each image area is exactly 800 x 620 (w - 2*26 = 800,
+ * h - 26 - 72 = 620), so the intrusion-* anchors map exactly via printPoint.
+ */
+const SLOT = { w: 852, h: 718, border: 26, bottom: 72 } as const;
+
+/** Beat 2 skyline print (rests under beat 3). Built-in TV ANTENNAS tag is on here (42 px at 800 wide). */
+export const SKYLINE_PRINT = { ...SLOT, x: 80, y: 396, rot: -0.8 } as const;
+export const SKYLINE_LABEL = "EXHIBIT A · CHICAGO, 1987";
+
+/** Beat 3 news-desk TV print (rests under beat 4, screen black). */
+export const NEWS_PRINT = { ...SLOT, x: 104, y: 380, rot: 1.1 } as const;
+export const NEWS_LABEL = "EXHIBIT B · NINE O'CLOCK NEWS";
+
+/** Beat 4 blank-figure TV print (rests under beat 5). */
+export const FIGURE_PRINT = { ...SLOT, x: 86, y: 392, rot: -1.3 } as const;
+export const FIGURE_LABEL = "EXHIBIT C · THE INTRUSION";
+
+/** Beat 5 control-room rack print (rests under beat 6). */
+export const RACK_PRINT = { ...SLOT, x: 96, y: 372, rot: 0.9 } as const;
+export const RACK_LABEL = "EXHIBIT D · CONTROL ROOM";
+
+/** Beat 6 living-room print (rests in beat 7). Sits high so the small print + tag below clear its label. */
+export const LIVING_PRINT = { ...SLOT, x: 96, y: 352, rot: -0.8 } as const;
+export const LIVING_LABEL = "EXHIBIT E · SECOND STATION";
+
+/**
+ * Beat 6: the beat 4 blank-figure print, small, parked lower right (image area 226 x 174 ~ 800:620, so
+ * printPoint maps). The red string runs from its top border up to the living-room TV; parked right so
+ * the string clears the big print's exhibit label (text spans x ~150-560).
+ */
+export const FIGURE_SMALL = { x: 650, y: 1140, w: 262, h: 210, rot: 4, border: 18 } as const;
+
+/** Tube centres (fractions of the 800 x 620 box) used as string ends. */
+export const FIGURE_PIN = { x: 0.5, y: -0.05 }; // on the small print's top border (no pin on the figure)
+export const LIVING_TV = { x: 0.66, y: 0.37 }; // top of LivingRoomTv's small set's tube
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/parts/Underline.tsx src/episodes/ep08/scenes/parts/Underline.tsx
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/scenes/parts/Underline.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/parts/Underline.tsx	2026-12-08 11:02:57
@@ -0,0 +1,35 @@
+import React from "react";
+import { clamp01, RED } from "../../../../kit";
+
+/**
+ * Hand-drawn red marker underline from (x, y) across `w` px (parent coords), with a slight wobble
+ * and an upward flick at the end. progress 0..1 draws it left to right.
+ */
+export const MarkerUnderline: React.FC<{ x: number; y: number; w: number; progress?: number; strokeWidth?: number }> = ({
+  x,
+  y,
+  w,
+  progress = 1,
+  strokeWidth = 7,
+}) => {
+  if (progress <= 0) return null;
+  const d = `M4,14 C${w * 0.25},${9} ${w * 0.5},${18} ${w * 0.75},${12} S${w - 10},${10} ${w},${4}`;
+  return (
+    <svg
+      width={w + 8}
+      height={28}
+      style={{ position: "absolute", left: x - 4, top: y - 14, overflow: "visible", mixBlendMode: "multiply", pointerEvents: "none" }}
+    >
+      <path
+        d={d}
+        pathLength={1}
+        fill="none"
+        stroke={RED}
+        strokeWidth={strokeWidth}
+        strokeLinecap="round"
+        strokeDasharray={`${clamp01(progress)} 2`}
+        opacity={0.92}
+      />
+    </svg>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/timeline.ts src/episodes/ep08/timeline.ts
--- docs/superpowers/sdd-ep08/snap/base3/src/episodes/ep08/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep08/timeline.ts	2026-12-08 11:03:11
@@ -0,0 +1,139 @@
+import raw from "../../../episodes/ep08-max-headroom/timeline.json";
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
+/** Frame source of truth: episodes/ep08-max-headroom/timeline.json (sfx frames are absolute). 2001 frames (66.7 s; Ep08 cap ruled 2010). */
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
+ * ep08 crtoff 1.48, buzz 2.00, tvstatic 4.40 (bed).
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
+  "ep08/sfx/crtoff.wav": 45,
+  "ep08/sfx/buzz.wav": 60,
+  "ep08/sfx/tvstatic.wav": 132,
+};
+
+/**
+ * Voiced segments of each VO clip, in seconds from the clip start. Measured with
+ *   ffmpeg -i public/ep08/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
+ * No clip has leading or trailing silence above 0.15 s (every last segment ends at the clip length).
+ * RE-MEASURE if any VO clip is regenerated.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [[0, 1.383], [1.652, 5.229], [5.734, 6.733]],
+  2: [[0, 1.895], [2.192, 5.183]],
+  3: [[0, 1.678], [1.845, 3.06], [3.4, 4.515]],
+  4: [[0, 1.948], [2.393, 3.646], [3.998, 5.405]],
+  5: [[0, 1.076], [1.511, 2.405], [2.971, 5.14]],
+  6: [[0, 1.42], [1.605, 2.491], [2.895, 4.313], [4.728, 6.354]],
+  7: [[0, 2.478], [2.996, 5.058]],
+  8: [[0, 0.832], [1.016, 3.598], [4.041, 6.332]],
+  9: [[0, 1.727], [2.186, 4.006]],
+  10: [[0, 2.052], [2.52, 2.998], [3.352, 5.162]],
+  11: [[0, 3.214], [3.807, 5.768]],
+};
+
+/**
+ * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
+ * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
+ * Beats 7-11 keywords are provisional (Task 4 builds those scenes). The character's name appears in
+ * plain caption text only (beat 4), never as a keyword.
+ */
+export const CAPTION_CHUNKS: Record<number, string[][]> = {
+  1: [["In 1987,"], ["someone [hijacked] two", "Chicago TV stations in one night."], ["They were never caught."]],
+  2: [["It began on November 22nd,"], ["during the nine o'clock news", "on [WGN-TV]."]],
+  3: [["At 9:14 p.m.,"], ["during the sports report,"], ["the screen went [black]."]],
+  4: [["Then a [masked] figure appeared,"], ["dressed as Max Headroom,"], ["a popular TV character."]],
+  5: [["There was no sound,"], ["only a [buzz]."], ["Engineers cut it off", "in under half a minute."]],
+  6: [["About two hours later,"], ["it [struck again],"], ["on WTTW,"], ["during an episode", "of Doctor Who."]],
+  7: [["This time it lasted", "about [ninety] seconds."], ["Nobody was at the transmitter", "to stop it."]],
+  8: [["Whoever did it"], ["overpowered the stations' own", "[microwave] signals."], ["That took skill", "and serious gear."]],
+  9: [["The FCC investigated."], ["No one was ever [identified]."]],
+  10: [["Some suspect", "a station [insider]."], ["Others,"], ["Chicago's hacker underground."]],
+  11: [["The deadline to charge anyone", "passed in [1992]."], ["No one knows", "who was behind the mask."]],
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
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base3/src/kit/scenes/index.ts src/kit/scenes/index.ts
--- docs/superpowers/sdd-ep08/snap/base3/src/kit/scenes/index.ts	2026-12-08 10:59:43
+++ src/kit/scenes/index.ts	2026-12-08 11:04:02
@@ -36,3 +36,6 @@
 export { CrtStatic, NewsDeskTv, BlankFigureTv, LivingRoomTv, BLANK_FIGURE_HEAD } from "./intrusion-tv";
 export { ChicagoTowers, BroadcastTower, MicrowaveDish, CHICAGO_ANTENNAS, TOWER_BEACON, MICROWAVE_DISH } from "./intrusion-city";
 export { SwitchRack, SWITCH_PIVOT } from "./intrusion-rack";
+export { CourtyardScreen, LetterTexture, randomLetters, COURTYARD_SCREEN, KRYPTOS_BANDS } from "./kryptos-screen";
+export { CipherDesk, BuriedSpade, TombDoorway, BURIED_SPADE, TOMB_CANDLE } from "./kryptos-objects";
+export { BerlinClock, ArchiveShelves, BERLIN_CLOCK, ARCHIVE_BOX } from "./kryptos-places";
```
