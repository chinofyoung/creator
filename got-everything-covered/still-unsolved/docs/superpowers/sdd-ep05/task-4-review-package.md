# Ep05 Task 4 review package (diff vs snap/base4)
diff -ruN docs/superpowers/sdd-ep05/snap/base4/ep05/Ep05.tsx src/episodes/ep05/Ep05.tsx
--- docs/superpowers/sdd-ep05/snap/base4/ep05/Ep05.tsx	2026-12-08 09:05:31
+++ src/episodes/ep05/Ep05.tsx	2026-12-08 09:11:08
@@ -8,7 +8,11 @@
 import { Beat04Demands } from "./scenes/Beat04Demands";
 import { Beat05Seattle } from "./scenes/Beat05Seattle";
 import { Beat06Jump } from "./scenes/Beat06Jump";
-import { makePlaceholder } from "./scenes/parts/Placeholder";
+import { Beat07Search } from "./scenes/Beat07Search";
+import { Beat08Ransom } from "./scenes/Beat08Ransom";
+import { Beat09Questions } from "./scenes/Beat09Questions";
+import { Beat10Theories } from "./scenes/Beat10Theories";
+import { Beat11Unknown } from "./scenes/Beat11Unknown";
 
 /** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
 const SCENES: Record<number, React.FC<BeatProps>> = {
@@ -18,11 +22,11 @@
   4: Beat04Demands,
   5: Beat05Seattle,
   6: Beat06Jump,
-  7: makePlaceholder(7, "SEARCH AREA · NO TRACE"),
-  8: makePlaceholder(8, "1980 · $5,800 · RIVERBANK"),
-  9: makePlaceholder(9, "STRING: CASH → MAP · ?"),
-  10: makePlaceholder(10, "TWO THEORIES · UNPROVEN"),
-  11: makePlaceholder(11, "FBI · NORJAK · 2016 · CASE OPEN"),
+  7: Beat07Search,
+  8: Beat08Ransom,
+  9: Beat09Questions,
+  10: Beat10Theories,
+  11: Beat11Unknown,
 };
 
 /** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
@@ -32,6 +36,7 @@
 };
 
 const ENDSTING = "shared/sfx/endsting.wav";
+const RAIN = "ep05/sfx/rain.wav";
 const lengthOf = (file: string) => SFX_LEN[file];
 
 export type Ep05Props = { guides?: boolean };
@@ -64,7 +69,9 @@
         }))}
       />
       <SfxTrack cues={oneShots} lengthOf={lengthOf} sectionEnd={sectionEnd} />
-      <AmbientTrack beds={ambient} fade={10} />
+      <AmbientTrack beds={ambient.filter((b) => b.file !== RAIN)} fade={10} />
+      {/* the rain bed runs unbroken across the beat 6/7 cut; long fades so it eases in and out */}
+      <AmbientTrack beds={ambient.filter((b) => b.file === RAIN)} fade={30} />
 
       <CaptionTrack chunks={CAPTIONS} />
       <SafeAreaGuide show={guides} />
diff -ruN docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/Beat06Jump.tsx src/episodes/ep05/scenes/Beat06Jump.tsx
--- docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/Beat06Jump.tsx	2026-12-08 09:05:31
+++ src/episodes/ep05/scenes/Beat06Jump.tsx	2026-12-08 09:31:27
@@ -2,6 +2,7 @@
 import { AirstairForest, DeskStage, jetStairFoot, MarkerArrow, Print, printPoint, progressAt } from "../../../kit";
 import { BeatProps, sfxLocal, voLocal } from "../timeline";
 import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+import { Bright } from "./parts/Bright";
 
 const PR = { ...BIG_PRINT, rot: -1 };
 
@@ -14,7 +15,7 @@
 /**
  * Beat 6, the reveal: the print of the 727's tail above a dark, rain-soaked forest slides in with the
  * rear airstair shut (paper cue). On "lowered the rear stairs" the stair swings down and its opening
- * lights (windrush cue). On "jumped" a dotted red marker arrow drops from the stair foot into the dark
+ * lights (windrush cue). On "jumped" (soft paper swish) a bold dotted red marker arrow drops from the stair foot into the dark
  * forest. No figure: the hijacker is never shown here. A slightly firmer push toward the stair.
  * Cabin and rain beds under this beat. Caption keyword JUMPED.
  */
@@ -23,11 +24,12 @@
   const wind = sfxLocal(6, "windrush"); // 93
   const enter = progressAt(f, paper, 24);
   const stairs = progressAt(f, wind - 6, 22);
-  // "jumped" is the last word, ending at the end of the voice clip (~4.9 s = beat-local 148)
-  const jumped = voLocal(6) + 130;
+  // "jumped" is the last word, ending at the end of the voice clip (~4.9 s = beat-local 148). The arrow
+  // starts 2 frames before the soft paper swish on "jumped" (second paper cue, local 132 = abs 949).
+  const jumped = sfxLocal(6, "paper", 1, voLocal(6) + 132) - 2;
   const arrow = progressAt(f, jumped, 16);
   const from = printPoint(PR, FOOT.x + 0.03, FOOT.y + 0.05);
-  const to = printPoint(PR, FOOT.x + 0.2, 0.9);
+  const to = printPoint(PR, FOOT.x + 0.27, 0.93);
   return (
     <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.2} push={0.045} origin={[300, 760]}>
       <DeskBase />
@@ -39,7 +41,10 @@
         label="EXHIBIT E · REAR AIRSTAIR"
         scene={<AirstairForest drift={f / d} stairs={stairs} figure={false} />}
       />
-      <MarkerArrow from={from} to={to} bend={-0.12} dashed strokeWidth={9} progress={arrow} />
+      {/* isolated: plain RED (normal blend) so the arrow reads on the dark forest at Short size */}
+      <Bright>
+        <MarkerArrow from={from} to={to} bend={-0.12} dashed strokeWidth={18} progress={arrow} />
+      </Bright>
     </DeskStage>
   );
 };
diff -ruN docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/Beat07Search.tsx src/episodes/ep05/scenes/Beat07Search.tsx
--- docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/Beat07Search.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat07Search.tsx	2026-12-08 09:09:37
@@ -0,0 +1,46 @@
+import React from "react";
+import { DeskStage, MarkerCircle, PHOTO, Print, progressAt, Sheet, slideIn, Stamp, Typed, WashingtonSearchMap } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+import { Bright } from "./parts/Bright";
+import { searchRing } from "./parts/Rings";
+
+const MAP_PRINT = { ...BIG_PRINT, rot: 1.2 }; // image area 880 x 682 (800:620): WA_MAP_POINTS map exactly
+// Slip under the print label; NO TRACE lands on its right half (paper, so the multiply ink reads).
+const SLIP = { x: 110, y: 1160, w: 780, h: 200, rot: -1.4 };
+
+/**
+ * Beat 7: the southwest Washington map print slides in (paper cue). On "a huge search" the search area
+ * is ringed in red marker and a slip types SEARCH AREA (typewriter cue). On "no trace" NO TRACE thuds
+ * onto the slip (stamp cue). The rain bed carries over from beat 6 and fades out under this beat.
+ * General search-area language only. Caption keyword NO TRACE.
+ */
+export const Beat07Search: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(7, "paper"); // 0
+  const tw = sfxLocal(7, "typewriter"); // 18
+  const stamp = sfxLocal(7, "stamp"); // 66, on "no trace"
+  const enter = progressAt(f, paper, 24);
+  const ring = progressAt(f, tw + 6, 18);
+  const slipIn = progressAt(f, tw - 10, 12);
+  const type = progressAt(f, tw, 24);
+  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
+  const r = searchRing(MAP_PRINT);
+  const sl = slideIn(slipIn, "left");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={6.1}>
+      <DeskBase />
+      <Print {...MAP_PRINT} enter={enter} from="right" pin={{ x: 466, y: 18 }} label="EXHIBIT F · SEARCH MAP" scene={<WashingtonSearchMap />} />
+      {enter >= 1 ? (
+        <Bright>
+          <MarkerCircle x={r.x} y={r.y} rx={r.rx} ry={r.ry} rot={-4} progress={ring} strokeWidth={9} seed={2} />
+        </Bright>
+      ) : null}
+      {slipIn > 0 ? (
+        <Sheet {...SLIP} color={PHOTO} shadow={sl.lift} transform={sl.transform} opacity={sl.opacity}>
+          <Typed text="SEARCH AREA" x={34} y={22} size={48} progress={type} />
+          <Stamp x={470} y={128} text="NO TRACE" size={84} rot={-7} dropScale={1.3} progress={stampP} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/Beat08Ransom.tsx src/episodes/ep05/scenes/Beat08Ransom.tsx
--- docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/Beat08Ransom.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat08Ransom.tsx	2026-12-08 09:09:49
@@ -0,0 +1,43 @@
+import React from "react";
+import { DeskStage, MarkerCircle, PHOTO, Print, progressAt, RiverbankBills, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+import { Bright } from "./parts/Bright";
+import { billsRing } from "./parts/Rings";
+
+const PR = { ...BIG_PRINT, rot: -1.3 }; // image area 880 x 682 (800:620): RIVERBANK_BILLS maps exactly
+const TAG = { x: 250, y: 1165, w: 660, h: 140, rot: 1.6 };
+
+/**
+ * Beat 8: the February 1980 riverbank print slides in (paper cue): rotted bundles of bills half-buried
+ * in the Columbia shore sand. On "a boy found" a tag types "1980 · $5,800 / SERIAL NUMBERS MATCH"
+ * (typewriter cue), and as it finishes, on "the ransom money", the bills are ringed in red marker.
+ * The tag states only what the record says (the serials matched), nothing about what it proves.
+ * No figure, no boy shown. Caption keyword RANSOM.
+ */
+export const Beat08Ransom: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(8, "paper"); // 0
+  const tw = sfxLocal(8, "typewriter"); // 63
+  const enter = progressAt(f, paper, 24);
+  const tagIn = progressAt(f, tw - 12, 12);
+  const tagType = progressAt(f, tw, 44);
+  const ring = progressAt(f, tw + 50, 18); // ~local 113-131, into "ransom money"
+  const r = billsRing(PR, 16);
+  const t = slideIn(tagIn, "right");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.4}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="left" pin={{ x: 466, y: 18 }} label="EXHIBIT G · RIVERBANK, 1980" scene={<RiverbankBills drift={f / d} />} />
+      {enter >= 1 ? (
+        <Bright>
+          <MarkerCircle x={r.x} y={r.y} rx={r.rx} ry={r.ry} rot={-5} progress={ring} strokeWidth={9} seed={4} />
+        </Bright>
+      ) : null}
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed lines={["1980 · $5,800", "SERIAL NUMBERS MATCH"]} x={30} y={14} size={42} lh={1.3} progress={tagType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/Beat09Questions.tsx src/episodes/ep05/scenes/Beat09Questions.tsx
--- docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/Beat09Questions.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat09Questions.tsx	2026-12-08 09:10:05
@@ -0,0 +1,41 @@
+import React from "react";
+import { DeskStage, MarkerCircle, MarkerNote, Pin, Print, progressAt, RedString, RiverbankBills, WashingtonSearchMap } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { Bright } from "./parts/Bright";
+import { billsRing, searchRing } from "./parts/Rings";
+
+// Both unlabelled; image areas ~800:620 so the anchors map (the map's small tags are switched off).
+const MAP = { x: 400, y: 380, w: 560, h: 444, rot: 2.2, border: 22 };
+const CASH = { x: 90, y: 800, w: 600, h: 475, rot: -2, border: 22 };
+
+/**
+ * Beat 9: the cash print (bottom left, its bills still ringed) and the search-area map (top right,
+ * ringed) lie on the folder. On "how did it get there?" a pin goes into the bills (pin cue 1) and red
+ * string runs up to the search area, pinned there on "where was the rest?" (pin cue 2), when a red
+ * marker "?" is written on the folder beside the string. Asks, claims nothing. Keyword THE REST.
+ */
+export const Beat09Questions: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const [p1, p2] = sfxLocalAll(9, "pin"); // 9, 57
+  const sr = searchRing(MAP, 10);
+  const br = billsRing(CASH, 8);
+  const from: [number, number] = [br.x, br.y - br.ry * 0.3];
+  const to: [number, number] = [sr.x, sr.y];
+  const string = progressAt(f, (p1 ?? 9) + 1, (p2 ?? 57) - (p1 ?? 9) - 5);
+  const q = progressAt(f, (p2 ?? 57) + 2, 14);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.6} push={0.04} origin={[540, 820]}>
+      <DeskBase />
+      <Print {...MAP} pin={{ x: MAP.w / 2, y: 16 }} scene={<WashingtonSearchMap labels={false} />} />
+      <Print {...CASH} pin={{ x: 80, y: 16 }} scene={<RiverbankBills drift={0.5 + f / d / 3} />} />
+      <Bright>
+        <MarkerCircle x={sr.x} y={sr.y} rx={sr.rx} ry={sr.ry} rot={-4} strokeWidth={7} seed={2} />
+        <MarkerCircle x={br.x} y={br.y} rx={br.rx} ry={br.ry} rot={-5} strokeWidth={7} seed={4} />
+      </Bright>
+      <Pin x={from[0]} y={from[1]} size={32} progress={progressAt(f, (p1 ?? 9) - 3, 5)} />
+      <RedString from={from} to={to} sag={40} progress={string} />
+      <Pin x={to[0]} y={to[1]} size={32} progress={progressAt(f, (p2 ?? 57) - 3, 5)} />
+      <MarkerNote text="?" x={740} y={850} size={170} rot={8} progress={q} />
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/Beat10Theories.tsx src/episodes/ep05/scenes/Beat10Theories.tsx
--- docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/Beat10Theories.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat10Theories.tsx	2026-12-08 09:21:43
@@ -0,0 +1,39 @@
+import React from "react";
+import { AirstairForest, DeskStage, IndexCard, Print, progressAt, SLOW_CAMERA, Stamp, WashingtonSearchMap } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+// Print on each card's left (card coords): image area 344 x 266 (~800:620).
+const PRINT = { x: 28, y: 108, w: 380, h: 300, rot: -1.5, border: 17 };
+
+const CARDS: { box: Box; title: string; from: "left" | "right"; scene: React.ReactNode }[] = [
+  { box: { x: 70, y: 380, w: 846, h: 440, rot: -1.6 }, title: "THEORY 1 · DIED IN THE JUMP", from: "right", scene: <AirstairForest figure={false} /> },
+  { box: { x: 80, y: 850, w: 836, h: 440, rot: 1.2 }, title: "THEORY 2 · SURVIVED AND VANISHED", from: "left", scene: <WashingtonSearchMap labels={false} /> },
+];
+
+/**
+ * Beat 10, the theories. Two index cards, one per paper cue ("Some think he died in the jump",
+ * "Others think he survived"); each is stamped UNPROVEN on its stamp cue ("jump", "disappeared").
+ * Theory 1 carries the open airstair over the forest (no figure), theory 2 the search-area map.
+ * Neither is favoured: both get the same stamp. Titles are pre-typed. Slow camera.
+ */
+export const Beat10Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const papers = sfxLocalAll(10, "paper"); // 0, 69
+  const stamps = sfxLocalAll(10, "stamp"); // 45, 141
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} {...SLOW_CAMERA} seed={10.2}>
+      <DeskBase />
+      {CARDS.map((c, i) => {
+        const a = papers[i] ?? i * 70;
+        const s = stamps[i] ?? a + 45;
+        return (
+          <IndexCard key={c.title} {...c.box} title={c.title} titleSize={38} enter={progressAt(f, a - 2, 22)} from={c.from} pin={{ x: c.box.w - 56, y: 24 }}>
+            <Print {...PRINT} scene={c.scene} />
+            <Stamp x={575} y={262} text="UNPROVEN" size={64} rot={-9} dropScale={1.3} progress={progressAt(f, s - 7, 12)} />
+          </IndexCard>
+        );
+      })}
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/Beat11Unknown.tsx src/episodes/ep05/scenes/Beat11Unknown.tsx
--- docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/Beat11Unknown.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat11Unknown.tsx	2026-12-08 09:10:46
@@ -0,0 +1,56 @@
+import React from "react";
+import { CoffeeRing, DeskStage, easeInOutCubic, Folder, FountainPen, lerp, progressAt, rotPt, seg, SLOW_CAMERA, Stamp, TabLabel } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { CASE_LABEL, FOLDER } from "./parts/DeskBase";
+import { FolderExhibits, MEMO } from "./parts/FolderExhibits";
+
+// The memo centre in frame coords (the folder div is rotated about its own centre, tab included).
+const TAB_H = 74;
+const FOLDER_C: [number, number] = [FOLDER.x + FOLDER.w / 2, FOLDER.y - TAB_H + (FOLDER.h + TAB_H) / 2];
+const MEMO_C = rotPt([FOLDER.x + MEMO.x + MEMO.w / 2, FOLDER.y + MEMO.y + MEMO.h / 2], FOLDER_C, FOLDER.rot);
+// Camera: open close on the memo (scale ZOOM, its centre at FOCUS; the typed line stays inside
+// x 150..890), then pull back to the whole folder (scale 0.84 about (540, 950)) after "in 2016".
+const ZOOM = 1.75;
+const FOCUS: [number, number] = [520, 760];
+const END = { s: 0.84, o: [540, 950] as const };
+const PULL = { start: 104, frames: 34 };
+// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
+// pops in when the swing starts; the swing runs straight through 0.5 and never holds there.
+const SWING = 26;
+
+/**
+ * Beat 11. Close on the FBI memo slip, which types "FBI · NORJAK · 2016" (typewriter cue). After
+ * "in twenty sixteen" the camera pulls back to the whole folder, every exhibit linked by red string
+ * (from the pin cue, "To this day"). The folder closes during "no one knows who D.B. Cooper" (its
+ * swing ends on the folder cue's slap). CASE OPEN thuds onto the cover on the stamp cue, just after
+ * the last word "was", and the lamp flickers once. Slow camera. Keyword NO ONE KNOWS.
+ */
+export const Beat11Unknown: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(11, "typewriter"); // 18
+  const pin = sfxLocal(11, "pin"); // 123
+  const fold = sfxLocal(11, "folder"); // 180
+  const stamp = sfxLocal(11, "stamp"); // 228, just after "was"
+  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
+  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * MEMO_C; end: o + 0.84 (p - o)
+  const s = lerp(ZOOM, END.s, t);
+  const tx = lerp(FOCUS[0] - ZOOM * MEMO_C[0], END.o[0] * (1 - END.s), t);
+  const ty = lerp(FOCUS[1] - ZOOM * MEMO_C[1], END.o[1] * (1 - END.s), t);
+  const swingStart = fold - SWING + 9; // cover lands ~9 frames into the folder clip (the slap)
+  const string = progressAt(f, pin - 4, Math.max(8, swingStart - 6 - (pin - 4)));
+  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
+  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
+  const flick = stamp + 10;
+  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.5} flicker={flicker}>
+      <div style={{ position: "absolute", inset: 0, transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`, transformOrigin: "0 0" }}>
+        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
+        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
+          <FolderExhibits memo={progressAt(f, tw, 40)} string={string} pin={progressAt(f, pin - 3, 5)} />
+        </Folder>
+        <FountainPen />
+        <Stamp x={FOLDER.x + FOLDER.w / 2 - 30} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={116} rot={-8} dropScale={1.3} progress={stampP} />
+      </div>
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/parts/Bright.tsx src/episodes/ep05/scenes/parts/Bright.tsx
--- docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/parts/Bright.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/parts/Bright.tsx	2026-12-08 09:09:11
@@ -0,0 +1,10 @@
+import React from "react";
+
+/**
+ * Full-frame isolated layer (frame coords). The kit marker marks (MarkerArrow, MarkerCircle,
+ * MarkerNote) blend with multiply, which sinks RED into the dark slate prints; inside an isolated
+ * group they blend against transparency instead, so they composite as plain RED (normal blend).
+ */
+export const Bright: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
+  <div style={{ position: "absolute", inset: 0, isolation: "isolate", pointerEvents: "none" }}>{children}</div>
+);
diff -ruN docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/parts/FolderExhibits.tsx src/episodes/ep05/scenes/parts/FolderExhibits.tsx
--- docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/parts/FolderExhibits.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/parts/FolderExhibits.tsx	2026-12-08 09:13:52
@@ -0,0 +1,42 @@
+import React from "react";
+import { AirstairForest, JetNightStairs, PHOTO, Pin, Print, RedString, RiverbankBills, rotPt, Sheet, TicketStub, Typed, WashingtonSearchMap } from "../../../../kit";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+// Every exhibit, small and label-free, in folder-body coords (990 x 1240). Index 2 is the FBI memo slip.
+const EXHIBITS: (Box & { scene?: React.ReactNode })[] = [
+  { x: 40, y: 50, w: 430, h: 330, rot: -3, scene: <JetNightStairs /> },
+  { x: 525, y: 60, w: 420, h: 320, rot: 2.5, scene: <TicketStub /> },
+  { x: 470, y: 470, w: 480, h: 190, rot: -2 }, // FBI · NORJAK · 2016 memo
+  { x: 40, y: 440, w: 410, h: 320, rot: 2, scene: <AirstairForest figure={false} /> },
+  { x: 50, y: 840, w: 430, h: 330, rot: -1.5, scene: <WashingtonSearchMap labels={false} /> },
+  { x: 520, y: 800, w: 430, h: 340, rot: 2, scene: <RiverbankBills /> },
+];
+export const MEMO = EXHIBITS[2];
+const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 20], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
+// string order zig-zags down the folder: jet, ticket, memo, airstair, map, riverbank
+const ORDER = [0, 1, 2, 3, 4, 5];
+const PINS = ORDER.map((i) => pinOf(EXHIBITS[i]));
+
+/**
+ * The whole case laid out inside the folder body: every exhibit print, the FBI memo slip (typed by
+ * `memo` 0..1) and red string through all their pins (`string` 0..1, first pin pressed by `pin`).
+ */
+export const FolderExhibits: React.FC<{ memo: number; string: number; pin: number }> = ({ memo, string, pin }) => (
+  <>
+    {EXHIBITS.map(({ scene, ...b }, i) =>
+      scene ? (
+        <Print key={i} {...b} border={18} scene={scene} />
+      ) : (
+        <Sheet key={i} {...b} color={PHOTO}>
+          <Typed text="FBI · NORJAK · 2016" x={30} y={56} size={38} progress={memo} />
+          <div style={{ position: "absolute", left: 30, right: 30, top: 122, height: 2, background: "rgba(18,20,23,0.25)" }} />
+          <div style={{ position: "absolute", left: 30, width: 300, top: 148, height: 10, background: "rgba(61,75,90,0.45)" }} />
+        </Sheet>
+      ),
+    )}
+    {PINS.map(([x, y], i) => (
+      <Pin key={i} x={x} y={y} size={30} progress={i === 0 ? pin : 1} />
+    ))}
+    <RedString pts={PINS} sag={30} progress={string} />
+  </>
+);
diff -ruN docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/parts/Rings.tsx src/episodes/ep05/scenes/parts/Rings.tsx
--- docs/superpowers/sdd-ep05/snap/base4/ep05/scenes/parts/Rings.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/parts/Rings.tsx	2026-12-08 09:09:37
@@ -0,0 +1,23 @@
+import { printPoint, RIVERBANK_BILLS, WA_MAP_POINTS } from "../../../../kit";
+
+type Pr = { x: number; y: number; w: number; h: number; rot?: number; border?: number; bottom?: number };
+const img = (pr: Pr) => {
+  const b = pr.border ?? 26;
+  return { w: pr.w - 2 * b, h: pr.h - b - (pr.bottom ?? b) };
+};
+
+/** Red marker ring round the search area of a WashingtonSearchMap print (frame coords). */
+export const searchRing = (pr: Pr, pad = 18) => {
+  const s = WA_MAP_POINTS.search;
+  const [x, y] = printPoint(pr, s.x, s.y);
+  const i = img(pr);
+  return { x, y, rx: s.rx * i.w + pad, ry: s.ry * i.h + pad * 0.9 };
+};
+
+/** Red marker ring round the bills of a RiverbankBills print (frame coords). */
+export const billsRing = (pr: Pr, pad = 10) => {
+  const [x, y] = printPoint(pr, RIVERBANK_BILLS.x, RIVERBANK_BILLS.y);
+  const i = img(pr);
+  const rx = RIVERBANK_BILLS.r * i.w + pad;
+  return { x, y, rx, ry: rx * 0.55 };
+};
--- docs/superpowers/sdd-ep05/snap/base4/timeline.json	2026-12-08 09:05:31
+++ episodes/ep05-db-cooper/timeline.json	2026-12-08 09:10:56
@@ -147,6 +147,11 @@
           "file": "ep05/sfx/windrush.wav",
           "atFrame": 910,
           "volume": 0.5
+        },
+        {
+          "file": "shared/sfx/paper.wav",
+          "atFrame": 949,
+          "volume": 0.45
         }
       ]
     },
===== build_timeline.py (current)
import json, math, os, subprocess

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
EP_DIR = 'ep05-db-cooper'
EPN = 'ep05'  # public/<EPN> prefix
EP = f'{ROOT}/episodes/{EP_DIR}'
PUB = f'{ROOT}/public'
FPS = 30


def plan_beats(vo_durations, fps=30, lead_in=0.3, gap=0.35, tail=0.4, end_card=3.0, extra_gaps=None):
    extra_gaps = extra_gaps or {}  # {beat n: extra seconds of hold after that line}
    beats = []
    f0 = 0
    last = len(vo_durations) - 1
    for i, d in enumerate(vo_durations):
        lead = lead_in if i == 0 else 0.0
        sec = lead + d + gap + extra_gaps.get(i + 1, 0.0) + (tail if i == last else 0.0)
        dur = math.ceil(sec * fps)
        beats.append({
            'n': i + 1,
            'voDurationSec': round(d, 3),
            'startFrame': f0,
            'durationInFrames': dur,
            'voStartFrame': f0 + round(lead * fps),
            'sfx': [],
        })
        f0 += dur
    ec = round(end_card * fps)
    return {'fps': fps, 'width': 1080, 'height': 1920,
            'totalFrames': f0 + ec, 'beats': beats,
            'endCard': {'startFrame': f0, 'durationInFrames': ec}}


VOL = {'typewriter': 0.6, 'paper': 0.8, 'pin': 0.8, 'stamp': 1.0, 'folder': 0.9, 'endsting': 0.7,
       'windrush': 0.5}
ROOMTONE_VOL = 0.18
CABIN_VOL = 0.22
RAIN_VOL = 0.2
CABIN_RUNS = ((1, 4), (6, 6))   # inclusive beat ranges
RAIN_RUNS = ((6, 7),)


def place_sfx(tl):
    """SFX atFrame values are ABSOLUTE composition frames; file paths are relative to public/.
    Offsets are seconds into each beat's VO wav, from silencedetect (-35 dB, 0.1 s) phrase boundaries.
    Choices are documented in audio-report.md."""
    b = {x['n']: x for x in tl['beats']}
    v = lambda n, sec: b[n]['voStartFrame'] + round(sec * 30)
    def s(name, at, vol=None):
        f = f'ep05/sfx/{name}.wav' if name == 'windrush' else f'shared/sfx/{name}.wav'
        return {'file': f, 'atFrame': int(at), 'volume': VOL[name] if vol is None else vol}
    b[1]['sfx'] = [s('typewriter', b[1]['startFrame'] + 3),   # STILL UNSOLVED · CASE 05 typed
                   s('stamp', v(1, 0.6)),                    # title thud, on "nineteen seventy-one"
                   s('paper', v(1, 1.9)),                    # 727 print slides in, after "hijacked a plane"
                   s('stamp', v(1, 5.9))]                    # UNSOLVED lands on "night"
    b[2]['sfx'] = [s('typewriter', v(2, 0.1)),               # case tab types
                   s('paper', v(2, 2.0)),                    # ticket card, on "Dan Cooper"
                   s('typewriter', v(2, 3.0))]               # PASSENGER line typed, "short flight"
    b[3]['sfx'] = [s('paper', v(3, 0.0)),                    # briefcase print
                   s('paper', v(3, 1.0)),                    # note slip, "handed a flight attendant"
                   s('typewriter', v(3, 3.1))]               # BOMB line typed, "he had a bomb"
    b[4]['sfx'] = [s('paper', v(4, 0.0)),                    # money bag print
                   s('typewriter', v(4, 1.5))]               # $200,000 tag, after "$200,000"
    b[5]['sfx'] = [s('paper', v(5, 0.0)),                    # tarmac print
                   s('typewriter', v(5, 2.0))]               # SEATTLE tag, "took the money"
    b[6]['sfx'] = [s('paper', v(6, 0.0)),                    # airstair print
                   s('windrush', v(6, 3.1)),                 # door/air rush on "lowered the rear stairs"
                   s('paper', v(6, 4.4), 0.45)]              # soft marker swish: red arrow drawn on "jumped"
    b[7]['sfx'] = [s('paper', v(7, 0.0)),                    # map print
                   s('typewriter', v(7, 0.6)),               # SEARCH AREA label
                   s('stamp', v(7, 2.2))]                    # NO TRACE on "no trace"
    b[8]['sfx'] = [s('paper', v(8, 0.0)),                    # riverbank print
                   s('typewriter', v(8, 2.1))]               # 1980 tag typed
    b[9]['sfx'] = [s('pin', v(9, 0.3)),                      # red string runs cash -> map
                   s('pin', v(9, 1.9))]                      # marker "?" on "where was the rest"
    b[10]['sfx'] = [s('paper', v(10, 0.0)), s('stamp', v(10, 1.5)),   # THEORY 1, UNPROVEN
                    s('paper', v(10, 2.3)), s('stamp', v(10, 4.7))]   # THEORY 2, UNPROVEN
    b[11]['sfx'] = [s('paper', v(11, 0.0)),                  # memo slip
                    s('typewriter', v(11, 0.6)),             # FBI · NORJAK · 2016 typed
                    s('pin', v(11, 4.1)),                    # string links exhibits
                    s('folder', v(11, 6.0)),                 # folder closes, "Cooper really was"
                    s('stamp', v(11, 7.6))]                  # CASE OPEN just after the last word
    tl['endCard']['sfx'] = [s('endsting', tl['endCard']['startFrame'] + 6)]
    return tl


def ambient(tl):
    amb = [{'file': 'shared/sfx/roomtone.wav', 'startFrame': 0, 'durationInFrames': tl['totalFrames'],
            'volume': ROOMTONE_VOL, 'loop': True}]
    bs = {x['n']: x for x in tl['beats']}
    for runs, f, vol in ((CABIN_RUNS, 'ep05/sfx/cabin.wav', CABIN_VOL), (RAIN_RUNS, 'ep05/sfx/rain.wav', RAIN_VOL)):
        for lo, hi in runs:
            st = bs[lo]['startFrame']
            en = bs[hi]['startFrame'] + bs[hi]['durationInFrames']
            amb.append({'file': f, 'startFrame': st, 'durationInFrames': en - st, 'volume': vol, 'loop': True})
    return amb


def probe(rel):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', f'{PUB}/{rel}']).decode())


def main(gap=0.25, holds=None):
    lines = json.load(open(f'{EP}/lines.json'))['lines']
    durs = [probe(f"{EPN}/vo/{l['n']:02d}.wav") for l in lines]
    eg = {6: 0.6, 11: 0.8}
    eg.update(holds or {})
    tl = place_sfx(plan_beats(durs, gap=gap, extra_gaps=eg))
    for bt, l in zip(tl['beats'], lines):
        bt['caption'] = l['caption']
        bt['vo'] = f"{EPN}/vo/{l['n']:02d}.wav"
    order = ['n', 'caption', 'vo', 'voDurationSec', 'startFrame', 'durationInFrames', 'voStartFrame', 'sfx']
    tl['beats'] = [{k: b[k] for k in order} for b in tl['beats']]
    tl['ambient'] = ambient(tl)
    all_sfx = [x for b in tl['beats'] for x in b['sfx']] + tl['endCard'].get('sfx', []) + tl['ambient']
    for x in all_sfx:
        if probe(x['file']) <= 0:
            raise SystemExit(f"missing or empty sfx: {x['file']}")
    json.dump(tl, open(f'{EP}/timeline.json', 'w'), indent=2, ensure_ascii=False)
    for b in tl['beats']:
        for x in b['sfx']:
            end = x['atFrame'] + math.ceil(probe(x['file']) * FPS)
            over = end - (b['startFrame'] + b['durationInFrames'])
            if over > 0:
                print('overrun beat', b['n'], x['file'], '+', over)
    print('totalFrames', tl['totalFrames'], 'sec', round(tl['totalFrames'] / FPS, 2))
    for b in tl['beats']:
        print(b['n'], b['voDurationSec'], b['startFrame'], b['durationInFrames'])
    return tl


if __name__ == '__main__':
    main()
