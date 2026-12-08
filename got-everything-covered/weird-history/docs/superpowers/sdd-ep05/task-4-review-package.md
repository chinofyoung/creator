```diff
diff --color -ruN docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/Ep05.tsx src/episodes/ep05/Ep05.tsx
--- docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/Ep05.tsx	2026-12-07 16:07:03
+++ src/episodes/ep05/Ep05.tsx	2026-12-07 16:14:36
@@ -10,7 +10,11 @@
 import { Beat04Demand } from "./scenes/Beat04Demand";
 import { Beat05Army } from "./scenes/Beat05Army";
 import { Beat06Few } from "./scenes/Beat06Few";
-import { placeholderBeat } from "./scenes/parts/Placeholder";
+import { Beat07Zappolino } from "./scenes/Beat07Zappolino";
+import { Beat08Politics } from "./scenes/Beat08Politics";
+import { Beat09Epic } from "./scenes/Beat09Epic";
+import { Beat10Museum } from "./scenes/Beat10Museum";
+import { Beat11Waiting } from "./scenes/Beat11Waiting";
 
 const SCENES: Record<number, React.FC<BeatProps>> = {
   1: Beat01Hook,
@@ -19,11 +23,11 @@
   4: Beat04Demand,
   5: Beat05Army,
   6: Beat06Few,
-  7: placeholderBeat(7),
-  8: placeholderBeat(8),
-  9: placeholderBeat(9),
-  10: placeholderBeat(10),
-  11: placeholderBeat(11),
+  7: Beat07Zappolino,
+  8: Beat08Politics,
+  9: Beat09Epic,
+  10: Beat10Museum,
+  11: Beat11Waiting,
 };
 
 const SFX_VOLUME = 0.6;
diff --color -ruN docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/Beat07Zappolino.tsx src/episodes/ep05/scenes/Beat07Zappolino.tsx
--- docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/Beat07Zappolino.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat07Zappolino.tsx	2026-12-07 16:11:25
@@ -0,0 +1,140 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { Sunburst } from "../../../kit/Sunburst";
+import { ink } from "../../../kit/palette";
+import { ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, jolt, Layer, PushIn, raysDeg, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { DaySky } from "../../ep03/scenes/parts/Town";
+import { Hills, Plain, SpearForest } from "./parts/Italy";
+import { InkedStamp } from "./parts/Rivals";
+import { BrawlCloud, VictoryBanner } from "./parts/Battle";
+
+const HORIZON = 1000;
+const GROUND = 1250;
+const CLOUD: [number, number] = [520, 1000];
+/** Charging lines: [start x, end x, y offset, scale, variant, banner]. */
+const MODENA: [number, number, number, number, 0 | 1 | 2, boolean][] = [
+  [-420, 250, -30, 0.74, 1, true],
+  [-260, 330, 10, 0.95, 0, false],
+  [-560, 190, 34, 0.86, 2, false],
+];
+const BOLOGNA: [number, number, number, number, 0 | 1 | 2, boolean][] = [
+  [1500, 800, -30, 0.74, 2, true],
+  [1340, 720, 10, 0.95, 1, false],
+  [1640, 860, 34, 0.86, 0, false],
+];
+
+/**
+ * Beat 7: "They met at Zappolino." Both lines charge in from the edges, spears levelled, and vanish
+ * into a cartoon brawl cloud on the clash — spears and pennants jabbing out, impact stars, no one
+ * ever hurt on screen. "And somehow…" Bologna's men pop out of the right side and scurry off, their
+ * spears dropping out of the cloud one by one. "Modena won." The cloud poofs: three Modenese
+ * soldiers cheer under a mustard sunburst, the middle one hoisting the bucket, and a mustard
+ * VICTORY banner unfurls. Stylized and bloodless throughout.
+ */
+export const Beat07Zappolino: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const clash = sfxLocal(7, "clash", 17);
+  const somehow = segLocal(7, 1); // "And somehow…"
+  const won = segLocal(7, 2); // "Modena won."
+  const cheer = sfxLocal(7, "cheer", 124);
+  const charge = smooth(ramp(f, 0, clash + 2));
+  const pop = enter(f, clash - 1, 9, 230);
+  const poof = ramp(f, won - 4, won + 5);
+  const flee = ramp(f, somehow + 4, won);
+  const shake = jolt(f, clash, 18, 14);
+  const vIn = enter(f, won - 3, 11, 170);
+  const glow = ramp(f, won - 2, won + 10);
+  const banner = smooth(ramp(f, won + 2, won + 16));
+  const hop = f >= cheer ? Math.abs(Math.sin(((f - cheer) / 9) * Math.PI)) * 34 * Math.exp(-(f - cheer) / 20) : 0;
+  const charging = f < clash + 4;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[CLOUD[0], CLOUD[1]]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <DaySky horizon={HORIZON + 10} />
+          {glow > 0 && (
+            <g opacity={glow}>
+              <Sunburst cx={475} cy={HORIZON} rays={26} color={ink.mustard} altColor={ink.paper} rotateDeg={raysDeg(f)} radius={1500} />
+              <rect x={0} y={0} width={1080} height={HORIZON} fill="url(#ht-mustard)" opacity={0.25} />
+            </g>
+          )}
+          <Hills y={HORIZON} seed={27} amp={34} />
+          <Plain y={HORIZON} seed={14} />
+          {/* the rest of both hosts on the far horizon */}
+          <SpearForest y={HORIZON + 6} x0={-40} x1={330} rows={3} scroll={0} seed={5} flag="modena" color={ink.mustard} />
+          <SpearForest y={HORIZON + 6} x0={700} x1={1120} rows={3} scroll={-f * 0.4 * (1 + flee * 4)} seed={8} />
+          {charging &&
+            MODENA.map(([x0, x1, dy, s, v, b], i) => (
+              <ItalianSoldier
+                key={`m${i}`}
+                x={interpolate(charge, [0, 1], [x0, x1])}
+                y={GROUND + dy}
+                scale={s}
+                city="modena"
+                pose="charge"
+                phase={((f + i * 5) / 14) % 1}
+                expression="proud"
+                variant={v}
+                banner={b}
+              />
+            ))}
+          {charging &&
+            BOLOGNA.map(([x0, x1, dy, s, v, b], i) => (
+              <ItalianSoldier
+                key={`b${i}`}
+                x={interpolate(charge, [0, 1], [x0, x1])}
+                y={GROUND + dy}
+                scale={s}
+                city="bologna"
+                pose="charge"
+                facing="left"
+                phase={((f + i * 4) / 14) % 1}
+                expression="proud"
+                variant={v}
+                banner={b}
+              />
+            ))}
+          <BrawlCloud cx={CLOUD[0]} cy={CLOUD[1]} r={350} pop={pop} f={f} poof={poof} bolognaShare={1 - flee} />
+          {/* Bologna's men scurry out of the right side of the cloud and off the frame */}
+          {flee > 0 &&
+            flee < 1 &&
+            [0, 1, 2].map((i) => {
+              const t = ramp(f, somehow + 4 + i * 9, somehow + 30 + i * 9);
+              if (t <= 0 || t >= 1) return null;
+              return (
+                <ItalianSoldier
+                  key={`r${i}`}
+                  x={interpolate(t, [0, 1], [720, 1340])}
+                  y={GROUND - 20 + i * 26}
+                  scale={0.82}
+                  city="bologna"
+                  pose="march"
+                  phase={((f + i * 3) / 8) % 1}
+                  expression="nervous"
+                  variant={(i % 3) as 0 | 1 | 2}
+                  banner={i === 1}
+                />
+              );
+            })}
+          {/* victory: the cloud is gone, Modena cheers, the bucket goes up */}
+          {vIn > 0.01 && (
+            <g transform={`translate(0,${interpolate(vIn, [0, 1], [460, 0])}) translate(475,1290) scale(1.22) translate(-475,-1290)`}>
+              <ItalianSoldier x={215} y={GROUND + 20} scale={0.8} city="modena" pose="cheer" phase={((f + 6) / 20) % 1} expression="proud" variant={1} banner />
+              <ItalianSoldier x={745} y={GROUND + 20} scale={0.8} city="modena" pose="cheer" facing="left" phase={(f / 20) % 1} expression="proud" variant={2} banner />
+              <ItalianSoldier x={475} y={GROUND + 60 - hop} scale={1.0} city="modena" pose="carryBucket" phase={0.25} expression="proud" variant={0} />
+            </g>
+          )}
+        </Layer>
+      </PushIn>
+      <Layer>
+        <InkedStamp f={f} at={8} text="ZAPPOLINO" x={475} y={290} color={ink.navy} size={84} rotateDeg={-4} plate />
+        <VictoryBanner x={475} y={520} t={banner} text="VICTORY" width={640} size={150} f={f} />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/Beat08Politics.tsx src/episodes/ep05/scenes/Beat08Politics.tsx
--- docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/Beat08Politics.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat08Politics.tsx	2026-12-07 16:16:11
@@ -0,0 +1,106 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { ItalianSoldier } from "../../../kit/figures/ItalianSoldier";
+import { Ghirlandina, TwoTowers } from "../../../kit/figures/ItalianCities";
+import { Emperor, Pope } from "../../../kit/figures/PopeEmperor";
+import { BeatProps, ramp, segLocal, smooth } from "../timeline";
+import { enter, jolt, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Divider, GlareBeams } from "./parts/Rivals";
+import { Chessboard } from "./parts/Stage";
+
+const MID = 540;
+const BOARD_Y0 = 1050;
+const BOARD_Y1 = 1560;
+const P_S = 1.24;
+const POPE_X = 810;
+const EMP_X = 265;
+const HEAD_DY = -452; // PopeEmperor head centre, figure-local
+
+/** A chess piece dropped onto the board from above: y offset and a squash on landing. */
+const drop = (f: number, at: number) => {
+  const t = f - at;
+  if (t < 0) return { dy: -1400, sq: 1, on: false };
+  const fall = Math.min(1, t / 9);
+  const dy = -1400 * (1 - fall * fall);
+  const land = t - 9;
+  const sq = land >= 0 && land < 10 ? 1 - 0.08 * Math.sin((land / 10) * Math.PI) : 1;
+  return { dy, sq, on: true };
+};
+
+/**
+ * Beat 8: "Historians say the war was really about popes, emperors and power." The two little
+ * cities are pieces on a chessboard — the Ghirlandina and a Modena pawn on the left, the Two Towers
+ * and a Bologna pawn on the right. On "popes" a giant Pope slams down behind Bologna; on "emperors"
+ * a giant Emperor behind Modena. On "power" they glare, lightning crackles between them and the
+ * little pieces jump.
+ */
+export const Beat08Politics: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const emperors = segLocal(8, 1); // "emperors and power."
+  const popeAt = emperors - 40; // lands on "…about popes,"
+  const power = emperors + 26;
+  const pope = drop(f, popeAt);
+  const emp = drop(f, emperors - 4);
+  const shake: [number, number] = (() => {
+    const a = jolt(f, popeAt + 9, 16, 12);
+    const b = jolt(f, emperors + 5, 16, 12);
+    const c = jolt(f, power, 10, 16);
+    return [a[0] + b[0] + c[0], a[1] + b[1] + c[1]];
+  })();
+  const boardIn = enter(f, 0, 14, 120);
+  const by = interpolate(boardIn, [0, 1], [600, 0]);
+  const hopPiece = (at: number) => (f >= at && f < at + 12 ? Math.sin(((f - at) / 12) * Math.PI) * 40 : 0);
+  const pieceHop = hopPiece(popeAt + 9) + hopPiece(emperors + 5) + hopPiece(power);
+  const glare = ramp(f, power, power + 8);
+  const lean = smooth(ramp(f, power - 4, power + 8)) * 18;
+  const headY = BOARD_Y0 + 40 + HEAD_DY * P_S;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[MID, 900]} shake={shake}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <defs>
+            <clipPath id="ep05-b8-left">
+              <path d={`M-10,0 L${MID + 30},0 L${MID - 20},640 L${MID + 30},1180 L${MID - 30},1920 L-10,1920Z`} />
+            </clipPath>
+          </defs>
+          {/* Bologna's side (right): paper and brick. Modena's side (left): navy and mustard. */}
+          <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} />
+          <circle cx={820} cy={720} r={460} fill="url(#ht-brick)" opacity={0.45} />
+          <g clipPath="url(#ep05-b8-left)">
+            <rect x={-10} y={0} width={MID + 60} height={1920} fill={ink.navy} />
+            <circle cx={250} cy={720} r={460} fill="url(#ht-mustard)" opacity={0.5} />
+          </g>
+          <Divider mid={MID} />
+          {/* the board, with the two big pieces standing on its far edge */}
+          <g transform={`translate(0,${by})`}>
+            <Chessboard y0={BOARD_Y0} y1={BOARD_Y1} x0={150} x1={930} spread={260} />
+            {emp.on && (
+              <g transform={`translate(${EMP_X + lean},${BOARD_Y0 + 40 + emp.dy}) scale(${2 - emp.sq},${emp.sq}) translate(${-EMP_X},${-(BOARD_Y0 + 40)})`}>
+                <Emperor x={EMP_X} y={BOARD_Y0 + 40} scale={P_S} facing="right" mood={f >= power ? "glare" : "smug"} />
+              </g>
+            )}
+            {pope.on && (
+              <g transform={`translate(${POPE_X - lean},${BOARD_Y0 + 40 + pope.dy}) scale(${2 - pope.sq},${pope.sq}) translate(${-POPE_X},${-(BOARD_Y0 + 40)})`}>
+                <Pope x={POPE_X} y={BOARD_Y0 + 40} scale={P_S} facing="left" mood={f >= power ? "glare" : "smug"} />
+              </g>
+            )}
+            {/* the little cities and their pawns, hopping each time a big piece lands */}
+            <g transform={`translate(0,${-pieceHop})`}>
+              <Ghirlandina x={345} y={1310} scale={0.34} />
+              <TwoTowers x={730} y={1310} scale={0.35} facing="left" />
+            </g>
+            <g transform={`translate(0,${-pieceHop * 0.7})`}>
+              <ItalianSoldier x={195} y={1340} scale={0.52} city="modena" pose="stand" facing="right" expression="nervous" variant={1} />
+              <ItalianSoldier x={885} y={1340} scale={0.52} city="bologna" pose="stand" facing="left" expression="nervous" variant={2} />
+            </g>
+          </g>
+          <GlareBeams x0={EMP_X + lean + 70} x1={POPE_X - lean - 70} y={headY} t={glare} f={f} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/Beat09Epic.tsx src/episodes/ep05/scenes/Beat09Epic.tsx
--- docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/Beat09Epic.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat09Epic.tsx	2026-12-07 16:16:11
@@ -0,0 +1,111 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { bodyFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Bucket } from "../../../kit/figures/Bucket";
+import { Poet, POET_SCROLL_TITLE } from "../../../kit/figures/Poet";
+import { BeatProps, ramp, segLocal, sfxLocal, smooth } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Curtains, FlashBurst, Spotlight, Twinkle } from "./parts/Stage";
+
+const FLOOR = 1300;
+const P_S = 2.35;
+const P_X = 245;
+/** Camera flashes going off at the famous bucket: [beat-local frame, x, y]. */
+const FLASHES: [number, number, number][] = [
+  [6, 250, 720],
+  [15, 760, 600],
+  [24, 330, 1020],
+  [33, 700, 930],
+  [43, 230, 520],
+  [52, 820, 780],
+];
+
+/**
+ * Beat 9: "But the bucket got all the fame." The bucket alone on a stage in a spotlight, striking a
+ * heroic tilt while camera flashes pop and stars twinkle. "A poet even wrote an epic about it."
+ * The bucket glides up to a smaller spotlight at the right and a 1600s poet slides in at his
+ * lectern, quill scratching (on the quill sfx), the scroll titled "THE STOLEN BUCKET".
+ */
+export const Beat09Epic: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const poetSeg = segLocal(9, 1); // "A poet even wrote an epic about it."
+  const quill = sfxLocal(9, "quill", 66);
+  const move = smooth(ramp(f, poetSeg - 10, poetSeg + 8));
+  const pIn = enter(f, poetSeg - 8, 13, 130);
+  const px = interpolate(pIn, [0, 1], [-700, P_X]);
+  const writing = ramp(f, quill, quill + 55);
+  // the bucket: centre stage and big, then up to the right
+  const bx = interpolate(move, [0, 1], [475, 832]);
+  const by = interpolate(move, [0, 1], [1170, 640]);
+  const bs = interpolate(move, [0, 1], [1.75, 1.05]);
+  const heroic = Math.sin(f / 9) * 0.12 + 0.18 * (1 - move);
+  const bob = Math.abs(Math.sin(f / 7)) * 14 * (1 - move * 0.5);
+  const intro = enter(f, 0, 12, 160);
+  const titleX = px + (POET_SCROLL_TITLE.x + POET_SCROLL_TITLE.width / 2) * P_S;
+  const titleY = FLOOR + (POET_SCROLL_TITLE.y + POET_SCROLL_TITLE.height / 2) * P_S;
+  const titleOn = ramp(f, quill - 4, quill + 4);
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <rect x={0} y={0} width={1080} height={FLOOR} fill={ink.navy} />
+          <rect x={0} y={0} width={1080} height={FLOOR} fill="url(#ht-ink)" opacity={0.2} />
+          {/* stage floor boards */}
+          <rect x={0} y={FLOOR} width={1080} height={620} fill={ink.khaki} />
+          {Array.from({ length: 7 }).map((_, i) => (
+            <path key={i} d={`M0,${FLOOR + 40 + i * 70} L1080,${FLOOR + 40 + i * 70}`} stroke={ink.outline} strokeWidth={4} opacity={0.4} />
+          ))}
+          <path d={`M0,${FLOOR} L1080,${FLOOR}`} stroke={ink.outline} strokeWidth={8} />
+          <Spotlight x={interpolate(move, [0, 1], [475, 860])} y0={150} fx={bx} fy={interpolate(move, [0, 1], [FLOOR - 10, by + 30])} poolW={interpolate(move, [0, 1], [460, 260])} opacity={intro} />
+          {move > 0.6 && (
+            <g opacity={ramp(move, 0.6, 1)}>
+              {/* a little pedestal for the bucket up on the right */}
+              <path d={`M${bx - 110},${by + 14} L${bx + 110},${by + 14} L${bx + 90},${FLOOR} L${bx - 90},${FLOOR}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
+              <path d={`M${bx - 110},${by + 14} L${bx + 110},${by + 14} L${bx + 90},${FLOOR} L${bx - 90},${FLOOR}Z`} fill="url(#ht-brick)" opacity={0.2} />
+              <rect x={bx - 128} y={by - 4} width={256} height={26} fill={ink.navy2} stroke={ink.outline} strokeWidth={6} />
+            </g>
+          )}
+          {FLASHES.map(([at, x, y], i) => (
+            <FlashBurst key={i} x={x} y={y} t={ramp(f, at, at + 9)} r={78} />
+          ))}
+          <g transform={`translate(0,${-bob * intro})`}>
+            <g transform={`translate(${bx},${by}) rotate(${heroic * 30}) translate(${-bx},${-by})`}>
+              <Bucket x={bx} y={by} scale={bs * intro} />
+            </g>
+          </g>
+          {[0, 1, 2, 3].map((i) => {
+            const a = (i / 4) * Math.PI * 2 + f / 14;
+            const rr = 230 * bs;
+            const tw = 0.5 + 0.5 * Math.sin(f / 5 + i * 1.6);
+            return <Twinkle key={i} x={bx + Math.cos(a) * rr * 0.75} y={by - 150 * bs + Math.sin(a) * rr * 0.5} s={(14 + 16 * tw) * intro} color={i % 2 ? ink.mustard : ink.paper} />;
+          })}
+          {pIn > 0.01 && (
+            <g>
+              <Poet x={px} y={FLOOR} scale={P_S} facing="right" writing={writing} />
+              <text
+                x={titleX}
+                y={titleY + 13}
+                textAnchor="middle"
+                fontFamily={bodyFont}
+                fontWeight={700}
+                fontSize={38}
+                letterSpacing={1}
+                textLength={POET_SCROLL_TITLE.width * P_S - 26}
+                lengthAdjust="spacingAndGlyphs"
+                fill={ink.brick}
+                opacity={titleOn}
+              >
+                THE STOLEN BUCKET
+              </text>
+            </g>
+          )}
+          <Curtains top={0} />
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/Beat10Museum.tsx src/episodes/ep05/scenes/Beat10Museum.tsx
--- docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/Beat10Museum.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat10Museum.tsx	2026-12-07 16:14:15
@@ -0,0 +1,98 @@
+import React from "react";
+import { interpolate } from "remotion";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { bodyFont } from "../../../kit/fonts";
+import { ink } from "../../../kit/palette";
+import { Bucket } from "../../../kit/figures/Bucket";
+import { Ghirlandina, MUSEUM_PLAQUE, MuseumCase } from "../../../kit/figures/ItalianCities";
+import { BeatProps, ramp, segLocal, sfxLocal } from "../timeline";
+import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { InkedStamp } from "./parts/Rivals";
+import { ArchWindow, NightStars } from "./parts/Stage";
+
+const FLOOR = 1330;
+const C_X = 660;
+const C_S = 1.42;
+const WIN = { x0: 90, x1: 420, yTop: 330, ySill: 1110 };
+
+/**
+ * Beat 10: "And Modena kept it." The bucket sits in a museum glass case on a navy plinth, a little
+ * brass plaque below; through a tall arched window behind, the Ghirlandina. "The bucket is still
+ * there today," — "1325 → TODAY" stamps on the ding. "…seven hundred years later." The window sky
+ * flickers day–night–day as the centuries race by; the bucket doesn't move.
+ */
+export const Beat10Museum: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const ding = sfxLocal(10, "ding", 58);
+  const years = segLocal(10, 2); // "seven hundred years later."
+  const cIn = enter(f, 0, 13, 120);
+  const cy = interpolate(cIn, [0, 1], [900, 0]);
+  // centuries flicking past in the window: night washes in and out, faster and faster
+  const t = Math.max(0, f - years);
+  const night = t > 0 && f < durationInFrames - 6 ? 0.5 - 0.5 * Math.cos(t * t * 0.012 + t * 0.25) : 0;
+  const glint = ramp(f, 14, 34);
+  const plaqueX = C_X + (MUSEUM_PLAQUE.x + MUSEUM_PLAQUE.width / 2) * C_S;
+  const plaqueY = FLOOR + (MUSEUM_PLAQUE.y + MUSEUM_PLAQUE.height / 2) * C_S;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[C_X, 900]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          {/* gallery wall */}
+          <rect x={0} y={0} width={1080} height={FLOOR} fill={ink.navy2} />
+          <rect x={0} y={0} width={1080} height={FLOOR} fill="url(#ht-navy)" opacity={0.5} />
+          <path d={`M0,${FLOOR - 120} L1080,${FLOOR - 120}`} stroke={ink.mustard} strokeWidth={10} />
+          <path d={`M0,${FLOOR - 120} L1080,${FLOOR - 120}`} stroke={ink.outline} strokeWidth={3} opacity={0.6} />
+          <ArchWindow id="ep05-b10-win" {...WIN}>
+            <rect x={WIN.x0} y={WIN.yTop} width={WIN.x1 - WIN.x0} height={WIN.ySill - WIN.yTop} fill={ink.paper} />
+            <circle cx={WIN.x0 + 90} cy={WIN.yTop + 260} r={160} fill="url(#ht-mustard)" opacity={0.6} />
+            <rect x={WIN.x0} y={WIN.yTop} width={WIN.x1 - WIN.x0} height={WIN.ySill - WIN.yTop} fill={ink.navy} opacity={night * 0.92} />
+            <NightStars x0={WIN.x0} x1={WIN.x1} y0={WIN.yTop + 40} y1={WIN.yTop + 420} k={night} />
+            <Ghirlandina x={(WIN.x0 + WIN.x1) / 2 + 20} y={WIN.ySill + 120} scale={0.78} />
+            {/* Modena's rooftops along the sill */}
+            {[
+              [WIN.x0 - 10, 150, 90],
+              [WIN.x0 + 120, 120, 60],
+              [WIN.x0 + 230, 140, 110],
+            ].map(([x, w, h], i) => (
+              <g key={i}>
+                <rect x={x} y={WIN.ySill - h} width={w} height={h + 10} fill={i % 2 ? ink.mustard : ink.khaki} stroke={ink.outline} strokeWidth={5} />
+                <path d={`M${x - 8},${WIN.ySill - h} L${x + w / 2},${WIN.ySill - h - 40} L${x + w + 8},${WIN.ySill - h}Z`} fill={ink.brick} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+              </g>
+            ))}
+          </ArchWindow>
+          {/* gallery floor */}
+          <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill={ink.khaki} />
+          {Array.from({ length: 6 }).map((_, i) => (
+            <path key={i} d={`M${-200 + i * 260},${1920} L${120 + i * 170},${FLOOR}`} stroke={ink.outline} strokeWidth={4} opacity={0.35} />
+          ))}
+          <path d={`M0,${FLOOR} L1080,${FLOOR}`} stroke={ink.outline} strokeWidth={8} />
+          <ellipse cx={C_X} cy={FLOOR + 6} rx={290} ry={30} fill={ink.outline} opacity={0.35} />
+          <g transform={`translate(0,${cy})`}>
+            <MuseumCase x={C_X} y={FLOOR} scale={C_S}>
+              <Bucket x={0} y={0} scale={1.2} />
+            </MuseumCase>
+            <text x={plaqueX} y={plaqueY - 4} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={26} letterSpacing={2} fill={ink.navy}>
+              LA SECCHIA
+            </text>
+            <text x={plaqueX} y={plaqueY + 26} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={26} letterSpacing={2} fill={ink.navy}>
+              1325
+            </text>
+            {/* a glint sweeping across the glass once it lands */}
+            {glint > 0 && glint < 1 && (
+              <path
+                d={`M${C_X - 200 + glint * 400},${FLOOR - 820} l40,0 l-120,460 l-40,0Z`}
+                fill={ink.paper}
+                opacity={0.6 * Math.sin(glint * Math.PI)}
+              />
+            )}
+          </g>
+        </Layer>
+      </PushIn>
+      <Layer>
+        <InkedStamp f={f} at={ding} text="1325 → TODAY" x={490} y={250} color={ink.navy} size={66} rotateDeg={-3} plate />
+      </Layer>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/Beat11Waiting.tsx src/episodes/ep05/scenes/Beat11Waiting.tsx
--- docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/Beat11Waiting.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/Beat11Waiting.tsx	2026-12-07 16:16:26
@@ -0,0 +1,69 @@
+import React from "react";
+import { Paper } from "../../../kit/Paper";
+import { HalftoneDefs } from "../../../kit/Halftone";
+import { ink } from "../../../kit/palette";
+import { ItalianSoldier, SOLDIER_SEAT_Y } from "../../../kit/figures/ItalianSoldier";
+import { Well, WELL_SEAT_Y } from "../../../kit/figures/Bucket";
+import { TwoTowers } from "../../../kit/figures/ItalianCities";
+import { BeatProps, ramp } from "../timeline";
+import { Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
+import { Hills, Plain, Swoosh } from "./parts/Italy";
+import { DuskSky, Leaf } from "./parts/Stage";
+
+const HORIZON = 1010;
+const W_X = 560;
+const W_Y = 1330;
+const W_S = 1.2;
+const S_S = 1.0;
+/** Camera framing: the well and its sitter fill the frame (soldier reads at ~1.3). */
+const ZOOM = 1.3;
+
+/**
+ * Beat 11: "Bologna is still waiting." Dusk over the plain, the sun half-set behind Bologna's Two
+ * Towers. A lone Bologna soldier sits glumly on the rim of the empty well, its hook swinging with
+ * nothing on it. A dry leaf tumbles past, tumbleweed-style. He sighs. The camera creeps in.
+ */
+export const Beat11Waiting: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
+  const leafT = ramp(f, 8, 66);
+  const lx = -80 + leafT * 1260;
+  const ly = 1230 - Math.abs(Math.sin(leafT * Math.PI * 3)) * 90;
+  const sighAt = 52;
+  const sigh = ramp(f, sighAt, sighAt + 26);
+  const slump = Math.sin(Math.min(1, ramp(f, sighAt - 4, sighAt + 8)) * Math.PI) * 10;
+  const seatX = W_X - 60 * W_S;
+  const seatY = W_Y + WELL_SEAT_Y * W_S - SOLDIER_SEAT_Y * S_S;
+  return (
+    <Paper>
+      <PushIn frame={f} duration={durationInFrames} origin={[seatX, seatY - 200]}>
+        <Layer>
+          <HalftoneDefs />
+          <SkyDefs />
+          <g transform={`translate(${W_X},${W_Y}) scale(${ZOOM}) translate(${-W_X},${-W_Y})`}>
+            <DuskSky horizon={HORIZON} sun={[300, HORIZON - 30]} sunR={170} />
+            <TwoTowers x={790} y={HORIZON + 14} scale={0.55} facing="left" />
+            <Hills y={HORIZON} seed={52} amp={22} />
+            <Plain y={HORIZON} seed={23} />
+            <rect x={0} y={HORIZON} width={1080} height={1920 - HORIZON} fill={ink.brick} opacity={0.18} />
+            <ellipse cx={W_X} cy={W_Y + 6} rx={260} ry={28} fill={ink.outline} opacity={0.3} />
+            <Well x={W_X} y={W_Y} scale={W_S} hasBucket={false} swing={Math.sin(f / 14) * 0.35} />
+            <g transform={`translate(0,${slump})`}>
+              <ItalianSoldier x={seatX} y={seatY} scale={S_S} city="bologna" pose="sit" seat={false} expression="glum" variant={0} />
+            </g>
+            {/* the sigh: a little puff drifting up from him */}
+            {sigh > 0 && sigh < 1 && (
+              <g opacity={Math.sin(sigh * Math.PI)} transform={`translate(${seatX + 70 + sigh * 40},${seatY - 250 - sigh * 60})`}>
+                <path d="M-34,0 Q-40,-26 -14,-28 Q-4,-48 20,-36 Q44,-38 40,-12 Q52,8 28,12 Q10,24 -10,12 Q-36,18 -34,0Z" fill={ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+              </g>
+            )}
+            {leafT > 0 && leafT < 1 && (
+              <g>
+                <Swoosh x={lx - 70} y={ly} dir={-1} n={2} len={60} opacity={0.6} />
+                <Leaf x={lx} y={ly} rot={leafT * 900} s={1} color={ink.mustard} />
+              </g>
+            )}
+          </g>
+        </Layer>
+      </PushIn>
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/parts/Battle.tsx src/episodes/ep05/scenes/parts/Battle.tsx
--- docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/parts/Battle.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/parts/Battle.tsx	2026-12-07 16:09:57
@@ -0,0 +1,199 @@
+import React from "react";
+import { titleFont } from "../../../../kit/fonts";
+import { ink } from "../../../../kit/palette";
+import { rng } from "../../../ep01/scenes/parts/Backdrop";
+
+/** A jagged comic cloud outline (bumpy circle) centred at (cx, cy). */
+const cloudPath = (cx: number, cy: number, rx: number, ry: number, bumps: number, wob: number, seed: number) => {
+  const r = rng(seed);
+  const pts: [number, number][] = [];
+  for (let i = 0; i < bumps; i++) {
+    const a = (i / bumps) * Math.PI * 2;
+    const k = 1 + (r() - 0.5) * 0.12 + Math.sin(wob + i * 1.9) * 0.03;
+    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
+  }
+  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
+  for (let i = 0; i < bumps; i++) {
+    const p = pts[i];
+    const q = pts[(i + 1) % bumps];
+    const mx = (p[0] + q[0]) / 2;
+    const my = (p[1] + q[1]) / 2;
+    // push the control point outward so each segment bulges like a puff
+    const ox = mx + (mx - cx) * 0.22;
+    const oy = my + (my - cy) * 0.22;
+    d += ` Q${ox.toFixed(1)},${oy.toFixed(1)} ${q[0].toFixed(1)},${q[1].toFixed(1)}`;
+  }
+  return d + "Z";
+};
+
+/** A spear poking out of the brawl cloud at `deg`, with an optional city pennant. Drawn from the cloud centre. */
+const PokeSpear: React.FC<{ cx: number; cy: number; deg: number; len: number; reach: number; flag?: "modena" | "bologna" }> = ({ cx, cy, deg, len, reach, flag }) => {
+  const a = (deg * Math.PI) / 180;
+  const x0 = cx + Math.cos(a) * reach * 0.4;
+  const y0 = cy + Math.sin(a) * reach * 0.4;
+  const x1 = cx + Math.cos(a) * (reach + len);
+  const y1 = cy + Math.sin(a) * (reach + len);
+  const ux = Math.cos(a);
+  const uy = Math.sin(a);
+  const nx = -uy;
+  const ny = ux;
+  const tip = `M${x1 + ux * 46},${y1 + uy * 46} L${x1 + nx * 12},${y1 + ny * 12} L${x1 - nx * 12},${y1 - ny * 12}Z`;
+  // pennant hangs off the shaft a little behind the tip, always drooping "down-ish"
+  const fx = x1 - ux * 30;
+  const fy = y1 - uy * 30;
+  const side = ny > 0 ? 1 : -1;
+  const fw = 74;
+  const fh = 52;
+  return (
+    <g>
+      <path d={`M${x0},${y0} L${x1},${y1}`} stroke={ink.outline} strokeWidth={18} strokeLinecap="round" />
+      <path d={`M${x0},${y0} L${x1},${y1}`} stroke={ink.khaki} strokeWidth={9} strokeLinecap="round" />
+      <path d={tip} fill={ink.paper} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
+      {flag && (
+        <g transform={`translate(${fx},${fy}) rotate(${deg + (side > 0 ? 0 : 180)})`}>
+          <g transform={`scale(${side > 0 ? -1 : 1},${side})`}>
+            <rect x={0} y={0} width={fw} height={fh} fill={flag === "modena" ? ink.mustard : ink.paper} stroke={ink.outline} strokeWidth={6} />
+            {flag === "modena" ? (
+              <rect x={0} y={fh / 2} width={fw} height={fh / 2} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+            ) : (
+              <path d={`M${fw / 2},3 L${fw / 2},${fh - 3} M3,${fh / 2} L${fw - 3},${fh / 2}`} stroke={ink.brick} strokeWidth={11} />
+            )}
+          </g>
+        </g>
+      )}
+    </g>
+  );
+};
+
+/**
+ * The cartoon brawl: a rumbling dust cloud with spears and city pennants jabbing out of it and
+ * little impact stars. Bloodless by construction — nobody is ever seen, only the poster props.
+ * `pop` 0..1 grows it in; `f` drives the rumble; `poof` 0..1 bursts it away.
+ */
+export const BrawlCloud: React.FC<{ cx: number; cy: number; r: number; pop: number; f: number; poof?: number; bolognaShare?: number }> = ({
+  cx,
+  cy,
+  r,
+  pop,
+  f,
+  poof = 0,
+  bolognaShare = 1,
+}) => {
+  if (pop <= 0 || poof >= 1) return null;
+  const s = pop * (1 + poof * 0.5);
+  const jx = Math.sin(f * 1.9) * 10;
+  const jy = Math.cos(f * 2.3) * 8;
+  const wob = f * 0.6;
+  // spears: [angle, length, flag]. The Bologna ones (right side) thin out as they flee.
+  const spears: [number, number, "modena" | "bologna" | undefined, boolean][] = [
+    [-160, 150, "modena", false],
+    [-128, 120, undefined, false],
+    [-96, 170, "modena", false],
+    [178, 130, undefined, false],
+    [150, 110, "modena", false],
+    [-20, 150, "bologna", true],
+    [-52, 120, undefined, true],
+    [-78, 160, "bologna", true],
+    [4, 130, undefined, true],
+    [32, 110, "bologna", true],
+  ];
+  const big = cloudPath(cx + jx, cy + jy, r, r * 0.78, 13, wob, 41);
+  const mid = cloudPath(cx - jx * 0.6, cy - jy * 0.5, r * 0.7, r * 0.55, 11, wob + 2, 43);
+  const stars = [
+    [-0.55, -0.62, 0],
+    [0.62, -0.5, 1.3],
+    [0.75, 0.35, 2.6],
+    [-0.7, 0.3, 3.9],
+    [0.05, -0.85, 5.2],
+  ];
+  return (
+    <g opacity={1 - poof} transform={`translate(${cx},${cy}) scale(${s}) translate(${-cx},${-cy})`}>
+      {spears.map(([deg, len, flag, bol], i) => {
+        const jab = Math.max(0, Math.sin(f * 0.55 + i * 2.1)) * 40;
+        // Bologna spears are indices 5..9: the last ones drop out first as they flee
+        if (bol && i - 5 >= Math.round(5 * bolognaShare)) return null;
+        return <PokeSpear key={i} cx={cx} cy={cy} deg={deg + Math.sin(f * 0.4 + i) * 6} len={len + jab} reach={r * 0.82} flag={flag} />;
+      })}
+      <path d={big} fill={ink.outline} transform="translate(10,12)" />
+      <path d={big} fill={ink.paper} stroke={ink.outline} strokeWidth={9} strokeLinejoin="round" />
+      <path d={big} fill="url(#ht-khaki)" opacity={0.7} />
+      <path d={mid} fill={ink.khaki} opacity={0.55} />
+      <path d={mid} fill="none" stroke={ink.outline} strokeWidth={5} opacity={0.6} />
+      {stars.map(([sx, sy, ph], i) => {
+        const tw = 0.6 + 0.4 * Math.abs(Math.sin(f * 0.5 + ph));
+        const rr = 34 * tw;
+        const x = cx + sx * r * 0.62;
+        const y = cy + sy * r * 0.5;
+        const d =
+          Array.from({ length: 10 })
+            .map((_, k) => {
+              const a = (k / 10) * Math.PI * 2 + f * 0.1;
+              const rk = k % 2 ? rr * 0.42 : rr;
+              return `${k ? "L" : "M"}${(x + Math.cos(a) * rk).toFixed(1)},${(y + Math.sin(a) * rk).toFixed(1)}`;
+            })
+            .join(" ") + "Z";
+        return <path key={i} d={d} fill={i % 2 ? ink.mustard : ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />;
+      })}
+    </g>
+  );
+};
+
+/**
+ * A mustard ribbon banner with notched tails that unfurls from the centre (t 0..1), lettered in
+ * Anton navy. Centre (x, y); `width` of the main band.
+ */
+export const VictoryBanner: React.FC<{ x: number; y: number; t: number; text: string; width?: number; size?: number; f?: number }> = ({
+  x,
+  y,
+  t,
+  text,
+  width = 720,
+  size = 150,
+  f = 0,
+}) => {
+  if (t <= 0) return null;
+  const h = size * 1.12;
+  const half = (width / 2) * t;
+  const tail = 90 * Math.max(0, (t - 0.6) / 0.4);
+  const wave = Math.sin(f / 8) * 6;
+  const band = `M${-half},${-h / 2} Q0,${-h / 2 - 18 + wave} ${half},${-h / 2} L${half},${h / 2} Q0,${h / 2 - 18 + wave} ${-half},${h / 2}Z`;
+  const tails =
+    tail > 0
+      ? [
+          `M${-half + 30},${-h / 2 + 34} L${-half - tail},${-h / 2 + 34} L${-half - tail + 40},${h / 2 / 2 + 34} L${-half - tail},${h / 2 + 34} L${-half + 30},${h / 2 + 34}Z`,
+          `M${half - 30},${-h / 2 + 34} L${half + tail},${-h / 2 + 34} L${half + tail - 40},${h / 2 / 2 + 34} L${half + tail},${h / 2 + 34} L${half - 30},${h / 2 + 34}Z`,
+        ]
+      : [];
+  return (
+    <g transform={`translate(${x},${y})`}>
+      {tails.map((d, i) => (
+        <g key={i}>
+          <path d={d} fill={ink.outline} transform="translate(8,10)" />
+          <path d={d} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+        </g>
+      ))}
+      <path d={band} fill={ink.outline} transform="translate(10,12)" />
+      <path d={band} fill={ink.mustard} stroke={ink.outline} strokeWidth={9} strokeLinejoin="round" />
+      <path d={band} fill="url(#ht-brick)" opacity={0.15} />
+      <clipPath id="ep05-victory-clip">
+        <rect x={-half + 10} y={-h} width={Math.max(0, half * 2 - 20)} height={h * 2} />
+      </clipPath>
+      <g clipPath="url(#ep05-victory-clip)">
+        <text
+          x={0}
+          y={size * 0.36}
+          textAnchor="middle"
+          fontFamily={titleFont}
+          fontSize={size}
+          letterSpacing={8}
+          fill={ink.navy}
+          stroke={ink.outline}
+          strokeWidth={5}
+          paintOrder="stroke"
+        >
+          {text}
+        </text>
+      </g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/parts/Placeholder.tsx src/episodes/ep05/scenes/parts/Placeholder.tsx
--- docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/parts/Placeholder.tsx	2026-12-07 16:07:03
+++ src/episodes/ep05/scenes/parts/Placeholder.tsx	1970-01-01 08:00:00
@@ -1,19 +0,0 @@
-import React from "react";
-import { Paper } from "../../../../kit/Paper";
-import { titleFont } from "../../../../kit/fonts";
-import { ink } from "../../../../kit/palette";
-import { BeatProps, beat } from "../../timeline";
-
-/** Stand-in for a beat that a later task builds: a plain paper card naming the beat. */
-export const placeholderBeat = (n: number): React.FC<BeatProps> => {
-  const P: React.FC<BeatProps> = () => (
-    <Paper>
-      <div style={{ position: "absolute", left: 80, top: 600, width: 800, color: ink.navy, fontFamily: titleFont, fontSize: 90, textAlign: "center" }}>
-        BEAT {n}
-        <div style={{ fontSize: 40, marginTop: 30, color: ink.brick }}>{beat(n).caption.toUpperCase()}</div>
-      </div>
-    </Paper>
-  );
-  P.displayName = `Placeholder${n}`;
-  return P;
-};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/parts/Stage.tsx src/episodes/ep05/scenes/parts/Stage.tsx
--- docs/superpowers/sdd-ep05/snap/base4/src/episodes/ep05/scenes/parts/Stage.tsx	1970-01-01 08:00:00
+++ src/episodes/ep05/scenes/parts/Stage.tsx	2026-12-07 16:12:59
@@ -0,0 +1,220 @@
+import React from "react";
+import { ink } from "../../../../kit/palette";
+import { rng, W, H } from "../../../ep01/scenes/parts/Backdrop";
+
+/** A theatre proscenium: brick drapes at both sides and a scalloped valance across the top. */
+export const Curtains: React.FC<{ open?: number; top?: number }> = ({ open = 1, top = 0 }) => {
+  const side = 150 + (1 - open) * 380;
+  const drape = (x0: number, x1: number, flip: boolean) => {
+    const folds = 4;
+    const wv = (x1 - x0) / folds;
+    const out: React.ReactNode[] = [];
+    for (let i = 0; i < folds; i++) {
+      const a = x0 + i * wv;
+      const b = a + wv;
+      const sway = (flip ? -1 : 1) * 18;
+      out.push(
+        <path
+          key={i}
+          d={`M${a},${top} L${b},${top} Q${b + sway},${H * 0.55} ${b},${H} L${a},${H} Q${a + sway},${H * 0.55} ${a},${top}Z`}
+          fill={ink.brick}
+        />,
+      );
+      if (i % 2 === 0) out.push(<rect key={`d${i}`} x={a} y={top} width={wv} height={H - top} fill="url(#ht-ink)" opacity={0.22} />);
+      out.push(<path key={`s${i}`} d={`M${a + wv * 0.5},${top} Q${a + wv * 0.5 + sway},${H * 0.55} ${a + wv * 0.5},${H}`} stroke={ink.outline} strokeWidth={3} opacity={0.35} fill="none" />);
+    }
+    return (
+      <g>
+        {out}
+        <rect x={x0} y={top} width={x1 - x0} height={H - top} fill="url(#ht-ink)" opacity={0.15} />
+        <path d={`M${flip ? x0 : x1},${top} L${flip ? x0 : x1},${H}`} stroke={ink.outline} strokeWidth={8} />
+      </g>
+    );
+  };
+  let val = `M-20,${top} L${W + 20},${top} L${W + 20},${top + 120}`;
+  const n = 7;
+  for (let i = n; i > 0; i--) {
+    const x0 = (W / n) * i;
+    const x1 = (W / n) * (i - 1);
+    val += ` Q${(x0 + x1) / 2},${top + 200} ${x1},${top + 120}`;
+  }
+  val += ` L-20,${top + 120}Z`;
+  return (
+    <g>
+      {drape(-20, side, false)}
+      {drape(W - side, W + 20, true)}
+      <path d={val} fill={ink.outline} transform="translate(0,10)" opacity={0.8} />
+      <path d={val} fill={ink.brick} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+      <path d={val} fill="url(#ht-ink)" opacity={0.18} />
+      <path d={`M-20,${top + 104} L${W + 20},${top + 104}`} stroke={ink.mustard} strokeWidth={12} />
+      <path d={`M-20,${top + 104} L${W + 20},${top + 104}`} stroke={ink.outline} strokeWidth={3} opacity={0.6} />
+    </g>
+  );
+};
+
+/** A spotlight cone from (x, y0) widening to a pool on the floor at (fx, fy). */
+export const Spotlight: React.FC<{ x: number; y0: number; fx: number; fy: number; topW?: number; poolW?: number; opacity?: number }> = ({
+  x,
+  y0,
+  fx,
+  fy,
+  topW = 70,
+  poolW = 340,
+  opacity = 1,
+}) => (
+  <g opacity={opacity}>
+    <path d={`M${x - topW / 2},${y0} L${x + topW / 2},${y0} L${fx + poolW / 2},${fy} L${fx - poolW / 2},${fy}Z`} fill={ink.paper} opacity={0.32} />
+    <path d={`M${x - topW / 2},${y0} L${x + topW / 2},${y0} L${fx + poolW / 2},${fy} L${fx - poolW / 2},${fy}Z`} fill="url(#ht-mustard)" opacity={0.5} />
+    <ellipse cx={fx} cy={fy} rx={poolW / 2} ry={poolW * 0.11} fill={ink.mustard} opacity={0.75} />
+    <ellipse cx={fx} cy={fy} rx={poolW / 2} ry={poolW * 0.11} fill="none" stroke={ink.outline} strokeWidth={5} opacity={0.6} />
+  </g>
+);
+
+/** A camera-flash pop: a paper starburst that flares and fades over t 0..1. */
+export const FlashBurst: React.FC<{ x: number; y: number; t: number; r?: number }> = ({ x, y, t, r = 70 }) => {
+  if (t <= 0 || t >= 1) return null;
+  const k = Math.sin(t * Math.PI);
+  const rr = r * (0.6 + 0.6 * t);
+  const d =
+    Array.from({ length: 16 })
+      .map((_, i) => {
+        const a = (i / 16) * Math.PI * 2;
+        const rk = i % 2 ? rr * 0.38 : rr;
+        return `${i ? "L" : "M"}${(x + Math.cos(a) * rk).toFixed(1)},${(y + Math.sin(a) * rk).toFixed(1)}`;
+      })
+      .join(" ") + "Z";
+  return (
+    <g opacity={k}>
+      <path d={d} fill={ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+      <circle cx={x} cy={y} r={rr * 0.22} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
+    </g>
+  );
+};
+
+/** A four-point twinkle star. */
+export const Twinkle: React.FC<{ x: number; y: number; s: number; color?: string }> = ({ x, y, s, color = ink.paper }) =>
+  s <= 0 ? null : (
+    <path
+      d={`M${x},${y - s} Q${x + s * 0.18},${y - s * 0.18} ${x + s},${y} Q${x + s * 0.18},${y + s * 0.18} ${x},${y + s} Q${x - s * 0.18},${y + s * 0.18} ${x - s},${y} Q${x - s * 0.18},${y - s * 0.18} ${x},${y - s}Z`}
+      fill={color}
+      stroke={ink.outline}
+      strokeWidth={4}
+      strokeLinejoin="round"
+    />
+  );
+
+/**
+ * A chessboard in perspective, its far edge at y0 (x0..x1) and its near edge at y1 (spread wider).
+ * `cols` × `rows` squares in paper and khaki.
+ */
+export const Chessboard: React.FC<{ y0: number; y1: number; x0: number; x1: number; spread?: number; cols?: number; rows?: number }> = ({
+  y0,
+  y1,
+  x0,
+  x1,
+  spread = 200,
+  cols = 8,
+  rows = 5,
+}) => {
+  const at = (u: number, v: number): [number, number] => {
+    // v: 0 far .. 1 near; rows foreshorten toward the far edge
+    const vv = Math.pow(v, 1.25);
+    const l = x0 - spread * vv;
+    const r = x1 + spread * vv;
+    return [l + (r - l) * u, y0 + (y1 - y0) * vv];
+  };
+  const quads: React.ReactNode[] = [];
+  for (let j = 0; j < rows; j++) {
+    for (let i = 0; i < cols; i++) {
+      const p = [at(i / cols, j / rows), at((i + 1) / cols, j / rows), at((i + 1) / cols, (j + 1) / rows), at(i / cols, (j + 1) / rows)];
+      const dark = (i + j) % 2 === 1;
+      quads.push(
+        <path
+          key={`${i}-${j}`}
+          d={`M${p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" L")}Z`}
+          fill={dark ? ink.khaki : ink.paper}
+          stroke={ink.outline}
+          strokeWidth={3}
+        />,
+      );
+    }
+  }
+  const c = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)];
+  const edge = `M${c.map((q) => `${q[0]},${q[1]}`).join(" L")}Z`;
+  const lip = `M${c[3][0]},${c[3][1]} L${c[2][0]},${c[2][1]} L${c[2][0]},${c[2][1] + 46} L${c[3][0]},${c[3][1] + 46}Z`;
+  return (
+    <g>
+      <path d={edge} fill={ink.outline} transform="translate(10,14)" />
+      <path d={lip} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
+      {quads}
+      <path d={edge} fill="url(#ht-navy)" opacity={0.14} />
+      <path d={edge} fill="none" stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
+    </g>
+  );
+};
+
+/** Dusk: a brick-to-mustard banded sky above `horizon`, with a low half-set sun. */
+export const DuskSky: React.FC<{ horizon: number; sun: [number, number]; sunR?: number }> = ({ horizon, sun, sunR = 170 }) => {
+  const bands = [ink.navy, ink.navy2, ink.brick, ink.brick, ink.mustard];
+  const bh = horizon / bands.length;
+  return (
+    <g>
+      {bands.map((c, i) => (
+        <rect key={i} x={0} y={i * bh - 1} width={W} height={bh + 2} fill={c} />
+      ))}
+      <rect x={0} y={3 * bh} width={W} height={bh} fill="url(#ht-mustard)" opacity={0.75} />
+      {bands.map((_, i) => (
+        <rect key={`h${i}`} x={0} y={(i + 1) * bh - 40} width={W} height={40} fill="url(#ht-ink)" opacity={0.12} />
+      ))}
+      <circle cx={sun[0]} cy={sun[1]} r={sunR * 1.5} fill={ink.mustard} opacity={0.45} />
+      <circle cx={sun[0]} cy={sun[1]} r={sunR} fill={ink.paper} />
+      <circle cx={sun[0]} cy={sun[1]} r={sunR} fill="url(#ht-mustard)" opacity={0.6} />
+      <circle cx={sun[0]} cy={sun[1]} r={sunR} fill="none" stroke={ink.outline} strokeWidth={7} />
+      {[0, 1, 2].map((i) => (
+        <rect key={`c${i}`} x={sun[0] - sunR - 40 + i * 70} y={sun[1] - sunR * 0.3 + i * 34} width={sunR * 2 - i * 60} height={14} rx={7} fill={ink.brick} opacity={0.75} />
+      ))}
+    </g>
+  );
+};
+
+/** A dry leaf tumbling along: pointed oval, midrib and veins, rotating as it goes. */
+export const Leaf: React.FC<{ x: number; y: number; rot: number; s?: number; color?: string }> = ({ x, y, rot, s = 1, color = ink.mustard }) => (
+  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
+    <path d="M-46,0 Q-20,-30 30,-14 Q46,-6 52,0 Q46,6 30,14 Q-20,30 -46,0Z" fill={ink.outline} transform="translate(4,5)" />
+    <path d="M-46,0 Q-20,-30 30,-14 Q46,-6 52,0 Q46,6 30,14 Q-20,30 -46,0Z" fill={color} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
+    <path d="M-60,4 L52,0 M-10,0 L6,-14 M14,0 L28,-10 M-10,0 L6,14 M14,0 L28,10" stroke={ink.outline} strokeWidth={3.5} strokeLinecap="round" fill="none" />
+  </g>
+);
+
+/** A round-arched window opening (x0..x1, top of the arch at yTop, sill at ySill), clipping its children. */
+export const ArchWindow: React.FC<{ id: string; x0: number; x1: number; yTop: number; ySill: number; children: React.ReactNode }> = ({ id, x0, x1, yTop, ySill, children }) => {
+  const r = (x1 - x0) / 2;
+  const d = `M${x0},${ySill} L${x0},${yTop + r} A${r},${r} 0 0,1 ${x1},${yTop + r} L${x1},${ySill}Z`;
+  return (
+    <g>
+      <clipPath id={id}>
+        <path d={d} />
+      </clipPath>
+      <g clipPath={`url(#${id})`}>{children}</g>
+      {/* mullions */}
+      <path d={`M${(x0 + x1) / 2},${yTop} L${(x0 + x1) / 2},${ySill} M${x0},${yTop + r + 140} L${x1},${yTop + r + 140}`} stroke={ink.outline} strokeWidth={12} />
+      <path d={`M${(x0 + x1) / 2},${yTop} L${(x0 + x1) / 2},${ySill} M${x0},${yTop + r + 140} L${x1},${yTop + r + 140}`} stroke={ink.navy} strokeWidth={5} />
+      <path d={d} fill="none" stroke={ink.paper} strokeWidth={26} />
+      <path d={d} fill="none" stroke={ink.outline} strokeWidth={6} />
+      <rect x={x0 - 30} y={ySill} width={x1 - x0 + 60} height={30} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
+    </g>
+  );
+};
+
+/** Little paper stars scattered across a night sky region, faded by `k` 0..1. */
+export const NightStars: React.FC<{ x0: number; x1: number; y0: number; y1: number; k: number; seed?: number }> = ({ x0, x1, y0, y1, k, seed = 21 }) => {
+  if (k <= 0.05) return null;
+  const r = rng(seed);
+  return (
+    <g opacity={k} fill={ink.paper}>
+      {Array.from({ length: 16 }).map((_, i) => (
+        <circle key={i} cx={x0 + r() * (x1 - x0)} cy={y0 + r() * (y1 - y0)} r={2.5 + r() * 3} />
+      ))}
+    </g>
+  );
+};
```
