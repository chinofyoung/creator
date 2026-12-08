# Ep10 Task 3 review package (other episodes excluded; Root.tsx may include Ep08/Ep09 lines — only Ep10 is this task)
## package.json diff
```diff
--- docs/superpowers/sdd-ep10/snap/base3/package.json	2026-12-08 11:22:19
+++ package.json	2026-12-08 11:37:43
@@ -27,12 +27,15 @@
     "stills:ep07": "node scripts/render_beat_stills.mjs ep07",
     "stills:ep08": "node scripts/render_beat_stills.mjs ep08",
     "stills:ep09": "node scripts/render_beat_stills.mjs ep09",
+    "stills:ep10": "node scripts/render_beat_stills.mjs ep10",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-mary-celeste.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-roanoke.mp4 --codec=h264",
     "render:ep03": "remotion render src/index.ts Ep03 out/ep03-voynich.mp4 --codec=h264",
     "render:ep04": "remotion render src/index.ts Ep04 out/ep04-flannan-isles.mp4 --codec=h264",
     "render:ep05": "remotion render src/index.ts Ep05 out/ep05-db-cooper.mp4 --codec=h264",
-    "render:ep06": "remotion render src/index.ts Ep06 out/ep06-wow-signal.mp4 --codec=h264"
+    "render:ep06": "remotion render src/index.ts Ep06 out/ep06-wow-signal.mp4 --codec=h264",
+    "render:ep07": "remotion render src/index.ts Ep07 out/ep07-amelia-earhart.mp4 --codec=h264",
+    "render:ep08": "remotion render src/index.ts Ep08 out/ep08-max-headroom.mp4 --codec=h264"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",
```
## src diff
```diff
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/Root.tsx	2026-12-08 11:22:19
+++ src/Root.tsx	2026-12-08 11:32:12
@@ -27,6 +27,8 @@
 import { timeline as ep08Timeline } from "./episodes/ep08/timeline";
 import { Ep09 } from "./episodes/ep09/Ep09";
 import { timeline as ep09Timeline } from "./episodes/ep09/timeline";
+import { Ep10 } from "./episodes/ep10/Ep10";
+import { timeline as ep10Timeline } from "./episodes/ep10/timeline";
 import { KitSheetEp08, KIT08_W, KIT08_H } from "./KitSheetEp08";
 import { KitSheetEp09, KIT09_W, KIT09_H } from "./KitSheetEp09";
 import { KitSheetEp10, KIT10_W, KIT10_H } from "./KitSheetEp10";
@@ -124,6 +126,15 @@
       fps={ep09Timeline.fps}
       width={ep09Timeline.width}
       height={ep09Timeline.height}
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
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/Ep10.tsx src/episodes/ep10/Ep10.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/Ep10.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/Ep10.tsx	2026-12-08 11:29:41
@@ -0,0 +1,74 @@
+import React from "react";
+import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
+import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
+import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Island } from "./scenes/Beat02Island";
+import { Beat03Hollow } from "./scenes/Beat03Hollow";
+import { Beat04Legend } from "./scenes/Beat04Legend";
+import { Beat05Accounts } from "./scenes/Beat05Accounts";
+import { Beat06Record } from "./scenes/Beat06Record";
+import { Placeholder } from "./scenes/parts/Placeholder";
+
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Island,
+  3: Beat03Hollow,
+  4: Beat04Legend,
+  5: Beat05Accounts,
+  6: Beat06Record,
+  // Task 4 swaps in Beat07Flooded, Beat08Roosevelt, Beat09Theories, Beat10Study, Beat11Unknown
+  7: Placeholder,
+  8: Placeholder,
+  9: Placeholder,
+  10: Placeholder,
+  11: Placeholder,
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
+export type Ep10Props = { guides?: boolean };
+
+/** Still Unsolved Ep10, "The Oak Island Money Pit": one scene per timeline beat, end card, voice, sfx, beds, captions. */
+export const Ep10: React.FC<Ep10Props> = ({ guides = false }) => {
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
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat01Hook.tsx src/episodes/ep10/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat01Hook.tsx	2026-12-08 11:28:48
@@ -0,0 +1,79 @@
+import React from "react";
+import {
+  CoffeeRing,
+  DeskStage,
+  Folder,
+  FountainPen,
+  IslandFog,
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
+ * Beat 1, the hook (Ep01-07 hook layout). Typed "STILL UNSOLVED · CASE 10" (typewriter), the stencil
+ * title "THE MONEY PIT" thuds in (first stamp cue), the wooded-island-in-fog print slides onto the
+ * folder with a paper clip (paper cue), and the UNSOLVED stamp lands on the second stamp cue, just
+ * after "None has ever been found." Surf bed under this beat. Slow camera.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(1, "typewriter"); // 3
+  const thud = sfxLocal(1, "stamp", 0); // 24
+  const paper = sfxLocal(1, "paper"); // 81
+  const unsolved = sfxLocal(1, "stamp", 1); // 231, just after "found." (audible end 229)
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
+            <Typed size={36} lh={1.4} lines={["OAK ISLAND · NOVA SCOTIA"]} />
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
+          scene={<IslandFog drift={f / d} />}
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
+        <Typed text="STILL UNSOLVED · CASE 10" size={34} color={MANILA} progress={typed} style={{ letterSpacing: 6, fontFamily: TYPE, opacity: 0.85 }} />
+      </div>
+      <StencilTitle lines={["THE", { text: "MONEY PIT", size: 132 }]} x={70} y={252} size={96} progress={title} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat02Island.tsx src/episodes/ep10/scenes/Beat02Island.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat02Island.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat02Island.tsx	2026-12-08 11:28:48
@@ -0,0 +1,39 @@
+import React from "react";
+import { DeskStage, IslandFog, NovaScotiaMap, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { MAP_LABEL, MAP_PRINT } from "./parts/Prints";
+
+// The hook's island print, resting in the folder from the cut so it never reads empty.
+const REST = { x: 100, y: 470, w: 820, h: 580, rot: 2.2, border: 24 };
+const TAG = { x: 150, y: 1166, w: 700, h: 100, rot: -1.4 };
+
+/**
+ * Beat 2: the folder tab types "CASE NO. 1795 · OAK ISLAND" (first typewriter cue) over the resting
+ * island print. The Nova Scotia map print slides in (paper cue) under "It's Oak Island"; its built-in
+ * dashed ring sits on the island (no red MarkerCircle on top) and arrives with the print. A tag
+ * slip types "MAHONE BAY · NOVA SCOTIA" (second typewriter cue) under "in Mahone Bay, Nova Scotia".
+ * Built-in HALIFAX / ATLANTIC tags on (42 px, inside the safe area at this placement). Surf bed.
+ */
+export const Beat02Island: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(2, "typewriter", 0); // 3
+  const paper = sfxLocal(2, "paper"); // 15
+  const tw2 = sfxLocal(2, "typewriter", 1); // 39, "in Mahone Bay" starts at ~39
+  const tab = progressAt(f, tw, 30);
+  const enter = progressAt(f, paper - 3, 24);
+  const tagIn = progressAt(f, tw2 - 8, 10);
+  const tagType = progressAt(f, tw2, 40);
+  const t = slideIn(tagIn, "left");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={1.6}>
+      <DeskBase tab={tab} />
+      {enter < 1 ? <Print {...REST} scene={<IslandFog drift={1} />} /> : null}
+      <Print {...MAP_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={MAP_LABEL} scene={<NovaScotiaMap highlight drift={f / d} />} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="MAHONE BAY · NOVA SCOTIA" x={34} y={24} size={44} progress={tagType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat03Hollow.tsx src/episodes/ep10/scenes/Beat03Hollow.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat03Hollow.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat03Hollow.tsx	2026-12-08 11:29:24
@@ -0,0 +1,59 @@
+import React from "react";
+import {
+  DeskStage,
+  easeInOutCubic,
+  MarkerArrow,
+  MarkerCircle,
+  NovaScotiaMap,
+  OAK_HOLLOW,
+  OakHollow,
+  PHOTO,
+  Print,
+  printPoint,
+  progressAt,
+  Sheet,
+  slideIn,
+  Typed,
+} from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { HOLLOW_LABEL, HOLLOW_PRINT, MAP_LABEL, MAP_PRINT } from "./parts/Prints";
+
+const TAG = { x: 330, y: 1166, w: 540, h: 100, rot: 1.6 };
+const HOLLOW = printPoint(HOLLOW_PRINT, OAK_HOLLOW.x, OAK_HOLLOW.y);
+const HRX = OAK_HOLLOW.rx * 800 * 1.15;
+const HRY = OAK_HOLLOW.ry * 620 * 1.8;
+
+/**
+ * Beat 3, the legend begins. The lone-oak-over-a-hollow print slides in over the resting map (paper
+ * cue). A tag slip types "THE STORY · 1795" (typewriter cue) under "The story goes that in 1795",
+ * labelling it legend from the first frame. On "a strange hollow" a red marker loop rings the hollow
+ * (the art's pale rim is not a dashed ring). On "and started digging" (shovel cue) a red marker
+ * arrow strikes down into the hollow. Caption keyword STORY. Surf bed under this beat.
+ */
+export const Beat03Hollow: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(3, "paper"); // 0
+  const tw = sfxLocal(3, "typewriter"); // 12
+  const shovel = sfxLocal(3, "shovel", 0, 156); // 156, "and started digging" starts at 157
+  const enter = progressAt(f, paper, 24);
+  const tagIn = progressAt(f, tw - 8, 10);
+  const tagType = progressAt(f, tw, 34);
+  // "strange hollow" ~ local 120-148: the loop draws over it
+  const loop = easeInOutCubic(progressAt(f, 122, 24));
+  const arrow = easeInOutCubic(progressAt(f, shovel, 16));
+  const t = slideIn(tagIn, "right");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 560, cy: 860 }} seed={2.3}>
+      <DeskBase />
+      {enter < 1 ? <Print {...MAP_PRINT} label={MAP_LABEL} scene={<NovaScotiaMap drift={1} />} /> : null}
+      <Print {...HOLLOW_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={HOLLOW_LABEL} scene={<OakHollow drift={f / d} />} />
+      <MarkerCircle x={HOLLOW[0]} y={HOLLOW[1]} rx={HRX} ry={HRY} rot={-3} progress={loop} seed={4} />
+      <MarkerArrow from={[HOLLOW[0] + 150, HOLLOW[1] - 230]} to={[HOLLOW[0] + 24, HOLLOW[1] - 18]} bend={0.14} strokeWidth={9} progress={arrow} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="THE STORY · 1795" x={40} y={24} size={46} progress={tagType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat04Legend.tsx src/episodes/ep10/scenes/Beat04Legend.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat04Legend.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat04Legend.tsx	2026-12-08 11:29:24
@@ -0,0 +1,35 @@
+import React from "react";
+import { DeskStage, OakHollow, Print, progressAt } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { ShaftPrint, StonePrint } from "./parts/LegendPile";
+import { HOLLOW_LABEL, HOLLOW_PRINT } from "./parts/Prints";
+
+// Clip 04 word timing (per-frame RMS): "every" ~49, "ten" ~63, "feet" ~72-90; "and a stone" from 108.
+const EVERY = 49;
+const FEET_END = 90;
+
+/**
+ * Beat 4, the legend. The cross-section print of the legendary shaft slides in over the resting hollow
+ * print (paper cue) with no platforms showing. On "every ten feet" the log platforms build top-down,
+ * 10 ft to 80 ft (layers 0 -> 8/9; the built-in 30 FT / 60 FT depth tags fade in with their layers).
+ * On "and a stone carved with strange symbols" (second paper cue) the 90 ft slab lands and the carved
+ * stone print (abstract, unreadable marks) slides in lower right. Both prints are labelled LEGEND.
+ * Caption keyword LEGEND.
+ */
+export const Beat04Legend: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(4, "paper", 0); // 0
+  const paper2 = sfxLocal(4, "paper", 1, 108); // 108, "and a stone"
+  const enter = progressAt(f, paper, 24);
+  const logs = (8 / 9) * progressAt(f, EVERY, FEET_END - EVERY);
+  const slab = progressAt(f, paper2 + 2, 10) / 9;
+  const stone = progressAt(f, paper2, 22);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={3.7}>
+      <DeskBase />
+      {enter < 1 ? <Print {...HOLLOW_PRINT} label={HOLLOW_LABEL} scene={<OakHollow drift={1} />} /> : null}
+      <ShaftPrint layers={logs + slab} enter={enter} />
+      <StonePrint enter={stone} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat05Accounts.tsx src/episodes/ep10/scenes/Beat05Accounts.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat05Accounts.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat05Accounts.tsx	2026-12-08 11:29:38
@@ -0,0 +1,33 @@
+import React from "react";
+import { DeskStage, easeInOutCubic, progressAt, slideIn, Stamp } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { AccountsSlip, ShaftPrint, StonePrint, UNVERIFIED_AT } from "./parts/LegendPile";
+
+/**
+ * Beat 5, legend versus record. The shaft and stone prints rest from beat 4. Under "But the first
+ * written accounts came decades later" a slip slides up (paper cue) and types "FIRST PRINTED ACCOUNTS
+ * / 1850s–60s" (typewriter cue). On "and that stone is long lost" the stone print fades and greys,
+ * then the UNVERIFIED stamp lands across the slip and the stone on the stamp cue, just after "lost."
+ * (audible end 150, cue 152). Caption keyword DECADES. No bed.
+ */
+export const Beat05Accounts: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(5, "paper"); // 0
+  const tw = sfxLocal(5, "typewriter"); // 9
+  const unverified = sfxLocal(5, "stamp", 0, 152); // 152
+  const slipIn = progressAt(f, paper, 12);
+  const type = progressAt(f, tw, 44); // done by 53, inside "came decades later" (ends ~83)
+  // "that stone is long lost" ~ local 112-150
+  const dim = easeInOutCubic(progressAt(f, 112, 34));
+  const stamp = progressAt(f, unverified - 7, 12); // impact at progress 0.6
+  const s = slideIn(slipIn, "bottom", 420);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={4.4}>
+      <DeskBase />
+      <ShaftPrint />
+      <StonePrint dim={dim} />
+      <AccountsSlip type={type} pin={progressAt(f, paper + 9, 4)} caret={f >= tw && f < tw + 60} lift={s.lift} transform={s.transform} opacity={s.opacity} />
+      <Stamp {...UNVERIFIED_AT} rot={-8} text="UNVERIFIED" size={80} progress={stamp} dropScale={1.3} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat06Record.tsx src/episodes/ep10/scenes/Beat06Record.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/Beat06Record.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat06Record.tsx	2026-12-08 11:42:27
@@ -0,0 +1,35 @@
+import React from "react";
+import { DeskStage, easeInOutCubic, Headframe, Print, progressAt, slideIn } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DatesSlip } from "./parts/DatesSlip";
+import { DeskBase } from "./parts/DeskBase";
+import { ShaftPrint } from "./parts/LegendPile";
+import { HEADFRAME_LABEL, HEADFRAME_PRINT } from "./parts/Prints";
+
+/**
+ * Beat 6, on record. A clean page after the cut: the legend's stone print, slip and stamp are cleared
+ * (Ep07 convention: tags and slips do not carry across a cut), and the wooden headframe-over-a-shaft
+ * print (spoil heaps either side) slides in over the resting shaft print (paper cue) on "On record:". A slip types "1861 · 1866 · 1909 · …"
+ * (typewriter cue) under "from the mid-1800s". On "crew after crew" (shovel cue) the red marker
+ * underlines the dates while the spade strokes play under the headframe. Caption keyword RECORD.
+ */
+export const Beat06Record: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(6, "paper"); // 0
+  const tw = sfxLocal(6, "typewriter"); // 39, "from the mid-1800s" 39-87
+  const shovel = sfxLocal(6, "shovel", 0, 99); // 99, "crew after crew" starts at 98
+  const enter = progressAt(f, paper, 24);
+  const slipIn = progressAt(f, tw - 10, 10);
+  const type = progressAt(f, tw, 42);
+  const under = easeInOutCubic(progressAt(f, shovel, 18));
+  const s = slideIn(slipIn, "left");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.2}>
+      <DeskBase />
+      {enter < 1 ? <ShaftPrint /> : null}
+      <Print {...HEADFRAME_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={HEADFRAME_LABEL} scene={<Headframe drift={f / d} />} />
+      {slipIn > 0 ? (
+        <DatesSlip type={type} pin={progressAt(f, tw - 1, 4)} under={under} caret={f >= tw && f < tw + 50} lift={s.lift} transform={s.transform} opacity={s.opacity} />
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/DatesSlip.tsx src/episodes/ep10/scenes/parts/DatesSlip.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/DatesSlip.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/parts/DatesSlip.tsx	2026-12-08 11:28:12
@@ -0,0 +1,27 @@
+import React from "react";
+import { PHOTO, Pin, Sheet, Typed } from "../../../../kit";
+import { MarkerUnderline } from "./Underline";
+
+/** The "1861 · 1866 · 1909 · …" slip (frame coords), below the headframe print. */
+export const DATES_SLIP = { x: 120, y: 1150, w: 720, h: 116, rot: -1.4 } as const;
+const DATES = "1861 · 1866 · 1909 · …";
+const SIZE = 50;
+// Special Elite advance ~0.56 em: 22 chars at 50 px is ~616 px.
+const TEXT_W = DATES.length * SIZE * 0.56;
+
+/** `type` types the dates; `under` draws the red marker underline beneath them ("crew after crew"). */
+export const DatesSlip: React.FC<{ type?: number; pin?: number; under?: number; caret?: boolean; lift?: number; transform?: string; opacity?: number }> = ({
+  type = 1,
+  pin = 1,
+  under = 1,
+  caret = false,
+  lift,
+  transform,
+  opacity,
+}) => (
+  <Sheet {...DATES_SLIP} color={PHOTO} shadow={lift} transform={transform} opacity={opacity}>
+    <Typed text={DATES} x={36} y={26} size={SIZE} progress={type} caret={caret} />
+    <MarkerUnderline x={36} y={26 + SIZE * 1.18} w={TEXT_W} progress={under} />
+    <Pin x={DATES_SLIP.w - 44} y={20} size={30} progress={pin} />
+  </Sheet>
+);
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/DeskBase.tsx src/episodes/ep10/scenes/parts/DeskBase.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/DeskBase.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/parts/DeskBase.tsx	2026-12-08 11:28:10
@@ -0,0 +1,22 @@
+import React from "react";
+import { CoffeeRing, Folder, FountainPen, TabLabel } from "../../../../kit";
+
+/** No month: the legend gives only the year (controller ruling), and the year itself is legend. */
+export const CASE_LABEL = "CASE NO. 1795 · OAK ISLAND";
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
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/LegendPile.tsx src/episodes/ep10/scenes/parts/LegendPile.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/LegendPile.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/parts/LegendPile.tsx	2026-12-08 11:43:03
@@ -0,0 +1,36 @@
+import React from "react";
+import { CarvedStone, LogShaftSection, PHOTO, Pin, Print, Sheet, Typed } from "../../../../kit";
+import { SHAFT_LABEL, SHAFT_PRINT, STONE_LABEL, STONE_PRINT } from "./Prints";
+
+/** "First printed accounts" slip (frame coords), over the stone print's left edge. */
+export const ACCOUNTS_SLIP = { x: 96, y: 1100, w: 640, h: 178, rot: -1.6 } as const;
+const ACCOUNTS = ["FIRST PRINTED ACCOUNTS", "1850s–60s"];
+/** UNVERIFIED stamp centre (frame coords): across the slip and the stone print. */
+export const UNVERIFIED_AT = { x: 560, y: 1168 } as const;
+
+/** The log-shaft print (beat 4 slides it in; rests in 5 and 6). `layers` 0..1 builds the platforms. */
+export const ShaftPrint: React.FC<{ layers?: number; enter?: number }> = ({ layers = 1, enter = 1 }) => (
+  <Print {...SHAFT_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={SHAFT_LABEL} scene={<LogShaftSection layers={layers} />} />
+);
+
+/** The carved-stone print. `dim` 0..1 fades it toward the desk ("that stone is long lost"). */
+export const StonePrint: React.FC<{ enter?: number; dim?: number }> = ({ enter = 1, dim = 0 }) => (
+  <div style={{ position: "absolute", inset: 0, opacity: 1 - 0.5 * dim, filter: dim > 0 ? `grayscale(${0.6 * dim})` : undefined }}>
+    <Print {...STONE_PRINT} enter={enter} from="right" clip={{ x: 300, rot: 8 }} label={STONE_LABEL} labelSize={34} scene={<CarvedStone />} />
+  </div>
+);
+
+/** The typed "FIRST PRINTED ACCOUNTS · 1850s–60s" slip. */
+export const AccountsSlip: React.FC<{ type?: number; pin?: number; caret?: boolean; lift?: number; transform?: string; opacity?: number }> = ({
+  type = 1,
+  pin = 1,
+  caret = false,
+  lift,
+  transform,
+  opacity,
+}) => (
+  <Sheet {...ACCOUNTS_SLIP} color={PHOTO} shadow={lift} transform={transform} opacity={opacity}>
+    <Typed lines={ACCOUNTS} x={38} y={28} size={46} lh={1.45} progress={type} caret={caret} />
+    <Pin x={ACCOUNTS_SLIP.w - 46} y={22} size={30} progress={pin} />
+  </Sheet>
+);
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/Placeholder.tsx src/episodes/ep10/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/parts/Placeholder.tsx	2026-12-08 11:28:11
@@ -0,0 +1,18 @@
+import React from "react";
+import { DeskStage, Headframe, Print } from "../../../../kit";
+import { BeatProps } from "../../timeline";
+import { DeskBase } from "./DeskBase";
+import { HEADFRAME_LABEL, HEADFRAME_PRINT } from "./Prints";
+import { DatesSlip } from "./DatesSlip";
+
+/**
+ * Temporary stand-in for beats 7-11 (Task 4 replaces each): the beat 6 headframe print and dates slip
+ * at rest, with the default drift and push-in, so the cut never lands on an empty desk.
+ */
+export const Placeholder: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
+  <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.1}>
+    <DeskBase />
+    <Print {...HEADFRAME_PRINT} pin={{ x: 426, y: 18 }} label={HEADFRAME_LABEL} scene={<Headframe drift={f / d} />} />
+    <DatesSlip />
+  </DeskStage>
+);
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/Prints.tsx src/episodes/ep10/scenes/parts/Prints.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/Prints.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/parts/Prints.tsx	2026-12-08 11:28:10
@@ -0,0 +1,36 @@
+/**
+ * Evidence print slots (frame coords). Each full-size image area is exactly 800 x 620 (w - 2*26 = 800,
+ * h - 26 - 72 = 620), so the oakisland-* anchors map exactly via printPoint and built-in tags render
+ * at their designed 42 px (>= 32 px).
+ */
+const SLOT = { w: 852, h: 718, border: 26, bottom: 72 } as const;
+
+/**
+ * Beat 2 Nova Scotia map, built-in dashed ring and HALIFAX / ATLANTIC tags on. At x 90 the HALIFAX tag
+ * spans frame x ~604-806, y ~520-577; ATLANTIC x ~546-774, y ~838-895 (42 px): inside the safe area.
+ */
+export const MAP_PRINT = { ...SLOT, x: 90, y: 392, rot: -0.8 } as const;
+export const MAP_LABEL = "EXHIBIT A · MAHONE BAY";
+
+/** Beat 3 oak-and-hollow print (rests under the beat 4 shaft as it slides in). */
+export const HOLLOW_PRINT = { ...SLOT, x: 100, y: 380, rot: 1.1 } as const;
+export const HOLLOW_LABEL = "EXHIBIT B · THE HOLLOW";
+
+/**
+ * Beats 4-6 legendary log shaft. Sits high (like Ep07's radio print) so the stone print below clears
+ * its label. Built-in depth tags 30/60/90 FT on: frame x ~212-330, y ~504-946, 42 px.
+ * Label kept short so it ends before the stone print's left edge (x 500).
+ */
+export const SHAFT_PRINT = { ...SLOT, x: 92, y: 352, rot: -0.9 } as const;
+export const SHAFT_LABEL = "EXHIBIT C · LEGEND";
+
+/**
+ * Beats 4-6 carved stone, a smaller print laid lower right over the shaft print's corner, below its
+ * 90 ft slab. Image area 380 x 295 (800:620), so the stone's abstract marks stay unreadable at any size.
+ */
+export const STONE_PRINT = { x: 500, y: 945, w: 420, h: 386, border: 20, bottom: 71, rot: 2.2 } as const;
+export const STONE_LABEL = "EXHIBIT D · LEGEND";
+
+/** Beat 6 headframe-over-the-shaft print (rests in the beat 7-11 placeholders). */
+export const HEADFRAME_PRINT = { ...SLOT, x: 100, y: 372, rot: 1.0 } as const;
+export const HEADFRAME_LABEL = "EXHIBIT E · THE MONEY PIT";
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/Underline.tsx src/episodes/ep10/scenes/parts/Underline.tsx
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/scenes/parts/Underline.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/parts/Underline.tsx	2026-12-08 11:26:44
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
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/timeline.ts src/episodes/ep10/timeline.ts
--- docs/superpowers/sdd-ep10/snap/base3/src/episodes/ep10/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep10/timeline.ts	2026-12-08 11:27:04
@@ -0,0 +1,138 @@
+import raw from "../../../episodes/ep10-oak-island/timeline.json";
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
+/** Frame source of truth: episodes/ep10-oak-island/timeline.json (sfx frames are absolute). 1951 frames (65.0 s). */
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
+ * ep10 shovel 2.00, flood 2.00, surf 4.40 (bed).
+ * SfxTrack caps and fades any one-shot that would run past its beat (shovel in beat 3, flood in beat 7).
+ */
+export const SFX_LEN: Record<string, number> = {
+  "shared/sfx/endsting.wav": 75,
+  "shared/sfx/folder.wav": 15,
+  "shared/sfx/paper.wav": 16,
+  "shared/sfx/pin.wav": 12,
+  "shared/sfx/roomtone.wav": 222,
+  "shared/sfx/stamp.wav": 18,
+  "shared/sfx/typewriter.wav": 45,
+  "ep10/sfx/shovel.wav": 60,
+  "ep10/sfx/flood.wav": 60,
+  "ep10/sfx/surf.wav": 132,
+};
+
+/**
+ * Voiced segments of each VO clip, in seconds from the clip start. Measured with
+ *   ffmpeg -i public/ep10/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
+ * No clip has leading silence above 0.15 s; clip 06 has 0.25 s of trailing silence (its last segment
+ * ends at 5.669). Every other last segment ends at the clip length.
+ * RE-MEASURE if any VO clip is regenerated.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [[0, 2.086], [2.404, 5.182], [5.673, 7.408]],
+  2: [[0, 0.955], [1.286, 3.151]],
+  3: [[0, 2.589], [2.92, 4.985], [5.224, 6.167]],
+  4: [[0, 3.107], [3.609, 5.903]],
+  5: [[0, 2.76], [3.107, 5.037]],
+  6: [[0, 0.686], [1.286, 2.908], [3.272, 5.669]],
+  7: [[0, 1.697], [2.015, 3.568]],
+  8: [[0, 3.604]],
+  9: [[0, 2.073], [2.622, 4.536], [4.786, 5.84]],
+  10: [[0, 3.365], [3.624, 5.825]],
+  11: [[0, 1.266], [1.814, 3.149], [3.352, 4.2], [4.383, 5.358]],
+};
+
+/**
+ * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
+ * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
+ */
+export const CAPTION_CHUNKS: Record<number, string[][]> = {
+  1: [["For over [150 years],"], ["people have dug for treasure", "on one small island."], ["None has ever been found."]],
+  2: [["It's [Oak Island],"], ["in Mahone Bay, Nova Scotia."]],
+  3: [["The [story] goes", "that in 1795,"], ["a teenager found", "a strange hollow,"], ["and started digging."]],
+  4: [["[Legend] says diggers hit logs", "every ten feet,"], ["and a stone carved", "with strange symbols."]],
+  5: [["But the first written accounts", "came [decades] later,"], ["and that stone is long lost."]],
+  6: [["On [record]:"], ["from the mid-1800s,"], ["crew after crew dug", "into the Money Pit."]],
+  7: [["And again and again,"], ["seawater [flooded] in."]],
+  8: [["Even a young [Franklin Roosevelt]", "joined a dig in 1909."]],
+  9: [["Some believe something", "was buried below."], ["Others suspect a [natural sinkhole],"], ["fed by the tides."]],
+  10: [["A 1995 study suggested", "the flooding was [natural],"], ["and found no sign", "of man-made tunnels."]],
+  11: [["The digging goes on."], ["But [no one knows]"], ["what, if anything,"], ["lies at the bottom."]],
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
```
