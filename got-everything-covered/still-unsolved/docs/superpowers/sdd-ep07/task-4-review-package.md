# Ep07 Task 4 review package (other episodes excluded)

## episodes/ep07-amelia-earhart diff (timeline cue moves)
```diff
(no audio snapshot; see report for 3 SFX cue moves in timeline.json + build_timeline.py)
```
## src diff
```diff
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/Ep07.tsx src/episodes/ep07/Ep07.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/Ep07.tsx	2026-12-08 11:00:27
+++ src/episodes/ep07/Ep07.tsx	2026-12-08 11:06:11
@@ -8,9 +8,13 @@
 import { Beat04Howland } from "./scenes/Beat04Howland";
 import { Beat05Itasca } from "./scenes/Beat05Itasca";
 import { Beat06Message } from "./scenes/Beat06Message";
-import { makePlaceholder } from "./scenes/parts/Placeholder";
+import { Beat07LastCall } from "./scenes/Beat07LastCall";
+import { Beat08Search } from "./scenes/Beat08Search";
+import { Beat09Theories } from "./scenes/Beat09Theories";
+import { Beat10Sonar } from "./scenes/Beat10Sonar";
+import { Beat11Unknown } from "./scenes/Beat11Unknown";
 
-/** Beat number -> scene (each gets its beat-local frame; see BeatProps). Beats 7-11: Task 4. */
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
   2: Beat02Route,
@@ -18,11 +22,11 @@
   4: Beat04Howland,
   5: Beat05Itasca,
   6: Beat06Message,
-  7: makePlaceholder(7, "8:43 AM · LINE 157 337"),
-  8: makePlaceholder(8, "SEARCH ENDS 19 JUL 1937 · NO TRACE"),
-  9: makePlaceholder(9, "TWO THEORIES · UNPROVEN x2"),
-  10: makePlaceholder(10, "2024 SONAR TARGET · RULED OUT"),
-  11: makePlaceholder(11, "FOLDER CLOSES · CASE OPEN"),
+  7: Beat07LastCall,
+  8: Beat08Search,
+  9: Beat09Theories,
+  10: Beat10Sonar,
+  11: Beat11Unknown,
 };
 
 /** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat03Crew.tsx src/episodes/ep07/scenes/Beat03Crew.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat03Crew.tsx	2026-12-08 11:00:27
+++ src/episodes/ep07/scenes/Beat03Crew.tsx	2026-12-08 11:03:47
@@ -32,11 +32,11 @@
  */
 export const Beat03Crew: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
   const tw = sfxLocal(3, "typewriter"); // 3
-  const paper = sfxLocal(3, "paper"); // 30
+  const paper = sfxLocal(3, "paper"); // 46 = pin - 10, just before "seven thousand" (~68)
   const pin = sfxLocal(3, "pin"); // 56
   const cardIn = progressAt(f, tw - 3, 12);
   const cardType = progressAt(f, tw, 42);
-  const tagIn = progressAt(f, paper - 2, 16);
+  const tagIn = progressAt(f, paper, 7); // settled by 53, as its pin starts
   const loop = easeInOutCubic(progressAt(f, pin + 8, 30));
   const c = slideIn(cardIn, "left");
   const t = slideIn(tagIn, "right");
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat04Howland.tsx src/episodes/ep07/scenes/Beat04Howland.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat04Howland.tsx	2026-12-08 11:00:27
+++ src/episodes/ep07/scenes/Beat04Howland.tsx	2026-12-08 11:03:47
@@ -35,7 +35,7 @@
   const enter = progressAt(f, paper, 24);
   const tagIn = progressAt(f, tw - 6, 12);
   const tagType = progressAt(f, tw, 42);
-  const loop = easeInOutCubic(progressAt(f, pen - 2, 26));
+  const loop = easeInOutCubic(progressAt(f, pen + 8, 24)); // starts on "speck" (~107-110), after "a tiny"
   const t = slideIn(tagIn, "left");
   return (
     <DeskStage frame={f} duration={d} lamp={{ cx: 560, cy: 860 }} seed={3.7}>
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat06Message.tsx src/episodes/ep07/scenes/Beat06Message.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat06Message.tsx	2026-12-08 11:00:27
+++ src/episodes/ep07/scenes/Beat06Message.tsx	2026-12-08 11:04:04
@@ -16,6 +16,24 @@
 const TX = 40;
 const L2_TOP = 34 + SIZE * 1.4;
 
+/** The 7:42 log slip (frame coords). Also rests, fully marked, under the 8:43 slip in beat 7. */
+export const MessageSlip: React.FC<{
+  type?: number;
+  pin?: number;
+  under?: number;
+  query?: number;
+  lift?: number;
+  transform?: string;
+  opacity?: number;
+}> = ({ type = 1, pin = 1, under = 1, query = 1, lift, transform, opacity }) => (
+  <Sheet {...SLIP} color={PHOTO} shadow={lift} transform={transform} opacity={opacity}>
+    <Typed lines={[L1, L2]} x={TX} y={34} size={SIZE} lh={1.4} progress={type} caret={under <= 0} />
+    <Pin x={790} y={18} size={30} progress={pin} />
+    <MarkerUnderline x={TX + 4 * ADV} y={L2_TOP + SIZE * 1.12} w={14 * ADV} progress={under} />
+    <MarkerNote text="?" x={TX + 18 * ADV + 26} y={L2_TOP - 34} size={104} rot={8} progress={query} />
+  </Sheet>
+);
+
 /**
  * Beat 6, the clue. The 1930s radio set print (headphones on the desk) slides in over the resting
  * Itasca print (paper cue); the shortwave static burst plays under "Her voice came through". The
@@ -40,12 +58,7 @@
       {enter < 1 ? <Print {...ITASCA_PRINT} label={ITASCA_LABEL} scene={<ItascaCutter drift={1} />} /> : null}
       <Print {...RADIO_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={RADIO_LABEL} scene={<RadioSet drift={f / d} />} />
       {slipIn > 0 ? (
-        <Sheet {...SLIP} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
-          <Typed lines={[L1, L2]} x={TX} y={34} size={SIZE} lh={1.4} progress={slipType} caret={under <= 0} />
-          <Pin x={790} y={18} size={30} progress={progressAt(f, tw - 3, 4)} />
-          <MarkerUnderline x={TX + 4 * ADV} y={L2_TOP + SIZE * 1.12} w={14 * ADV} progress={under} />
-          <MarkerNote text="?" x={TX + 18 * ADV + 26} y={L2_TOP - 34} size={104} rot={8} progress={query} />
-        </Sheet>
+        <MessageSlip type={slipType} pin={progressAt(f, tw - 3, 4)} under={under} query={query} lift={s.lift} transform={s.transform} opacity={s.opacity} />
       ) : null}
     </DeskStage>
   );
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat07LastCall.tsx src/episodes/ep07/scenes/Beat07LastCall.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat07LastCall.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat07LastCall.tsx	2026-12-08 11:05:21
@@ -0,0 +1,32 @@
+import React from "react";
+import { DeskStage, easeInOutCubic, Print, progressAt, RadioSet, slideIn } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { LastSlip } from "./parts/LastSlip";
+import { RADIO_LABEL, RADIO_PRINT } from "./parts/Prints";
+import { MessageSlip } from "./Beat06Message";
+
+/**
+ * Beat 7, the last call. The radio print and the marked 7:42 slip rest from beat 6. Under "About an
+ * hour later," a second Itasca log slip (pre-printed header) slides up over the 7:42 slip (paper cue),
+ * and under "she radioed one last position" its entry types "8:43 AM · LINE 157 337" (typewriter
+ * cue, local 48). On "Then the ship heard nothing" the radio print dims and its dial goes dark while
+ * the static burst (radio cue) fades out. Caption keyword NOTHING. No bed.
+ */
+export const Beat07LastCall: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(7, "paper"); // 0
+  const tw = sfxLocal(7, "typewriter", 0, 48); // 48, "she radioed" starts at 45
+  const radio = sfxLocal(7, "radio", 0, 108); // 108
+  const slipIn = progressAt(f, paper, 12);
+  const type = progressAt(f, tw + 2, 40); // done by 90, before "position" ends (98)
+  const dim = easeInOutCubic(progressAt(f, radio + 14, 40)); // 122-162: "Then the ship heard nothing"
+  const s = slideIn(slipIn, "bottom", 420);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 840 }} seed={7.4}>
+      <DeskBase />
+      <Print {...RADIO_PRINT} pin={{ x: 426, y: 18 }} label={RADIO_LABEL} scene={<RadioSet drift={0.6 + (0.4 * f) / d} dim={dim} />} />
+      <MessageSlip />
+      <LastSlip type={type} pin={progressAt(f, paper + 10, 4)} caret={f >= tw && f < tw + 50} lift={s.lift} transform={s.transform} opacity={s.opacity} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat08Search.tsx src/episodes/ep07/scenes/Beat08Search.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat08Search.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat08Search.tsx	2026-12-08 11:13:23
@@ -0,0 +1,48 @@
+import React from "react";
+import { DeskStage, PHOTO, Print, progressAt, RadioSet, RED, SearchPlaneSea, Sheet, slideIn, Stamp, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { LastSlip } from "./parts/LastSlip";
+import { RADIO_LABEL, RADIO_PRINT, SEARCH_LABEL, SEARCH_PRINT } from "./parts/Prints";
+import { MessageSlip } from "./Beat06Message";
+
+// Search tag panel below the print's exhibit label: with the print it covers both log slips once in
+// (they stop rendering then). The slips draw under the print, so the label stays on top.
+const PANEL = { x: 80, y: 1088, w: 860, h: 290, rot: -0.6 };
+// NO TRACE on the empty sea of the print. Drop at 1.3x stays well clear of x 950 (checked on stills).
+const STAMP = { x: 520, y: 860 };
+
+/**
+ * Beat 8: the search seaplane print (a floatplane over empty ocean) slides in over the dimmed radio
+ * print (paper cue). A tag panel slides up over the log slips and types "SEARCH ENDS / 19 JUL 1937"
+ * (typewriter cue) under "searched for over two weeks". Just after "They found nothing." NO TRACE
+ * lands on the empty sea (stamp cue, local 136; impact on the cue, ~12 f of dwell). Ocean bed.
+ */
+export const Beat08Search: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(8, "paper"); // 0
+  const tw = sfxLocal(8, "typewriter", 0, 15); // 15
+  const stamp = sfxLocal(8, "stamp", 0, 136); // 136 = "nothing." end + 2
+  const enter = progressAt(f, paper, 22);
+  const panelIn = progressAt(f, tw - 8, 12);
+  const p = slideIn(panelIn, "bottom", 460);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.7}>
+      <DeskBase />
+      {enter < 1 ? <Print {...RADIO_PRINT} pin={{ x: 426, y: 18 }} label={RADIO_LABEL} scene={<RadioSet drift={1} dim={1} />} /> : null}
+      {panelIn < 1 ? (
+        <>
+          <MessageSlip />
+          <LastSlip />
+        </>
+      ) : null}
+      <Print {...SEARCH_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={SEARCH_LABEL} scene={<SearchPlaneSea drift={f / d} />} />
+      {panelIn > 0 ? (
+        <Sheet {...PANEL} color={PHOTO} shadow={p.lift} transform={p.transform} opacity={p.opacity}>
+          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 12, background: RED, opacity: 0.8 }} />
+          <Typed lines={["SEARCH ENDS", "19 JUL 1937"]} x={48} y={44} size={74} lh={1.25} progress={progressAt(f, tw + 3, 40)} caret={f < tw + 46} />
+        </Sheet>
+      ) : null}
+      <Stamp {...STAMP} text="NO TRACE" size={100} rot={-8} dropScale={1.3} progress={progressAt(f, stamp - 7, 12)} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat09Theories.tsx src/episodes/ep07/scenes/Beat09Theories.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat09Theories.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat09Theories.tsx	2026-12-08 11:05:43
@@ -0,0 +1,57 @@
+import React from "react";
+import { DeskStage, IndexCard, NikumaroroAtoll, Print, progressAt, Stamp } from "../../../kit";
+import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+const CARD1: Box = { x: 74, y: 384, w: 842, h: 320, rot: -1.4 };
+const CARD2: Box = { x: 84, y: 736, w: 832, h: 600, rot: 1.1 };
+// Small Nikumaroro print on theory 2 (card-local). Image area 364 x 282 (800:620), label-free.
+const ATOLL = { x: 396, y: 196, w: 400, h: 318, rot: 2.5, border: 18 };
+
+/**
+ * Beat 9, the theories, presented as theories (as Ep06): no card is favoured, both get the same stamp.
+ * THEORY 1 · OUT OF FUEL, SANK slides in with the line (paper cue 0) and is stamped UNPROVEN just after
+ * "ran out of fuel and sank." (stamp cue 85). THEORY 2 · CASTAWAYS ON NIKUMARORO slides in on "Others
+ * think" (paper cue 102); a small print of the atoll is pinned to it (pin cue 126). UNPROVEN lands just
+ * after "a remote island." (stamp cue 193, ~17 f of dwell). No bed.
+ */
+export const Beat09Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const papers = sfxLocalAll(9, "paper"); // 0, 102
+  const stamps = sfxLocalAll(9, "stamp"); // 85, 193
+  const pin = sfxLocal(9, "pin", 0, 126); // 126
+  const [a1, a2] = [papers[0] ?? 0, papers[1] ?? 102];
+  const [s1, s2] = [stamps[0] ?? 85, stamps[1] ?? 193];
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={9.4}>
+      <DeskBase />
+      <IndexCard
+        {...CARD1}
+        title="THEORY 1 · OUT OF FUEL, SANK"
+        titleSize={40}
+        lines={["NEAR HOWLAND ISLAND?"]}
+        size={38}
+        enter={progressAt(f, a1 - 2, 20)}
+        typeProgress={progressAt(f, a1 + 4, 26)}
+        from="right"
+        pin={{ x: CARD1.w - 56, y: 24 }}
+      >
+        <Stamp x={590} y={232} text="UNPROVEN" size={58} rot={-8} dropScale={1.3} progress={progressAt(f, s1 - 7, 12)} />
+      </IndexCard>
+      <IndexCard
+        {...CARD2}
+        title="THEORY 2 · CASTAWAYS ON NIKUMARORO"
+        titleSize={38}
+        lines={["GARDNER ISLAND?"]}
+        size={38}
+        enter={progressAt(f, a2 - 2, 20)}
+        typeProgress={progressAt(f, a2 + 4, 28)}
+        from="left"
+        pin={{ x: CARD2.w - 38, y: 22 }}
+      >
+        <Print {...ATOLL} enter={progressAt(f, pin - 9, 10)} from="right" pin={{ y: 14 }} scene={<NikumaroroAtoll drift={f / d} />} />
+        <Stamp x={214} y={440} text="UNPROVEN" size={58} rot={-8} dropScale={1.3} progress={progressAt(f, s2 - 7, 12)} />
+      </IndexCard>
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat10Sonar.tsx src/episodes/ep07/scenes/Beat10Sonar.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat10Sonar.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat10Sonar.tsx	2026-12-08 11:13:51
@@ -0,0 +1,39 @@
+import React from "react";
+import { DeskStage, easeInOutCubic, MarkerCircle, PHOTO, Print, printPoint, progressAt, Sheet, slideIn, SLOW_CAMERA, SONAR_BLOB, SonarStrip, Stamp, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { SONAR_LABEL, SONAR_PRINT } from "./parts/Prints";
+
+const TAG = { x: 150, y: 1160, w: 620, h: 108, rot: -1.6 };
+const BLOB = printPoint(SONAR_PRINT, SONAR_BLOB.x, SONAR_BLOB.y);
+// RULED OUT left of and below the blob (its text clears the red loop) so the 1.3x drop (plus the slow push) stays well clear of x 950.
+const STAMP = { x: 500, y: BLOB[1] + 80 };
+
+/**
+ * Beat 10, hedged. The side-scan sonar strip print slides in (paper cue); a tag types "2024 SONAR
+ * TARGET" (typewriter cue) under "In 2024". On "looked like her plane" a red marker loop rings the
+ * plane-shaped return (the print has no ring of its own). Just after "It turned out to be rocks." RULED
+ * OUT lands across it (stamp cue, local 171; ~12 f of dwell). Caption keyword ROCKS. Ocean bed. Slow camera.
+ */
+export const Beat10Sonar: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(10, "paper"); // 0
+  const tw = sfxLocal(10, "typewriter", 0, 9); // 9
+  const stamp = sfxLocal(10, "stamp", 0, 171); // 171 = "rocks." end + 2
+  const enter = progressAt(f, paper, 22);
+  const tagIn = progressAt(f, tw - 6, 12);
+  const t = slideIn(tagIn, "left");
+  const loop = easeInOutCubic(progressAt(f, 76, 24)); // "looked like her plane" (~70-107)
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} {...SLOW_CAMERA} seed={10.3}>
+      <DeskBase />
+      <Print {...SONAR_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={SONAR_LABEL} scene={<SonarStrip drift={f / d} />} />
+      {enter >= 1 ? <MarkerCircle x={BLOB[0]} y={BLOB[1]} rx={118} ry={84} progress={loop} seed={5} strokeWidth={8} /> : null}
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed text="2024 SONAR TARGET" x={40} y={26} size={52} progress={progressAt(f, tw + 4, 30)} caret={f < tw + 40} />
+        </Sheet>
+      ) : null}
+      <Stamp {...STAMP} text="RULED OUT" size={92} rot={-8} dropScale={1.3} progress={progressAt(f, stamp - 7, 12)} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat11Unknown.tsx src/episodes/ep07/scenes/Beat11Unknown.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/Beat11Unknown.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/Beat11Unknown.tsx	2026-12-08 11:15:43
@@ -0,0 +1,106 @@
+import React from "react";
+import {
+  CoffeeRing,
+  DeskStage,
+  easeInOutCubic,
+  Folder,
+  FountainPen,
+  HowlandSpeck,
+  ItascaCutter,
+  lerp,
+  Pin,
+  Print,
+  progressAt,
+  RadioSet,
+  RedString,
+  rotPt,
+  SearchPlaneSea,
+  seg,
+  SLOW_CAMERA,
+  SonarStrip,
+  Stamp,
+  TabLabel,
+  WorldRouteMap,
+} from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { CASE_LABEL, FOLDER } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+const B = 18; // exhibit border
+// Every exhibit, small and label-free (no built-in tags or rings: they would be under 32 px here), in
+// folder-body coords (990 x 1240). Image areas are ~800:620. The sonar strip is last (the camera opens on it)
+// and keeps a small RULED OUT stamp from beat 10.
+const EXHIBITS: (Box & { scene: React.ReactNode })[] = [
+  { x: 40, y: 50, w: 430, h: 334, rot: -3, scene: <WorldRouteMap progress={1} labels={false} ring={false} /> },
+  { x: 525, y: 70, w: 420, h: 326, rot: 2.5, scene: <HowlandSpeck /> },
+  { x: 60, y: 450, w: 420, h: 326, rot: 2, scene: <ItascaCutter /> },
+  { x: 535, y: 455, w: 400, h: 311, rot: -2.5, scene: <RadioSet dim={1} /> },
+  { x: 50, y: 850, w: 420, h: 326, rot: -1.5, scene: <SearchPlaneSea /> },
+  { x: 520, y: 820, w: 430, h: 334, rot: 2, scene: null }, // the sonar strip (drawn per frame)
+];
+const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 20], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
+const PINS = EXHIBITS.map(pinOf);
+// One string: sonar -> search (bottom row), up to Itasca, across to the radio, up to Howland, then across
+// the top margin into the route map's pin. Nothing hangs below the map's pin, so no string crosses its
+// red route.
+const STRING = [5, 4, 2, 3, 1, 0];
+const LAST = EXHIBITS[5];
+
+// The sonar print centre in frame coords (the folder div is rotated about its own centre, tab included).
+const TAB_H = 74;
+const FOLDER_C: [number, number] = [FOLDER.x + FOLDER.w / 2, FOLDER.y - TAB_H + (FOLDER.h + TAB_H) / 2];
+const LAST_C = rotPt([FOLDER.x + LAST.x + LAST.w / 2, FOLDER.y + LAST.y + LAST.h / 2], FOLDER_C, FOLDER.rot);
+// Camera (as Ep04-06 beat 11): open close on the sonar exhibit (scale ZOOM, its centre at FOCUS), then
+// pull back to the whole folder (scale 0.84 about (540, 950)) under "Nearly ninety years later,".
+const ZOOM = 2.0;
+const FOCUS: [number, number] = [520, 760];
+const END = { s: 0.84, o: [540, 950] as const };
+const PULL = { start: 8, frames: 38 };
+// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
+// pops in when the swing starts. The swing runs straight through 0.5 and never holds there.
+const SWING = 26;
+const SLAP = 1; // the folder clip's slap is ~1 frame in (measured)
+
+/**
+ * Beat 11. Close on the sonar exhibit, then (paper cue, "Nearly ninety years later,") the camera pulls
+ * back to the whole folder; from the pin cue the exhibits are linked by red string. The cover swings
+ * shut during "...what happened to Amelia Earhart" and slaps on the folder cue right after "Earhart."
+ * (local 146); CASE OPEN thuds onto the cover on the stamp cue (local 149), and the lamp flickers once.
+ * Slow camera. No bed.
+ */
+export const Beat11Unknown: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const pin = sfxLocal(11, "pin", 0, 30); // 30
+  const fold = sfxLocal(11, "folder", 0, 146); // 146 = VO end
+  const stamp = sfxLocal(11, "stamp", 0, 149); // 149
+  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
+  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * LAST_C; end: o + 0.84 (p - o)
+  const s = lerp(ZOOM, END.s, t);
+  const tx = lerp(FOCUS[0] - ZOOM * LAST_C[0], END.o[0] * (1 - END.s), t);
+  const ty = lerp(FOCUS[1] - ZOOM * LAST_C[1], END.o[1] * (1 - END.s), t);
+  const swingStart = fold + SLAP - SWING; // 121: the cover lands on the slap (147)
+  const string = progressAt(f, pin - 4, Math.max(8, swingStart - 6 - (pin - 4)));
+  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
+  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
+  const flick = stamp + 8;
+  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.7} flicker={flicker}>
+      <div style={{ position: "absolute", inset: 0, transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`, transformOrigin: "0 0" }}>
+        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
+        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
+          {EXHIBITS.map(({ scene, ...b }, i) => (
+            <Print key={i} {...b} border={B} scene={i === 5 ? <SonarStrip drift={0.3 + 0.5 * (f / d)} /> : scene} />
+          ))}
+          {PINS.map(([x, y], i) => (
+            <Pin key={i} x={x} y={y} size={30} progress={i === 5 ? progressAt(f, pin - 3, 5) : 1} />
+          ))}
+          <RedString pts={STRING.map((i) => PINS[i])} sag={30} progress={string} />
+          {/* the beat-10 verdict stays on the sonar exhibit: it was rock, not the plane */}
+          <Stamp x={LAST.x + LAST.w / 2 - 40} y={LAST.y + LAST.h - 64} text="RULED OUT" size={44} rot={-8} />
+        </Folder>
+        <FountainPen />
+        <Stamp x={FOLDER.x + FOLDER.w / 2 - 40} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={112} rot={-8} dropScale={1.3} progress={stampP} />
+      </div>
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/parts/LastSlip.tsx src/episodes/ep07/scenes/parts/LastSlip.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/parts/LastSlip.tsx	1970-01-01 08:00:00
+++ src/episodes/ep07/scenes/parts/LastSlip.tsx	2026-12-08 11:05:03
@@ -0,0 +1,27 @@
+import React from "react";
+import { INK, PHOTO, Pin, RED, Sheet, Typed } from "../../../../kit";
+
+/** The 8:43 log slip (frame coords), laid over the 7:42 slip in beat 7; rests in beat 8. */
+export const LAST_SLIP = { x: 120, y: 1096, w: 800, h: 250, rot: 1.6 } as const;
+const ENTRY = "8:43 AM · LINE 157 337";
+
+/**
+ * Pre-printed "ITASCA RADIO LOG · 2 JUL 1937" header (32 px, faint ink), then the typed entry
+ * "8:43 AM · LINE 157 337" (60 px). `type` 0..1 types the entry; `pin` presses its pin in.
+ */
+export const LastSlip: React.FC<{ type?: number; pin?: number; caret?: boolean; lift?: number; transform?: string; opacity?: number }> = ({
+  type = 1,
+  pin = 1,
+  caret = false,
+  lift,
+  transform,
+  opacity,
+}) => (
+  <Sheet {...LAST_SLIP} color={PHOTO} shadow={lift} transform={transform} opacity={opacity}>
+    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
+    <Typed text="ITASCA RADIO LOG · 2 JUL 1937" x={40} y={34} size={32} caret={false} color={INK} style={{ opacity: 0.6, letterSpacing: 1 }} />
+    <div style={{ position: "absolute", left: 40, right: 40, top: 86, height: 2, background: INK, opacity: 0.25 }} />
+    <Typed text={ENTRY} x={40} y={118} size={60} progress={type} caret={caret} />
+    <Pin x={LAST_SLIP.w - 60} y={24} size={30} progress={pin} />
+  </Sheet>
+);
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/parts/Placeholder.tsx src/episodes/ep07/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/parts/Placeholder.tsx	2026-12-08 11:00:27
+++ src/episodes/ep07/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
@@ -1,24 +0,0 @@
-import React from "react";
-import { DeskStage, MARKER, RED, Sheet, Typed } from "../../../../kit";
-import { BeatProps } from "../../timeline";
-import { DeskBase } from "./DeskBase";
-
-/**
- * Stand-in for beats Task 4 still has to build: the desk, the folder and a typed note.
- * Replace by creating scenes/BeatNN*.tsx and swapping it into SCENES in Ep07.tsx.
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
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/parts/Prints.tsx src/episodes/ep07/scenes/parts/Prints.tsx
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/scenes/parts/Prints.tsx	2026-12-08 11:00:27
+++ src/episodes/ep07/scenes/parts/Prints.tsx	2026-12-08 11:05:03
@@ -23,3 +23,11 @@
 /** Beat 6 radio print (rests in beat 7). Sits high so the log slip below clears its exhibit label. */
 export const RADIO_PRINT = { ...SLOT, x: 96, y: 352, rot: 0.9 } as const;
 export const RADIO_LABEL = "EXHIBIT D · RADIO, 2 JUL 1937";
+
+/** Beat 8 search seaplane print (over the dimmed radio print). */
+export const SEARCH_PRINT = { ...SLOT, x: 104, y: 372, rot: 1.0 } as const;
+export const SEARCH_LABEL = "EXHIBIT E · SEARCH, JULY 1937";
+
+/** Beat 10 sonar strip print. */
+export const SONAR_PRINT = { ...SLOT, x: 92, y: 384, rot: -0.9 } as const;
+export const SONAR_LABEL = "EXHIBIT F · SONAR, 2024";
diff -ruN -x l docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/timeline.ts src/episodes/ep07/timeline.ts
--- docs/superpowers/sdd-ep07/snap/base4/src/episodes/ep07/timeline.ts	2026-12-08 11:00:27
+++ src/episodes/ep07/timeline.ts	2026-12-08 11:06:11
@@ -97,7 +97,6 @@
 /**
  * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
  * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
- * Beats 7-11 keywords are provisional (Task 4 builds those scenes).
  */
 export const CAPTION_CHUNKS: Record<number, string[][]> = {
   1: [["In 1937,"], ["Amelia Earhart [vanished]", "over the Pacific."], ["She was never found."]],
```
