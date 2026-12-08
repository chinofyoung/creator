# Ep04 Task 3 review package (diff vs snap/base3)
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/Root.tsx	2026-12-08 08:49:10
+++ src/Root.tsx	2026-12-08 08:53:03
@@ -13,6 +13,8 @@
 import { timeline as ep02Timeline } from "./episodes/ep02/timeline";
 import { Ep03 } from "./episodes/ep03/Ep03";
 import { timeline as ep03Timeline } from "./episodes/ep03/timeline";
+import { Ep04 } from "./episodes/ep04/Ep04";
+import { timeline as ep04Timeline } from "./episodes/ep04/timeline";
 
 export const RemotionRoot: React.FC = () => (
   <>
@@ -48,6 +50,15 @@
       fps={ep03Timeline.fps}
       width={ep03Timeline.width}
       height={ep03Timeline.height}
+      defaultProps={{ guides: false }}
+    />
+    <Composition
+      id="Ep04"
+      component={Ep04}
+      durationInFrames={ep04Timeline.totalFrames}
+      fps={ep04Timeline.fps}
+      width={ep04Timeline.width}
+      height={ep04Timeline.height}
       defaultProps={{ guides: false }}
     />
   </>
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/Ep04.tsx src/episodes/ep04/Ep04.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/Ep04.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/Ep04.tsx	2026-12-08 08:52:06
@@ -0,0 +1,73 @@
+import React from "react";
+import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
+import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
+import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Flannan } from "./scenes/Beat02Flannan";
+import { Beat03Keepers } from "./scenes/Beat03Keepers";
+import { Beat04LightOut } from "./scenes/Beat04LightOut";
+import { Beat05Relief } from "./scenes/Beat05Relief";
+import { Beat06Empty } from "./scenes/Beat06Empty";
+import { makePlaceholder } from "./scenes/parts/Placeholder";
+
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Flannan,
+  3: Beat03Keepers,
+  4: Beat04LightOut,
+  5: Beat05Relief,
+  6: Beat06Empty,
+  7: makePlaceholder(7, "OILSKINS · HANGING"),
+  8: makePlaceholder(8, "WEST LANDING · 110 FT UP"),
+  9: makePlaceholder(9, "BODIES: NEVER FOUND"),
+  10: makePlaceholder(10, "TWO THEORIES · UNPROVEN"),
+  11: makePlaceholder(11, "BEAM AT DUSK · CASE OPEN"),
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
+export type Ep04Props = { guides?: boolean };
+
+/** Still Unsolved Ep04, "The Flannan Isles Lighthouse": one scene per timeline beat, end card, voice, sfx, beds, captions. */
+export const Ep04: React.FC<Ep04Props> = ({ guides = false }) => {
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
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat01Hook.tsx src/episodes/ep04/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat01Hook.tsx	2026-12-08 08:54:38
@@ -0,0 +1,79 @@
+import React from "react";
+import {
+  CoffeeRing,
+  DeskStage,
+  Folder,
+  FountainPen,
+  LighthouseStorm,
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
+ * Beat 1, the hook (Ep01-03 hook layout). Typed "STILL UNSOLVED · CASE 04" (typewriter), the stencil
+ * title "THE KEEPERS WHO VANISHED" thuds in (first stamp cue), the storm-lighthouse print slides onto the
+ * folder with a paper clip (paper cue), and the UNSOLVED stamp lands near the end of the line
+ * (second stamp cue). Storm bed under this beat. Slow camera.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(1, "typewriter"); // 3
+  const thud = sfxLocal(1, "stamp", 0); // 27
+  const paper = sfxLocal(1, "paper"); // 67
+  const unsolved = sfxLocal(1, "stamp", 1); // 141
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
+            <Typed size={36} lh={1.4} lines={["3 KEEPERS · EILEAN MÒR · 1900"]} />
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
+          scene={<LighthouseStorm drift={f / d} />}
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
+        <Typed text="STILL UNSOLVED · CASE 04" size={34} color={MANILA} progress={typed} style={{ letterSpacing: 6, fontFamily: TYPE, opacity: 0.85 }} />
+      </div>
+      <StencilTitle lines={["THE KEEPERS", { text: "WHO VANISHED", size: 116 }]} x={70} y={252} size={110} progress={title} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat02Flannan.tsx src/episodes/ep04/scenes/Beat02Flannan.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat02Flannan.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat02Flannan.tsx	2026-12-08 08:53:03
@@ -0,0 +1,43 @@
+import React from "react";
+import { DeskStage, HebridesMap, LighthouseStorm, PHOTO, Pin, Print, progressAt, rotPt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
+import { DeskBase, MAP_PRINT } from "./parts/DeskBase";
+
+// The hook's storm print, resting in the folder from the cut so it never reads empty.
+const STORM = { x: 90, y: 420, w: 680, h: 520, rot: 2.4, border: 24 };
+const NOTE = { x: 150, y: 1170, w: 700, h: 120, rot: -1.6 };
+
+/**
+ * Beat 2: the folder tab types "CASE NO. 1900-12 · FLANNAN ISLES" (first typewriter cue) over the
+ * resting storm print. The Hebrides map print slides in (paper cue) and is pinned (pin cue). The map's
+ * own dashed ring marks Eilean Mòr (no red circle stacked on it). A typed note slip,
+ * "EILEAN MÒR · OUTER HEBRIDES", types on the second typewriter cue.
+ */
+export const Beat02Flannan: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const [tw1, tw2] = sfxLocalAll(2, "typewriter"); // 3, 90
+  const paper = sfxLocal(2, "paper"); // 30
+  const pin = sfxLocal(2, "pin"); // 60
+  const tab = progressAt(f, tw1, 36);
+  const map = progressAt(f, paper - 3, 24);
+  const noteIn = progressAt(f, tw2 - 12, 12);
+  const noteType = progressAt(f, tw2, 34);
+  const n = slideIn(noteIn, "left");
+  const [px, py] = rotPt(
+    [MAP_PRINT.x + MAP_PRINT.w / 2, MAP_PRINT.y + 18],
+    [MAP_PRINT.x + MAP_PRINT.w / 2, MAP_PRINT.y + MAP_PRINT.h / 2],
+    MAP_PRINT.rot,
+  );
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={1.6}>
+      <DeskBase tab={tab} />
+      <Print {...STORM} scene={<LighthouseStorm drift={0.5} />} />
+      <Print {...MAP_PRINT} enter={map} from="right" label="EXHIBIT A · CHART, 1900" scene={<HebridesMap highlight="flannan" drift={f / d} />} />
+      {map >= 1 ? <Pin x={px} y={py} progress={progressAt(f, pin - 3, 4)} /> : null}
+      {noteIn > 0 ? (
+        <Sheet {...NOTE} color={PHOTO} shadow={n.lift} transform={n.transform} opacity={n.opacity}>
+          <Typed text="EILEAN MÒR · OUTER HEBRIDES" x={36} y={34} size={44} progress={noteType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat03Keepers.tsx src/episodes/ep04/scenes/Beat03Keepers.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat03Keepers.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat03Keepers.tsx	2026-12-08 08:53:03
@@ -0,0 +1,59 @@
+import React from "react";
+import { DeskStage, HebridesMap, IndexCard, Pin, Print, progressAt, rotPt } from "../../../kit";
+import { BeatProps, sfxLocalAll, sfxLocal } from "../timeline";
+import { DeskBase, MAP_PRINT } from "./parts/DeskBase";
+
+const TITLE = "KEEPERS ON DUTY";
+const NAMES = ["JAMES DUCAT · PRINCIPAL", "THOMAS MARSHALL", "DONALD MACARTHUR · OCCASIONAL"];
+const CARD = { x: 70, y: 860, w: 880, h: 400, rot: -1.4 };
+/** Frames each typed line takes to type on. */
+const SPAN = 22;
+
+/**
+ * Typed characters revealed at beat-local frame f: the title from the first typewriter cue, then each
+ * name from its own typewriter cue (one cue per name, each on the spoken name). Converted to the
+ * IndexCard's 0..1 typeProgress (which is linear in characters across title + lines).
+ */
+const typeProgress = (f: number, starts: number[]) => {
+  const parts = [TITLE, ...NAMES];
+  const total = parts.reduce((n, s) => n + s.length, 0);
+  let shown = 0;
+  parts.forEach((s, i) => {
+    shown += Math.round(progressAt(f, starts[i], SPAN) * s.length);
+  });
+  return shown / total;
+};
+
+/**
+ * Beat 3: the roster card slides in over the resting map print (paper cue), types "KEEPERS ON DUTY"
+ * (first typewriter cue), then the three names one by one, each on its own typewriter cue as it is
+ * spoken. Names only: no portraits, no figures. A red pin holds the card.
+ */
+export const Beat03Keepers: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(3, "paper"); // 0
+  const tws = sfxLocalAll(3, "typewriter"); // 9, 57, 92, 125
+  const enter = progressAt(f, paper, 22);
+  const [px, py] = rotPt(
+    [MAP_PRINT.x + MAP_PRINT.w / 2, MAP_PRINT.y + 18],
+    [MAP_PRINT.x + MAP_PRINT.w / 2, MAP_PRINT.y + MAP_PRINT.h / 2],
+    MAP_PRINT.rot,
+  );
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={2.3}>
+      <DeskBase />
+      <Print {...MAP_PRINT} label="EXHIBIT A · CHART, 1900" scene={<HebridesMap highlight="flannan" drift={0.5 + f / d / 2} />} />
+      <Pin x={px} y={py} />
+      <IndexCard
+        {...CARD}
+        title={TITLE}
+        lines={NAMES}
+        size={44}
+        titleSize={40}
+        typeProgress={typeProgress(f, tws)}
+        enter={enter}
+        from="left"
+        pin={{ x: 820, y: 26 }}
+      />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat04LightOut.tsx src/episodes/ep04/scenes/Beat04LightOut.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat04LightOut.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat04LightOut.tsx	2026-12-08 08:53:03
@@ -0,0 +1,32 @@
+import React from "react";
+import { DeskStage, PHOTO, Print, progressAt, Sheet, slideIn, SteamerDarkLight, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+
+const PR = { ...BIG_PRINT, rot: 1.2 };
+const TAG = { x: 330, y: 1168, w: 600, h: 130, rot: 2.2 };
+
+/**
+ * Beat 4: the night print of a steamer passing the dark lighthouse slides in (paper cue). As
+ * "December fifteenth" ends, a tag slip slides in and types "15 DEC 1900 · LIGHT NOT LIT"
+ * (typewriter cue). Caption keyword LIGHT WAS OUT.
+ */
+export const Beat04LightOut: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(4, "paper"); // 0
+  const tw = sfxLocal(4, "typewriter"); // 42
+  const enter = progressAt(f, paper, 24);
+  const tagIn = progressAt(f, tw - 12, 12);
+  const tagType = progressAt(f, tw, 36);
+  const t = slideIn(tagIn, "right");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={3.7}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="left" pin={{ x: 466, y: 18 }} label="EXHIBIT B · NIGHT, 15 DEC" scene={<SteamerDarkLight drift={f / d} />} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed lines={["15 DEC 1900", "LIGHT NOT LIT"]} x={34} y={14} size={40} lh={1.25} progress={tagType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat05Relief.tsx src/episodes/ep04/scenes/Beat05Relief.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat05Relief.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat05Relief.tsx	2026-12-08 08:55:10
@@ -0,0 +1,41 @@
+import React from "react";
+import { DeskStage, PHOTO, Pin, Print, progressAt, RED, ReliefShipSeas, Sheet, Typed } from "../../../kit";
+import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
+import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+
+const PR = { ...BIG_PRINT, rot: -1.4 };
+const SLIP = { x: 540, y: 1050, w: 390, h: 250, rot: -4 };
+
+/**
+ * Beat 5: the relief ship in heavy seas slides in (first paper cue). On "December twenty-sixth" a
+ * calendar slip drops in (second paper cue), is pinned, and types "15–26 DEC" over a big
+ * "11 DAYS" (typewriter cue). Storm bed under this beat.
+ */
+export const Beat05Relief: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const [paper1, paper2] = sfxLocalAll(5, "paper"); // 0, 54
+  const tw = sfxLocal(5, "typewriter"); // 60
+  const enter = progressAt(f, paper1, 24);
+  const drop = progressAt(f, paper2 - 8, 10);
+  const type = progressAt(f, tw, 30);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={4.4}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="right" pin={{ x: 466, y: 18 }} label="EXHIBIT C · HESPERUS" scene={<ReliefShipSeas drift={f / d} />} />
+      {drop > 0 ? (
+        <Sheet
+          {...SLIP}
+          color={PHOTO}
+          transform={`translateY(${(1 - drop) * -60}px)`}
+          opacity={Math.min(1, drop * 4)}
+          shadow={1 + (1 - drop)}
+        >
+          {/* calendar-page header bar (red rule as on the index cards) */}
+          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 14, background: RED, opacity: 0.8 }} />
+          <Typed text="15–26 DEC" x={34} y={40} size={40} progress={Math.min(1, type * 2)} />
+          <Typed text="11 DAYS" x={28} y={108} size={80} progress={Math.max(0, type * 2 - 1)} style={{ letterSpacing: 2 }} />
+          <Pin x={200} y={30} size={30} progress={progressAt(f, paper2 + 1, 4)} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat06Empty.tsx src/episodes/ep04/scenes/Beat06Empty.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/Beat06Empty.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/Beat06Empty.tsx	2026-12-08 08:53:03
@@ -0,0 +1,38 @@
+import React from "react";
+import { DeskStage, KeepersKitchen, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+
+const PR = { ...BIG_PRINT, rot: 1 };
+const LIST = { x: 110, y: 1140, w: 640, h: 170, rot: -1.8 };
+const L1 = "KEEPERS: NONE";
+const L2 = "CLOCK: STOPPED";
+
+/**
+ * Beat 6: the keepers' kitchen print (bare table, one upright chair, cold range, stopped wall clock;
+ * the hand position is decoration, never captioned) slides in (paper cue). A checklist slip types
+ * "KEEPERS: NONE" on "empty" and then "CLOCK: STOPPED" heading into "the clock had stopped", both
+ * inside the one typewriter cue; the clock sfx ticks and stops under it. Caption keyword EMPTY.
+ */
+export const Beat06Empty: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(6, "paper"); // 0
+  const tw = sfxLocal(6, "typewriter"); // 9
+  const enter = progressAt(f, paper, 24);
+  const listIn = progressAt(f, tw - 9, 10);
+  // line 1 types over 9-29; line 2 over 36-54, still inside the 45-frame typewriter clip
+  const n1 = Math.round(progressAt(f, tw, 20) * L1.length);
+  const n2 = Math.round(progressAt(f, tw + 27, 18) * L2.length);
+  const type = (n1 + n2) / (L1.length + L2.length);
+  const s = slideIn(listIn, "left");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.2}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="left" pin={{ x: 466, y: 18 }} label="EXHIBIT D · KITCHEN, 26 DEC" scene={<KeepersKitchen drift={f / d} />} />
+      {listIn > 0 ? (
+        <Sheet {...LIST} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
+          <Typed lines={[L1, L2]} x={36} y={20} size={48} lh={1.35} progress={type} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/parts/DeskBase.tsx src/episodes/ep04/scenes/parts/DeskBase.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/parts/DeskBase.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/parts/DeskBase.tsx	2026-12-08 08:52:06
@@ -0,0 +1,30 @@
+import React from "react";
+import { CoffeeRing, Folder, FountainPen, TabLabel } from "../../../../kit";
+
+export const CASE_LABEL = "CASE NO. 1900-12 · FLANNAN ISLES";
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
+ * (coatCentre, WEST_LANDING_CREVICE, ...) map exactly via printPoint. Label margin 72.
+ */
+export const BIG_PRINT = { x: 74, y: 372, w: 932, h: 780, border: 26, bottom: 72 } as const;
+
+/** The beat 2 map print, also resting under beat 3's roster card. */
+export const MAP_PRINT = { ...BIG_PRINT, rot: -1 } as const;
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/parts/Placeholder.tsx src/episodes/ep04/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep04/scenes/parts/Placeholder.tsx	2026-12-08 08:52:06
@@ -0,0 +1,24 @@
+import React from "react";
+import { DeskStage, MARKER, RED, Sheet, Typed } from "../../../../kit";
+import { BeatProps } from "../../timeline";
+import { DeskBase } from "./DeskBase";
+
+/**
+ * Stand-in for beats Task 4 still has to build: the desk, the folder and a typed note.
+ * Replace by creating scenes/BeatNN*.tsx and swapping it into SCENES in Ep04.tsx.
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
diff -ruN -x l docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/timeline.ts src/episodes/ep04/timeline.ts
--- docs/superpowers/sdd-ep04/snap/base3/src/episodes/ep04/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep04/timeline.ts	2026-12-08 08:51:49
@@ -0,0 +1,138 @@
+import raw from "../../../episodes/ep04-flannan-isles/timeline.json";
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
+/** Frame source of truth: episodes/ep04-flannan-isles/timeline.json (sfx frames are absolute). 1840 frames. */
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
+ * ep04 clock 1.60, wave 2.00, storm 4.40 (bed).
+ * Every one-shot in timeline.json currently ends inside its beat (beat 3's last typewriter 457+45 = 502,
+ * exactly the beat end); SfxTrack caps and fades any that won't.
+ */
+export const SFX_LEN: Record<string, number> = {
+  "shared/sfx/endsting.wav": 75,
+  "shared/sfx/folder.wav": 15,
+  "shared/sfx/paper.wav": 16,
+  "shared/sfx/pin.wav": 12,
+  "shared/sfx/roomtone.wav": 222,
+  "shared/sfx/stamp.wav": 18,
+  "shared/sfx/typewriter.wav": 45,
+  "ep04/sfx/clock.wav": 48,
+  "ep04/sfx/wave.wav": 60,
+  "ep04/sfx/storm.wav": 132,
+};
+
+/**
+ * Voiced segments of each VO clip, in seconds from the clip start. Measured with
+ *   ffmpeg -i public/ep04/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
+ * No clip has leading or trailing silence above 0.15 s, so each last segment ends at the clip length.
+ * RE-MEASURE if any VO clip is regenerated.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [[0, 1.591], [1.918, 5.457]],
+  2: [[0, 4.753]],
+  3: [[0, 1.255], [1.894, 2.676], [3.078, 3.965], [4.312, 5.406]],
+  4: [[0, 1.271], [1.625, 3.7]],
+  5: [[0, 3.661]],
+  6: [[0, 1.363], [1.907, 3.035], [3.53, 5.512]],
+  7: [[0, 1.884], [2.362, 4.208]],
+  8: [[0, 1.074], [1.262, 2.365], [2.696, 5.536]],
+  9: [[0, 0.955], [1.112, 1.894]],
+  10: [[0, 3.226], [3.881, 5.557], [5.738, 7.593]],
+  11: [[0, 1.812], [2.41, 5.654]],
+};
+
+/**
+ * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
+ * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
+ */
+export const CAPTION_CHUNKS: Record<number, string[][]> = {
+  1: [["In December 1900,"], ["three lighthouse keepers [vanished]", "from a tiny Scottish island."]],
+  2: [["The [Flannan Isles] lighthouse", "stood on a lonely rock", "off the west coast of Scotland."]],
+  3: [["[Three men] kept the light:"], ["James Ducat,"], ["Thomas Marshall,"], ["and Donald MacArthur."]],
+  4: [["On December 15th,"], ["a passing ship noticed", "the [light was out]."]],
+  5: [["[Storms] kept the relief boat away", "until December 26th."]],
+  6: [["The station was [empty]."], ["The clock had stopped."], ["The fire hadn't been lit for days."]],
+  7: [["Two sets of oilskins were gone."], ["One was still [hanging]", "on its hook."]],
+  8: [["At the [west landing],"], ["railings were bent,"], ["and a heavy box had been torn", "from high on the cliff."]],
+  9: [["[No bodies]"], ["were ever found."]],
+  10: [["The official report said", "a [huge wave] swept them away."], ["Others think one man fell,"], ["and the others were lost", "trying to save him."]],
+  11: [["The light still shines today."], ["But [no one knows]", "what happened to the keepers", "of Flannan Isles."]],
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
--- docs/superpowers/sdd-ep04/snap/base3/package.json	2026-12-08 08:49:10
+++ package.json	2026-12-08 08:53:03
@@ -16,6 +16,7 @@
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
+    "stills:ep04": "node scripts/render_beat_stills.mjs ep04",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-mary-celeste.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-roanoke.mp4 --codec=h264",
     "render:ep03": "remotion render src/index.ts Ep03 out/ep03-voynich.mp4 --codec=h264"
