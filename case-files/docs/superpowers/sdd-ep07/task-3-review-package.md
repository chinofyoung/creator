# Ep07 Task 3 review package (Ep08 concurrent art files excluded; Root.tsx may include Ep08 KitSheetEp08 lines — not this task)

## package.json diff
```diff
--- docs/superpowers/sdd-ep07/snap/base3/package.json	2026-12-08 10:39:22
+++ package.json	2026-12-08 10:44:53
@@ -15,16 +15,20 @@
     "still:kit05": "remotion still src/index.ts KitSheetEp05 docs/screenshots/kit-sheet-ep05.png",
     "still:kit06": "remotion still src/index.ts KitSheetEp06 docs/screenshots/kit-sheet-ep06.png",
     "still:kit07": "remotion still src/index.ts KitSheetEp07 docs/screenshots/kit-sheet-ep07.png",
+    "still:kit08": "remotion still src/index.ts KitSheetEp08 docs/screenshots/kit-sheet-ep08.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
     "stills:ep04": "node scripts/render_beat_stills.mjs ep04",
     "stills:ep05": "node scripts/render_beat_stills.mjs ep05",
     "stills:ep06": "node scripts/render_beat_stills.mjs ep06",
+    "stills:ep07": "node scripts/render_beat_stills.mjs ep07",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-mary-celeste.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-roanoke.mp4 --codec=h264",
     "render:ep03": "remotion render src/index.ts Ep03 out/ep03-voynich.mp4 --codec=h264",
-    "render:ep04": "remotion render src/index.ts Ep04 out/ep04-flannan-isles.mp4 --codec=h264"
+    "render:ep04": "remotion render src/index.ts Ep04 out/ep04-flannan-isles.mp4 --codec=h264",
+    "render:ep05": "remotion render src/index.ts Ep05 out/ep05-db-cooper.mp4 --codec=h264",
+    "render:ep06": "remotion render src/index.ts Ep06 out/ep06-wow-signal.mp4 --codec=h264"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",
```

## src diff
```diff
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/Root.tsx	2026-12-08 10:39:22
+++ src/Root.tsx	2026-12-08 10:44:46
@@ -21,9 +21,13 @@
 import { timeline as ep05Timeline } from "./episodes/ep05/timeline";
 import { Ep06 } from "./episodes/ep06/Ep06";
 import { timeline as ep06Timeline } from "./episodes/ep06/timeline";
+import { Ep07 } from "./episodes/ep07/Ep07";
+import { timeline as ep07Timeline } from "./episodes/ep07/timeline";
+import { KitSheetEp08, KIT08_W, KIT08_H } from "./KitSheetEp08";
 
 export const RemotionRoot: React.FC = () => (
   <>
+    <Still id="KitSheetEp08" component={KitSheetEp08} width={KIT08_W} height={KIT08_H} />
     <Still id="NoirHook" component={NoirHook} width={1080} height={1920} />
     <Still id="NoirBeat" component={NoirBeat} width={1080} height={1920} />
     <Still id="KitSheet" component={KitSheet} width={KIT_W} height={KIT_H} />
@@ -85,6 +89,15 @@
       fps={ep06Timeline.fps}
       width={ep06Timeline.width}
       height={ep06Timeline.height}
+      defaultProps={{ guides: false }}
+    />
+    <Composition
+      id="Ep07"
+      component={Ep07}
+      durationInFrames={ep07Timeline.totalFrames}
+      fps={ep07Timeline.fps}
+      width={ep07Timeline.width}
+      height={ep07Timeline.height}
       defaultProps={{ guides: false }}
     />
   </>
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/Ep07.tsx src/episodes/ep07/Ep07.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/Ep07.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/Ep07.tsx	2026-12-08 10:42:12
@@ -0,0 +1,73 @@
+import React from "react";
+import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
+import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
+import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Route } from "./scenes/Beat02Route";
+import { Beat03Crew } from "./scenes/Beat03Crew";
+import { Beat04Howland } from "./scenes/Beat04Howland";
+import { Beat05Itasca } from "./scenes/Beat05Itasca";
+import { Beat06Message } from "./scenes/Beat06Message";
+import { makePlaceholder } from "./scenes/parts/Placeholder";
+
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). Beats 7-11: Task 4. */
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Route,
+  3: Beat03Crew,
+  4: Beat04Howland,
+  5: Beat05Itasca,
+  6: Beat06Message,
+  7: makePlaceholder(7, "8:43 AM · LINE 157 337"),
+  8: makePlaceholder(8, "SEARCH ENDS 19 JUL 1937 · NO TRACE"),
+  9: makePlaceholder(9, "TWO THEORIES · UNPROVEN x2"),
+  10: makePlaceholder(10, "2024 SONAR TARGET · RULED OUT"),
+  11: makePlaceholder(11, "FOLDER CLOSES · CASE OPEN"),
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
+export type Ep07Props = { guides?: boolean };
+
+/** Still Unsolved Ep07, "Amelia Earhart": one scene per timeline beat, end card, voice, sfx, beds, captions. */
+export const Ep07: React.FC<Ep07Props> = ({ guides = false }) => {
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
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat01Hook.tsx src/episodes/ep07/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat01Hook.tsx	2026-12-08 10:42:36
@@ -0,0 +1,80 @@
+import React from "react";
+import {
+    CoffeeRing,
+  ElectraOverSea,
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
+ * Beat 1, the hook (Ep01-06 hook layout). Typed "STILL UNSOLVED · CASE 07" (typewriter), the stencil
+ * title "LOST OVER THE PACIFIC" thuds in (first stamp cue), the Electra-over-the-sea print slides onto
+ * the folder with a paper clip (paper cue, engine drone under it), and the UNSOLVED stamp lands on the
+ * second stamp cue, just after "never found." Ocean bed under this beat. Slow camera.
+ * The plane is a distant plan-view silhouette, climbing: no crash imagery, no people.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(1, "typewriter"); // 3
+  const thud = sfxLocal(1, "stamp", 0); // 24
+  const paper = sfxLocal(1, "paper"); // 61 (engine drone starts with it)
+  const unsolved = sfxLocal(1, "stamp", 1); // 188, just after "never found."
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
+            <Typed size={36} lh={1.4} lines={["A. EARHART · JULY 1937"]} />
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
+          scene={<ElectraOverSea drift={f / d} />}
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
+        <Typed text="STILL UNSOLVED · CASE 07" size={34} color={MANILA} progress={typed} style={{ letterSpacing: 6, fontFamily: TYPE, opacity: 0.85 }} />
+      </div>
+      <StencilTitle lines={["LOST OVER", { text: "THE PACIFIC", size: 116 }]} x={70} y={252} size={110} progress={title} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat02Route.tsx src/episodes/ep07/scenes/Beat02Route.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat02Route.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat02Route.tsx	2026-12-08 10:43:02
@@ -0,0 +1,31 @@
+import React from "react";
+import { DeskStage, easeInOutCubic, ElectraOverSea, Print, progressAt, WorldRouteMap } from "../../../kit";
+import { beat, BeatProps, sfxLocal, voEndFrame } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { MAP_LABEL, MAP_PRINT } from "./parts/Prints";
+
+// The hook's Electra print, resting in the folder from the cut so it never reads empty.
+const REST = { x: 100, y: 470, w: 820, h: 580, rot: 2.2, border: 24 };
+
+/**
+ * Beat 2: the folder tab types "CASE NO. 1937-07 · EARHART" (typewriter cue) over the resting Electra
+ * print. The world route map print slides in (paper cue) and the red dashed route draws east from
+ * Oakland round the world to Lae (WorldRouteMap progress 0 -> 1) over the rest of the line, reaching
+ * Lae as "around the world" ends. Built-in LAE / HOWLAND tags on (38 px at this 800-wide image area).
+ */
+export const Beat02Route: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(2, "typewriter"); // 3
+  const paper = sfxLocal(2, "paper"); // 27
+  const tab = progressAt(f, tw, 36);
+  const enter = progressAt(f, paper - 3, 24);
+  // the route starts drawing once the print has landed and reaches Lae as the VO ends (107)
+  const voEnd = voEndFrame(beat(2)) - beat(2).startFrame;
+  const route = easeInOutCubic(progressAt(f, paper + 16, voEnd - (paper + 16)));
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={1.6}>
+      <DeskBase tab={tab} />
+      {enter < 1 ? <Print {...REST} scene={<ElectraOverSea drift={0.5} />} /> : null}
+      <Print {...MAP_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={MAP_LABEL} scene={<WorldRouteMap progress={route} drift={f / d} />} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat03Crew.tsx src/episodes/ep07/scenes/Beat03Crew.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat03Crew.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat03Crew.tsx	2026-12-08 10:56:22
@@ -0,0 +1,61 @@
+import React from "react";
+import {
+  DeskStage,
+  easeInOutCubic,
+  MarkerCircle,
+  PHOTO,
+  Pin,
+  Print,
+  printPoint,
+  progressAt,
+  Sheet,
+  slideIn,
+  Typed,
+  WORLD_ROUTE_POINTS,
+  WorldRouteMap,
+} from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { MAP_LABEL, MAP_PRINT } from "./parts/Prints";
+
+const CARD = { x: 110, y: 1136, w: 780, h: 150, rot: -1.4 };
+// "7,000 MI TO GO" slip in the open South Pacific of the map, clear of Australia / NZ and the tags
+const TAG = { x: 500, y: 892, w: 392, h: 74, rot: 2 };
+const HOWLAND = printPoint(MAP_PRINT, WORLD_ROUTE_POINTS.howland.x, WORLD_ROUTE_POINTS.howland.y);
+
+/**
+ * Beat 3: the route map rests (route ends at Lae). A crew card slides in and types
+ * "PILOT: A. EARHART" / "NAVIGATOR: F. NOONAN" (typewriter cue) under "navigator Fred Noonan". Names
+ * only: no portraits, no figures. The "7,000 MI TO GO" slip slides onto the Pacific (paper cue) and is
+ * pinned (pin cue) as "seven thousand miles" begins; then a red marker loop rings Howland, the goal.
+ * The map's own slate ring is off under the red loop.
+ */
+export const Beat03Crew: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(3, "typewriter"); // 3
+  const paper = sfxLocal(3, "paper"); // 30
+  const pin = sfxLocal(3, "pin"); // 56
+  const cardIn = progressAt(f, tw - 3, 12);
+  const cardType = progressAt(f, tw, 42);
+  const tagIn = progressAt(f, paper - 2, 16);
+  const loop = easeInOutCubic(progressAt(f, pin + 8, 30));
+  const c = slideIn(cardIn, "left");
+  const t = slideIn(tagIn, "right");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={2.3}>
+      <DeskBase />
+      <Print {...MAP_PRINT} pin={{ x: 426, y: 18 }} label={MAP_LABEL} scene={<WorldRouteMap progress={1} ring={false} drift={0.5 + f / d / 2} />} />
+      <MarkerCircle x={HOWLAND[0]} y={HOWLAND[1]} rx={34} ry={30} progress={loop} seed={3} strokeWidth={8} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="7,000 MI TO GO" x={24} y={12} size={40} caret={false} />
+          <Pin x={196} y={-2} size={30} progress={progressAt(f, pin - 3, 4)} />
+        </Sheet>
+      ) : null}
+      {cardIn > 0 ? (
+        <Sheet {...CARD} color={PHOTO} shadow={c.lift} transform={c.transform} opacity={c.opacity}>
+          <Typed lines={["PILOT: A. EARHART", "NAVIGATOR: F. NOONAN"]} x={40} y={18} size={44} lh={1.3} progress={cardType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat04Howland.tsx src/episodes/ep07/scenes/Beat04Howland.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat04Howland.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat04Howland.tsx	2026-12-08 10:43:30
@@ -0,0 +1,53 @@
+import React from "react";
+import {
+  DeskStage,
+  easeInOutCubic,
+  HOWLAND_POINT,
+  HowlandSpeck,
+  MarkerCircle,
+  PHOTO,
+  Print,
+  printPoint,
+  progressAt,
+  Sheet,
+  slideIn,
+  Typed,
+  WorldRouteMap,
+} from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { HOWLAND_LABEL, HOWLAND_PRINT, MAP_LABEL, MAP_PRINT } from "./parts/Prints";
+
+const TAG = { x: 120, y: 1170, w: 760, h: 100, rot: -1.6 };
+const SPECK = printPoint(HOWLAND_PRINT, HOWLAND_POINT.x, HOWLAND_POINT.y);
+const SPECK_R = HOWLAND_POINT.r * (HOWLAND_PRINT.w - 2 * HOWLAND_PRINT.border) * 1.6; // 64, as on the kit sheet
+
+/**
+ * Beat 4: the top-down Howland print (one tiny pale island in a vast sea) slides in over the resting
+ * route map (paper cue). A tag slip types "HOWLAND ISLAND · 2 JUL 1937" (typewriter cue) during
+ * "On July 2nd, they took off for Howland Island" (engine drone on "took off"). On "speck" (pin cue,
+ * the pen tap) a red marker loop rings the island. Caption keyword SPECK. Ocean bed under this beat.
+ */
+export const Beat04Howland: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(4, "paper"); // 0
+  const tw = sfxLocal(4, "typewriter"); // 6
+  const pen = sfxLocal(4, "pin"); // 99, on "speck"
+  const enter = progressAt(f, paper, 24);
+  const tagIn = progressAt(f, tw - 6, 12);
+  const tagType = progressAt(f, tw, 42);
+  const loop = easeInOutCubic(progressAt(f, pen - 2, 26));
+  const t = slideIn(tagIn, "left");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 560, cy: 860 }} seed={3.7}>
+      <DeskBase />
+      {enter < 1 ? <Print {...MAP_PRINT} label={MAP_LABEL} scene={<WorldRouteMap progress={1} ring={false} />} /> : null}
+      <Print {...HOWLAND_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={HOWLAND_LABEL} scene={<HowlandSpeck drift={f / d} />} />
+      <MarkerCircle x={SPECK[0]} y={SPECK[1]} rx={SPECK_R} ry={SPECK_R * 0.9} progress={loop} seed={2} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="HOWLAND ISLAND · 2 JUL 1937" x={34} y={24} size={42} progress={tagType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat05Itasca.tsx src/episodes/ep07/scenes/Beat05Itasca.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat05Itasca.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat05Itasca.tsx	2026-12-08 10:43:30
@@ -0,0 +1,33 @@
+import React from "react";
+import { DeskStage, HowlandSpeck, ItascaCutter, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { HOWLAND_LABEL, HOWLAND_PRINT, ITASCA_LABEL, ITASCA_PRINT } from "./parts/Prints";
+
+const TAG = { x: 330, y: 1172, w: 520, h: 100, rot: 1.8 };
+
+/**
+ * Beat 5: the cutter Itasca print (offshore at dawn, radio masts and aerials) slides in over the
+ * resting Howland print (paper cue). A tag slip types "USCGC ITASCA" (typewriter cue) under
+ * "A Coast Guard ship waited there". Caption keyword COAST GUARD. Ocean bed under this beat.
+ */
+export const Beat05Itasca: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(5, "paper"); // 0
+  const tw = sfxLocal(5, "typewriter"); // 4
+  const enter = progressAt(f, paper, 22);
+  const tagIn = progressAt(f, tw - 4, 12);
+  const tagType = progressAt(f, tw + 4, 26);
+  const t = slideIn(tagIn, "right");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={4.4}>
+      <DeskBase />
+      {enter < 1 ? <Print {...HOWLAND_PRINT} label={HOWLAND_LABEL} scene={<HowlandSpeck drift={1} />} /> : null}
+      <Print {...ITASCA_PRINT} enter={enter} from="left" pin={{ x: 426, y: 18 }} label={ITASCA_LABEL} scene={<ItascaCutter drift={f / d} />} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="USCGC ITASCA" x={40} y={22} size={46} progress={tagType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat06Message.tsx src/episodes/ep07/scenes/Beat06Message.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/Beat06Message.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat06Message.tsx	2026-12-08 10:54:01
@@ -0,0 +1,52 @@
+import React from "react";
+import { DeskStage, easeInOutCubic, ItascaCutter, MarkerNote, PHOTO, Pin, Print, progressAt, RadioSet, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { ITASCA_LABEL, ITASCA_PRINT, RADIO_LABEL, RADIO_PRINT } from "./parts/Prints";
+import { MarkerUnderline } from "./parts/Underline";
+
+// The Itasca radio log slip, below the radio print's exhibit label.
+const SLIP = { x: 96, y: 1070, w: 830, h: 232, rot: -1.2 };
+const SIZE = 52;
+const L1 = "7:42 AM · WE MUST BE ON YOU";
+const L2 = "BUT CANNOT SEE YOU";
+// Special Elite advance ~0.56 em (measured on the f150 still): "BUT " is 4 chars, "CANNOT SEE YOU" 14
+// (slip-local coords). Line 1 is ~717 px wide at 52 px, so its right edge sits near frame x 853.
+const ADV = SIZE * 0.56;
+const TX = 40;
+const L2_TOP = 34 + SIZE * 1.4;
+
+/**
+ * Beat 6, the clue. The 1930s radio set print (headphones on the desk) slides in over the resting
+ * Itasca print (paper cue); the shortwave static burst plays under "Her voice came through". The
+ * Itasca log slip slides up and types "7:42 AM · WE MUST BE ON YOU / BUT CANNOT SEE YOU" (typewriter
+ * cue) as the message is spoken, finishing before "cannot see you" ends. Only after it has typed, on
+ * the pin cue (pen tap, just after "cannot see you."), the red marker underlines CANNOT SEE YOU and
+ * writes a "?" beside it, held through "Gas is running low." Caption keyword CANNOT SEE.
+ */
+export const Beat06Message: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(6, "paper"); // 0
+  const tw = sfxLocal(6, "typewriter"); // 51, on "We must be on you"
+  const pen = sfxLocal(6, "pin"); // 127, just after "cannot see you."
+  const enter = progressAt(f, paper, 24);
+  const slipIn = progressAt(f, tw - 14, 13);
+  const slipType = progressAt(f, tw, 44); // done by 95, before "cannot see you" (95-127)
+  const under = easeInOutCubic(progressAt(f, pen - 1, 14));
+  const query = progressAt(f, pen + 12, 12);
+  const s = slideIn(slipIn, "bottom", 420);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 840 }} seed={5.2}>
+      <DeskBase />
+      {enter < 1 ? <Print {...ITASCA_PRINT} label={ITASCA_LABEL} scene={<ItascaCutter drift={1} />} /> : null}
+      <Print {...RADIO_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={RADIO_LABEL} scene={<RadioSet drift={f / d} />} />
+      {slipIn > 0 ? (
+        <Sheet {...SLIP} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
+          <Typed lines={[L1, L2]} x={TX} y={34} size={SIZE} lh={1.4} progress={slipType} caret={under <= 0} />
+          <Pin x={790} y={18} size={30} progress={progressAt(f, tw - 3, 4)} />
+          <MarkerUnderline x={TX + 4 * ADV} y={L2_TOP + SIZE * 1.12} w={14 * ADV} progress={under} />
+          <MarkerNote text="?" x={TX + 18 * ADV + 26} y={L2_TOP - 34} size={104} rot={8} progress={query} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/parts/DeskBase.tsx src/episodes/ep07/scenes/parts/DeskBase.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/parts/DeskBase.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/parts/DeskBase.tsx	2026-12-08 10:42:27
@@ -0,0 +1,21 @@
+import React from "react";
+import { CoffeeRing, Folder, FountainPen, TabLabel } from "../../../../kit";
+
+export const CASE_LABEL = "CASE NO. 1937-07 · EARHART";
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
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/parts/Placeholder.tsx src/episodes/ep07/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/parts/Placeholder.tsx	2026-12-08 10:42:27
@@ -0,0 +1,24 @@
+import React from "react";
+import { DeskStage, MARKER, RED, Sheet, Typed } from "../../../../kit";
+import { BeatProps } from "../../timeline";
+import { DeskBase } from "./DeskBase";
+
+/**
+ * Stand-in for beats Task 4 still has to build: the desk, the folder and a typed note.
+ * Replace by creating scenes/BeatNN*.tsx and swapping it into SCENES in Ep07.tsx.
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
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/parts/Prints.tsx src/episodes/ep07/scenes/parts/Prints.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/parts/Prints.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/parts/Prints.tsx	2026-12-08 10:42:27
@@ -0,0 +1,25 @@
+/**
+ * Evidence print slots (frame coords). Each image area is exactly 800 x 620 (w - 2*26 = 800,
+ * h - 26 - 72 = 620), so the earhart-* anchors map exactly via printPoint and the built-in map tags
+ * render at their designed 38 px (>= 32 px).
+ */
+const SLOT = { w: 852, h: 718, border: 26, bottom: 72 } as const;
+
+/**
+ * Beats 2-3 world route map. x 80 keeps the built-in HOWLAND tag (right edge 786 of 800 in the box)
+ * at frame x ~ 893, inside the 915 camera-safe line; the LAE tag sits at x ~ 671-762.
+ */
+export const MAP_PRINT = { ...SLOT, x: 80, y: 396, rot: -0.8 } as const;
+export const MAP_LABEL = "EXHIBIT A · ROUTE, 1937";
+
+/** Beat 4 Howland print (rests under beat 5). */
+export const HOWLAND_PRINT = { ...SLOT, x: 104, y: 380, rot: 1.1 } as const;
+export const HOWLAND_LABEL = "EXHIBIT B · HOWLAND ISLAND";
+
+/** Beat 5 Itasca print (rests under beat 6). */
+export const ITASCA_PRINT = { ...SLOT, x: 86, y: 392, rot: -1.3 } as const;
+export const ITASCA_LABEL = "EXHIBIT C · USCGC ITASCA";
+
+/** Beat 6 radio print (rests in beat 7). Sits high so the log slip below clears its exhibit label. */
+export const RADIO_PRINT = { ...SLOT, x: 96, y: 352, rot: 0.9 } as const;
+export const RADIO_LABEL = "EXHIBIT D · RADIO, 2 JUL 1937";
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/parts/Underline.tsx src/episodes/ep07/scenes/parts/Underline.tsx
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/scenes/parts/Underline.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/parts/Underline.tsx	2026-12-08 10:42:27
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
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/timeline.ts src/episodes/ep07/timeline.ts
--- docs/superpowers/sdd-ep07/snap/base3/src/episodes/ep07/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep07/timeline.ts	2026-12-08 10:56:22
@@ -0,0 +1,139 @@
+import raw from "../../../episodes/ep07-amelia-earhart/timeline.json";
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
+/** Frame source of truth: episodes/ep07-amelia-earhart/timeline.json (sfx frames are absolute). 1906 frames (63.5 s). */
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
+ * ep07 engine 2.48, radio 2.00, ocean 4.40 (bed).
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
+  "ep07/sfx/engine.wav": 75,
+  "ep07/sfx/radio.wav": 60,
+  "ep07/sfx/ocean.wav": 132,
+};
+
+/**
+ * Voiced segments of each VO clip, in seconds from the clip start. Measured with
+ *   ffmpeg -i public/ep07/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
+ * No clip has leading silence above 0.15 s; clip 06 has 0.22 s of trailing silence (its last segment
+ * ends at 5.919). Every other last segment ends at the clip length.
+ * RE-MEASURE if any VO clip is regenerated.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [[0, 1.442], [1.74, 4.102], [4.645, 5.883]],
+  2: [[0, 3.552]],
+  3: [[0, 1.597], [1.86, 4.083]],
+  4: [[0, 1.094], [1.304, 2.904], [3.305, 5.04]],
+  5: [[0, 1.577], [1.895, 3.065]],
+  6: [[0, 1.09], [1.711, 2.913], [3.183, 4.239], [4.786, 5.919]],
+  7: [[0, 1.276], [1.487, 3.268], [3.938, 5.551]],
+  8: [[0, 2.984], [3.417, 4.466]],
+  9: [[0, 2.772], [3.389, 6.336]],
+  10: [[0, 1.281], [1.509, 3.573], [4.195, 5.624]],
+  11: [[0, 1.637], [1.979, 4.866]],
+};
+
+/**
+ * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
+ * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
+ * Beats 7-11 keywords are provisional (Task 4 builds those scenes).
+ */
+export const CAPTION_CHUNKS: Record<number, string[][]> = {
+  1: [["In 1937,"], ["Amelia Earhart [vanished]", "over the Pacific."], ["She was never found."]],
+  2: [["She was trying to become", "the first woman to fly [around the world]."]],
+  3: [["With navigator Fred Noonan,"], ["she had [seven thousand]", "miles to go."]],
+  4: [["On July 2nd,"], ["they took off", "for Howland Island,"], ["a tiny [speck]", "in the Pacific."]],
+  5: [["A [Coast Guard] ship waited there,"], ["listening by radio."]],
+  6: [["Her voice came through:"], ['"We must be on you,'], ["but [cannot see] you."], ['Gas is running low."']],
+  7: [["About an hour later,"], ["she radioed", "one last position."], ["Then the ship heard [nothing]."]],
+  8: [["The Navy and Coast Guard", "searched for over [two weeks]."], ["They found nothing."]],
+  9: [["Most experts think they", "[ran out of fuel] and sank."], ["Others think they died", "as castaways on a remote island."]],
+  10: [["In 2024,"], ["a sonar image", "looked like her plane."], ["It turned out to be [rocks]."]],
+  11: [["Nearly ninety years later,"], ["[no one knows] exactly", "what happened to Amelia Earhart."]],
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
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base3/src/kit/scenes/index.ts src/kit/scenes/index.ts
--- docs/superpowers/sdd-ep07/snap/base3/src/kit/scenes/index.ts	2026-12-08 10:39:22
+++ src/kit/scenes/index.ts	2026-12-08 10:43:53
@@ -32,3 +32,7 @@
 export { ElectraOverSea, HowlandSpeck, SearchPlaneSea, HOWLAND_POINT } from "./earhart-sea";
 export { ItascaCutter, RadioSet, SonarStrip, SONAR_BLOB } from "./earhart-objects";
 export { WorldRouteMap, NikumaroroAtoll, WORLD_ROUTE_POINTS, NIKUMARORO_POINT } from "./earhart-map";
+export { TvSet, StaticNoise, LatticeTower, ArmchairBack, CityBlocks, MicrowaveDrum, TV_SCREEN } from "./intrusion-shapes";
+export { CrtStatic, NewsDeskTv, BlankFigureTv, LivingRoomTv, BLANK_FIGURE_HEAD } from "./intrusion-tv";
+export { ChicagoTowers, BroadcastTower, MicrowaveDish, CHICAGO_ANTENNAS, TOWER_BEACON, MICROWAVE_DISH } from "./intrusion-city";
+export { SwitchRack, SWITCH_PIVOT } from "./intrusion-rack";
```
