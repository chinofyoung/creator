# Ep02 Task 3 review package (diff vs snap/base3; excludes concurrent Ep01 T4 fix files: src/episodes/ep01, src/kit/paper.tsx|Stamp)
diff --color -ruN -x ep01 -x longform docs/superpowers/sdd-ep02/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/Root.tsx	2026-12-08 01:55:02
+++ src/Root.tsx	2026-12-08 01:59:24
@@ -7,6 +7,8 @@
 import { KitSheetEp03, KIT03_W, KIT03_H } from "./KitSheetEp03";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
+import { Ep02 } from "./episodes/ep02/Ep02";
+import { timeline as ep02Timeline } from "./episodes/ep02/timeline";
 
 export const RemotionRoot: React.FC = () => (
   <>
@@ -22,6 +24,15 @@
       fps={ep01Timeline.fps}
       width={ep01Timeline.width}
       height={ep01Timeline.height}
+      defaultProps={{ guides: false }}
+    />
+    <Composition
+      id="Ep02"
+      component={Ep02}
+      durationInFrames={ep02Timeline.totalFrames}
+      fps={ep02Timeline.fps}
+      width={ep02Timeline.width}
+      height={ep02Timeline.height}
       defaultProps={{ guides: false }}
     />
   </>
diff --color -ruN -x ep01 -x longform docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/Ep02.tsx src/episodes/ep02/Ep02.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/Ep02.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/Ep02.tsx	2026-12-08 01:59:17
@@ -0,0 +1,73 @@
+import React from "react";
+import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
+import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
+import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Roanoke } from "./scenes/Beat02Roanoke";
+import { Beat03VirginiaDare } from "./scenes/Beat03VirginiaDare";
+import { Beat04Armada } from "./scenes/Beat04Armada";
+import { Beat05Deserted } from "./scenes/Beat05Deserted";
+import { Beat06Croatoan } from "./scenes/Beat06Croatoan";
+import { makePlaceholder } from "./scenes/parts/Placeholder";
+
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). Task 4 replaces 7-11. */
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Roanoke,
+  3: Beat03VirginiaDare,
+  4: Beat04Armada,
+  5: Beat05Deserted,
+  6: Beat06Croatoan,
+  7: makePlaceholder(7, "NO CROSS · NONE STAMP"),
+  8: makePlaceholder(8, "CROATOAN ISLAND · DUSK"),
+  9: makePlaceholder(9, "STORM · NEVER RETURNED"),
+  10: makePlaceholder(10, "THREE THEORIES"),
+  11: makePlaceholder(11, "DIG · CASE OPEN"),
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
+export type Ep02Props = { guides?: boolean };
+
+/** Still Unsolved Ep02, "The Lost Colony of Roanoke": one scene per timeline beat, end card, voice, sfx, beds, captions. */
+export const Ep02: React.FC<Ep02Props> = ({ guides = false }) => {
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
diff --color -ruN -x ep01 -x longform docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat01Hook.tsx src/episodes/ep02/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat01Hook.tsx	2026-12-08 02:05:01
@@ -0,0 +1,79 @@
+import React from "react";
+import {
+  CoffeeRing,
+  DeskStage,
+  EmptyPalisade,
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
+ * Beat 1, the hook (Ep01 hook layout). Typed "STILL UNSOLVED · CASE 02" (typewriter), the stencil
+ * title "THE COLONY THAT VANISHED" thuds in on "fifteen ninety" (first stamp cue), the empty-palisade
+ * print slides onto the open folder with a paper clip (paper cue), and the UNSOLVED stamp lands on
+ * "Everyone was gone" (second stamp cue). Slow camera; wind bed under this beat.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(1, "typewriter"); // 3
+  const thud = sfxLocal(1, "stamp", 0); // 19
+  const paper = sfxLocal(1, "paper"); // 58
+  const unsolved = sfxLocal(1, "stamp", 1); // 139
+  const typed = progressAt(f, tw, 30);
+  // StencilTitle: line 1 lands at progress ~0.455 of a 24-frame window -> on the thud
+  const title = progressAt(f, thud - 11, 24);
+  const print = progressAt(f, paper - 3, 30);
+  // Stamp impact is at progress 0.6 of a 12-frame window
+  const stamp = progressAt(f, unsolved - 7, 12);
+  return (
+    <DeskStage frame={f} duration={d} lamp={LAMP} {...SLOW_CAMERA} seed={0.4}>
+      <CoffeeRing x={905} y={1690} r={95} opacity={0.45} />
+      <Folder x={46} y={628} w={990} h={972} rot={-1.6} tabX={40} tabW={640}>
+        {/* typed report sheet under the photo (pre-typed) */}
+        <Sheet x={56} y={40} w={860} h={880} rot={1.4}>
+          <div style={{ position: "absolute", left: 54, top: 606 }}>
+            <Typed size={37} lh={1.4} lines={["FOUND DESERTED .... AUG 1590", "~115 SETTLERS ..... NEVER FOUND"]} />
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
+          scene={<EmptyPalisade drift={f / d} />}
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
+        <Typed text="STILL UNSOLVED · CASE 02" size={34} color={MANILA} progress={typed} style={{ letterSpacing: 6, fontFamily: TYPE, opacity: 0.85 }} />
+      </div>
+      <StencilTitle lines={["THE COLONY", { text: "THAT VANISHED", size: 140 }]} x={70} y={252} size={110} progress={title} />
+    </DeskStage>
+  );
+};
diff --color -ruN -x ep01 -x longform docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat02Roanoke.tsx src/episodes/ep02/scenes/Beat02Roanoke.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat02Roanoke.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat02Roanoke.tsx	2026-12-08 02:08:57
@@ -0,0 +1,46 @@
+import React from "react";
+import { DeskStage, MarkerCircle, OUTER_BANKS_POINTS, OuterBanksMap, Pin, Print, printPoint, progressAt, Sheet, Typed } from "../../../kit";
+import { BeatProps, chunkLocal, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+// Map print: image area 828 x 642 (= 800:620, >= 600 wide so the map tags read >= 32 px).
+const MAP = { x: 80, y: 400, w: 880, h: 694, rot: -1.5, border: 26 };
+
+/**
+ * Beat 2: the folder tab types "CASE NO. 1587-08 · ROANOKE" (first typewriter cue). The Outer Banks map
+ * print slides in and is pinned (paper cue). On "Roanoke Island" the red marker circles the island.
+ * A slip typed "~115 SETTLERS" drops in below the map on the second typewriter cue ("about 115").
+ */
+export const Beat02Roanoke: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw1 = sfxLocal(2, "typewriter", 0); // 3
+  const paper = sfxLocal(2, "paper"); // 44
+  const tw2 = sfxLocal(2, "typewriter", 1); // 105
+  const island = chunkLocal(2, 3); // "to [Roanoke Island]."
+  const tab = progressAt(f, tw1, 36);
+  const map = progressAt(f, paper - 4, 26);
+  const circle = progressAt(f, Math.max(island, paper + 30), 18);
+  const slip = progressAt(f, tw2 - 10, 10);
+  const [rx, ry] = printPoint(MAP, OUTER_BANKS_POINTS.roanoke.x, OUTER_BANKS_POINTS.roanoke.y);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={1.3}>
+      <DeskBase tab={tab} />
+      <Print {...MAP} enter={map} from="right" pin={{ x: 440, y: 18 }} scene={<OuterBanksMap highlight="roanoke" drift={f / d} />} />
+      {map >= 1 ? <MarkerCircle x={rx + 14} y={ry} rx={86} ry={74} rot={-12} progress={circle} strokeWidth={9} /> : null}
+      {slip > 0 ? (
+        <Sheet
+          x={130}
+          y={1150}
+          w={520}
+          h={130}
+          rot={-2.5}
+          transform={`translateY(${(1 - slip) * -50}px)`}
+          opacity={Math.min(1, slip * 4)}
+          shadow={1 + (1 - slip)}
+        >
+          <Typed text="~115 SETTLERS" x={40} y={36} size={48} progress={progressAt(f, tw2, 26)} style={{ letterSpacing: 3 }} />
+          <Pin x={484} y={20} size={30} progress={progressAt(f, tw2 - 3, 4)} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff --color -ruN -x ep01 -x longform docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat03VirginiaDare.tsx src/episodes/ep02/scenes/Beat03VirginiaDare.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat03VirginiaDare.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat03VirginiaDare.tsx	2026-12-08 02:05:01
@@ -0,0 +1,47 @@
+import React from "react";
+import { CradleQuill, DeskStage, IndexCard, lerp, Print, progressAt } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+const TITLE = "BIRTH RECORD · ROANOKE";
+const LINES = ["VIRGINIA DARE · B. AUG 1587", "GRANDDAUGHTER OF J. WHITE"];
+// The title is pre-typed on the card; the typewriter cue types the two record lines.
+const ALL = TITLE.length + LINES.reduce((n, l) => n + l.length, 0);
+const PRE = TITLE.length / ALL;
+
+// Large cradle-and-quill print (CradleQuill reads as a chair when small): image area 728 x 564 (~800:620).
+const PRINT = { x: 110, y: 790, w: 780, h: 616, rot: 2.2 };
+
+/**
+ * Beat 3: an old record card slides in (first paper cue); on "Virginia Dare" the typewriter types
+ * "VIRGINIA DARE · B. AUG 1587" and "GRANDDAUGHTER OF J. WHITE". On "was the first English child" a
+ * large cradle-and-quill print slides in beside it (second paper cue). No portrait.
+ */
+export const Beat03VirginiaDare: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const [paper1, paper2] = sfxLocalAll(3, "paper"); // 3, 74
+  const [tw] = sfxLocalAll(3, "typewriter"); // 35
+  const enter = progressAt(f, paper1 - 3, 26);
+  const type = lerp(PRE, 1, progressAt(f, tw, 40));
+  const print = progressAt(f, paper2 - 3, 28);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={2.1}>
+      <DeskBase />
+      <IndexCard
+        x={80}
+        y={410}
+        w={830}
+        h={330}
+        rot={-2}
+        title={TITLE}
+        lines={LINES}
+        size={44}
+        titleSize={36}
+        typeProgress={type}
+        enter={enter}
+        from="left"
+        pin={{ x: 780, y: 24 }}
+      />
+      <Print {...PRINT} enter={print} from="right" clip={{ x: 60 }} scene={<CradleQuill />} />
+    </DeskStage>
+  );
+};
diff --color -ruN -x ep01 -x longform docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat04Armada.tsx src/episodes/ep02/scenes/Beat04Armada.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat04Armada.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat04Armada.tsx	2026-12-08 01:58:51
@@ -0,0 +1,60 @@
+import React from "react";
+import { ArmadaHorizon, DeskStage, Pin, PHOTO, Print, progressAt, SLATE_MID, Sheet, ShipDeparting, Typed } from "../../../kit";
+import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+const SHIP = { x: 60, y: 370, w: 640, h: 500, rot: -3 };
+// label margin 72 (34 px label)
+const ARMADA = { x: 320, y: 760, w: 620, h: 560, rot: 2 };
+
+/** Calendar slip: a tear-off page with ring holes, typed "1587 – 1590" and "3 YEARS". */
+const CalendarSlip: React.FC<{ drop: number; pin: number }> = ({ drop, pin }) => (
+  <Sheet
+    x={70}
+    y={960}
+    w={320}
+    h={250}
+    rot={-5}
+    color={PHOTO}
+    transform={`translateY(${(1 - drop) * -50}px)`}
+    opacity={Math.min(1, drop * 4)}
+    shadow={1 + (1 - drop)}
+  >
+    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 46, background: SLATE_MID }} />
+    {[70, 250].map((x) => (
+      <div key={x} style={{ position: "absolute", left: x - 9, top: 14, width: 18, height: 18, borderRadius: 9, background: "#121417" }} />
+    ))}
+    <Typed text="1587 – 1590" x={34} y={70} size={34} style={{ letterSpacing: 2 }} />
+    <Typed text="3 YEARS" x={30} y={130} size={60} style={{ letterSpacing: 2 }} />
+    <Pin x={160} y={24} size={30} progress={pin} />
+  </Sheet>
+);
+
+/**
+ * Beat 4: the departing-ship print slides in (first paper cue) on "White sailed home for supplies".
+ * On "But war with Spain" the Armada print slides in over it (second paper cue) and its tag types
+ * "1588 · SPANISH ARMADA" (typewriter cue). On "three years" a calendar slip "3 YEARS" drops in and is
+ * pinned (pin cue).
+ */
+export const Beat04Armada: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const [paper1, paper2] = sfxLocalAll(4, "paper"); // 3, 69
+  const tw = sfxLocal(4, "typewriter"); // 87
+  const pin = sfxLocal(4, "pin"); // 126
+  const drop = progressAt(f, pin - 10, 10);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={3.4}>
+      <DeskBase />
+      <Print {...SHIP} enter={progressAt(f, paper1 - 3, 26)} from="left" clip={{ x: 60 }} scene={<ShipDeparting drift={f / d} />} />
+      <Print
+        {...ARMADA}
+        enter={progressAt(f, paper2 - 3, 26)}
+        from="right"
+        pin={{ x: 310, y: 18 }}
+        label="1588 · SPANISH ARMADA"
+        labelProgress={progressAt(f, tw, 30)}
+        scene={<ArmadaHorizon drift={f / d} />}
+      />
+      {drop > 0 ? <CalendarSlip drop={drop} pin={progressAt(f, pin - 3, 4)} /> : null}
+    </DeskStage>
+  );
+};
diff --color -ruN -x ep01 -x longform docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat05Deserted.tsx src/episodes/ep02/scenes/Beat05Deserted.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat05Deserted.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat05Deserted.tsx	2026-12-08 02:05:01
@@ -0,0 +1,47 @@
+import React from "react";
+import { DeskStage, DismantledClearing, IndexCard, Print, progressAt } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+// image area 848 x 622 (slice-cropped from 800:620); label margin 72
+const PRINT = { x: 60, y: 360, w: 900, h: 720, rot: -1.4 };
+
+const TITLE = "SITE CHECK · AUG 1590";
+const LINES = ["BODIES: NONE", "STRUGGLE: NONE"];
+const ALL = TITLE.length + LINES.reduce((n, l) => n + l.length, 0);
+// typeProgress breakpoints: title pre-typed, line 1 on the first burst, line 2 on the second
+const T0 = TITLE.length / ALL;
+const T1 = (TITLE.length + LINES[0].length) / ALL;
+
+/**
+ * Beat 5: the dismantled-clearing print slides in (paper cue) as "the houses had been taken down"
+ * lands: one bare house frame, one half down, timbers stacked. The checklist card below it types
+ * "BODIES: NONE" on "No bodies" (first typewriter cue) and "STRUGGLE: NONE" on "No sign of a fight"
+ * (second). Wind bed under this beat.
+ */
+export const Beat05Deserted: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const [paper] = sfxLocalAll(5, "paper"); // 2
+  const [tw1, tw2] = sfxLocalAll(5, "typewriter"); // 114, 138
+  const enter = progressAt(f, paper - 2, 28);
+  const l1 = progressAt(f, tw1, 18);
+  const l2 = progressAt(f, tw2, 20);
+  const type = f < tw2 ? T0 + (T1 - T0) * l1 : T1 + (1 - T1) * l2;
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={4.2}>
+      <DeskBase />
+      <IndexCard
+        x={130}
+        y={1105}
+        w={740}
+        h={230}
+        rot={1.5}
+        title={TITLE}
+        lines={LINES}
+        size={44}
+        titleSize={34}
+        typeProgress={type}
+      />
+      <Print {...PRINT} enter={enter} from="left" pin={{ x: 450, y: 18 }} label="EXHIBIT A · THE SETTLEMENT" scene={<DismantledClearing drift={f / d} />} />
+    </DeskStage>
+  );
+};
diff --color -ruN -x ep01 -x longform docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat06Croatoan.tsx src/episodes/ep02/scenes/Beat06Croatoan.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat06Croatoan.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat06Croatoan.tsx	2026-12-08 02:13:43
@@ -0,0 +1,35 @@
+import React from "react";
+import { CarvedPost, DeskStage, Print, progressAt } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+// image area 908 x 704 (= 800:620, so CARVED_POST_WORD maps exactly); label margin 72
+export const POST_PRINT = { x: 46, y: 370, w: 960, h: 802, rot: -1.2, border: 26, bottom: 72 };
+
+/**
+ * CarvedPost carves letter i over the first 40% of its 1/8 slot, so the last letter is whole at
+ * reveal 0.925 (the last ~7.5% is idle). The first cut starts on the carve cue (88, as "Croatoan" is
+ * spoken). A 34-frame span lands the final N at frame 120: inside the 42-frame scrape, and while
+ * the CROATOAN caption is still up (it clears at 123). The whole word then holds to the cut (138).
+ */
+const REVEAL_SPAN = 34;
+
+/**
+ * Beat 6: a close-up print of the weathered palisade post slides in (paper cue) while "Carved into a
+ * post was a single word" is spoken; the post is bare. On "Croatoan" (carve cue) the word is cut in
+ * letter by letter, whole letters landing through the knife scrape. The lamp leans in slightly as the
+ * word completes. Wind bed under this beat; slightly stronger push to close in on the word.
+ */
+export const Beat06Croatoan: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(6, "paper"); // 0
+  const carve = sfxLocal(6, "carve"); // 88
+  const enter = progressAt(f, paper, 24);
+  const reveal = progressAt(f, carve, REVEAL_SPAN);
+  const lean = progressAt(f, carve + 28, 16);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 - 60 * lean }} seed={5.0} push={0.045}>
+      <DeskBase />
+      <Print {...POST_PRINT} enter={enter} from="right" pin={{ x: 480, y: 18 }} label="EXHIBIT B · THE POST" scene={<CarvedPost reveal={reveal} />} />
+    </DeskStage>
+  );
+};
diff --color -ruN -x ep01 -x longform docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/DeskBase.tsx src/episodes/ep02/scenes/parts/DeskBase.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/DeskBase.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/DeskBase.tsx	2026-12-08 01:57:57
@@ -0,0 +1,21 @@
+import React from "react";
+import { CoffeeRing, Folder, FountainPen, TabLabel } from "../../../../kit";
+
+export const CASE_LABEL = "CASE NO. 1587-08 · ROANOKE";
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
diff --color -ruN -x ep01 -x longform docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/Placeholder.tsx src/episodes/ep02/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/Placeholder.tsx	2026-12-08 01:57:57
@@ -0,0 +1,24 @@
+import React from "react";
+import { DeskStage, MARKER, RED, Sheet, Typed } from "../../../../kit";
+import { BeatProps } from "../../timeline";
+import { DeskBase } from "./DeskBase";
+
+/**
+ * Stand-in for beats Task 4 still has to build: the desk, the folder and a typed note.
+ * Replace by creating scenes/BeatNN*.tsx and swapping it into SCENES in Ep02.tsx.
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
diff --color -ruN -x ep01 -x longform docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/timeline.ts src/episodes/ep02/timeline.ts
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep02/timeline.ts	2026-12-08 01:57:57
@@ -0,0 +1,139 @@
+import raw from "../../../episodes/ep02-roanoke/timeline.json";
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
+/** Frame source of truth: episodes/ep02-roanoke/timeline.json (sfx frames are absolute). 1974 frames. */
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
+ * wind 4.40, carve 1.40, storm 3.00, dig 1.46.
+ * Every one-shot in timeline.json currently ends inside its beat (carve 967+42 < 1017); SfxTrack caps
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
+  "ep02/sfx/wind.wav": 132,
+  "ep02/sfx/carve.wav": 42,
+  "ep02/sfx/storm.wav": 90,
+  "ep02/sfx/dig.wav": 44,
+};
+
+/**
+ * Voiced segments of each VO clip, in seconds from the clip start. Measured with
+ *   ffmpeg -i public/ep02/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
+ * Beat 9's clip ends in silence from 3.672 s, so its last segment ends there.
+ * RE-MEASURE if any VO clip is regenerated.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [[0, 1.212], [1.616, 3.764], [4.318, 5.415]],
+  2: [[0, 1.178], [1.454, 6.016]],
+  3: [[0, 0.999], [1.169, 2.13], [2.476, 5.115]],
+  4: [[0, 1.838], [2.286, 5.269]],
+  5: [[0, 1.382], [1.719, 3.197], [3.803, 4.527], [4.925, 5.909]],
+  6: [[0, 2.392], [2.99, 3.833]],
+  7: [[0, 0.849], [1.381, 2.636], [2.903, 3.971], [4.56, 5.683]],
+  8: [[0, 1.96], [2.346, 3.891]],
+  9: [[0, 2.131], [2.6, 3.672]],
+  10: [[0, 2.689], [3.34, 4.82], [5.081, 7.001]],
+  11: [[0, 1.871], [2.425, 3.273], [3.512, 5.851]],
+};
+
+/**
+ * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
+ * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
+ */
+export const CAPTION_CHUNKS: Record<number, string[][]> = {
+  1: [["In 1590,"], ["a man returned to his colony", "in America."], ["Everyone was [gone]."]],
+  2: [["Three years earlier,"], ["John White had brought", "about 115 English settlers", "to [Roanoke Island]."]],
+  3: [["His granddaughter,"], ["[Virginia Dare],"], ["was the first English child", "born in the Americas."]],
+  4: [["White sailed home", "for supplies."], ["But war with Spain", "kept him away for [three years]."]],
+  5: [["When he finally returned,"], ["the houses had been taken down."], ["[No bodies]."], ["No sign of a fight."]],
+  6: [["Carved into a post", "was a single word:"], ["[Croatoan]."]],
+  7: [["They had agreed:"], ["if they left in danger,"], ["they'd carve a cross."], ["There was [no cross]."]],
+  8: [["Croatoan was a [nearby island],"], ["home to friendly", "Native people."]],
+  9: [["A storm stopped White", "from searching there."], ["He [never came back]."]],
+  10: [["Some think the colonists", "joined the [Croatoan people]."], ["Others think", "they moved inland,"], ["or died of disease", "or attack."]],
+  11: [["Archaeologists are", "still digging."], ["To this day,"], ["[no one knows] what happened", "to the lost colony."]],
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
diff --color -ruN -x ep01 -x longform docs/superpowers/sdd-ep02/snap/base3/src/kit/deskProps.tsx src/kit/deskProps.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/kit/deskProps.tsx	1970-01-01 08:00:00
+++ src/kit/deskProps.tsx	2026-12-08 01:57:28
@@ -0,0 +1,60 @@
+import React from "react";
+
+/**
+ * Shared desk props and print geometry for every episode (Ep02 on; Ep01 keeps its own copies in
+ * src/episodes/ep01/scenes/parts/DeskBase.tsx, which these mirror exactly).
+ */
+
+/** Fountain pen lying on the desk (no type). */
+export const FountainPen: React.FC<{ x?: number; y?: number; rot?: number }> = ({ x = -60, y = 1730, rot = -14 }) => (
+  <div
+    style={{
+      position: "absolute",
+      left: x,
+      top: y,
+      width: 560,
+      height: 34,
+      borderRadius: 17,
+      transform: `rotate(${rot}deg)`,
+      background: "linear-gradient(180deg, #3a3f46 0%, #0c0d0f 55%, #000 100%)",
+      boxShadow: "0 18px 22px rgba(0,0,0,0.7)",
+    }}
+  >
+    <div style={{ position: "absolute", right: 120, top: 0, width: 16, height: 34, background: "linear-gradient(180deg,#d9c79c,#7d6a44)" }} />
+    <div
+      style={{
+        position: "absolute",
+        right: -70,
+        top: 7,
+        width: 80,
+        height: 20,
+        clipPath: "polygon(0 0, 100% 50%, 0 100%)",
+        background: "linear-gradient(180deg,#d9c79c,#6d5a36)",
+      }}
+    />
+  </div>
+);
+
+/** Rotate point p about centre c by deg (CSS rotate direction: clockwise for positive deg on screen). */
+export const rotPt = (p: [number, number], c: [number, number], deg: number): [number, number] => {
+  const a = (deg * Math.PI) / 180;
+  const dx = p[0] - c[0];
+  const dy = p[1] - c[1];
+  return [c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)];
+};
+
+/**
+ * Frame-coord point at fraction (fx, fy) of a Print's image area, for a print at rest.
+ * Mirrors Print's geometry: image area = (x+b, y+b, w-2b, h-b-bottomMargin), rotated `rot` about the print centre.
+ */
+export const printPoint = (
+  pr: { x: number; y: number; w: number; h: number; rot?: number; border?: number; bottom?: number },
+  fx: number,
+  fy: number,
+): [number, number] => {
+  const b = pr.border ?? 26;
+  const bb = pr.bottom ?? b;
+  const px = pr.x + b + fx * (pr.w - 2 * b);
+  const py = pr.y + b + fy * (pr.h - b - bb);
+  return rotPt([px, py], [pr.x + pr.w / 2, pr.y + pr.h / 2], pr.rot ?? 0);
+};
diff --color -ruN -x ep01 -x longform docs/superpowers/sdd-ep02/snap/base3/src/kit/index.ts src/kit/index.ts
--- docs/superpowers/sdd-ep02/snap/base3/src/kit/index.ts	2026-12-08 01:55:02
+++ src/kit/index.ts	2026-12-08 01:57:29
@@ -13,3 +13,4 @@
 export * from "./audio";
 export * from "./SafeAreaGuide";
 export * from "./EndCard";
+export * from "./deskProps";
diff --color -ruN -x ep01 -x longform docs/superpowers/sdd-ep02/snap/base3/src/kit/marks.tsx src/kit/marks.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/kit/marks.tsx	2026-12-08 01:55:02
+++ src/kit/marks.tsx	2026-12-08 01:57:12
@@ -46,7 +46,7 @@
 
 /**
  * Rubber stamp (Big Shoulders Stencil 800) with worn red ink, centred on (x, y).
- * progress 0..1 is the thud: drops from 2x scale, undershoots, settles; ink fades up.
+ * progress 0..1 is the thud: drops from dropScale (default 2x), undershoots, settles; ink fades up.
  */
 export const Stamp: React.FC<{
   x: number;
@@ -57,12 +57,14 @@
   id?: string;
   sub?: string;
   progress?: number;
-}> = ({ x, y, rot = -8, text, size = 104, sub, progress = 1 }) => {
+  /** Scale the stamp drops in from (default 2). Use a smaller value for wide stamps near the safe edge. */
+  dropScale?: number;
+}> = ({ x, y, rot = -8, text, size = 104, sub, progress = 1, dropScale = 2 }) => {
   const id = useSvgId("stamp");
   if (progress <= 0) return null;
   const drop = seg(progress, 0, 0.6);
   const settle = seg(progress, 0.6, 1);
-  const scale = progress >= 1 ? 1 : 2 - 1.06 * easeInCubic(drop) + 0.06 * easeOutCubic(settle);
+  const scale = progress >= 1 ? 1 : dropScale - (dropScale - 0.94) * easeInCubic(drop) + 0.06 * easeOutCubic(settle);
   const ink = progress >= 1 ? 0.92 : 0.92 * clamp01(drop * 1.6);
   return (
     <div
--- docs/superpowers/sdd-ep02/snap/base3/package.json	2026-12-08 01:55:02
+++ package.json	2026-12-08 01:59:24
@@ -11,7 +11,8 @@
     "still:kit": "remotion still src/index.ts KitSheet docs/screenshots/kit-sheet.png",
     "still:kit02": "remotion still src/index.ts KitSheetEp02 docs/screenshots/kit-sheet-ep02.png",
     "still:kit03": "remotion still src/index.ts KitSheetEp03 docs/screenshots/kit-sheet-ep03.png",
-    "stills:ep01": "node scripts/render_beat_stills.mjs ep01"
+    "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
+    "stills:ep02": "node scripts/render_beat_stills.mjs ep02"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",
