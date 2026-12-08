# Ep01 Task 4 review package (diff vs snap/base4; src/kit/scenes voynich*, index.ts, KitSheetEp03, Root/package changed concurrently by Ep03 T1 — excluded)
diff --color -ruN docs/superpowers/sdd-ep01/snap/base4/src/episodes/ep01/Ep01.tsx src/episodes/ep01/Ep01.tsx
--- docs/superpowers/sdd-ep01/snap/base4/src/episodes/ep01/Ep01.tsx	2026-12-08 01:40:41
+++ src/episodes/ep01/Ep01.tsx	2026-12-08 01:44:08
@@ -8,13 +8,13 @@
 import { Beat04Sighting } from "./scenes/Beat04Sighting";
 import { Beat05Inventory } from "./scenes/Beat05Inventory";
 import { Beat06Lifeboat } from "./scenes/Beat06Lifeboat";
-import { makePlaceholder } from "./scenes/parts/Placeholder";
+import { Beat07LastEntry } from "./scenes/Beat07LastEntry";
+import { Beat08Fumes } from "./scenes/Beat08Fumes";
+import { Beat09Pump } from "./scenes/Beat09Pump";
+import { Beat10NeverFound } from "./scenes/Beat10NeverFound";
+import { Beat11NoOneKnows } from "./scenes/Beat11NoOneKnows";
 
-/**
- * Beat number -> scene. Beats 7-11 are placeholders until Task 4 builds them: create
- * scenes/Beat07LogEntry.tsx etc. (same BeatProps contract) and swap them in here.
- * Beats 10 and 11 should use SLOW_CAMERA (beat 10 is the held pause).
- */
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
   2: Beat02Voyage,
@@ -22,11 +22,11 @@
   4: Beat04Sighting,
   5: Beat05Inventory,
   6: Beat06Lifeboat,
-  7: makePlaceholder(7, "LOG CARD · LAST ENTRY · 9 DAYS"),
-  8: makePlaceholder(8, "THEORY 1 · FUMES · UNPROVEN"),
-  9: makePlaceholder(9, "THEORIES 2 + 3 · UNPROVEN"),
-  10: makePlaceholder(10, "EMPTY SEA AT DUSK · ?"),
-  11: makePlaceholder(11, "FOLDER CLOSES · CASE OPEN"),
+  7: Beat07LastEntry,
+  8: Beat08Fumes,
+  9: Beat09Pump,
+  10: Beat10NeverFound,
+  11: Beat11NoOneKnows,
 };
 
 /** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
diff --color -ruN docs/superpowers/sdd-ep01/snap/base4/src/episodes/ep01/scenes/Beat07LastEntry.tsx src/episodes/ep01/scenes/Beat07LastEntry.tsx
--- docs/superpowers/sdd-ep01/snap/base4/src/episodes/ep01/scenes/Beat07LastEntry.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat07LastEntry.tsx	2026-12-08 01:50:02
@@ -0,0 +1,53 @@
+import React from "react";
+import { DeskStage, EmptyDeck, IndexCard, MarkerNote, Pin, Print, progressAt, RedString, Stamp } from "../../../kit";
+import { BeatProps, chunkLocal, sfxLocal } from "../timeline";
+import { DeskBase, rotPt } from "./parts/DeskBase";
+
+// The empty-deck print from beat 6, now smaller and pinned top-right; the log card rests below it.
+const DECK = { x: 430, y: 372, w: 490, h: 420, rot: 2.5 };
+const CARD = { x: 80, y: 850, w: 830, h: 420, rot: -2 };
+const CARD_PIN: [number, number] = [740, 26]; // card coords
+const DECK_PIN: [number, number] = [DECK.w / 2, 18]; // print coords
+
+const LINES = ["25 NOV 1872 · 8 A.M.", "6 MILES OFF SANTA MARIA"];
+
+const framePt = (box: { x: number; y: number; w: number; h: number; rot: number }, p: [number, number]) =>
+  rotPt([box.x + p[0], box.y + p[1]], [box.x + box.w / 2, box.y + box.h / 2], box.rot);
+
+/**
+ * Beat 7: the ship's log card, already on the folder, types its last entry (typewriter cue at 0).
+ * LAST ENTRY is stamped on it (stamp cue). On "nine days" the marker writes "9 DAYS"; then red
+ * string runs from the card to the empty-deck print and is pinned there (pin cue).
+ */
+export const Beat07LastEntry: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(7, "typewriter"); // 0
+  const stamp = sfxLocal(7, "stamp"); // 30
+  const pin = sfxLocal(7, "pin"); // 74
+  const type = progressAt(f, tw, Math.max(12, stamp - tw - 4));
+  const stampP = progressAt(f, stamp - 7, 12); // impact at progress 0.6 -> on the cue
+  // "nine days" sits in the second half of chunk 0 ("The last log entry was nine days earlier.")
+  const days = progressAt(f, Math.max(stamp + 10, chunkLocal(7, 0) + 46), 14);
+  const string = progressAt(f, pin - 14, 14);
+  const from = framePt(CARD, CARD_PIN);
+  const to = framePt(DECK, DECK_PIN);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={6.3}>
+      <DeskBase />
+      <Print {...DECK} label="EXHIBIT B" scene={<EmptyDeck drift={0.5 + (0.5 * f) / d} />} />
+      <IndexCard
+        {...CARD}
+        title="SHIP'S LOG · MARY CELESTE"
+        lines={LINES}
+        size={50}
+        titleSize={36}
+        typeProgress={type}
+        pin={{ x: CARD_PIN[0], y: CARD_PIN[1] }}
+      >
+        <Stamp x={560} y={318} text="LAST ENTRY" size={66} rot={-7} progress={stampP} />
+      </IndexCard>
+      <MarkerNote text="9 DAYS" x={82} y={610} size={88} rot={-9} progress={days} />
+      <RedString from={from} to={to} sag={40} progress={string} />
+      <Pin x={to[0]} y={to[1]} size={34} progress={progressAt(f, pin - 3, 5)} />
+    </DeskStage>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep01/snap/base4/src/episodes/ep01/scenes/Beat08Fumes.tsx src/episodes/ep01/scenes/Beat08Fumes.tsx
--- docs/superpowers/sdd-ep01/snap/base4/src/episodes/ep01/scenes/Beat08Fumes.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat08Fumes.tsx	2026-12-08 01:50:13
@@ -0,0 +1,39 @@
+import React from "react";
+import { BarrelVapour, DeskStage, IndexCard, LifeboatGlyph, MarkerArrow, Print, progressAt, Stamp } from "../../../kit";
+import { BeatProps, chunkLocal, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+const CARD = { x: 76, y: 430, w: 850, h: 850, rot: -1.5 };
+// barrel print on the card (card coords); image area 478 x 458
+const BARREL = { x: 40, y: 124, w: 530, h: 510, rot: -2.5, border: 26 };
+const BOAT = { x: 610, y: 500, w: 210, h: 84 };
+
+/**
+ * Beat 8, theory 1. The theory card slides in (paper cue) and its title types (typewriter cue). It
+ * carries a barrel print with faint vapour. On "so everyone fled into the lifeboat" a red dotted
+ * arrow runs to a tiny lifeboat. UNPROVEN is stamped on the stamp cue: a theory, not a finding.
+ */
+export const Beat08Fumes: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(8, "paper"); // 0
+  const tw = sfxLocal(8, "typewriter"); // 9
+  const stamp = sfxLocal(8, "stamp"); // 166
+  const fled = chunkLocal(8, 4); // "so everyone fled" (chunks are flattened: 4 one-liners, then 2)
+  const enter = progressAt(f, paper - 2, 22);
+  const type = progressAt(f, tw, 30);
+  const arrow = progressAt(f, fled + 4, 26);
+  const boat = progressAt(f, fled + 22, 8);
+  const stampP = progressAt(f, stamp - 7, 12);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={7.7}>
+      <DeskBase />
+      <IndexCard {...CARD} title="THEORY 1 · FUMES" titleSize={44} typeProgress={type} enter={enter} from="right" pin={{ x: 790, y: 26 }}>
+        <Print {...BARREL} scene={<BarrelVapour drift={f / d} />} />
+        <MarkerArrow from={[560, 330]} to={[BOAT.x + 10, BOAT.y + 10]} bend={-0.25} dashed strokeWidth={7} progress={arrow} />
+        <div style={{ position: "absolute", left: BOAT.x, top: BOAT.y, opacity: boat, transform: `translateY(${(1 - boat) * 10}px)` }}>
+          <LifeboatGlyph w={BOAT.w} h={BOAT.h} />
+        </div>
+        <Stamp x={425} y={735} text="UNPROVEN" size={96} rot={-8} progress={stampP} />
+      </IndexCard>
+    </DeskStage>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep01/snap/base4/src/episodes/ep01/scenes/Beat09Pump.tsx src/episodes/ep01/scenes/Beat09Pump.tsx
--- docs/superpowers/sdd-ep01/snap/base4/src/episodes/ep01/scenes/Beat09Pump.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat09Pump.tsx	2026-12-08 01:50:33
@@ -0,0 +1,58 @@
+import React from "react";
+import { BarrelVapour, DeskStage, IndexCard, Print, progressAt, PumpParts, Stamp, Waterspout } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+type Theory = {
+  card: { x: number; y: number; w: number; h: number; rot: number };
+  title: string;
+  scene: (drift: number) => React.ReactNode;
+  from: "left" | "right";
+};
+
+// Two theory cards, one above the other. Each holds a print (image area 444 x 340, ~1.3:1) on its left
+// and takes its UNPROVEN stamp on the right. Titles are pre-typed (no typewriter cue in this beat).
+const THEORIES: Theory[] = [
+  { card: { x: 70, y: 352, w: 850, h: 470, rot: -1.8 }, title: "THEORY 2 · BROKEN PUMP", scene: (dr) => <PumpParts drift={dr} />, from: "left" },
+  { card: { x: 84, y: 856, w: 836, h: 470, rot: 1.6 }, title: "THEORY 3 · WATERSPOUT", scene: (dr) => <Waterspout drift={dr} />, from: "right" },
+];
+const PRINT = { x: 30, y: 98, w: 496, h: 392, rot: -1.5, border: 26 };
+// Theory 1, filed in the lower slot (already stamped) until theory 3 slides over it, so the folder
+// never reads half empty while the pump is discussed.
+const FILED = { x: 100, y: 874, w: 820, h: 452, rot: -2.6 };
+
+/**
+ * Beat 9, theories 2 and 3. Each card slides in on its paper cue ("a broken pump", "a sudden
+ * waterspout") and is stamped UNPROVEN on its stamp cue.
+ */
+export const Beat09Pump: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const papers = sfxLocalAll(9, "paper"); // 0, 105
+  const stamps = sfxLocalAll(9, "stamp"); // 87, 144
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={8.9}>
+      <DeskBase />
+      <IndexCard {...FILED} title="THEORY 1 · FUMES" titleSize={40} pin={{ x: FILED.w - 60, y: 24 }}>
+        <Print {...PRINT} h={FILED.h - PRINT.y - 26} scene={<BarrelVapour drift={0.6 + (0.4 * f) / d} />} />
+        <Stamp x={640} y={290} text="UNPROVEN" size={58} rot={-10} />
+      </IndexCard>
+      {THEORIES.map((t, i) => {
+        const a = papers[i] ?? i * 105;
+        const s = stamps[i] ?? a + 60;
+        return (
+          <IndexCard
+            key={t.title}
+            {...t.card}
+            title={t.title}
+            titleSize={40}
+            enter={progressAt(f, a - 2, 22)}
+            from={t.from}
+            pin={{ x: t.card.w - 60, y: 24 }}
+          >
+            <Print {...PRINT} h={t.card.h - PRINT.y - 26} scene={t.scene(f / d)} />
+            <Stamp x={660} y={290} text="UNPROVEN" size={58} rot={-10} progress={progressAt(f, s - 7, 12)} />
+          </IndexCard>
+        );
+      })}
+    </DeskStage>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep01/snap/base4/src/episodes/ep01/scenes/Beat10NeverFound.tsx src/episodes/ep01/scenes/Beat10NeverFound.tsx
--- docs/superpowers/sdd-ep01/snap/base4/src/episodes/ep01/scenes/Beat10NeverFound.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat10NeverFound.tsx	2026-12-08 01:50:02
@@ -0,0 +1,28 @@
+import React from "react";
+import { DeskStage, EMPTY_SEA_HORIZON, EmptySeaDusk, MarkerNote, Print, SLOW_CAMERA } from "../../../kit";
+import { BeatProps } from "../timeline";
+import { DeskBase, printPoint } from "./parts/DeskBase";
+
+// image area 888 x 690 (~1.29:1, so EMPTY_SEA_HORIZON maps exactly); label margin 72
+const PRINT = { x: 56, y: 400, w: 940, h: 788, rot: -1, border: 26, bottom: 72 };
+const Q_SIZE = 64;
+
+/**
+ * Beat 10, the held pause. The empty sea at dusk already lies on the folder, with a tiny red "?" on the
+ * horizon, away from the sun. Nothing moves except the slow camera and the sea's own drift; no SFX
+ * beyond the roomtone and sea beds.
+ */
+export const Beat10NeverFound: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const [qx, qy] = printPoint(PRINT, 0.76, EMPTY_SEA_HORIZON);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} {...SLOW_CAMERA} seed={9.6}>
+      <DeskBase />
+      <Print {...PRINT} label="EXHIBIT C · NO TRACE" scene={<EmptySeaDusk drift={f / d} />} />
+      {/* the "?" sits on the horizon line: its baseline is about 0.85 of the line box */}
+      {/* isolated so the marker's multiply blend doesn't sink the red into the dark sky */}
+      <div style={{ position: "absolute", inset: 0, isolation: "isolate" }}>
+        <MarkerNote text="?" x={qx - Q_SIZE * 0.2} y={qy - Q_SIZE * 1.0} size={Q_SIZE} rot={-4} />
+      </div>
+    </DeskStage>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep01/snap/base4/src/episodes/ep01/scenes/Beat11NoOneKnows.tsx src/episodes/ep01/scenes/Beat11NoOneKnows.tsx
--- docs/superpowers/sdd-ep01/snap/base4/src/episodes/ep01/scenes/Beat11NoOneKnows.tsx	1970-01-01 08:00:00
+++ src/episodes/ep01/scenes/Beat11NoOneKnows.tsx	2026-12-08 01:50:02
@@ -0,0 +1,90 @@
+import React from "react";
+import {
+  BarrelVapour,
+  CoffeeRing,
+  DeskStage,
+  easeInOutCubic,
+  EmptyDeck,
+  EmptySeaDusk,
+  Folder,
+  IndexCard,
+  Pin,
+  Print,
+  progressAt,
+  RedString,
+  seg,
+  ShipScene,
+  SLOW_CAMERA,
+  Stamp,
+  TabLabel,
+  TwoShipsFog,
+} from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { CASE_LABEL, FOLDER, FountainPen, rotPt } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+// Every exhibit, small and label-free, laid out in folder-body coords (990 x 1240).
+const EXHIBITS: (Box & { scene?: React.ReactNode })[] = [
+  { x: 40, y: 50, w: 430, h: 330, rot: -3, scene: <ShipScene /> },
+  { x: 525, y: 70, w: 420, h: 320, rot: 2.5, scene: <TwoShipsFog /> },
+  { x: 535, y: 450, w: 400, h: 290, rot: -2.5 }, // the log card
+  { x: 60, y: 450, w: 420, h: 330, rot: 2, scene: <EmptyDeck /> },
+  { x: 50, y: 850, w: 420, h: 320, rot: -1.5, scene: <BarrelVapour /> },
+  { x: 520, y: 820, w: 430, h: 340, rot: 2, scene: <EmptySeaDusk /> },
+];
+const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 20], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
+const PINS = EXHIBITS.map(pinOf);
+
+// Pull back: the content starts a little closer than the folder framing and eases out to show it all.
+const PULL = { from: 1.1, to: 0.84, frames: 44, origin: [540, 950] as const };
+// The cover is drawn from the first frame at open 0.999 (lying folded back off the left edge, as an open
+// folder's cover does), so nothing pops in when the swing starts. The swing never holds near 0.5.
+const SWING = 26;
+
+/**
+ * Beat 11. Pull back to the whole folder: every exhibit, linked by red string (drawn from the pin cue).
+ * On "no one knows" the folder closes (its swing ends on the folder cue's slap). CASE OPEN thuds onto
+ * the cover on the stamp cue, by the last word, and the lamp flickers once. Then the end card cuts in.
+ */
+export const Beat11NoOneKnows: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const pin = sfxLocal(11, "pin"); // 6
+  const fold = sfxLocal(11, "folder"); // 69
+  const stamp = sfxLocal(11, "stamp"); // 90
+  const pull = easeInOutCubic(progressAt(f, 0, PULL.frames));
+  const scale = PULL.from + (PULL.to - PULL.from) * pull;
+  const string = progressAt(f, pin, 36);
+  const swingStart = fold - SWING + 9; // cover lands ~9 frames into the folder clip (the slap)
+  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
+  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
+  const flick = stamp + 10;
+  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.2} flicker={flicker}>
+      <div
+        style={{
+          position: "absolute",
+          inset: 0,
+          transform: `scale(${scale.toFixed(4)})`,
+          transformOrigin: `${PULL.origin[0]}px ${PULL.origin[1]}px`,
+        }}
+      >
+        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
+        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
+          {EXHIBITS.map(({ scene, ...b }, i) =>
+            scene ? (
+              <Print key={i} {...b} border={18} scene={scene} />
+            ) : (
+              <IndexCard key={i} {...b} title="" lines={[]} size={34} />
+            ),
+          )}
+          {PINS.map(([x, y], i) => (
+            <Pin key={i} x={x} y={y} size={30} progress={i === 0 ? progressAt(f, pin - 3, 5) : 1} />
+          ))}
+          <RedString pts={[PINS[0], PINS[1], PINS[2], PINS[3], PINS[4], PINS[5]]} sag={30} progress={string} />
+        </Folder>
+        <FountainPen />
+        <Stamp x={FOLDER.x + FOLDER.w / 2 - 10} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={120} rot={-8} progress={stampP} />
+      </div>
+    </DeskStage>
+  );
+};
