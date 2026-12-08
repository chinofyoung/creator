# Task 1 review package (diff vs snap/base1; note: src/episodes/ep04 changes from Ep4 Task 4 are NOT part of this task — base1 was taken after Ep4 Task 4)
```diff
diff --color -ruN docs/superpowers/sdd-ep05/snap/base1/src/CastSheetEp05.tsx src/CastSheetEp05.tsx
--- docs/superpowers/sdd-ep05/snap/base1/src/CastSheetEp05.tsx	1970-01-01 08:00:00
+++ src/CastSheetEp05.tsx	2026-12-07 15:45:19
@@ -0,0 +1,104 @@
+import React from "react";
+import { Paper } from "./kit/Paper";
+import { HalftoneDefs } from "./kit/Halftone";
+import { SafeAreaGuide } from "./kit/SafeAreaGuide";
+import { bodyFont, titleFont } from "./kit/fonts";
+import { ink } from "./kit/palette";
+import { ItalianSoldier } from "./kit/figures/ItalianSoldier";
+import { Bucket, Well } from "./kit/figures/Bucket";
+import { CityWall, Ghirlandina, MuseumCase, TwoTowers } from "./kit/figures/ItalianCities";
+import { Emperor, Pope } from "./kit/figures/PopeEmperor";
+import { Poet } from "./kit/figures/Poet";
+
+const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; color?: string }> = ({ x, y, children, size = 20, color = ink.outline }) => (
+  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={color}>
+    {children}
+  </text>
+);
+
+const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
+  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
+);
+
+const R1A = 440;
+const R1B = 772;
+const R2 = 1080;
+const R3 = 1470;
+const R4 = 1840;
+
+/** Ep 5 design-review sheet: Modena vs Bologna, 1325. */
+export const CastSheetEp05: React.FC = () => {
+  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
+  const s = 0.55;
+  return (
+    <Paper>
+      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
+        <HalftoneDefs />
+        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
+          CAST SHEET
+        </text>
+        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
+          WEIRD HISTORY · EP05
+        </text>
+
+        {/* Row 1a: Modena */}
+        <Ground x0={50} x1={1030} y={R1A} />
+        <ItalianSoldier x={col(0, 4) - 20} y={R1A} scale={s} city="modena" pose="tiptoe" phase={0} expression="sneaky" />
+        <Label x={col(0, 4)} y={R1A + 32}>MODENA · TIPTOE</Label>
+        <ItalianSoldier x={col(1, 4)} y={R1A} scale={s} city="modena" pose="carryBucket" phase={0.1} expression="sneaky" variant={1} />
+        <Label x={col(1, 4)} y={R1A + 32}>CARRYBUCKET</Label>
+        <ItalianSoldier x={col(2, 4)} y={R1A} scale={s} city="modena" pose="cheer" phase={0.25} expression="proud" variant={2} banner />
+        <Label x={col(2, 4)} y={R1A + 32}>CHEER · BANNER</Label>
+        <ItalianSoldier x={col(3, 4) - 20} y={R1A} scale={s} city="modena" pose="stand" expression="nervous" facing="left" />
+        <Label x={col(3, 4)} y={R1A + 32}>STAND · NERVOUS</Label>
+
+        {/* Row 1b: Bologna */}
+        <Ground x0={50} x1={1030} y={R1B} />
+        <ItalianSoldier x={col(0, 4) - 10} y={R1B} scale={s} city="bologna" pose="march" phase={0.1} expression="proud" banner />
+        <Label x={col(0, 4)} y={R1B + 32}>BOLOGNA · MARCH</Label>
+        <ItalianSoldier x={col(1, 4) - 70} y={R1B} scale={s} city="bologna" pose="charge" phase={0.1} variant={2} />
+        <Label x={col(1, 4)} y={R1B + 32}>CHARGE</Label>
+        <ItalianSoldier x={col(2, 4) - 30} y={R1B} scale={s} city="bologna" pose="herald" expression="neutral" variant={1} scrollText={["RETURN", "OUR", "BUCKET"]} />
+        <Label x={col(2, 4)} y={R1B + 32}>HERALD</Label>
+        <ItalianSoldier x={col(3, 4) - 30} y={R1B} scale={s} city="bologna" pose="sit" expression="glum" />
+        <Label x={col(3, 4)} y={R1B + 32}>SIT · GLUM</Label>
+
+        {/* Row 2: the bucket at three swings, the well with and without it */}
+        <Ground x0={50} x1={1030} y={R2} />
+        {[-1, 0, 1].map((sw, i) => (
+          <g key={sw}>
+            <Bucket x={120 + i * 150} y={R2 - 20} scale={0.55} swing={sw} ropeLength={110} />
+            <Label x={120 + i * 150} y={R2 + 32}>{`SWING ${sw}`}</Label>
+          </g>
+        ))}
+        <Well x={650} y={R2} scale={0.44} hasBucket />
+        <Label x={650} y={R2 + 32}>WELL · BUCKET</Label>
+        <Well x={885} y={R2} scale={0.44} hasBucket={false} />
+        <Label x={885} y={R2 + 32}>WELL · EMPTY</Label>
+
+        {/* Row 3: the two cities, the wall, the museum */}
+        <Ground x0={50} x1={1030} y={R3} />
+        <Ghirlandina x={140} y={R3} scale={0.33} />
+        <Label x={140} y={R3 + 32} color={ink.navy}>GHIRLANDINA</Label>
+        <TwoTowers x={340} y={R3} scale={0.32} />
+        <Label x={340} y={R3 + 32} color={ink.brick}>TWO TOWERS</Label>
+        <CityWall x={600} y={R3} scale={0.4} width={600} gate />
+        <Label x={600} y={R3 + 32}>CITY WALL · GATE</Label>
+        <MuseumCase x={880} y={R3} scale={0.5}>
+          <Bucket x={0} y={0} scale={1} />
+        </MuseumCase>
+        <Label x={880} y={R3 + 32}>MUSEUM CASE</Label>
+
+        {/* Row 4: the powers behind it, and the poet */}
+        <Ground x0={50} x1={1030} y={R4} />
+        <Pope x={170} y={R4} scale={0.45} />
+        <Label x={170} y={R4 + 32}>POPE</Label>
+        <Emperor x={450} y={R4} scale={0.45} />
+        <Label x={450} y={R4 + 32}>EMPEROR</Label>
+        <Poet x={740} y={R4} scale={0.8} writing={0.6} />
+        <Label x={820} y={R4 + 32}>POET · WRITING 0.6</Label>
+      </svg>
+      <SafeAreaGuide />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep05/snap/base1/src/Root.tsx	2026-12-07 15:31:45
+++ src/Root.tsx	2026-12-07 15:46:48
@@ -6,6 +6,7 @@
 import { CastSheetEp02 } from "./CastSheetEp02";
 import { CastSheetEp03 } from "./CastSheetEp03";
 import { CastSheetEp04 } from "./CastSheetEp04";
+import { CastSheetEp05 } from "./CastSheetEp05";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 import { Ep02 } from "./episodes/ep02/Ep02";
@@ -24,6 +25,7 @@
       <Still id="CastSheetEp02" component={CastSheetEp02} width={1080} height={1920} />
       <Still id="CastSheetEp03" component={CastSheetEp03} width={1080} height={1920} />
       <Still id="CastSheetEp04" component={CastSheetEp04} width={1080} height={1920} />
+      <Still id="CastSheetEp05" component={CastSheetEp05} width={1080} height={1920} />
       <Composition
         id="Ep01"
         component={Ep01}
diff --color -ruN docs/superpowers/sdd-ep05/snap/base1/src/kit/figures/Bucket.tsx src/kit/figures/Bucket.tsx
--- docs/superpowers/sdd-ep05/snap/base1/src/kit/figures/Bucket.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Bucket.tsx	2026-12-07 15:46:30
@@ -0,0 +1,269 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, offFor, ParentScale, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
+
+/**
+ * Ep 5 props: the stolen oak bucket (La Secchia Rapita) and Bologna's town well.
+ * x,y = base centre on the ground. Palette inks only.
+ */
+
+// ---- Bucket -------------------------------------------------------------------------------
+
+/** Height of the rope handle's apex above the bucket's base, at scale 1 (where a hand or hook grabs it). */
+export const BUCKET_HANDLE_TOP = 212;
+/** Height of the bucket's rim above its base, at scale 1. */
+export const BUCKET_RIM = 140;
+/** Half-width of the bucket at the rim, at scale 1. */
+export const BUCKET_HALF_W = 66;
+
+export type BucketProps = {
+  /** Base centre (bottom of the bucket) at swing 0, in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 140 px tall to the rim, 132 px wide; the rope handle peaks 212 px above the base. */
+  scale?: number;
+  /** -1..1 swings the bucket on its rope (±24°), pivoting at the top of the hanging rope (or the handle apex). */
+  swing?: number;
+  /** Extra rope rising straight up from the handle apex, in local units. Default 0 (handle only). */
+  ropeLength?: number;
+  /** Mirror (rope knots on the other side). Default "right". */
+  facing?: "left" | "right";
+};
+
+const TOP_Y = -BUCKET_RIM;
+const HT = BUCKET_HALF_W; // half-width at the rim
+const HB = 54; // half-width at the base
+const halfAt = (y: number) => HB + ((HT - HB) * (y / TOP_Y));
+const BODY = `M${-HT},${TOP_Y} L${-HB},-4 Q0,10 ${HB},-4 L${HT},${TOP_Y}Z`;
+const EAR_Y = -176;
+
+/** An oak well bucket: tapered staves, three iron bands with rivets, two tall ear staves and a twisted rope bail. */
+export const Bucket: React.FC<BucketProps> = ({ x, y, scale = 1, swing = 0, ropeLength = 0, facing = "right" }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.3;
+  const id = useFigureId("bucket");
+  const dir = facing === "left" ? -1 : 1;
+  const pivotY = -BUCKET_HANDLE_TOP - ropeLength;
+  const deg = Math.max(-1, Math.min(1, swing)) * 24;
+  // stave seams, spaced like a cylinder seen front-on
+  const seams = [-0.86, -0.58, -0.3, 0, 0.3, 0.58, 0.86];
+  const bands = [-122, -72, -22];
+  const earX = HT - 10;
+  const bail = `M${-earX},${EAR_Y + 12} C${-earX + 2},${-BUCKET_HANDLE_TOP - 22} ${earX - 2},${-BUCKET_HANDLE_TOP - 22} ${earX},${EAR_Y + 12}`;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <g transform={`rotate(${fmt(deg)} 0 ${pivotY})`}>
+        {ropeLength > 0 && (
+          <Limb d={`M0,${pivotY} L0,${-BUCKET_HANDLE_TOP + 2}`} width={9} color={ink.khaki} w={w * 0.8} off={off * 0.5} />
+        )}
+        {/* rope bail behind the rim (the far half shows through the mouth) */}
+        <Limb d={bail} width={9} color={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.6} />
+        {!lod && (
+          <path
+            d={bail}
+            stroke={ink.outline}
+            strokeWidth={9}
+            strokeDasharray="2.2 7"
+            fill="none"
+            opacity={0.55}
+            transform={`translate(${off * 0.6},${off * 0.4})`}
+          />
+        )}
+        {/* ear staves rising above the rim, each with a hole the rope is knotted through */}
+        {[-1, 1].map((s) => (
+          <g key={s}>
+            <Plate d={`M${s * (earX - 9)},${TOP_Y + 6} L${s * (earX - 9)},${EAR_Y} Q${s * earX},${EAR_Y - 10} ${s * (earX + 9)},${EAR_Y} L${s * (earX + 9)},${TOP_Y + 6}Z`} fill={ink.mustard} w={w * 0.85} off={off * 0.5} ht="ht-khaki" htOpacity={0.5} />
+            <circle cx={s * earX} cy={EAR_Y + 12} r={4.5} fill={ink.outline} />
+            <Plate d={ell(s * earX, EAR_Y + 12, 9, 8)} fill={ink.khaki} w={w * 0.7} off={off * 0.3} />
+          </g>
+        ))}
+        {/* the body */}
+        <defs>
+          <clipPath id={`${id}-b`}>
+            <path d={BODY} />
+          </clipPath>
+        </defs>
+        <Plate d={BODY} fill={ink.mustard} w={w} off={off} />
+        <g clipPath={`url(#${id}-b)`}>
+          {/* alternate staves a shade darker, and the shaded side */}
+          {seams.slice(0, -1).map((s, i) =>
+            i % 2 === 0 ? (
+              <path
+                key={s}
+                d={`M${fmt(s * HT)},${TOP_Y} L${fmt(seams[i + 1] * HT)},${TOP_Y} L${fmt(seams[i + 1] * HB)},10 L${fmt(s * HB)},10Z`}
+                fill="url(#ht-khaki)"
+                opacity={0.55}
+              />
+            ) : null,
+          )}
+          <path d={`M${HT * 0.5},${TOP_Y} L${HT + 4},${TOP_Y} L${HB + 4},10 L${HB * 0.5},10Z`} fill="url(#ht-brick)" opacity={0.35} />
+          {!lod && (
+            <g stroke={ink.outline} strokeWidth={w * 0.3} fill="none" opacity={0.45} strokeLinecap="round">
+              <path d="M-44,-110 q4,-14 0,-24 M-14,-96 q-3,-16 1,-30 M22,-50 q4,-12 0,-26 M46,-104 q-3,-12 0,-22 M-30,-44 q3,-10 0,-20" />
+            </g>
+          )}
+        </g>
+        {seams.map((s) => (
+          <path key={s} d={`M${fmt(s * HT)},${TOP_Y + 4} L${fmt(s * HB)},${fmt(-4 + 10 * (1 - s * s))}`} stroke={ink.outline} strokeWidth={w * 0.5} />
+        ))}
+        {/* iron bands, curving round the front of the bucket */}
+        {bands.map((by) => {
+          const h = halfAt(by);
+          const h2 = halfAt(by + 14);
+          const d = `M${fmt(-h - 3)},${by} Q0,${by + 12} ${fmt(h + 3)},${by} L${fmt(h2 + 3)},${by + 14} Q0,${by + 26} ${fmt(-h2 - 3)},${by + 14}Z`;
+          return (
+            <g key={by}>
+              <Plate d={d} fill={ink.navy} w={w * 0.8} off={off * 0.5} />
+              {!lod && <path d={`M${fmt(-h * 0.7)},${by + 4} Q0,${by + 14} ${fmt(h * 0.2)},${by + 9}`} stroke={ink.paper} strokeWidth={2.2} fill="none" opacity={0.55} />}
+              {[-0.62, 0, 0.62].map((t) => (
+                <circle key={t} cx={fmt(t * h)} cy={fmt(by + 7 + 6 * (1 - t * t))} r={lod ? 3 : 2.6} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.25} />
+              ))}
+            </g>
+          );
+        })}
+        {/* the mouth: rim ring and the dark inside */}
+        <Plate d={ell(0, TOP_Y, HT, 15)} fill={ink.mustard} w={w * 0.9} off={off * 0.5} />
+        <path d={ell(0, TOP_Y + 1, HT - 9, 10)} fill={ink.outline} />
+        <path d={`M${-HT + 12},${TOP_Y + 3} Q0,${TOP_Y + 14} ${HT - 12},${TOP_Y + 3} Q0,${TOP_Y + 9} ${-HT + 12},${TOP_Y + 3}Z`} fill={ink.navy2} opacity={0.9} />
+        {/* the near half of the bail, knotted round each ear */}
+        {[-1, 1].map((s) => (
+          <g key={s}>
+            <Plate d={ell(s * (earX + 2), EAR_Y + 22, 9, 7)} fill={ink.khaki} w={w * 0.7} off={off * 0.3} />
+            <Limb d={`M${s * (earX + 4)},${EAR_Y + 26} q${s * 8},14 ${s * 4},26`} width={6} color={ink.khaki} w={w * 0.6} off={off * 0.3} />
+          </g>
+        ))}
+      </g>
+    </g>
+  );
+};
+
+// ---- Well ---------------------------------------------------------------------------------
+
+/** Height of the well's stone rim above the ground, at scale 1 (sit a figure here). */
+export const WELL_RIM_Y = -150;
+/**
+ * Seat height for a figure perched on the front lip of the rim, at scale 1. To sit an ItalianSoldier there:
+ *   <ItalianSoldier x={wx - 60 * ws} y={wy + WELL_SEAT_Y * ws - SOLDIER_SEAT_Y * s} scale={s} pose="sit" seat={false} />
+ * drawn after the Well (his legs dangle in front of the stone drum).
+ */
+export const WELL_SEAT_Y = WELL_RIM_Y + 24;
+/** Half-width of the stone drum, at scale 1. */
+export const WELL_HALF_W = 170;
+/** Where the hanging bucket's base sits in well-local units (for animating it off the rope). */
+export const WELL_BUCKET: [number, number] = [0, -176];
+/** Scale of the hanging bucket relative to the well. */
+export const WELL_BUCKET_SCALE = 0.56;
+
+export type WellProps = {
+  /** Base centre of the stone drum on the ground. */
+  x: number;
+  y: number;
+  /** 1 = about 350 px wide and 580 px tall to the roof ridge; the rim is 150 px up. */
+  scale?: number;
+  /** Hang the bucket on the rope (true) or leave just the empty hook (false). Default true. */
+  hasBucket?: boolean;
+  /** -1..1 swing of the bucket (or the empty hook). Default 0. */
+  swing?: number;
+};
+
+const WINDLASS_Y = -400;
+
+/** A round stone town well with a wooden frame, a windlass and crank, and a little tiled roof. */
+export const Well: React.FC<WellProps> = ({ x, y, scale = 1, hasBucket = true, swing = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.3;
+  const id = useFigureId("well");
+  const R = WELL_HALF_W;
+  const rim = WELL_RIM_Y;
+  const drum = `M${-R},${rim} L${-R},-8 Q0,16 ${R},-8 L${R},${rim}Z`;
+  const bucketTop = WELL_BUCKET[1] - BUCKET_HANDLE_TOP * WELL_BUCKET_SCALE;
+  const ropeEnd = hasBucket ? bucketTop : -250;
+  const hookDeg = Math.max(-1, Math.min(1, swing)) * 18;
+  // stone courses: rows of blocks, staggered, bowing with the drum
+  const rows = [-118, -84, -50, -16];
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale},${scale})`}>
+      {/* back posts */}
+      {[-1, 1].map((s) => (
+        <Plate key={s} d={`M${s * 150 - 13},${rim + 10} L${s * 150 - 13},-470 L${s * 150 + 13},-470 L${s * 150 + 13},${rim + 10}Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
+      ))}
+      {/* roof */}
+      <Plate d="M-200,-450 L0,-580 L200,-450 L186,-436 L0,-556 L-186,-436Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
+      <Plate d="M-176,-462 L0,-574 L176,-462 L176,-446 L0,-552 L-176,-446Z" fill={ink.brick} w={w * 0.6} off={0} />
+      {!lod && (
+        <g stroke={ink.outline} strokeWidth={w * 0.35} opacity={0.6}>
+          {[-140, -100, -60, -20, 20, 60, 100, 140].map((rx) => (
+            <path key={rx} d={`M${rx},${-450 - (200 - Math.abs(rx)) * 0.62} L${rx * 1.06},${-446 - (200 - Math.abs(rx)) * 0.55}`} />
+          ))}
+        </g>
+      )}
+      {/* windlass log with the rope coiled round it, and the crank */}
+      <Plate d={`M-150,${WINDLASS_Y - 16} L150,${WINDLASS_Y - 16} L150,${WINDLASS_Y + 16} L-150,${WINDLASS_Y + 16}Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.4} />
+      <Plate d={`M-36,${WINDLASS_Y - 19} L36,${WINDLASS_Y - 19} L36,${WINDLASS_Y + 19} L-36,${WINDLASS_Y + 19}Z`} fill={ink.khaki} w={w * 0.8} off={off * 0.5} />
+      {!lod && (
+        <g stroke={ink.outline} strokeWidth={w * 0.45}>
+          {[-30, -20, -10, 0, 10, 20, 30].map((cx) => (
+            <path key={cx} d={`M${cx - 4},${WINDLASS_Y - 18} L${cx + 4},${WINDLASS_Y + 18}`} />
+          ))}
+        </g>
+      )}
+      <Limb d={`M163,${WINDLASS_Y} L196,${WINDLASS_Y} L196,${WINDLASS_Y + 50} L214,${WINDLASS_Y + 50}`} width={9} color={ink.navy} w={w * 0.7} off={off * 0.4} />
+      {/* the rope down to the bucket (or the empty hook) */}
+      <g transform={`rotate(${fmt(hasBucket ? Math.max(-1, Math.min(1, swing)) * 8 : hookDeg)} 0 ${WINDLASS_Y + 16})`}>
+        <Limb d={`M0,${WINDLASS_Y + 16} L0,${ropeEnd + (hasBucket ? 2 : 0)}`} width={8} color={ink.khaki} w={w * 0.7} off={off * 0.4} />
+        {!hasBucket && (
+          <path d={`M0,${ropeEnd} L0,${ropeEnd + 18} Q0,${ropeEnd + 36} 14,${ropeEnd + 32} Q22,${ropeEnd + 26} 16,${ropeEnd + 18}`} stroke={ink.outline} strokeWidth={w * 0.9} fill="none" strokeLinecap="round" />
+        )}
+      </g>
+      {/* inside of the drum (the dark water shaft), behind the bucket */}
+      <Plate d={ell(0, rim, R, 30)} fill={ink.paper} w={w} off={off * 0.5} />
+      <path d={ell(0, rim + 2, R - 22, 18)} fill={ink.outline} />
+      <path d={`M${-R + 40},${rim + 8} Q0,${rim + 22} ${R - 40},${rim + 8} Q0,${rim + 16} ${-R + 40},${rim + 8}Z`} fill={ink.navy} />
+      {hasBucket && (
+        <ParentScale.Provider value={screen}>
+          <Bucket x={WELL_BUCKET[0]} y={WELL_BUCKET[1]} scale={WELL_BUCKET_SCALE} swing={swing * 0.35} />
+        </ParentScale.Provider>
+      )}
+      {/* stone drum */}
+      <defs>
+        <clipPath id={`${id}-d`}>
+          <path d={drum} />
+        </clipPath>
+      </defs>
+      <Plate d={drum} fill={ink.paper} w={w} off={off} />
+      <g clipPath={`url(#${id}-d)`}>
+        <rect x={R * 0.35} y={rim} width={R} height={200} fill="url(#ht-khaki)" opacity={0.6} />
+        {rows.map((ry, ri) => {
+          const bow = (ry - rim) * 0 + 12;
+          const n = 6;
+          const stagger = ri % 2 === 0 ? 0 : 0.5;
+          return (
+            <g key={ry}>
+              <path d={`M${-R},${ry} Q0,${ry + bow + 8} ${R},${ry}`} stroke={ink.outline} strokeWidth={w * 0.55} fill="none" />
+              {Array.from({ length: n + 1 }).map((_, i) => {
+                const t = (i + stagger) / n;
+                const a = Math.PI * t;
+                const bx = -Math.cos(a) * R;
+                return <path key={i} d={`M${fmt(bx)},${fmt(ry - 34 + bow * Math.sin(a))} L${fmt(bx)},${fmt(ry + bow * Math.sin(a) + 4)}`} stroke={ink.outline} strokeWidth={w * 0.5} />;
+              })}
+              {ri % 2 === 1 && !lod && <path d={`M${-R * 0.55},${ry - 18} l26,0`} stroke={ink.khaki} strokeWidth={10} opacity={0.6} />}
+            </g>
+          );
+        })}
+      </g>
+      {/* front of the rim stones */}
+      <path d={`M${-R},${rim} Q0,${rim + 60} ${R},${rim}`} stroke={ink.outline} strokeWidth={w * 0.8} fill="none" />
+      {!lod &&
+        [-0.8, -0.45, 0, 0.45, 0.8].map((t) => (
+          <path key={t} d={`M${fmt(t * R)},${fmt(rim + 30 * Math.sqrt(1 - t * t) - 2)} L${fmt(t * R * 1.02)},${fmt(rim + 30 * Math.sqrt(1 - t * t) + 16)}`} stroke={ink.outline} strokeWidth={w * 0.5} />
+        ))}
+      <path d={`M${-R - 10},0 L${R + 10},0`} stroke={ink.outline} strokeWidth={w} />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base1/src/kit/figures/ItalianCities.tsx src/kit/figures/ItalianCities.tsx
--- docs/superpowers/sdd-ep05/snap/base1/src/kit/figures/ItalianCities.tsx	1970-01-01 08:00:00
+++ src/kit/figures/ItalianCities.tsx	2026-12-07 15:40:02
@@ -0,0 +1,348 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, offFor, ParentScale, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
+
+/**
+ * Ep 5 buildings: Modena's Ghirlandina, Bologna's Two Towers, a city wall with a gate, and a museum case.
+ * x,y = base centre on the ground. Modena reads mustard/navy, Bologna brick/paper.
+ */
+
+type BaseProps = { x: number; y: number; scale?: number };
+
+const useInk = (scale: number, lodAt = 0.3) => {
+  const screen = useScreenScale(scale);
+  return { screen, w: strokeFor(screen, Math.abs(scale)), off: offFor(screen, Math.abs(scale)), lod: screen < lodAt };
+};
+
+/** Round-headed (Romanesque) arch opening from x0..x1, standing on yb, springing at ys. */
+const roundArch = (x0: number, x1: number, yb: number, ys: number) => {
+  const r = (x1 - x0) / 2;
+  return `M${x0},${yb} L${x0},${ys} A${r},${r} 0 0,1 ${x1},${ys} L${x1},${yb}Z`;
+};
+
+// ---- Ghirlandina --------------------------------------------------------------------------
+
+export type GhirlandinaProps = BaseProps & {
+  /** 1 = about 1080 px tall to the weathervane and 170 px wide at the base. */
+  scale?: number;
+  /** Mirror (unused visually; for API symmetry). */
+  facing?: "left" | "right";
+};
+
+/** Modena's Ghirlandina: a tall, slender Romanesque bell tower, octagonal belfry with its "garland" balustrades, and a stone spire. */
+export const Ghirlandina: React.FC<GhirlandinaProps> = ({ x, y, scale = 1 }) => {
+  const { w, off, lod } = useInk(scale);
+  const id = useFigureId("ghir");
+  const H = 75; // half-width of the square shaft
+  const SHAFT = `M${-H},0 L${-H},-600 L${H},-600 L${H},0Z`;
+  const floors = [0, -120, -230, -340, -470, -600];
+  const O = 54; // half-width of the octagon
+  const spireBase = -748;
+  const tip = -1010;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale},${scale})`}>
+      {/* spire (behind the top balustrade) */}
+      <Plate d={`M${-O + 6},${spireBase} L0,${tip} L${O - 6},${spireBase}Z`} fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.45} />
+      {!lod && <path d={`M-14,${spireBase} L0,${tip} M14,${spireBase} L0,${tip}`} stroke={ink.outline} strokeWidth={w * 0.45} opacity={0.6} />}
+      {!lod && [0.25, 0.5, 0.72].map((t) => (
+        <path key={t} d={`M${fmt(-(O - 6) * (1 - t))},${fmt(spireBase + (tip - spireBase) * t)} L${fmt((O - 6) * (1 - t))},${fmt(spireBase + (tip - spireBase) * t)}`} stroke={ink.paper} strokeWidth={2.4} opacity={0.5} />
+      ))}
+      <circle cx={0} cy={tip - 8} r={10} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
+      <path d={`M0,${tip - 18} L0,${tip - 60} M0,${tip - 52} L22,${tip - 46} L0,${tip - 40}`} stroke={ink.outline} strokeWidth={w * 0.8} fill={ink.mustard} strokeLinejoin="round" strokeLinecap="round" />
+
+      {/* octagonal belfry */}
+      <Plate d={`M${-O},-600 L${-O},${spireBase} L${O},${spireBase} L${O},-600Z`} fill={ink.mustard} w={w} off={off} ht="ht-mustard" htOpacity={0.3} />
+      <rect x={O * 0.35} y={spireBase} width={O * 0.65} height={148} fill="url(#ht-navy)" opacity={0.3} />
+      <path d={`M${-O * 0.4},-600 L${-O * 0.4},${spireBase} M${O * 0.4},-600 L${O * 0.4},${spireBase}`} stroke={ink.outline} strokeWidth={w * 0.45} opacity={0.7} />
+      {[-O * 0.7, 0, O * 0.7].map((cx) => (
+        <path key={cx} d={roundArch(cx - 11, cx + 11, -620, -706)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.6} />
+      ))}
+      {/* garland balustrades with corner pinnacles */}
+      {[
+        [-600, H + 8],
+        [spireBase, O + 8],
+      ].map(([by, hw]) => (
+        <g key={by}>
+          <Plate d={`M${-hw},${by} L${hw},${by} L${hw},${by - 22} L${-hw},${by - 22}Z`} fill={ink.paper} w={w * 0.85} off={off * 0.5} />
+          {!lod &&
+            Array.from({ length: Math.round(hw / 9) }).map((_, i) => {
+              const bx = -hw + 9 + i * 18;
+              return <path key={i} d={`M${bx},${by - 3} L${bx},${by - 19}`} stroke={ink.outline} strokeWidth={w * 0.45} />;
+            })}
+          {[-1, 1].map((s) => (
+            <Plate key={s} d={`M${s * hw - 7},${by - 22} L${s * hw},${by - 58} L${s * hw + 7},${by - 22}Z`} fill={ink.paper} w={w * 0.7} off={off * 0.4} />
+          ))}
+        </g>
+      ))}
+
+      {/* square Romanesque shaft */}
+      <defs>
+        <clipPath id={`${id}-s`}>
+          <path d={SHAFT} />
+        </clipPath>
+      </defs>
+      <Plate d={SHAFT} fill={ink.mustard} w={w} off={off} ht="ht-mustard" htOpacity={0.3} />
+      <g clipPath={`url(#${id}-s)`}>
+        <rect x={H * 0.4} y={-620} width={H} height={640} fill="url(#ht-navy)" opacity={0.3} />
+      </g>
+      {/* corner pilasters */}
+      {[-1, 1].map((s) => (
+        <path key={s} d={`M${s * (H - 10)},0 L${s * (H - 10)},-600`} stroke={ink.outline} strokeWidth={w * 0.45} opacity={0.7} />
+      ))}
+      {/* string courses, each with a little row of Lombard arches under it */}
+      {floors.slice(1).map((fy) => (
+        <g key={fy}>
+          <Plate d={`M${-H - 6},${fy} L${H + 6},${fy} L${H + 6},${fy + 10} L${-H - 6},${fy + 10}Z`} fill={ink.paper} w={w * 0.7} off={off * 0.4} />
+          {!lod &&
+            Array.from({ length: 7 }).map((_, i) => {
+              const ax = -H + 12 + i * 21;
+              return <path key={i} d={`M${ax - 8},${fy + 22} A8,8 0 0,1 ${ax + 8},${fy + 22}`} stroke={ink.outline} strokeWidth={w * 0.4} fill="none" />;
+            })}
+        </g>
+      ))}
+      {/* openings: slits low down, then bifore and a trifora toward the bells */}
+      <path d={roundArch(-7, 7, -40, -86)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.5} />
+      <path d={roundArch(-8, 8, -160, -196)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.5} />
+      {[-18, 18].map((cx) => (
+        <path key={cx} d={roundArch(cx - 11, cx + 11, -256, -300)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.55} />
+      ))}
+      {[-22, 22].map((cx) => (
+        <path key={cx} d={roundArch(cx - 13, cx + 13, -366, -420)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.55} />
+      ))}
+      {[-36, 0, 36].map((cx) => (
+        <path key={cx} d={roundArch(cx - 13, cx + 13, -490, -560)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.55} />
+      ))}
+      {!lod && <circle cx={0} cy={-534} r={8} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} />}
+      <path d={`M${-H - 14},0 L${H + 14},0`} stroke={ink.outline} strokeWidth={w} />
+    </g>
+  );
+};
+
+// ---- Two Towers ---------------------------------------------------------------------------
+
+export type TwoTowersProps = BaseProps & {
+  /** 1 = about 1100 px tall (Asinelli) and 300 px wide; the Garisenda is about half as tall. */
+  scale?: number;
+  /** "right" puts the leaning Garisenda on the right (default); "left" mirrors the pair. */
+  facing?: "left" | "right";
+  /** Lean of the Garisenda in degrees (exaggerated from the real 4°). Default 7. */
+  lean?: number;
+};
+
+const brickHoles = (x0: number, x1: number, y0: number, y1: number, seed: number) => {
+  const out: [number, number][] = [];
+  let r = seed;
+  for (let yy = y0 - 40; yy > y1 + 40; yy -= 70) {
+    r = (r * 9301 + 49297) % 233280;
+    const t = r / 233280;
+    out.push([x0 + 14 + (x1 - x0 - 28) * t, yy]);
+  }
+  return out;
+};
+
+/** Bologna's Two Towers: the tall, slender Asinelli and the short Garisenda leaning beside it. Plain brick. */
+export const TwoTowers: React.FC<TwoTowersProps> = ({ x, y, scale = 1, facing = "right", lean = 7 }) => {
+  const { w, off, lod } = useInk(scale);
+  const dir = facing === "left" ? -1 : 1;
+  const AX = -60;
+  const AH = 50;
+  const ATOP = -1000;
+  const GX = 92;
+  const GH = 56;
+  const GTOP = -540;
+  const asinelli = `M${AX - AH},0 L${AX - AH + 6},${ATOP} L${AX + AH - 6},${ATOP} L${AX + AH},0Z`;
+  const garisenda = `M${GX - GH},14 L${GX - GH + 4},${GTOP} L${GX + GH - 4},${GTOP} L${GX + GH},14Z`;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {/* Asinelli: overhanging parapet and the little lantern on top */}
+      <Plate d={`M${AX - 24},${ATOP - 40} L${AX - 24},${ATOP - 96} L${AX + 24},${ATOP - 96} L${AX + 24},${ATOP - 40}Z`} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
+      <path d={roundArch(AX - 9, AX + 9, ATOP - 50, ATOP - 76)} fill={ink.outline} />
+      <Plate d={`M${AX - 32},${ATOP - 96} L${AX},${ATOP - 124} L${AX + 32},${ATOP - 96}Z`} fill={ink.paper} w={w * 0.8} off={off * 0.5} />
+      <Plate d={asinelli} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
+      <path d={`M${AX + AH * 0.35},0 L${AX + AH * 0.32},${ATOP} L${AX + AH - 6},${ATOP} L${AX + AH},0Z`} fill="url(#ht-navy)" opacity={0.25} />
+      <Plate d={`M${AX - AH - 4},${ATOP} L${AX + AH + 4},${ATOP} L${AX + AH + 4},${ATOP - 40} L${AX - AH - 4},${ATOP - 40}Z`} fill={ink.brick} w={w} off={off * 0.5} />
+      {!lod && (
+        <g>
+          {Array.from({ length: 6 }).map((_, i) => (
+            <path key={i} d={`M${AX - AH + 6 + i * 18},${ATOP - 40} L${AX - AH + 6 + i * 18},${ATOP - 18}`} stroke={ink.paper} strokeWidth={4} />
+          ))}
+          {brickHoles(AX - AH, AX + AH, 0, ATOP, 7).map(([hx, hy], i) => (
+            <rect key={i} x={hx - 4} y={hy - 4} width={8} height={8} fill={ink.outline} opacity={0.7} />
+          ))}
+        </g>
+      )}
+      {[-300, -620, -880].map((wy) => (
+        <path key={wy} d={roundArch(AX - 8, AX + 8, wy, wy - 22)} fill={ink.outline} />
+      ))}
+      {/* the arcaded little fortress at the Asinelli's foot */}
+      <Plate d={`M${AX - AH - 26},0 L${AX - AH - 26},-110 L${AX + AH + 14},-110 L${AX + AH + 14},0Z`} fill={ink.paper} w={w} off={off} ht="ht-brick" htOpacity={0.15} />
+      {[-1, 0, 1].map((i) => (
+        <path key={i} d={roundArch(AX - 6 + i * 40 - 13, AX - 6 + i * 40 + 13, 0, -48)} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.5} />
+      ))}
+      {[0, 1, 2, 3, 4, 5].map((i) => (
+        <Plate key={i} d={`M${AX - AH - 26 + i * 25},-110 L${AX - AH - 26 + i * 25},-128 L${AX - AH - 12 + i * 25},-128 L${AX - AH - 12 + i * 25},-110Z`} fill={ink.paper} w={w * 0.6} off={off * 0.3} />
+      ))}
+
+      {/* Garisenda: shorter, stockier, leaning hard away */}
+      <g transform={`rotate(${lean} ${GX} 0)`}>
+        <Plate d={garisenda} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.45} />
+        <path d={`M${GX + GH * 0.3},14 L${GX + GH * 0.28},${GTOP} L${GX + GH - 4},${GTOP} L${GX + GH},14Z`} fill="url(#ht-navy)" opacity={0.3} />
+        <Plate d={`M${GX - GH + 2},${GTOP} L${GX + GH - 2},${GTOP} L${GX + GH - 2},${GTOP + 16} L${GX - GH + 2},${GTOP + 16}Z`} fill={ink.paper} w={w * 0.7} off={off * 0.4} />
+        {!lod &&
+          brickHoles(GX - GH, GX + GH, 0, GTOP, 3).map(([hx, hy], i) => <rect key={i} x={hx - 4} y={hy - 4} width={8} height={8} fill={ink.outline} opacity={0.7} />)}
+        {[-200, -420].map((wy) => (
+          <path key={wy} d={roundArch(GX - 9, GX + 9, wy, wy - 24)} fill={ink.outline} />
+        ))}
+      </g>
+      <path d={`M${AX - AH - 50},0 L${GX + GH + 60},0`} stroke={ink.outline} strokeWidth={w} />
+    </g>
+  );
+};
+
+// ---- City wall ----------------------------------------------------------------------------
+
+export type CityWallProps = BaseProps & {
+  /** 1 = wall 300 px tall (gate tower 460). */
+  scale?: number;
+  /** Wall length in local units (centred on x). Default 800. */
+  width?: number;
+  /** Draw a gate tower with an arched gateway at the centre. Default true. */
+  gate?: boolean;
+  /** 0..1 swings the gate doors open. Default 0. */
+  open?: number;
+  /** Brick (Bologna, default) or mustard stone (Modena). */
+  tint?: "brick" | "mustard";
+  facing?: "left" | "right";
+};
+
+/** A crenellated medieval city wall in brick courses, with an optional gate tower and wooden doors. */
+export const CityWall: React.FC<CityWallProps> = ({ x, y, scale = 1, width = 800, gate = true, open = 0, tint = "brick" }) => {
+  const { w, off, lod } = useInk(scale);
+  const id = useFigureId("wall");
+  const stone = tint === "brick" ? ink.brick : ink.mustard;
+  const ht = tint === "brick" ? "ht-brick" : "ht-mustard";
+  const half = width / 2;
+  const WH = 300;
+  const GW = 110; // half-width of the gate tower
+  const TH = 460;
+  const wall = `M${-half},0 L${-half},${-WH} L${half},${-WH} L${half},0Z`;
+  const merlons = (x0: number, x1: number, top: number) => {
+    const n = Math.max(1, Math.floor((x1 - x0) / 60));
+    const step = (x1 - x0) / n;
+    return Array.from({ length: n }).map((_, i) => {
+      const mx = x0 + i * step + step * 0.18;
+      return <Plate key={`${top}-${i}`} d={`M${fmt(mx)},${top} L${fmt(mx)},${top - 40} L${fmt(mx + step * 0.64)},${top - 40} L${fmt(mx + step * 0.64)},${top}Z`} fill={stone} w={w * 0.85} off={off * 0.5} ht={ht} htOpacity={0.3} />;
+    });
+  };
+  const doorW = 66;
+  const doorTop = -200;
+  const leaf = (s: number) => {
+    const wv = doorW * (1 - open * 0.85);
+    return `M${s * 0},0 L${s * 0},${doorTop + (open > 0 ? 6 * open : 0)} L${s * wv},${doorTop} L${s * wv},0Z`;
+  };
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale},${scale})`}>
+      {merlons(-half, half, -WH)}
+      <defs>
+        <clipPath id={`${id}-w`}>
+          <path d={wall} />
+        </clipPath>
+      </defs>
+      <Plate d={wall} fill={stone} w={w} off={off} ht={ht} htOpacity={0.3} />
+      {!lod && (
+        <g clipPath={`url(#${id}-w)`} stroke={ink.outline} strokeWidth={w * 0.3} opacity={0.4}>
+          {Array.from({ length: 9 }).map((_, i) => (
+            <path key={i} d={`M${-half},${-30 - i * 30} L${half},${-30 - i * 30}`} />
+          ))}
+          {Array.from({ length: Math.ceil(width / 50) * 9 }).map((_, i) => {
+            const row = i % 9;
+            const col = Math.floor(i / 9);
+            const bx = -half + col * 50 + (row % 2) * 25;
+            return <path key={`v${i}`} d={`M${bx},${-row * 30} L${bx},${-row * 30 - 30}`} />;
+          })}
+        </g>
+      )}
+      <path d={`M${-half},${-WH + 14} L${half},${-WH + 14}`} stroke={ink.outline} strokeWidth={w * 0.6} />
+      {gate && (
+        <g>
+          {merlons(-GW - 10, GW + 10, -TH)}
+          <Plate d={`M${-GW},0 L${-GW},${-TH} L${GW},${-TH} L${GW},0Z`} fill={stone} w={w} off={off} ht={ht} htOpacity={0.45} />
+          <Plate d={`M${-GW - 10},${-TH} L${GW + 10},${-TH} L${GW + 10},${-TH + 24} L${-GW - 10},${-TH + 24}Z`} fill={stone} w={w * 0.8} off={off * 0.5} />
+          <path d={`M${GW * 0.3},0 L${GW * 0.3},${-TH} L${GW},${-TH} L${GW},0Z`} fill="url(#ht-navy)" opacity={0.25} />
+          <path d={roundArch(-18, 18, -330, -370)} fill={ink.outline} />
+          {/* gateway arch: voussoirs, the dark passage, the wooden doors */}
+          <path d={roundArch(-doorW - 16, doorW + 16, 0, doorTop + 16)} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.7} />
+          <path d={roundArch(-doorW, doorW, 0, doorTop + 16)} fill={ink.outline} />
+          {[-1, 1].map((s) => (
+            <g key={s}>
+              <Plate d={leaf(s)} fill={ink.khaki} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.5} />
+              {!lod && open < 0.5 && [0.33, 0.66].map((t) => <path key={t} d={`M${s * doorW * t},-4 L${s * doorW * t},${doorTop + 4}`} stroke={ink.outline} strokeWidth={w * 0.35} opacity={0.7} />)}
+              <path d={`M${s * 4},-60 L${s * doorW * (1 - open * 0.85) - s * 4},-60 M${s * 4},-150 L${s * doorW * (1 - open * 0.85) - s * 4},-150`} stroke={ink.navy} strokeWidth={6} />
+            </g>
+          ))}
+          {/* the portcullis teeth peeking under the arch */}
+          {!lod && Array.from({ length: 7 }).map((_, i) => (
+            <path key={i} d={`M${-48 + i * 16},${doorTop - 4} L${-48 + i * 16},${doorTop + 22}`} stroke={ink.navy} strokeWidth={4} />
+          ))}
+        </g>
+      )}
+      <path d={`M${-half - 10},0 L${half + 10},0`} stroke={ink.outline} strokeWidth={w} />
+    </g>
+  );
+};
+
+// ---- Museum case --------------------------------------------------------------------------
+
+/** The display floor of the case, in case-local units (children are drawn with (0,0) here). */
+export const MUSEUM_FLOOR_Y = -240;
+/** The brass plaque on the plinth, case-local, for a scene to letter. */
+export const MUSEUM_PLAQUE = { x: -70, y: -150, width: 140, height: 56 };
+
+export type MuseumCaseProps = BaseProps & {
+  /** 1 = about 620 px tall and 320 px wide; the glass box is 280 × 340 inside. */
+  scale?: number;
+  facing?: "left" | "right";
+  /** The exhibit, drawn in case-local units with (0,0) the centre of the display floor (scale-1 interior: 280 wide, 340 tall). */
+  children?: React.ReactNode;
+};
+
+/** A museum glass case on a navy plinth, with a brass plaque and glass glints over the exhibit. */
+export const MuseumCase: React.FC<MuseumCaseProps> = ({ x, y, scale = 1, children }) => {
+  const { screen, w, off, lod } = useInk(scale);
+  const F = MUSEUM_FLOOR_Y;
+  const GH = 140; // half-width of the glass
+  const GT = F - 340;
+  const P = MUSEUM_PLAQUE;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale},${scale})`}>
+      {/* plinth */}
+      <Plate d={`M-170,0 L-170,-30 L170,-30 L170,0Z`} fill={ink.navy} w={w} off={off} />
+      <Plate d={`M-150,-30 L-150,${F + 18} L150,${F + 18} L150,-30Z`} fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.5} />
+      <Plate d={`M-164,${F + 18} L164,${F + 18} L164,${F} L-164,${F}Z`} fill={ink.mustard} w={w * 0.85} off={off * 0.5} />
+      <Plate d={`M${P.x},${P.y} L${P.x + P.width},${P.y} L${P.x + P.width},${P.y + P.height} L${P.x},${P.y + P.height}Z`} fill={ink.mustard} w={w * 0.8} off={off * 0.5} ht="ht-mustard" htOpacity={0.3} />
+      {[P.x + 8, P.x + P.width - 8].map((sx) => (
+        <circle key={sx} cx={sx} cy={P.y + 8} r={3} fill={ink.outline} />
+      ))}
+      {/* back of the case: a faint navy wash so the glass reads */}
+      <rect x={-GH} y={GT} width={GH * 2} height={F - GT} fill="url(#ht-navy)" opacity={0.18} />
+      {/* the exhibit on a little cushion */}
+      <Plate d={`M-80,${F} Q-84,${F - 16} -64,${F - 18} L64,${F - 18} Q84,${F - 16} 80,${F}Z`} fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-brick" htOpacity={0.3} />
+      <g transform={`translate(0,${F - 14})`}>
+        <ParentScale.Provider value={screen}>{children}</ParentScale.Provider>
+      </g>
+      {/* glass: frame, lid and glints */}
+      <path d={`M${-GH},${F} L${-GH},${GT} L${GH},${GT} L${GH},${F}`} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+      <path d={`M${-GH + 14},${F} L${-GH + 14},${GT + 14} L${GH - 14},${GT + 14} L${GH - 14},${F}`} fill="none" stroke={ink.outline} strokeWidth={w * 0.35} opacity={0.5} />
+      <Plate d={`M${-GH - 10},${GT} L${GH + 10},${GT} L${GH + 10},${GT - 18} L${-GH - 10},${GT - 18}Z`} fill={ink.navy2} w={w * 0.85} off={off * 0.5} />
+      <g fill={ink.paper} opacity={0.7}>
+        <path d={`M${-GH + 22},${GT + 60} L${-GH + 70},${GT + 20} L${-GH + 88},${GT + 20} L${-GH + 22},${GT + 80}Z`} />
+        <path d={`M${-GH + 22},${GT + 112} L${-GH + 110},${GT + 34} L${-GH + 118},${GT + 34} L${-GH + 22},${GT + 120}Z`} />
+        <path d={`M${GH - 30},${F - 40} L${GH - 22},${F - 50} L${GH - 22},${F - 110} L${GH - 30},${F - 100}Z`} />
+      </g>
+      {!lod && <path d={`M${GH - 50},${GT + 30} l20,0 M${GH - 40},${GT + 20} l0,20`} stroke={ink.paper} strokeWidth={4} strokeLinecap="round" />}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base1/src/kit/figures/ItalianSoldier.tsx src/kit/figures/ItalianSoldier.tsx
--- docs/superpowers/sdd-ep05/snap/base1/src/kit/figures/ItalianSoldier.tsx	1970-01-01 08:00:00
+++ src/kit/figures/ItalianSoldier.tsx	2026-12-07 15:46:30
@@ -0,0 +1,373 @@
+import React from "react";
+import { ink } from "../palette";
+import { bodyFont } from "../fonts";
+import { ell, fmt, Limb, offFor, ParentScale, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { Arm, ArmSpec, Hand, Motion, useLn } from "./human";
+import { HeadShape, HoseLeg, ik, Neck, Sweat } from "./medieval";
+import { Bucket } from "./Bucket";
+import {
+  CARRY_BUCKET,
+  CARRY_BUCKET_SCALE,
+  HEAD,
+  HERALD_SCROLL,
+  HIP_Y,
+  SH,
+  SHIN,
+  SOLDIER_SEAT_Y,
+  SoldierPose,
+  soldierKey,
+  SpearSpec,
+  THIGH,
+} from "./italianSoldierPoses";
+
+export { CARRY_BUCKET, CARRY_BUCKET_SCALE, HERALD_SCROLL, SOLDIER_SEAT_Y };
+export type { SoldierPose };
+
+export type SoldierCity = "modena" | "bologna";
+export type SoldierExpression = "neutral" | "sneaky" | "proud" | "nervous" | "glum";
+
+export type ItalianSoldierProps = {
+  /** Foot centre (ground point between the shoes), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = hero size, about 310 px to the helmet top (spear tip about 400 px). Built to read down to 0.25. */
+  scale?: number;
+  /** Which way he faces / walks. Default "right". */
+  facing?: "left" | "right";
+  /** Modena: mustard | navy mi-parti tabard and hose. Bologna: paper tabard with a brick cross, brick sleeves and hose. */
+  city: SoldierCity;
+  pose?: SoldierPose;
+  /** 0..1 loop phase for march / tiptoe / carryBucket / charge / cheer. march (f/24)%1, tiptoe (f/30)%1, charge (f/14)%1, cheer (f/20)%1. */
+  phase?: number;
+  expression?: SoldierExpression;
+  /** Fly a city banner from the spear (only when the spear is in hand, not slung). */
+  banner?: boolean;
+  /** 0 = bushy moustache, 1 = clean-shaven, 2 = stubble beard. Vary it across a crowd. Default 0. */
+  variant?: 0 | 1 | 2;
+  /** "sit": draw the stone block he sits on. Turn off to sit him on a well rim (WELL_RIM_Y) instead. Default true. */
+  seat?: boolean;
+  /** "herald": lines of text on the unrolled scroll (Oswald, upright even when facing left). */
+  scrollText?: string[];
+};
+
+type Look = { tabardB: string; tabardF: string; sleeveB: string; sleeveF: string; hoseB: string; hoseF: string; cross: boolean };
+const LOOK: Record<SoldierCity, Look> = {
+  // Modena's yellow and blue, worn mi-parti (counterchanged sleeves and hose)
+  modena: { tabardB: ink.mustard, tabardF: ink.navy, sleeveB: ink.navy, sleeveF: ink.mustard, hoseB: ink.mustard, hoseF: ink.navy, cross: false },
+  // Bologna's red cross on white
+  bologna: { tabardB: ink.paper, tabardF: ink.paper, sleeveB: ink.brick, sleeveF: ink.brick, hoseB: ink.brick, hoseF: ink.brick, cross: true },
+};
+
+const htFor = (c: string) => (c === ink.navy ? "ht-navy" : c === ink.brick ? "ht-brick" : c === ink.mustard ? "ht-mustard" : undefined);
+
+/** Face for a head of about 30 × 34 (head-local units). */
+const SoldierFace: React.FC<{ ex: SoldierExpression; w: number; off: number; lod: boolean; shout: boolean; variant: 0 | 1 | 2 }> = ({ ex, w, off, lod, shout, variant }) => {
+  const ln = useLn(w);
+  const k = ink.outline;
+  const L = -12;
+  const R = 13;
+  return (
+    <g>
+      {!lod && (
+        <>
+          <circle cx={-20} cy={14} r={7} fill="url(#ht-brick)" />
+          <circle cx={21} cy={14} r={7} fill="url(#ht-brick)" />
+        </>
+      )}
+      {variant === 2 && <path d="M-27,10 Q-26,40 0,42 Q26,40 27,10 Q20,30 0,32 Q-20,30 -27,10Z" fill="url(#ht-navy)" opacity={0.9} />}
+      {ex === "neutral" && (
+        <>
+          <circle cx={L} cy={0} r={4.4} fill={k} />
+          <circle cx={R} cy={0} r={4.4} fill={k} />
+          {ln(`M${L - 7},-11 Q${L},-14 ${L + 7},-11 M${R - 7},-11 Q${R},-14 ${R + 7},-11`, 0.75)}
+        </>
+      )}
+      {ex === "sneaky" && (
+        <>
+          {/* narrowed eyes glancing forward, lids flat on top, brows down at the middle */}
+          <path d={`M${L - 8},-1 L${L + 7},-1 Q${L},8 ${L - 8},-1Z M${R - 7},-1 L${R + 8},-1 Q${R},8 ${R - 7},-1Z`} fill={ink.paper} stroke={k} strokeWidth={w * 0.5} />
+          <circle cx={L + 4} cy={1.5} r={3} fill={k} />
+          <circle cx={R + 5} cy={1.5} r={3} fill={k} />
+          {ln(`M${L - 8},-12 L${L + 7},-6 M${R - 7},-6 L${R + 8},-12`, 0.95)}
+        </>
+      )}
+      {ex === "proud" && (
+        <>
+          {ln(`M${L - 7},1 Q${L},-7 ${L + 7},1 M${R - 7},1 Q${R},-7 ${R + 7},1`, 0.95)}
+          {ln(`M${L - 7},-15 Q${L},-20 ${L + 7},-15 M${R - 7},-15 Q${R},-20 ${R + 7},-15`, 0.75)}
+        </>
+      )}
+      {ex === "nervous" && (
+        <>
+          <circle cx={L} cy={0} r={7.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
+          <circle cx={R} cy={0} r={7.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
+          <circle cx={L + 1} cy={0} r={2.4} fill={k} />
+          <circle cx={R + 1} cy={0} r={2.4} fill={k} />
+          {ln(`M${L - 8},-11 L${L + 6},-16 M${R - 6},-16 L${R + 8},-11`, 0.85)}
+        </>
+      )}
+      {ex === "glum" && (
+        <>
+          {ln(`M${L - 7},-1 Q${L},2 ${L + 7},-1 M${R - 7},-1 Q${R},2 ${R + 7},-1`, 0.85)}
+          <circle cx={L} cy={3.5} r={3.2} fill={k} />
+          <circle cx={R} cy={3.5} r={3.2} fill={k} />
+          {ln(`M${L - 8},-8 L${L + 7},-13 M${R - 7},-13 L${R + 8},-8`, 0.85)}
+        </>
+      )}
+      {/* mouth (under the moustache) */}
+      {shout ? (
+        <g>
+          <path d="M-10,22 Q0,16 10,22 Q12,38 0,40 Q-12,38 -10,22Z" fill={k} />
+          <path d="M-6,34 Q0,30 6,34 Q4,39 0,39 Q-4,39 -6,34Z" fill={ink.brick} />
+        </g>
+      ) : ex === "proud" ? (
+        <path d="M-12,22 Q0,20 12,22 Q10,34 0,35 Q-10,34 -12,22Z" fill={k} />
+      ) : ex === "sneaky" ? (
+        ln("M-8,26 Q4,30 12,21", 0.8)
+      ) : ex === "nervous" ? (
+        ln("M-10,27 Q-5,23 0,27 Q5,31 10,26", 0.75)
+      ) : ex === "glum" ? (
+        ln("M-8,30 Q0,23 8,30", 0.8)
+      ) : (
+        ln("M-6,26 Q0,29 6,26", 0.7)
+      )}
+      {/* a big comic nose */}
+      <Plate d={ell(6, 9, 9.5, 8.5)} fill={ink.skin} w={w * 0.75} off={off * 0.3} />
+      {variant === 0 && <path d="M-20,20 Q-12,9 0,15 Q12,9 22,20 Q14,18 10,22 Q4,18 0,20 Q-4,18 -10,22 Q-14,18 -20,20Z" fill={k} />}
+      {ex === "nervous" && !lod && <Sweat x={36} y={-14} r={5} w={w} />}
+    </g>
+  );
+};
+
+/** Kettle hat (chapel de fer): a steel dome with a wide brim, head-local units. */
+const KettleHat: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
+  <g transform="translate(0,-9)">
+    <Plate d="M-31,-12 Q-35,-58 0,-61 Q35,-58 31,-12Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
+    {!lod && <path d="M-16,-50 Q-22,-34 -20,-18" stroke={ink.paper} strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" />}
+    <path d="M0,-61 L0,-13" stroke={ink.outline} strokeWidth={w * 0.45} opacity={0.7} />
+    <Plate d="M-56,-2 Q-52,-16 -30,-15 L30,-15 Q52,-16 56,-2 Q30,-10 0,-9 Q-30,-10 -56,-2Z" fill={ink.khaki} w={w} off={off * 0.6} ht="ht-khaki" htOpacity={0.4} />
+    {!lod && [-24, -8, 8, 24].map((rx) => <circle key={rx} cx={rx} cy={-17} r={2.2} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.25} />)}
+  </g>
+);
+
+/** The city banner flying from near the spear tip (spear frame: shaft along −y, flag streaming toward −x). */
+const Banner: React.FC<{ city: SoldierCity; top: number; w: number; off: number; phase: number; id: string }> = ({ city, top, w, off, phase, id }) => {
+  const wv = Math.sin(phase * Math.PI * 2) * 8;
+  const y0 = top + 46;
+  const y1 = y0 + 104;
+  const flag = `M0,${y0} Q-60,${y0 - 10 + wv} -130,${y0 + wv * 0.5} L-112,${(y0 + y1) / 2} L-130,${y1 + wv * 0.5} Q-60,${y1 + 4 - wv} 0,${y1}Z`;
+  return (
+    <g>
+      <defs>
+        <clipPath id={`${id}-fl`}>
+          <path d={flag} />
+        </clipPath>
+      </defs>
+      <Plate d={flag} fill={city === "modena" ? ink.mustard : ink.paper} w={w} off={off} />
+      <g clipPath={`url(#${id}-fl)`} transform={`translate(${off},${off * 0.7})`}>
+        {city === "modena" ? (
+          <rect x={-140} y={(y0 + y1) / 2 - 2} width={150} height={80} fill={ink.navy} />
+        ) : (
+          <>
+            <rect x={-140} y={(y0 + y1) / 2 - 11 + wv * 0.25} width={150} height={22} fill={ink.brick} />
+            <rect x={-66} y={y0 - 20} width={22} height={150} fill={ink.brick} />
+          </>
+        )}
+      </g>
+      <path d={flag} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+    </g>
+  );
+};
+
+/** A spear: khaki ash shaft with a steel leaf-blade head, drawn about its grip. */
+const Spear: React.FC<{ s: SpearSpec; w: number; off: number; banner?: React.ReactNode }> = ({ s, w, off, banner }) => (
+  <g transform={`translate(${fmt(s.grip[0])},${fmt(s.grip[1])}) rotate(${fmt(s.deg)})`}>
+    <Limb d={`M0,${s.down} L0,${-s.up}`} width={8} color={ink.khaki} w={w * 0.75} off={off * 0.4} />
+    {banner}
+    <Plate d={`M0,${-s.up - 44} Q10,${-s.up - 18} 7,${-s.up} L-7,${-s.up} Q-10,${-s.up - 18} 0,${-s.up - 44}Z`} fill={ink.paper} w={w * 0.8} off={off * 0.4} ht="ht-navy" htOpacity={0.35} />
+    <Plate d={`M-9,${-s.up + 2} L9,${-s.up + 2} L7,${-s.up + 12} L-7,${-s.up + 12}Z`} fill={ink.navy} w={w * 0.6} off={0} />
+  </g>
+);
+
+/** A comic medieval foot soldier of Modena or Bologna, 1325: kettle hat, city tabard, spear. Never grotesque. */
+export const ItalianSoldier: React.FC<ItalianSoldierProps> = ({
+  x,
+  y,
+  scale = 1,
+  facing = "right",
+  city,
+  pose = "stand",
+  phase = 0,
+  expression = "neutral",
+  banner = false,
+  variant = 0,
+  seat = true,
+  scrollText,
+}) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("isold");
+  const dir = facing === "left" ? -1 : 1;
+  const k = soldierKey(pose, phase);
+  const look = LOOK[city];
+  const sit = pose === "sit";
+
+  const hipB: Pt = [-12 + k.bx, HIP_Y + k.by];
+  const hipF: Pt = [12 + k.bx, HIP_Y + k.by];
+  const kneeB = k.kneeB ?? ik(hipB, k.ankB, THIGH, SHIN, k.bendB);
+  const kneeF = k.kneeF ?? ik(hipF, k.ankF, THIGH, SHIN, k.bendF);
+  const leg = (hip: Pt, knee: Pt, ank: Pt, deg: number, color: string) => (
+    <HoseLeg hip={hip} knee={knee} ankle={ank} toe={1} footDeg={deg} width={17} color={color} w={w * 0.9} off={off} ht={htFor(color)} />
+  );
+  const SB: Pt = [-SH[0], SH[1]];
+  const SF: Pt = [SH[0], SH[1]];
+  const arm = (s: Pt, a: ArmSpec, color: string) => <Arm sh={s} a={a} width={19} color={color} w={w} off={off} cuff={null} handR={10.5} ht={htFor(color)} />;
+
+  const hem = sit ? -114 : -66;
+  const tabard = `M-31,-208 L31,-208 Q41,-184 37,-150 L40,${hem} L-40,${hem} L-37,-150 Q-41,-184 -31,-208Z`;
+  const slung = k.spear === "slung";
+  const spear = k.spear && k.spear !== "slung" ? k.spear : null;
+  // slung across the back at a steady ~30° whatever the lean
+  const slungSpear: SpearSpec = { grip: [-8, -200], deg: -30 - k.lean, up: 230, down: 110 };
+  // the flag flies on the forward side of the shaft (it hangs below a levelled spear)
+  const flag =
+    banner && spear ? (
+      <g transform="scale(-1,1)">
+        <Banner city={city} top={-spear.up} w={w} off={off} phase={phase} id={id} />
+      </g>
+    ) : undefined;
+  const upper = `translate(${fmt(k.bx)},${fmt(k.by)}) rotate(${fmt(k.lean)} 0 ${HIP_Y})`;
+  const headT = `translate(${HEAD[0]},${HEAD[1]}) rotate(${fmt(k.headRot)})`;
+  const shout = pose === "charge" || pose === "cheer";
+  const carry = pose === "carryBucket";
+  const herald = pose === "herald";
+  // in "stand" and "cheer" the spear is held in front of the body; on the shoulder / levelled it goes behind the front arm
+  const spearBehind = pose === "sit" || pose === "march";
+
+  const scroll = herald ? (
+    <g>
+      <Plate d={`M${HERALD_SCROLL.x - 4},-232 L${HERALD_SCROLL.x + HERALD_SCROLL.width + 4},-232 L${HERALD_SCROLL.x + HERALD_SCROLL.width + 4},-66 L${HERALD_SCROLL.x - 4},-66Z`} fill={ink.paper} w={w} off={off} />
+      <rect x={HERALD_SCROLL.x + HERALD_SCROLL.width * 0.55} y={-232} width={HERALD_SCROLL.width * 0.45 + 4} height={166} fill="url(#ht-khaki)" opacity={0.3} />
+      {[-236, -64].map((ry) => (
+        <Plate key={ry} d={`M${HERALD_SCROLL.x - 12},${ry - 9} L${HERALD_SCROLL.x + HERALD_SCROLL.width + 12},${ry - 9} L${HERALD_SCROLL.x + HERALD_SCROLL.width + 12},${ry + 9} L${HERALD_SCROLL.x - 12},${ry + 9}Z`} fill={ink.mustard} w={w * 0.85} off={off * 0.5} />
+      ))}
+      {scrollText && scrollText.length > 0 ? (
+        <g transform={dir < 0 ? `translate(${HERALD_SCROLL.x * 2 + HERALD_SCROLL.width},0) scale(-1,1)` : undefined}>
+          {scrollText.map((t, i) => (
+            <text
+              key={i}
+              x={HERALD_SCROLL.x + HERALD_SCROLL.width / 2}
+              y={HERALD_SCROLL.y + 40 + i * 38}
+              textAnchor="middle"
+              fontFamily={bodyFont}
+              fontWeight={700}
+              fontSize={25}
+              fill={ink.brick}
+            >
+              {t}
+            </text>
+          ))}
+        </g>
+      ) : (
+        !lod && (
+          <g stroke={ink.outline} strokeWidth={w * 0.5} strokeLinecap="round" opacity={0.75}>
+            {[0, 1, 2, 3, 4].map((i) => (
+              <path key={i} d={`M${HERALD_SCROLL.x + 12},${-200 + i * 26} L${HERALD_SCROLL.x + HERALD_SCROLL.width - 12 - (i % 2) * 18},${-200 + i * 26}`} />
+            ))}
+          </g>
+        )
+      )}
+    </g>
+  ) : null;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {sit && seat && (
+        <g>
+          <Plate d={`M-70,${SOLDIER_SEAT_Y} L104,${SOLDIER_SEAT_Y} L104,0 L-70,0Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
+          <path d={`M-70,${SOLDIER_SEAT_Y + 4} L104,${SOLDIER_SEAT_Y + 4} M18,${SOLDIER_SEAT_Y + 4} L18,0`} stroke={ink.outline} strokeWidth={w * 0.5} opacity={0.6} />
+        </g>
+      )}
+      {(pose === "charge" || pose === "march") && !lod && (
+        <g opacity={0.85}>
+          <Motion d="M-96,-220 l-40,0 M-90,-180 l-56,0 M-100,-140 l-34,0" w={w} />
+        </g>
+      )}
+      {/* slung spear behind everything */}
+      {slung && (
+        <g transform={upper}>
+          <Spear s={slungSpear} w={w} off={off} />
+        </g>
+      )}
+      {leg(hipB, kneeB, k.ankB, k.footB, look.hoseB)}
+      {leg(hipF, kneeF, k.ankF, k.footF, look.hoseF)}
+      <g transform={upper}>
+        {spear && spearBehind && <Spear s={spear} w={w} off={off} banner={flag} />}
+        {carry && (
+          <ParentScale.Provider value={screen}>
+            <Bucket x={CARRY_BUCKET[0]} y={CARRY_BUCKET[1]} scale={CARRY_BUCKET_SCALE} swing={Math.sin(phase * Math.PI * 4) * 0.15} />
+          </ParentScale.Provider>
+        )}
+        {!herald && arm(SB, k.armB, look.sleeveB)}
+        <Neck headY={HEAD[1]} ry={34} collarY={-202} hw={10} w={w} off={off} />
+        {/* tabard: back half, front half, the Bologna cross */}
+        <defs>
+          <clipPath id={`${id}-tb`}>
+            <path d={tabard} />
+          </clipPath>
+        </defs>
+        <Plate d={tabard} fill={look.tabardB} w={w} off={off} ht={htFor(look.tabardB)} htOpacity={0.25} />
+        <g clipPath={`url(#${id}-tb)`}>
+          <g transform={`translate(${off},${off * 0.7})`}>
+            {look.tabardF !== look.tabardB && <rect x={0} y={-212} width={60} height={160} fill={look.tabardF} />}
+            {look.cross && (
+              <>
+                <rect x={-9} y={-212} width={18} height={160} fill={ink.brick} />
+                <rect x={-50} y={-178} width={100} height={18} fill={ink.brick} />
+              </>
+            )}
+            <rect x={18} y={-212} width={40} height={160} fill="url(#ht-navy)" opacity={0.3} />
+          </g>
+        </g>
+        <path d={tabard} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+        {look.tabardF !== look.tabardB && <path d={`M0,-208 L0,${hem}`} stroke={ink.outline} strokeWidth={w * 0.5} />}
+        {/* belt and buckle */}
+        <Plate d="M-38,-132 L38,-132 L38,-120 L-38,-120Z" fill={ink.outline} w={w * 0.5} off={0} />
+        <rect x={-7} y={-134} width={14} height={16} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.5} />
+        {slung && <path d="M-30,-204 L30,-128" stroke={ink.outline} strokeWidth={7} strokeLinecap="round" />}
+        {/* head */}
+        <g transform={headT}>
+          <HeadShape rx={30} ry={34} w={w} off={off} />
+          <SoldierFace ex={expression} w={w} off={off} lod={lod} shout={shout} variant={variant} />
+          <KettleHat w={w} off={off} lod={lod} />
+        </g>
+        {spear && !spearBehind && <Spear s={spear} w={w} off={off} banner={flag} />}
+        {/* the herald's arms go behind the scroll; only his hands grip the rollers in front */}
+        {herald && arm(SB, k.armB, look.sleeveB)}
+        {herald && arm(SF, k.armF, look.sleeveF)}
+        {scroll}
+        {herald ? (
+          <>
+            <Hand at={k.armB.hand} deg={-90} shape="grip" w={w} off={off} r={10.5} />
+            <Hand at={k.armF.hand} deg={-90} shape="grip" w={w} off={off} r={10.5} />
+          </>
+        ) : (
+          arm(SF, k.armF, look.sleeveF)
+        )}
+      </g>
+      {pose === "tiptoe" && !lod && (
+        <g>
+          <Motion d={`M${fmt(k.ankF[0] + 34)},${fmt(k.ankF[1] - 8)} q10,6 6,18`} w={w} />
+          <Motion d={`M${fmt(k.ankB[0] - 26)},${fmt(k.ankB[1] + 6)} q-8,-4 -6,-14`} w={w} />
+        </g>
+      )}
+      {pose === "cheer" && !lod && (
+        <g>
+          <Motion d="M-104,-300 q-14,10 -10,26 M118,-300 q14,10 10,26" w={w} />
+        </g>
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base1/src/kit/figures/Poet.tsx src/kit/figures/Poet.tsx
--- docs/superpowers/sdd-ep05/snap/base1/src/kit/figures/Poet.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Poet.tsx	2026-12-07 15:42:08
@@ -0,0 +1,181 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, offFor, Plate, Pt, rot, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { Arm, useLn } from "./human";
+import { HeadShape, HoseLeg, mix, Neck } from "./medieval";
+
+/**
+ * Ep 5 beat 9: a 1600s poet (after Alessandro Tassoni, who wrote "La Secchia Rapita" in 1622) writing his mock epic
+ * at a lectern. Millstone ruff, navy doublet, paned trunk hose, upturned moustache and a pointed beard, a quill.
+ */
+
+/** The title band at the top of the hanging scroll, poet-local (facing right, scale 1): letter "THE STOLEN BUCKET" here. */
+export const POET_SCROLL_TITLE = { x: 88, y: -194, width: 132, height: 38 };
+
+export type PoetProps = {
+  /** Foot centre of the poet (the lectern stands in front of him, toward his facing side). */
+  x: number;
+  y: number;
+  /** 1 = about 300 px tall; the lectern and scroll reach 230 px in front of him. */
+  scale?: number;
+  facing?: "left" | "right";
+  /** 0..1 how much of the scroll is written; the quill rides the end of the newest line. Animate it with the voice-over. */
+  writing?: number;
+};
+
+const HIP_Y = -112;
+const SH: Pt = [30, -196];
+const HEAD: Pt = [0, -252];
+const LINES = [-138, -116, -94, -72];
+const LX0 = 98;
+const LX1 = 210;
+
+/** A wavy line of handwriting from x0 to x1 at y. */
+const scribble = (x0: number, x1: number, y: number) => {
+  const n = 9;
+  const pts: string[] = [];
+  for (let i = 0; i <= n; i++) {
+    const px = x0 + ((x1 - x0) * i) / n;
+    const py = y + (i % 2 === 0 ? -3 : 3) * (i % 3 === 0 ? 0.5 : 1);
+    pts.push(`${i ? "L" : "M"}${fmt(px)},${fmt(py)}`);
+  }
+  return pts.join(" ");
+};
+
+export const Poet: React.FC<PoetProps> = ({ x, y, scale = 1, facing = "right", writing = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("poet");
+  const ln = useLn(w);
+  const dir = facing === "left" ? -1 : 1;
+  const wr = Math.max(0, Math.min(1, writing));
+
+  // writing progress → which line, how far along it; the quill tip rides the end
+  const lineLen = LX1 - LX0;
+  const total = wr * LINES.length;
+  const cur = Math.min(LINES.length - 1, Math.floor(total));
+  const frac = wr >= 1 ? 1 : total - cur;
+  const tip: Pt = [LX0 + lineLen * frac, LINES[cur] - 2];
+  // small up-down scratch while writing
+  const jig = wr > 0 && wr < 1 ? Math.sin(wr * 160) * 3 : 0;
+  const hand: Pt = [tip[0] + 8, tip[1] - 22 + jig];
+  // the body leans 6° toward the desk; the writing arm is drawn unrotated so the quill meets the page exactly
+  const shF = rot(SH, 6, [0, HIP_Y]);
+  const elbow: Pt = [mix(shF[0], hand[0], 0.45) - 4, mix(shF[1], hand[1], 0.45) + 36];
+
+  const scroll = "M84,-200 L224,-200 L224,-46 Q224,-30 208,-30 L100,-30 Q84,-30 84,-46Z";
+  const doublet = "M-32,-208 L32,-208 Q42,-180 38,-142 Q30,-118 6,-110 L0,-104 L-6,-110 Q-30,-118 -38,-142 Q-42,-180 -32,-208Z";
+  const trunk = "M-40,-128 Q-60,-104 -44,-84 Q0,-74 44,-84 Q60,-104 40,-128Z";
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {/* lectern: a slanted desk on a turned post */}
+      <Plate d="M120,0 L200,0 L196,-12 L124,-12Z" fill={ink.khaki} w={w} off={off} />
+      <Plate d="M152,-12 L168,-12 L166,-196 L154,-196Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
+      <Plate d="M70,-196 L232,-222 L236,-206 L74,-182Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.4} />
+      {/* inkwell */}
+      <Plate d={`M196,-218 L218,-222 L220,-240 L198,-236Z`} fill={ink.outline} w={w * 0.6} off={0} />
+      <Plate d={ell(209, -239, 12, 4)} fill={ink.navy} w={w * 0.5} off={0} />
+
+      {/* legs and shoes */}
+      <HoseLeg hip={[-12, HIP_Y]} knee={[-14, -62]} ankle={[-18, -12]} toe={-1} width={15} color={ink.navy} w={w * 0.9} off={off} ht="ht-navy" />
+      <HoseLeg hip={[12, HIP_Y]} knee={[16, -62]} ankle={[20, -12]} toe={1} width={15} color={ink.navy} w={w * 0.9} off={off} ht="ht-navy" />
+
+      <g transform={`rotate(6 0 ${HIP_Y})`}>
+        {/* back arm: fist on the hip */}
+        <Arm sh={[-SH[0], SH[1]]} a={{ elbow: [-62, -160], hand: [-36, -128], shape: "fist" }} width={18} color={ink.navy} w={w} off={off} cuff={ink.paper} handR={10} ht="ht-navy" />
+        {/* paned trunk hose */}
+        <defs>
+          <clipPath id={`${id}-tr`}>
+            <path d={trunk} />
+          </clipPath>
+        </defs>
+        <Plate d={trunk} fill={ink.navy2} w={w} off={off} />
+        <g clipPath={`url(#${id}-tr)`} transform={`translate(${off},${off * 0.7})`}>
+          {[-34, -14, 6, 26].map((px) => (
+            <rect key={px} x={px} y={-130} width={8} height={50} fill={ink.mustard} />
+          ))}
+        </g>
+        <path d={trunk} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+        <Neck headY={HEAD[1]} ry={34} collarY={-204} hw={9} w={w} off={off} />
+        {/* peascod doublet with a row of mustard buttons */}
+        <Plate d={doublet} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
+        {[-196, -180, -164, -148, -132].map((by) => (
+          <circle key={by} cx={0} cy={by} r={lod ? 4 : 3.4} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.3} />
+        ))}
+        <Plate d="M-36,-136 Q0,-118 36,-136 L34,-126 Q0,-108 -34,-126Z" fill={ink.mustard} w={w * 0.5} off={0} />
+        {/* head */}
+        <g transform={`translate(${HEAD[0]},${HEAD[1]}) rotate(10)`}>
+          {/* hair at the back and sides, a high forehead */}
+          <path d="M-34,14 Q-44,-24 -26,-38 Q-4,-48 10,-40 Q-14,-36 -20,-22 Q-26,-8 -24,12Z" fill={ink.outline} />
+          <HeadShape rx={30} ry={34} w={w} off={off} />
+          <path d="M-31,10 Q-36,-14 -26,-28 L-20,-6 Q-24,2 -31,10Z M31,10 Q34,-10 28,-22 L22,-4Z" fill={ink.outline} />
+          {/* eyes on the page, one brow arched in concentration */}
+          <circle cx={-10} cy={4} r={3.6} fill={ink.outline} />
+          <circle cx={15} cy={4} r={3.6} fill={ink.outline} />
+          {ln("M-19,-8 Q-11,-12 -3,-9 M7,-12 Q15,-20 23,-11", 0.8)}
+          {ln("M-1,6 Q5,13 8,10", 0.6)}
+          {!lod && <circle cx={20} cy={14} r={6} fill="url(#ht-brick)" />}
+        </g>
+        {/* the millstone ruff */}
+        <Plate d={ell(2, -208, 50, 17)} fill={ink.paper} w={w} off={off * 0.5} />
+        {!lod && (
+          <g stroke={ink.outline} strokeWidth={w * 0.35} fill="none">
+            {Array.from({ length: 11 }).map((_, i) => {
+              const a = Math.PI * (0.08 + (0.84 * i) / 10);
+              const px = 2 - Math.cos(a) * 46;
+              const py = -208 + Math.sin(a) * 14;
+              return <path key={i} d={`M${fmt(px)},${fmt(py - 10)} Q${fmt(px + 4)},${fmt(py - 3)} ${fmt(px)},${fmt(py + 2)}`} />;
+            })}
+            <path d={`M-40,-212 Q2,-196 44,-212`} opacity={0.6} />
+          </g>
+        )}
+        {/* upturned moustache and pointed beard over the ruff */}
+        <g transform={`translate(${HEAD[0]},${HEAD[1]}) rotate(10)`}>
+          <path d="M-18,22 Q-6,30 0,46 Q6,30 18,22 Q10,24 0,24 Q-10,24 -18,22Z" fill={ink.outline} />
+          <path d="M-2,16 Q-14,12 -20,18 Q-26,22 -26,14 Q-22,22 -14,18 Q-8,16 -2,20Z M4,16 Q16,12 22,18 Q28,22 28,13 Q24,22 16,18 Q10,16 4,20Z" fill={ink.outline} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+        </g>
+      </g>
+
+      {/* the scroll spilling over the desk, written as he goes */}
+      <Plate d={scroll} fill={ink.paper} w={w} off={off} />
+      <path d={scroll} fill="url(#ht-khaki)" opacity={0.18} />
+      <Plate d="M78,-206 L230,-206 L230,-192 L78,-192Z" fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
+      <Plate d="M80,-38 L228,-38 L228,-22 L80,-22Z" fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
+      {!lod && <path d={`M${POET_SCROLL_TITLE.x + 6},-150 L${POET_SCROLL_TITLE.x + POET_SCROLL_TITLE.width - 6},-150`} stroke={ink.brick} strokeWidth={3} />}
+      {LINES.map((ly, i) => {
+        const shown = i < cur ? 1 : i === cur ? frac : 0;
+        if (shown <= 0) return null;
+        return (
+          <path
+            key={ly}
+            d={scribble(LX0, LX1, ly)}
+            stroke={ink.outline}
+            strokeWidth={w * 0.45}
+            fill="none"
+            strokeLinecap="round"
+            strokeLinejoin="round"
+            pathLength={1}
+            strokeDasharray={`${fmt(shown)} 2`}
+          />
+        );
+      })}
+
+      {/* front arm with the quill */}
+      <g>
+        <Limb d={`M${fmt(tip[0])},${fmt(tip[1])} L${fmt(tip[0] + 34)},${fmt(tip[1] - 74)}`} width={3} color={ink.outline} w={w * 0.4} off={0} />
+        <path
+          d={`M${fmt(tip[0] + 12)},${fmt(tip[1] - 26)} Q${fmt(tip[0] + 10)},${fmt(tip[1] - 70)} ${fmt(tip[0] + 44)},${fmt(tip[1] - 96)} Q${fmt(tip[0] + 40)},${fmt(tip[1] - 50)} ${fmt(tip[0] + 18)},${fmt(tip[1] - 24)}Z`}
+          fill={ink.paper}
+          stroke={ink.outline}
+          strokeWidth={w * 0.6}
+          strokeLinejoin="round"
+        />
+        {!lod && <path d={`M${fmt(tip[0] + 15)},${fmt(tip[1] - 28)} Q${fmt(tip[0] + 22)},${fmt(tip[1] - 64)} ${fmt(tip[0] + 42)},${fmt(tip[1] - 92)}`} stroke={ink.brick} strokeWidth={2.2} fill="none" />}
+        <Arm sh={shF} a={{ elbow, hand, shape: "grip", handDeg: -60 }} width={18} color={ink.navy} w={w} off={off} cuff={ink.paper} handR={10} ht="ht-navy" />
+      </g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base1/src/kit/figures/PopeEmperor.tsx src/kit/figures/PopeEmperor.tsx
--- docs/superpowers/sdd-ep05/snap/base1/src/kit/figures/PopeEmperor.tsx	1970-01-01 08:00:00
+++ src/kit/figures/PopeEmperor.tsx	2026-12-07 15:40:54
@@ -0,0 +1,178 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, offFor, Plate, strokeFor, useScreenScale } from "./shared";
+import { Hand, useLn } from "./human";
+
+/**
+ * Ep 5 beat 8: the Pope (behind Bologna) and the Emperor (behind Modena), drawn big and stylized like chess pieces:
+ * a turned plinth, a bell-shaped robe body, a head and a crown. x,y = base centre of the plinth.
+ * Scale 1 = about 660 px tall. The Pope faces right by default, the Emperor left, so they square off.
+ */
+
+export type ChessFigureProps = {
+  x: number;
+  y: number;
+  /** 1 = about 660 px tall to the cross on the crown, 320 px wide at the plinth. */
+  scale?: number;
+  facing?: "left" | "right";
+  /** Glaring (default) or a smug satisfied look. */
+  mood?: "glare" | "smug";
+};
+
+const HEAD_Y = -452;
+
+/** Stacked chess-piece plinth: wide foot, a bead ring, a collar. */
+const Plinth: React.FC<{ body: string; ring: string; w: number; off: number; lod: boolean }> = ({ body, ring, w, off, lod }) => (
+  <g>
+    <Plate d="M-160,0 Q-166,-26 -140,-34 L140,-34 Q166,-26 160,0Z" fill={body} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
+    <Plate d="M-138,-34 L138,-34 Q144,-48 126,-56 L-126,-56 Q-144,-48 -138,-34Z" fill={ring} w={w * 0.85} off={off * 0.5} />
+    <Plate d="M-120,-56 L120,-56 Q118,-74 100,-80 L-100,-80 Q-118,-74 -120,-56Z" fill={body} w={w * 0.85} off={off * 0.5} />
+    {!lod && <path d="M-120,-18 Q0,-8 120,-18" stroke={ink.paper} strokeWidth={4} fill="none" opacity={0.45} />}
+  </g>
+);
+
+/** A face for a big head (rx ~46), eyes glancing toward +x. */
+const BigFace: React.FC<{ w: number; mood: "glare" | "smug"; beard?: boolean; lod: boolean }> = ({ w, mood, beard, lod }) => {
+  const ln = useLn(w);
+  const k = ink.outline;
+  return (
+    <g>
+      {!lod && (
+        <>
+          <circle cx={-26} cy={20} r={10} fill="url(#ht-brick)" />
+          <circle cx={30} cy={20} r={10} fill="url(#ht-brick)" />
+        </>
+      )}
+      {mood === "glare" ? (
+        <>
+          <path d="M-30,-2 L-6,-2 Q-18,12 -30,-2Z M8,-2 L32,-2 Q20,12 8,-2Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.5} />
+          <circle cx={-12} cy={1.5} r={4} fill={k} />
+          <circle cx={26} cy={1.5} r={4} fill={k} />
+          {ln("M-32,-16 L-6,-6 M8,-6 L34,-16", 1.1)}
+        </>
+      ) : (
+        <>
+          {ln("M-30,2 Q-18,-6 -6,2 M8,2 Q20,-6 32,2", 1)}
+          {ln("M-30,-18 Q-18,-24 -6,-18 M8,-18 Q20,-24 32,-18", 0.8)}
+        </>
+      )}
+      <path d="M2,6 Q14,22 4,28" stroke={k} strokeWidth={w * 0.7} fill={ink.skin} strokeLinecap="round" />
+      {!beard && (mood === "glare" ? ln("M-12,40 Q2,34 16,40", 0.8) : ln("M-10,36 Q4,44 18,34", 0.8))}
+    </g>
+  );
+};
+
+/** The Pope: a white bell robe with a brick mozzetta and a mustard pallium, the triple-crowned tiara, a papal cross staff. */
+export const Pope: React.FC<ChessFigureProps> = ({ x, y, scale = 1, facing = "right", mood = "glare" }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.3;
+  const dir = facing === "left" ? -1 : 1;
+  const robe = "M-104,-80 Q-96,-200 -66,-300 Q-74,-360 -96,-392 Q-60,-414 0,-414 Q60,-414 96,-392 Q74,-360 66,-300 Q96,-200 104,-80Z";
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <Plinth body={ink.brick} ring={ink.paper} w={w} off={off} lod={lod} />
+      {/* papal cross staff, held in the back hand */}
+      <Limb d="M-112,-80 L-112,-600" width={11} color={ink.mustard} w={w * 0.8} off={off * 0.5} />
+      <path d="M-140,-560 L-84,-560 M-134,-584 L-90,-584 M-128,-606 L-96,-606" stroke={ink.outline} strokeWidth={w * 0.8 + 10} strokeLinecap="round" />
+      <path d="M-140,-560 L-84,-560 M-134,-584 L-90,-584 M-128,-606 L-96,-606" stroke={ink.mustard} strokeWidth={10} strokeLinecap="round" />
+      <Plate d={robe} fill={ink.paper} w={w} off={off} />
+      <path d="M30,-400 Q60,-300 50,-200 Q70,-140 92,-80 L104,-80 Q96,-200 66,-300 Q74,-360 96,-392Z" fill="url(#ht-khaki)" opacity={0.5} />
+      {!lod && <path d="M-50,-90 Q-46,-200 -30,-290 M40,-90 Q38,-200 26,-290" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" opacity={0.5} />}
+      {/* pallium stole down the front, with crosses */}
+      <Plate d="M-14,-400 L14,-400 L18,-90 L-18,-90Z" fill={ink.mustard} w={w * 0.85} off={off * 0.5} />
+      {[-330, -250, -170].map((cy) => (
+        <path key={cy} d={`M0,${cy - 12} L0,${cy + 12} M-9,${cy - 2} L9,${cy - 2}`} stroke={ink.brick} strokeWidth={6} />
+      ))}
+      {/* mozzetta (short cape) */}
+      <Plate d="M-100,-392 Q-60,-420 0,-420 Q60,-420 100,-392 Q104,-346 84,-330 Q0,-312 -84,-330 Q-104,-346 -100,-392Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
+      {!lod && [-60, -30, 0, 30, 60].map((bx) => <circle key={bx} cx={bx} cy={-332 + Math.abs(bx) * 0.12} r={3} fill={ink.paper} />)}
+      {/* hands: back one gripping the staff, front one raised in blessing */}
+      <Hand at={[-112, -300]} deg={-90} shape="grip" w={w} off={off} r={16} />
+      <Limb d="M80,-350 L118,-300 L130,-370" width={34} color={ink.paper} w={w} off={off} />
+      <Hand at={[132, -396]} deg={-90} shape="up" w={w} off={off} r={15} />
+      {/* head */}
+      <g transform={`translate(0,${HEAD_Y})`}>
+        <Plate d={ell(0, 4, 46, 50)} fill={ink.skin} w={w} off={off} />
+        <BigFace w={w} mood={mood} lod={lod} />
+        {/* triple-crowned tiara (beehive) with a cross */}
+        <Plate d="M-42,-26 Q-50,-120 0,-150 Q50,-120 42,-26 Q0,-36 -42,-26Z" fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={0.3} />
+        {[-36, -74, -110].map((cy, i) => {
+          const hw = 46 - i * 8;
+          return (
+            <g key={cy}>
+              <Plate d={`M${-hw},${cy} Q0,${cy + 10} ${hw},${cy} L${hw - 2},${cy - 14} Q0,${cy - 4} ${-hw + 2},${cy - 14}Z`} fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
+              {[-0.6, 0, 0.6].map((t) => (
+                <path key={t} d={`M${fmt(t * hw - 5)},${cy - 12} L${fmt(t * hw)},${cy - 24} L${fmt(t * hw + 5)},${cy - 12}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} strokeLinejoin="round" />
+              ))}
+              {!lod && <circle cx={0} cy={cy - 4} r={4} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.3} />}
+            </g>
+          );
+        })}
+        <circle cx={0} cy={-152} r={9} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
+        <path d="M0,-160 L0,-196 M-12,-182 L12,-182" stroke={ink.outline} strokeWidth={w * 0.8 + 8} strokeLinecap="round" />
+        <path d="M0,-160 L0,-196 M-12,-182 L12,-182" stroke={ink.mustard} strokeWidth={8} strokeLinecap="round" />
+      </g>
+    </g>
+  );
+};
+
+/** The Emperor: a navy bell robe with an ermine cape, a closed imperial crown, an orb and sceptre, a big beard. */
+export const Emperor: React.FC<ChessFigureProps> = ({ x, y, scale = 1, facing = "left", mood = "glare" }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.3;
+  const dir = facing === "left" ? -1 : 1;
+  const robe = "M-108,-80 Q-98,-200 -68,-300 Q-76,-360 -100,-392 Q-60,-414 0,-414 Q60,-414 100,-392 Q76,-360 68,-300 Q98,-200 108,-80Z";
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <Plinth body={ink.navy} ring={ink.mustard} w={w} off={off} lod={lod} />
+      {/* sceptre in the back hand */}
+      <Limb d="M-116,-150 L-116,-560" width={11} color={ink.mustard} w={w * 0.8} off={off * 0.5} />
+      <Plate d={ell(-116, -574, 16, 18)} fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
+      <Plate d="M-116,-610 L-104,-592 L-116,-588 L-128,-592Z" fill={ink.mustard} w={w * 0.6} off={0} />
+      <Plate d={robe} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.2} />
+      <path d="M30,-400 Q62,-300 52,-200 Q72,-140 96,-80 L108,-80 Q98,-200 68,-300 Q76,-360 100,-392Z" fill="url(#ht-mustard)" opacity={0.25} />
+      {/* mustard hem band and front trim */}
+      <Plate d="M-108,-80 L108,-80 L104,-112 L-104,-112Z" fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
+      <Plate d="M-12,-330 L12,-330 L16,-112 L-16,-112Z" fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
+      {!lod && [-280, -230, -180, -140].map((cy) => <circle key={cy} cx={0} cy={cy} r={5} fill={ink.navy} />)}
+      {/* ermine cape */}
+      <Plate d="M-104,-392 Q-60,-422 0,-422 Q60,-422 104,-392 Q110,-340 88,-318 Q0,-298 -88,-318 Q-110,-340 -104,-392Z" fill={ink.paper} w={w} off={off} />
+      {[-70, -40, -10, 22, 54, 80, -56, -24, 8, 40, 68].map((ex, i) => {
+        const ey = i < 6 ? -384 + Math.abs(ex) * 0.1 : -346 + Math.abs(ex) * 0.12;
+        return <path key={i} d={`M${ex},${ey} l-4,10 M${ex},${ey} l0,12 M${ex},${ey} l4,10`} stroke={ink.outline} strokeWidth={3.4} strokeLinecap="round" />;
+      })}
+      {/* hands: back one on the sceptre, front one holding up the orb */}
+      <Hand at={[-116, -300]} deg={-90} shape="grip" w={w} off={off} r={16} />
+      <Limb d="M80,-350 L116,-296 L118,-340" width={34} color={ink.navy} w={w} off={off} ht="ht-navy" />
+      <Plate d={ell(118, -384, 30, 30)} fill={ink.mustard} w={w} off={off} ht="ht-mustard" htOpacity={0.3} />
+      <path d="M88,-384 Q118,-374 148,-384 M118,-414 L118,-354" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" />
+      <path d="M118,-414 L118,-444 M106,-432 L130,-432" stroke={ink.outline} strokeWidth={w * 0.6 + 7} strokeLinecap="round" />
+      <path d="M118,-414 L118,-444 M106,-432 L130,-432" stroke={ink.mustard} strokeWidth={7} strokeLinecap="round" />
+      <Hand at={[118, -350]} deg={-90} shape="cup" w={w} off={off} r={15} />
+      {/* head */}
+      <g transform={`translate(0,${HEAD_Y})`}>
+        <Plate d={ell(0, 4, 46, 50)} fill={ink.skin} w={w} off={off} />
+        <BigFace w={w} mood={mood} beard lod={lod} />
+        {/* big forked beard and moustache */}
+        <path d="M-46,8 Q-50,70 -14,96 L0,82 L14,96 Q50,70 46,8 Q36,34 22,30 Q8,24 0,30 Q-8,24 -22,30 Q-36,34 -46,8Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={w * 0.7} strokeLinejoin="round" />
+        <path d="M-26,32 Q-12,20 0,28 Q12,20 28,32 Q14,34 0,34 Q-14,34 -26,32Z" fill={ink.outline} />
+        {!lod && <path d="M-24,52 Q-20,70 -10,82 M24,52 Q20,70 10,82 M0,44 L0,74" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" opacity={0.6} />}
+        {/* closed imperial crown: plates, an arch and a cross */}
+        <Plate d="M-48,-26 L-50,-90 L50,-90 L48,-26 Q0,-36 -48,-26Z" fill={ink.mustard} w={w} off={off} ht="ht-mustard" htOpacity={0.3} />
+        {[-50, -16, 18].map((px) => (
+          <path key={px} d={`M${px},-90 L${px + 16},-112 L${px + 32},-90`} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
+        ))}
+        <path d="M-40,-90 Q0,-150 40,-90" fill="none" stroke={ink.outline} strokeWidth={w * 0.6 + 8} />
+        <path d="M-40,-90 Q0,-150 40,-90" fill="none" stroke={ink.mustard} strokeWidth={8} />
+        <path d="M-16,-32 L-16,-88 M16,-32 L16,-88" stroke={ink.outline} strokeWidth={w * 0.5} />
+        {!lod && [-32, 0, 32].map((gx) => <circle key={gx} cx={gx} cy={-58} r={6} fill={gx === 0 ? ink.brick : ink.navy} stroke={ink.outline} strokeWidth={w * 0.35} />)}
+        <path d="M0,-120 L0,-156 M-12,-142 L12,-142" stroke={ink.outline} strokeWidth={w * 0.8 + 8} strokeLinecap="round" />
+        <path d="M0,-120 L0,-156 M-12,-142 L12,-142" stroke={ink.mustard} strokeWidth={8} strokeLinecap="round" />
+      </g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep05/snap/base1/src/kit/figures/italianSoldierPoses.ts src/kit/figures/italianSoldierPoses.ts
--- docs/superpowers/sdd-ep05/snap/base1/src/kit/figures/italianSoldierPoses.ts	1970-01-01 08:00:00
+++ src/kit/figures/italianSoldierPoses.ts	2026-12-07 15:46:03
@@ -0,0 +1,270 @@
+import { Pt } from "./shared";
+import { ArmSpec } from "./human";
+import { mix, mixPt, smooth } from "./medieval";
+
+/**
+ * Pose keys for ItalianSoldier (Ep 5). Figure-local units, ground at y=0, facing +x.
+ * Arms and the spear live in the upper-body frame: translate(bx,by) then rotate(lean) about the hip.
+ */
+
+export type SoldierPose = "stand" | "march" | "tiptoe" | "carryBucket" | "charge" | "cheer" | "sit" | "herald";
+
+export const HIP_Y = -112;
+export const SH: Pt = [30, -196];
+export const HEAD: Pt = [0, -250];
+export const THIGH = 51;
+export const SHIN = 51;
+export const ANKLE_Y = -12;
+/** Seat height of the "sit" pose at scale 1 (top of the stone block, or a well rim). */
+export const SOLDIER_SEAT_Y = -56;
+
+/** A spear in the hand: grip point, angle from vertical (0 = tip up, +90 = tip toward +x), shaft lengths each side of the grip. */
+export type SpearSpec = { grip: Pt; deg: number; up: number; down: number };
+
+export type SoldierKey = {
+  bx: number;
+  by: number;
+  lean: number;
+  headRot: number;
+  ankB: Pt;
+  ankF: Pt;
+  footB: number;
+  footF: number;
+  bendB: 1 | -1;
+  bendF: 1 | -1;
+  kneeB?: Pt;
+  kneeF?: Pt;
+  armB: ArmSpec;
+  armF: ArmSpec;
+  /** "slung" = carried diagonally across the back; null = no spear. */
+  spear: SpearSpec | "slung" | null;
+};
+
+const mixArm = (a: ArmSpec, b: ArmSpec, t: number): ArmSpec => ({
+  elbow: mixPt(a.elbow, b.elbow, t),
+  hand: mixPt(a.hand, b.hand, t),
+  shape: t < 0.5 ? a.shape : b.shape,
+  handDeg: a.handDeg !== undefined && b.handDeg !== undefined ? mix(a.handDeg, b.handDeg, t) : a.handDeg ?? b.handDeg,
+});
+
+const mixSpear = (a: SoldierKey["spear"], b: SoldierKey["spear"], t: number): SoldierKey["spear"] => {
+  if (a && b && a !== "slung" && b !== "slung") {
+    return { grip: mixPt(a.grip, b.grip, t), deg: mix(a.deg, b.deg, t), up: mix(a.up, b.up, t), down: mix(a.down, b.down, t) };
+  }
+  return t < 0.5 ? a : b;
+};
+
+const mixKey = (a: SoldierKey, b: SoldierKey, t: number): SoldierKey => ({
+  bx: mix(a.bx, b.bx, t),
+  by: mix(a.by, b.by, t),
+  lean: mix(a.lean, b.lean, t),
+  headRot: mix(a.headRot, b.headRot, t),
+  ankB: mixPt(a.ankB, b.ankB, t),
+  ankF: mixPt(a.ankF, b.ankF, t),
+  footB: mix(a.footB, b.footB, t),
+  footF: mix(a.footF, b.footF, t),
+  bendB: t < 0.5 ? a.bendB : b.bendB,
+  bendF: t < 0.5 ? a.bendF : b.bendF,
+  kneeB: a.kneeB && b.kneeB ? mixPt(a.kneeB, b.kneeB, t) : undefined,
+  kneeF: a.kneeF && b.kneeF ? mixPt(a.kneeF, b.kneeF, t) : undefined,
+  armB: mixArm(a.armB, b.armB, t),
+  armF: mixArm(a.armF, b.armF, t),
+  spear: mixSpear(a.spear, b.spear, t),
+});
+
+/** Swap the legs of a key (the second half of a stride); `armB` swings to `swing`. */
+const swapLegs = (k: SoldierKey, armB?: ArmSpec): SoldierKey => ({
+  ...k,
+  ankB: k.ankF,
+  ankF: k.ankB,
+  footB: k.footF,
+  footF: k.footB,
+  bendB: k.bendF,
+  bendF: k.bendB,
+  armB: armB ?? k.armB,
+});
+
+/** Interpolate a 4-key loop at phase 0..1. */
+const loop4 = (keys: SoldierKey[], phase: number) => {
+  const p = (((phase % 1) + 1) % 1) * keys.length;
+  const i = Math.floor(p);
+  return mixKey(keys[i], keys[(i + 1) % keys.length], smooth(p - i));
+};
+
+const STAND: SoldierKey = {
+  bx: 0,
+  by: 0,
+  lean: 0,
+  headRot: 0,
+  ankB: [-18, ANKLE_Y],
+  ankF: [18, ANKLE_Y],
+  footB: 0,
+  footF: 0,
+  bendB: -1,
+  bendF: -1,
+  armB: { elbow: [-40, -152], hand: [-36, -114], shape: "fist" },
+  armF: { elbow: [52, -158], hand: [58, -130], shape: "grip", handDeg: -90 },
+  spear: { grip: [58, -130], deg: 0, up: 270, down: 126 },
+};
+
+// March: proud, chest out, spear sloped on the shoulder, the free arm swinging high.
+const MARCH_A: SoldierKey = {
+  ...STAND,
+  by: 2,
+  lean: -2,
+  headRot: -4,
+  ankB: [-38, ANKLE_Y],
+  ankF: [38, ANKLE_Y],
+  footB: 18,
+  footF: -14,
+  armB: { elbow: [6, -158], hand: [32, -128], shape: "fist" },
+  armF: { elbow: [52, -160], hand: [40, -200], shape: "grip", handDeg: -60 },
+  spear: { grip: [40, -200], deg: -32, up: 290, down: 96 },
+};
+const MARCH_PASS: SoldierKey = {
+  ...MARCH_A,
+  by: -6,
+  ankB: [12, -52],
+  ankF: [-2, ANKLE_Y],
+  footB: 10,
+  footF: 0,
+  armB: { elbow: [-22, -154], hand: [-14, -116], shape: "fist" },
+};
+const MARCH_ARM_BACK: ArmSpec = { elbow: [-50, -152], hand: [-66, -124], shape: "fist" };
+const MARCH_KEYS = [MARCH_A, MARCH_PASS, swapLegs(MARCH_A, MARCH_ARM_BACK), swapLegs(MARCH_PASS)];
+
+// Tiptoe: hunched over, high knees, on the toes, both hands up like paws.
+const TIPTOE_A: SoldierKey = {
+  bx: -4,
+  by: -6,
+  lean: 24,
+  headRot: -18,
+  ankB: [-40, -18],
+  ankF: [40, -66],
+  footB: 46,
+  footF: 30,
+  bendB: -1,
+  bendF: -1,
+  armB: { elbow: [24, -172], hand: [52, -204], shape: "open", handDeg: 70 },
+  armF: { elbow: [56, -176], hand: [84, -196], shape: "open", handDeg: 70 },
+  spear: "slung",
+};
+const TIPTOE_MID: SoldierKey = {
+  ...TIPTOE_A,
+  by: -4,
+  ankB: [-24, -18],
+  ankF: [20, -18],
+  footB: 46,
+  footF: 46,
+  armB: { elbow: [26, -168], hand: [54, -196], shape: "open", handDeg: 74 },
+  armF: { elbow: [58, -172], hand: [86, -188], shape: "open", handDeg: 74 },
+};
+const TIPTOE_KEYS = [TIPTOE_A, TIPTOE_MID, swapLegs(TIPTOE_A), TIPTOE_MID];
+
+// Carry the bucket: tiptoeing off with it held high over the helmet in both hands.
+/** Where the carried bucket's base sits in "carryBucket" (upper-body frame), and its scale relative to the soldier. */
+export const CARRY_BUCKET: Pt = [19, -318];
+export const CARRY_BUCKET_SCALE = 0.62;
+const CARRY_A: SoldierKey = {
+  ...TIPTOE_A,
+  by: -8,
+  lean: 6,
+  headRot: -4,
+  ankF: [32, -58],
+  armB: { elbow: [-40, -262], hand: [-12, -350], shape: "grip", handDeg: -60 },
+  armF: { elbow: [72, -262], hand: [50, -350], shape: "grip", handDeg: -120 },
+};
+const CARRY_MID: SoldierKey = { ...TIPTOE_MID, lean: 6, headRot: -4, armB: CARRY_A.armB, armF: CARRY_A.armF };
+const CARRY_KEYS = [CARRY_A, CARRY_MID, swapLegs(CARRY_A), CARRY_MID];
+
+// Charge: running hard, spear levelled forward in both hands.
+const CHARGE_GRIP: Pt = [64, -172];
+const CHARGE_DEG = 82;
+const chargeBack: Pt = [CHARGE_GRIP[0] - 84 * Math.sin((CHARGE_DEG * Math.PI) / 180), CHARGE_GRIP[1] + 84 * Math.cos((CHARGE_DEG * Math.PI) / 180)];
+const CHARGE_A: SoldierKey = {
+  bx: 8,
+  by: 0,
+  lean: 16,
+  headRot: -10,
+  ankB: [-58, -34],
+  ankF: [44, ANKLE_Y],
+  footB: 40,
+  footF: -10,
+  bendB: -1,
+  bendF: -1,
+  armB: { elbow: [-36, -146], hand: chargeBack, shape: "grip", handDeg: -8 },
+  armF: { elbow: [40, -146], hand: CHARGE_GRIP, shape: "grip", handDeg: -8 },
+  spear: { grip: CHARGE_GRIP, deg: CHARGE_DEG, up: 280, down: 150 },
+};
+const CHARGE_PASS: SoldierKey = { ...CHARGE_A, by: -14, ankB: [14, -70], ankF: [-10, -22], footB: 10, footF: 20 };
+const CHARGE_KEYS = [CHARGE_A, CHARGE_PASS, swapLegs(CHARGE_A), swapLegs(CHARGE_PASS)];
+
+const SIT: SoldierKey = {
+  bx: -6,
+  by: SOLDIER_SEAT_Y - 6 - HIP_Y,
+  lean: 18,
+  headRot: 4,
+  ankB: [58, ANKLE_Y],
+  ankF: [72, ANKLE_Y],
+  footB: 0,
+  footF: 0,
+  bendB: -1,
+  bendF: -1,
+  kneeB: [52, SOLDIER_SEAT_Y - 8],
+  kneeF: [66, SOLDIER_SEAT_Y - 6],
+  // slumped: elbow planted on the front knee, chin propped on the fist; the back hand loosely holds the spear
+  armF: { elbow: [60, -134], hand: [16, -212], shape: "fist", handDeg: -100 },
+  armB: { elbow: [-34, -150], hand: [-10, -126], shape: "grip", handDeg: -90 },
+  spear: { grip: [-10, -126], deg: -14, up: 250, down: 40 },
+};
+
+const HERALD: SoldierKey = {
+  ...STAND,
+  lean: -4,
+  headRot: -6,
+  ankB: [-20, ANKLE_Y],
+  ankF: [22, ANKLE_Y],
+  armB: { elbow: [-20, -128], hand: [32, -64], shape: "grip", handDeg: -90 },
+  armF: { elbow: [96, -258], hand: [146, -238], shape: "grip", handDeg: -90 },
+  spear: "slung",
+};
+/** The herald's unrolled scroll (facing right, scale 1, upper-body frame): the text area inside the paper. */
+export const HERALD_SCROLL = { x: 34, y: -222, width: 110, height: 150 };
+
+/** The pose at a loop phase (march / tiptoe / carryBucket / charge / cheer loop; the rest are static). */
+export const soldierKey = (pose: SoldierPose, phase: number): SoldierKey => {
+  switch (pose) {
+    case "march":
+      return loop4(MARCH_KEYS, phase);
+    case "tiptoe":
+      return loop4(TIPTOE_KEYS, phase);
+    case "carryBucket":
+      return loop4(CARRY_KEYS, phase);
+    case "charge":
+      return loop4(CHARGE_KEYS, phase);
+    case "cheer": {
+      const hop = Math.abs(Math.sin(phase * Math.PI * 2));
+      const by = -22 * hop;
+      return {
+        ...STAND,
+        by,
+        lean: -4,
+        headRot: -10,
+        ankB: [-26, ANKLE_Y + by - 4 * hop],
+        ankF: [28, ANKLE_Y + by - 10 * hop],
+        footB: 20 * hop,
+        footF: 24 * hop,
+        armB: { elbow: [-62, -248], hand: [-56, -310 - 8 * hop], shape: "fist" },
+        armF: { elbow: [64, -250], hand: [56, -306 - 8 * hop], shape: "grip", handDeg: -90 },
+        spear: { grip: [56, -306 - 8 * hop], deg: 8, up: 190, down: 180 },
+      };
+    }
+    case "sit":
+      return SIT;
+    case "herald":
+      return HERALD;
+    case "stand":
+    default:
+      return STAND;
+  }
+};
--- docs/superpowers/sdd-ep05/snap/base1/package.json	2026-12-07 15:31:45
+++ package.json	2026-12-07 15:42:42
@@ -12,6 +12,7 @@
     "still:cast02": "remotion still src/index.ts CastSheetEp02 docs/screenshots/cast-sheet-ep02.png",
     "still:cast03": "remotion still src/index.ts CastSheetEp03 docs/screenshots/cast-sheet-ep03.png",
     "still:cast04": "remotion still src/index.ts CastSheetEp04 docs/screenshots/cast-sheet-ep04.png",
+    "still:cast05": "remotion still src/index.ts CastSheetEp05 docs/screenshots/cast-sheet-ep05.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
```
