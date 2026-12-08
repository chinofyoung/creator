# Task 3 review package (diff vs snap/base3)
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/Root.tsx	2026-12-08 01:14:23
+++ src/Root.tsx	2026-12-08 01:22:06
@@ -1,13 +1,24 @@
 import React from "react";
-import { Still } from "remotion";
+import { Composition, Still } from "remotion";
 import { NoirHook } from "./styles/NoirHook";
 import { NoirBeat } from "./styles/NoirBeat";
 import { KitSheet, KIT_W, KIT_H } from "./KitSheet";
+import { Ep01 } from "./episodes/ep01/Ep01";
+import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 
 export const RemotionRoot: React.FC = () => (
   <>
     <Still id="NoirHook" component={NoirHook} width={1080} height={1920} />
     <Still id="NoirBeat" component={NoirBeat} width={1080} height={1920} />
     <Still id="KitSheet" component={KitSheet} width={KIT_W} height={KIT_H} />
+    <Composition
+      id="Ep01"
+      component={Ep01}
+      durationInFrames={ep01Timeline.totalFrames}
+      fps={ep01Timeline.fps}
+      width={ep01Timeline.width}
+      height={ep01Timeline.height}
+      defaultProps={{ guides: false }}
+    />
   </>
 );
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/Ep01.tsx src/episodes/ep01/Ep01.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/Ep01.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/Ep01.tsx	2026-12-08 01:21:59
@@ -0,0 +1,77 @@
+import React from "react";
+import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
+import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
+import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Voyage } from "./scenes/Beat02Voyage";
+import { Beat03Manifest } from "./scenes/Beat03Manifest";
+import { Beat04Sighting } from "./scenes/Beat04Sighting";
+import { Beat05Inventory } from "./scenes/Beat05Inventory";
+import { Beat06Lifeboat } from "./scenes/Beat06Lifeboat";
+import { makePlaceholder } from "./scenes/parts/Placeholder";
+
+/**
+ * Beat number -> scene. Beats 7-11 are placeholders until Task 4 builds them: create
+ * scenes/Beat07LogEntry.tsx etc. (same BeatProps contract) and swap them in here.
+ * Beats 10 and 11 should use SLOW_CAMERA (beat 10 is the held pause).
+ */
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Voyage,
+  3: Beat03Manifest,
+  4: Beat04Sighting,
+  5: Beat05Inventory,
+  6: Beat06Lifeboat,
+  7: makePlaceholder(7, "LOG CARD · LAST ENTRY · 9 DAYS"),
+  8: makePlaceholder(8, "THEORY 1 · FUMES · UNPROVEN"),
+  9: makePlaceholder(9, "THEORIES 2 + 3 · UNPROVEN"),
+  10: makePlaceholder(10, "EMPTY SEA AT DUSK · ?"),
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
+export type Ep01Props = { guides?: boolean };
+
+/** Still Unsolved Ep01, "The Mary Celeste": one scene per timeline beat, end card, voice, sfx, beds, captions. */
+export const Ep01: React.FC<Ep01Props> = ({ guides = false }) => {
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
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/Beat01Hook.tsx src/episodes/ep01/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat01Hook.tsx	2026-12-08 01:24:09
@@ -0,0 +1,67 @@
+import React from "react";
+import {
+  CoffeeRing,
+  DeskStage,
+  Folder,
+  MANILA,
+  Print,
+  Pin,
+  progressAt,
+  Sheet,
+  ShipScene,
+  SLOW_CAMERA,
+  Stamp,
+  StencilTitle,
+  TYPE,
+  Typed,
+} from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { FountainPen } from "./parts/DeskBase";
+
+const LAMP = { cx: 540, cy: 1000 };
+
+/**
+ * Beat 1, the hook (approved style-test layout). Typed "STILL UNSOLVED · CASE 01" (typewriter), the
+ * stencil title thuds in (first stamp cue), the ghost-ship print slides onto the open folder with a
+ * paper clip (paper cue), the UNSOLVED stamp lands on "no one" (second stamp cue). Slow camera.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(1, "typewriter"); // 3
+  const thud = sfxLocal(1, "stamp", 0); // 37
+  const paper = sfxLocal(1, "paper"); // 91
+  const unsolved = sfxLocal(1, "stamp", 1); // 174
+  const typed = progressAt(f, tw, 34);
+  // StencilTitle: line 1 lands at progress ~0.455 of a 24-frame window -> on the thud
+  const title = progressAt(f, thud - 11, 24);
+  const print = progressAt(f, paper - 3, 30);
+  // Stamp impact is at progress 0.6 of a 12-frame window
+  const stamp = progressAt(f, unsolved - 7, 12);
+  return (
+    <DeskStage frame={f} duration={d} lamp={LAMP} {...SLOW_CAMERA} seed={0.4}>
+      <CoffeeRing x={905} y={1690} r={95} opacity={0.45} />
+      <Folder x={46} y={628} w={990} h={972} rot={-1.6} tabX={40} tabW={640}>
+        {/* typed report sheet under the photo (pre-typed, as in the approved style test) */}
+        <Sheet x={56} y={40} w={860} h={880} rot={1.4}>
+          <div style={{ position: "absolute", left: 54, top: 606 }}>
+            <Typed size={37} lh={1.4} lines={["FOUND ADRIFT ...... 4 DEC 1872", "CREW OF 10 ........ NEVER SEEN AGAIN"]} />
+          </div>
+          <div style={{ position: "absolute", left: 50, right: 50, top: 592, height: 2, background: "rgba(18,20,23,0.25)" }} />
+        </Sheet>
+        <Print x={70} y={18} w={820} h={580} rot={-2.2} border={24} enter={print} from="right" clip={{ x: 42 }} scene={<ShipScene drift={f / d} />} />
+        <Stamp x={590} y={548} rot={-9} text="UNSOLVED" size={96} progress={stamp} />
+      </Folder>
+      <FountainPen />
+      <CoffeeRing x={140} y={1560} r={70} opacity={0.32} />
+
+      {/* typed series line + stencil title on the desk above the file */}
+      <div style={{ position: "absolute", left: 70, top: 200, display: "flex", alignItems: "center", gap: 18 }}>
+        {/* a small red push pin stands in for the style test's red bullet (red = pins only) */}
+        <div style={{ position: "relative", width: 22, height: 22 }}>
+          <Pin x={11} y={11} size={22} progress={progressAt(f, tw - 3, 8)} />
+        </div>
+        <Typed text="STILL UNSOLVED · CASE 01" size={34} color={MANILA} progress={typed} style={{ letterSpacing: 6, fontFamily: TYPE, opacity: 0.85 }} />
+      </div>
+      <StencilTitle lines={["THE SHIP THAT", { text: "SAILED ITSELF", size: 150 }]} x={70} y={252} size={110} progress={title} />
+    </DeskStage>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/Beat02Voyage.tsx src/episodes/ep01/scenes/Beat02Voyage.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/Beat02Voyage.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat02Voyage.tsx	2026-12-08 01:24:09
@@ -0,0 +1,37 @@
+import React from "react";
+import { AtlanticRoute, BarrelGlyph, DeskStage, easeOutCubic, Print, progressAt, Sheet, Stamp, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+// Route print: image area 828 x 642 (~1.29:1, >= 580 wide so the map tags read >= 32 px).
+const ROUTE = { x: 80, y: 410, w: 880, h: 694, rot: -1.5 };
+
+/**
+ * Beat 2: the folder tab types "CASE NO. 1872-12 · MARY CELESTE" (typewriter cue), the route card
+ * slides in (paper cue) and the dotted route draws New York -> Genoa; the cargo card (on the folder from
+ * the start, under nothing) is stamped "1,701 BARRELS" on "cargo of alcohol" (stamp cue).
+ */
+export const Beat02Voyage: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(2, "typewriter"); // 3
+  const paper = sfxLocal(2, "paper"); // 57
+  const stampAt = sfxLocal(2, "stamp"); // 123
+  const tab = progressAt(f, tw, 40);
+  const route = progressAt(f, paper - 4, 28);
+  const draw = easeOutCubic(progressAt(f, paper + 20, 44));
+  const stamp = progressAt(f, stampAt - 7, 12);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={1.3}>
+      <DeskBase tab={tab} />
+      <Print {...ROUTE} enter={route} from="right" pin={{ x: 440, y: 18 }} scene={<AtlanticRoute progress={draw} />} />
+      {/* cargo card: barrel glyph, typed CARGO line, stamped count */}
+      {/* already resting on the folder when the beat opens, so the folder never reads empty */}
+      <Sheet x={500} y={1070} w={400} h={250} rot={3}>
+          <div style={{ position: "absolute", left: 34, top: 40 }}>
+            <BarrelGlyph w={110} h={134} />
+          </div>
+          <Typed lines={["CARGO:", "ALCOHOL"]} x={170} y={50} size={36} lh={1.3} />
+          <Stamp x={230} y={190} rot={-7} text="1,701 BARRELS" size={52} progress={stamp} />
+      </Sheet>
+    </DeskStage>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/Beat03Manifest.tsx src/episodes/ep01/scenes/Beat03Manifest.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/Beat03Manifest.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat03Manifest.tsx	2026-12-08 01:24:20
@@ -0,0 +1,48 @@
+import React from "react";
+import { DeskStage, IndexCard, lerp, MarkerCircle, MarkerNote, progressAt } from "../../../kit";
+import { BeatProps, chunkLocal, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+const TITLE = "CREW MANIFEST · MARY CELESTE";
+const LINES = ["CAPT. B. BRIGGS", "MRS. S. BRIGGS", "SOPHIA, AGE 2", "+ 7 CREW", "", "TOTAL ABOARD:"];
+// characters typed in the first burst (title + first two lines), as a share of the whole card
+const ALL = TITLE.length + LINES.reduce((n, l) => n + l.length, 0);
+const FIRST = (TITLE.length + LINES[0].length + LINES[1].length) / ALL;
+
+/**
+ * Beat 3: the crew manifest card slides in (paper cue). The first typewriter burst types the title,
+ * the captain and his wife; the second types Sophia, "+ 7 CREW" and "TOTAL ABOARD:". On "seven crew"
+ * a red marker "10" is written and circled. No portraits.
+ */
+export const Beat03Manifest: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(3, "paper"); // 3
+  const tw1 = sfxLocal(3, "typewriter", 0); // 34
+  const tw2 = sfxLocal(3, "typewriter", 1); // 116
+  const seven = chunkLocal(3, 4); // "and seven crew."
+  const enter = progressAt(f, paper - 3, 26);
+  const type = f < tw2 ? lerp(0, FIRST, progressAt(f, tw1, 42)) : lerp(FIRST, 1, progressAt(f, tw2, 42));
+  const ten = Math.max(seven + 4, tw2 + 44);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={2.1}>
+      <DeskBase />
+      <IndexCard
+        x={90}
+        y={500}
+        w={820}
+        h={640}
+        rot={-2}
+        title={TITLE}
+        lines={LINES}
+        size={54}
+        titleSize={38}
+        typeProgress={type}
+        enter={enter}
+        from="left"
+        pin={{ x: 770, y: 24 }}
+      >
+        <MarkerNote text="10" x={505} y={392} size={150} rot={-8} progress={progressAt(f, ten, 10)} />
+        <MarkerCircle x={590} y={478} rx={122} ry={96} rot={-8} progress={progressAt(f, ten + 8, 16)} />
+      </IndexCard>
+    </DeskStage>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/Beat04Sighting.tsx src/episodes/ep01/scenes/Beat04Sighting.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/Beat04Sighting.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat04Sighting.tsx	2026-12-08 01:21:26
@@ -0,0 +1,31 @@
+import React from "react";
+import { DeskStage, Print, progressAt, TwoShipsFog } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+// image area 848 x 657 (~1.29:1); label margin 72
+const PRINT = { x: 66, y: 400, w: 900, h: 755, rot: 1.6 };
+
+/**
+ * Beat 4: the two-ships-in-fog print slides in (paper cue) and is pinned (pin cue: the pin presses in
+ * over the last 14% of the slide). The exhibit label is printed on it (no typewriter cue in this beat).
+ * Sea bed under this beat.
+ */
+export const Beat04Sighting: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(4, "paper"); // 3
+  const pin = sfxLocal(4, "pin"); // 39
+  const enter = progressAt(f, paper - 2, pin - paper + 2);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={3.4}>
+      <DeskBase />
+      <Print
+        {...PRINT}
+        enter={enter}
+        from="left"
+        pin={{ x: 450, y: 18 }}
+        label="EXHIBIT A · 4 DEC 1872"
+        scene={<TwoShipsFog drift={f / d} />}
+      />
+    </DeskStage>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/Beat05Inventory.tsx src/episodes/ep01/scenes/Beat05Inventory.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/Beat05Inventory.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat05Inventory.tsx	2026-12-08 01:24:49
@@ -0,0 +1,55 @@
+import React from "react";
+import { DeskStage, Hull, Print, progressAt, SeaChest, StockedHold } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+type Slot = {
+  x: number;
+  y: number;
+  w: number;
+  h: number;
+  rot: number;
+  from: "left" | "right";
+  label: string;
+  labelSize?: number;
+  scene: React.ReactNode;
+};
+
+// Arrival follows the voice (top-left, bottom, top-right); labels never sit under a later print.
+// In VO order: "seaworthy" -> "six months of food and water" -> "belongings left behind".
+const SLOTS: Slot[] = [
+  { x: 60, y: 350, w: 450, h: 420, rot: -3, from: "left", label: "SEAWORTHY", scene: <Hull /> },
+  { x: 150, y: 830, w: 660, h: 480, rot: -1.5, from: "left", label: "FOOD & WATER · 6 MONTHS", scene: <StockedHold /> },
+  { x: 505, y: 390, w: 445, h: 420, rot: 3, from: "right", label: "BELONGINGS · LEFT", labelSize: 32, scene: <SeaChest /> },
+];
+
+/**
+ * Beat 5: three small prints, each slid in on its paper cue and pinned on the following pin cue, then
+ * its label types on. Order follows the voice (hull "seaworthy", hold "food and water", chest
+ * "belongings"), so each print lands on its own words.
+ */
+export const Beat05Inventory: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const papers = sfxLocalAll(5, "paper"); // 2, 50, 116
+  const pins = sfxLocalAll(5, "pin"); // 10, 58, 125
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={4.2}>
+      <DeskBase />
+      {SLOTS.map((s, i) => {
+        const a = papers[i] ?? i * 50;
+        const z = pins[i] ?? a + 8;
+        const enter = progressAt(f, a - 2, z - a + 2);
+        const { scene, ...rest } = s;
+        return (
+          <Print
+            key={i}
+            {...rest}
+            enter={enter}
+            pin={{ x: s.w / 2, y: 18 }}
+            labelProgress={progressAt(f, z + 2, 18)}
+            scene={scene}
+          />
+        );
+      })}
+    </DeskStage>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/Beat06Lifeboat.tsx src/episodes/ep01/scenes/Beat06Lifeboat.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/Beat06Lifeboat.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat06Lifeboat.tsx	2026-12-08 01:25:02
@@ -0,0 +1,45 @@
+import React from "react";
+import { DeskStage, EMPTY_DECK_GAP, EmptyDeck, MarkerCircle, Pin, Print, progressAt, Sheet, Typed } from "../../../kit";
+import { BeatProps, chunkLocal, sfxLocal } from "../timeline";
+import { DeskBase, printPoint } from "./parts/DeskBase";
+
+// image area 908 x 704 (= 800:620, so EMPTY_DECK_GAP maps exactly); label margin 72
+const PRINT = { x: 46, y: 370, w: 960, h: 802, rot: -1.2, border: 26, bottom: 72 };
+
+/**
+ * Beat 6: the empty-deck print slides in (paper cue) with the davits and the rail gap. On "lifeboat"
+ * the red marker circles the gap. On "And so were all ten people" a slip, "ALL 10 · GONE", is pinned
+ * below the print (pin cue). Sea bed under this beat.
+ */
+export const Beat06Lifeboat: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(6, "paper"); // 0
+  const pin = sfxLocal(6, "pin"); // 63
+  const enter = progressAt(f, paper, 24);
+  const circle = progressAt(f, Math.max(26, chunkLocal(6, 0) + 14), 18);
+  const slip = progressAt(f, pin - 10, 10);
+  const [gx, gy] = printPoint(PRINT, EMPTY_DECK_GAP.x, EMPTY_DECK_GAP.y);
+  const gw = EMPTY_DECK_GAP.rx * (PRINT.w - 2 * PRINT.border);
+  const gh = EMPTY_DECK_GAP.ry * (PRINT.h - PRINT.border - PRINT.bottom);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.0}>
+      <DeskBase />
+      <Print {...PRINT} enter={enter} from="right" label="EXHIBIT B · THE DAVITS" scene={<EmptyDeck drift={f / d} />} />
+      <MarkerCircle x={gx} y={gy} rx={gw * 1.15} ry={gh * 1.5} rot={-5} progress={circle} strokeWidth={9} />
+      {slip > 0 ? (
+        <Sheet
+          x={120}
+          y={1196}
+          w={470}
+          h={116}
+          rot={-3.5}
+          transform={`translateY(${(1 - slip) * -50}px)`}
+          opacity={Math.min(1, slip * 4)}
+          shadow={1 + (1 - slip)}
+        >
+          <Typed text="ALL 10 · GONE" x={40} y={34} size={44} style={{ letterSpacing: 3 }} />
+          <Pin x={430} y={18} size={30} progress={progressAt(f, pin - 3, 4)} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/parts/DeskBase.tsx src/episodes/ep01/scenes/parts/DeskBase.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/parts/DeskBase.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/parts/DeskBase.tsx	2026-12-08 01:20:23
@@ -0,0 +1,75 @@
+import React from "react";
+import { CoffeeRing, Folder, TabLabel } from "../../../../kit";
+
+export const CASE_LABEL = "CASE NO. 1872-12 · MARY CELESTE";
+
+/** The open case folder every evidence beat (2-11) is laid out on. Body top-left (46, 330). */
+export const FOLDER = { x: 46, y: 330, w: 990, h: 1240, rot: -1.2, tabX: 40, tabW: 700 } as const;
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
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/parts/Placeholder.tsx src/episodes/ep01/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/parts/Placeholder.tsx	2026-12-08 01:20:24
@@ -0,0 +1,25 @@
+import React from "react";
+import { MARKER, RED, Sheet, Typed } from "../../../../kit";
+import { DeskStage } from "../../../../kit";
+import { BeatProps } from "../../timeline";
+import { DeskBase } from "./DeskBase";
+
+/**
+ * Stand-in for beats Task 4 still has to build: the desk, the folder and a typed note.
+ * Replace by creating scenes/BeatNN*.tsx and swapping it into SCENES in Ep01.tsx.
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
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/timeline.ts src/episodes/ep01/timeline.ts
--- docs/superpowers/sdd-ep01/snap/base3/src/episodes/ep01/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep01/timeline.ts	2026-12-08 01:20:04
@@ -0,0 +1,134 @@
+import raw from "../../../episodes/ep01-mary-celeste/timeline.json";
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
+/** Frame source of truth: episodes/ep01-mary-celeste/timeline.json (sfx frames are absolute). */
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
+ * endsting 2.48 s, folder 0.48, paper 0.53, pin 0.40, roomtone 7.40, stamp 0.60, typewriter 1.48, sea 5.00.
+ * Every one-shot in timeline.json currently ends inside its beat; SfxTrack caps and fades any that won't.
+ */
+export const SFX_LEN: Record<string, number> = {
+  "shared/sfx/endsting.wav": 75,
+  "shared/sfx/folder.wav": 15,
+  "shared/sfx/paper.wav": 16,
+  "shared/sfx/pin.wav": 12,
+  "shared/sfx/roomtone.wav": 222,
+  "shared/sfx/stamp.wav": 18,
+  "shared/sfx/typewriter.wav": 45,
+  "ep01/sfx/sea.wav": 150,
+};
+
+/**
+ * Voiced segments of each VO clip, in seconds from the clip start. Measured with
+ *   ffmpeg -i public/ep01/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
+ * Beat 1 folds "December," + "eighteen seventy-two." into one segment (one caption chunk).
+ * RE-MEASURE if any VO clip is regenerated.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [[0, 2.101], [2.784, 5.094], [5.546, 6.864]],
+  2: [[0, 1.583], [1.963, 5.043]],
+  3: [[0, 0.647], [1.151, 2.559], [2.819, 3.437], [3.862, 5.051], [5.276, 6.203]],
+  4: [[0, 1.021], [1.286, 2.207], [2.495, 4.35]],
+  5: [[0, 1.239], [1.646, 3.288], [3.828, 5.225]],
+  6: [[0, 1.485], [2.053, 3.82]],
+  7: [[0, 2.495], [2.958, 3.839]],
+  8: [[0, 3.794], [4.213, 6.18]],
+  9: [[0, 2.992], [3.505, 5.198]],
+  10: [[0, 2.009]],
+  11: [[0, 0.841], [1.192, 3.631]],
+};
+
+/**
+ * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
+ * pill line (two at most), so no pill wraps past 2 lines. Joined, they must equal the script caption.
+ */
+export const CAPTION_CHUNKS: Record<number, string[][]> = {
+  1: [["December 1872."], ["A ship is found sailing", "across the Atlantic."], ["With [no one] on board."]],
+  2: [["She was the [Mary Celeste],"], ["bound from New York to Genoa", "with a cargo of alcohol."]],
+  3: [["On board:"], ["Captain [Benjamin Briggs],"], ["his wife,"], ["their two-year-old daughter,"], ["and seven crew."]],
+  4: [["A passing ship,"], ["the [Dei Gratia],"], ["found her drifting", "near the Azores."]],
+  5: [["The ship was [seaworthy]."], ["Six months of food and water."], ["Belongings left behind."]],
+  6: [["But the [lifeboat] was gone."], ["And so were all ten people."]],
+  7: [["The last log entry", "was [nine days] earlier."], ["Nothing unusual."]],
+  8: [["Some think [fumes]", "from the alcohol", "made the captain", "fear an explosion,"], ["so everyone fled", "into the lifeboat."]],
+  9: [["Others point to", "a broken pump", "and fear of sinking."], ["Or a sudden [waterspout]."]],
+  10: [["The lifeboat was [never found]."]],
+  11: [["To this day,"], ["[no one knows] what happened", "on the Mary Celeste."]],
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
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/kit/Caption.tsx src/kit/Caption.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/kit/Caption.tsx	2026-12-08 01:14:23
+++ src/kit/Caption.tsx	2026-12-08 01:18:25
@@ -69,6 +69,7 @@
 
 /** Pure layout: which font size and line breaks the pill will use. Exported for tests/timing. */
 export const layoutCaption = (text: string, size = 66, maxRight: number = SAFE.right) => {
+  maxRight = Math.min(maxRight, SAFE.right); // never past the safe line, whatever the caller passes
   const pillMax = 2 * (maxRight - W / 2); // centred on the frame, so right edge <= maxRight
   const contentMax = (pillMax - 2 * PAD_X - 2 * BORDER) * 0.97;
   const toks = tokenize(text);
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/kit/CaptionTrack.tsx src/kit/CaptionTrack.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/kit/CaptionTrack.tsx	1970-01-01 08:00:00
+++ src/kit/CaptionTrack.tsx	2026-12-08 01:18:48
@@ -0,0 +1,63 @@
+import React from "react";
+import { useCurrentFrame } from "remotion";
+import { CaptionPill } from "./Caption";
+
+/** One caption pill on screen: text (with an optional [keyword]) over absolute frames [start, end). */
+export type CaptionChunk = { text: string; start: number; end: number };
+
+const plain = (s: string) => s.replace(/[[\]]/g, "").replace(/\s+/g, " ").trim();
+
+/**
+ * Times hand-split caption chunks against a voice clip.
+ *
+ * - `segments`: voiced segments of the clip in seconds from its start (measured with silencedetect).
+ * - `chunks`: the caption split into pill-sized pieces, grouped per segment (chunks[i] are spoken in
+ *   segments[i]). Within a segment, chunks start in proportion to their character count.
+ * - Each chunk holds until the next one starts (so pauses keep the last words up); the last chunk
+ *   holds `hold` frames past the voice end, but never past `limit` (the beat end).
+ * - If `caption` is given, the chunks (brackets removed) must join to exactly that caption, or this
+ *   throws: a typo can't silently desync captions from the script.
+ */
+export const timeCaptionChunks = (o: {
+  voStart: number;
+  voEnd: number;
+  fps: number;
+  segments: [number, number][];
+  chunks: string[][];
+  caption?: string;
+  hold?: number;
+  limit?: number;
+}): CaptionChunk[] => {
+  const { voStart, voEnd, fps, segments, chunks, caption, hold = 8, limit = Infinity } = o;
+  if (segments.length !== chunks.length) throw new Error(`caption chunks: ${chunks.length} groups for ${segments.length} segments`);
+  if (caption !== undefined && plain(chunks.flat().join(" ")) !== plain(caption))
+    throw new Error(`caption chunks do not match the caption:\n  ${plain(chunks.flat().join(" "))}\n  ${plain(caption)}`);
+  const starts: { text: string; start: number }[] = [];
+  segments.forEach(([a, b], i) => {
+    const group = chunks[i];
+    const lens = group.map((c) => plain(c).length + 1);
+    const total = lens.reduce((s, n) => s + n, 0);
+    let acc = 0;
+    group.forEach((text, j) => {
+      starts.push({ text, start: voStart + Math.round((a + (acc / total) * (b - a)) * fps) });
+      acc += lens[j];
+    });
+  });
+  return starts.map((c, i) => ({
+    text: c.text,
+    start: c.start,
+    end: i + 1 < starts.length ? starts[i + 1].start : Math.min(limit, voEnd + hold),
+  }));
+};
+
+/** Draws whichever chunk is active at the current (absolute) frame, popping each one in. */
+export const CaptionTrack: React.FC<{ chunks: CaptionChunk[]; size?: number; popFrames?: number }> = ({
+  chunks,
+  size,
+  popFrames = 5,
+}) => {
+  const frame = useCurrentFrame();
+  const c = chunks.find((x) => frame >= x.start && frame < x.end);
+  if (!c) return null;
+  return <CaptionPill text={c.text} size={size} enter={(frame - c.start + 1) / popFrames} />;
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/kit/EndCard.tsx src/kit/EndCard.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/kit/EndCard.tsx	1970-01-01 08:00:00
+++ src/kit/EndCard.tsx	2026-12-08 01:19:41
@@ -0,0 +1,73 @@
+import React from "react";
+import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
+import { MANILA, INK } from "./inks";
+import { clamp01, easeOutCubic, progressAt } from "./anim";
+import { CoffeeRing, Folder } from "./paper";
+import { StencilTitle, Typed } from "./type";
+import { DeskStage, SLOW_CAMERA } from "./Stage";
+
+export type EndCardProps = {
+  /** Stencilled on the closed folder's cover. */
+  cover?: string[];
+  /** Typed above the folder. */
+  tagline?: string;
+  /** Typed below the folder. */
+  cta?: string;
+  /** End sting (relative to public/), played at local frame `at`. Pass false to play it elsewhere. */
+  sting?: { file: string; at: number; volume?: number } | false;
+  /** Length of the card in frames (defaults to the enclosing Sequence's duration). */
+  durationInFrames?: number;
+};
+
+/**
+ * Still Unsolved end card: a dark desk, a closed folder stencilled STILL UNSOLVED, "NEW CASE EVERY WEEK"
+ * typed above it and "FOLLOW GOT EVERYTHING COVERED" below, with the soft end sting. Reads its own
+ * local frame (mount it in a Sequence). Fades up from black and back down over the last 10 frames.
+ */
+export const EndCard: React.FC<EndCardProps> = ({
+  cover = ["STILL", "UNSOLVED"],
+  tagline = "NEW CASE EVERY WEEK",
+  cta = "FOLLOW GOT EVERYTHING COVERED",
+  sting = { file: "shared/sfx/endsting.wav", at: 6, volume: 0.7 },
+  durationInFrames,
+}) => {
+  const f = useCurrentFrame();
+  const cfg = useVideoConfig();
+  const d = durationInFrames ?? cfg.durationInFrames;
+  const settle = easeOutCubic(progressAt(f, 0, 16));
+  const title = progressAt(f, 2, 18);
+  const tag = progressAt(f, 16, 22);
+  const call = progressAt(f, 34, 26);
+  const black = Math.max(1 - clamp01(f / 8), clamp01((f - (d - 10)) / 10));
+  const centred: React.CSSProperties = { width: 820, textAlign: "center", letterSpacing: 3 };
+  return (
+    <AbsoluteFill>
+      <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA}>
+        <CoffeeRing x={880} y={1460} r={88} opacity={0.35} />
+        <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - settle) * 40}px)` }}>
+          <Folder
+            x={150}
+            y={580}
+            w={780}
+            h={620}
+            rot={-2}
+            tabX={40}
+            tabW={300}
+            open={0}
+            cover={
+              <StencilTitle lines={cover} x={70} y={150} size={170} progress={title} color={INK} lh={0.92} />
+            }
+          />
+        </div>
+        <Typed text={tagline} x={130} y={330} size={46} color={MANILA} progress={tag} style={centred} />
+        <Typed text={cta} x={130} y={1300} size={40} color={MANILA} progress={call} style={centred} />
+      </DeskStage>
+      {black > 0 ? <AbsoluteFill style={{ background: "#000", opacity: black }} /> : null}
+      {sting ? (
+        <Sequence from={sting.at} layout="none" name="end sting">
+          <Audio src={staticFile(sting.file)} volume={sting.volume ?? 0.7} />
+        </Sequence>
+      ) : null}
+    </AbsoluteFill>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/kit/SafeAreaGuide.tsx src/kit/SafeAreaGuide.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/kit/SafeAreaGuide.tsx	1970-01-01 08:00:00
+++ src/kit/SafeAreaGuide.tsx	2026-12-08 01:19:06
@@ -0,0 +1,21 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import { SAFE, W, H } from "./inks";
+
+/** Review overlay: the safe-area lines (top 154, bottom 1498, right 950, left 130). Never in a final render. */
+export const SafeAreaGuide: React.FC<{ show?: boolean }> = ({ show = true }) => {
+  if (!show) return null;
+  const line = "rgba(0,229,255,0.85)";
+  return (
+    <AbsoluteFill style={{ pointerEvents: "none" }}>
+      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
+        <g stroke={line} strokeWidth={2} strokeDasharray="14 10">
+          <line x1={0} y1={SAFE.top} x2={W} y2={SAFE.top} />
+          <line x1={0} y1={SAFE.bottom} x2={W} y2={SAFE.bottom} />
+          <line x1={SAFE.right} y1={0} x2={SAFE.right} y2={H} />
+          <line x1={SAFE.left} y1={0} x2={SAFE.left} y2={H} opacity={0.4} />
+        </g>
+      </svg>
+    </AbsoluteFill>
+  );
+};
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/kit/Stage.tsx src/kit/Stage.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/kit/Stage.tsx	1970-01-01 08:00:00
+++ src/kit/Stage.tsx	2026-12-08 01:18:48
@@ -0,0 +1,76 @@
+import React from "react";
+import { AbsoluteFill } from "remotion";
+import { INK } from "./inks";
+import { clamp01 } from "./anim";
+import { Desk, Grain, LampAndVignette } from "./desk";
+
+export type CameraOpts = {
+  /** Total push-in over the beat (0.035 = 3.5% closer by the last frame). */
+  push?: number;
+  /** Drift amplitude in px (slow sine sway, x and y on different periods). */
+  drift?: number;
+  /** Scale origin in frame coords. */
+  origin?: [number, number];
+  /** Phase offset so consecutive beats don't sway in lockstep. */
+  seed?: number;
+};
+
+/** Default camera: a gentle push and sway. SLOW_CAMERA is for the quiet beats (hook, held pause). */
+export const CAMERA: Required<Omit<CameraOpts, "seed">> = { push: 0.035, drift: 8, origin: [475, 820] };
+export const SLOW_CAMERA: CameraOpts = { push: 0.018, drift: 4 };
+
+/**
+ * Camera transform for a beat-local frame. Linear push (so motion never stalls at a cut) plus a slow
+ * two-axis sine drift. Type placed in scene coords inside x <= 915 and 190 <= y <= 1330 stays inside
+ * the safe area (x <= 950, 154 <= y <= 1498) at the default push/drift around the default origin.
+ */
+export const cameraTransform = (frame: number, duration: number, o: CameraOpts = {}) => {
+  const push = o.push ?? CAMERA.push;
+  const drift = o.drift ?? CAMERA.drift;
+  const seed = o.seed ?? 0;
+  const t = clamp01(frame / Math.max(1, duration));
+  const s = 1 + push * t;
+  const dx = drift * Math.sin((2 * Math.PI * frame) / 210 + seed);
+  const dy = drift * 0.6 * Math.sin((2 * Math.PI * frame) / 270 + seed * 1.7);
+  return { transform: `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) scale(${s.toFixed(5)})`, scale: s, dx, dy };
+};
+
+/** Wraps desk content in the beat camera. */
+export const DeskCamera: React.FC<{ frame: number; duration: number; children?: React.ReactNode } & CameraOpts> = ({
+  frame,
+  duration,
+  children,
+  ...o
+}) => {
+  const origin = o.origin ?? CAMERA.origin;
+  const { transform } = cameraTransform(frame, duration, o);
+  return (
+    <AbsoluteFill style={{ transform, transformOrigin: `${origin[0]}px ${origin[1]}px` }}>{children}</AbsoluteFill>
+  );
+};
+
+/**
+ * One beat's stage: dark desk + lamp pool under the camera, children on the desk (frame coords),
+ * then screen-space lamp light/vignette and live grain on top. `overlay` renders above the light
+ * (rarely needed; captions are drawn by the episode, not the scene).
+ */
+export const DeskStage: React.FC<
+  {
+    frame: number;
+    duration: number;
+    lamp?: { cx: number; cy: number };
+    flicker?: number;
+    children?: React.ReactNode;
+    overlay?: React.ReactNode;
+  } & CameraOpts
+> = ({ frame, duration, lamp = { cx: 540, cy: 980 }, flicker = 0, children, overlay, ...cam }) => (
+  <AbsoluteFill style={{ background: INK, overflow: "hidden" }}>
+    <DeskCamera frame={frame} duration={duration} {...cam}>
+      <Desk {...lamp} />
+      {children}
+    </DeskCamera>
+    <LampAndVignette {...lamp} flicker={flicker} />
+    <Grain seed={1 + (Math.floor(frame / 2) % 12)} />
+    {overlay}
+  </AbsoluteFill>
+);
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/kit/audio.tsx src/kit/audio.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/kit/audio.tsx	1970-01-01 08:00:00
+++ src/kit/audio.tsx	2026-12-08 01:19:06
@@ -0,0 +1,80 @@
+import React from "react";
+import { Audio, Sequence, staticFile } from "remotion";
+import { clamp01 } from "./anim";
+
+/** A one-shot cue. `atFrame` is absolute; `file` is relative to public/. */
+export type SfxCue = { file: string; atFrame: number; volume?: number };
+/** A looped bed over [startFrame, startFrame + durationInFrames). */
+export type AmbientBed = { file: string; startFrame: number; durationInFrames: number; volume?: number; loop?: boolean };
+
+/**
+ * One-shot sfx. `lengthOf(file)` gives each clip's length in frames (measured); a clip that would run
+ * past `sectionEnd(atFrame)` (the end of the beat it starts in) is capped there with a `fade`-frame
+ * fade-out. A per-cue `volume` wins over `defaultVolume`.
+ */
+export const SfxTrack: React.FC<{
+  cues: SfxCue[];
+  lengthOf: (file: string) => number | undefined;
+  sectionEnd: (atFrame: number) => number;
+  defaultVolume?: number;
+  fade?: number;
+}> = ({ cues, lengthOf, sectionEnd, defaultVolume = 0.8, fade = 10 }) => (
+  <>
+    {cues.map((s, i) => {
+      const base = s.volume ?? defaultVolume;
+      const len = lengthOf(s.file) ?? Infinity;
+      const room = sectionEnd(s.atFrame) - s.atFrame;
+      if (len <= room) {
+        return (
+          <Sequence key={i} from={s.atFrame} durationInFrames={Number.isFinite(len) ? len : room} layout="none" name={`sfx ${s.file}`}>
+            <Audio src={staticFile(s.file)} volume={base} />
+          </Sequence>
+        );
+      }
+      const f0 = Math.max(1, Math.min(fade, room));
+      return (
+        <Sequence key={i} from={s.atFrame} durationInFrames={room} layout="none" name={`sfx ${s.file} (capped)`}>
+          <Audio src={staticFile(s.file)} volume={(f) => base * clamp01((room - f) / f0)} />
+        </Sequence>
+      );
+    })}
+  </>
+);
+
+/** Looped ambient beds, each faded in and out over `fade` frames at its edges. */
+export const AmbientTrack: React.FC<{ beds: AmbientBed[]; fade?: number }> = ({ beds, fade = 10 }) => (
+  <>
+    {beds.map((b, i) => {
+      const v = b.volume ?? 0.2;
+      const d = b.durationInFrames;
+      const f0 = Math.max(1, Math.min(fade, Math.floor(d / 2)));
+      return (
+        <Sequence key={i} from={b.startFrame} durationInFrames={d} layout="none" name={`bed ${b.file}`}>
+          <Audio src={staticFile(b.file)} loop={b.loop ?? true} volume={(f) => v * clamp01(Math.min((f + 1) / f0, (d - f) / f0))} />
+        </Sequence>
+      );
+    })}
+  </>
+);
+
+/**
+ * Voice clips, one per beat, each capped at its beat's end (with a short fade) if it would overrun.
+ */
+export const VoiceTrack: React.FC<{
+  clips: { file: string; startFrame: number; lengthFrames: number; sectionEnd: number }[];
+  volume?: number;
+  fade?: number;
+}> = ({ clips, volume = 1, fade = 6 }) => (
+  <>
+    {clips.map((c, i) => {
+      const room = c.sectionEnd - c.startFrame;
+      const capped = c.lengthFrames > room;
+      const len = capped ? room : c.lengthFrames;
+      return (
+        <Sequence key={i} from={c.startFrame} durationInFrames={len} layout="none" name={`vo ${c.file}`}>
+          <Audio src={staticFile(c.file)} volume={capped ? (f) => volume * clamp01((len - f) / fade) : volume} />
+        </Sequence>
+      );
+    })}
+  </>
+);
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/kit/index.ts src/kit/index.ts
--- docs/superpowers/sdd-ep01/snap/base3/src/kit/index.ts	2026-12-08 01:14:23
+++ src/kit/index.ts	2026-12-08 01:19:34
@@ -8,3 +8,8 @@
 export * from "./type";
 export * from "./Caption";
 export * from "./scenes";
+export * from "./Stage";
+export * from "./CaptionTrack";
+export * from "./audio";
+export * from "./SafeAreaGuide";
+export * from "./EndCard";
diff --color -ruN -x longform docs/superpowers/sdd-ep01/snap/base3/src/kit/paper.tsx src/kit/paper.tsx
--- docs/superpowers/sdd-ep01/snap/base3/src/kit/paper.tsx	2026-12-08 01:14:23
+++ src/kit/paper.tsx	2026-12-08 01:18:25
@@ -288,6 +288,7 @@
   footer,
 }) => {
   if (enter <= 0) return null;
+  labelSize = Math.max(32, labelSize); // exhibit labels are never under 32 px
   const b = border;
   const bb = bottom ?? (label ? Math.max(border, Math.round(labelSize * 2.1)) : border);
   const s = slideIn(enter, from);
--- docs/superpowers/sdd-ep01/snap/base3/package.json	2026-12-08 01:14:23
+++ package.json	2026-12-08 01:22:06
@@ -8,7 +8,8 @@
     "typecheck": "tsc --noEmit",
     "still:hook": "remotion still src/index.ts NoirHook docs/screenshots/noir-style-hook.png",
     "still:beat": "remotion still src/index.ts NoirBeat docs/screenshots/noir-style-beat.png",
-    "still:kit": "remotion still src/index.ts KitSheet docs/screenshots/kit-sheet.png"
+    "still:kit": "remotion still src/index.ts KitSheet docs/screenshots/kit-sheet.png",
+    "stills:ep01": "node scripts/render_beat_stills.mjs ep01"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",

===== NEW scripts/render_beat_stills.mjs
#!/usr/bin/env node
// Renders review stills for an episode: the middle frame of every beat and of the end card,
// with the safe-area guides on, to docs/screenshots/<ep>-beatNN.png (end card: <ep>-endcard.png).
//
//   node scripts/render_beat_stills.mjs ep01
//   node scripts/render_beat_stills.mjs ep01 --at 4:200 --at 3:110   # extra beat-local frames
//   node scripts/render_beat_stills.mjs ep01 --only 2,5              # just these beats
//
// Needs the sandbox off (Chrome). Uses the same headless-shell fallback as remotion.config.ts.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const ep = args[0];
if (!ep || !/^ep\d+$/.test(ep)) {
  console.error("usage: node scripts/render_beat_stills.mjs epNN [--at beat:frame]... [--only 1,2]");
  process.exit(1);
}
const extra = [];
let only = null;
for (let i = 1; i < args.length; i++) {
  if (args[i] === "--at") {
    const [b, f] = args[++i].split(":").map(Number);
    extra.push({ beat: b, local: f });
  } else if (args[i] === "--only") {
    only = new Set(args[++i].split(",").map(Number));
  }
}

const epDir = fs.readdirSync(path.join(root, "episodes")).find((d) => d.startsWith(`${ep}-`));
if (!epDir) throw new Error(`no episodes/${ep}-* folder`);
const timeline = JSON.parse(fs.readFileSync(path.join(root, "episodes", epDir, "timeline.json"), "utf8"));
const compId = ep.charAt(0).toUpperCase() + ep.slice(1); // ep01 -> Ep01
const outDir = path.join(root, "docs", "screenshots");
fs.mkdirSync(outDir, { recursive: true });

const pad = (n) => String(n).padStart(2, "0");
const jobs = [];
for (const b of timeline.beats) {
  if (only && !only.has(b.n)) continue;
  jobs.push({ frame: b.startFrame + Math.floor(b.durationInFrames / 2), out: `${ep}-beat${pad(b.n)}.png` });
}
if (!only && timeline.endCard) {
  const e = timeline.endCard;
  jobs.push({ frame: e.startFrame + Math.floor(e.durationInFrames / 2), out: `${ep}-endcard.png` });
}
for (const x of extra) {
  const b = timeline.beats.find((bb) => bb.n === x.beat);
  if (!b) throw new Error(`no beat ${x.beat}`);
  jobs.push({ frame: b.startFrame + x.local, out: `${ep}-beat${pad(b.n)}-f${x.local}.png` });
}

const localChrome = path.join(
  os.homedir(),
  ".cache/puppeteer/chrome-headless-shell/mac_arm-136.0.7103.92/chrome-headless-shell-mac-arm64/chrome-headless-shell",
);
const browserExecutable = fs.existsSync(localChrome) ? localChrome : null;

const serveUrl = await bundle({ entryPoint: path.join(root, "src", "index.ts") });
const inputProps = { guides: true };
const composition = await selectComposition({ serveUrl, id: compId, inputProps, browserExecutable });
for (const j of jobs) {
  const output = path.join(outDir, j.out);
  await renderStill({ serveUrl, composition, frame: j.frame, output, inputProps, browserExecutable, imageFormat: "png" });
  console.log(`frame ${j.frame} -> docs/screenshots/${j.out}`);
}
