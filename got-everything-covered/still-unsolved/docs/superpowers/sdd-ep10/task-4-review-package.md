# Ep10 Task 4 review package (other episodes excluded)
```diff
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/Ep10.tsx src/episodes/ep10/Ep10.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/Ep10.tsx	2026-12-08 12:01:38
+++ src/episodes/ep10/Ep10.tsx	2026-12-08 12:05:56
@@ -8,7 +8,11 @@
 import { Beat04Legend } from "./scenes/Beat04Legend";
 import { Beat05Accounts } from "./scenes/Beat05Accounts";
 import { Beat06Record } from "./scenes/Beat06Record";
-import { Placeholder } from "./scenes/parts/Placeholder";
+import { Beat07Flooded } from "./scenes/Beat07Flooded";
+import { Beat08Roosevelt } from "./scenes/Beat08Roosevelt";
+import { Beat09Theories } from "./scenes/Beat09Theories";
+import { Beat10Study } from "./scenes/Beat10Study";
+import { Beat11Unknown } from "./scenes/Beat11Unknown";
 
 /** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
 const SCENES: Record<number, React.FC<BeatProps>> = {
@@ -18,12 +22,11 @@
   4: Beat04Legend,
   5: Beat05Accounts,
   6: Beat06Record,
-  // Task 4 swaps in Beat07Flooded, Beat08Roosevelt, Beat09Theories, Beat10Study, Beat11Unknown
-  7: Placeholder,
-  8: Placeholder,
-  9: Placeholder,
-  10: Placeholder,
-  11: Placeholder,
+  7: Beat07Flooded,
+  8: Beat08Roosevelt,
+  9: Beat09Theories,
+  10: Beat10Study,
+  11: Beat11Unknown,
 };
 
 /** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat07Flooded.tsx src/episodes/ep10/scenes/Beat07Flooded.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat07Flooded.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat07Flooded.tsx	2026-12-08 12:04:44
@@ -0,0 +1,37 @@
+import React from "react";
+import { DeskStage, easeOutCubic, FLOODED_SHAFT, FloodedShaft, Headframe, lerp, MarkerNote, Pin, Print, printPoint, progressAt } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { FLOOD_LABEL, FLOOD_PRINT, HEADFRAME_LABEL, HEADFRAME_PRINT } from "./parts/Prints";
+
+// Clip 07 segments: "And again and again," 0-51, "seawater flooded in." 60-107 (beat-local frames).
+// The water sits low at first, then rushes up to the sea line on the flood one-shot.
+const LOW = 0.1;
+const RISE = 30;
+// Pin where the dashed sea line meets the shaft's sea-side wall: the water stops exactly at sea level.
+const SEA_PIN = printPoint(FLOOD_PRINT, FLOODED_SHAFT.x + 0.12, FLOODED_SHAFT.seaLevel);
+
+/**
+ * Beat 7, the clue that doesn't add up. The flooded-shaft cross-section print slides in over the
+ * resting headframe print (paper cue) under "And again and again,"; the shaft holds a little water.
+ * On "seawater flooded in" (flood one-shot, local 60) the water rushes up the shaft to the sea line.
+ * A pin goes in at the sea line (pin cue, 90) and the red marker writes "WHY?" on the folder below
+ * the print (one red mark off the print, the pin on it). Caption keyword FLOODED. No bed.
+ */
+export const Beat07Flooded: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(7, "paper"); // 0
+  const flood = sfxLocal(7, "flood", 0, 60); // 60
+  const pin = sfxLocal(7, "pin", 0, 90); // 90
+  const enter = progressAt(f, paper, 24);
+  const water = lerp(LOW, 1, easeOutCubic(progressAt(f, flood + 1, RISE)));
+  const note = progressAt(f, pin - 2, 14);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={6.4}>
+      <DeskBase />
+      {enter < 1 ? <Print {...HEADFRAME_PRINT} pin={{ x: 426, y: 18 }} label={HEADFRAME_LABEL} scene={<Headframe drift={1} />} /> : null}
+      <Print {...FLOOD_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={FLOOD_LABEL} scene={<FloodedShaft water={water} drift={f / d} />} />
+      <Pin x={SEA_PIN[0]} y={SEA_PIN[1]} size={28} progress={progressAt(f, pin - 3, 5)} />
+      <MarkerNote text="WHY?" x={600} y={1118} size={100} rot={-6} progress={note} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat08Roosevelt.tsx src/episodes/ep10/scenes/Beat08Roosevelt.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat08Roosevelt.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat08Roosevelt.tsx	2026-12-08 12:07:42
@@ -0,0 +1,46 @@
+import React from "react";
+import { DeskStage, FloodedShaft, Headframe, HEADFRAME, PHOTO, Pin, Print, printPoint, progressAt, RED, RedString, rotPt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { FLOOD_LABEL, FLOOD_PRINT, HEADFRAME_LABEL, HEADFRAME_PRINT } from "./parts/Prints";
+
+// Typed card below the headframe print (the name is typed only: no portrait). 22 chars at 42 px ~ 517 px.
+const CARD = { x: 104, y: 1098, w: 640, h: 206, rot: -1.2 };
+const LINES = ["OLD GOLD SALVAGE GROUP", "1909", "F. D. ROOSEVELT"];
+const CARD_PIN_LOCAL: [number, number] = [CARD.w - 54, 26];
+const CARD_PIN = rotPt([CARD.x + CARD_PIN_LOCAL[0], CARD.y + CARD_PIN_LOCAL[1]], [CARD.x + CARD.w / 2, CARD.y + CARD.h / 2], CARD.rot);
+// The string runs up to a pin at the shaft mouth under the headframe ("joined a dig").
+const SHAFT_PIN = printPoint(HEADFRAME_PRINT, HEADFRAME.shaft.x + 0.06, HEADFRAME.shaft.y);
+
+/**
+ * Beat 8: the headframe print slides back in from the left over the resting flooded print (paper cue).
+ * A typed card slides up and types "OLD GOLD SALVAGE GROUP / 1909 / F. D. ROOSEVELT" (typewriter cue,
+ * 3) under "Even a young Franklin Roosevelt". On "joined a dig" a pin goes into the card (pin cue, 60)
+ * and red string runs from it to a pin at the headframe's shaft mouth. Roosevelt appears only as a
+ * typed name. Caption keyword FRANKLIN ROOSEVELT. No bed.
+ */
+export const Beat08Roosevelt: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(8, "paper"); // 0
+  const tw = sfxLocal(8, "typewriter", 0, 3); // 3
+  const pin = sfxLocal(8, "pin", 0, 60); // 60
+  const enter = progressAt(f, paper, 24);
+  const cardIn = progressAt(f, tw - 3, 12);
+  const c = slideIn(cardIn, "bottom", 420);
+  const string = progressAt(f, pin + 1, 16);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.3}>
+      <DeskBase />
+      {enter < 1 ? <Print {...FLOOD_PRINT} pin={{ x: 426, y: 18 }} label={FLOOD_LABEL} scene={<FloodedShaft water={1} drift={1} />} /> : null}
+      <Print {...HEADFRAME_PRINT} enter={enter} from="left" pin={{ x: 426, y: 18 }} label={HEADFRAME_LABEL} scene={<Headframe drift={f / d} />} />
+      {cardIn > 0 ? (
+        <Sheet {...CARD} color={PHOTO} shadow={c.lift} transform={c.transform} opacity={c.opacity}>
+          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
+          <Typed lines={LINES} x={40} y={30} size={42} lh={1.3} progress={progressAt(f, tw + 2, 44)} caret={f < tw + 50} />
+        </Sheet>
+      ) : null}
+      <Pin x={SHAFT_PIN[0]} y={SHAFT_PIN[1]} size={28} progress={progressAt(f, pin + 12, 5)} />
+      <Pin x={CARD_PIN[0]} y={CARD_PIN[1]} size={30} progress={progressAt(f, pin - 3, 5)} />
+      <RedString from={CARD_PIN} to={SHAFT_PIN} sag={18} progress={string} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat09Theories.tsx src/episodes/ep10/scenes/Beat09Theories.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat09Theories.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat09Theories.tsx	2026-12-08 12:08:20
@@ -0,0 +1,57 @@
+import React from "react";
+import { DeskStage, IndexCard, Print, progressAt, SinkholeSection, Stamp } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+const CARD1: Box = { x: 74, y: 384, w: 842, h: 320, rot: -1.4 };
+const CARD2: Box = { x: 84, y: 736, w: 832, h: 600, rot: 1.1 };
+// Small sinkhole cross-section on theory 2 (card-local). Image area 364 x 282 (800:620), label-free.
+const CAVITY = { x: 396, y: 196, w: 400, h: 318, rot: 2.5, border: 18 };
+
+/**
+ * Beat 9, the theories, presented as theories (as Ep07): neither is favoured, both get the same stamp.
+ * THEORY 1 · SOMETHING BURIED slides in with the line (paper cue 0, typewriter 3) and is stamped
+ * UNPROVEN just after "was buried below." (stamp cue 64). THEORY 2 · A NATURAL SINKHOLE slides in on
+ * "Others suspect" (paper cue 78) with a small print of a tide-fed cavity in the bedrock; UNPROVEN lands
+ * just after "fed by the tides." (stamp cue 176, ~12 f of dwell). Each stamp sits below its card's text.
+ * Surf bed under this beat.
+ */
+export const Beat09Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const papers = sfxLocalAll(9, "paper"); // 0, 78
+  const stamps = sfxLocalAll(9, "stamp"); // 64, 176
+  const [a1, a2] = [papers[0] ?? 0, papers[1] ?? 78];
+  const [s1, s2] = [stamps[0] ?? 64, stamps[1] ?? 176];
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={9.2}>
+      <DeskBase />
+      <IndexCard
+        {...CARD1}
+        title="THEORY 1 · SOMETHING BURIED"
+        titleSize={40}
+        lines={["DEEP BELOW THE PIT?"]}
+        size={38}
+        enter={progressAt(f, a1 - 2, 20)}
+        typeProgress={progressAt(f, a1 + 4, 30)}
+        from="right"
+        pin={{ x: CARD1.w - 56, y: 24 }}
+      >
+        <Stamp x={560} y={234} text="UNPROVEN" size={60} rot={-8} dropScale={1.3} progress={progressAt(f, s1 - 7, 12)} />
+      </IndexCard>
+      <IndexCard
+        {...CARD2}
+        title="THEORY 2 · A NATURAL SINKHOLE"
+        titleSize={38}
+        lines={["FED BY THE TIDES?"]}
+        size={38}
+        enter={progressAt(f, a2 - 2, 20)}
+        typeProgress={progressAt(f, a2 + 4, 30)}
+        from="left"
+        pin={{ x: CARD2.w - 38, y: 22 }}
+      >
+        <Print {...CAVITY} enter={progressAt(f, a2 + 10, 12)} from="right" pin={{ y: 14 }} scene={<SinkholeSection drift={f / d} />} />
+        <Stamp x={206} y={440} text="UNPROVEN" size={60} rot={-8} dropScale={1.3} progress={progressAt(f, s2 - 7, 12)} />
+      </IndexCard>
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat10Study.tsx src/episodes/ep10/scenes/Beat10Study.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat10Study.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat10Study.tsx	2026-12-08 12:09:59
@@ -0,0 +1,44 @@
+import React from "react";
+import { DeskStage, FloodedShaft, PHOTO, Pin, Print, progressAt, RED, Sheet, slideIn, SLOW_CAMERA, Stamp, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+import { FLOOD_LABEL, FLOOD_PRINT } from "./parts/Prints";
+
+// The study slip under the print: "1995 STUDY · WOODS HOLE" (23 chars at 50 px ~ 644 px), a rule, and
+// "FINDINGS:" with blank paper to its lower right where NO TUNNELS lands (a stamp on the dark print
+// multiplies to near-black and the cribbing cuts its letters). Right edge 896; bottom ~1366, above the pill.
+const SLIP = { x: 104, y: 1104, w: 792, h: 262, rot: -1.2 };
+// Slip-local stamp centre: right of and below "FINDINGS:" (ends x ~240, y ~152). Landed half-width ~240;
+// at the 1.3x drop ~312, so the right edge stays near 104 + 520 + 312 = 936 - rot margin (checked on stills).
+const NO_TUNNELS_AT = { x: 488, y: 186 } as const;
+
+/**
+ * Beat 10, hedged. The flooded-shaft print (full to the sea line) slides back in (paper cue) and a slip
+ * slides on and types "1995 STUDY · WOODS HOLE" (typewriter cue, 3), then "FINDINGS:", under "A 1995 study suggested the
+ * flooding was natural,". Just after "and found no sign of man-made tunnels." NO TUNNELS lands on the
+ * slip's blank findings area (stamp cue, local 175; ~12 f of dwell). Caption keyword 1995 STUDY. Slow camera. No bed.
+ */
+export const Beat10Study: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(10, "paper"); // 0
+  const tw = sfxLocal(10, "typewriter", 0, 3); // 3
+  const stamp = sfxLocal(10, "stamp", 0, 175); // 175 = "tunnels." end + 2
+  const enter = progressAt(f, paper, 22);
+  const slipIn = progressAt(f, tw - 3, 12);
+  const s = slideIn(slipIn, "left");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} {...SLOW_CAMERA} seed={10.6}>
+      <DeskBase />
+      <Print {...FLOOD_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={FLOOD_LABEL} scene={<FloodedShaft water={1} drift={f / d} />} />
+      {slipIn > 0 ? (
+        <Sheet {...SLIP} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
+          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 10, background: RED, opacity: 0.8 }} />
+          <Typed text="1995 STUDY · WOODS HOLE" x={36} y={32} size={50} progress={progressAt(f, tw + 4, 40)} caret={f < tw + 50} />
+          <div style={{ position: "absolute", left: 36, right: 36, top: 102, height: 2, background: "rgba(18,20,23,0.3)" }} />
+          <Typed text="FINDINGS:" x={36} y={118} size={40} progress={progressAt(f, tw + 46, 12)} caret={false} />
+          <Pin x={SLIP.w - 40} y={24} size={30} progress={progressAt(f, tw + 6, 4)} />
+          <Stamp {...NO_TUNNELS_AT} text="NO TUNNELS" size={76} rot={-7} dropScale={1.3} progress={progressAt(f, stamp - 7, 12)} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat11Unknown.tsx src/episodes/ep10/scenes/Beat11Unknown.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/Beat11Unknown.tsx	1970-01-01 08:00:00
+++ src/episodes/ep10/scenes/Beat11Unknown.tsx	2026-12-08 12:09:01
@@ -0,0 +1,113 @@
+import React from "react";
+import {
+  CarvedStone,
+  CoffeeRing,
+  DeskStage,
+  easeInOutCubic,
+  FloodedShaft,
+  Folder,
+  FountainPen,
+  Headframe,
+  IslandFog,
+  lerp,
+  LogShaftSection,
+  NovaScotiaMap,
+  OakHollow,
+  Pin,
+  Print,
+  progressAt,
+  RedString,
+  rotPt,
+  seg,
+  SinkholeSection,
+  SLOW_CAMERA,
+  Stamp,
+  TabLabel,
+} from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { CASE_LABEL, FOLDER } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+const B = 16; // exhibit border
+// Every exhibit, small and label-free (built-in rings and tags off: they would be under 32 px here), in
+// folder-body coords (990 x 1240). Image areas 268 x 208 (~800:620). Rows of 3, 3 and 2.
+const EXHIBITS: (Box & { scene: React.ReactNode })[] = [
+  { x: 26, y: 74, w: 300, h: 240, rot: -2.4, scene: <IslandFog drift={0.5} /> },
+  { x: 346, y: 60, w: 300, h: 240, rot: 1.8, scene: <NovaScotiaMap drift={0.5} highlight={false} labels={false} /> },
+  { x: 664, y: 78, w: 300, h: 240, rot: -1.6, scene: <OakHollow drift={0.5} /> },
+  { x: 32, y: 434, w: 300, h: 240, rot: 2, scene: <LogShaftSection layers={1} labels={false} /> },
+  { x: 350, y: 422, w: 300, h: 240, rot: -1.8, scene: <CarvedStone /> },
+  { x: 660, y: 438, w: 300, h: 240, rot: 2.2, scene: null }, // the headframe (drawn per frame; the camera opens on it)
+  { x: 170, y: 790, w: 300, h: 240, rot: -2, scene: <FloodedShaft water={1} drift={0.5} /> },
+  { x: 520, y: 782, w: 300, h: 240, rot: 1.6, scene: <SinkholeSection drift={0.5} /> },
+];
+const STONE = EXHIBITS[4];
+const LAST = EXHIBITS[5];
+const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 18], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
+const PINS = EXHIBITS.map(pinOf);
+// One string, snaking: flooded -> sinkhole -> headframe -> stone -> log shaft -> fog -> map -> hollow
+// (it never crosses the stone print's UNVERIFIED mark). The flooded pin goes in on the pin cue.
+const STRING = [6, 7, 5, 4, 3, 0, 1, 2];
+// UNVERIFIED on the stone's pale face (print-local; image area 268 x 208 at border 16, face centre ~0.5, 0.5):
+// red multiplies cleanly on the light stone, and it is the only red mark on that print besides its pin.
+const UNVERIFIED_AT: [number, number] = [STONE.x + 150, STONE.y + 128];
+
+// The headframe centre in frame coords (the folder div is rotated about its own centre, tab included).
+const TAB_H = 74;
+const FOLDER_C: [number, number] = [FOLDER.x + FOLDER.w / 2, FOLDER.y - TAB_H + (FOLDER.h + TAB_H) / 2];
+const LAST_C = rotPt([FOLDER.x + LAST.x + LAST.w / 2, FOLDER.y + LAST.y + LAST.h / 2], FOLDER_C, FOLDER.rot);
+// Camera (as Ep07/08 beat 11): open close on the headframe (scale ZOOM, its centre at FOCUS), then pull
+// back to the whole folder (scale 0.84 about (540, 950)) under "The digging goes on." (0-38).
+const ZOOM = 2.0;
+const FOCUS: [number, number] = [540, 760];
+const END = { s: 0.84, o: [540, 950] as const };
+const PULL = { start: 4, frames: 40 };
+// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
+// pops in when the swing starts. The swing runs straight through 0.5 and never holds there.
+const SWING = 26;
+const SLAP = 1; // the shared folder clip peaks ~1 frame in (measured)
+
+/**
+ * Beat 11. Close on the headframe exhibit, then (paper cue) the camera pulls back to the whole folder:
+ * every exhibit re-laid, the stone still marked UNVERIFIED. From the
+ * pin cue ("But no one knows", 54) the exhibits are linked by red string. The cover swings shut during
+ * "what, if anything, lies at the bottom" and slaps on the folder cue (159, VO end); CASE OPEN thuds onto
+ * the cover on the stamp cue (162, just after "bottom."), and the lamp flickers once. Slow camera.
+ * Keyword NO ONE KNOWS. Surf bed.
+ */
+export const Beat11Unknown: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const pin = sfxLocal(11, "pin", 0, 54); // 54
+  const fold = sfxLocal(11, "folder", 0, 159); // 159
+  const stamp = sfxLocal(11, "stamp", 0, 162); // 162
+  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
+  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * LAST_C; end: o + 0.84 (p - o)
+  const s = lerp(ZOOM, END.s, t);
+  const tx = lerp(FOCUS[0] - ZOOM * LAST_C[0], END.o[0] * (1 - END.s), t);
+  const ty = lerp(FOCUS[1] - ZOOM * LAST_C[1], END.o[1] * (1 - END.s), t);
+  const swingStart = fold + SLAP - SWING; // 134: the cover lands on the slap (160)
+  const string = progressAt(f, pin - 4, Math.max(8, swingStart - 6 - (pin - 4)));
+  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
+  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
+  const flick = stamp + 8;
+  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.6} flicker={flicker}>
+      <div style={{ position: "absolute", inset: 0, transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`, transformOrigin: "0 0" }}>
+        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
+        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
+          {EXHIBITS.map(({ scene, ...b }, i) => (
+            <Print key={i} {...b} border={B} scene={i === 5 ? <Headframe drift={0.3 + 0.5 * (f / d)} /> : scene} />
+          ))}
+          {/* the beat 5 verdict stays on the stone: the legend's stone is unverified and lost */}
+          <Stamp x={UNVERIFIED_AT[0]} y={UNVERIFIED_AT[1]} text="UNVERIFIED" size={36} rot={-8} />
+          {PINS.map(([x, y], i) => (
+            <Pin key={i} x={x} y={y} size={28} progress={i === 6 ? progressAt(f, pin - 3, 5) : 1} />
+          ))}
+          <RedString pts={STRING.map((i) => PINS[i])} sag={28} progress={string} />
+        </Folder>
+        <FountainPen />
+        <Stamp x={FOLDER.x + FOLDER.w / 2 - 40} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={112} rot={-8} dropScale={1.3} progress={stampP} />
+      </div>
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/parts/Placeholder.tsx src/episodes/ep10/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/parts/Placeholder.tsx	2026-12-08 12:01:38
+++ src/episodes/ep10/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
@@ -1,18 +0,0 @@
-import React from "react";
-import { DeskStage, Headframe, Print } from "../../../../kit";
-import { BeatProps } from "../../timeline";
-import { DeskBase } from "./DeskBase";
-import { HEADFRAME_LABEL, HEADFRAME_PRINT } from "./Prints";
-import { DatesSlip } from "./DatesSlip";
-
-/**
- * Temporary stand-in for beats 7-11 (Task 4 replaces each): the beat 6 headframe print and dates slip
- * at rest, with the default drift and push-in, so the cut never lands on an empty desk.
- */
-export const Placeholder: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => (
-  <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.1}>
-    <DeskBase />
-    <Print {...HEADFRAME_PRINT} pin={{ x: 426, y: 18 }} label={HEADFRAME_LABEL} scene={<Headframe drift={f / d} />} />
-    <DatesSlip />
-  </DeskStage>
-);
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/parts/Prints.tsx src/episodes/ep10/scenes/parts/Prints.tsx
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/scenes/parts/Prints.tsx	2026-12-08 12:01:38
+++ src/episodes/ep10/scenes/parts/Prints.tsx	2026-12-08 12:11:25
@@ -31,6 +31,10 @@
 export const STONE_PRINT = { x: 500, y: 945, w: 420, h: 386, border: 20, bottom: 71, rot: 2.2 } as const;
 export const STONE_LABEL = "EXHIBIT D · LEGEND";
 
-/** Beat 6 headframe-over-the-shaft print (rests in the beat 7-11 placeholders). */
+/** Beats 6 and 8 headframe-over-the-shaft print (rests under the beat 7 flooded print as it slides in). */
 export const HEADFRAME_PRINT = { ...SLOT, x: 100, y: 372, rot: 1.0 } as const;
 export const HEADFRAME_LABEL = "EXHIBIT E · THE MONEY PIT";
+
+/** Beats 7 and 10 flooded-shaft print (no built-in tags or rings). */
+export const FLOOD_PRINT = { ...SLOT, x: 94, y: 366, rot: -1.0 } as const;
+export const FLOOD_LABEL = "EXHIBIT F · FLOODED";
diff -ruN -x l docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/timeline.ts src/episodes/ep10/timeline.ts
--- docs/superpowers/sdd-ep10/snap/base4/src/episodes/ep10/timeline.ts	2026-12-08 12:01:38
+++ src/episodes/ep10/timeline.ts	2026-12-08 12:05:56
@@ -95,7 +95,8 @@
 };
 
 /**
- * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
+ * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag), except beat 9: one per
+ * theory chunk (buried / natural sinkhole) so neither theory is favoured; never more than one per chunk. Each chunk fits one
  * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
  */
 export const CAPTION_CHUNKS: Record<number, string[][]> = {
@@ -107,8 +108,8 @@
   6: [["On [record]:"], ["from the mid-1800s,"], ["crew after crew dug", "into the Money Pit."]],
   7: [["And again and again,"], ["seawater [flooded] in."]],
   8: [["Even a young [Franklin Roosevelt]", "joined a dig in 1909."]],
-  9: [["Some believe something", "was buried below."], ["Others suspect a [natural sinkhole],"], ["fed by the tides."]],
-  10: [["A 1995 study suggested", "the flooding was [natural],"], ["and found no sign", "of man-made tunnels."]],
+  9: [["Some believe something", "was [buried] below."], ["Others suspect a [natural sinkhole],"], ["fed by the tides."]],
+  10: [["A [1995 study] suggested", "the flooding was natural,"], ["and found no sign", "of man-made tunnels."]],
   11: [["The digging goes on."], ["But [no one knows]"], ["what, if anything,"], ["lies at the bottom."]],
 };
 /** Every caption chunk of the episode, absolute frames (validated against the script captions). */
```
