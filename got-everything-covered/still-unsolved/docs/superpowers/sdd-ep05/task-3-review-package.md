# Ep05 Task 3 review package (diff vs snap/base3; ep04/ep06 excluded)
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/Root.tsx	2026-12-08 08:57:03
+++ src/Root.tsx	2026-12-08 09:01:00
@@ -15,6 +15,8 @@
 import { timeline as ep03Timeline } from "./episodes/ep03/timeline";
 import { Ep04 } from "./episodes/ep04/Ep04";
 import { timeline as ep04Timeline } from "./episodes/ep04/timeline";
+import { Ep05 } from "./episodes/ep05/Ep05";
+import { timeline as ep05Timeline } from "./episodes/ep05/timeline";
 
 export const RemotionRoot: React.FC = () => (
   <>
@@ -59,6 +61,15 @@
       fps={ep04Timeline.fps}
       width={ep04Timeline.width}
       height={ep04Timeline.height}
+      defaultProps={{ guides: false }}
+    />
+    <Composition
+      id="Ep05"
+      component={Ep05}
+      durationInFrames={ep05Timeline.totalFrames}
+      fps={ep05Timeline.fps}
+      width={ep05Timeline.width}
+      height={ep05Timeline.height}
       defaultProps={{ guides: false }}
     />
   </>
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/Ep05.tsx src/episodes/ep05/Ep05.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/Ep05.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/Ep05.tsx	2026-12-08 08:59:13
@@ -0,0 +1,73 @@
+import React from "react";
+import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
+import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
+import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Ticket } from "./scenes/Beat02Ticket";
+import { Beat03Note } from "./scenes/Beat03Note";
+import { Beat04Demands } from "./scenes/Beat04Demands";
+import { Beat05Seattle } from "./scenes/Beat05Seattle";
+import { Beat06Jump } from "./scenes/Beat06Jump";
+import { makePlaceholder } from "./scenes/parts/Placeholder";
+
+/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Ticket,
+  3: Beat03Note,
+  4: Beat04Demands,
+  5: Beat05Seattle,
+  6: Beat06Jump,
+  7: makePlaceholder(7, "SEARCH AREA · NO TRACE"),
+  8: makePlaceholder(8, "1980 · $5,800 · RIVERBANK"),
+  9: makePlaceholder(9, "STRING: CASH → MAP · ?"),
+  10: makePlaceholder(10, "TWO THEORIES · UNPROVEN"),
+  11: makePlaceholder(11, "FBI · NORJAK · 2016 · CASE OPEN"),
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
+export type Ep05Props = { guides?: boolean };
+
+/** Still Unsolved Ep05, "D.B. Cooper": one scene per timeline beat, end card, voice, sfx, beds, captions. */
+export const Ep05: React.FC<Ep05Props> = ({ guides = false }) => {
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
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat01Hook.tsx src/episodes/ep05/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat01Hook.tsx	2026-12-08 08:59:52
@@ -0,0 +1,81 @@
+import React from "react";
+import {
+  CoffeeRing,
+  DeskStage,
+  Folder,
+  FountainPen,
+  JetNightStairs,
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
+ * Beat 1, the hook (Ep01-03 hook layout). Typed "STILL UNSOLVED · CASE 05" (typewriter), the stencil
+ * title "THE MAN WHO JUMPED" thuds in (first stamp cue), the night 727 print slides onto the
+ * folder with a paper clip (paper cue) and its rear airstair swings down, and the UNSOLVED stamp
+ * lands on "night" (second stamp cue). Cabin bed under this beat. Slow camera.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const tw = sfxLocal(1, "typewriter"); // 3
+  const thud = sfxLocal(1, "stamp", 0); // 27
+  const paper = sfxLocal(1, "paper"); // 66
+  const unsolved = sfxLocal(1, "stamp", 1); // 186
+  const typed = progressAt(f, tw, 30);
+  // StencilTitle: line 1 lands at progress ~0.455 of a 24-frame window -> on the thud
+  const title = progressAt(f, thud - 11, 24);
+  const print = progressAt(f, paper - 3, 30);
+  // the rear airstair swings down once the print has settled (from "collected a fortune" into "jumped")
+  const stairs = progressAt(f, paper + 54, 36);
+  // Stamp impact is at progress 0.6 of a 12-frame window
+  const stamp = progressAt(f, unsolved - 7, 12);
+  return (
+    <DeskStage frame={f} duration={d} lamp={LAMP} {...SLOW_CAMERA} seed={0.7}>
+      <CoffeeRing x={905} y={1690} r={95} opacity={0.45} />
+      <Folder x={46} y={628} w={990} h={972} rot={-1.6} tabX={40} tabW={640}>
+        {/* typed report sheet under the photo (pre-typed) */}
+        <Sheet x={56} y={40} w={860} h={880} rot={1.4}>
+          <div style={{ position: "absolute", left: 54, top: 606 }}>
+            <Typed size={36} lh={1.4} lines={["FLIGHT 305 · 24 NOV 1971"]} />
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
+          scene={<JetNightStairs drift={f / d} stairs={stairs} />}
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
+        <Typed text="STILL UNSOLVED · CASE 05" size={34} color={MANILA} progress={typed} style={{ letterSpacing: 6, fontFamily: TYPE, opacity: 0.85 }} />
+      </div>
+      <StencilTitle lines={["THE MAN", { text: "WHO JUMPED", size: 116 }]} x={70} y={252} size={110} progress={title} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat02Ticket.tsx src/episodes/ep05/scenes/Beat02Ticket.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat02Ticket.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat02Ticket.tsx	2026-12-08 09:00:50
@@ -0,0 +1,61 @@
+import React from "react";
+import { DeskStage, JetNightStairs, Print, progressAt, TICKET_FIELDS, TicketStub, Typed } from "../../../kit";
+import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
+import { BIG_PRINT, DeskBase, JET_REST } from "./parts/DeskBase";
+
+const PR = { ...BIG_PRINT, rot: -1 };
+/** Image area of BIG_PRINT (880 x 682 = 800:620): scale from the scene's 800 x 620 box. */
+const IMG_W = BIG_PRINT.w - 2 * BIG_PRINT.border;
+const K = IMG_W / 800;
+const NAME = "DAN COOPER";
+const FROM = "PORTLAND";
+const TO = "SEATTLE";
+
+/** Typed text centred vertically in one of the ticket's blank fields (image-area px). */
+const Field: React.FC<{ field: { x: number; y: number; w: number; h: number }; text: string; size: number; progress: number }> = ({
+  field,
+  text,
+  size,
+  progress,
+}) => {
+  const top = field.y * 620 * K + (field.h * 620 * K - size * 1.2) / 2;
+  return <Typed text={text} x={field.x * 800 * K + 12} y={top} size={size} lh={1.2} progress={progress} caret={progress < 1} />;
+};
+
+/**
+ * Beat 2: the folder tab types "CASE NO. 1971-11 · NORJAK" (first typewriter cue) over the resting
+ * hook jet print. The ticket print slides in on "Dan Cooper" (paper cue) and, on the second typewriter
+ * cue ("short flight"), its blank fields type the alias it was bought under, "DAN COOPER", then
+ * "PORTLAND" → "SEATTLE". The ticket art carries no printed name; the alias is only typed here.
+ */
+export const Beat02Ticket: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const [tw1, tw2] = sfxLocalAll(2, "typewriter"); // 3, 90
+  const paper = sfxLocal(2, "paper"); // 60
+  const tab = progressAt(f, tw1, 36);
+  const enter = progressAt(f, paper - 3, 24);
+  // all three fields type inside the one 45-frame typewriter clip
+  const name = progressAt(f, tw2, 16);
+  const from = progressAt(f, tw2 + 20, 11);
+  const to = progressAt(f, tw2 + 33, 10);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 880 }} seed={1.6}>
+      <DeskBase tab={tab} />
+      <Print {...JET_REST} scene={<JetNightStairs drift={0.5} />} />
+      <Print
+        {...PR}
+        enter={enter}
+        from="right"
+        pin={{ x: 466, y: 18 }}
+        label="EXHIBIT A · PASSENGER TICKET"
+        scene={
+          <>
+            <TicketStub />
+            {name > 0 ? <Field field={TICKET_FIELDS.name} text={NAME} size={42} progress={name} /> : null}
+            {from > 0 ? <Field field={TICKET_FIELDS.from} text={FROM} size={34} progress={from} /> : null}
+            {to > 0 ? <Field field={TICKET_FIELDS.to} text={TO} size={34} progress={to} /> : null}
+          </>
+        }
+      />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat03Note.tsx src/episodes/ep05/scenes/Beat03Note.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat03Note.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat03Note.tsx	2026-12-08 09:02:32
@@ -0,0 +1,35 @@
+import React from "react";
+import { BriefcaseSeat, DeskStage, INK, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
+import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+
+const PR = { ...BIG_PRINT, rot: 1.2 };
+const NOTE = { x: 340, y: 1168, w: 560, h: 150, rot: -3 };
+
+/**
+ * Beat 3: the print of a closed briefcase on an airline seat slides in (first paper cue). On "handed a
+ * flight attendant a note" a folded note slip slides in (second paper cue); on "he had a bomb" it types
+ * "…BOMB IN / MY BRIEFCASE…" (typewriter cue). Caption keyword BOMB.
+ */
+export const Beat03Note: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const [paper1, paper2] = sfxLocalAll(3, "paper"); // 0, 30
+  const tw = sfxLocal(3, "typewriter"); // 93
+  const enter = progressAt(f, paper1, 24);
+  const noteIn = progressAt(f, paper2 - 3, 14);
+  const type = progressAt(f, tw, 30);
+  const n = slideIn(noteIn, "right");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={2.3}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="left" pin={{ x: 466, y: 18 }} label="EXHIBIT B · BRIEFCASE" scene={<BriefcaseSeat drift={f / d} />} />
+      {noteIn > 0 ? (
+        <Sheet {...NOTE} color={PHOTO} shadow={n.lift} transform={n.transform} opacity={n.opacity}>
+          {/* the note's fold crease */}
+          <div style={{ position: "absolute", left: 0, right: 0, top: NOTE.h / 2, height: 2, background: INK, opacity: 0.14 }} />
+          <div style={{ position: "absolute", left: 0, right: 0, top: NOTE.h / 2 + 2, height: 10, background: "linear-gradient(rgba(0,0,0,0.08), rgba(0,0,0,0))" }} />
+          <Typed lines={["…BOMB IN", "MY BRIEFCASE…"]} x={40} y={14} size={44} lh={1.35} progress={type} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat04Demands.tsx src/episodes/ep05/scenes/Beat04Demands.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat04Demands.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat04Demands.tsx	2026-12-08 09:00:50
@@ -0,0 +1,32 @@
+import React from "react";
+import { DeskStage, MoneyParachutes, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+
+const PR = { ...BIG_PRINT, rot: -1.2 };
+const TAG = { x: 330, y: 1160, w: 580, h: 140, rot: 2 };
+
+/**
+ * Beat 4: the print of a money sack and four parachute packs slides in (paper cue). After
+ * "two hundred thousand dollars" a tag slip slides in and types "$200,000 / 4 PARACHUTES"
+ * (typewriter cue). Caption keyword $200,000.
+ */
+export const Beat04Demands: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(4, "paper"); // 0
+  const tw = sfxLocal(4, "typewriter"); // 45
+  const enter = progressAt(f, paper, 24);
+  const tagIn = progressAt(f, tw - 12, 12);
+  const tagType = progressAt(f, tw, 36);
+  const t = slideIn(tagIn, "right");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={3.7}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="right" pin={{ x: 466, y: 18 }} label="EXHIBIT C · DEMANDS" scene={<MoneyParachutes />} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed lines={["$200,000", "4 PARACHUTES"]} x={34} y={14} size={44} lh={1.25} progress={tagType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat05Seattle.tsx src/episodes/ep05/scenes/Beat05Seattle.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat05Seattle.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat05Seattle.tsx	2026-12-08 09:00:50
@@ -0,0 +1,32 @@
+import React from "react";
+import { DeskStage, PHOTO, Print, progressAt, Sheet, slideIn, TarmacFuelTruck, Typed } from "../../../kit";
+import { BeatProps, sfxLocal } from "../timeline";
+import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+
+const PR = { ...BIG_PRINT, rot: 1.4 };
+const TAG = { x: 300, y: 1165, w: 610, h: 132, rot: -1.6 };
+
+/**
+ * Beat 5: the print of the 727 on a night tarmac with a fuel truck slides in (paper cue). On
+ * "took the money" a tag slip types "SEATTLE / 36 PASSENGERS RELEASED" (typewriter cue). The busiest
+ * print, so a gentler camera push. Caption keyword PASSENGERS.
+ */
+export const Beat05Seattle: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(5, "paper"); // 0
+  const tw = sfxLocal(5, "typewriter"); // 60
+  const enter = progressAt(f, paper, 24);
+  const tagIn = progressAt(f, tw - 12, 12);
+  const tagType = progressAt(f, tw, 40);
+  const t = slideIn(tagIn, "left");
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={4.4} push={0.025}>
+      <DeskBase />
+      <Print {...PR} enter={enter} from="left" pin={{ x: 466, y: 18 }} label="EXHIBIT D · SEATTLE, NIGHT" scene={<TarmacFuelTruck drift={f / d} />} />
+      {tagIn > 0 ? (
+        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
+          <Typed lines={["SEATTLE", "36 PASSENGERS RELEASED"]} x={30} y={14} size={40} lh={1.3} progress={tagType} />
+        </Sheet>
+      ) : null}
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat06Jump.tsx src/episodes/ep05/scenes/Beat06Jump.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat06Jump.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat06Jump.tsx	2026-12-08 09:02:32
@@ -0,0 +1,45 @@
+import React from "react";
+import { AirstairForest, DeskStage, jetStairFoot, MarkerArrow, Print, printPoint, progressAt } from "../../../kit";
+import { BeatProps, sfxLocal, voLocal } from "../timeline";
+import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
+
+const PR = { ...BIG_PRINT, rot: -1 };
+
+/** Foot of the fully lowered airstair as a fraction of the 800 x 620 scene (AirstairForest: translate 780,170 scale 2.4). */
+const FOOT = (() => {
+  const [fx, fy] = jetStairFoot(1);
+  return { x: (780 + 2.4 * fx) / 800, y: (170 + 2.4 * fy) / 620 };
+})();
+
+/**
+ * Beat 6, the reveal: the print of the 727's tail above a dark, rain-soaked forest slides in with the
+ * rear airstair shut (paper cue). On "lowered the rear stairs" the stair swings down and its opening
+ * lights (windrush cue). On "jumped" a dotted red marker arrow drops from the stair foot into the dark
+ * forest. No figure: the hijacker is never shown here. A slightly firmer push toward the stair.
+ * Cabin and rain beds under this beat. Caption keyword JUMPED.
+ */
+export const Beat06Jump: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
+  const paper = sfxLocal(6, "paper"); // 0
+  const wind = sfxLocal(6, "windrush"); // 93
+  const enter = progressAt(f, paper, 24);
+  const stairs = progressAt(f, wind - 6, 22);
+  // "jumped" is the last word, ending at the end of the voice clip (~4.9 s = beat-local 148)
+  const jumped = voLocal(6) + 130;
+  const arrow = progressAt(f, jumped, 16);
+  const from = printPoint(PR, FOOT.x + 0.03, FOOT.y + 0.05);
+  const to = printPoint(PR, FOOT.x + 0.2, 0.9);
+  return (
+    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.2} push={0.045} origin={[300, 760]}>
+      <DeskBase />
+      <Print
+        {...PR}
+        enter={enter}
+        from="right"
+        pin={{ x: 466, y: 18 }}
+        label="EXHIBIT E · REAR AIRSTAIR"
+        scene={<AirstairForest drift={f / d} stairs={stairs} figure={false} />}
+      />
+      <MarkerArrow from={from} to={to} bend={-0.12} dashed strokeWidth={9} progress={arrow} />
+    </DeskStage>
+  );
+};
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/parts/DeskBase.tsx src/episodes/ep05/scenes/parts/DeskBase.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/parts/DeskBase.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/parts/DeskBase.tsx	2026-12-08 08:59:32
@@ -0,0 +1,30 @@
+import React from "react";
+import { CoffeeRing, Folder, FountainPen, TabLabel } from "../../../../kit";
+
+export const CASE_LABEL = "CASE NO. 1971-11 · NORJAK";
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
+ * (TICKET_FIELDS, AIRSTAIR_FIGURE, ...) map exactly via printPoint. Label margin 72.
+ */
+export const BIG_PRINT = { x: 74, y: 372, w: 932, h: 780, border: 26, bottom: 72 } as const;
+
+/** The hook jet print, resting in the folder under the beat 2 ticket. */
+export const JET_REST = { x: 90, y: 420, w: 680, h: 520, rot: 2.4, border: 24 } as const;
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/parts/Placeholder.tsx src/episodes/ep05/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/parts/Placeholder.tsx	2026-12-08 08:59:08
@@ -0,0 +1,24 @@
+import React from "react";
+import { DeskStage, MARKER, RED, Sheet, Typed } from "../../../../kit";
+import { BeatProps } from "../../timeline";
+import { DeskBase } from "./DeskBase";
+
+/**
+ * Stand-in for beats Task 4 still has to build: the desk, the folder and a typed note.
+ * Replace by creating scenes/BeatNN*.tsx and swapping it into SCENES in Ep05.tsx.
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
diff -ruN -x l docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/timeline.ts src/episodes/ep05/timeline.ts
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep05/timeline.ts	2026-12-08 08:59:32
@@ -0,0 +1,137 @@
+import raw from "../../../episodes/ep05-db-cooper/timeline.json";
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
+/** Frame source of truth: episodes/ep05-db-cooper/timeline.json (sfx frames are absolute). 1925 frames. */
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
+ * ep05 windrush 2.00, cabin 4.40 (bed), rain 4.40 (bed).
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
+  "ep05/sfx/windrush.wav": 60,
+  "ep05/sfx/cabin.wav": 132,
+  "ep05/sfx/rain.wav": 132,
+};
+
+/**
+ * Voiced segments of each VO clip, in seconds from the clip start. Measured with
+ *   ffmpeg -i public/ep05/vo/NN.wav -af silencedetect=noise=-35dB:d=0.15 -f null -
+ * No clip has leading or trailing silence above 0.15 s, so each last segment ends at the clip length.
+ * RE-MEASURE if any VO clip is regenerated.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [[0, 1.508], [1.875, 3.403], [3.725, 4.782], [4.999, 6.275]],
+  2: [[0, 2.557], [2.956, 5.295]],
+  3: [[0, 0.636], [0.911, 2.711], [3.18, 4.441]],
+  4: [[0, 3.808]],
+  5: [[0, 0.834], [1.009, 2.395], [2.727, 3.437], [3.722, 5.806]],
+  6: [[0, 2.373], [2.731, 4.918]],
+  7: [[0, 1.567], [1.913, 3.43]],
+  8: [[0, 1.723], [2.063, 6.288]],
+  9: [[0, 1.395], [1.835, 3.18]],
+  10: [[0, 1.665], [2.262, 5.138]],
+  11: [[0, 3.51], [4.026, 4.873], [5.04, 7.555]],
+};
+
+/**
+ * Caption pills, grouped per voiced segment. One [KEYWORD] per beat (red tag). Each chunk fits one
+ * pill line (two at most). Joined, they must equal the script caption (timeCaptionChunks checks).
+ */
+export const CAPTION_CHUNKS: Record<number, string[][]> = {
+  1: [["In 1971,"], ["a man [hijacked] a plane,"], ["collected a fortune,"], ["and jumped into the night."]],
+  2: [["He bought his ticket", "under the name [Dan Cooper],"], ["for a short flight", "from Portland to Seattle."]],
+  3: [["Mid-flight,"], ["he handed a flight attendant", "a note."], ["It said he had a [bomb]."]],
+  4: [["He demanded [$200,000]", "and four parachutes."]],
+  5: [["In Seattle,"], ["he let the [passengers] go,"], ["took the money,"], ["and ordered the plane", "back into the sky."]],
+  6: [["Somewhere over", "the forests of Washington,"], ["he lowered the rear stairs", "and [jumped]."]],
+  7: [["Despite a huge search,"], ["[no trace] of him was found."]],
+  8: [["Then, in 1980,"], ["a boy found $5,800", "of the [ransom] money", "by the Columbia River."]],
+  9: [["But how did it get there?"], ["And where was [the rest]?"]],
+  10: [["Some think he [died] in the jump."], ["Others think he survived", "and simply disappeared."]],
+  11: [["The FBI stopped", "actively investigating in 2016."], ["To this day,"], ["[no one knows]", "who D.B. Cooper really was."]],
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
--- docs/superpowers/sdd-ep05/snap/base3/package.json	2026-12-08 08:57:03
+++ package.json	2026-12-08 09:01:00
@@ -17,6 +17,7 @@
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
     "stills:ep04": "node scripts/render_beat_stills.mjs ep04",
+    "stills:ep05": "node scripts/render_beat_stills.mjs ep05",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-mary-celeste.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-roanoke.mp4 --codec=h264",
     "render:ep03": "remotion render src/index.ts Ep03 out/ep03-voynich.mp4 --codec=h264"
