```diff
diff --color -ruN docs/superpowers/sdd-ep05/snap/base3/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/Root.tsx	2026-12-07 15:50:50
+++ src/Root.tsx	2026-12-07 15:53:32
@@ -15,6 +15,8 @@
 import { timeline as ep03Timeline } from "./episodes/ep03/timeline";
 import { Ep04 } from "./episodes/ep04/Ep04";
 import { timeline as ep04Timeline } from "./episodes/ep04/timeline";
+import { Ep05 } from "./episodes/ep05/Ep05";
+import { timeline as ep05Timeline } from "./episodes/ep05/timeline";
 
 export const RemotionRoot: React.FC = () => {
   return (
@@ -57,6 +59,14 @@
         fps={ep04Timeline.fps}
         width={ep04Timeline.width}
         height={ep04Timeline.height}
+      />
+      <Composition
+        id="Ep05"
+        component={Ep05}
+        durationInFrames={ep05Timeline.totalFrames}
+        fps={ep05Timeline.fps}
+        width={ep05Timeline.width}
+        height={ep05Timeline.height}
       />
     </>
   );
diff --color -ruN docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/Ep05.tsx src/episodes/ep05/Ep05.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/Ep05.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/Ep05.tsx	2026-12-07 15:53:25
@@ -0,0 +1,115 @@
+import React from "react";
+import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
+import { Captions, CaptionLine } from "../../kit/Captions";
+import { EndCard } from "../../kit/EndCard";
+import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
+import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
+import { Beat01Hook } from "./scenes/Beat01Hook";
+import { Beat02Rivals } from "./scenes/Beat02Rivals";
+import { Beat03Steal } from "./scenes/Beat03Steal";
+import { Beat04Demand } from "./scenes/Beat04Demand";
+import { Beat05Army } from "./scenes/Beat05Army";
+import { Beat06Few } from "./scenes/Beat06Few";
+import { placeholderBeat } from "./scenes/parts/Placeholder";
+
+const SCENES: Record<number, React.FC<BeatProps>> = {
+  1: Beat01Hook,
+  2: Beat02Rivals,
+  3: Beat03Steal,
+  4: Beat04Demand,
+  5: Beat05Army,
+  6: Beat06Few,
+  7: placeholderBeat(7),
+  8: placeholderBeat(8),
+  9: placeholderBeat(9),
+  10: placeholderBeat(10),
+  11: placeholderBeat(11),
+};
+
+const SFX_VOLUME = 0.6;
+/**
+ * Ambient beds play quieter than the one-shots and never run past the end of their beat:
+ * the army march sits under George in beat 5, the distant battle under beat 7.
+ */
+const AMBIENT_VOLUME: Record<string, number> = { army: 0.7, clash: 0.5 };
+/**
+ * One-shots that would run past their beat: capped at the beat's end and faded out over the
+ * last FADE frames (the beat 7 cheer starts 14 frames before beat 8 and is 2.5 s long).
+ */
+const CAPPED_ONESHOTS = ["cheer"];
+const FADE = 10;
+const keyOf = (file: string, keys: string[]) => keys.find((k) => file.includes(`/${k}.`));
+
+/** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
+const SceneHost: React.FC<{ Scene: React.FC<BeatProps>; durationInFrames: number }> = ({ Scene, durationInFrames }) => {
+  const frame = useCurrentFrame();
+  return <Scene beatFrame={frame} durationInFrames={durationInFrames} />;
+};
+
+/** End (exclusive, absolute) of the beat or end card that contains frame `at`. */
+const sectionEnd = (at: number) => {
+  const b = timeline.beats.find((x) => at >= x.startFrame && at < x.startFrame + x.durationInFrames);
+  return b ? b.startFrame + b.durationInFrames : timeline.totalFrames;
+};
+
+const SfxClip: React.FC<{ s: Sfx }> = ({ s }) => {
+  const amb = keyOf(s.file, Object.keys(AMBIENT_VOLUME));
+  const capped = keyOf(s.file, CAPPED_ONESHOTS);
+  const len = sectionEnd(s.atFrame) - s.atFrame;
+  if (capped) {
+    const fade = Math.min(FADE, len);
+    return (
+      <Sequence from={s.atFrame} durationInFrames={len} layout="none">
+        <Audio
+          src={staticFile(s.file)}
+          volume={(f) => SFX_VOLUME * Math.max(0, Math.min(1, (len - f) / fade))}
+        />
+      </Sequence>
+    );
+  }
+  return (
+    <Sequence from={s.atFrame} durationInFrames={amb ? len : undefined} layout="none">
+      <Audio src={staticFile(s.file)} volume={amb ? AMBIENT_VOLUME[amb] : SFX_VOLUME} />
+    </Sequence>
+  );
+};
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
+/** Weird History Ep 5, "The War of the Bucket": one scene per timeline beat, voice, sfx, captions. */
+export const Ep05: React.FC = () => {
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
diff --color -ruN docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat01Hook.tsx src/episodes/ep05/scenes/Beat01Hook.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat01Hook.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat01Hook.tsx	2026-12-07 15:54:29
@@ -0,0 +1,65 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { TitleCard } from "../../../kit/TitleCard";
+import { ink } from "../../../kit/palette";
+import { Bucket, BUCKET_HANDLE_TOP } from "../../../kit/figures/Bucket";
+import { Ghirlandina, TwoTowers } from "../../../kit/figures/ItalianCities";
+import { BeatProps, ramp, segLocal, sfxLocal } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { CreakTicks, Hills, Plain } from "./parts/Italy";
+
+const GROUND = 1310;
+const PIVOT: [number, number] = [490, -80];
+const BASE_Y = 1215; // bucket base at rest
+const B_S = 1.25;
+
+/**
+ * Beat 1, the hook: "TWO CITIES WENT TO WAR OVER... / A BUCKET" slams in over a navy sunburst.
+ * Below, Modena's Ghirlandina and Bologna's Two Towers stand at either edge of the plain, and a
+ * wooden bucket swings between them on a long rope from above. On the creak it lurches into a
+ * bigger swing; on "Over a bucket." it pops.
+ */
+export const Beat01Hook: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const slam = sfxLocal(1, "slam", 2);
+  const creak = sfxLocal(1, "creak", 100);
+  const over = segLocal(1, 2); // "Over a bucket."
+  const shake = jolt(f, slam + 9, 16, 12);
+  const rise = interpolate(enter(f, 0, 14, 110), [0, 1], [320, 0]);
+  // pendulum: a gentle swing, kicked into a bigger one on the creak, decaying after
+  const kick = f >= creak ? Math.exp(-(f - creak) / 50) : 0;
+  const amp = 0.2 + 0.32 * kick;
+  const swing = amp * Math.sin((f - 4) / 13);
+  const pop = 1 + 0.1 * Math.max(0, Math.sin(Math.min(1, ramp(f, over - 2, over + 10)) * Math.PI));
+  const s = B_S * pop;
+  // rope from the pivot down to the handle apex (local units of the bucket)
+  const ropeLocal = (BASE_Y - PIVOT[1]) / s - BUCKET_HANDLE_TOP;
+  // the bucket's base, for a rope whose top stays fixed at PIVOT
+  const baseY = PIVOT[1] + (ropeLocal + BUCKET_HANDLE_TOP) * s;
+  const angle = (swing * 24 * Math.PI) / 180;
+  const apexDist = ropeLocal * s;
+  const apex: [number, number] = [PIVOT[0] - Math.sin(angle) * apexDist, PIVOT[1] + Math.cos(angle) * apexDist];
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[490, 1000]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={490} cy={1010} rays={28} color={ink.navy2} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-paper)" opacity={0.2} />
+          <g transform={`translate(0,${rise})`}>
+            <Hills y={GROUND} seed={5} amp={40} />
+            <Ghirlandina x={120} y={GROUND + 10} scale={0.66} />
+            <TwoTowers x={905} y={GROUND + 10} scale={0.62} facing="left" />
+            <Plain y={GROUND} seed={8} />
+          </g>
+          <Bucket x={PIVOT[0]} y={baseY} scale={s} ropeLength={ropeLocal} swing={swing} />
+          <CreakTicks x={apex[0]} y={apex[1] + 40} t={ramp(f, creak, creak + 22)} r={90} />
+        </Layer>
+      </PushIn>
+      <TitleCard ribbon="TWO CITIES WENT TO WAR OVER..." big="A BUCKET" enterFrame={slam} y={290} />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat02Rivals.tsx src/episodes/ep05/scenes/Beat02Rivals.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat02Rivals.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat02Rivals.tsx	2026-12-07 16:00:15
@@ -0,0 +1,84 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
+import { Ghirlandina, TwoTowers } from "../../../kit/figures/ItalianCities";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { CityName, Plain } from "./parts/Italy";
+import { Divider, GlareBeams, InkedStamp } from "./parts/Rivals";
+
+const GROUND = 1290;
+const MID = 540;
+const S_SCALE = 0.95;
+
+/**
+ * Beat 2: split screen. Left, Modena in mustard and navy under the Ghirlandina; right, Bologna in
+ * brick and paper under the Two Towers. A soldier of each city glares across the jagged dividing
+ * line; on "And they could not stand each other." they lean in and the glares crackle at the seam.
+ * "1325 · NORTHERN ITALY" stamps in on the stamp sfx.
+ */
+export const Beat02Rivals: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(2, "stamp", 12);
+  const hate = segLocal(2, 1); // "And they could not stand each other."
+  const inL = enter(f, 0, 14, 120);
+  const inR = enter(f, 4, 14, 120);
+  const lx = interpolate(inL, [0, 1], [-560, 0]);
+  const rx = interpolate(inR, [0, 1], [560, 0]);
+  const lean = smooth(ramp(f, hate - 4, hate + 12));
+  const glare = ramp(f, hate + 4, hate + 14);
+  const step = 16 * lean; // each soldier edges toward the line
+  // a hot little tremble once they square up
+  const tremble = lean > 0.9 ? Math.sin(f * 2.3) * 2.5 : 0;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[MID, 1000]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <defs>
+            <clipPath id="ep05-b2-left">
+              <path d={`M-10,0 L${MID + 30},0 L${MID - 20},640 L${MID + 30},1180 L${MID - 30},1920 L-10,1920Z`} />
+            </clipPath>
+            <clipPath id="ep05-b2-right">
+              <path d={`M1090,0 L${MID + 30},0 L${MID - 20},640 L${MID + 30},1180 L${MID - 30},1920 L1090,1920Z`} />
+            </clipPath>
+          </defs>
+          {/* Modena: navy sky, mustard halftone sun-glow, the Ghirlandina */}
+          <g transform={`translate(${lx},0)`} clipPath="url(#ep05-b2-left)">
+            <rect x={-10} y={0} width={MID + 60} height={GROUND} fill={ink.navy} />
+            <circle cx={260} cy={760} r={420} fill="url(#ht-mustard)" opacity={0.45} />
+            <Ghirlandina x={150} y={GROUND + 10} scale={0.9} />
+            <Plain y={GROUND} seed={3} fill={ink.mustard} />
+          </g>
+          {/* Bologna: paper sky with a brick halftone glow, the Two Towers */}
+          <g transform={`translate(${rx},0)`} clipPath="url(#ep05-b2-right)">
+            <rect x={MID - 40} y={0} width={600} height={GROUND} fill={ink.paper} />
+            <circle cx={820} cy={760} r={420} fill="url(#ht-brick)" opacity={0.4} />
+            <TwoTowers x={880} y={GROUND + 10} scale={0.92} facing="left" />
+            <Plain y={GROUND} seed={6} fill={ink.brick} />
+          </g>
+          <Divider mid={MID} />
+          <g transform={`translate(${lx},0)`}>
+            <ItalianSoldier x={300 + step + tremble} y={GROUND + 40} scale={S_SCALE} city="modena" pose="stand" expression="glum" banner variant={0} />
+          </g>
+          <g transform={`translate(${rx},0)`}>
+            <ItalianSoldier x={790 - step - tremble} y={GROUND + 40} scale={S_SCALE} city="bologna" pose="stand" facing="left" expression="glum" banner variant={2} />
+          </g>
+          <GlareBeams x0={300 + step + 40} x1={790 - step - 40} y={GROUND + 40 - 236 * S_SCALE} t={glare} f={f} />
+          <g transform={`translate(${lx},0)`}>
+            <CityName x={265} y={560} text="MODENA" fill={ink.mustard} size={104} rotateDeg={-4} />
+          </g>
+          <g transform={`translate(${rx},0)`}>
+            <CityName x={735} y={560} text="BOLOGNA" fill={ink.brick} size={100} rotateDeg={4} />
+          </g>
+        </Layer>
+      </PushIn>
+      <Layer>
+        <InkedStamp f={f} at={stampAt} text="1325 · NORTHERN ITALY" x={475} y={280} color={ink.brick} size={56} rotateDeg={-3} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat03Steal.tsx src/episodes/ep05/scenes/Beat03Steal.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat03Steal.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat03Steal.tsx	2026-12-07 16:00:15
@@ -0,0 +1,111 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { CARRY_BUCKET, CARRY_BUCKET_SCALE, ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
+import { Bucket, Well, WELL_BUCKET, WELL_BUCKET_SCALE } from "../../../kit/figures/Bucket";
+import { CityWall } from "../../../kit/figures/ItalianCities";
+import { BeatProps, ramp, sfxLocal, smooth } from "../timeline";
+import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Cobbles } from "../../ep03/scenes/parts/Town";
+import { CreakTicks, NightSky, Swoosh } from "./parts/Italy";
+
+const HORIZON = 1180;
+const GROUND = 1300;
+const WELL_X = 790;
+const WELL_S = 0.85;
+const S = 0.78; // close enough for the sneaky faces to read
+const ARRIVE = 112; // the lead soldier reaches the well
+const LEAD_STOP = 650;
+const GAP = 175;
+const ZOOM = 1.14;
+const ZOOM_O: [number, number] = [560, GROUND];
+
+/** Lead soldier's x: tiptoes in from off-left, waits at the well, then sneaks back off left. */
+const leadX = (f: number, grab: number) => {
+  if (f < ARRIVE) return interpolate(f, [6, ARRIVE], [-140, LEAD_STOP], { extrapolateLeft: "clamp" });
+  if (f < grab + 12) return LEAD_STOP;
+  return LEAD_STOP - (f - grab - 12) * 7.5;
+};
+
+/**
+ * Beat 3, night: two Modenese soldiers tiptoe along Bologna's moonlit wall to the town well. The
+ * lead one waits by the well; on the creak the bucket is unhooked and swung up overhead, and the
+ * pair sneak back the way they came with it held high. The empty hook swings behind them.
+ */
+export const Beat03Steal: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const grab = sfxLocal(3, "creak", 148);
+  const taken = f >= grab;
+  const lx = leadX(f, grab);
+  const turned = f >= grab + 12;
+  // the second soldier: follows behind, stops, then turns and leads the getaway
+  const fx =
+    f < ARRIVE + 4
+      ? interpolate(f, [0, ARRIVE + 4], [-140 - GAP, LEAD_STOP - GAP], { extrapolateLeft: "clamp" })
+      : f < grab + 4
+        ? LEAD_STOP - GAP
+        : LEAD_STOP - GAP - (f - grab - 4) * 7.5;
+  const followerLeft = f >= grab + 4;
+  // bucket flight from the hook to over the lead's head
+  const flight = smooth(ramp(f, grab, grab + 8));
+  const hook: [number, number] = [WELL_X + WELL_BUCKET[0] * WELL_S, GROUND + WELL_BUCKET[1] * WELL_S];
+  const carry: [number, number] = [LEAD_STOP + CARRY_BUCKET[0] * S, GROUND + CARRY_BUCKET[1] * S];
+  const bx = interpolate(flight, [0, 1], [hook[0], carry[0]]);
+  const by = interpolate(flight, [0, 1], [hook[1], carry[1]]) - Math.sin(flight * Math.PI) * 50;
+  const bs = interpolate(flight, [0, 1], [WELL_BUCKET_SCALE * WELL_S, CARRY_BUCKET_SCALE * S]);
+  const inFlight = taken && f < grab + 8;
+  const hookSwing = taken ? Math.sin((f - grab) / 4) * Math.exp(-(f - grab) / 30) * 0.9 : 0;
+  // frozen mid-tiptoe while he waits at the well, then the bucket goes up overhead
+const leadPose = taken && !inFlight ? "carryBucket" : "tiptoe";
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[620, 1100]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <NightSky horizon={HORIZON} moon={[230, 430]} moonR={105} twinkle={f} />
+          <g transform={`translate(${ZOOM_O[0]},${ZOOM_O[1]}) scale(${ZOOM}) translate(${-ZOOM_O[0]},${-ZOOM_O[1]})`}>
+          <CityWall x={250} y={GROUND - 40} scale={0.82} width={2300} gate open={1} />
+          {/* moonlit night wash over the wall */}
+          <rect x={0} y={760} width={1080} height={GROUND - 760} fill={ink.navy} opacity={0.42} />
+          <Cobbles y={GROUND - 40} seed={31} fill={ink.navy2} />
+          <rect x={0} y={GROUND - 40} width={1080} height={700} fill={ink.navy} opacity={0.25} />
+          <Well x={WELL_X} y={GROUND} scale={WELL_S} hasBucket={!taken} swing={hookSwing} />
+          <CreakTicks x={hook[0]} y={hook[1] - 70} t={ramp(f, grab - 4, grab + 18)} r={80} />
+          {/* the follower */}
+          <ItalianSoldier
+            x={fx}
+            y={GROUND + 30}
+            scale={S}
+            city="modena"
+            pose="tiptoe"
+            phase={f < ARRIVE + 4 || followerLeft ? (f / 30 + 0.5) % 1 : ((ARRIVE + 4) / 30 + 0.5) % 1}
+            facing={followerLeft ? "left" : "right"}
+            expression="sneaky"
+            variant={2}
+          />
+          {/* the lead */}
+          <ItalianSoldier
+            x={lx}
+            y={GROUND + 20}
+            scale={S}
+            city="modena"
+            pose={leadPose}
+            phase={f < ARRIVE || turned ? (f / 30) % 1 : (ARRIVE / 30) % 1}
+            facing={turned ? "left" : "right"}
+            expression="sneaky"
+            variant={0}
+          />
+          {inFlight && (
+            <g>
+              <Swoosh x={bx + 50} y={by - 40} dir={1} opacity={0.9} />
+              <Bucket x={bx} y={by} scale={bs} swing={-0.4 * Math.sin(flight * Math.PI)} />
+            </g>
+          )}
+          </g>
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat04Demand.tsx src/episodes/ep05/scenes/Beat04Demand.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat04Demand.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat04Demand.tsx	2026-12-07 16:00:15
@@ -0,0 +1,72 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { HERALD_SCROLL, ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
+import { BeatProps, segLocal, sfxLocal } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Plain } from "./parts/Italy";
+import { InkedStamp } from "./parts/Rivals";
+
+const GROUND = 1330;
+const H_X = 690;
+const H_S = 2.5;
+const LINES = ["RETURN", "OUR", "BUCKET"];
+
+/**
+ * Beat 4: a big Bologna herald holds up his scroll, its demand lettering itself in word by word on
+ * "Bologna demanded it back." — RETURN / OUR / BUCKET. On "Modena said no." a small Modenese
+ * soldier pops up, arms proud, and a mustard "NO." stamp slams across the scroll on the stamp sfx.
+ * The herald's face falls.
+ */
+export const Beat04Demand: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const stampAt = sfxLocal(4, "stamp", 127);
+  const demand = segLocal(4, 1); // "Bologna demanded it back."
+  const no = segLocal(4, 2); // "Modena said no."
+  const hIn = enter(f, 0, 13, 120);
+  const hy = interpolate(hIn, [0, 1], [700, 0]);
+  const shown = LINES.filter((_, i) => f >= demand + 2 + i * 13).length;
+  const mIn = enter(f, no - 6, 10, 170);
+  const my = interpolate(mIn, [0, 1], [420, 0]);
+  const shake = jolt(f, stampAt, 16, 12);
+  // scroll centre on screen (the herald faces left, so the scroll sits on his left)
+  const sx = H_X - (HERALD_SCROLL.x + HERALD_SCROLL.width / 2) * H_S;
+  const sy = GROUND + (HERALD_SCROLL.y + HERALD_SCROLL.height / 2) * H_S;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[sx, sy]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <Sunburst cx={sx} cy={sy} rays={26} color={ink.brick} altColor={ink.paper} rotateDeg={raysDeg(f)} />
+          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} opacity={0.55} />
+          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-brick)" opacity={0.18} />
+          <Plain y={GROUND - 10} seed={12} />
+          <g transform={`translate(0,${hy})`}>
+            <ItalianSoldier
+              x={H_X}
+              y={GROUND + 40}
+              scale={H_S}
+              city="bologna"
+              pose="herald"
+              facing="left"
+              expression={f >= stampAt + 4 ? "glum" : "proud"}
+              variant={1}
+              scrollText={shown > 0 ? LINES.slice(0, shown) : [" "]}
+            />
+          </g>
+          {mIn > 0.01 && (
+            <g transform={`translate(0,${my})`}>
+              <ItalianSoldier x={130} y={GROUND + 60} scale={1.1} city="modena" pose="stand" facing="right" expression="proud" variant={0} />
+            </g>
+          )}
+        </Layer>
+      </PushIn>
+      <Layer>
+        <InkedStamp f={f} at={stampAt} text="NO." x={sx} y={sy + 10} color={ink.mustard} size={200} rotateDeg={-14} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat05Army.tsx src/episodes/ep05/scenes/Beat05Army.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat05Army.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat05Army.tsx	2026-12-07 15:58:15
@@ -0,0 +1,92 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
+import { TwoTowers } from "../../../kit/figures/ItalianCities";
+import { BeatProps, segLocal } from "../timeline";
+import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { DaySky } from "../../ep03/scenes/parts/Town";
+import { DustHaze, Hills, Plain, SpearForest } from "./parts/Italy";
+import { InkedStamp } from "./parts/Rivals";
+
+const HORIZON = 780;
+/** Marching rows, far to near: [ground y, scale, spacing factor, phase seed]. */
+const ROWS: [number, number, number][] = [
+  [840, 0.2, 0.5],
+  [905, 0.24, 0],
+  [960, 0.29, 0.3],
+  [1030, 0.35, 0.6],
+  [1115, 0.42, 0.15],
+  [1215, 0.5, 0.45],
+  [1335, 0.6, 0.8],
+];
+/** px per frame at scale 1 (rows nearer the camera slide faster: parallax). */
+const SPEED = 4.2;
+
+/** Deterministic per-soldier variety. */
+const hash = (a: number, b: number) => {
+  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
+  return x - Math.floor(x);
+};
+
+/**
+ * Beat 5: Bologna's army marches left to right across the plain in row after row, the far rows
+ * shrinking into a forest of spears and brick-cross banners that runs to the horizon and past both
+ * edges of the frame — no end in sight. The Two Towers stand far off where they came from.
+ * "~30,000?" stamps in on "Some say thirty thousand men."
+ */
+export const Beat05Army: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const tagAt = segLocal(5, 1) + 4; // "Some say thirty thousand men."
+  const bob = Math.abs(Math.sin(f / 4)) * 2.5; // the ground thumps under the march
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]} shake={[0, bob]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <DaySky horizon={HORIZON + 10} />
+          <TwoTowers x={150} y={HORIZON + 4} scale={0.36} />
+          <DustHaze y={HORIZON} f={f} />
+          <Hills y={HORIZON} seed={21} amp={30} />
+          <Plain y={HORIZON} seed={14} />
+          {/* the far host, too far to count: three bands of spear forest */}
+          <SpearForest y={HORIZON + 8} rows={2} scroll={f * SPEED * 0.1} seed={2} />
+          <SpearForest y={HORIZON + 30} rows={2} scroll={f * SPEED * 0.14} seed={5} />
+          <SpearForest y={HORIZON + 52} rows={2} scroll={f * SPEED * 0.18} seed={8} />
+          {ROWS.map(([gy, s, ph], r) => {
+            const gap = 175 * s;
+            const off = (f * SPEED * s + ph * gap) % gap;
+            const n = Math.ceil((1080 + 2 * gap) / gap) + 1;
+            return (
+              <g key={r}>
+                {Array.from({ length: n }).map((_, i) => {
+                  const x = -gap * 1.5 + i * gap + off;
+                  const h = hash(r, i);
+                  const k = i % 4 === 1;
+                  return (
+                    <ItalianSoldier
+                      key={i}
+                      x={x}
+                      y={gy + (h - 0.5) * 8 * s}
+                      scale={s * (0.96 + h * 0.08)}
+                      city="bologna"
+                      pose="march"
+                      phase={(f / 24 + h) % 1}
+                      expression="proud"
+                      banner={k}
+                      variant={(Math.floor(h * 3) % 3) as 0 | 1 | 2}
+                    />
+                  );
+                })}
+              </g>
+            );
+          })}
+        </Layer>
+      </PushIn>
+      <Layer>
+        <InkedStamp f={f} at={tagAt} text="~30,000?" x={475} y={330} color={ink.brick} size={110} rotateDeg={-4} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat06Few.tsx src/episodes/ep05/scenes/Beat06Few.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/Beat06Few.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat06Few.tsx	2026-12-07 16:01:55
@@ -0,0 +1,70 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
+import { Ghirlandina } from "../../../kit/figures/ItalianCities";
+import { BeatProps, ramp, smooth } from "../timeline";
+import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { DaySky } from "../../ep03/scenes/parts/Town";
+import { Hills, Plain, SpearForest } from "./parts/Italy";
+
+const HORIZON = 840;
+const GROUND = 1300;
+const S = 0.74;
+/** The thin Modena line: [x, pose, variant, tremble phase]. The bucket goes up in the middle like a standard. */
+const LINE: [number, "stand" | "carryBucket", 0 | 1 | 2, number][] = [
+  [110, "stand", 1, 0.0],
+  [285, "stand", 2, 1.3],
+  [470, "carryBucket", 0, 2.1],
+  [655, "stand", 1, 0.7],
+];
+
+/**
+ * Beat 6: a much smaller Modena line, four nervous soldiers in mustard and navy, one holding the
+ * stolen bucket aloft like a standard. Behind them the Ghirlandina; across the plain, on the far
+ * horizon at right, Bologna's endless host glitters. Their knees knock. The camera eases back to
+ * show how few they are.
+ */
+export const Beat06Few: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const pull = smooth(ramp(f, 0, durationInFrames));
+  const s = interpolate(pull, [0, 1], [1.26, 1.12]);
+  return (
+    <Paper>
+      <PushIn frame={0} duration={durationInFrames} origin={[475, 1200]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <g transform={`translate(420,1290) scale(${s}) translate(-420,-1290)`}>
+            <DaySky horizon={HORIZON + 10} />
+            <Ghirlandina x={150} y={HORIZON + 8} scale={0.52} />
+            <Hills y={HORIZON} seed={33} amp={26} />
+            <Plain y={HORIZON} seed={19} />
+            {/* the far Bologna host on the right horizon */}
+            <g transform={`translate(0,${HORIZON}) scale(2) translate(0,${-HORIZON})`}>
+              <SpearForest y={HORIZON + 4} x0={300} x1={600} rows={4} scroll={f * 0.3} seed={11} />
+            </g>
+            {LINE.map(([x, pose, variant, ph], i) => {
+              const tremble = Math.sin(f * 2.6 + ph * 3) * 3;
+              return (
+                <ItalianSoldier
+                  key={i}
+                  x={x + tremble}
+                  y={GROUND + (i % 2) * 14}
+                  scale={S}
+                  city="modena"
+                  pose={pose}
+                  phase={pose === "carryBucket" ? 0.25 : 0}
+                  facing="right"
+                  expression="nervous"
+                  variant={variant}
+                  banner={i === 0}
+                />
+              );
+            })}
+          </g>
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/parts/Italy.tsx src/episodes/ep05/scenes/parts/Italy.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/parts/Italy.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/parts/Italy.tsx	2026-12-07 15:58:15
@@ -0,0 +1,194 @@
+import React from "react";
+import { titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { rng, W, H } from "../../../ep01/scenes/parts/Backdrop";
+
+/** Rolling khaki Emilian plain from `y` down, with a few darker furrow strokes. */
+export const Plain: React.FC<{ y: number; seed?: number; fill?: string }> = ({ y, seed = 4, fill = ink.khaki }) => {
+  const r = rng(seed);
+  const strokes: React.ReactNode[] = [];
+  for (let i = 0; i < 26; i++) {
+    const t = Math.pow(r(), 1.4);
+    const yy = y + 20 + t * (H - y);
+    const x = r() * W;
+    const len = 30 + t * 140;
+    strokes.push(<path key={i} d={`M${x - len / 2},${yy} L${x + len / 2},${yy}`} stroke={ink.outline} strokeWidth={2 + t * 3} opacity={0.35} strokeLinecap="round" />);
+  }
+  return (
+    <g>
+      <rect x={0} y={y} width={W} height={H - y} fill={fill} />
+      <rect x={0} y={y} width={W} height={H - y} fill="url(#ht-navy)" opacity={0.16} />
+      {strokes}
+      <path d={`M0,${y} L${W},${y}`} stroke={ink.outline} strokeWidth={6} />
+    </g>
+  );
+};
+
+/** Low rolling hills on a horizon (one inked silhouette). */
+export const Hills: React.FC<{ y: number; seed?: number; amp?: number; fill?: string; opacity?: number }> = ({ y, seed = 9, amp = 60, fill = ink.khaki, opacity = 1 }) => {
+  const r = rng(seed);
+  let d = `M-40,${y + 30} L-40,${y - 10}`;
+  for (let x = -40; x < W + 80; ) {
+    const w = 180 + r() * 220;
+    const h = 15 + r() * amp;
+    d += ` Q${x + w / 2},${y - h * 2} ${x + w},${y - 6 + r() * 10}`;
+    x += w;
+  }
+  d += ` L${W + 80},${y + 30}Z`;
+  return (
+    <g opacity={opacity}>
+      <path d={d} fill={fill} />
+      <path d={d} fill="url(#ht-navy)" opacity={0.3} />
+      <path d={d} fill="none" stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+    </g>
+  );
+};
+
+/** Night: deep navy sky, halftone glow toward the horizon, paper stars and a mustard moon. */
+export const NightSky: React.FC<{ horizon: number; moon: [number, number]; moonR?: number; twinkle?: number }> = ({ horizon, moon, moonR = 110, twinkle = 0 }) => {
+  const r = rng(17);
+  const stars: React.ReactNode[] = [];
+  for (let i = 0; i < 46; i++) {
+    const x = r() * W;
+    const y = 40 + r() * (horizon - 260);
+    const s = 3 + r() * 6;
+    const tw = 0.55 + 0.45 * Math.abs(Math.sin(twinkle / 9 + i * 1.7));
+    if (Math.hypot(x - moon[0], y - moon[1]) < moonR + 30) continue;
+    stars.push(
+      <path
+        key={i}
+        d={`M${x},${y - s} L${x + s * 0.3},${y - s * 0.3} L${x + s},${y} L${x + s * 0.3},${y + s * 0.3} L${x},${y + s} L${x - s * 0.3},${y + s * 0.3} L${x - s},${y} L${x - s * 0.3},${y - s * 0.3}Z`}
+        fill={ink.paper}
+        opacity={tw}
+      />,
+    );
+  }
+  const [mx, my] = moon;
+  return (
+    <g>
+      <rect x={0} y={0} width={W} height={horizon + 4} fill={ink.navy} />
+      <rect x={0} y={horizon - 420} width={W} height={420} fill={ink.navy2} opacity={0.7} />
+      <rect x={0} y={horizon - 220} width={W} height={220} fill="url(#ht-paper)" opacity={0.18} />
+      {stars}
+      {/* moon glow rings, then the moon */}
+      <circle cx={mx} cy={my} r={moonR * 1.9} fill={ink.navy2} opacity={0.8} />
+      <circle cx={mx} cy={my} r={moonR * 1.45} fill="url(#ht-paper)" opacity={0.22} />
+      <circle cx={mx + 8} cy={my + 7} r={moonR} fill={ink.outline} opacity={0.85} />
+      <circle cx={mx} cy={my} r={moonR} fill={ink.mustard} />
+      <circle cx={mx} cy={my} r={moonR} fill="url(#ht-paper)" opacity={0.35} />
+      <circle cx={mx - moonR * 0.3} cy={my - moonR * 0.2} r={moonR * 0.18} fill={ink.khaki} opacity={0.55} />
+      <circle cx={mx + moonR * 0.35} cy={my + moonR * 0.3} r={moonR * 0.12} fill={ink.khaki} opacity={0.55} />
+      <circle cx={mx + moonR * 0.1} cy={my - moonR * 0.5} r={moonR * 0.08} fill={ink.khaki} opacity={0.55} />
+      <circle cx={mx} cy={my} r={moonR} fill="none" stroke={ink.outline} strokeWidth={7} />
+    </g>
+  );
+};
+
+/**
+ * A far-off army as a forest of spears and banners on the horizon: rows of tiny inked heads with
+ * spear strokes, brick-cross flags dotted through. `scroll` slides it sideways (marching).
+ */
+export const SpearForest: React.FC<{ y: number; x0?: number; x1?: number; rows?: number; scroll?: number; seed?: number; color?: string; flag?: "bologna" | "modena" }> = ({
+  y,
+  x0 = -40,
+  x1 = W + 40,
+  rows = 3,
+  scroll = 0,
+  seed = 3,
+  color = ink.brick,
+  flag = "bologna",
+}) => {
+  const r = rng(seed);
+  const out: React.ReactNode[] = [];
+  for (let row = 0; row < rows; row++) {
+    const s = 0.55 + row * 0.25; // nearer rows a little bigger
+    const gap = 15 * s;
+    const yy = y + row * 16 * s;
+    const off = (((scroll * s) % gap) + gap) % gap;
+    for (let x = x0 - gap + off; x < x1; x += gap) {
+      const h = (34 + r() * 10) * s;
+      const lean = 6 * s;
+      out.push(
+        <g key={`${row}-${x.toFixed(1)}`}>
+          <path d={`M${x},${yy} L${x + lean},${yy - h}`} stroke={ink.outline} strokeWidth={2.2 * s} />
+          <rect x={x - 4 * s} y={yy - 10 * s} width={8 * s} height={10 * s} fill={color} stroke={ink.outline} strokeWidth={1.4 * s} />
+          <circle cx={x} cy={yy - 13 * s} r={3.6 * s} fill={ink.khaki} stroke={ink.outline} strokeWidth={1.4 * s} />
+        </g>,
+      );
+      if (r() < 0.09) {
+        const fx = x + lean;
+        const fy = yy - h;
+        const fw = 18 * s;
+        const fh = 13 * s;
+        const field = flag === "bologna" ? ink.paper : ink.mustard;
+        out.push(
+          <g key={`f${row}-${x.toFixed(1)}`}>
+            <rect x={fx} y={fy} width={fw} height={fh} fill={field} stroke={ink.outline} strokeWidth={1.5 * s} />
+            {flag === "bologna" ? (
+              <path d={`M${fx + fw / 2},${fy} L${fx + fw / 2},${fy + fh} M${fx},${fy + fh / 2} L${fx + fw},${fy + fh / 2}`} stroke={ink.brick} strokeWidth={3 * s} />
+            ) : (
+              <rect x={fx} y={fy + fh / 2} width={fw} height={fh / 2} fill={ink.navy} />
+            )}
+          </g>,
+        );
+      }
+    }
+  }
+  return <g>{out}</g>;
+};
+
+/** A city name in Anton with an offset ink shadow. Centre-anchored at (x, y baseline). */
+export const CityName: React.FC<{ x: number; y: number; text: string; fill: string; size?: number; rotateDeg?: number }> = ({ x, y, text, fill, size = 96, rotateDeg = 0 }) => (
+  <g transform={`rotate(${rotateDeg} ${x} ${y})`}>
+    <text x={x + 6} y={y + 7} textAnchor="middle" fontFamily={titleFont} fontSize={size} fill={ink.outline} letterSpacing={3}>
+      {text}
+    </text>
+    <text x={x} y={y} textAnchor="middle" fontFamily={titleFont} fontSize={size} fill={fill} stroke={ink.outline} strokeWidth={4} paintOrder="stroke" letterSpacing={3}>
+      {text}
+    </text>
+  </g>
+);
+
+/** Comic "creak" marks: little curved ticks around a point, popping on and fading over `t` 0..1. */
+export const CreakTicks: React.FC<{ x: number; y: number; t: number; r?: number }> = ({ x, y, t, r = 60 }) => {
+  if (t <= 0 || t >= 1) return null;
+  const k = Math.sin(t * Math.PI);
+  const rr = r * (0.8 + 0.4 * t);
+  return (
+    <g opacity={k} stroke={ink.outline} strokeWidth={6} strokeLinecap="round" fill="none">
+      {[-150, -30, 30, 150].map((a) => {
+        const rad = (a * Math.PI) / 180;
+        const cx = x + Math.cos(rad) * rr;
+        const cy = y + Math.sin(rad) * rr * 0.6;
+        return <path key={a} d={`M${cx - 10},${cy - 8} q10,8 0,16`} transform={`rotate(${a > 90 || a < -90 ? 180 : 0} ${cx} ${cy})`} />;
+      })}
+    </g>
+  );
+};
+
+/** Little motion swooshes behind something moving (dx sign = direction it came from). */
+export const Swoosh: React.FC<{ x: number; y: number; dir: 1 | -1; n?: number; len?: number; opacity?: number }> = ({ x, y, dir, n = 3, len = 70, opacity = 1 }) => (
+  <g opacity={opacity} stroke={ink.outline} strokeWidth={6} strokeLinecap="round">
+    {Array.from({ length: n }).map((_, i) => (
+      <path key={i} d={`M${x},${y + (i - (n - 1) / 2) * 22} l${dir * (len - i * 12)},0`} />
+    ))}
+  </g>
+);
+
+/** Khaki dust kicked up along a horizon by a marching host: overlapping puffs that drift and breathe. */
+export const DustHaze: React.FC<{ y: number; f: number; x0?: number; x1?: number; seed?: number }> = ({ y, f, x0 = -60, x1 = W + 60, seed = 7 }) => {
+  const r = rng(seed);
+  const puffs: React.ReactNode[] = [];
+  for (let x = x0; x < x1; x += 70 + r() * 50) {
+    const rr = 50 + r() * 50;
+    const dy = Math.sin(f / 20 + x) * 6;
+    const dx = (f * 0.6) % 120;
+    puffs.push(<circle key={x} cx={x + dx - 60} cy={y - rr * 0.35 + dy} r={rr} />);
+  }
+  return (
+    <g>
+      <g fill={ink.khaki} opacity={0.35}>{puffs}</g>
+      <g fill="url(#ht-khaki)" opacity={0.6}>{puffs}</g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/parts/Placeholder.tsx src/episodes/ep05/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/parts/Placeholder.tsx	2026-12-07 15:53:25
@@ -0,0 +1,19 @@
+import React from "react";
+import { Paper } from "../../../../kit/Paper";
+import { titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { BeatProps, beat } from "../../timeline";
+
+/** Stand-in for a beat that a later task builds: a plain paper card naming the beat. */
+export const placeholderBeat = (n: number): React.FC<BeatProps> => {
+  const P: React.FC<BeatProps> = () => (
+    <Paper>
+      <div style={{ position: "absolute", left: 80, top: 600, width: 800, color: ink.navy, fontFamily: titleFont, fontSize: 90, textAlign: "center" }}>
+        BEAT {n}
+        <div style={{ fontSize: 40, marginTop: 30, color: ink.brick }}>{beat(n).caption.toUpperCase()}</div>
+      </div>
+    </Paper>
+  );
+  P.displayName = `Placeholder${n}`;
+  return P;
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/parts/Rivals.tsx src/episodes/ep05/scenes/parts/Rivals.tsx
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/scenes/parts/Rivals.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/parts/Rivals.tsx	2026-12-07 15:56:52
@@ -0,0 +1,114 @@
+import React from "react";
+import { spring } from "remotion";
+import { bodyFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+
+/** The jagged split-screen seam: a thick ink zig-zag with a paper core, matching the beat 2 clip paths. */
+export const Divider: React.FC<{ mid: number }> = ({ mid }) => {
+  const d = `M${mid + 30},-20 L${mid - 20},640 L${mid + 30},1180 L${mid - 30},1940`;
+  return (
+    <g fill="none" strokeLinejoin="miter">
+      <path d={d} stroke={ink.outline} strokeWidth={30} transform="translate(6,0)" opacity={0.6} />
+      <path d={d} stroke={ink.outline} strokeWidth={26} />
+      <path d={d} stroke={ink.paper} strokeWidth={10} />
+    </g>
+  );
+};
+
+/** A lightning-bolt glare from (x0,y) toward (x1,y): t 0..1 grows it from both ends to the middle. */
+export const GlareBeams: React.FC<{ x0: number; x1: number; y: number; t: number; f: number }> = ({ x0, x1, y, t, f }) => {
+  if (t <= 0) return null;
+  const mid = (x0 + x1) / 2;
+  const bolt = (from: number, to: number, color: string, phase: number) => {
+    const n = 5;
+    const pts: string[] = [];
+    for (let i = 0; i <= n; i++) {
+      const u = (i / n) * t;
+      const x = from + (to - from) * u;
+      const jag = i === 0 ? 0 : (i % 2 ? -1 : 1) * (12 + 6 * Math.sin(f * 1.3 + phase + i));
+      pts.push(`${x.toFixed(1)},${(y + jag).toFixed(1)}`);
+    }
+    const d = `M${pts.join(" L")}`;
+    return (
+      <g>
+        <path d={d} stroke={ink.outline} strokeWidth={20} fill="none" strokeLinejoin="round" strokeLinecap="round" />
+        <path d={d} stroke={color} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
+      </g>
+    );
+  };
+  const spark = t >= 1;
+  const r = 34 + 8 * Math.sin(f * 1.7);
+  return (
+    <g>
+      {bolt(x0, mid, ink.mustard, 0)}
+      {bolt(x1, mid, ink.brick, 2)}
+      {spark && (
+        <g transform={`translate(${mid},${y}) rotate(${(f * 9) % 360})`}>
+          <path
+            d={Array.from({ length: 16 })
+              .map((_, i) => {
+                const a = (i / 16) * Math.PI * 2;
+                const rr = i % 2 ? r * 0.45 : r;
+                return `${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`;
+              })
+              .join(" ") + "Z"}
+            fill={ink.paper}
+            stroke={ink.outline}
+            strokeWidth={6}
+            strokeLinejoin="round"
+          />
+        </g>
+      )}
+    </g>
+  );
+};
+
+/**
+ * A rubber stamp that thumps on like the kit Stamp (1.6 → 1 with a shake), but inked: the coloured
+ * letters and frame carry an outline, so a mustard stamp still reads on paper. SVG, centre (x, y).
+ */
+export const InkedStamp: React.FC<{ f: number; at: number; text: string; x: number; y: number; color?: string; size?: number; rotateDeg?: number; plate?: boolean }> = ({
+  f,
+  at,
+  text,
+  x,
+  y,
+  color = ink.mustard,
+  size = 160,
+  rotateDeg = -12,
+  plate = false,
+}) => {
+  const t = f - at;
+  if (t < 0) return null;
+  const p = spring({ frame: t, fps: 30, config: { damping: 12, stiffness: 260, mass: 0.6 } });
+  const sc = 1.6 - 0.6 * p;
+  const shake = t < 8 ? Math.sin(t * 3.1) * (8 - t) * 0.5 : 0;
+  const w = text.length * size * 0.62 + 70;
+  const h = size + 50;
+  const op = Math.min(1, t / 3);
+  return (
+    <g opacity={op} transform={`translate(${x + shake},${y - shake * 0.6}) rotate(${rotateDeg}) scale(${sc})`}>
+      {plate && <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={12} fill={ink.outline} transform="translate(9,10)" />}
+      {plate && <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={12} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />}
+      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="none" stroke={ink.outline} strokeWidth={22} />
+      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="none" stroke={color} strokeWidth={12} />
+      <rect x={-w / 2 + 20} y={-h / 2 + 20} width={w - 40} height={h - 40} rx={6} fill="none" stroke={color} strokeWidth={4} />
+      <text
+        x={0}
+        y={size * 0.36}
+        textAnchor="middle"
+        fontFamily={bodyFont}
+        fontWeight={700}
+        fontSize={size}
+        letterSpacing={6}
+        fill={color}
+        stroke={ink.outline}
+        strokeWidth={9}
+        paintOrder="stroke"
+        strokeLinejoin="round"
+      >
+        {text}
+      </text>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/timeline.ts src/episodes/ep05/timeline.ts
--- docs/superpowers/sdd-ep05/snap/base3/src/episodes/ep05/timeline.ts	1970-01-01 08:00:00
+++ src/episodes/ep05/timeline.ts	2026-12-07 15:53:09
@@ -0,0 +1,133 @@
+import raw from "../../../episodes/ep05-war-of-the-bucket/timeline.json";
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
+/** Beat-local frames of every sfx in beat n whose file name contains `name`, in order. */
+export const sfxLocalAll = (n: number, name: string): number[] => {
+  const b = beat(n);
+  return b.sfx.filter((x) => x.file.includes(name)).map((x) => x.atFrame - b.startFrame);
+};
+
+/** Beat-local frame where the voice clip starts. */
+export const voLocal = (n: number) => beat(n).voStartFrame - beat(n).startFrame;
+
+/**
+ * Voiced segments of each voice clip, in seconds from the clip start, one per caption
+ * phrase (the kit chunker breaks after , . ? ! … and a closing quote after them).
+ *
+ * Measured with:
+ *   for i in 01 .. 11; do ffmpeg -i public/ep05/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null -; done
+ * Beats 6 and 11 have no pause (one phrase, one run). Every other beat has exactly one voiced run
+ * per caption phrase. No clip has trailing silence >= 0.18 s.
+ *
+ * RE-MEASURE NOTE: if any VO clip is regenerated these MUST be re-measured (and the
+ * phrase count kept equal to the caption's), or the captions drift off George's pauses
+ * and the scene cues (segLocal) land on the wrong words.
+ */
+export const VO_SEGMENTS: Record<number, [number, number][]> = {
+  1: [
+    [0, 1.517], // In 1325,
+    [1.85, 3.984], // two Italian cities went to war.
+    [4.558, 5.663], // Over a bucket.
+  ],
+  2: [
+    [0, 2.067], // Modena and Bologna were neighbors.
+    [2.424, 4.488], // And they could not stand each other.
+  ],
+  3: [
+    [0, 0.603], // One night,
+    [0.94, 3.516], // soldiers from Modena snuck into Bologna…
+    [3.939, 6.602], // and stole a wooden bucket from the town well.
+  ],
+  4: [
+    [0, 1.054], // The story goes,
+    [1.378, 2.997], // Bologna demanded it back.
+    [3.572, 4.826], // Modena said no.
+  ],
+  5: [
+    [0, 2.888], // So Bologna marched out with a huge army.
+    [3.432, 5.725], // Some say thirty thousand men.
+  ],
+  6: [[0, 2.218]], // Modena had only a few thousand.
+  7: [
+    [0, 1.362], // They met at Zappolino.
+    [1.859, 2.888], // And somehow…
+    [3.423, 4.391], // Modena won.
+  ],
+  8: [
+    [0, 2.91], // Historians say the war was really about popes,
+    [3.167, 4.647], // emperors and power.
+  ],
+  9: [
+    [0, 1.998], // But the bucket got all the fame.
+    [2.489, 4.674], // A poet even wrote an epic about it.
+  ],
+  10: [
+    [0, 1.289], // And Modena kept it.
+    [1.838, 3.474], // The bucket is still there today,
+    [3.776, 5.34], // seven hundred years later.
+  ],
+  11: [[0, 1.878]], // Bologna is still waiting.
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
+/** 0..1 clamped linear ramp of `f` over [a, b]. */
+export const ramp = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / Math.max(1, b - a)));
+
+/** Smoothstep ease of a 0..1 value. */
+export const smooth = (t: number) => t * t * (3 - 2 * t);
+
+export type BeatProps = {
+  /** Beat-local frame (0 = first frame of this beat). */
+  beatFrame: number;
+  durationInFrames: number;
+};
--- docs/superpowers/sdd-ep05/snap/base3/package.json	2026-12-07 15:50:50
+++ package.json	2026-12-07 15:53:32
@@ -17,9 +17,11 @@
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
     "stills:ep04": "node scripts/render_beat_stills.mjs ep04",
+    "stills:ep05": "node scripts/render_beat_stills.mjs ep05",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-great-emu-war.mp4 --codec=h264",
     "render:ep02": "remotion render src/index.ts Ep02 out/ep02-eiffel-tower-con.mp4 --codec=h264",
-    "render:ep03": "remotion render src/index.ts Ep03 out/ep03-dancing-plague.mp4 --codec=h264"
+    "render:ep03": "remotion render src/index.ts Ep03 out/ep03-dancing-plague.mp4 --codec=h264",
+    "render:ep04": "remotion render src/index.ts Ep04 out/ep04-molasses-flood.mp4 --codec=h264"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",
```
