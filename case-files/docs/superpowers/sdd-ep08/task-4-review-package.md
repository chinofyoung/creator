# Ep08 Task 4 review package (other episodes excluded)
```diff
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/Ep08.tsx src/episodes/ep08/Ep08.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/Ep08.tsx	2026-12-08 11:15:52
+++ src/episodes/ep08/Ep08.tsx	2026-12-08 11:19:24
@@ -8,9 +8,13 @@
 import { Beat04Figure } from "./scenes/Beat04Figure";
 import { Beat05SignalCut } from "./scenes/Beat05SignalCut";
 import { Beat06StrikesAgain } from "./scenes/Beat06StrikesAgain";
-import { makePlaceholder } from "./scenes/parts/Placeholder";
+import { Beat07NinetySeconds } from "./scenes/Beat07NinetySeconds";
+import { Beat08Microwave } from "./scenes/Beat08Microwave";
+import { Beat09Investigation } from "./scenes/Beat09Investigation";
+import { Beat10Theories } from "./scenes/Beat10Theories";
+import { Beat11Unknown } from "./scenes/Beat11Unknown";
 
-/** Beat number -> scene (each gets its beat-local frame; see BeatProps). Beats 7-11: Task 4. */
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
   2: Beat02Chicago,
@@ -18,11 +22,11 @@
   4: Beat04Figure,
   5: Beat05SignalCut,
   6: Beat06StrikesAgain,
-  7: makePlaceholder(7, "TOWER · ABOUT 90 SECONDS"),
-  8: makePlaceholder(8, "MICROWAVE LINK · WHO HAD THE GEAR?"),
-  9: makePlaceholder(9, "FCC · UNIDENTIFIED"),
-  10: makePlaceholder(10, "TWO THEORIES · UNPROVEN x2"),
-  11: makePlaceholder(11, "STATUTE 1992 · CASE OPEN"),
+  7: Beat07NinetySeconds,
+  8: Beat08Microwave,
+  9: Beat09Investigation,
+  10: Beat10Theories,
+  11: Beat11Unknown,
 };
 
 /** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat06StrikesAgain.tsx src/episodes/ep08/scenes/Beat06StrikesAgain.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat06StrikesAgain.tsx	2026-12-08 11:15:52
+++ src/episodes/ep08/scenes/Beat06StrikesAgain.tsx	2026-12-08 11:19:24
@@ -4,14 +4,15 @@
 import { DeskBase } from "./parts/DeskBase";
 import { FIGURE_SMALL, FIGURE_PIN, LIVING_LABEL, LIVING_PRINT, LIVING_TV, RACK_LABEL, RACK_PRINT } from "./parts/Prints";
 
-// "WTTW · 11 PM" slip left of the small print (12 chars ~ 310 px at 46 px).
-const TAG = { x: 150, y: 1170, w: 400, h: 100, rot: -2 };
+// "WTTW · ABOUT 11 PM" slip left of the small print (18 chars ~ 423 px at 42 px). Right edge 620,
+// clear of the small print (its rotated left edge is at ~643).
+const TAG = { x: 128, y: 1170, w: 492, h: 100, rot: -2 };
 
 /**
  * Beat 6: the living-room print (an armchair from behind facing a set glowing with snow) slides in
  * over the resting rack print (paper cue), and the beat 4 blank-figure print slides in small at lower
  * right: the first hijacked TV. From "it struck again" red string runs from the small print's top border up
- * to the living-room set and is pinned (pin cue, 51). On "W T T W" the tag slip types "WTTW · 11 PM"
+ * to the living-room set and is pinned (pin cue, 51). On "W T T W" the tag slip types "WTTW · ABOUT 11 PM"
  * (typewriter cue, 87). No programme imagery on the set: snow only. TV static bed under this beat.
  */
 export const Beat06StrikesAgain: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
@@ -21,7 +22,7 @@
   const enter = progressAt(f, paper, 24);
   const smallIn = progressAt(f, paper + 6, 18);
   const tagIn = progressAt(f, tw - 8, 10);
-  const tagType = progressAt(f, tw, 26);
+  const tagType = progressAt(f, tw, 32);
   const t = slideIn(tagIn, "left");
   const from = printPoint(FIGURE_SMALL, FIGURE_PIN.x, FIGURE_PIN.y);
   const to = printPoint(LIVING_PRINT, LIVING_TV.x, LIVING_TV.y);
@@ -34,7 +35,7 @@
       <Print {...FIGURE_SMALL} enter={smallIn} from="right" scene={<BlankFigureTv drift={0.25} />} />
       {tagIn > 0 ? (
         <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
-          <Typed text="WTTW · 11 PM" x={40} y={22} size={46} progress={tagType} />
+          <Typed text="WTTW · ABOUT 11 PM" x={32} y={24} size={42} progress={tagType} />
         </Sheet>
       ) : null}
       <Pin x={from[0]} y={from[1]} size={28} progress={progressAt(f, stringStart - 3, 4)} />
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat07NinetySeconds.tsx src/episodes/ep08/scenes/Beat07NinetySeconds.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat07NinetySeconds.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat07NinetySeconds.tsx	2026-12-08 11:22:49
@@ -0,0 +1,48 @@
+import React from "react";
+import { BroadcastTower, DeskStage, LivingRoomTv, MarkerCircle, MarkerNote, PHOTO, Print, printPoint, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { LIVING_LABEL, LIVING_PRINT, TOWER_LABEL, TOWER_PRINT } from "./parts/Prints";
+
+// The note sits between the slip and the two-line caption pill (pill top ~1332).
+// "ABOUT 90 SECONDS" slip under the tower print (16 chars ~ 412 px at 46 px). Right edge 640.
+const TAG = { x: 120, y: 1126, w: 520, h: 96, rot: -1.4 };
+// The transmitter hut at the tower's foot (fractions of the 800 x 620 box; see BroadcastTower).
+const HUT = printPoint(TOWER_PRINT, 515 / 800, 520 / 620);
+// Beacon blink: on ~0.6 s of every 1.2 s, eased so it glows rather than strobes.
+const blink = (f: number) => {
+  const t = (f % 36) / 36;
+  return t < 0.5 ? Math.sin((t / 0.5) * Math.PI) : 0.08;
+};
+
+/**
+ * Beat 7: the broadcast-tower print (a guyed lattice transmitter at night, transmitter hut at its foot)
+ * slides in over the resting living-room print (paper cue); its red aircraft beacon blinks all beat.
+ * On "about ninety seconds" the slip types "ABOUT 90 SECONDS" (typewriter cue, 42). On "Nobody was at
+ * the transmitter" a red marker loop rings the empty hut and "NO ONE ON DUTY" is written on the folder.
+ * Caption keyword NINETY. TV static bed under this beat.
+ */
+export const Beat07NinetySeconds: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(7, "paper"); // 0
+  const tw = sfxLocal(7, "typewriter", 0, 42); // 42, on "about ninety"
+  const enter = progressAt(f, paper, 24);
+  const tagIn = progressAt(f, tw - 8, 10);
+  const tagType = progressAt(f, tw, 30);
+  const t = slideIn(tagIn, "left");
+  const ring = progressAt(f, 92, 16); // "Nobody was at the transmitter" starts at ~90
+  const note = progressAt(f, 106, 20);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={6.7}>
+      <DeskBase />
+      {enter < 1 ? <Print {...LIVING_PRINT} label={LIVING_LABEL} scene={<LivingRoomTv drift={1} />} /> : null}
+      <Print {...TOWER_PRINT} enter={enter} from="right" label={TOWER_LABEL} scene={<BroadcastTower drift={f / d} beacon={blink(f)} />} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="ABOUT 90 SECONDS" x={40} y={20} size={46} progress={tagType} />
+        </Sheet>
+      ) : null}
+      <MarkerCircle x={HUT[0]} y={HUT[1]} rx={80} ry={52} rot={-5} progress={ring} seed={3} />
+      <MarkerNote text="NO ONE ON DUTY" x={300} y={1240} size={56} rot={-2} progress={note} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat08Microwave.tsx src/episodes/ep08/scenes/Beat08Microwave.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat08Microwave.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat08Microwave.tsx	2026-12-08 11:22:49
@@ -0,0 +1,43 @@
+import React from "react";
+import { BroadcastTower, DeskStage, MarkerNote, MICROWAVE_DISH, MicrowaveDish, PHOTO, Pin, Print, printPoint, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { MICRO_LABEL, MICRO_PRINT, TOWER_LABEL, TOWER_PRINT } from "./parts/Prints";
+
+// Pre-typed slip naming the link (26 chars ~ 553 px at 38 px). Right edge 820.
+const TAG = { x: 120, y: 1124, w: 700, h: 88, rot: 1.0 };
+// Pin on the receiving tower's top (the transmitter end of the link).
+const TOWER_TOP = printPoint(MICRO_PRINT, MICROWAVE_DISH.tower.x, MICROWAVE_DISH.tower.y - 0.02);
+
+/**
+ * Beat 8, the clue: the rooftop microwave-dish print slides in over the resting tower print (paper cue).
+ * On "overpowered the stations' own microwave signals" the beam arcs reach out from the dish to the
+ * distant tower and keep pulsing; a pre-typed slip "STUDIO-TO-TRANSMITTER LINK" slides on (second paper
+ * cue, 32). On "That took skill" a pin goes into the receiving tower (pin cue, 123) and the red marker
+ * note "WHO HAD THE GEAR?" is written under the print. Caption keyword MICROWAVE. No bed.
+ */
+export const Beat08Microwave: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const [paper = 0, paper2 = 32] = sfxLocalAll(8, "paper");
+  const [pin = 123] = sfxLocalAll(8, "pin");
+  const enter = progressAt(f, paper, 24);
+  const reach = progressAt(f, 34, 60); // arcs grow out across "overpowered ... microwave signals"
+  // once the beam has reached the tower, the outer arcs breathe (never fully drop back)
+  const beam = reach < 1 ? reach : 0.86 + 0.14 * (0.5 + 0.5 * Math.cos(((f - 94) / 20) * Math.PI));
+  const tagIn = progressAt(f, paper2 - 2, 14);
+  const t = slideIn(tagIn, "left");
+  const note = progressAt(f, pin + 6, 26);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.8}>
+      <DeskBase />
+      {enter < 1 ? <Print {...TOWER_PRINT} label={TOWER_LABEL} scene={<BroadcastTower drift={1} beacon={0.4} />} /> : null}
+      <Print {...MICRO_PRINT} enter={enter} from="right" label={MICRO_LABEL} scene={<MicrowaveDish drift={f / d} beam={beam} />} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="STUDIO-TO-TRANSMITTER LINK" x={36} y={20} size={38} caret={false} />
+        </Sheet>
+      ) : null}
+      <Pin x={TOWER_TOP[0]} y={TOWER_TOP[1]} size={30} progress={progressAt(f, pin - 3, 5)} />
+      <MarkerNote text="WHO HAD THE GEAR?" x={150} y={1244} size={60} rot={-2} progress={note} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat09Investigation.tsx src/episodes/ep08/scenes/Beat09Investigation.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat09Investigation.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat09Investigation.tsx	2026-12-08 11:18:51
@@ -0,0 +1,40 @@
+import React from "react";
+import { DeskStage, MicrowaveDish, PHOTO, Pin, Print, progressAt, RED, Sheet, slideIn, Stamp, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { MICRO_LABEL, MICRO_PRINT } from "./parts/Prints";
+
+// The memo slip over the microwave print. Right edge 920; the stamp's drop stays clear of x 930.
+const MEMO = { x: 110, y: 560, w: 810, h: 560, rot: -1.2 };
+const LINES = ["RE: SIGNAL INTRUSION", "WGN-TV · WTTW", "22 NOV 1987"];
+
+/**
+ * Beat 9: the typed memo slip slides in over the resting microwave print (paper cue) and types
+ * "FCC · INVESTIGATION · 1987" (typewriter cue), then "RE: SIGNAL INTRUSION / WGN-TV · WTTW /
+ * 22 NOV 1987" and "IDENTIFIED:". UNIDENTIFIED thuds onto the memo just after "identified" (stamp cue,
+ * 123; ~10 frames of dwell to the cut). Caption keyword IDENTIFIED. No bed.
+ */
+export const Beat09Investigation: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(9, "paper"); // 0
+  const tw = sfxLocal(9, "typewriter", 0, 3); // 3
+  const stamp = sfxLocal(9, "stamp", 0, 123); // 123, just after "identified" (ends 121)
+  const memoIn = progressAt(f, paper, 16);
+  const m = slideIn(memoIn, "bottom", 600);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.9}>
+      <DeskBase />
+      <Print {...MICRO_PRINT} label={MICRO_LABEL} scene={<MicrowaveDish drift={1} beam={1} />} />
+      {memoIn > 0 ? (
+        <Sheet {...MEMO} color={PHOTO} shadow={m.lift} transform={m.transform} opacity={m.opacity}>
+          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 14, background: RED, opacity: 0.8 }} />
+          <Typed text="FCC · INVESTIGATION · 1987" x={44} y={50} size={46} progress={progressAt(f, tw, 34)} caret={f < tw + 36} />
+          <div style={{ position: "absolute", left: 44, right: 44, top: 122, height: 2, background: "rgba(18,20,23,0.3)" }} />
+          <Typed lines={LINES} x={44} y={150} size={38} lh={1.4} progress={progressAt(f, tw + 36, 40)} caret={false} />
+          <Typed text="IDENTIFIED:" x={44} y={340} size={38} progress={progressAt(f, tw + 80, 14)} caret={false} />
+          <Pin x={MEMO.w / 2} y={30} size={34} progress={progressAt(f, paper + 12, 4)} />
+          <Stamp x={410} y={450} text="UNIDENTIFIED" size={72} rot={-7} dropScale={1.3} progress={progressAt(f, stamp - 7, 12)} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat10Theories.tsx src/episodes/ep08/scenes/Beat10Theories.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat10Theories.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat10Theories.tsx	2026-12-08 11:18:51
@@ -0,0 +1,45 @@
+import React from "react";
+import { DeskStage, IndexCard, progressAt, SLOW_CAMERA, Stamp } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+const CARDS: { box: Box; title: string; line: string; from: "left" | "right" }[] = [
+  { box: { x: 74, y: 430, w: 842, h: 330, rot: -1.3 }, title: "THEORY 1 · A STATION INSIDER", line: "SOMEONE WHO KNEW THE LINKS?", from: "right" },
+  { box: { x: 84, y: 820, w: 832, h: 330, rot: 1.1 }, title: "THEORY 2 · CHICAGO HACKERS", line: "THE CITY'S HACKER UNDERGROUND?", from: "left" },
+];
+
+/**
+ * Beat 10, the theories, presented as theories. Each card slides in as its phrase starts (paper cues
+ * 0/76) and is stamped UNPROVEN just after that phrase ends (stamp cues 64 after "insider", 157 after
+ * "underground"). Same stamp on both: neither is favoured, nobody is named. Slow camera. No bed.
+ */
+export const Beat10Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const papers = sfxLocalAll(10, "paper"); // 0, 76
+  const stamps = sfxLocalAll(10, "stamp"); // 64, 157
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} {...SLOW_CAMERA} seed={10.3}>
+      <DeskBase />
+      {CARDS.map((c, i) => {
+        const a = papers[i] ?? i * 76;
+        const s = stamps[i] ?? a + 64;
+        return (
+          <IndexCard
+            key={c.title}
+            {...c.box}
+            title={c.title}
+            titleSize={40}
+            lines={[c.line]}
+            size={38}
+            enter={progressAt(f, a - 2, 20)}
+            typeProgress={progressAt(f, a + 4, 24)}
+            from={c.from}
+            pin={{ x: c.box.w - 56, y: 24 }}
+          >
+            <Stamp x={540} y={236} text="UNPROVEN" size={64} rot={-8} dropScale={1.3} progress={progressAt(f, s - 7, 12)} />
+          </IndexCard>
+        );
+      })}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat11Unknown.tsx src/episodes/ep08/scenes/Beat11Unknown.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/Beat11Unknown.tsx	1970-01-01 08:00:00
+++ src/episodes/ep08/scenes/Beat11Unknown.tsx	2026-12-08 11:23:29
@@ -0,0 +1,118 @@
+import React from "react";
+import {
+  BlankFigureTv,
+  BroadcastTower,
+  ChicagoTowers,
+  CoffeeRing,
+  CrtStatic,
+  DeskStage,
+  easeInOutCubic,
+  Folder,
+  FountainPen,
+  lerp,
+  LivingRoomTv,
+  MicrowaveDish,
+  NewsDeskTv,
+  PHOTO,
+  Pin,
+  Print,
+  progressAt,
+  RED,
+  RedString,
+  rotPt,
+  seg,
+  Sheet,
+  SLOW_CAMERA,
+  Stamp,
+  SwitchRack,
+  TabLabel,
+  Typed,
+} from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { CASE_LABEL, FOLDER } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+const B = 16; // exhibit border
+// Every exhibit, small and label-free, in folder-body coords (990 x 1240). Image areas ~800:620.
+// The skyline's built-in tag is off (too small at this size).
+const EXHIBITS: (Box & { scene: React.ReactNode })[] = [
+  { x: 40, y: 50, w: 282, h: 226, rot: -2.5, scene: <CrtStatic drift={0.4} /> },
+  { x: 356, y: 40, w: 282, h: 226, rot: 1.8, scene: <ChicagoTowers drift={0.5} labels={false} /> },
+  { x: 668, y: 56, w: 282, h: 226, rot: -1.5, scene: <NewsDeskTv drift={0.5} black={1} /> },
+  { x: 50, y: 350, w: 282, h: 226, rot: 2, scene: <BlankFigureTv drift={0.5} /> },
+  { x: 360, y: 342, w: 282, h: 226, rot: -1.8, scene: <SwitchRack drift={0.5} flip={1} /> },
+  { x: 664, y: 356, w: 282, h: 226, rot: 2.4, scene: <LivingRoomTv drift={0.5} /> },
+  { x: 180, y: 650, w: 282, h: 226, rot: -2, scene: <BroadcastTower drift={0.5} beacon={0.7} /> },
+  { x: 520, y: 644, w: 282, h: 226, rot: 1.6, scene: <MicrowaveDish drift={0.5} beam={1} /> },
+];
+// The statute slip, bottom centre (22 chars ~ 493 px at 40 px; 33.6 px effective after the pull-back).
+const SLIP: Box = { x: 190, y: 960, w: 600, h: 130, rot: -1.4 };
+const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 18], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
+const PINS = EXHIBITS.map(pinOf);
+const SLIP_PIN = pinOf(SLIP);
+// One string snaking from the slip through every exhibit: slip -> dish -> tower -> figure -> CRT ->
+// skyline -> news desk -> living room -> rack.
+const CHAIN: [number, number][] = [SLIP_PIN, ...[7, 6, 3, 0, 1, 2, 5, 4].map((i) => PINS[i])];
+
+// The slip centre in frame coords (the folder div is rotated about its own centre, tab included).
+const TAB_H = 74;
+const FOLDER_C: [number, number] = [FOLDER.x + FOLDER.w / 2, FOLDER.y - TAB_H + (FOLDER.h + TAB_H) / 2];
+const SLIP_C = rotPt([FOLDER.x + SLIP.x + SLIP.w / 2, FOLDER.y + SLIP.y + SLIP.h / 2], FOLDER_C, FOLDER.rot);
+// Camera (as Ep04-06 beat 11): open close on the slip (scale ZOOM, its centre at FOCUS; the typed line
+// stays inside x ~158..873), then pull back to the whole folder (scale 0.84 about (540, 950)) after "1992".
+const ZOOM = 1.45;
+const FOCUS: [number, number] = [535, 760];
+const END = { s: 0.84, o: [540, 950] as const };
+const PULL = { start: 100, frames: 34 };
+// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
+// pops in when the swing starts. The swing runs straight through 0.5 and never holds there.
+const SWING = 26;
+const SLAP = 1; // the shared folder clip peaks ~1 frame in (measured, RMS per frame)
+
+/**
+ * Beat 11. Close on the slip "STATUTE EXPIRED · 1992" (typewriter cue). After "passed in nineteen
+ * ninety-two" the camera pulls back to the whole folder, every exhibit linked by red string (from the
+ * pin cue). The cover swings shut during "behind the mask" and slaps on the folder cue (VO end); CASE
+ * OPEN thuds onto the cover on the stamp cue right after, and the lamp flickers once. Slow camera.
+ * Keyword 1992. No bed.
+ */
+export const Beat11Unknown: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(11, "typewriter", 0, 3); // 3
+  const pin = sfxLocal(11, "pin", 0, 99); // 99
+  const fold = sfxLocal(11, "folder", 0, 174); // 174 = VO end ("mask.")
+  const stamp = sfxLocal(11, "stamp", 0, 177); // 177
+  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
+  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * SLIP_C; end: o + 0.84 (p - o)
+  const s = lerp(ZOOM, END.s, t);
+  const tx = lerp(FOCUS[0] - ZOOM * SLIP_C[0], END.o[0] * (1 - END.s), t);
+  const ty = lerp(FOCUS[1] - ZOOM * SLIP_C[1], END.o[1] * (1 - END.s), t);
+  const swingStart = fold + SLAP - SWING; // the cover lands on the slap
+  const string = progressAt(f, pin - 4, Math.max(8, swingStart - 6 - (pin - 4)));
+  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
+  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
+  const flick = stamp + 8;
+  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.8} flicker={flicker}>
+      <div style={{ position: "absolute", inset: 0, transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`, transformOrigin: "0 0" }}>
+        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
+        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
+          {EXHIBITS.map(({ scene, ...b }, i) => (
+            <Print key={i} {...b} border={B} scene={scene} />
+          ))}
+          <Sheet {...SLIP} color={PHOTO}>
+            <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
+            <Typed text="STATUTE EXPIRED · 1992" x={40} y={44} size={40} progress={progressAt(f, tw, 36)} caret={f < tw + 40} />
+          </Sheet>
+          {PINS.map(([x, y], i) => (
+            <Pin key={i} x={x} y={y} size={28} />
+          ))}
+          <Pin x={SLIP_PIN[0]} y={SLIP_PIN[1]} size={30} progress={progressAt(f, pin - 3, 5)} />
+          <RedString pts={CHAIN} sag={26} progress={string} />
+        </Folder>
+        <FountainPen />
+        <Stamp x={FOLDER.x + FOLDER.w / 2 - 40} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={112} rot={-8} dropScale={1.3} progress={stampP} />
+      </div>
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/parts/Placeholder.tsx src/episodes/ep08/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/parts/Placeholder.tsx	2026-12-08 11:15:52
+++ src/episodes/ep08/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
@@ -1,24 +0,0 @@
-import React from "react";
-import { DeskStage, MARKER, RED, Sheet, Typed } from "../../../../kit";
-import { BeatProps } from "../../timeline";
-import { DeskBase } from "./DeskBase";
-
-/**
- * Stand-in for beats Task 4 still has to build: the desk, the folder and a typed note.
- * Replace by creating scenes/BeatNN*.tsx and swapping it into SCENES in Ep08.tsx.
- */
-export const makePlaceholder = (n: number, what: string): React.FC<BeatProps> => {
-  const P: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
-    <DeskStage frame={f} duration={d} seed={n} lamp={{ cx: 540, cy: 900 }}>
-      <DeskBase />
-      <Sheet x={140} y={520} w={760} h={420} rot={-2}>
-        <Typed lines={[`BEAT ${String(n).padStart(2, "0")} · TO BUILD`, what]} x={40} y={50} size={40} lh={1.5} />
-        <div style={{ position: "absolute", left: 40, top: 230, fontFamily: MARKER, fontSize: 64, color: RED, transform: "rotate(-6deg)" }}>
-          PLACEHOLDER
-        </div>
-      </Sheet>
-    </DeskStage>
-  );
-  P.displayName = `Beat${n}Placeholder`;
-  return P;
-};
diff -ruN -x l docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/parts/Prints.tsx src/episodes/ep08/scenes/parts/Prints.tsx
--- docs/superpowers/sdd-ep08/snap/base4/src/episodes/ep08/scenes/parts/Prints.tsx	2026-12-08 11:15:52
+++ src/episodes/ep08/scenes/parts/Prints.tsx	2026-12-08 11:18:08
@@ -34,3 +34,11 @@
 /** Tube centres (fractions of the 800 x 620 box) used as string ends. */
 export const FIGURE_PIN = { x: 0.5, y: -0.05 }; // on the small print's top border (no pin on the figure)
 export const LIVING_TV = { x: 0.66, y: 0.37 }; // top of LivingRoomTv's small set's tube
+
+/** Beat 7 broadcast-tower print (rests under beat 8). */
+export const TOWER_PRINT = { ...SLOT, x: 92, y: 376, rot: 1.0 } as const;
+export const TOWER_LABEL = "EXHIBIT F · WTTW TRANSMITTER";
+
+/** Beat 8 rooftop microwave-dish print (rests under beat 9's memo). */
+export const MICRO_PRINT = { ...SLOT, x: 100, y: 368, rot: -1.0 } as const;
+export const MICRO_LABEL = "EXHIBIT G · MICROWAVE LINK";
```
