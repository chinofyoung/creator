# Ep03 Task 4 review package (diff of src/episodes/ep03 and ep03 timeline.json vs snap/base4)
diff -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/Ep03.tsx src/episodes/ep03/Ep03.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/Ep03.tsx	2026-12-08 07:31:56
+++ src/episodes/ep03/Ep03.tsx	2026-12-08 07:35:49
@@ -8,9 +8,13 @@
 import { Beat04Alphabet } from "./scenes/Beat04Alphabet";
 import { Beat05Drawings } from "./scenes/Beat05Drawings";
 import { Beat06Emperor } from "./scenes/Beat06Emperor";
-import { makePlaceholder } from "./scenes/parts/Placeholder";
+import { Beat07Codebreakers } from "./scenes/Beat07Codebreakers";
+import { Beat08Patterns } from "./scenes/Beat08Patterns";
+import { Beat09Theories } from "./scenes/Beat09Theories";
+import { Beat10Claims } from "./scenes/Beat10Claims";
+import { Beat11Yale } from "./scenes/Beat11Yale";
 
-/** Beat number -> scene (each gets its beat-local frame; see BeatProps). Task 4 replaces 7-11. */
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
   2: Beat02Voynich,
@@ -18,11 +22,11 @@
   4: Beat04Alphabet,
   5: Beat05Drawings,
   6: Beat06Emperor,
-  7: makePlaceholder(7, "CODEBREAKERS · FAILED"),
-  8: makePlaceholder(8, "GLYPH FREQUENCIES"),
-  9: makePlaceholder(9, "THREE THEORIES · UNPROVEN"),
-  10: makePlaceholder(10, "SOLVED! · REJECTED"),
-  11: makePlaceholder(11, "MS 408 · CASE OPEN"),
+  7: Beat07Codebreakers,
+  8: Beat08Patterns,
+  9: Beat09Theories,
+  10: Beat10Claims,
+  11: Beat11Yale,
 };
 
 /** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
diff -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat07Codebreakers.tsx src/episodes/ep03/scenes/Beat07Codebreakers.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat07Codebreakers.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat07Codebreakers.tsx	2026-12-08 07:54:04
@@ -0,0 +1,36 @@
+import React from "react";
+import { CodebreakerDesk, DeskStage, IndexCard, Print, progressAt, Stamp } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+// Image area 868 x 542 (~1.6:1, a slice crop of the 800:620 desk); label margin 72, clear of the card.
+const PR = { x: 60, y: 340, w: 920, h: 640, rot: -1.5, border: 26, bottom: 72 };
+// Card sits under the print label; the FAILED stamp goes below the typed lines, above the caption pill.
+const CARD = { x: 88, y: 1000, w: 830, h: 350, rot: 1.8 };
+const TITLE = "W. FRIEDMAN · CODEBREAKER";
+const LINES = ["LED THE TEAM THAT BROKE", "JAPAN'S PURPLE CIPHER"];
+
+/**
+ * Beat 7: a print of a 1940s codebreaker's desk slides in (paper cue): lamp, stacked papers, an empty
+ * chair, no person. On "including those who cracked secret codes" the index card is typed
+ * (typewriter cue): W. FRIEDMAN · CODEBREAKER, who led the team that broke PURPLE. On "They failed"
+ * FAILED thuds onto the card (stamp cue). The card has no red string: this beat is a dead end.
+ */
+export const Beat07Codebreakers: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(7, "paper"); // 0
+  const tw = sfxLocal(7, "typewriter"); // 42
+  const stamp = sfxLocal(7, "stamp"); // 174
+  const enter = progressAt(f, paper, 24);
+  const card = progressAt(f, tw - 18, 18);
+  const type = progressAt(f, tw, 50);
+  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 840 }} seed={7.3}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="right" pin={{ x: PR.w / 2, y: 18 }} label="EXHIBIT · CODEBREAKER'S DESK, 1940s" scene={<CodebreakerDesk />} />
+      <IndexCard {...CARD} title={TITLE} lines={LINES} size={44} titleSize={42} typeProgress={type} enter={card} from="left" pin={{ x: CARD.w - 56, y: 24 }}>
+        <Stamp x={600} y={282} text="FAILED" size={96} rot={-9} dropScale={1.3} progress={stampP} />
+      </IndexCard>
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat08Patterns.tsx src/episodes/ep03/scenes/Beat08Patterns.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat08Patterns.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat08Patterns.tsx	2026-12-08 07:54:04
@@ -0,0 +1,37 @@
+import React from "react";
+import { DeskStage, FREQ_CHART_TOP, FrequencyChart, GlyphLine, Pin, Print, printPoint, progressAt, RedString } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+// Glyph detail print, top right, unlabelled (image area 488 x 378 = 800:620).
+const GLY = { x: 430, y: 360, w: 540, h: 430, rot: 2.5, border: 26 };
+// The chart print, lower left (image area 748 x 576 ~ 800:620, so FREQ_CHART_TOP maps); label margin 72,
+// its label clear above the two-line caption pill.
+const CH = { x: 80, y: 600, w: 800, h: 674, rot: -1.5, border: 26, bottom: 72 };
+
+/**
+ * Beat 8: the glyph detail print lands top right and the chart print slides in under it (paper cue).
+ * On "follows patterns" the hand-drawn bars of glyph frequencies grow, falling away like letter counts
+ * in a real language. On "like a real language" red string runs from the tallest bar up to the glyph
+ * print and is pinned there (pin cue). Caption keyword PATTERNS.
+ */
+export const Beat08Patterns: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(8, "paper"); // 0
+  const pin = sfxLocal(8, "pin"); // 60
+  const glyIn = progressAt(f, paper, 20);
+  const chIn = progressAt(f, paper + 6, 22);
+  const bars = progressAt(f, 22, 34);
+  const string = progressAt(f, pin - 14, 14);
+  const from = printPoint(CH, FREQ_CHART_TOP.x, FREQ_CHART_TOP.y - 0.03);
+  const to = printPoint(GLY, 0.3, 0.66);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={8.1} push={0.04}>
+      <DeskBase />
+      <Print {...GLY} enter={glyIn} from="right" pin={{ x: GLY.w / 2, y: 18 }} scene={<GlyphLine />} />
+      <Print {...CH} enter={chIn} from="left" pin={{ x: CH.w - 60, y: 18 }} label="EXHIBIT · GLYPH FREQUENCY" scene={<FrequencyChart progress={bars} />} />
+      <Pin x={from[0]} y={from[1]} size={30} progress={progressAt(f, pin - 16, 4)} />
+      <RedString from={from} to={to} sag={36} progress={string} />
+      <Pin x={to[0]} y={to[1]} size={34} progress={progressAt(f, pin - 3, 5)} />
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat09Theories.tsx src/episodes/ep03/scenes/Beat09Theories.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat09Theories.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat09Theories.tsx	2026-12-08 07:34:38
@@ -0,0 +1,41 @@
+import React from "react";
+import { DeskStage, GlyphLine, IndexCard, ManuscriptSpread, OddPlant, Print, progressAt, Stamp } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+// Print on each card's left (card coords): image area 324 x 196.
+const PRINT = { x: 28, y: 100, w: 360, h: 214, rot: -1.5, border: 18 };
+
+const CARDS: { box: Box; title: string; from: "left" | "right"; scene: React.ReactNode }[] = [
+  { box: { x: 70, y: 346, w: 846, h: 330, rot: -1.6 }, title: "THEORY 1 · CIPHER", from: "right", scene: <GlyphLine /> },
+  { box: { x: 80, y: 690, w: 836, h: 330, rot: 1.2 }, title: "THEORY 2 · LOST LANGUAGE", from: "left", scene: <ManuscriptSpread /> },
+  { box: { x: 70, y: 1034, w: 846, h: 330, rot: -1.2 }, title: "THEORY 3 · HOAX", from: "right", scene: <OddPlant /> },
+];
+
+/**
+ * Beat 9, the theories. Three cards stack down the folder, one per paper cue ("a secret code?", "a lost
+ * language?", "a brilliant hoax?"); each is stamped UNPROVEN on its stamp cue. Cipher shows the glyph
+ * close-up, lost language the open spread, hoax the invented plant. Titles are pre-typed (no
+ * typewriter cue). No theory is favoured: all three get the same stamp.
+ */
+export const Beat09Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const papers = sfxLocalAll(9, "paper"); // 0, 66, 108
+  const stamps = sfxLocalAll(9, "stamp"); // 56, 96, 150
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={9.2}>
+      <DeskBase />
+      {CARDS.map((c, i) => {
+        const a = papers[i] ?? i * 50;
+        const s = stamps[i] ?? a + 40;
+        const enter = progressAt(f, a - 2, 22);
+        return (
+          <IndexCard key={c.title} {...c.box} title={c.title} titleSize={40} enter={enter} from={c.from} pin={{ x: c.box.w - 56, y: 24 }}>
+            <Print {...PRINT} scene={c.scene} />
+            <Stamp x={610} y={214} text="UNPROVEN" size={60} rot={-9} dropScale={1.3} progress={progressAt(f, s - 7, 12)} />
+          </IndexCard>
+        );
+      })}
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat10Claims.tsx src/episodes/ep03/scenes/Beat10Claims.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat10Claims.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat10Claims.tsx	2026-12-08 07:54:21
@@ -0,0 +1,85 @@
+import React from "react";
+import { DeskStage, INK, PaperClip, PHOTO, MANILA, rng, Sheet, slideIn, SLATE_MID, SLOW_CAMERA, Stamp, TITLE, progressAt } from "../../../kit";
+import { BeatProps, sfxLocalAll } from "../timeline";
+import { DeskBase } from "./parts/DeskBase";
+
+type Slip = { x: number; y: number; w: number; h: number; rot: number; from: "left" | "right"; color: string; seed: number };
+// Three clipped "SOLVED!" slips piling down the folder; each later one overlaps the one before.
+const SLIPS: Slip[] = [
+  { x: 110, y: 430, w: 620, h: 270, rot: -6, from: "left", color: PHOTO, seed: 31 },
+  { x: 300, y: 720, w: 620, h: 270, rot: 4.5, from: "right", color: MANILA, seed: 47 },
+  { x: 130, y: 1010, w: 620, h: 270, rot: -2.5, from: "left", color: PHOTO, seed: 53 },
+];
+
+/** Jagged scissor-cut outline as a CSS polygon (deterministic per slip). */
+const jagged = (seed: number) => {
+  const r = rng(seed);
+  const pts: string[] = [];
+  const n = 14;
+  for (let i = 0; i <= n; i++) pts.push(`${((i / n) * 100).toFixed(1)}% ${(r() * 2.2).toFixed(1)}%`);
+  for (let i = 1; i <= 6; i++) pts.push(`${(100 - r() * 1.4).toFixed(1)}% ${((i / 6) * 100).toFixed(1)}%`);
+  for (let i = n - 1; i >= 0; i--) pts.push(`${((i / n) * 100).toFixed(1)}% ${(100 - r() * 2.2).toFixed(1)}%`);
+  for (let i = 5; i >= 1; i--) pts.push(`${(r() * 1.4).toFixed(1)}% ${((i / 6) * 100).toFixed(1)}%`);
+  return `polygon(${pts.join(", ")})`;
+};
+
+/** One clipped newspaper slip: a stencil "SOLVED!" headline over grey text bars (no names, no claims). */
+const NewsSlip: React.FC<{ s: Slip; enter: number }> = ({ s, enter }) => {
+  if (enter <= 0) return null;
+  const m = slideIn(enter, s.from);
+  return (
+    <div
+      style={{
+        position: "absolute",
+        left: s.x,
+        top: s.y,
+        width: s.w,
+        height: s.h,
+        transform: `${m.transform} rotate(${s.rot}deg)`,
+        opacity: m.opacity,
+        filter: `drop-shadow(0 ${10 + 12 * m.lift}px ${14 + 10 * m.lift}px rgba(0,0,0,0.55))`,
+      }}
+    >
+      <Sheet x={0} y={0} w={s.w} h={s.h} color={s.color} shadow={0} style={{ clipPath: jagged(s.seed), boxShadow: "none" }}>
+        <div style={{ position: "absolute", left: 0, right: 0, top: 22, textAlign: "center", fontFamily: TITLE, fontWeight: 800, fontSize: 128, lineHeight: 1, color: INK, letterSpacing: 4 }}>
+          SOLVED!
+        </div>
+        {[0, 1, 2].map((j) => (
+          <div key={j} style={{ position: "absolute", left: 50, top: 172 + j * 24, width: j === 2 ? 300 : s.w - 100, height: 10, background: SLATE_MID, opacity: 0.75 }} />
+        ))}
+      </Sheet>
+      <PaperClip x={s.w - 120} y={-26} rot={6} />
+    </div>
+  );
+};
+
+/**
+ * Beat 10: on "Every few years someone claims they've cracked it" three clipped "SOLVED!" news slips
+ * pile up on the folder, one per paper cue. On "None has convinced the experts" each is stamped
+ * REJECTED in turn on its stamp cue. The slips name no claimant and show no decipherment. Slow camera.
+ */
+export const Beat10Claims: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const papers = sfxLocalAll(10, "paper"); // 0, 24, 40
+  const stamps = sfxLocalAll(10, "stamp"); // 102, 120, 138
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} {...SLOW_CAMERA} seed={10.3}>
+      <DeskBase />
+      {SLIPS.map((s, i) => (
+        <NewsSlip key={i} s={s} enter={progressAt(f, (papers[i] ?? i * 20) - 2, 18)} />
+      ))}
+      {/* stamps above every slip, on the text bars under the headline so both stay legible */}
+      {SLIPS.map((s, i) => (
+        <Stamp
+          key={i}
+          x={s.x + s.w * 0.6}
+          y={s.y + s.h * 0.7}
+          text="REJECTED"
+          size={78}
+          rot={s.rot - 7}
+          dropScale={1.3}
+          progress={progressAt(f, (stamps[i] ?? 100 + i * 18) - 7, 12)}
+        />
+      ))}
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat11Yale.tsx src/episodes/ep03/scenes/Beat11Yale.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/Beat11Yale.tsx	1970-01-01 08:00:00
+++ src/episodes/ep03/scenes/Beat11Yale.tsx	2026-12-08 07:57:40
@@ -0,0 +1,101 @@
+import React from "react";
+import {
+  CoffeeRing,
+  CrownLetter,
+  DeskStage,
+  easeInOutCubic,
+  Folder,
+  FountainPen,
+  GlyphLine,
+  IndexCard,
+  lerp,
+  LibraryVault,
+  OddPlant,
+  Pin,
+  Print,
+  progressAt,
+  RedString,
+  rotPt,
+  seg,
+  SLOW_CAMERA,
+  Stamp,
+  StarChart,
+  TabLabel,
+} from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { CASE_LABEL, FOLDER } from "./parts/DeskBase";
+
+type Box = { x: number; y: number; w: number; h: number; rot: number };
+// Every exhibit, small and label-free, in folder-body coords (990 x 1240). The library vault is last.
+const EXHIBITS: (Box & { scene?: React.ReactNode })[] = [
+  { x: 40, y: 50, w: 430, h: 330, rot: -3, scene: <GlyphLine /> },
+  { x: 525, y: 70, w: 420, h: 320, rot: 2.5, scene: <StarChart /> },
+  { x: 535, y: 450, w: 400, h: 290, rot: -2.5 }, // the Friedman card, FAILED
+  { x: 60, y: 450, w: 420, h: 330, rot: 2, scene: <OddPlant /> },
+  { x: 50, y: 850, w: 420, h: 320, rot: -1.5, scene: <CrownLetter /> },
+  { x: 520, y: 820, w: 430, h: 340, rot: 2, scene: <LibraryVault /> },
+];
+const pinOf = (b: Box): [number, number] => rotPt([b.x + b.w / 2, b.y + 20], [b.x + b.w / 2, b.y + b.h / 2], b.rot);
+const PINS = EXHIBITS.map(pinOf);
+
+// Camera: open close on the vault print (scale ZOOM, its centre at FOCUS on screen; the "MS 408" plate
+// sits at the print centre), then pull back to the whole folder (scale 0.84 about (540, 950)) after
+// "at Yale today".
+const VAULT = EXHIBITS[5];
+const VAULT_C: [number, number] = [FOLDER.x + VAULT.x + VAULT.w / 2, FOLDER.y + VAULT.y + VAULT.h / 2];
+// 2.6 keeps the FAILED card (just above the vault) and the letter fully off screen in the opening close-up.
+const ZOOM = 2.6;
+const FOCUS: [number, number] = [520, 700];
+const END = { s: 0.84, o: [540, 950] as const };
+const PULL = { start: 40, frames: 34 };
+// The cover is drawn from the first frame at open 0.999 (folded back off the left edge), so nothing
+// pops in when the swing starts. The swing never holds near 0.5.
+const SWING = 26;
+
+/**
+ * Beat 11. Close on the library vault print: steel shelves of archive boxes, one lit box labelled
+ * MS 408. After "at Yale today" the camera pulls back to the whole folder, every exhibit linked by red
+ * string (from the pin cue). On "And still," the folder closes (its swing ends on the folder cue's
+ * slap). CASE OPEN thuds onto the cover on the stamp cue, just after "a single word", and the lamp
+ * flickers once. Slow camera.
+ */
+export const Beat11Yale: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const pin = sfxLocal(11, "pin"); // 75
+  const fold = sfxLocal(11, "folder"); // 99
+  const stamp = sfxLocal(11, "stamp"); // just after "word"
+  const t = easeInOutCubic(progressAt(f, PULL.start, PULL.frames));
+  // screen = T + s * p (origin 0 0); start: FOCUS = T0 + ZOOM * VAULT_C; end: o + 0.84 (p - o)
+  const s = lerp(ZOOM, END.s, t);
+  const tx = lerp(FOCUS[0] - ZOOM * VAULT_C[0], END.o[0] * (1 - END.s), t);
+  const ty = lerp(FOCUS[1] - ZOOM * VAULT_C[1], END.o[1] * (1 - END.s), t);
+  const string = progressAt(f, pin - 4, 18);
+  const swingStart = fold - SWING + 9; // cover lands ~9 frames into the folder clip (the slap)
+  const open = Math.min(0.999, 1 - progressAt(f, swingStart, SWING));
+  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
+  const flick = stamp + 10;
+  const flicker = Math.sin(seg(f, flick, flick + 8) * Math.PI);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} {...SLOW_CAMERA} seed={11.3} flicker={flicker}>
+      <div style={{ position: "absolute", inset: 0, transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})`, transformOrigin: "0 0" }}>
+        <CoffeeRing x={905} y={1700} r={95} opacity={0.42} />
+        <Folder {...FOLDER} open={open} label={<TabLabel text={CASE_LABEL} size={32} />}>
+          {EXHIBITS.map(({ scene, ...b }, i) =>
+            scene ? (
+              <Print key={i} {...b} border={18} scene={scene} />
+            ) : (
+              <IndexCard key={i} {...b} title="W. FRIEDMAN" lines={[]} titleSize={38}>
+                <Stamp x={b.w / 2} y={b.h / 2 + 40} text="FAILED" size={70} rot={-9} />
+              </IndexCard>
+            ),
+          )}
+          {PINS.map(([x, y], i) => (
+            <Pin key={i} x={x} y={y} size={30} progress={i === 0 ? progressAt(f, pin - 3, 5) : 1} />
+          ))}
+          <RedString pts={PINS} sag={30} progress={string} />
+        </Folder>
+        <FountainPen />
+        <Stamp x={FOLDER.x + FOLDER.w / 2 - 10} y={FOLDER.y + FOLDER.h / 2 - 40} text="CASE OPEN" size={120} rot={-8} dropScale={1.3} progress={stampP} />
+      </div>
+    </DeskStage>
+  );
+};
diff -ruN docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/parts/Placeholder.tsx src/episodes/ep03/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep03/snap/base4/src/episodes/ep03/scenes/parts/Placeholder.tsx	2026-12-08 07:31:56
+++ src/episodes/ep03/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
@@ -1,24 +0,0 @@
-import React from "react";
-import { DeskStage, MARKER, RED, Sheet, Typed } from "../../../../kit";
-import { BeatProps } from "../../timeline";
-import { DeskBase } from "./DeskBase";
-
-/**
- * Stand-in for beats Task 4 still has to build: the desk, the folder and a typed note.
- * Replace by creating scenes/BeatNN*.tsx and swapping it into SCENES in Ep03.tsx.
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
--- docs/superpowers/sdd-ep03/snap/base4/timeline.json	2026-12-08 07:31:57
+++ episodes/ep03-voynich/timeline.json	2026-12-08 07:36:05
@@ -335,7 +335,7 @@
         },
         {
           "file": "shared/sfx/stamp.wav",
-          "atFrame": 1596,
+          "atFrame": 1613,
           "volume": 1.0
         }
       ]
