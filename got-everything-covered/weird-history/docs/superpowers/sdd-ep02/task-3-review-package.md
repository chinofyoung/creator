# Task 3 review package (diff vs snap/base3)

```diff
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/Root.tsx	2026-12-07 12:51:41
+++ src/Root.tsx	2026-12-07 12:54:42
@@ -6,6 +6,8 @@
 import { CastSheetEp02 } from "./CastSheetEp02";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
+import { Ep02 } from "./episodes/ep02/Ep02";
+import { timeline as ep02Timeline } from "./episodes/ep02/timeline";
 
 export const RemotionRoot: React.FC = () => {
   return (
@@ -21,6 +23,14 @@
         fps={ep01Timeline.fps}
         width={ep01Timeline.width}
         height={ep01Timeline.height}
+      />
+      <Composition
+        id="Ep02"
+        component={Ep02}
+        durationInFrames={ep02Timeline.totalFrames}
+        fps={ep02Timeline.fps}
+        width={ep02Timeline.width}
+        height={ep02Timeline.height}
       />
     </>
   );
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/Ep02.tsx src/episodes/ep02/Ep02.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/Ep02.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/Ep02.tsx	2026-12-07 12:54:36
@@ -0,0 +1,82 @@
+import React from "react";
+import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
+import { Captions, CaptionLine } from "../../kit/Captions";
+import { EndCard } from "../../kit/EndCard";
+import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
+import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Lustig } from "./scenes/Beat02Lustig";
+import { Beat03Paper } from "./scenes/Beat03Paper";
+import { Beat04Invite } from "./scenes/Beat04Invite";
+import { Beat05Pitch } from "./scenes/Beat05Pitch";
+import { Beat06Poisson } from "./scenes/Beat06Poisson";
+import { placeholderBeat } from "./scenes/parts/Placeholder";
+
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Lustig,
+  3: Beat03Paper,
+  4: Beat04Invite,
+  5: Beat05Pitch,
+  6: Beat06Poisson,
+  // Beats 7-11 are built in Task 4.
+  7: placeholderBeat(7),
+  8: placeholderBeat(8),
+  9: placeholderBeat(9),
+  10: placeholderBeat(10),
+  11: placeholderBeat(11),
+};
+
+const SFX_VOLUME = 0.6;
+
+/** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
+const SceneHost: React.FC<{ Scene: React.FC<BeatProps>; durationInFrames: number }> = ({ Scene, durationInFrames }) => {
+  const frame = useCurrentFrame();
+  return <Scene beatFrame={frame} durationInFrames={durationInFrames} />;
+};
+
+const SfxClip: React.FC<{ s: Sfx }> = ({ s }) => (
+  <Sequence from={s.atFrame} layout="none">
+    <Audio src={staticFile(s.file)} volume={SFX_VOLUME} />
+  </Sequence>
+);
+
+const CAPTION_LINES: CaptionLine[] = timeline.beats.map((b) => ({
+  text: b.caption,
+  startFrame: b.voStartFrame,
+  endFrame: voEndFrame(b),
+  segments: VO_SEGMENTS[b.n]?.map(([a, z]) => [
+    b.voStartFrame + Math.round(a * timeline.fps),
+    Math.min(voEndFrame(b), b.voStartFrame + Math.round(z * timeline.fps)),
+  ]),
+}));
+
+/** Weird History Ep 2, "The Man Who Sold the Eiffel Tower": one scene per timeline beat, voice, sfx, captions. */
+export const Ep02: React.FC = () => {
+  const { beats, endCard } = timeline;
+  return (
+    <AbsoluteFill style={{ backgroundColor: "#000" }}>
+      {beats.map((b) => {
+        const Scene = SCENES[b.n];
+        return (
+          <Sequence key={b.n} from={b.startFrame} durationInFrames={b.durationInFrames} name={`Beat ${b.n}`}>
+            <SceneHost Scene={Scene} durationInFrames={b.durationInFrames} />
+          </Sequence>
+        );
+      })}
+      <Sequence from={endCard.startFrame} durationInFrames={endCard.durationInFrames} name="End card">
+        <EndCard enterFrame={0} />
+      </Sequence>
+      {beats.map((b) => (
+        <Sequence key={`vo${b.n}`} from={b.voStartFrame} layout="none" name={`VO ${b.n}`}>
+          <Audio src={staticFile(b.vo)} />
+        </Sequence>
+      ))}
+      {[...beats.flatMap((b) => b.sfx), ...endCard.sfx].map((s, i) => (
+        <SfxClip key={`sfx${i}`} s={s} />
+      ))}
+      <Captions lines={CAPTION_LINES} />
+      <SafeAreaGuide />
+    </AbsoluteFill>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat01Hook.tsx src/episodes/ep02/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat01Hook.tsx	2026-12-07 13:05:47
@@ -0,0 +1,54 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { TitleCard } from "../../../kit/TitleCard";
+import { ink } from "../../../kit/palette";
+import { EiffelTower } from "../../../kit/figures/EiffelTower";
+import { BeatProps, segLocal, sfxLocal } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs, Sun } from "../../ep01/scenes/parts/Backdrop";
+import { ParisSkyline } from "./parts/ParisSkyline";
+import { SwingTag } from "./parts/Props";
+
+const STREET = 1300;
+const TOWER_X = 475;
+const TOWER_SCALE = 0.5;
+
+/**
+ * Beat 1, the hook: "HE SOLD THE EIFFEL TOWER... / TWICE" slams in over a rotating navy
+ * sunburst; the tower stands inked solid against a setting sun above a silhouetted Paris.
+ * A "SOLD" tag swings onto it on "sold the Eiffel Tower", a second one on "sold it again".
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const slam = sfxLocal(1, "slam", 2);
+  const shake = jolt(f, slam + 9, 16, 12);
+  const pRise = enter(f, 0, 14, 110);
+  const riseY = interpolate(pRise, [0, 1], [260, 0]);
+  const sold1 = segLocal(1, 1) + 26; // "...sold the Eiffel Tower."
+  const sold2 = segLocal(1, 2) + 14; // "Then he sold it again."
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[TOWER_X, 1100]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={TOWER_X} cy={1080} rays={26} color={ink.navy2} altColor={ink.navy} rotateDeg={raysDeg(f)} />
+          <Sun cx={TOWER_X} cy={1130 + riseY * 0.5} r={250} />
+          <g transform={`translate(0,${riseY})`}>
+            {/* the tower and a low city, inked solid against the sun: the episode's silhouette */}
+            <g filter="url(#silhouette)">
+              <ParisSkyline y={STREET} seed={4} near={[40, 90]} domeAt={800} clear={[TOWER_X - 150, TOWER_X + 150]} farRow={false} />
+              <EiffelTower x={TOWER_X} y={STREET} scale={TOWER_SCALE} />
+            </g>
+            <rect x={0} y={STREET - 2} width={1080} height={700} fill={ink.outline} />
+          </g>
+          {/* tags hang from the first and second platforms */}
+          <SwingTag f={f} at={sold1} x={TOWER_X - 62} y={STREET - 100} dx={-96} dy={-6} side="left" text="SOLD" tilt={8} />
+          <SwingTag f={f} at={sold2} x={TOWER_X + 34} y={STREET - 198} dx={96} dy={-10} side="right" text="SOLD" tilt={-8} fill={ink.paper} />
+        </Layer>
+      </PushIn>
+      <TitleCard ribbon="HE SOLD THE EIFFEL TOWER..." big="TWICE" enterFrame={slam} y={390} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat02Lustig.tsx src/episodes/ep02/scenes/Beat02Lustig.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat02Lustig.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat02Lustig.tsx	2026-12-07 13:01:36
@@ -0,0 +1,56 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Stamp } from "../../../kit/Stamp";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Gentleman } from "../../../kit/figures/Gentleman";
+import { BeatProps, segLocal, sfxLocal } from "../timeline";
+import { enter, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { ParisSkyline } from "./parts/ParisSkyline";
+import { LampPost, Pavement } from "./parts/Street";
+
+const STREET = 1010;
+const FOOT_Y = 1335;
+
+/**
+ * Beat 2: the "1925 · PARIS" tag stamps in; Victor Lustig, dapper in his pinstripes, strolls
+ * in and tips his hat with a wink, in front of a Paris skyline with the tower small behind.
+ */
+export const Beat02Lustig: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(2, "stamp", 12);
+  const pIn = enter(f, 0, 14, 120);
+  const x = interpolate(pIn, [0, 1], [-260, 400]);
+  const tipAt = 16;
+  const conMan = segLocal(2, 1); // "He was a con man."
+  // a small bob as the hat comes off, and a smug lean on "con man"
+  const bob = f >= tipAt ? Math.sin(Math.min(1, (f - tipAt) / 8) * Math.PI) * -10 : 0;
+  const pCon = enter(f, conMan, 12, 160);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={690} cy={760} rays={28} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+          <rect x={0} y={0} width={1080} height={STREET} fill="url(#ht-brick)" opacity={0.18} />
+          <ParisSkyline y={STREET} seed={11} near={[120, 210]} domeAt={140} tower={{ x: 690, scale: 0.42 }} open />
+          <Pavement y={STREET} />
+          <LampPost x={860} y={FOOT_Y - 40} scale={1.05} />
+          <g transform={`translate(0,${bob}) rotate(${pCon * -3} ${x} ${FOOT_Y})`}>
+            <Gentleman
+              x={x}
+              y={FOOT_Y}
+              scale={1.75}
+              variant="lustig"
+              pose={f >= tipAt ? "tipHat" : "stand"}
+              expression={f >= tipAt ? "wink" : "smug"}
+            />
+          </g>
+        </Layer>
+      </PushIn>
+      <Stamp text="1925 · PARIS" color={ink.brick} x={475} y={250} rotateDeg={-4} enterFrame={stampAt} fontSize={64} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat03Paper.tsx src/episodes/ep02/scenes/Beat03Paper.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat03Paper.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat03Paper.tsx	2026-12-07 13:03:11
@@ -0,0 +1,71 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { Gentleman } from "../../../kit/figures/Gentleman";
+import { EiffelTower } from "../../../kit/figures/EiffelTower";
+import { BeatProps, segLocal, sfxLocal } from "../timeline";
+import { enter, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { ParisSkyline } from "./parts/ParisSkyline";
+import { Pavement } from "./parts/Street";
+import { Coin } from "./parts/Props";
+
+const STREET = 1170;
+const FOOT_Y = 1340;
+const TOWER = { x: 745, y: STREET - 20, scale: 0.66 };
+
+/** Coins that pop out around the tower on "cost a fortune": [x, y, r, delay]. */
+const COINS: [number, number, number, number][] = [
+  [620, 860, 34, 0],
+  [880, 760, 30, 5],
+  [660, 640, 28, 10],
+  [870, 1010, 32, 14],
+];
+
+/**
+ * Beat 3: Lustig hides behind an open newspaper whose front page reads "TOWER IN NEED OF
+ * REPAIRS"; behind him the tower rusts and drips flakes. On "cost a fortune" his eyes turn
+ * to coins and gold francs pop out around the tower.
+ */
+export const Beat03Paper: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const rustle = sfxLocal(3, "paper", 6);
+  const fortune = segLocal(3, 1); // "and cost a fortune to repair."
+  const pPaper = enter(f, rustle - 4, 11, 200);
+  const paperY = interpolate(pPaper, [0, 1], [380, 0]);
+  const flutter = f >= rustle && f < rustle + 10 ? Math.sin((f - rustle) * 2.4) * (10 - (f - rustle)) * 0.5 : 0;
+  const rust = interpolate(f, [0, fortune], [0.25, 0.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 900]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={TOWER.x} cy={760} rays={26} color={ink.navy2} altColor={ink.navy} rotateDeg={raysDeg(f, -1)} />
+          <ParisSkyline y={STREET} seed={23} near={[90, 170]} domeAt={420} />
+          <EiffelTower x={TOWER.x} y={TOWER.y} scale={TOWER.scale} rust={rust} flakePhase={(f / 45) % 1} />
+          <Pavement y={STREET} seed={3} />
+          {COINS.map(([cx, cy, r, d], i) => {
+            const at = fortune + 6 + d;
+            if (f < at) return null;
+            const p = enter(f, at, 9, 220);
+            const bob = Math.sin((f - at) * 0.18 + i) * 6;
+            return <Coin key={i} x={cx} y={cy + bob + interpolate(p, [0, 1], [60, 0])} r={r * interpolate(p, [0, 1], [0.2, 1])} rotateDeg={(i % 2 ? 1 : -1) * 12} />;
+          })}
+          <g transform={`translate(${flutter * 0.6},${paperY + flutter * 0.3})`}>
+            <Gentleman
+              x={300}
+              y={FOOT_Y}
+              scale={2.1}
+              variant="lustig"
+              pose="readPaper"
+              expression={f >= fortune ? "greedy" : "neutral"}
+              headline="TOWER IN NEED OF REPAIRS"
+            />
+          </g>
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat04Invite.tsx src/episodes/ep02/scenes/Beat04Invite.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat04Invite.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat04Invite.tsx	2026-12-07 13:06:08
@@ -0,0 +1,83 @@
+import React from "react";
+import { AbsoluteFill, interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Stamp } from "../../../kit/Stamp";
+import { ink } from "../../../kit/palette";
+import { DealerTint, Gentleman, GentlemanExpression, GentlemanVariant } from "../../../kit/figures/Gentleman";
+import { BeatProps, segLocal, sfxLocal } from "../timeline";
+import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { ForgedLetter } from "./parts/Letter";
+import { Chandelier, HotelWall, Table } from "./parts/Hotel";
+
+const DADO = 1010;
+const FLOOR = 1260;
+const TABLE_Y = 1200;
+const SEAT_FOOT = 1330;
+
+export type Guest = { x: number; variant: GentlemanVariant; tint?: DealerTint; facing: "left" | "right"; ex: GentlemanExpression };
+
+/** The scrap dealers around the table, left to right (Poisson is one of them). */
+export const GUESTS: Guest[] = [
+  { x: 135, variant: "dealer", tint: "khaki", facing: "right", ex: "neutral" },
+  { x: 300, variant: "dealer", tint: "brick", facing: "right", ex: "smug" },
+  { x: 475, variant: "poisson", facing: "right", ex: "eager" },
+  { x: 650, variant: "dealer", tint: "navy2", facing: "left", ex: "neutral" },
+  { x: 815, variant: "dealer", tint: "khaki", facing: "left", ex: "smug" },
+];
+
+/**
+ * Beat 4: an official-looking letter writes itself under a quill, takes a wax seal and a
+ * "MINISTRY" stamp; on "and invited scrap metal dealers" a wipe cuts to a grand hotel suite
+ * with chandeliers, where the bowler-hatted dealers pop into their seats around the table.
+ */
+export const Beat04Invite: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(4, "stamp", 52);
+  const cut = segLocal(4, 1); // "and invited scrap metal dealers..."
+  const shake = jolt(f, stampAt, 12, 10);
+  const wipe = interpolate(f, [cut - 2, cut + 7], [1100, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const h = f - cut;
+  return (
+    <Paper>
+      {wipe > 0 && (
+        <>
+          <PushIn frame={f} duration={cut + 10} origin={[475, 760]} shake={shake}>
+            <Layer>
+              <HalftoneDefs />
+              <SkyDefs />
+              <ForgedLetter f={f} writeEnd={30} sealAt={34} />
+            </Layer>
+          </PushIn>
+          <Stamp text="MINISTRY" color={ink.brick} x={500} y={700} rotateDeg={-14} enterFrame={stampAt} fontSize={110} />
+        </>
+      )}
+      {f >= cut - 2 && (
+        <AbsoluteFill style={{ transform: `translateX(${wipe}px)` }}>
+          <PushIn frame={Math.max(0, h)} duration={durationInFrames - cut} origin={[475, 1100]}>
+            <Layer>
+              <HalftoneDefs />
+              <SkyDefs />
+              <HotelWall dado={DADO} floor={FLOOR} winTop={480} plaque="GRAND HOTEL" />
+              <Chandelier x={190} len={250} scale={0.75} deg={Math.sin(f / 22) * 1.5} />
+              <Chandelier x={760} len={250} scale={0.75} deg={Math.sin(f / 22 + 1) * 1.5} />
+              {GUESTS.map((g, i) => {
+                const at = cut + 6 + i * 7;
+                if (f < at) return null;
+                const p = enter(f, at, 10, 200);
+                const dy = Math.min(0, interpolate(p, [0, 1], [-140, 0])); // never bounce below the tablecloth
+                return (
+                  <g key={i} transform={`translate(0,${dy})`}>
+                    <Gentleman x={g.x} y={SEAT_FOOT} scale={1.1} variant={g.variant} tint={g.tint} facing={g.facing} pose="sit" expression={g.ex} />
+                  </g>
+                );
+              })}
+              <Table y={TABLE_Y} foot={1360} x0={50} x1={900} />
+            </Layer>
+          </PushIn>
+          {/* the wipe's leading edge */}
+          {wipe > 1 && <div style={{ position: "absolute", left: -18, top: 0, width: 18, height: 1920, background: ink.outline }} />}
+        </AbsoluteFill>
+      )}
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat05Pitch.tsx src/episodes/ep02/scenes/Beat05Pitch.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat05Pitch.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat05Pitch.tsx	2026-12-07 13:02:39
@@ -0,0 +1,81 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Stamp } from "../../../kit/Stamp";
+import { ink } from "../../../kit/palette";
+import { Gentleman } from "../../../kit/figures/Gentleman";
+import { BeatProps, segLocal, sfxLocal } from "../timeline";
+import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Chandelier, HotelWall, Table } from "./parts/Hotel";
+import { Blueprint } from "./parts/Blueprint";
+import { GUESTS } from "./Beat04Invite";
+
+const DADO = 960;
+const FLOOR = 1200;
+const TABLE_Y = 1010;
+const BP = { cx: 475, cy: 1160, w: 500, h: 250 };
+
+/** Dealers standing round the table, leaning in: [guest index, x, foot y, scale, lean sign]. */
+const SIDES: [number, number, number, number, number][] = [
+  [1, 250, 1250, 1.1, 1],
+  [3, 700, 1250, 1.1, -1],
+  [0, 100, 1335, 1.22, 1],
+  [4, 850, 1335, 1.22, -1],
+];
+
+/**
+ * Beat 5: Lustig at the head of the table whispers the pitch, then puts a finger to his lips.
+ * A tower blueprint unrolls across the table and "7,000 TONS" stamps onto it; the dealers
+ * lean in and their eyes turn to coins.
+ */
+export const Beat05Pitch: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(5, "stamp", 106); // "Seven thousand tons of iron."
+  const toldThem = segLocal(5, 1); // "he told them." -> finger to lips
+  const unroll = interpolate(f, [8, 34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const shake = jolt(f, stampAt, 12, 10);
+  const pLean = enter(f, 14, 16, 60);
+  const pGreed = enter(f, stampAt, 10, 160);
+  const lean = pLean * 4 + pGreed * 6;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <HotelWall dado={DADO} floor={FLOOR} winTop={450} towerInWindow={false} />
+          <Chandelier x={475} len={170} scale={0.95} deg={Math.sin(f / 24) * 1.2} />
+          <Gentleman x={475} y={1170} scale={1.4} variant="lustig" pose={f >= toldThem ? "shush" : "whisper"} expression="smug" />
+          {SIDES.slice(0, 2).map(([gi, x, y, sc, s]) => {
+            const g = GUESTS[gi];
+            return (
+              <g key={gi} transform={`rotate(${s * lean} ${x} ${y})`}>
+                <Gentleman
+                  x={x}
+                  y={y}
+                  scale={sc}
+                  variant={g.variant}
+                  tint={g.tint}
+                  facing={s > 0 ? "right" : "left"}
+                  pose="stand"
+                  expression={f >= stampAt + 3 ? "greedy" : g.ex}
+                />
+              </g>
+            );
+          })}
+          <Table y={TABLE_Y} foot={1345} x0={180} x1={770} depth={290} />
+          <Blueprint cx={BP.cx} cy={BP.cy} w={BP.w} h={BP.h} unroll={unroll} />
+          {SIDES.slice(2).map(([gi, x, y, sc, s]) => {
+            const g = GUESTS[gi];
+            return (
+              <g key={gi} transform={`rotate(${s * lean * 1.3} ${x} ${y})`}>
+                <Gentleman x={x} y={y} scale={sc} variant={g.variant} tint={g.tint} facing={s > 0 ? "right" : "left"} pose="stand" expression={f >= stampAt + 3 ? "greedy" : g.ex} />
+              </g>
+            );
+          })}
+        </Layer>
+      </PushIn>
+      <Stamp text="7,000 TONS" color={ink.mustard} x={BP.cx + 10} y={BP.cy - 8} rotateDeg={-9} enterFrame={stampAt} fontSize={84} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat06Poisson.tsx src/episodes/ep02/scenes/Beat06Poisson.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/Beat06Poisson.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/Beat06Poisson.tsx	2026-12-07 13:03:06
@@ -0,0 +1,103 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { titleFont } from "../../../kit/fonts";
+import { Gentleman } from "../../../kit/figures/Gentleman";
+import { Lady } from "../../../kit/figures/Lady";
+import { EiffelTower } from "../../../kit/figures/EiffelTower";
+import { BeatProps, segLocal } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { HotelWall } from "./parts/Hotel";
+import { NamePlate } from "./parts/Props";
+
+const FOOT_Y = 1310;
+const POISSON_X = 300;
+const WIFE_X = 735;
+const BUBBLE = { x: 640, y: 480, r: 150 };
+
+/** Thought bubble with the tower in it; pops in at `p` (0..1). */
+const TowerDream: React.FC<{ p: number; bob: number }> = ({ p, bob }) => {
+  if (p <= 0.01) return null;
+  const { x, y, r } = BUBBLE;
+  const s = interpolate(p, [0, 1], [0.2, 1]);
+  const puffs = 12;
+  const outline: string[] = [];
+  for (let i = 0; i < puffs; i++) {
+    const a = (i / puffs) * Math.PI * 2;
+    outline.push(`M${(Math.cos(a) * r * 0.86).toFixed(1)},${(Math.sin(a) * r * 0.8).toFixed(1)} m-44,0 a44,44 0 1,0 88,0 a44,44 0 1,0 -88,0`);
+  }
+  const body = (fill: string, dx = 0, dy = 0, stroke?: number) => (
+    <g transform={`translate(${dx},${dy})`}>
+      {outline.map((d, i) => (
+        <path key={i} d={d} fill={fill} stroke={stroke ? ink.outline : "none"} strokeWidth={stroke ?? 0} />
+      ))}
+      <ellipse rx={r * 0.9} ry={r * 0.82} fill={fill} />
+    </g>
+  );
+  return (
+    <g transform={`translate(${x},${y + bob}) scale(${s})`}>
+      {/* trailing puffs down toward Poisson's head */}
+      {[
+        [-180, 190, 26],
+        [-246, 268, 17],
+      ].map(([cx, cy, rr], i) => (
+        <g key={i}>
+          <circle cx={cx + 5} cy={cy + 6} r={rr} fill={ink.outline} />
+          <circle cx={cx} cy={cy} r={rr} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+        </g>
+      ))}
+      {body(ink.outline, 9, 10)}
+      {body(ink.outline, 0, 0, 12)}
+      {body(ink.paper)}
+      <ellipse rx={r * 0.78} ry={r * 0.7} fill={ink.mustard} opacity={0.35} />
+      <EiffelTower x={0} y={r * 0.72} scale={0.25} />
+    </g>
+  );
+};
+
+/**
+ * Beat 6: André Poisson, round and eager, grins (name plate, then a dream of the tower and a
+ * happy hop on "wanted it badly"); on "But his wife was suspicious" Madame Poisson slides in
+ * beside him, arms crossed, one eyebrow up, and a brick question mark pops over her.
+ */
+export const Beat06Poisson: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const pIn = enter(f, 0, 13, 130);
+  const px = interpolate(pIn, [0, 1], [-240, POISSON_X]);
+  const nameAt = segLocal(6, 1); // "André Poisson,"
+  const badly = segLocal(6, 2); // "wanted it badly."
+  const wifeAt = segLocal(6, 3); // "But his wife was suspicious."
+  const hop = f >= badly && f < badly + 30 ? -Math.abs(Math.sin(((f - badly) / 15) * Math.PI)) * 40 : 0;
+  const pDream = enter(f, badly - 4, 11, 180);
+  const pWife = enter(f, wifeAt - 6, 13, 140);
+  const wx = interpolate(pWife, [0, 1], [1300, WIFE_X]);
+  const pQ = enter(f, wifeAt + 16, 9, 220);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <HotelWall dado={1040} floor={1230} windowX={475} towerInWindow={false} />
+          <TowerDream p={pDream} bob={Math.sin(f / 9) * 6} />
+          <g transform={`translate(0,${hop})`}>
+            <Gentleman x={px} y={FOOT_Y} scale={1.75} variant="poisson" pose="stand" expression="eager" />
+          </g>
+          {f >= wifeAt - 6 && <Lady x={wx} y={FOOT_Y} scale={1.65} facing="left" pose="armsCrossed" expression="suspicious" />}
+          {f >= wifeAt + 16 && (
+            <g transform={`translate(${WIFE_X + 115},${700}) rotate(12) scale(${interpolate(pQ, [0, 1], [0.2, 1])})`}>
+              <text x={6} y={8} textAnchor="middle" fontFamily={titleFont} fontSize={170} fill={ink.outline}>
+                ?
+              </text>
+              <text x={0} y={0} textAnchor="middle" fontFamily={titleFont} fontSize={170} fill={ink.brick} stroke={ink.outline} strokeWidth={6} paintOrder="stroke">
+                ?
+              </text>
+            </g>
+          )}
+          <NamePlate f={f} at={nameAt} x={250} y={590} text="ANDRÉ POISSON" size={46} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/Blueprint.tsx src/episodes/ep02/scenes/parts/Blueprint.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/Blueprint.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/Blueprint.tsx	2026-12-07 12:58:58
@@ -0,0 +1,81 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+import { bodyFont } from "../../../../kit/fonts";
+
+/**
+ * A tower blueprint lying on the table, centred at (cx, cy), w x h. `unroll` 0..1 reveals it
+ * from the left behind a rolling paper cylinder. Paper-line drawing on navy2 with a grid.
+ */
+export const Blueprint: React.FC<{ cx: number; cy: number; w: number; h: number; unroll: number }> = ({ cx, cy, w, h, unroll }) => {
+  const id = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
+  const x0 = cx - w / 2;
+  const y0 = cy - h / 2;
+  const u = Math.max(0, Math.min(1, unroll));
+  const edge = x0 + w * u;
+  const grid: string[] = [];
+  for (let x = x0 + 30; x < x0 + w; x += 30) grid.push(`M${x},${y0} L${x},${y0 + h}`);
+  for (let y = y0 + 30; y < y0 + h; y += 30) grid.push(`M${x0},${y} L${x0 + w},${y}`);
+  // tower outline, tower-local (base centre 0,0, ~470 tall), scaled to fit the sheet
+  const k = (h - 60) / 470;
+  const tower = [
+    "M-120,0 Q-74,-48 -58,-104 L58,-104 Q74,-48 120,0",
+    "M-48,0 Q-48,-62 0,-66 Q48,-62 48,0",
+    "M-64,-104 L64,-104 M-64,-114 L64,-114",
+    "M-56,-114 Q-40,-160 -34,-200 L34,-200 Q40,-160 56,-114",
+    "M-38,-200 L38,-200 M-38,-208 L38,-208",
+    "M-32,-208 Q-14,-330 -8,-440 L8,-440 Q14,-330 32,-208",
+    "M-10,-440 L10,-440 L6,-462 L-6,-462 Z M0,-462 L0,-480",
+  ];
+  const lattice: string[] = [];
+  for (let y = -10; y > -430; y -= 26) {
+    const half = y > -104 ? 120 + y * 0.6 : y > -200 ? 58 + (y + 104) * 0.24 : 32 + (y + 208) * 0.105;
+    const hw = Math.max(8, half * 0.9);
+    lattice.push(`M${-hw},${y} L${hw},${y - 22} M${hw},${y} L${-hw},${y - 22}`);
+  }
+  return (
+    <g>
+      <defs>
+        <clipPath id={`bp-${id}`}>
+          <rect x={x0 - 4} y={y0 - 20} width={w * u + 4} height={h + 40} />
+        </clipPath>
+      </defs>
+      <g clipPath={`url(#bp-${id})`}>
+        <rect x={x0 + 10} y={y0 + 12} width={w} height={h} fill={ink.outline} />
+        <rect x={x0} y={y0} width={w} height={h} fill={ink.navy2} />
+        <g stroke={ink.paper} strokeWidth={1.5} opacity={0.25}>
+          {grid.map((d, i) => (
+            <path key={i} d={d} />
+          ))}
+        </g>
+        <rect x={x0 + 14} y={y0 + 14} width={w - 28} height={h - 28} fill="none" stroke={ink.paper} strokeWidth={3} />
+        <g transform={`translate(${cx - w * 0.12},${y0 + h - 26}) scale(${k})`} stroke={ink.paper} fill="none" strokeLinejoin="round">
+          {tower.map((d, i) => (
+            <path key={i} d={d} strokeWidth={4.5 / k} />
+          ))}
+          {lattice.map((d, i) => (
+            <path key={`l${i}`} d={d} strokeWidth={2 / k} opacity={0.75} />
+          ))}
+        </g>
+        {/* dimension line */}
+        <g stroke={ink.paper} strokeWidth={2.5}>
+          <path d={`M${x0 + w * 0.72},${y0 + 34} L${x0 + w * 0.72},${y0 + h - 30}`} />
+          <path d={`M${x0 + w * 0.72 - 10},${y0 + 34} l10,-0 l10,0 M${x0 + w * 0.72 - 10},${y0 + h - 30} l20,0`} />
+        </g>
+        <text x={x0 + w * 0.72 + 14} y={y0 + h / 2} fontFamily={bodyFont} fontWeight={700} fontSize={26} letterSpacing={2} fill={ink.paper}>
+          300 M
+        </text>
+        <text x={x0 + w - 24} y={y0 + h - 26} textAnchor="end" fontFamily={bodyFont} fontWeight={500} fontSize={18} letterSpacing={2} fill={ink.paper} opacity={0.8}>
+          TOUR · PLAN 1
+        </text>
+        <path d={`M${x0},${y0} L${x0 + w},${y0} L${x0 + w},${y0 + h} L${x0},${y0 + h} Z`} fill="none" stroke={ink.outline} strokeWidth={6} />
+      </g>
+      {/* the paper roll at the unrolling edge */}
+      {u < 0.999 && (
+        <g>
+          <rect x={edge - 22} y={y0 - 16} width={44} height={h + 32} rx={22} fill={ink.navy2} stroke={ink.outline} strokeWidth={6} />
+          <path d={`M${edge - 6},${y0 - 8} L${edge - 6},${y0 + h + 8}`} stroke={ink.paper} strokeWidth={3} opacity={0.5} />
+        </g>
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/Hotel.tsx src/episodes/ep02/scenes/parts/Hotel.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/Hotel.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/Hotel.tsx	2026-12-07 13:02:48
@@ -0,0 +1,145 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+import { titleFont } from "../../../../kit/fonts";
+import { EiffelTower } from "../../../../kit/figures/EiffelTower";
+import { W } from "../../../ep01/scenes/parts/Backdrop";
+
+/**
+ * A grand hotel suite wall: striped mustard wallpaper, a tall window with navy drapes
+ * (the tower small in it), navy wainscot from `dado` down, gilt crown moulding.
+ * Needs HalftoneDefs and SkyDefs.
+ */
+export const HotelWall: React.FC<{ dado: number; floor: number; windowX?: number; winTop?: number; plaque?: string; towerInWindow?: boolean }> = ({
+  dado,
+  floor,
+  windowX = 475,
+  winTop = 330,
+  plaque,
+  towerInWindow = true,
+}) => {
+  const clipId = `hotel-window-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
+  const stripes: React.ReactNode[] = [];
+  for (let x = 0; x < W; x += 72) stripes.push(<rect key={x} x={x} y={0} width={30} height={dado} fill={ink.khaki} opacity={0.35} />);
+  const wx0 = windowX - 130;
+  const wx1 = windowX + 130;
+  const wy0 = winTop;
+  const wy1 = dado - 60;
+  return (
+    <g>
+      <rect x={0} y={0} width={W} height={dado} fill={ink.mustard} />
+      {stripes}
+      <rect x={0} y={0} width={W} height={dado} fill="url(#ht-brick)" opacity={0.18} />
+      {/* window: evening sky, a sliver of rooftops and the tower */}
+      <defs>
+        <clipPath id={clipId}>
+          <path d={`M${wx0},${wy1} L${wx0},${wy0 + 80} Q${windowX},${wy0 - 50} ${wx1},${wy0 + 80} L${wx1},${wy1} Z`} />
+        </clipPath>
+      </defs>
+      <g clipPath={`url(#${clipId})`}>
+        <rect x={wx0} y={wy0 - 60} width={wx1 - wx0} height={wy1 - wy0 + 60} fill={ink.navy2} />
+        <rect x={wx0} y={wy0 - 60} width={wx1 - wx0} height={wy1 - wy0 + 60} fill="url(#ht-paper)" opacity={0.18} />
+        <circle cx={windowX + 70} cy={wy0 + 120} r={46} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
+        {towerInWindow && <EiffelTower x={windowX - 20} y={wy1 - 30} scale={0.36} />}
+        <rect x={wx0} y={wy1 - 40} width={wx1 - wx0} height={40} fill={ink.navy} />
+      </g>
+      <path d={`M${wx0},${wy1} L${wx0},${wy0 + 80} Q${windowX},${wy0 - 50} ${wx1},${wy0 + 80} L${wx1},${wy1} Z`} fill="none" stroke={ink.outline} strokeWidth={10} />
+      <path d={`M${windowX},${wy0 + 16} L${windowX},${wy1} M${wx0},${(wy0 + wy1) / 2 + 40} L${wx1},${(wy0 + wy1) / 2 + 40}`} stroke={ink.paper} strokeWidth={10} />
+      <path d={`M${windowX},${wy0 + 16} L${windowX},${wy1} M${wx0},${(wy0 + wy1) / 2 + 40} L${wx1},${(wy0 + wy1) / 2 + 40}`} stroke={ink.outline} strokeWidth={3} />
+      <rect x={wx0 - 30} y={wy1} width={wx1 - wx0 + 60} height={22} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
+      {/* drapes */}
+      {[-1, 1].map((s) => {
+        const ox = s < 0 ? wx0 - 10 : wx1 + 10;
+        const d = `M${ox - s * 10},${wy0 - 90} L${ox + s * 120},${wy0 - 90} Q${ox + s * 90},${(wy0 + wy1) / 2} ${ox + s * 130},${dado} L${ox - s * 40},${dado} Q${ox + s * 10},${(wy0 + wy1) / 2} ${ox - s * 10},${wy0 - 90} Z`;
+        return (
+          <g key={s}>
+            <path d={d} fill={ink.brick} />
+            <path d={d} fill="url(#ht-navy)" opacity={0.35} />
+            <path d={`M${ox + s * 40},${wy0 - 80} Q${ox + s * 30},${(wy0 + wy1) / 2} ${ox + s * 60},${dado - 10}`} stroke={ink.outline} strokeWidth={4} fill="none" opacity={0.6} />
+            <path d={d} fill="none" stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+          </g>
+        );
+      })}
+      <rect x={wx0 - 70} y={wy0 - 110} width={wx1 - wx0 + 140} height={26} rx={8} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
+      {plaque && (
+        <g>
+          <rect x={windowX - 150} y={wy0 - 196} width={300} height={66} rx={10} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+          <rect x={windowX - 140} y={wy0 - 186} width={280} height={46} rx={6} fill="none" stroke={ink.mustard} strokeWidth={3} />
+          <text x={windowX} y={wy0 - 148} textAnchor="middle" fontFamily={titleFont} fontSize={40} letterSpacing={3} fill={ink.mustard}>
+            {plaque}
+          </text>
+        </g>
+      )}
+      {/* wainscot and floor */}
+      <rect x={0} y={dado} width={W} height={floor - dado} fill={ink.navy2} />
+      <rect x={0} y={dado} width={W} height={floor - dado} fill="url(#ht-navy)" opacity={0.5} />
+      {[60, 330, 600, 870].map((x) => (
+        <rect key={x} x={x} y={dado + 30} width={190} height={floor - dado - 60} fill="none" stroke={ink.mustard} strokeWidth={4} opacity={0.8} />
+      ))}
+      <rect x={0} y={dado - 8} width={W} height={20} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
+      <rect x={0} y={floor} width={W} height={1920 - floor} fill={ink.brick} />
+      <rect x={0} y={floor} width={W} height={1920 - floor} fill="url(#ht-ink)" opacity={0.25} />
+      <path d={`M0,${floor} L${W},${floor}`} stroke={ink.outline} strokeWidth={7} />
+    </g>
+  );
+};
+
+/** A gilt chandelier hung from the ceiling at x by a chain of length `len`; swings by `deg`. */
+export const Chandelier: React.FC<{ x: number; len: number; scale?: number; deg?: number }> = ({ x, len, scale = 1, deg = 0 }) => {
+  const w = 5 / scale;
+  const arms = [-1, -0.5, 0, 0.5, 1];
+  return (
+    <g transform={`translate(${x},0) rotate(${deg})`}>
+      <path d={`M0,0 L0,${len}`} stroke={ink.outline} strokeWidth={6} />
+      <g transform={`translate(0,${len}) scale(${scale})`}>
+        <path d="M-150,40 Q-150,90 0,96 Q150,90 150,40" stroke={ink.outline} strokeWidth={w + 8} fill="none" />
+        <path d="M-150,40 Q-150,90 0,96 Q150,90 150,40" stroke={ink.mustard} strokeWidth={8} fill="none" />
+        <path d="M-90,30 Q-90,64 0,68 Q90,64 90,30" stroke={ink.outline} strokeWidth={w + 6} fill="none" />
+        <path d="M-90,30 Q-90,64 0,68 Q90,64 90,30" stroke={ink.mustard} strokeWidth={6} fill="none" />
+        <path d="M-26,0 L26,0 L40,96 Q0,140 -40,96 Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+        <path d="M-26,0 L26,0 L40,96 Q0,140 -40,96 Z" fill="url(#ht-brick)" opacity={0.35} />
+        {/* candles and flames */}
+        {arms.map((a) => {
+          const cx = a * 150;
+          const cy = 40 - Math.abs(a) * 4;
+          return (
+            <g key={a}>
+              <rect x={cx - 9} y={cy - 46} width={18} height={44} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.8} />
+              <path d={`M${cx},${cy - 76} Q${cx + 12},${cy - 56} ${cx},${cy - 48} Q${cx - 12},${cy - 56} ${cx},${cy - 76} Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
+              <path d={`M${cx - 18},${cy} L${cx + 18},${cy}`} stroke={ink.outline} strokeWidth={w * 1.6} strokeLinecap="round" />
+            </g>
+          );
+        })}
+        {/* crystal drops */}
+        {[-120, -60, 0, 60, 120].map((cx) => (
+          <path key={cx} d={`M${cx},${cx === 0 ? 132 : 90 + Math.abs(cx) * -0.05} l-8,16 l8,16 l8,-16 Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.6} />
+        ))}
+      </g>
+    </g>
+  );
+};
+
+/**
+ * The meeting table seen from the front: a table top `depth` deep from y, then the
+ * tablecloth hanging down to `foot`, x0..x1.
+ */
+export const Table: React.FC<{ y: number; foot: number; x0: number; x1: number; depth?: number; fill?: string }> = ({ y, foot, x0, x1, depth = 46, fill = ink.paper }) => {
+  const sl = Math.min(80, depth * 0.4);
+  const top = `M${x0 + sl},${y} L${x1 - sl},${y} L${x1},${y + depth} L${x0},${y + depth} Z`;
+  const cloth = `M${x0},${y + depth} L${x1},${y + depth} L${x1 + 10},${foot} Q${(x0 + x1) / 2},${foot + 16} ${x0 - 10},${foot} Z`;
+  return (
+    <g>
+      <path d={cloth} fill={ink.outline} transform="translate(10,10)" />
+      <path d={top} fill={fill} />
+      <path d={top} fill="url(#ht-khaki)" opacity={0.5} />
+      <path d={top} fill="none" stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+      <path d={cloth} fill={fill} />
+      <path d={cloth} fill="url(#ht-khaki)" opacity={0.35} />
+      {Array.from({ length: 9 }).map((_, i) => {
+        const x = x0 + ((x1 - x0) / 9) * (i + 0.5);
+        return <path key={i} d={`M${x},${y + depth + 14} Q${x + 10},${(y + depth + foot) / 2} ${x - 4},${foot - 6}`} stroke={ink.outline} strokeWidth={3} opacity={0.35} fill="none" />;
+      })}
+      {foot - y - depth > 40 && <path d={`M${x0},${y + depth + 28} L${x1},${y + depth + 28}`} stroke={ink.brick} strokeWidth={10} />}
+      <path d={cloth} fill="none" stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/Letter.tsx src/episodes/ep02/scenes/parts/Letter.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/Letter.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/Letter.tsx	2026-12-07 13:06:18
@@ -0,0 +1,92 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { ink } from "../../../../kit/palette";
+import { bodyFont, titleFont } from "../../../../kit/fonts";
+import { enter } from "../../../ep01/scenes/parts/Backdrop";
+
+const LX = 175;
+const LY = 300;
+const LW = 600;
+const LH = 820;
+const LINES = 9;
+const LINE_Y0 = LY + 330;
+const LINE_GAP = 46;
+
+/** Width of handwritten line i (deterministic, ragged right). */
+const lineW = (i: number) => (i === LINES - 1 ? 260 : 470 - ((i * 37) % 90));
+
+/**
+ * The forged official letter on a desk, letter-local frame `f`: the handwriting writes itself
+ * line by line behind a quill until `writeEnd`; at `sealAt` a brick wax seal drops on.
+ */
+export const ForgedLetter: React.FC<{ f: number; writeEnd: number; sealAt: number }> = ({ f, writeEnd, sealAt }) => {
+  const prog = interpolate(f, [4, writeEnd], [0, LINES], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
+  const cur = Math.min(LINES - 1, Math.floor(prog));
+  const frac = prog >= LINES ? 1 : prog - cur;
+  const quillX = LX + 60 + lineW(cur) * frac;
+  const quillY = LINE_Y0 + cur * LINE_GAP;
+  const pSeal = enter(f, sealAt, 9, 240);
+  const sealS = f >= sealAt ? interpolate(pSeal, [0, 1], [2.2, 1]) : 0;
+  const lines: React.ReactNode[] = [];
+  for (let i = 0; i < LINES; i++) {
+    const shown = i < cur ? 1 : i === cur ? frac : 0;
+    if (shown <= 0) continue;
+    const len = lineW(i) * shown;
+    // a looping "handwriting" squiggle clipped to the written length
+    let d = `M${LX + 60},${LINE_Y0 + i * LINE_GAP}`;
+    for (let x = 0; x < len; x += 14) d += ` q7,${(x / 14) % 2 ? 9 : -12} 14,0`;
+    lines.push(<path key={i} d={d} stroke={ink.navy} strokeWidth={4} fill="none" strokeLinecap="round" />);
+  }
+  const writing = f < writeEnd + 4;
+  return (
+    <g>
+      {/* desk */}
+      <rect x={0} y={0} width={1080} height={1920} fill={ink.brick} />
+      <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-ink)" opacity={0.22} />
+      {[260, 620, 980, 1340, 1700].map((y) => (
+        <path key={y} d={`M0,${y} Q540,${y + 40} 1080,${y - 10}`} stroke={ink.outline} strokeWidth={4} opacity={0.3} fill="none" />
+      ))}
+      {/* blotter */}
+      <rect x={95} y={220} width={760} height={1040} rx={10} fill={ink.navy} stroke={ink.outline} strokeWidth={7} />
+      {/* the letter */}
+      <g transform={`rotate(-2.5 ${LX + LW / 2} ${LY + LH / 2})`}>
+        <rect x={LX + 12} y={LY + 14} width={LW} height={LH} fill={ink.outline} />
+        <rect x={LX} y={LY} width={LW} height={LH} fill={ink.paper} stroke={ink.outline} strokeWidth={7} />
+        {/* letterhead */}
+        <circle cx={LX + LW / 2} cy={LY + 90} r={44} fill="none" stroke={ink.navy} strokeWidth={6} />
+        <path d={`M${LX + LW / 2},${LY + 58} l10,22 l24,2 l-18,16 l6,24 l-22,-13 l-22,13 l6,-24 l-18,-16 l24,-2 Z`} fill={ink.navy} />
+        <text x={LX + LW / 2} y={LY + 190} textAnchor="middle" fontFamily={titleFont} fontSize={50} letterSpacing={3} fill={ink.navy}>
+          RÉPUBLIQUE FRANÇAISE
+        </text>
+        <text x={LX + LW / 2} y={LY + 236} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={28} letterSpacing={6} fill={ink.brick}>
+          OFFICIAL · CONFIDENTIAL
+        </text>
+        <path d={`M${LX + 50},${LY + 266} L${LX + LW - 50},${LY + 266}`} stroke={ink.navy} strokeWidth={4} />
+        {lines}
+        {/* signature line */}
+        <path d={`M${LX + 330},${LY + LH - 80} L${LX + LW - 50},${LY + LH - 80}`} stroke={ink.outline} strokeWidth={3} opacity={0.6} />
+        {/* wax seal */}
+        {f >= sealAt && (
+          <g transform={`translate(${LX + 150},${LY + LH - 110}) scale(${sealS})`}>
+            <path d="M-50,4 Q-56,-40 -14,-52 Q30,-62 50,-24 Q66,14 34,44 Q0,66 -30,46 Q-60,32 -50,4 Z" fill={ink.outline} transform="translate(6,7)" />
+            <path d="M-50,4 Q-56,-40 -14,-52 Q30,-62 50,-24 Q66,14 34,44 Q0,66 -30,46 Q-60,32 -50,4 Z" fill={ink.brick} stroke={ink.outline} strokeWidth={5} />
+            <circle r={30} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.6} />
+            <path d="M0,-18 l5,11 l12,1 l-9,8 l3,12 l-11,-7 l-11,7 l3,-12 l-9,-8 l12,-1 Z" fill={ink.outline} opacity={0.6} />
+            <path d="M-26,48 l-10,40 l18,-8 l8,16 l6,-44 Z M20,48 l14,38 l-18,-6 l-8,14 l-4,-42 Z" fill={ink.brick} stroke={ink.outline} strokeWidth={4} strokeLinejoin="round" />
+          </g>
+        )}
+      </g>
+      {/* the quill, writing */}
+      {writing && (
+        <g transform={`translate(${quillX},${quillY + Math.sin(f * 1.3) * 4}) rotate(-28) scale(1.35)`}>
+          <path d="M0,0 L-6,-30 Q-20,-150 30,-300 Q46,-170 8,-30 Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+          <path d="M0,-10 Q4,-150 26,-280" stroke={ink.outline} strokeWidth={3} fill="none" />
+          {[-60, -100, -140, -180, -220].map((y) => (
+            <path key={y} d={`M${2 + (-y - 60) * 0.06},${y} l-16,-18 M${4 + (-y - 60) * 0.08},${y} l16,-24`} stroke={ink.outline} strokeWidth={2.5} />
+          ))}
+          <path d="M0,0 L-6,-30 L8,-30 Z" fill={ink.outline} />
+        </g>
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/ParisSkyline.tsx src/episodes/ep02/scenes/parts/ParisSkyline.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/ParisSkyline.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/ParisSkyline.tsx	2026-12-07 13:05:47
@@ -0,0 +1,170 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+import { EiffelTower } from "../../../../kit/figures/EiffelTower";
+import { rng, W } from "../../../ep01/scenes/parts/Backdrop";
+
+type Bld = { x: number; w: number; h: number; roof: number; body: string; roofFill: string; chimneys: number[]; dome?: boolean };
+
+const BODIES = [ink.paper, ink.mustard, ink.paper, ink.khaki];
+
+/** Lay out a row of Haussmann blocks (mansard roofs, chimneys) from x0 to x1. */
+const layout = (seed: number, x0: number, x1: number, hMin: number, hMax: number, domeAt?: number, gap?: [number, number]): Bld[] => {
+  const r = rng(seed);
+  const out: Bld[] = [];
+  let x = x0;
+  let i = 0;
+  while (x < x1) {
+    if (gap && x + 60 > gap[0] && x < gap[1]) {
+      x = gap[1];
+      continue;
+    }
+    const dome = domeAt !== undefined && x <= domeAt && x + 200 > domeAt && !out.some((b) => b.dome);
+    let w = dome ? 190 : 100 + r() * 90;
+    if (gap && x < gap[0] && x + w > gap[0]) w = Math.max(60, gap[0] - x);
+    const h = dome ? hMin * 0.9 : hMin + r() * (hMax - hMin);
+    const n = Math.floor(r() * 3);
+    out.push({
+      x,
+      w,
+      h,
+      roof: dome ? 0 : 34 + r() * 22,
+      body: BODIES[(i + seed) % BODIES.length],
+      roofFill: r() > 0.5 ? ink.navy2 : ink.navy,
+      chimneys: Array.from({ length: n }, () => 0.15 + r() * 0.7),
+      dome,
+    });
+    x += w - 2;
+    i++;
+  }
+  return out;
+};
+
+/** A low hedge of round park trees along the street line between x0 and x1. */
+const Trees: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => {
+  const n = Math.max(1, Math.round((x1 - x0) / 46));
+  const step = (x1 - x0) / n;
+  const blobs = Array.from({ length: n }, (_, i) => [x0 + step * (i + 0.5), y - 22 - (i % 2) * 10, 26 + (i % 3) * 4]);
+  return (
+    <g>
+      {blobs.map(([cx, cy, r], i) => (
+        <circle key={`s${i}`} cx={cx} cy={cy} r={r + 5} fill={ink.outline} />
+      ))}
+      {blobs.map(([cx, cy, r], i) => (
+        <g key={i}>
+          <circle cx={cx} cy={cy} r={r} fill={ink.khaki} />
+          <circle cx={cx + 4} cy={cy + 5} r={r * 0.8} fill="url(#ht-navy)" opacity={0.6} />
+        </g>
+      ))}
+    </g>
+  );
+};
+
+const Building: React.FC<{ b: Bld; y: number; detail: boolean }> = ({ b, y, detail }) => {
+  const top = y - b.h;
+  const rt = top - b.roof;
+  const inset = Math.min(16, b.w * 0.12);
+  const roofD = `M${b.x},${top} L${b.x + inset},${rt} L${b.x + b.w - inset},${rt} L${b.x + b.w},${top}Z`;
+  const cols = Math.max(2, Math.floor(b.w / 34));
+  const rows = Math.max(2, Math.floor((b.h - 30) / 46));
+  const cw = b.w / cols;
+  const windows: React.ReactNode[] = [];
+  if (detail) {
+    for (let r = 0; r < rows; r++) {
+      for (let c = 0; c < cols; c++) {
+        const wx = b.x + c * cw + cw * 0.28;
+        const wy = top + 18 + r * 46;
+        windows.push(<rect key={`${r}-${c}`} x={wx} y={wy} width={cw * 0.44} height={26} fill={ink.navy} />);
+      }
+      // wrought-iron balcony rail under each floor
+      windows.push(<path key={`b${r}`} d={`M${b.x + 6},${top + 46 + r * 46} L${b.x + b.w - 6},${top + 46 + r * 46}`} stroke={ink.outline} strokeWidth={3} />);
+    }
+  }
+  return (
+    <g>
+      {b.chimneys.map((c, i) => {
+        const cx = b.x + b.w * c;
+        return <rect key={i} x={cx - 9} y={rt - 26} width={18} height={30} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />;
+      })}
+      {b.dome ? (
+        <g>
+          {/* a gilded dome on a drum, in the manner of Les Invalides */}
+          <rect x={b.x + 50} y={top - 70} width={b.w - 100} height={72} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
+          {[0, 1, 2, 3].map((k) => (
+            <rect key={k} x={b.x + 60 + k * 19} y={top - 58} width={8} height={44} fill={ink.navy} />
+          ))}
+          <path d={`M${b.x + 40},${top - 68} Q${b.x + b.w / 2},${top - 220} ${b.x + b.w - 40},${top - 68}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
+          <path d={`M${b.x + 40},${top - 68} Q${b.x + b.w / 2},${top - 220} ${b.x + b.w - 40},${top - 68}Z`} fill="url(#ht-brick)" opacity={0.35} />
+          <path d={`M${b.x + b.w / 2},${top - 144} L${b.x + b.w / 2},${top - 196}`} stroke={ink.outline} strokeWidth={6} strokeLinecap="round" />
+          <circle cx={b.x + b.w / 2} cy={top - 200} r={7} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
+        </g>
+      ) : (
+        <g>
+          <path d={roofD} fill={b.roofFill} />
+          <path d={roofD} fill="url(#ht-ink)" opacity={0.2} />
+          {detail &&
+            Array.from({ length: Math.max(1, Math.floor(b.w / 60)) }).map((_, k, arr) => {
+              const dx = b.x + (b.w / (arr.length + 1)) * (k + 1);
+              return <path key={k} d={`M${dx - 9},${top - 4} L${dx - 9},${rt + 14} Q${dx},${rt + 4} ${dx + 9},${rt + 14} L${dx + 9},${top - 4}Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={3} />;
+            })}
+          <path d={roofD} fill="none" stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+        </g>
+      )}
+      <rect x={b.x} y={top} width={b.w} height={b.h + 4} fill={b.body} />
+      <rect x={b.x} y={top} width={b.w} height={b.h + 4} fill="url(#ht-khaki)" opacity={0.35} />
+      {windows}
+      <path d={`M${b.x - 3},${top} L${b.x + b.w + 3},${top}`} stroke={ink.outline} strokeWidth={7} />
+      <rect x={b.x} y={top} width={b.w} height={b.h + 4} fill="none" stroke={ink.outline} strokeWidth={5} />
+    </g>
+  );
+};
+
+/**
+ * A poster-style Paris skyline: a faded far row of rooftops, the Eiffel Tower small among
+ * them, and a near row of Haussmann blocks with mansard roofs, chimneys and one gilded dome.
+ * `y` is the street line; everything sits above it. Needs HalftoneDefs and SkyDefs (ht-ink).
+ */
+export const ParisSkyline: React.FC<{
+  y: number;
+  seed?: number;
+  tower?: { x: number; scale: number; rust?: number; flakePhase?: number };
+  /** Height range of the near row. */
+  near?: [number, number];
+  domeAt?: number;
+  /** Leave the near row open around the tower (a park), so its arches show. */
+  open?: boolean;
+  /** An explicit open span [x0, x1] in both rows (e.g. for a tower drawn outside the skyline). */
+  clear?: [number, number];
+  /** Draw the faded far row of rooftops. Default true. */
+  farRow?: boolean;
+}> = ({ y, seed = 11, tower, near = [130, 230], domeAt, open = false, clear, farRow = true }) => {
+  const gap: [number, number] | undefined = open && tower ? [tower.x - 270 * tower.scale - 20, tower.x + 270 * tower.scale + 20] : undefined;
+  const rowGap = clear ?? gap;
+  const far = React.useMemo(() => layout(seed + 7, -30, W + 40, near[0] + 50, near[1] + 70, undefined, clear), [seed, near, clear?.[0], clear?.[1]]);
+  const row = React.useMemo(() => layout(seed, -40, W + 40, near[0], near[1], domeAt, rowGap), [seed, near, domeAt, rowGap?.[0], rowGap?.[1]]);
+  return (
+    <g>
+      {/* far rooftops: one flat khaki silhouette with navy dots */}
+      {farRow && far.map((b, i) => {
+        const d = `M${b.x},${y} L${b.x},${y - b.h} L${b.x + 12},${y - b.h - b.roof} L${b.x + b.w - 12},${y - b.h - b.roof} L${b.x + b.w},${y - b.h} L${b.x + b.w},${y}Z`;
+        return (
+          <g key={i}>
+            <path d={d} fill={ink.khaki} stroke={ink.khaki} strokeWidth={2} />
+            <path d={d} fill="url(#ht-navy)" opacity={0.35} />
+          </g>
+        );
+      })}
+      {tower && <EiffelTower x={tower.x} y={gap ? y - 6 : y - 40} scale={tower.scale} rust={tower.rust ?? 0} flakePhase={tower.flakePhase ?? 0} />}
+      {gap && tower && (
+        <>
+          {/* park trees beside the feet, leaving the great arch clear */}
+          <Trees x0={gap[0] - 10} x1={tower.x - 236 * tower.scale} y={y} />
+          <Trees x0={tower.x + 236 * tower.scale} x1={gap[1] + 10} y={y} />
+        </>
+      )}
+      {row.map((b, i) => (
+        <Building key={i} b={b} y={y} detail />
+      ))}
+      <path d={`M0,${y} L${W},${y}`} stroke={ink.outline} strokeWidth={7} />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/Placeholder.tsx src/episodes/ep02/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/Placeholder.tsx	2026-12-07 12:54:47
@@ -0,0 +1,23 @@
+import React from "react";
+import { Paper } from "../../../../kit/Paper";
+import { bodyFont, titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { BeatProps } from "../../timeline";
+
+/** Temporary stand-in for a beat that has not been built yet (beats 7-11 until Task 4). */
+export const placeholderBeat = (n: number): React.FC<BeatProps> => {
+  const Placeholder: React.FC<BeatProps> = () => (
+    <Paper>
+      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
+        <text x={475} y={760} textAnchor="middle" fontFamily={titleFont} fontSize={180} fill={ink.brick}>
+          {`BEAT ${n}`}
+        </text>
+        <text x={475} y={850} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={44} letterSpacing={4} fill={ink.outline}>
+          PLACEHOLDER
+        </text>
+      </svg>
+    </Paper>
+  );
+  Placeholder.displayName = `Beat${n}Placeholder`;
+  return Placeholder;
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/Props.tsx src/episodes/ep02/scenes/parts/Props.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/Props.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/Props.tsx	2026-12-07 13:04:04
@@ -0,0 +1,86 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { ink } from "../../../../kit/palette";
+import { bodyFont, titleFont } from "../../../../kit/fonts";
+import { enter } from "../../../ep01/scenes/parts/Backdrop";
+
+/**
+ * A price tag hung on a string from (x, y): the string runs (dx, dy) to the tag's hole and
+ * the tag hangs off to `side`. Pops in at `at` (beat-local) and swings to rest about the
+ * attach point. The tag is about 220 x 80 px at scale 1.
+ */
+export const SwingTag: React.FC<{
+  f: number;
+  at: number;
+  x: number;
+  y: number;
+  dx: number;
+  dy: number;
+  side: "left" | "right";
+  text: string;
+  scale?: number;
+  fill?: string;
+  color?: string;
+  tilt?: number;
+}> = ({ f, at, x, y, dx, dy, side, text, scale = 1, fill = ink.mustard, color = ink.brick, tilt = 0 }) => {
+  if (f < at) return null;
+  const t = f - at;
+  const p = enter(f, at, 10, 200);
+  const swing = Math.sin(t * 0.32) * 18 * Math.exp(-t / 16);
+  const s = interpolate(p, [0, 1], [0.3, 1]) * scale;
+  const k = side === "left" ? 1 : -1;
+  // hole at the origin; the pointed end sits by the hole, the body runs off to `side`
+  const d = `M${32 * k},0 L${-12 * k},-40 L${-188 * k},-40 L${-188 * k},40 L${-12 * k},40 Z`;
+  return (
+    <g transform={`translate(${x},${y}) rotate(${swing}) scale(${s})`}>
+      <path d={`M0,0 L${dx},${dy}`} stroke={ink.outline} strokeWidth={4} />
+      <g transform={`translate(${dx},${dy}) rotate(${tilt})`}>
+        <path d={d} fill={ink.outline} transform="translate(7,8)" />
+        <path d={d} fill={fill} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+        <circle cx={0} cy={0} r={9} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
+        <text x={-100 * k} y={22} textAnchor="middle" fontFamily={titleFont} fontSize={62} fill={color}>
+          {text}
+        </text>
+      </g>
+    </g>
+  );
+};
+
+/** A small Oswald name plate (cream on navy, inked), centred at (x, y). Pops in at `at`. */
+export const NamePlate: React.FC<{ f: number; at: number; x: number; y: number; text: string; size?: number; rotateDeg?: number; fill?: string }> = ({
+  f,
+  at,
+  x,
+  y,
+  text,
+  size = 40,
+  rotateDeg = -3,
+  fill = ink.brick,
+}) => {
+  if (f < at) return null;
+  const p = enter(f, at, 11, 220);
+  const s = interpolate(p, [0, 1], [0.4, 1]);
+  const w = text.length * size * 0.56 + 48;
+  const h = size + 30;
+  return (
+    <g transform={`translate(${x},${y}) rotate(${rotateDeg}) scale(${s})`}>
+      <rect x={-w / 2 + 8} y={-h / 2 + 9} width={w} height={h} rx={10} fill={ink.outline} />
+      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={fill} stroke={ink.outline} strokeWidth={6} />
+      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={2} fill={ink.paper}>
+        {text}
+      </text>
+    </g>
+  );
+};
+
+/** A gold coin with an "F" (franc), centred at (x, y), radius r. */
+export const Coin: React.FC<{ x: number; y: number; r?: number; rotateDeg?: number }> = ({ x, y, r = 30, rotateDeg = 0 }) => (
+  <g transform={`translate(${x},${y}) rotate(${rotateDeg})`}>
+    <circle cx={4} cy={5} r={r} fill={ink.outline} />
+    <circle r={r} fill={ink.mustard} stroke={ink.outline} strokeWidth={Math.max(3, r * 0.16)} />
+    <circle r={r * 0.68} fill="none" stroke={ink.outline} strokeWidth={Math.max(2, r * 0.08)} />
+    <text x={0} y={r * 0.36} textAnchor="middle" fontFamily={titleFont} fontSize={r * 1.0} fill={ink.brick}>
+      F
+    </text>
+  </g>
+);
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/Street.tsx src/episodes/ep02/scenes/parts/Street.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/scenes/parts/Street.tsx	1970-01-01 08:00:00
+++ src/episodes/ep02/scenes/parts/Street.tsx	2026-12-07 13:01:36
@@ -0,0 +1,52 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+import { H, rng, W } from "../../../ep01/scenes/parts/Backdrop";
+
+/** Cobbled pavement from the street line y down to the bottom of the frame. */
+export const Pavement: React.FC<{ y: number; vx?: number; seed?: number; fill?: string }> = ({ y, vx = 475, seed = 9, fill = ink.khaki }) => {
+  const r = rng(seed);
+  const rows: React.ReactNode[] = [];
+  // receding courses of flagstones: rows get taller toward the viewer
+  let yy = y + 18;
+  let k = 0;
+  while (yy < H) {
+    rows.push(<path key={`r${k}`} d={`M0,${yy.toFixed(1)} L${W},${yy.toFixed(1)}`} stroke={ink.outline} strokeWidth={2.5} opacity={0.45} />);
+    yy += 22 + k * k * 4 + k * 10;
+    k++;
+  }
+  // joints fanning out from a vanishing point above the street
+  const vy = y - 420;
+  const shift = r() * 40;
+  for (let i = -14; i <= 14; i++) {
+    const xb = vx + i * 130 + shift;
+    const t0 = (y + 18 - vy) / (H - vy);
+    rows.push(<path key={`j${i}`} d={`M${(vx + (xb - vx) * t0).toFixed(1)},${y + 18} L${xb.toFixed(1)},${H}`} stroke={ink.outline} strokeWidth={2.5} opacity={0.45} />);
+  }
+  return (
+    <g>
+      <rect x={0} y={y} width={W} height={H - y} fill={fill} />
+      <rect x={0} y={y} width={W} height={H - y} fill="url(#ht-navy)" opacity={0.4} />
+      {/* kerb */}
+      <rect x={0} y={y} width={W} height={18} fill={ink.paper} />
+      {rows}
+      <path d={`M0,${y} L${W},${y} M0,${y + 18} L${W},${y + 18}`} stroke={ink.outline} strokeWidth={6} />
+    </g>
+  );
+};
+
+/** A Parisian cast-iron street lamp, foot at (x, y). About 520 px tall at scale 1. */
+export const LampPost: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => {
+  const w = 6 / scale;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <path d="M-34,0 L34,0 L24,-40 L-24,-40 Z" fill={ink.navy} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+      <path d="M-12,-40 L-8,-420 L8,-420 L12,-40 Z" fill={ink.navy2} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+      <path d="M-20,-150 L20,-150 M-16,-300 L16,-300" stroke={ink.outline} strokeWidth={w * 1.4} strokeLinecap="round" />
+      {/* lantern */}
+      <path d="M-30,-420 L30,-420 L40,-500 L-40,-500 Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+      <path d="M0,-420 L0,-500" stroke={ink.outline} strokeWidth={w * 0.6} />
+      <path d="M-50,-500 L50,-500 L0,-540 Z" fill={ink.navy} stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+      <circle cx={0} cy={-548} r={8} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.7} />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/timeline.ts src/episodes/ep02/timeline.ts
--- docs/superpowers/sdd-ep02/snap/base3/src/episodes/ep02/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep02/timeline.ts	2026-12-07 12:54:18
@@ -0,0 +1,130 @@
+import raw from "../../../episodes/ep02-eiffel-tower/timeline.json";
+
+export type Sfx = { file: string; /** Absolute composition frame. */ atFrame: number };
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
+};
+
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
+/** Beat-local frame of the first sfx in beat n whose file name contains `name` (e.g. "stamp"). */
+export const sfxLocal = (n: number, name: string, fallback = 0): number => {
+  const b = beat(n);
+  const s = b.sfx.find((x) => x.file.includes(name));
+  return s ? s.atFrame - b.startFrame : fallback;
+};
+
+/** Beat-local frame where the voice clip starts. */
+export const voLocal = (n: number) => beat(n).voStartFrame - beat(n).startFrame;
+
+/**
+ * Voiced segments of each voice clip, in seconds from the clip start, one per caption
+ * phrase (the chunker breaks after , . ? ! … and a closing quote after them).
+ *
+ * Measured with:
+ *   for i in 01 .. 11; do ffmpeg -i public/ep02/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
+ * Beat 10's "This time, | the police heard." pause (0.16 s) needed d=0.12.
+ * Beat 6's 0.18 s breath inside "wanted it | badly." is merged into one segment.
+ *
+ * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
+ * phrase count kept equal to the caption's), or the captions drift off George's pauses
+ * and the scene cues (segLocal) land on the wrong words.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [
+    [0, 1.454], // In 1925,
+    [1.717, 3.687], // a man sold the Eiffel Tower.
+    [4.324, 5.857], // Then he sold it again.
+  ],
+  2: [
+    [0, 1.907], // His name was Victor Lustig.
+    [2.488, 3.536], // He was a con man.
+  ],
+  3: [
+    [0, 2.628], // He read in the paper that the tower was rusting,
+    [2.847, 4.726], // and cost a fortune to repair.
+  ],
+  4: [
+    [0, 2.27], // So he forged some government papers,
+    [2.458, 5.559], // and invited scrap metal dealers to a fancy hotel.
+  ],
+  5: [
+    [0, 2.178], // "Paris is selling the tower for scrap,"
+    [2.553, 3.104], // he told them.
+    [3.531, 5.607], // "Seven thousand tons of iron.
+    [6.087, 6.841], // Top secret."
+  ],
+  6: [
+    [0, 0.691], // One dealer,
+    [0.937, 1.851], // André Poisson,
+    [2.115, 3.281], // wanted it badly. (0.18 s breath at 2.58 s inside)
+    [3.834, 5.555], // But his wife was suspicious.
+  ],
+  7: [
+    [0, 2.86], // So Lustig confessed he was a crooked official…
+    [3.165, 4.447], // and asked for a bribe.
+    [4.991, 6.336], // Now they believed him.
+  ],
+  8: [
+    [0, 1.545], // Poisson paid for the tower,
+    [1.885, 2.776], // plus the bribe.
+    [3.283, 5.908], // And Lustig caught the next train out of town.
+  ],
+  9: [[0, 2.722]], // Poisson was too embarrassed to tell the police.
+  10: [
+    [0, 1.491], // So Lustig came back,
+    [1.727, 3.158], // and tried to sell it again.
+    [3.747, 4.377], // This time,
+    [4.537, 5.36], // the police heard.
+    [5.91, 7.074], // He escaped anyway.
+  ],
+  11: [
+    [0, 0.952], // The Eiffel Tower?
+    [1.444, 2.378], // Still standing.
+    [2.772, 4.132], // Still not for sale.
+  ],
+};
+
+/** Beat-local frame where voiced segment i of beat n starts. */
+export const segLocal = (n: number, i: number): number => {
+  const segs = VO_SEGMENTS[n];
+  const s = segs?.[Math.min(i, segs.length - 1)];
+  return voLocal(n) + Math.round((s ? s[0] : 0) * timeline.fps);
+};
+
+/** Beat-local frame where voiced segment i of beat n ends. */
+export const segEndLocal = (n: number, i: number): number => {
+  const segs = VO_SEGMENTS[n];
+  const s = segs?.[Math.min(i, segs.length - 1)];
+  return voLocal(n) + Math.round((s ? s[1] : 0) * timeline.fps);
+};
+
+export type BeatProps = {
+  /** Beat-local frame (0 = first frame of this beat). */
+  beatFrame: number;
+  durationInFrames: number;
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base3/src/kit/Captions.tsx src/kit/Captions.tsx
--- docs/superpowers/sdd-ep02/snap/base3/src/kit/Captions.tsx	2026-12-07 12:51:41
+++ src/kit/Captions.tsx	2026-12-07 12:54:29
@@ -21,7 +21,8 @@
 type Chunk = { words: string[]; start: number; end: number };
 
 const weight = (w: string) => w.replace(/[^A-Za-z0-9']/g, "").length + 2;
-const endsPhrase = (w: string) => /[.,?!…]$/.test(w);
+/** A phrase ends on , . ? ! … even when a closing quote or bracket follows it (`scrap,"`). */
+const endsPhrase = (w: string) => /[.,?!…]["'”’)]*$/.test(w);
 
 /** Spread words over [a, b) by length weight. */
 const spread = (words: string[], a: number, b: number): TimedWord[] => {
@@ -128,6 +129,9 @@
   return chunks.filter((c) => c.end > c.start);
 };
 
+/** Typographic quotes for display: a leading " opens (“), a trailing " closes (”). */
+const curlyQuotes = (w: string) => w.replace(/^"/, "\u201c").replace(/"(?=[^A-Za-z0-9]*$)/, "\u201d");
+
 /** Bottom edge of the caption plate (screen px). Shorts UI starts at 1498. */
 export const CAPTION_BOTTOM = 1470;
 const CENTER_X = 475; // centred between the left frame and the right 12% zone (x 950)
@@ -197,7 +201,7 @@
         >
           {chunk.words.map((w, i) => (
             <span key={i} style={{ color: /\d/.test(w) ? ink.mustard : ink.paper }}>
-              {w}
+              {curlyQuotes(w)}
               {i < chunk.words.length - 1 ? " " : ""}
             </span>
           ))}
--- docs/superpowers/sdd-ep02/snap/base3/package.json	2026-12-07 12:51:41
+++ package.json	2026-12-07 12:54:42
@@ -11,6 +11,7 @@
     "still:cast": "remotion still src/index.ts CastSheet docs/screenshots/cast-sheet.png",
     "still:cast02": "remotion still src/index.ts CastSheetEp02 docs/screenshots/cast-sheet-ep02.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
+    "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-great-emu-war.mp4 --codec=h264"
   },
   "dependencies": {
```
