# Task 1 review package (diff vs snap/base1)
```diff
diff --color -ruN docs/superpowers/sdd-ep03/snap/base1/src/CastSheetEp03.tsx src/CastSheetEp03.tsx
--- docs/superpowers/sdd-ep03/snap/base1/src/CastSheetEp03.tsx	1970-01-01 08:00:00
+++ src/CastSheetEp03.tsx	2026-12-07 13:48:58
@@ -0,0 +1,129 @@
+import React from "react";
+import { Paper } from "./kit/Paper";
+import { HalftoneDefs } from "./kit/Halftone";
+import { SafeAreaGuide } from "./kit/SafeAreaGuide";
+import { bodyFont, titleFont } from "./kit/fonts";
+import { ink } from "./kit/palette";
+import { Dancer } from "./kit/figures/Dancer";
+import { Doctor } from "./kit/figures/Doctor";
+import { Musician } from "./kit/figures/Musician";
+import { HELD_SPACING, StrongMan } from "./kit/figures/StrongMan";
+import { Cathedral, HillChapel, Stage, STAGE_TOP, TimberHouse } from "./kit/figures/MedievalTown";
+
+const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number }> = ({ x, y, children, size = 20 }) => (
+  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={ink.outline}>
+    {children}
+  </text>
+);
+
+const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
+  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
+);
+
+const R1 = 540;
+const R2 = 930;
+const R3 = 1310;
+const R4 = 1832;
+
+/** Ep 3 design-review sheet: the Strasbourg 1518 cast and props. */
+export const CastSheetEp03: React.FC = () => {
+  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
+  const heldX = 520;
+  const heldS = 0.62;
+  const stageX = 820;
+  const stageS = 0.36;
+  const deck = R4 - 260 - STAGE_TOP * stageS;
+  return (
+    <Paper>
+      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
+        <HalftoneDefs />
+        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
+          CAST SHEET
+        </text>
+        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
+          WEIRD HISTORY · EP03
+        </text>
+
+        {/* Row 1: Frau Troffea's dance cycle */}
+        <Ground x0={50} x1={1030} y={R1} />
+        {[0, 0.25, 0.5, 0.75].map((ph, i) => (
+          <g key={ph}>
+            <Dancer x={col(i, 4)} y={R1} scale={0.92} variant="troffea" pose="dance" phase={ph} expression="weary" />
+            <Label x={col(i, 4)} y={R1 + 32}>{`TROFFEA · DANCE ${ph}`}</Label>
+            <Label x={col(i, 4)} y={R1 + 54} size={17}>weary</Label>
+          </g>
+        ))}
+
+        {/* Row 2: the crowd, the held dancer, the red shoes */}
+        <Ground x0={50} x1={1030} y={R2} />
+        <Dancer x={120} y={R2} scale={0.66} variant="woman" tint="khaki" pose="dance" phase={0.5} expression="dazed" />
+        <Label x={120} y={R2 + 32}>WOMAN · KHAKI</Label>
+        <Label x={120} y={R2 + 54} size={17}>dance · dazed</Label>
+        <Dancer x={262} y={R2} scale={0.66} variant="man" tint="brick" pose="dance" phase={0} expression="weary" />
+        <Label x={262} y={R2 + 32}>MAN · BRICK</Label>
+        <Label x={262} y={R2 + 54} size={17}>dance · weary</Label>
+        <StrongMan x={heldX - HELD_SPACING * heldS} y={R2} scale={heldS} facing="right" pose="hold" />
+        <StrongMan x={heldX + HELD_SPACING * heldS} y={R2} scale={heldS} facing="left" pose="hold" />
+        <Dancer x={heldX} y={R2} scale={heldS} variant="woman" tint="navy2" pose="held" expression="weary" />
+        <Label x={heldX} y={R2 + 32}>STRONGMEN · HOLD</Label>
+        <Label x={heldX} y={R2 + 54} size={17}>dancer held · navy2 · weary</Label>
+        <Dancer x={770} y={R2} scale={0.66} variant="man" tint="mustard" pose="walk" phase={0} expression="weary" shoes="red" />
+        <Label x={770} y={R2 + 32}>WALK · RED SHOES</Label>
+        <Label x={770} y={R2 + 54} size={17}>man · mustard</Label>
+        <Dancer x={935} y={R2} scale={0.66} variant="woman" tint="brick" pose="sit" expression="relieved" facing="left" />
+        <Label x={925} y={R2 + 32}>SIT · BRICK</Label>
+        <Label x={925} y={R2 + 54} size={17}>relieved</Label>
+
+        {/* Row 3: doctors and musicians */}
+        <Ground x0={50} x1={1030} y={R3} />
+        <Doctor x={col(0, 5)} y={R3} scale={0.74} pose="readScroll" spectacles />
+        <Label x={col(0, 5)} y={R3 + 32}>DOCTOR</Label>
+        <Label x={col(0, 5)} y={R3 + 54} size={17}>readScroll · brick</Label>
+        <Doctor x={col(1, 5)} y={R3} scale={0.74} pose="scratchHead" tint="navy2" facing="left" />
+        <Label x={col(1, 5)} y={R3 + 32}>DOCTOR</Label>
+        <Label x={col(1, 5)} y={R3 + 54} size={17}>scratchHead · navy2</Label>
+        <Musician x={col(2, 5)} y={R3} scale={0.74} instrument="drum" phase={0.25} />
+        <Label x={col(2, 5)} y={R3 + 32}>MUSICIAN</Label>
+        <Label x={col(2, 5)} y={R3 + 54} size={17}>drum</Label>
+        <Musician x={col(3, 5) - 20} y={R3} scale={0.74} instrument="fife" phase={0.1} />
+        <Label x={col(3, 5)} y={R3 + 32}>MUSICIAN</Label>
+        <Label x={col(3, 5)} y={R3 + 54} size={17}>fife</Label>
+        <Musician x={col(4, 5) + 10} y={R3} scale={0.74} instrument="bagpipe" phase={0.2} />
+        <Label x={col(4, 5)} y={R3 + 32}>MUSICIAN</Label>
+        <Label x={col(4, 5)} y={R3 + 54} size={17}>bagpipe</Label>
+
+        {/* Row 4: the town */}
+        <Ground x0={50} x1={1030} y={R4} />
+        <TimberHouse x={160} y={R4} scale={0.44} variant={1} door={1} />
+        <Dancer x={160 - 80 * 0.44} y={R4} scale={0.44} variant="troffea" pose="stand" expression="dazed" />
+        <Label x={160} y={R4 + 32}>HOUSE · DOOR OPEN</Label>
+        <Cathedral x={430} y={R4} scale={0.36} />
+        <Label x={430} y={R4 + 32}>CATHEDRAL</Label>
+        <HillChapel x={stageX} y={R4} scale={0.5} />
+        <Label x={stageX} y={R4 + 32}>HILL CHAPEL</Label>
+        {/* stage, with the band and the crowd at phone size (25–30%) */}
+        <Ground x0={620} x1={1030} y={R4 - 260} />
+        <Stage x={stageX} y={R4 - 260} scale={stageS} />
+        <Musician x={stageX - 90} y={deck} scale={0.26} instrument="drum" phase={0.3} />
+        <Musician x={stageX - 40} y={deck} scale={0.26} instrument="fife" phase={0.6} />
+        <Musician x={stageX + 10} y={deck} scale={0.26} instrument="bagpipe" phase={0.1} />
+        <Dancer x={stageX + 70} y={deck} scale={0.26} variant="troffea" pose="dance" phase={0} expression="weary" />
+        {[0, 1, 2, 3, 4].map((i) => (
+          <Dancer
+            key={i}
+            x={660 + i * 74}
+            y={R4 - 260}
+            scale={0.27}
+            variant={i % 2 ? "man" : "woman"}
+            tint={(["khaki", "brick", "navy2", "mustard", "brick"] as const)[i]}
+            pose="dance"
+            phase={(i * 0.37) % 1}
+            expression={i % 2 ? "dazed" : "weary"}
+          />
+        ))}
+        <Label x={stageX} y={R4 - 228}>STAGE · CROWD AT 27%</Label>
+      </svg>
+      <SafeAreaGuide />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep03/snap/base1/src/Root.tsx	2026-12-07 13:37:03
+++ src/Root.tsx	2026-12-07 13:47:53
@@ -4,6 +4,7 @@
 import { KitSheet } from "./KitSheet";
 import { CastSheet } from "./CastSheet";
 import { CastSheetEp02 } from "./CastSheetEp02";
+import { CastSheetEp03 } from "./CastSheetEp03";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 import { Ep02 } from "./episodes/ep02/Ep02";
@@ -16,6 +17,7 @@
       <Still id="KitSheet" component={KitSheet} width={1080} height={1920} />
       <Still id="CastSheet" component={CastSheet} width={1080} height={1920} />
       <Still id="CastSheetEp02" component={CastSheetEp02} width={1080} height={1920} />
+      <Still id="CastSheetEp03" component={CastSheetEp03} width={1080} height={1920} />
       <Composition
         id="Ep01"
         component={Ep01}
diff --color -ruN docs/superpowers/sdd-ep03/snap/base1/src/kit/figures/Cathedral.tsx src/kit/figures/Cathedral.tsx
--- docs/superpowers/sdd-ep03/snap/base1/src/kit/figures/Cathedral.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Cathedral.tsx	2026-12-07 13:50:08
@@ -0,0 +1,166 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, offFor, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
+
+export type CathedralProps = {
+  /** Base centre of the west façade, in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 1180 px tall to the spire tip and 440 px wide. */
+  scale?: number;
+};
+
+/** Pointed (Gothic) arch from x0..x1, standing on yb, springing at ys, apex at ya. */
+export const gothicArch = (x0: number, x1: number, yb: number, ys: number, ya: number) => {
+  const m = (x0 + x1) / 2;
+  const h = ys - ya;
+  return `M${x0},${yb} L${x0},${ys} Q${x0},${fmt(ys - h * 0.75)} ${m},${ya} Q${x1},${fmt(ys - h * 0.75)} ${x1},${ys} L${x1},${yb}Z`;
+};
+
+const FACADE = "M-220,0 L-220,-560 L220,-560 L220,0Z";
+const NORTH_TOWER = "M-220,-560 L-220,-640 L-60,-640 L-60,-560Z";
+// octagon stage of the north tower, then the stepped openwork spire
+const OCTAGON = "M-196,-640 L-196,-790 L-84,-790 L-84,-640Z";
+const SPIRE_STEPS = (() => {
+  // stepped tiers narrowing to a needle, Strasbourg's tiered openwork spire
+  const cx = -140;
+  const base = -790;
+  const needle = -1060;
+  const tip = -1150;
+  const n = 6;
+  const halves = Array.from({ length: n + 1 }, (_, i) => 54 - (i * 44) / n);
+  const ys = Array.from({ length: n + 1 }, (_, i) => base + ((needle - base) * i) / n);
+  const left: string[] = [];
+  const right: string[] = [];
+  for (let i = 0; i < n; i++) {
+    // each tier: a slightly tapering wall, then a small ledge in to the next tier
+    left.push(`L${fmt(cx - halves[i] + 2)},${fmt(ys[i + 1] + 10)} L${fmt(cx - halves[i] + 9)},${fmt(ys[i + 1] + 10)} L${fmt(cx - halves[i + 1])},${fmt(ys[i + 1])}`);
+    right.unshift(`L${fmt(cx + halves[i + 1])},${fmt(ys[i + 1])} L${fmt(cx + halves[i] - 9)},${fmt(ys[i + 1] + 10)} L${fmt(cx + halves[i] - 2)},${fmt(ys[i + 1] + 10)} L${fmt(cx + halves[i])},${fmt(ys[i])}`);
+  }
+  return `M${cx - halves[0]},${base} ${left.join(" ")} L${cx},${tip} ${right.join(" ")}Z`;
+})();
+
+/** Strasbourg Cathedral's west front: three portals, the great rose window, and its single, asymmetric north spire. */
+export const Cathedral: React.FC<CathedralProps> = ({ x, y, scale = 1 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.3;
+  const id = useFigureId("cath");
+  const stone = ink.brick; // Vosges red sandstone
+  const pinnacle = (px: number, py: number, h: number, k = 10) => (
+    <Plate key={`${px},${py}`} d={`M${px - k},${py} L${px},${py - h} L${px + k},${py}Z`} fill={stone} w={w * 0.7} off={off * 0.4} />
+  );
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale},${scale})`}>
+      {/* spire and octagon behind the façade line */}
+      <Plate d={SPIRE_STEPS} fill={stone} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
+      {!lod && (
+        <g stroke={ink.outline} strokeWidth={w * 0.4} opacity={0.7}>
+          {[0, 1, 2, 3, 4, 5].map((i) => {
+            const yy = -820 - i * 48;
+            const hw = 40 - i * 6.5;
+            return <path key={i} d={`M${-140 - hw},${yy} L${-140 + hw},${yy - 30} M${-140 + hw},${yy} L${-140 - hw},${yy - 30}`} />;
+          })}
+        </g>
+      )}
+      {/* little turrets on every ledge of the stepped spire */}
+      {Array.from({ length: 6 }).map((_, i) => {
+        const ty = -790 + ((-1060 + 790) * (i + 1)) / 6 + 10;
+        const th = 54 - (i * 44) / 6 - 4;
+        return (
+          <g key={i}>
+            {[-1, 1].map((sd) => (
+              <Plate key={sd} d={`M${fmt(-140 + sd * th - 5)},${fmt(ty)} L${fmt(-140 + sd * th)},${fmt(ty - 22)} L${fmt(-140 + sd * th + 5)},${fmt(ty)}Z`} fill={stone} w={w * 0.55} off={off * 0.3} />
+            ))}
+          </g>
+        );
+      })}
+      {/* finial */}
+      <path d="M-140,-1150 L-140,-1182 M-149,-1170 L-131,-1170" stroke={ink.outline} strokeWidth={w * 0.9} strokeLinecap="round" />
+      <circle cx={-140} cy={-1150} r={7} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
+
+      <Plate d={OCTAGON} fill={stone} w={w} off={off} ht="ht-brick" htOpacity={0.3} />
+      {[-176, -152, -128, -104].map((lx) => (
+        <path key={lx} d={gothicArch(lx - 7, lx + 7, -654, -740, -770)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.5} />
+      ))}
+      {/* corner stair turrets of the octagon */}
+      {[-206, -74].map((tx) => (
+        <g key={tx}>
+          <Plate d={`M${tx - 10},-640 L${tx - 10},-800 L${tx},-850 L${tx + 10},-800 L${tx + 10},-640Z`} fill={stone} w={w * 0.8} off={off * 0.5} />
+        </g>
+      ))}
+
+      {/* façade */}
+      <defs>
+        <clipPath id={`${id}-f`}>
+          <path d={FACADE} />
+        </clipPath>
+      </defs>
+      <Plate d={NORTH_TOWER} fill={stone} w={w} off={off} />
+      <Plate d={FACADE} fill={stone} w={w} off={off} />
+      <g clipPath={`url(#${id}-f)`}>
+        <rect x={110} y={-600} width={120} height={600} fill="url(#ht-navy)" opacity={0.35} />
+      </g>
+      {/* south tower platform: flat top with a little balustrade, no spire */}
+      <Plate d="M60,-560 L220,-560 L220,-590 L60,-590Z" fill={stone} w={w} off={off * 0.5} />
+      {!lod && [72, 96, 120, 144, 168, 192].map((bx) => <path key={bx} d={`M${bx},-590 L${bx},-604 L${bx + 12},-604 L${bx + 12},-590`} stroke={ink.outline} strokeWidth={w * 0.5} fill="none" />)}
+      {[66, 214].map((px) => pinnacle(px, -590, 44))}
+      {/* north tower top pinnacles */}
+      {[-214, -66].map((px) => pinnacle(px, -640, 30, 8))}
+      {/* buttresses */}
+      {[-220, -70, 70, 220].map((bx) => (
+        <g key={bx}>
+          <Plate d={`M${bx - 14},0 L${bx - 14},-520 L${bx + 14},-520 L${bx + 14},0Z`} fill={stone} w={w * 0.8} off={off * 0.5} />
+          {pinnacle(bx, -520, 56, 14)}
+        </g>
+      ))}
+      {/* gallery of lancets under the platform */}
+      {!lod &&
+        Array.from({ length: 11 }).map((_, i) => {
+          const gx = -190 + i * 38;
+          return <path key={i} d={gothicArch(gx - 8, gx + 8, -472, -508, -530)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.4} />;
+        })}
+      {/* rose window */}
+      <circle cx={0} cy={-366} r={86} fill={ink.outline} />
+      <circle cx={0} cy={-366} r={78} fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.6} />
+      <circle cx={0} cy={-366} r={78} fill="url(#ht-navy)" opacity={0.4} />
+      <g stroke={ink.paper} strokeWidth={lod ? 5 : 3.2} fill="none" opacity={0.9}>
+        {Array.from({ length: 16 }).map((_, i) => {
+          const a = (i / 16) * Math.PI * 2;
+          return <path key={i} d={`M${fmt(Math.cos(a) * 22)},${fmt(-366 + Math.sin(a) * 22)} L${fmt(Math.cos(a) * 74)},${fmt(-366 + Math.sin(a) * 74)}`} />;
+        })}
+        <circle cx={0} cy={-366} r={52} />
+      </g>
+      {!lod &&
+        Array.from({ length: 16 }).map((_, i) => {
+          const a = ((i + 0.5) / 16) * Math.PI * 2;
+          return <circle key={i} cx={fmt(Math.cos(a) * 64)} cy={fmt(-366 + Math.sin(a) * 64)} r={5} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.3} />;
+        })}
+      <circle cx={0} cy={-366} r={20} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
+      {/* side lancet windows */}
+      {[-145, 145].map((sx) => (
+        <path key={sx} d={gothicArch(sx - 26, sx + 26, -290, -420, -470)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.6} />
+      ))}
+      {/* portals with their sharp gables */}
+      {(
+        [
+          [0, 64, 230, 330],
+          [-145, 40, 160, 236],
+          [145, 40, 160, 236],
+        ] as [number, number, number, number][]
+      ).map(([px, hw, ah, gh]) => (
+        <g key={px}>
+          <Plate d={`M${px - hw - 18},${-ah + 40} L${px},${-gh} L${px + hw + 18},${-ah + 40}Z`} fill={stone} w={w * 0.8} off={off * 0.5} />
+          {pinnacle(px, -gh, 30, 7)}
+          <path d={gothicArch(px - hw - 10, px + hw + 10, 0, -ah + 70, -ah - 14)} fill={ink.outline} />
+          <path d={gothicArch(px - hw, px + hw, 0, -ah + 70, -ah)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.5} />
+          {!lod && <path d={gothicArch(px - hw * 0.62, px + hw * 0.62, 0, -ah + 70, -ah + 26)} fill="none" stroke={ink.navy2} strokeWidth={w * 0.9} />}
+          <path d={`M${px},0 L${px},${-ah + 70}`} stroke={ink.outline} strokeWidth={w * 0.6} />
+        </g>
+      ))}
+      <path d="M-240,0 L240,0" stroke={ink.outline} strokeWidth={w} />
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base1/src/kit/figures/Dancer.tsx src/kit/figures/Dancer.tsx
--- docs/superpowers/sdd-ep03/snap/base1/src/kit/figures/Dancer.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Dancer.tsx	2026-12-07 13:48:44
@@ -0,0 +1,474 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { Arm, ArmSpec, HandShape, Motion } from "./human";
+import {
+  CoifBack,
+  CoifFront,
+  HairSides,
+  HeadShape,
+  HoseLeg,
+  ik,
+  Kerchief,
+  MedFace,
+  mix,
+  mixPt,
+  Neck,
+  smooth,
+  SoftCap,
+} from "./medieval";
+
+export type DancerVariant = "troffea" | "woman" | "man";
+export type DancerTint = "khaki" | "brick" | "navy2" | "mustard";
+export type DancerPose = "dance" | "armsUp" | "held" | "walk" | "sit" | "stand";
+export type DancerExpression = "neutral" | "weary" | "dazed" | "relieved";
+
+export type DancerProps = {
+  /** Foot centre (ground point between the shoes), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = hero size, about 300 px tall to the top of the head. */
+  scale?: number;
+  /** Which way the figure walks / sits. Default "right". */
+  facing?: "left" | "right";
+  /** "troffea" = Frau Troffea (brick kerchief, paper apron); "woman" = coif + laced bodice; "man" = cap, tunic, hose. */
+  variant?: DancerVariant;
+  /** Clothing colour for the crowd ("woman" / "man"). Troffea always wears navy. Default "khaki". */
+  tint?: DancerTint;
+  pose?: DancerPose;
+  /** 0..1 loop phase for "dance" and "walk". Animate as (frame / framesPerCycle) % 1; 18–22 frames reads well at 30 fps. */
+  phase?: number;
+  expression?: DancerExpression;
+  /** "red" paints the shoes brick (the red-shoes pilgrimage). */
+  shoes?: "red";
+  /** "sit": draw the stone step she sits on. Default true. */
+  step?: boolean;
+};
+
+// ---- skeleton (figure-local; ground at y=0) ----------------------------------------------
+const HIP_Y = -112; // hip joints
+const WAIST_Y = -124;
+const SH: Pt = [30, -196];
+const HEAD: Pt = [0, -248];
+const RX = 30;
+const RY = 34;
+const THIGH = 51;
+const SHIN = 51;
+const ANKLE_Y = -12;
+const SEAT_Y = -52;
+
+/** Where a StrongMan's gripping hand goes, relative to a "held" Dancer's foot point (scale 1, +x side; mirror for −x). */
+export const DANCER_ARMPIT: Pt = [44, -200];
+/** How far a "held" Dancer is hoisted off the ground (feet dangling), at scale 1. */
+const HELD_LIFT = -24;
+
+type Key = {
+  bx: number;
+  by: number;
+  lean: number;
+  headRot: number;
+  headDy: number;
+  ankB: Pt;
+  ankF: Pt;
+  footB: number;
+  footF: number;
+  /** Knee direction: +1 = to the figure's −x, −1 = to +x (see ik). */
+  bendB: 1 | -1;
+  bendF: 1 | -1;
+  armB: ArmSpec;
+  armF: ArmSpec;
+  /** 0..1 how far the skirt / tunic hem rides up on each side. */
+  liftB: number;
+  liftF: number;
+  kneeB?: Pt;
+  kneeF?: Pt;
+};
+
+const mirrorArm = (a: ArmSpec): ArmSpec => ({
+  ...a,
+  elbow: [-a.elbow[0], a.elbow[1]],
+  hand: [-a.hand[0], a.hand[1]],
+  handDeg: a.handDeg === undefined ? undefined : 180 - a.handDeg,
+});
+const mx = (p: Pt): Pt => [-p[0], p[1]];
+/** Mirror a key left↔right (the dance's second step is the first step mirrored). */
+const mirror = (k: Key): Key => ({
+  bx: -k.bx,
+  by: k.by,
+  lean: -k.lean,
+  headRot: -k.headRot,
+  headDy: k.headDy,
+  ankB: mx(k.ankF),
+  ankF: mx(k.ankB),
+  footB: k.footF,
+  footF: k.footB,
+  bendB: (-k.bendF) as 1 | -1,
+  bendF: (-k.bendB) as 1 | -1,
+  armB: mirrorArm(k.armF),
+  armF: mirrorArm(k.armB),
+  liftB: k.liftF,
+  liftF: k.liftB,
+});
+
+const mixArm = (a: ArmSpec, b: ArmSpec, t: number): ArmSpec => ({
+  elbow: mixPt(a.elbow, b.elbow, t),
+  hand: mixPt(a.hand, b.hand, t),
+  shape: t < 0.5 ? a.shape : b.shape,
+  handDeg: a.handDeg !== undefined && b.handDeg !== undefined ? mix(a.handDeg, b.handDeg, t) : undefined,
+});
+const mixKey = (a: Key, b: Key, t: number): Key => ({
+  bx: mix(a.bx, b.bx, t),
+  by: mix(a.by, b.by, t),
+  lean: mix(a.lean, b.lean, t),
+  headRot: mix(a.headRot, b.headRot, t),
+  headDy: mix(a.headDy, b.headDy, t),
+  ankB: mixPt(a.ankB, b.ankB, t),
+  ankF: mixPt(a.ankF, b.ankF, t),
+  footB: mix(a.footB, b.footB, t),
+  footF: mix(a.footF, b.footF, t),
+  bendB: t < 0.5 ? a.bendB : b.bendB,
+  bendF: t < 0.5 ? a.bendF : b.bendF,
+  armB: mixArm(a.armB, b.armB, t),
+  armF: mixArm(a.armF, b.armF, t),
+  liftB: mix(a.liftB, b.liftB, t),
+  liftF: mix(a.liftF, b.liftF, t),
+});
+
+const HAND: HandShape = "fist";
+
+// The two-step: hop on the front foot with the back knee hiked out and the opposite arm high,
+// drop into a knees-out bounce, then the mirror step. Phase 0 / .5 = up, .25 / .75 = down.
+const DANCE_UP: Key = {
+  bx: 6,
+  by: -18,
+  lean: 6,
+  headRot: -7,
+  headDy: 0,
+  ankB: [-40, -64],
+  ankF: [18, -26],
+  footB: 30,
+  footF: 24,
+  bendB: 1,
+  bendF: -1,
+  // hand on hip on the hiked-knee side, the other arm flung high
+  armB: { elbow: [-66, -164], hand: [-34, -132], shape: HAND },
+  armF: { elbow: [56, -258], hand: [50, -318], shape: HAND },
+  liftB: 1,
+  liftF: 0,
+};
+const DANCE_DOWN: Key = {
+  bx: 0,
+  by: 18,
+  lean: 0,
+  headRot: 0,
+  headDy: 5,
+  ankB: [-34, ANKLE_Y],
+  ankF: [34, ANKLE_Y],
+  footB: 0,
+  footF: 0,
+  bendB: 1,
+  bendF: -1,
+  // knees out in the bounce, both arms swinging out at shoulder height
+  armB: { elbow: [-70, -190], hand: [-82, -234], shape: HAND },
+  armF: { elbow: [70, -190], hand: [82, -234], shape: HAND },
+  liftB: 0.2,
+  liftF: 0.2,
+};
+const DANCE_KEYS = [DANCE_UP, DANCE_DOWN, mirror(DANCE_UP), DANCE_DOWN];
+
+// The trudge (walking toward +x): contact, passing, contact (legs swapped), passing.
+const WALK_A: Key = {
+  bx: 0,
+  by: 2,
+  lean: 5,
+  headRot: 6,
+  headDy: 5,
+  ankB: [-30, ANKLE_Y],
+  ankF: [30, ANKLE_Y],
+  footB: -14,
+  footF: -8,
+  bendB: -1,
+  bendF: -1,
+  armB: { elbow: [-20, -152], hand: [-10, -112] },
+  armF: { elbow: [36, -152], hand: [46, -116] },
+  liftB: 0,
+  liftF: 0.2,
+};
+const WALK_PASS: Key = {
+  ...WALK_A,
+  by: -4,
+  ankB: [6, -36],
+  ankF: [0, ANKLE_Y],
+  footB: 18,
+  footF: 0,
+  armB: { elbow: [-30, -154], hand: [-24, -114] },
+  armF: { elbow: [30, -154], hand: [26, -114] },
+  liftB: 0.3,
+  liftF: 0,
+};
+const swapLegs = (k: Key): Key => ({
+  ...k,
+  ankB: k.ankF,
+  ankF: k.ankB,
+  footB: k.footF,
+  footF: k.footB,
+  armB: k.armF,
+  armF: k.armB,
+  liftB: k.liftF,
+  liftF: k.liftB,
+});
+const WALK_KEYS = [WALK_A, WALK_PASS, swapLegs(WALK_A), swapLegs(WALK_PASS)];
+
+const cycle = (keys: Key[], phase: number): Key => {
+  const p = ((phase % 1) + 1) % 1;
+  const f = p * keys.length;
+  const i = Math.floor(f);
+  return mixKey(keys[i], keys[(i + 1) % keys.length], smooth(f - i));
+};
+
+const STAND: Key = {
+  bx: 0,
+  by: 0,
+  lean: 0,
+  headRot: 0,
+  headDy: 0,
+  ankB: [-14, ANKLE_Y],
+  ankF: [14, ANKLE_Y],
+  footB: 0,
+  footF: 0,
+  bendB: 1,
+  bendF: -1,
+  armB: { elbow: [-38, -152], hand: [-36, -112] },
+  armF: { elbow: [38, -152], hand: [36, -112] },
+  liftB: 0,
+  liftF: 0,
+};
+
+const keyFor = (pose: DancerPose, phase: number): Key => {
+  switch (pose) {
+    case "dance":
+      return cycle(DANCE_KEYS, phase);
+    case "walk":
+      return cycle(WALK_KEYS, phase);
+    case "armsUp":
+      return {
+        ...DANCE_DOWN,
+        by: 4,
+        headRot: -4,
+        headDy: 0,
+        ankB: [-20, ANKLE_Y],
+        ankF: [20, ANKLE_Y],
+        armB: { elbow: [-56, -262], hand: [-50, -322], shape: HAND },
+        armF: { elbow: [56, -262], hand: [50, -322], shape: HAND },
+        liftB: 0,
+        liftF: 0,
+      };
+    case "held":
+      // Slumped and hoisted: arms draped out over two StrongMen's shoulders, toes dragging.
+      return {
+        ...STAND,
+        by: HELD_LIFT,
+        headRot: 14,
+        headDy: 9,
+        ankB: [-10, -44],
+        ankF: [12, -40],
+        footB: 50,
+        footF: 44,
+        bendB: -1,
+        bendF: -1,
+        armB: { elbow: [-70, -222], hand: [-106, -224], shape: "open", handDeg: 115 },
+        armF: { elbow: [70, -222], hand: [106, -224], shape: "open", handDeg: 65 },
+      };
+    case "sit":
+      return {
+        ...STAND,
+        bx: -6,
+        by: SEAT_Y - 6 - HIP_Y,
+        lean: -3,
+        headRot: -4,
+        ankB: [44, ANKLE_Y],
+        ankF: [60, ANKLE_Y],
+        kneeB: [40, SEAT_Y - 8],
+        kneeF: [56, SEAT_Y - 6],
+        armB: { elbow: [-4, -152], hand: [34, -116] },
+        armF: { elbow: [14, -150], hand: [52, -114] },
+      };
+    case "stand":
+    default:
+      return STAND;
+  }
+};
+
+type Look = { body: string; skirt: string; sleeve: string; hose: string; cap: string };
+const WOMAN: Record<DancerTint, Look> = {
+  khaki: { body: ink.khaki, skirt: ink.navy2, sleeve: ink.khaki, hose: ink.skin, cap: ink.paper },
+  brick: { body: ink.brick, skirt: ink.khaki, sleeve: ink.brick, hose: ink.skin, cap: ink.paper },
+  navy2: { body: ink.navy2, skirt: ink.brick, sleeve: ink.navy2, hose: ink.skin, cap: ink.paper },
+  mustard: { body: ink.mustard, skirt: ink.navy, sleeve: ink.mustard, hose: ink.skin, cap: ink.paper },
+};
+const MAN: Record<DancerTint, Look> = {
+  khaki: { body: ink.khaki, skirt: ink.khaki, sleeve: ink.khaki, hose: ink.navy, cap: ink.brick },
+  brick: { body: ink.brick, skirt: ink.brick, sleeve: ink.brick, hose: ink.navy2, cap: ink.navy },
+  navy2: { body: ink.navy2, skirt: ink.navy2, sleeve: ink.navy2, hose: ink.khaki, cap: ink.brick },
+  mustard: { body: ink.mustard, skirt: ink.mustard, sleeve: ink.mustard, hose: ink.brick, cap: ink.navy },
+};
+const TROFFEA: Look = { body: ink.navy, skirt: ink.navy, sleeve: ink.navy, hose: ink.skin, cap: ink.brick };
+
+/** A dancer of Strasbourg, 1518: Frau Troffea or one of the crowd. Weary, dazed, never mocked. */
+export const Dancer: React.FC<DancerProps> = ({
+  x,
+  y,
+  scale = 1,
+  facing = "right",
+  variant = "woman",
+  tint = "khaki",
+  pose = "stand",
+  phase = 0,
+  expression = "neutral",
+  shoes,
+  step = true,
+}) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("dancer");
+  const dir = facing === "left" ? -1 : 1;
+  const k = keyFor(pose, phase);
+  const look = variant === "troffea" ? TROFFEA : variant === "man" ? MAN[tint] : WOMAN[tint];
+  const man = variant === "man";
+  const sit = pose === "sit";
+  const shoeColor = shoes === "red" ? ink.brick : ink.outline;
+
+  // legs
+  const hipB: Pt = [-12 + k.bx, HIP_Y + k.by];
+  const hipF: Pt = [12 + k.bx, HIP_Y + k.by];
+  const kneeB = k.kneeB ?? ik(hipB, k.ankB, THIGH, SHIN, k.bendB);
+  const kneeF = k.kneeF ?? ik(hipF, k.ankF, THIGH, SHIN, k.bendF);
+  const toeB = sit || pose === "walk" ? 1 : -1;
+  const toeF = 1;
+  const legW = man ? 17 : 14;
+  const leg = (hip: Pt, knee: Pt, ank: Pt, toe: number, deg: number) => (
+    <HoseLeg hip={hip} knee={knee} ankle={ank} toe={toe} footDeg={deg} width={legW} color={look.hose} shoe={shoeColor} w={w * 0.9} off={off} ht={man ? "ht-navy" : undefined} />
+  );
+
+  // hem (skirt for women, tunic for men), in body coordinates (body = translate(bx,by))
+  const hemBase = man ? -78 : -40;
+  const hemRise = man ? 22 : 62;
+  const hemB = hemBase - hemRise * k.liftB;
+  const hemF = hemBase - hemRise * k.liftF;
+  const flare = man ? 44 : 54;
+  const fxB = -flare - 14 * k.liftB;
+  const fxF = flare + 14 * k.liftF;
+  const sway = -k.lean * 1.6;
+  const skirt = sit
+    ? `M-32,${WAIST_Y - 2} L32,${WAIST_Y - 2} Q36,${SEAT_Y - 14 - k.by} 58,${SEAT_Y - 16 - k.by} L70,${SEAT_Y - 16 - k.by} Q88,${SEAT_Y - 12 - k.by} 86,${SEAT_Y + (man ? -4 : 16) - k.by} Q30,${SEAT_Y + (man ? 0 : 22) - k.by} -38,${SEAT_Y + (man ? -6 : 10) - k.by}Z`
+    : `M-30,${WAIST_Y - 2} L30,${WAIST_Y - 2} Q${fxF * 0.8 + sway},${(WAIST_Y + hemF) / 2} ${fxF + sway},${hemF} Q${sway},${(hemB + hemF) / 2 + 8} ${fxB + sway},${hemB} Q${fxB * 0.8 + sway},${(WAIST_Y + hemB) / 2} -30,${WAIST_Y - 2}Z`;
+  const apron = sit
+    ? `M-20,${WAIST_Y} L22,${WAIST_Y} L64,${SEAT_Y - 14 - k.by} L70,${SEAT_Y + 12 - k.by} L-10,${SEAT_Y + 8 - k.by}Z`
+    : `M-21,${WAIST_Y} L21,${WAIST_Y} L${28 + sway},${Math.max(hemF, hemB) + 2 - Math.abs(hemF - hemB) * 0.5} L${-28 + sway},${Math.max(hemF, hemB) + 2 - Math.abs(hemF - hemB) * 0.5}Z`;
+
+  const SB: Pt = [-SH[0], SH[1]];
+  const SF: Pt = [SH[0], SH[1]];
+  const bodice = man
+    ? "M-30,-206 L30,-206 Q40,-184 36,-150 L34,-118 L-34,-118 L-36,-150 Q-40,-184 -30,-206Z"
+    : "M-27,-204 L27,-204 Q35,-184 31,-150 L29,-122 L-29,-122 L-31,-150 Q-35,-184 -27,-204Z";
+  const arm = (s: Pt, a: ArmSpec) => (
+    <Arm sh={s} a={a} width={man ? 19 : 16} color={look.sleeve} w={w} off={off} cuff={variant === "man" ? null : ink.paper} handR={10} ht={look.sleeve === ink.navy ? undefined : "ht-navy"} />
+  );
+  const upper = `rotate(${fmt(k.lean)} 0 ${HIP_Y})`;
+  const headT = `translate(${HEAD[0]},${HEAD[1] + k.headDy}) rotate(${fmt(k.headRot)})`;
+  const dancing = pose === "dance" || pose === "armsUp";
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {sit && step && (
+        <g>
+          <Plate d={`M-64,${SEAT_Y} L104,${SEAT_Y} L104,0 L-64,0Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
+          <path d={`M-64,${SEAT_Y + 4} L104,${SEAT_Y + 4} M20,${SEAT_Y + 4} L20,0`} stroke={ink.outline} strokeWidth={w * 0.5} opacity={0.6} />
+        </g>
+      )}
+      {/* motion ticks around the hiked foot and raised hands */}
+      {pose === "dance" && !lod && (
+        <g opacity={0.9}>
+          <Motion d={`M${fmt(k.ankB[0] - 26)},${fmt(k.ankB[1] + 22)} q-8,-10 -2,-22`} w={w} />
+          <Motion d={`M${fmt(k.ankF[0] + 30)},${fmt(k.ankF[1] + 22)} q8,-10 2,-22`} w={w} />
+        </g>
+      )}
+      {leg(hipB, kneeB, k.ankB, toeB, k.footB)}
+      {leg(hipF, kneeF, k.ankF, toeF, k.footF)}
+      <g transform={`translate(${fmt(k.bx)},${fmt(k.by)})`}>
+        {/* hem garment */}
+        <defs>
+          <clipPath id={`${id}-sk`}>
+            <path d={skirt} />
+          </clipPath>
+        </defs>
+        <Plate d={skirt} fill={look.skirt} w={w} off={off} />
+        <g clipPath={`url(#${id}-sk)`}>
+          <rect x={14} y={WAIST_Y - 4} width={120} height={200} fill="url(#ht-navy)" opacity={0.4} />
+          {!lod && !sit && !man && (
+            <g stroke={ink.outline} strokeWidth={w * 0.4} strokeLinecap="round" opacity={0.7}>
+              {[-22, 0, 22].map((px) => (
+                <path key={px} d={`M${px * 0.6},${WAIST_Y + 6} L${px * 1.3 + sway},${Math.max(hemB, hemF) - 4}`} />
+              ))}
+            </g>
+          )}
+        </g>
+        {variant === "troffea" && (
+          <g>
+            <Plate d={apron} fill={ink.paper} w={w * 0.85} off={off * 0.5} />
+            {!sit && !lod && (
+              <path d={`M${-27 + sway},${Math.max(hemF, hemB) - 10 - Math.abs(hemF - hemB) * 0.5} L${27 + sway},${Math.max(hemF, hemB) - 10 - Math.abs(hemF - hemB) * 0.5}`} stroke={ink.brick} strokeWidth={5} />
+            )}
+          </g>
+        )}
+        <g transform={upper}>
+          {arm(SB, k.armB)}
+          {arm(SF, k.armF)}
+          <Neck headY={HEAD[1]} ry={RY} collarY={-200} hw={9} w={w} off={off} />
+          <Plate d={bodice} fill={look.body} w={w} off={off} />
+          <path d={man ? "M20,-206 L30,-206 Q40,-184 36,-150 L34,-118 L22,-118Z" : "M18,-204 L27,-204 Q35,-184 31,-150 L29,-122 L19,-122Z"} fill="url(#ht-navy)" opacity={0.45} />
+          {man ? (
+            <g>
+              <Plate d="M-35,-128 L35,-128 L35,-116 L-35,-116Z" fill={ink.outline} w={w * 0.5} off={0} />
+              <rect x={-7} y={-130} width={14} height={16} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.5} />
+              <path d="M-14,-206 L0,-190 L14,-206" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+            </g>
+          ) : (
+            <g>
+              {/* chemise neckline and lacing */}
+              <path d="M-21,-204 Q0,-184 21,-204Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+              {!lod && (
+                <path d="M-8,-188 L8,-176 M8,-188 L-8,-176 M-8,-176 L8,-164 M8,-176 L-8,-164 M-8,-164 L8,-152 M8,-164 L-8,-152 M-8,-152 L8,-140 M8,-152 L-8,-140" stroke={variant === "troffea" ? ink.mustard : ink.paper} strokeWidth={2.2} strokeLinecap="round" />
+              )}
+              {variant === "troffea" && <Plate d="M-30,-130 L30,-130 L30,-120 L-30,-120Z" fill={ink.paper} w={w * 0.5} off={off * 0.3} />}
+            </g>
+          )}
+          {/* head */}
+          <g transform={headT}>
+            {variant === "woman" && <CoifBack w={w} off={off} />}
+            {variant === "troffea" && (
+              <path d="M-34,24 Q-42,-6 -30,-20 L30,-20 Q42,-6 34,24 Q28,30 22,20 L-22,20 Q-28,30 -34,24Z" fill={ink.outline} />
+            )}
+            <HeadShape rx={RX} ry={RY} w={w} off={off} ears={man} />
+            {man && <HairSides rx={RX} w={w} />}
+            <MedFace ex={expression} w={w} lod={lod} rx={RX} />
+            {variant === "woman" && <CoifFront w={w} off={off} lod={lod} />}
+            {variant === "troffea" && <Kerchief w={w} off={off} lod={lod} />}
+            {man && <SoftCap color={look.cap} w={w} off={off} />}
+          </g>
+        </g>
+      </g>
+      {dancing && !lod && (
+        <g>
+          <Motion d={`M${fmt(k.armF.hand[0] + k.bx + 22)},${fmt(k.armF.hand[1] + k.by - 8)} q12,8 10,22`} w={w} />
+          <Motion d={`M${fmt(k.armB.hand[0] + k.bx - 22)},${fmt(k.armB.hand[1] + k.by - 8)} q-12,8 -10,22`} w={w} />
+        </g>
+      )}
+      {sit && expression === "relieved" && !lod && (
+        <path d={`M${44 - 6},${HEAD[1] + k.by + 30} q10,-6 20,0 q10,6 20,0 M${44},${HEAD[1] + k.by + 42} q8,-5 16,0`} stroke={ink.outline} strokeWidth={w * 0.55} fill="none" strokeLinecap="round" />
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base1/src/kit/figures/Doctor.tsx src/kit/figures/Doctor.tsx
--- docs/superpowers/sdd-ep03/snap/base1/src/kit/figures/Doctor.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Doctor.tsx	2026-12-07 13:50:30
@@ -0,0 +1,147 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+import { Arm, ArmSpec, Motion } from "./human";
+import { HairSides, HeadShape, MedExpression, MedFace, Neck, ScholarCap, shoePath } from "./medieval";
+
+export type DoctorPose = "stand" | "readScroll" | "point" | "scratchHead";
+
+export type DoctorProps = {
+  /** Foot centre (ground point under the robe), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = hero size, about 330 px tall to the cap tuft. */
+  scale?: number;
+  /** Which way he points / glances. Default "right". */
+  facing?: "left" | "right";
+  pose?: DoctorPose;
+  /** Robe colour, to tell two doctors apart. Default "brick" (physician's scarlet). */
+  tint?: "brick" | "navy2";
+  /** Round reading spectacles. Default false. */
+  spectacles?: boolean;
+};
+
+const SH: Pt = [34, -206];
+const HEAD: Pt = [0, -258];
+const RX = 31;
+const RY = 35;
+
+type Spec = { armB: ArmSpec; armF: ArmSpec; armFTop: boolean; headRot: number; ex: MedExpression; scroll?: boolean };
+
+const spec = (pose: DoctorPose): Spec => {
+  const SB: Pt = [-SH[0], SH[1]];
+  const SF: Pt = [SH[0], SH[1]];
+  switch (pose) {
+    case "readScroll":
+      return {
+        armB: { elbow: [-70, -150], hand: [-54, -184], shape: "grip", handDeg: -90 },
+        armF: { elbow: [70, -150], hand: [54, -184], shape: "grip", handDeg: -90 },
+        armFTop: true,
+        headRot: 6,
+        ex: "stern",
+        scroll: true,
+      };
+    case "point":
+      return {
+        armB: { elbow: [SB[0] - 6, SB[1] + 50], hand: [-10, -140], shape: "fist" },
+        armF: { elbow: [SF[0] + 32, SF[1] + 10], hand: [SF[0] + 40, SF[1] - 52], shape: "up", handDeg: -90 },
+        armFTop: true,
+        headRot: -4,
+        ex: "stern",
+      };
+    case "scratchHead":
+      return {
+        armB: { elbow: [SB[0] - 26, SB[1] + 40], hand: [-36, -132], shape: "fist" },
+        armF: { elbow: [SF[0] + 34, SF[1] - 8], hand: [HEAD[0] + RX + 6, HEAD[1] - 22], shape: "point", handDeg: -150 },
+        armFTop: true,
+        headRot: -10,
+        ex: "puzzled",
+      };
+    case "stand":
+    default:
+      return {
+        armB: { elbow: [SB[0] - 6, SB[1] + 50], hand: [-8, -142], shape: "fist" },
+        armF: { elbow: [SF[0] + 6, SF[1] + 50], hand: [8, -140], shape: "fist" },
+        armFTop: true,
+        headRot: 0,
+        ex: "neutral",
+      };
+  }
+};
+
+/** A Strasbourg physician of 1518: long robe with a fur-trimmed collar, scholar cap, grey beard. No beak mask. */
+export const Doctor: React.FC<DoctorProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", tint = "brick", spectacles = false }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = facing === "left" ? -1 : 1;
+  const sp = spec(pose);
+  const robe = tint === "navy2" ? ink.navy2 : ink.brick;
+  const ht = tint === "navy2" ? "ht-navy" : "ht-brick";
+  const SB: Pt = [-SH[0], SH[1]];
+  const SF: Pt = [SH[0], SH[1]];
+  // wide hanging sleeves: drawn as a thick limb in robe colour, with a paper cuff
+  const arm = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={30} color={robe} cuff={ink.khaki} w={w} off={off} handR={11} ht={ht} />;
+  const gown = "M-32,-216 L32,-216 Q46,-180 46,-120 L58,-10 Q0,0 -58,-10 L-46,-120 Q-46,-180 -32,-216Z";
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {/* shoes peeking under the hem */}
+      <g transform="translate(-16,-12)">
+        <Plate d={shoePath(-1)} fill={ink.outline} w={w * 0.8} off={0} />
+      </g>
+      <g transform="translate(18,-12)">
+        <Plate d={shoePath(1)} fill={ink.outline} w={w * 0.8} off={0} />
+      </g>
+      {!sp.scroll && arm(SB, sp.armB)}
+      {!sp.armFTop && arm(SF, sp.armF)}
+      <Neck headY={HEAD[1]} ry={RY} collarY={-208} hw={10} w={w} off={off} />
+      <Plate d={gown} fill={robe} w={w} off={off} />
+      <path d="M20,-216 L32,-216 Q46,-180 46,-120 L58,-10 L34,-6 Q30,-120 20,-216Z" fill={`url(#${ht})`} opacity={0.5} />
+      {!lod && <path d="M-20,-150 L-30,-14 M0,-150 L0,-6 M20,-150 L30,-14" stroke={ink.outline} strokeWidth={w * 0.45} opacity={0.7} strokeLinecap="round" />}
+      {/* fur-trimmed front edges and collar */}
+      <Plate d="M-10,-212 L10,-212 L14,-6 L-14,-6Z" fill={ink.khaki} w={w * 0.7} off={off * 0.5} ht="ht-khaki" htOpacity={0.6} />
+      <Plate d="M-36,-222 Q0,-196 36,-222 L40,-204 Q0,-178 -40,-204Z" fill={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.6} />
+      <Plate d="M-46,-132 L46,-132 L46,-122 L-46,-122Z" fill={ink.outline} w={w * 0.4} off={0} />
+      {/* head */}
+      <g transform={`translate(${HEAD[0]},${HEAD[1]}) rotate(${sp.headRot})`}>
+        <HeadShape rx={RX} ry={RY} w={w} off={off} />
+        <HairSides rx={RX} w={w} />
+        <MedFace ex={sp.ex} w={w} lod={lod} rx={RX} spectacles={spectacles} />
+        {/* short paper-grey beard */}
+        <path d={`M${-RX + 3},10 Q${-RX + 6},48 0,52 Q${RX - 6},48 ${RX - 3},10 Q${RX - 8},28 12,28 L-12,28 Q${-RX + 8},28 ${-RX + 3},10Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
+        <path d="M-14,18 Q0,12 14,18 Q0,22 -14,18Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.45} />
+        <ScholarCap w={w} off={off} lod={lod} />
+      </g>
+      {sp.scroll && (
+        <g>
+          {/* an unrolled scroll held at chest height, its foot curling down */}
+          <Plate d="M-46,-180 L46,-180 L46,-96 Q30,-84 18,-96 L-46,-96Z" fill={ink.paper} w={w} off={off * 0.5} />
+          {!lod && (
+            <g stroke={ink.outline} strokeWidth={w * 0.4} strokeLinecap="round" opacity={0.75}>
+              {[-164, -152, -140, -128, -116].map((ly) => (
+                <path key={ly} d={`M-34,${ly} L${ly === -128 ? 4 : 32},${ly}`} />
+              ))}
+            </g>
+          )}
+          <Plate d="M-52,-188 L52,-188 L52,-176 L-52,-176Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+          <path d="M-48,-100 L-28,-100 L-28,-88 L-48,-88Z" fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.5} />
+        </g>
+      )}
+      {sp.scroll && arm(SB, sp.armB)}
+      {sp.armFTop && arm(SF, sp.armF)}
+      {pose === "scratchHead" && !lod && (
+        <g>
+          <Motion d={`M${RX + 26},${HEAD[1] - 52} q8,6 4,14`} w={w} />
+          <Motion d={`M${RX + 40},${HEAD[1] - 36} q8,6 4,14`} w={w} />
+        </g>
+      )}
+      {pose === "point" && !lod && (
+        <g>
+          <Motion d={`M${fmt(SF[0] + 22)},${fmt(SF[1] - 86)} l-8,-10 M${fmt(SF[0] + 40)},${fmt(SF[1] - 92)} l0,-14 M${fmt(SF[0] + 58)},${fmt(SF[1] - 86)} l8,-10`} w={w} />
+        </g>
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base1/src/kit/figures/MedievalTown.tsx src/kit/figures/MedievalTown.tsx
--- docs/superpowers/sdd-ep03/snap/base1/src/kit/figures/MedievalTown.tsx	1970-01-01 08:00:00
+++ src/kit/figures/MedievalTown.tsx	2026-12-07 13:47:15
@@ -0,0 +1,248 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, offFor, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { Cathedral, CathedralProps, gothicArch } from "./Cathedral";
+
+export { Cathedral, gothicArch };
+export type { CathedralProps };
+
+/**
+ * Strasbourg, 1518: half-timbered houses, the cathedral (Cathedral.tsx), the dance stage and the hill chapel.
+ * All props: x,y = base centre on the ground; scale 1 matches the Ep 3 figures at scale 1
+ * (a Dancer at scale 1 fits the TimberHouse door).
+ */
+
+// ---- TimberHouse ------------------------------------------------------------------------
+
+export type TimberHouseProps = {
+  x: number;
+  y: number;
+  /** 1 = about 900 px tall and 480 px wide (door 280 px: a scale-1 Dancer fits). */
+  scale?: number;
+  /** 0 = paper plaster, 1 = mustard plaster, 2 = khaki plaster (also varies the window layout). Default 0. */
+  variant?: 0 | 1 | 2;
+  /** 0..1 swings the street door open (hinged on its left edge). Default 0. */
+  door?: number;
+  /** Mirror the house (door on the right). Default false. */
+  flip?: boolean;
+};
+
+/** The house's door opening, in house-local units, for placing a figure in the doorway. */
+export const HOUSE_DOOR = { x: -80, width: 124, height: 280 };
+
+const PLASTER = [ink.paper, ink.mustard, ink.khaki];
+
+const Window: React.FC<{ cx: number; cy: number; ww: number; wh: number; w: number; off: number; shutters?: boolean; lod: boolean }> = ({
+  cx,
+  cy,
+  ww,
+  wh,
+  w,
+  off,
+  shutters = true,
+  lod,
+}) => (
+  <g>
+    {shutters && (
+      <>
+        <Plate d={`M${cx - ww / 2 - 30},${cy - wh / 2} L${cx - ww / 2},${cy - wh / 2} L${cx - ww / 2},${cy + wh / 2} L${cx - ww / 2 - 30},${cy + wh / 2}Z`} fill={ink.brick} w={w * 0.8} off={off * 0.5} />
+        <Plate d={`M${cx + ww / 2},${cy - wh / 2} L${cx + ww / 2 + 30},${cy - wh / 2} L${cx + ww / 2 + 30},${cy + wh / 2} L${cx + ww / 2},${cy + wh / 2}Z`} fill={ink.brick} w={w * 0.8} off={off * 0.5} />
+        {!lod && <path d={`M${cx - ww / 2 - 26},${cy - wh / 4} l22,0 M${cx - ww / 2 - 26},${cy + wh / 4} l22,0 M${cx + ww / 2 + 4},${cy - wh / 4} l22,0 M${cx + ww / 2 + 4},${cy + wh / 4} l22,0`} stroke={ink.outline} strokeWidth={w * 0.4} />}
+      </>
+    )}
+    <Plate d={`M${cx - ww / 2},${cy - wh / 2} L${cx + ww / 2},${cy - wh / 2} L${cx + ww / 2},${cy + wh / 2} L${cx - ww / 2},${cy + wh / 2}Z`} fill={ink.navy2} w={w} off={off * 0.5} ht="ht-navy" htOpacity={0.5} />
+    <path d={`M${cx},${cy - wh / 2} L${cx},${cy + wh / 2} M${cx - ww / 2},${cy} L${cx + ww / 2},${cy}`} stroke={ink.outline} strokeWidth={w * 0.7} />
+    {!lod && <path d={`M${cx - ww / 2 + 6},${cy - wh / 2 + 8} l10,0 M${cx + 6},${cy - wh / 2 + 8} l10,0`} stroke={ink.paper} strokeWidth={2.4} opacity={0.6} />}
+  </g>
+);
+
+/** A jettied, half-timbered Alsatian house with a steep street-facing gable and a door that swings open. */
+export const TimberHouse: React.FC<TimberHouseProps> = ({ x, y, scale = 1, variant = 0, door = 0, flip = false }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.3;
+  const id = useFigureId("house");
+  const plaster = PLASTER[variant];
+  const T = ink.outline; // timber
+  const beam = (d: string, k = 1) => <path d={d} stroke={T} strokeWidth={14 * k} strokeLinecap="square" fill="none" />;
+  const open = Math.min(1, Math.max(0, door));
+  const dx0 = HOUSE_DOOR.x - HOUSE_DOOR.width / 2;
+  const dw = HOUSE_DOOR.width;
+  const dh = HOUSE_DOOR.height;
+  const doorArch = `M${dx0},0 L${dx0},${-dh + 40} Q${dx0},${-dh} ${dx0 + dw / 2},${-dh} Q${dx0 + dw},${-dh} ${dx0 + dw},${-dh + 40} L${dx0 + dw},0Z`;
+  const panelW = dw * Math.cos((open * Math.PI) / 2.2);
+  const ground = "M-200,0 L-200,-330 L200,-330 L200,0Z";
+  const upper = "M-224,-330 L-224,-600 L224,-600 L224,-330Z";
+  const gable = "M-210,-600 L0,-910 L210,-600Z";
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * (flip ? -1 : 1)},${scale})`}>
+      {/* roof slopes behind the gable */}
+      <Plate d="M-252,-588 L0,-948 L252,-588 L224,-588 L0,-904 L-224,-588Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.5} />
+      {/* ground floor */}
+      <Plate d={ground} fill={plaster} w={w} off={off} ht={variant === 0 ? undefined : "ht-khaki"} htOpacity={0.25} />
+      <defs>
+        <clipPath id={`${id}-g`}>
+          <path d={ground} />
+        </clipPath>
+        <clipPath id={`${id}-u`}>
+          <path d={upper} />
+        </clipPath>
+        <clipPath id={`${id}-t`}>
+          <path d={gable} />
+        </clipPath>
+      </defs>
+      <g clipPath={`url(#${id}-g)`}>
+        {beam("M-200,-330 L-200,0 M200,-330 L200,0 M-200,-326 L200,-326")}
+        {beam(variant === 1 ? "M60,-320 L190,-130" : "M200,-320 L60,-130", 0.8)}
+        <rect x={110} y={-340} width={100} height={340} fill="url(#ht-navy)" opacity={0.25} />
+      </g>
+      <Window cx={variant === 1 ? 120 : 110} cy={-190} ww={variant === 2 ? 96 : 80} wh={96} w={w} off={off} lod={lod} shutters={variant !== 2} />
+      {/* doorway: dark interior, then the swinging door */}
+      <path d={doorArch} fill={ink.outline} />
+      {!lod && open > 0.05 && <path d={doorArch} fill="url(#ht-navy)" opacity={0.6} />}
+      {panelW > 2 && (
+        <g transform={`translate(${dx0},0) scale(${fmt(panelW / dw)},1) translate(${-dx0},0)`}>
+          <Plate d={doorArch} fill={ink.navy2} w={w} off={off * 0.5} />
+          {!lod && [1, 2, 3].map((i) => <path key={i} d={`M${dx0 + (dw * i) / 4},${-dh + 14} L${dx0 + (dw * i) / 4},0`} stroke={T} strokeWidth={w * 0.5} />)}
+          <path d={`M${dx0 + 6},${-dh + 60} l50,0 M${dx0 + 6},-60 l50,0`} stroke={ink.mustard} strokeWidth={7} strokeLinecap="round" />
+          <circle cx={dx0 + dw - 18} cy={-130} r={6} fill={ink.mustard} stroke={T} strokeWidth={w * 0.4} />
+        </g>
+      )}
+      <path d={doorArch} fill="none" stroke={T} strokeWidth={w * 1.6} />
+      {/* step */}
+      <Plate d={`M${dx0 - 14},0 L${dx0 + dw + 14},0 L${dx0 + dw + 14},-10 L${dx0 - 14},-10Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.4} />
+
+      {/* jettied upper floor */}
+      <Plate d={upper} fill={plaster} w={w} off={off} ht={variant === 0 ? undefined : "ht-khaki"} htOpacity={0.25} />
+      <g clipPath={`url(#${id}-u)`}>
+        {beam("M-224,-334 L224,-334 M-224,-596 L224,-596 M-224,-466 L224,-466", 1)}
+        {beam("M-218,-330 L-218,-600 M-74,-330 L-74,-600 M74,-330 L74,-600 M218,-330 L218,-600")}
+        {/* braces: the "Mann" figure in the outer bays */}
+        {beam("M-218,-334 L-150,-466 M-74,-334 L-142,-466 M218,-334 L150,-466 M74,-334 L142,-466", 0.8)}
+        <rect x={140} y={-610} width={100} height={290} fill="url(#ht-navy)" opacity={0.25} />
+      </g>
+      <Window cx={-146} cy={-534} ww={70} wh={70} w={w} off={off} lod={lod} shutters={false} />
+      <Window cx={0} cy={-470} ww={84} wh={110} w={w} off={off} lod={lod} shutters={variant !== 1} />
+      <Window cx={146} cy={-534} ww={70} wh={70} w={w} off={off} lod={lod} shutters={false} />
+      {/* jetty beam ends */}
+      {!lod && [-210, -150, -90, -30, 30, 90, 150, 210].map((bx) => <rect key={bx} x={bx - 7} y={-344} width={14} height={14} fill={T} />)}
+
+      {/* street gable */}
+      <Plate d={gable} fill={plaster} w={w} off={off} />
+      <g clipPath={`url(#${id}-t)`}>
+        {beam("M-210,-604 L210,-604 M-150,-720 L150,-720 M0,-910 L0,-600", 0.9)}
+        {beam("M-150,-604 L-60,-720 M150,-604 L60,-720 M-70,-724 L0,-820 M70,-724 L0,-820", 0.7)}
+        <rect x={60} y={-920} width={160} height={330} fill="url(#ht-navy)" opacity={0.25} />
+      </g>
+      <Window cx={0} cy={-664} ww={58} wh={64} w={w} off={off} lod={lod} shutters={false} />
+      {/* roof edge boards over the gable */}
+      <path d="M-240,-590 L0,-932 L240,-590" stroke={T} strokeWidth={w * 1.2} fill="none" strokeLinejoin="round" />
+    </g>
+  );
+};
+
+// ---- Stage ------------------------------------------------------------------------------
+
+export type StageProps = {
+  x: number;
+  y: number;
+  /** 1 = a 640 px wide platform, deck at STAGE_TOP (120 px up), bunting poles 430 px tall. */
+  scale?: number;
+};
+
+/** Height of the stage deck above its base at scale 1: stand performers at y - STAGE_TOP * scale. */
+export const STAGE_TOP = 120;
+
+/** The wooden dance stage the town council built, with a bunting line. */
+export const Stage: React.FC<StageProps> = ({ x, y, scale = 1 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.3;
+  const id = useFigureId("stage");
+  const front = `M-320,0 L-320,${-STAGE_TOP} L320,${-STAGE_TOP} L320,0Z`;
+  const flags = Array.from({ length: 11 }).map((_, i) => {
+    const t = (i + 0.5) / 11;
+    const fx = -300 + 600 * t;
+    const fy = -420 + 70 * 4 * t * (1 - t);
+    return { fx, fy, c: [ink.brick, ink.mustard, ink.navy2][i % 3] };
+  });
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale},${scale})`}>
+      {/* poles and bunting */}
+      {[-304, 304].map((px) => (
+        <Plate key={px} d={`M${px - 7},${-STAGE_TOP} L${px - 7},-430 L${px + 7},-430 L${px + 7},${-STAGE_TOP}Z`} fill={ink.khaki} w={w * 0.8} off={off * 0.5} />
+      ))}
+      <path d="M-300,-420 Q0,-280 300,-420" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" />
+      {flags.map(({ fx, fy, c }, i) => (
+        <Plate key={i} d={`M${fmt(fx - 20)},${fmt(fy - 2)} L${fmt(fx + 20)},${fmt(fy - 2)} L${fmt(fx)},${fmt(fy + 40)}Z`} fill={c} w={w * 0.6} off={off * 0.4} />
+      ))}
+      {/* deck */}
+      <Plate d={`M-334,${-STAGE_TOP - 16} L334,${-STAGE_TOP - 16} L334,${-STAGE_TOP + 4} L-334,${-STAGE_TOP + 4}Z`} fill={ink.mustard} w={w} off={off * 0.5} ht="ht-mustard" htOpacity={0.4} />
+      <Plate d={front} fill={ink.khaki} w={w} off={off} />
+      <defs>
+        <clipPath id={`${id}-f`}>
+          <path d={front} />
+        </clipPath>
+      </defs>
+      <g clipPath={`url(#${id}-f)`}>
+        {!lod && Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${-320 + i * 44},${-STAGE_TOP} L${-320 + i * 44},0`} stroke={ink.outline} strokeWidth={w * 0.5} />)}
+        <rect x={200} y={-STAGE_TOP} width={140} height={STAGE_TOP} fill="url(#ht-navy)" opacity={0.35} />
+        <path d={`M-320,${-STAGE_TOP + 8} L320,${-STAGE_TOP + 8}`} stroke={ink.outline} strokeWidth={w * 0.8} />
+      </g>
+      {/* corner posts and cross-brace */}
+      {[-320, 0, 320].map((px) => (
+        <Plate key={px} d={`M${px - 12},0 L${px - 12},${-STAGE_TOP} L${px + 12},${-STAGE_TOP} L${px + 12},0Z`} fill={ink.outline} w={w * 0.5} off={0} />
+      ))}
+      {/* steps up the right side */}
+      {[0, 1, 2].map((i) => (
+        <Plate key={i} d={`M332,${-i * 40} L${396 - i * 20},${-i * 40} L${396 - i * 20},${-(i + 1) * 40} L332,${-(i + 1) * 40}Z`} fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
+      ))}
+    </g>
+  );
+};
+
+// ---- HillChapel -------------------------------------------------------------------------
+
+export type HillChapelProps = {
+  x: number;
+  y: number;
+  /** 1 = a 500 px wide hilltop with a 300 px tall chapel. */
+  scale?: number;
+};
+
+/** The small whitewashed shrine on the hilltop the dancers were sent to, with its bell-cote. */
+export const HillChapel: React.FC<HillChapelProps> = ({ x, y, scale = 1 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.3;
+  const base = -60;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale},${scale})`}>
+      {/* hilltop */}
+      <Plate d={`M-260,0 Q-190,${base} -110,${base} L110,${base} Q190,${base} 260,0Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.6} />
+      {!lod && <path d={`M-40,${base + 2} Q-30,-20 -90,0`} stroke={ink.paper} strokeWidth={6} strokeDasharray="10 10" fill="none" />}
+      {/* nave */}
+      <Plate d={`M-100,${base} L-100,${base - 140} L100,${base - 140} L100,${base}Z`} fill={ink.paper} w={w} off={off} />
+      <rect x={50} y={base - 140} width={50} height={140} fill="url(#ht-navy)" opacity={0.3} />
+      {/* roof and front gable */}
+      <Plate d={`M-122,${base - 132} L0,${base - 250} L122,${base - 132}Z`} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
+      <Plate d={`M-92,${base - 140} L0,${base - 224} L92,${base - 140}Z`} fill={ink.paper} w={w * 0.8} off={off * 0.5} />
+      <circle cx={0} cy={base - 172} r={14} fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.6} />
+      {/* bell-cote with bell and cross */}
+      <Plate d={`M-22,${base - 236} L-22,${base - 296} L22,${base - 296} L22,${base - 236}Z`} fill={ink.paper} w={w * 0.8} off={off * 0.5} />
+      <path d={gothicArch(-12, 12, base - 242, base - 274, base - 290)} fill={ink.outline} />
+      <path d={`M-9,${base - 248} Q-9,${base - 276} 0,${base - 276} Q9,${base - 276} 9,${base - 248}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} />
+      <Plate d={`M-30,${base - 294} L0,${base - 318} L30,${base - 294}Z`} fill={ink.brick} w={w * 0.7} off={off * 0.4} />
+      <path d={`M0,${base - 318} L0,${base - 352} M-11,${base - 340} L11,${base - 340}`} stroke={ink.outline} strokeWidth={w * 1.1} strokeLinecap="round" />
+      {/* door and windows */}
+      <path d={gothicArch(-30, 30, base, base - 70, base - 104)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.8} />
+      {[-66, 66].map((wx) => (
+        <path key={wx} d={gothicArch(wx - 10, wx + 10, base - 70, base - 104, base - 120)} fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.6} />
+      ))}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base1/src/kit/figures/Musician.tsx src/kit/figures/Musician.tsx
--- docs/superpowers/sdd-ep03/snap/base1/src/kit/figures/Musician.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Musician.tsx	2026-12-07 13:45:09
@@ -0,0 +1,143 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+import { Arm, ArmSpec, Motion } from "./human";
+import { FeatherCap, HairSides, HeadShape, HoseLeg, MedFace, Neck } from "./medieval";
+
+export type Instrument = "drum" | "fife" | "bagpipe";
+
+export type MusicianProps = {
+  /** Foot centre (ground point between the shoes), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = hero size, about 320 px tall to the cap. */
+  scale?: number;
+  /** Which way he faces (the fife points this way). Default "right". */
+  facing?: "left" | "right";
+  instrument?: Instrument;
+  /** 0..1 loop phase: drumsticks alternate, fingers and bag pulse, the front foot taps. Animate as (frame / 20) % 1. */
+  phase?: number;
+};
+
+const HIP_Y = -112;
+const SH: Pt = [32, -198];
+const HEAD: Pt = [0, -250];
+const RX = 30;
+const RY = 34;
+const MOUTH: Pt = [HEAD[0] + 2, HEAD[1] + 22];
+
+const LOOK: Record<Instrument, { tunic: string; hose: string; cap: string }> = {
+  drum: { tunic: ink.brick, hose: ink.navy, cap: ink.navy2 },
+  fife: { tunic: ink.navy2, hose: ink.brick, cap: ink.brick },
+  bagpipe: { tunic: ink.khaki, hose: ink.navy2, cap: ink.navy },
+};
+
+/** A hired town musician of 1518 (feathered cap, short tunic, hose) with a tabor drum, a fife or a bagpipe. */
+export const Musician: React.FC<MusicianProps> = ({ x, y, scale = 1, facing = "right", instrument = "drum", phase = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = facing === "left" ? -1 : 1;
+  const look = LOOK[instrument];
+  const p = ((phase % 1) + 1) % 1;
+  const s = Math.sin(p * Math.PI * 2);
+  const bob = Math.abs(s) * -5;
+  const tap = Math.max(0, s) * 12;
+  const SB: Pt = [-SH[0], SH[1]];
+  const SF: Pt = [SH[0], SH[1]];
+
+  let armB: ArmSpec;
+  let armF: ArmSpec;
+  let ex: "puff" | "neutral" = "puff";
+  if (instrument === "drum") {
+    ex = "neutral";
+    armB = { elbow: [-52, -150], hand: [-26, -150 - 24 * Math.max(0, -s)], shape: "grip", handDeg: -20 };
+    armF = { elbow: [56, -150], hand: [30, -150 - 24 * Math.max(0, s)], shape: "grip", handDeg: -160 };
+  } else if (instrument === "fife") {
+    armB = { elbow: [6, -196], hand: [46, -228 + s * 2], shape: "grip", handDeg: -10 };
+    armF = { elbow: [70, -196], hand: [76, -232 - s * 2], shape: "grip", handDeg: -10 };
+  } else {
+    armB = { elbow: [-50, -168], hand: [-8, -150], shape: "grip", handDeg: 0 };
+    armF = { elbow: [50, -164], hand: [18, -124 + s * 2], shape: "grip", handDeg: -100 };
+  }
+  const arm = (sh: Pt, a: ArmSpec) => <Arm sh={sh} a={a} width={18} color={look.tunic} cuff={ink.paper} w={w} off={off} handR={10} ht="ht-navy" />;
+  const tunic = "M-30,-206 L30,-206 Q40,-184 36,-150 L46,-84 Q0,-76 -46,-84 L-36,-150 Q-40,-184 -30,-206Z";
+  const bag = 1 + 0.06 * s;
+
+  const drum = (
+    <g>
+      <path d={`M-40,-196 L40,-130`} stroke={ink.outline} strokeWidth={w * 0.8} />
+      <Plate d={`M-34,-134 L34,-134 L34,-82 Q0,-74 -34,-82Z`} fill={ink.mustard} w={w} off={off} ht="ht-mustard" htOpacity={0.4} />
+      {!lod && <path d="M-34,-126 L-17,-88 L0,-126 L17,-88 L34,-126" stroke={ink.outline} strokeWidth={w * 0.45} fill="none" strokeLinejoin="round" />}
+      <Plate d={`M-34,-82 Q0,-74 34,-82 L34,-90 Q0,-82 -34,-90Z`} fill={ink.brick} w={w * 0.7} off={off * 0.4} />
+      <Plate d={ell(0, -134, 34, 9)} fill={ink.paper} w={w} off={off * 0.4} />
+    </g>
+  );
+  const stick = (a: ArmSpec, sideX: number) => (
+    <Limb d={`M${fmt(a.hand[0])},${fmt(a.hand[1])} L${fmt(sideX)},${fmt(-140)}`} width={5} color={ink.paper} w={w * 0.6} off={off * 0.3} />
+  );
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <HoseLeg hip={[-12, HIP_Y]} knee={[-14, -60]} ankle={[-16, -12]} toe={-1} width={16} color={look.hose} w={w * 0.9} off={off} ht="ht-navy" />
+      <HoseLeg hip={[12, HIP_Y]} knee={[16, -62]} ankle={[18, -12 - tap * 0.4]} toe={1} footDeg={-tap * 1.5} width={16} color={look.hose} w={w * 0.9} off={off} ht="ht-navy" />
+      <g transform={`translate(0,${fmt(bob)})`}>
+        {instrument === "bagpipe" && (
+          <g>
+            {/* drones over the back shoulder */}
+            <Limb d="M-16,-176 L-70,-300" width={8} color={ink.outline} w={w * 0.6} off={0} />
+            <Limb d="M-10,-176 L-46,-318" width={8} color={ink.outline} w={w * 0.6} off={0} />
+            <Plate d="M-78,-306 L-62,-306 L-60,-292 L-80,-292Z" fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
+            <Plate d="M-54,-324 L-38,-324 L-37,-310 L-56,-310Z" fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
+          </g>
+        )}
+        {arm(SB, armB)}
+        <Neck headY={HEAD[1]} ry={RY} collarY={-202} hw={9} w={w} off={off} />
+        <Plate d={tunic} fill={look.tunic} w={w} off={off} ht="ht-navy" htOpacity={0.2} />
+        <path d="M20,-206 L30,-206 Q40,-184 36,-150 L46,-84 L28,-80Z" fill="url(#ht-navy)" opacity={0.45} />
+        <Plate d="M-37,-130 L37,-130 L38,-118 L-38,-118Z" fill={ink.outline} w={w * 0.5} off={0} />
+        <path d="M-14,-206 L0,-190 L14,-206" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+        {instrument === "drum" && drum}
+        {instrument === "bagpipe" && (
+          <g>
+            {/* bag squeezed under the arm, blowpipe to the mouth, chanter down the front */}
+            <g transform={`translate(-14,-162) scale(${fmt(bag)}) translate(14,162)`}>
+              <Plate d="M-50,-186 Q-8,-200 12,-170 Q22,-140 -6,-128 Q-52,-122 -56,-156 Q-58,-178 -50,-186Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.5} />
+            </g>
+            <Limb d={`M-4,-180 L${MOUTH[0] + 2},${MOUTH[1] + 4}`} width={6} color={ink.outline} w={w * 0.5} off={0} />
+            <Limb d="M4,-150 L22,-82" width={9} color={ink.khaki} w={w * 0.6} off={off * 0.3} />
+            <Plate d="M14,-86 L30,-86 L34,-74 L12,-74Z" fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
+          </g>
+        )}
+        <g transform={`translate(${HEAD[0]},${HEAD[1]}) rotate(${instrument === "fife" ? 4 : -2 + s * 3})`}>
+          <HeadShape rx={RX} ry={RY} w={w} off={off} />
+          <HairSides rx={RX} w={w} />
+          <MedFace ex={ex} w={w} lod={lod} rx={RX} />
+          <g transform="translate(0,-4)">
+            <FeatherCap color={look.cap} w={w} off={off} lod={lod} />
+          </g>
+        </g>
+        {instrument === "fife" && (
+          <g>
+            <Limb d={`M${MOUTH[0] - 4},${MOUTH[1] - 2} L${MOUTH[0] + 98},${MOUTH[1] - 14}`} width={8} color={ink.mustard} w={w * 0.6} off={off * 0.3} />
+            {!lod && [30, 44, 58, 72].map((fx) => <circle key={fx} cx={MOUTH[0] + fx} cy={MOUTH[1] - 2 - fx * 0.12} r={1.8} fill={ink.outline} />)}
+          </g>
+        )}
+        {arm(SF, armF)}
+        {instrument === "drum" && (
+          <>
+            {stick(armB, 4)}
+            {stick(armF, 14)}
+          </>
+        )}
+      </g>
+      {!lod && (
+        <g>
+          <Motion d={`M${instrument === "fife" ? 116 : 56},${HEAD[1] - 24} q10,6 6,16`} w={w} />
+          <Motion d={`M${instrument === "fife" ? 128 : 68},${HEAD[1] - 2} q10,6 6,16`} w={w} />
+        </g>
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base1/src/kit/figures/StrongMan.tsx src/kit/figures/StrongMan.tsx
--- docs/superpowers/sdd-ep03/snap/base1/src/kit/figures/StrongMan.tsx	1970-01-01 08:00:00
+++ src/kit/figures/StrongMan.tsx	2026-12-07 13:44:02
@@ -0,0 +1,104 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+import { Arm, ArmSpec } from "./human";
+import { HeadShape, HoseLeg, MedFace, Neck } from "./medieval";
+import { DANCER_ARMPIT } from "./Dancer";
+
+export type StrongManPose = "stand" | "hold";
+
+export type StrongManProps = {
+  /** Foot centre (ground point between the boots), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = hero size, about 345 px tall: a head taller and much broader than a Dancer at the same scale. */
+  scale?: number;
+  /** Which way he faces (and grips, in "hold"). Default "right". */
+  facing?: "left" | "right";
+  pose?: StrongManPose;
+};
+
+const HIP_Y = -138;
+const SH: Pt = [54, -232];
+const HEAD: Pt = [0, -296];
+const RX = 36;
+const RY = 36;
+
+/** His gripping hand in "hold", relative to his foot point at scale 1 (facing right; mirror for left). */
+export const STRONGMAN_GRIP: Pt = [116, DANCER_ARMPIT[1]];
+
+/**
+ * Foot-to-foot distance from a "held" Dancer to each StrongMan, at scale 1. Multiply by the shared scale:
+ *   <StrongMan x={cx - HELD_SPACING * s} y={gy} scale={s} facing="right" pose="hold" />
+ *   <StrongMan x={cx + HELD_SPACING * s} y={gy} scale={s} facing="left"  pose="hold" />
+ *   <Dancer    x={cx} y={gy} scale={s} pose="held" ... />   // draw the Dancer LAST
+ * His hand then tucks under her armpit and her arm drapes over his shoulder.
+ */
+export const HELD_SPACING = STRONGMAN_GRIP[0] + DANCER_ARMPIT[0];
+
+type Spec = { armB: ArmSpec; armF: ArmSpec; lean: number; armFTop: boolean };
+
+const spec = (pose: StrongManPose): Spec => {
+  const SB: Pt = [-SH[0], SH[1]];
+  const SF: Pt = [SH[0], SH[1]];
+  if (pose === "hold") {
+    return {
+      lean: 3,
+      // back fist braced on the hip, front hand hooked up under the dancer's arm
+      armB: { elbow: [-92, -190], hand: [-50, -146], shape: "fist" },
+      armF: { elbow: [76, -170], hand: STRONGMAN_GRIP, shape: "cup", handDeg: -35 },
+      armFTop: true,
+    };
+  }
+  return {
+    lean: 0,
+    armB: { elbow: [SB[0] - 22, SB[1] + 52], hand: [SB[0] - 14, SB[1] + 100], shape: "fist" },
+    armF: { elbow: [SF[0] + 22, SF[1] + 52], hand: [SF[0] + 14, SF[1] + 100], shape: "fist" },
+    armFTop: true,
+  };
+};
+
+/** A burly hired strong man: rolled sleeves, leather jerkin, cropped hair and a big beard. */
+export const StrongMan: React.FC<StrongManProps> = ({ x, y, scale = 1, facing = "right", pose = "stand" }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = facing === "left" ? -1 : 1;
+  const sp = spec(pose);
+  const SB: Pt = [-SH[0], SH[1]];
+  const SF: Pt = [SH[0], SH[1]];
+  const arm = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={32} color={ink.brick} forearm={ink.skin} w={w} off={off} handR={15} ht="ht-brick" />;
+  const torso = "M-52,-244 L52,-244 Q70,-214 64,-170 L58,-128 L-58,-128 L-64,-170 Q-70,-214 -52,-244Z";
+  const jerkin = "M-46,-242 L-14,-242 L-10,-130 L-58,-130 L-62,-170 Q-66,-212 -46,-242Z M46,-242 L14,-242 L10,-130 L58,-130 L62,-170 Q66,-212 46,-242Z";
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <HoseLeg hip={[-24, HIP_Y]} knee={[-28, -72]} ankle={[-28, -12]} toe={-1} width={30} color={ink.navy} w={w} off={off} ht="ht-navy" />
+      <HoseLeg hip={[24, HIP_Y]} knee={[30, -72]} ankle={[30, -12]} toe={1} width={30} color={ink.navy} w={w} off={off} ht="ht-navy" />
+      <g transform={`rotate(${sp.lean} 0 ${HIP_Y})`}>
+        {arm(SB, sp.armB)}
+        {!sp.armFTop && arm(SF, sp.armF)}
+        <Neck headY={HEAD[1]} ry={RY} collarY={-236} hw={20} w={w} off={off} />
+        <Plate d={torso} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.3} />
+        <Plate d={jerkin} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
+        {!lod && <path d="M-14,-226 L14,-214 M-14,-206 L14,-194 M-14,-186 L14,-174" stroke={ink.outline} strokeWidth={w * 0.5} strokeLinecap="round" />}
+        <Plate d="M-60,-142 L60,-142 L60,-124 L-60,-124Z" fill={ink.outline} w={w * 0.5} off={0} />
+        <rect x={-10} y={-144} width={20} height={22} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.5} />
+        {/* short skirt of the tunic below the belt */}
+        <Plate d="M-58,-124 L58,-124 L64,-100 L-64,-100Z" fill={ink.brick} w={w} off={off} />
+        <g transform={`translate(${HEAD[0]},${HEAD[1]})`}>
+          <HeadShape rx={RX} ry={RY} w={w} off={off} />
+          {/* cropped hair */}
+          <path d={`M${-RX + 1},-6 Q${-RX - 2},${-RY - 6} 0,${-RY - 6} Q${RX + 2},${-RY - 6} ${RX - 1},-6 Q${RX - 6},-20 ${RX - 12},-24 Q0,-30 ${-RX + 12},-24 Q${-RX + 6},-20 ${-RX + 1},-6Z`} fill={ink.outline} />
+          <MedFace ex={pose === "hold" ? "strain" : "stern"} w={w} lod={lod} rx={RX} sweat={pose === "hold"} />
+          {/* full beard around the mouth */}
+          <path d={`M${-RX + 2},6 Q${-RX + 2},44 0,48 Q${RX - 2},44 ${RX - 2},6 Q${RX - 10},18 ${RX - 16},16 Q14,12 10,16 L10,30 L-10,30 L-10,16 Q-14,12 ${-RX + 16},16 Q${-RX + 10},18 ${-RX + 2},6Z`} fill={ink.outline} />
+          <path d={`M-16,14 Q-8,8 0,12 Q8,8 16,14 Q8,16 0,15 Q-8,16 -16,14Z`} fill={ink.outline} />
+          {!lod && <Plate d={ell(0, 8, 7, 6)} fill={ink.skin} w={w * 0.6} off={0} />}
+        </g>
+        {sp.armFTop && arm(SF, sp.armF)}
+      </g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep03/snap/base1/src/kit/figures/medieval.tsx src/kit/figures/medieval.tsx
--- docs/superpowers/sdd-ep03/snap/base1/src/kit/figures/medieval.tsx	1970-01-01 08:00:00
+++ src/kit/figures/medieval.tsx	2026-12-07 13:49:58
@@ -0,0 +1,263 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, Plate, Pt } from "./shared";
+import { useLn } from "./human";
+
+/**
+ * Drawing helpers shared by the Ep 3 medieval figures (Dancer, Doctor, Musician, StrongMan).
+ * Built on shared.tsx / human.tsx; nothing here is used by the Ep 1 / Ep 2 figures.
+ */
+
+export const P = (p: Pt) => `${fmt(p[0])},${fmt(p[1])}`;
+export const poly = (list: Pt[]) => list.map((p, i) => `${i ? "L" : "M"}${P(p)}`).join(" ");
+export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
+export const mixPt = (a: Pt, b: Pt, t: number): Pt => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
+export const smooth = (t: number) => t * t * (3 - 2 * t);
+
+/** Two-bone IK: the knee (or elbow) between `root` and `end`. bend +1 puts it to the root→end line's left (screen). */
+export const ik = (root: Pt, end: Pt, L1: number, L2: number, bend: 1 | -1): Pt => {
+  const dx = end[0] - root[0];
+  const dy = end[1] - root[1];
+  const raw = Math.hypot(dx, dy) || 1;
+  const d = Math.min(Math.max(raw, Math.abs(L1 - L2) + 0.01), L1 + L2 - 0.01);
+  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
+  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
+  const ux = dx / raw;
+  const uy = dy / raw;
+  return [root[0] + ux * a - uy * h * bend, root[1] + uy * a + ux * h * bend];
+};
+
+/** A broad-toed 1500s shoe; the ankle is at (0,0), sole at y=12, toe along +x*t. */
+export const shoePath = (t: number) =>
+  `M${-11 * t},-7 L${7 * t},-7 Q${21 * t},-6 ${25 * t},3 Q${27 * t},12 ${20 * t},12 L${-12 * t},12 Q${-14 * t},2 ${-11 * t},-7Z`;
+
+/** Hose leg (hip → knee → ankle) with a shoe; `shoe` colours the shoe (default near-black). */
+export const HoseLeg: React.FC<{
+  hip: Pt;
+  knee: Pt;
+  ankle: Pt;
+  toe: number;
+  footDeg?: number;
+  width: number;
+  color: string;
+  shoe?: string;
+  w: number;
+  off: number;
+  ht?: string;
+}> = ({ hip, knee, ankle, toe, footDeg = 0, width, color, shoe = ink.outline, w, off, ht }) => (
+  <g>
+    <Limb d={`M${P(hip)} L${P(knee)} L${P(ankle)}`} width={width} color={color} w={w} off={off} ht={ht} htOpacity={0.35} />
+    <g transform={`translate(${P(ankle)}) rotate(${fmt(footDeg * toe)})`}>
+      <Plate d={shoePath(toe)} fill={shoe} w={w * 0.8} off={shoe === ink.outline ? 0 : off * 0.5} ht={shoe === ink.brick ? "ht-brick" : undefined} htOpacity={0.35} />
+      <path d={`M${6 * toe},-3 Q${16 * toe},-2 ${20 * toe},3`} stroke={ink.paper} strokeWidth={2.2} fill="none" opacity={0.5} />
+    </g>
+  </g>
+);
+
+export type MedExpression = "neutral" | "weary" | "dazed" | "relieved" | "stern" | "puzzled" | "puff" | "strain";
+
+/** A teardrop of sweat, tip up. */
+export const Sweat: React.FC<{ x: number; y: number; r: number; w: number }> = ({ x, y, r, w }) => (
+  <path
+    d={`M${x},${y - r * 2} Q${x + r * 1.1},${y - r * 0.3} ${x + r},${y + r * 0.2} A${r},${r} 0 1,1 ${x - r},${y + r * 0.2} Q${x - r * 1.1},${y - r * 0.3} ${x},${y - r * 2}Z`}
+    fill={ink.paper}
+    stroke={ink.outline}
+    strokeWidth={w * 0.55}
+    strokeLinejoin="round"
+  />
+);
+
+/** Face features in head-local units (head ellipse about 30 × 34, centred on 0,0). */
+export const MedFace: React.FC<{ ex: MedExpression; w: number; lod: boolean; rx?: number; spectacles?: boolean; sweat?: boolean }> = ({
+  ex,
+  w,
+  lod,
+  rx = 30,
+  spectacles,
+  sweat,
+}) => {
+  const ln = useLn(w);
+  const k = ink.outline;
+  const L = -12;
+  const R = 12;
+  const ey = 0;
+  const showSweat = sweat ?? (ex === "weary" || ex === "strain");
+  return (
+    <g>
+      {!lod && (
+        <>
+          <circle cx={-20} cy={13} r={ex === "puff" ? 11 : 7} fill="url(#ht-brick)" />
+          <circle cx={20} cy={13} r={ex === "puff" ? 11 : 7} fill="url(#ht-brick)" />
+        </>
+      )}
+      {ex === "neutral" && (
+        <>
+          <circle cx={L} cy={ey} r={4.4} fill={k} />
+          <circle cx={R} cy={ey} r={4.4} fill={k} />
+          {ln(`M${L - 7},${ey - 11} Q${L},${ey - 15} ${L + 7},${ey - 11} M${R - 7},${ey - 11} Q${R},${ey - 15} ${R + 7},${ey - 11}`, 0.75)}
+          {ln("M-6,21 Q0,24 6,21", 0.7)}
+        </>
+      )}
+      {ex === "weary" && (
+        <>
+          {/* heavy half-closed lids over low pupils, bags under, brows tilted up in the middle */}
+          {ln(`M${L - 7},${ey - 1} Q${L},${ey + 2} ${L + 7},${ey - 1} M${R - 7},${ey - 1} Q${R},${ey + 2} ${R + 7},${ey - 1}`, 0.85)}
+          <circle cx={L} cy={ey + 3.5} r={3.2} fill={k} />
+          <circle cx={R} cy={ey + 3.5} r={3.2} fill={k} />
+          {!lod && ln(`M${L - 6},${ey + 10} Q${L},${ey + 13} ${L + 6},${ey + 10} M${R - 6},${ey + 10} Q${R},${ey + 13} ${R + 6},${ey + 10}`, 0.45)}
+          {ln(`M${L - 8},${ey - 8} L${L + 7},${ey - 14} M${R - 7},${ey - 14} L${R + 8},${ey - 8}`, 0.85)}
+          {ln("M-7,24 Q0,19 7,24", 0.75)}
+        </>
+      )}
+      {ex === "dazed" && (
+        <>
+          {/* wide, unfocused eyes and a slack little mouth */}
+          <circle cx={L} cy={ey} r={7.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
+          <circle cx={R} cy={ey} r={7.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
+          <circle cx={L + 1.5} cy={ey - 1} r={2.8} fill={k} />
+          <circle cx={R - 2} cy={ey + 1} r={2.8} fill={k} />
+          {ln(`M${L - 7},${ey - 14} Q${L},${ey - 18} ${L + 7},${ey - 13} M${R - 7},${ey - 13} Q${R},${ey - 18} ${R + 7},${ey - 14}`, 0.7)}
+          <path d={ell(0, 23, 4.5, 5.5)} fill={k} />
+        </>
+      )}
+      {ex === "relieved" && (
+        <>
+          {ln(`M${L - 7},${ey} Q${L},${ey + 6} ${L + 7},${ey} M${R - 7},${ey} Q${R},${ey + 6} ${R + 7},${ey}`, 0.95)}
+          {ln(`M${L - 7},${ey - 11} Q${L},${ey - 15} ${L + 7},${ey - 12} M${R - 7},${ey - 12} Q${R},${ey - 15} ${R + 7},${ey - 11}`, 0.7)}
+          <path d={ell(1, 22, 4, 3.6)} fill={k} />
+        </>
+      )}
+      {ex === "stern" && (
+        <>
+          <circle cx={L} cy={ey + 1} r={4} fill={k} />
+          <circle cx={R} cy={ey + 1} r={4} fill={k} />
+          {ln(`M${L - 8},${ey - 12} L${L + 7},${ey - 7} M${R - 7},${ey - 7} L${R + 8},${ey - 12}`, 1)}
+          {ln("M-7,22 L7,22", 0.75)}
+        </>
+      )}
+      {ex === "puzzled" && (
+        <>
+          <circle cx={L} cy={ey} r={4.2} fill={k} />
+          <circle cx={R} cy={ey - 1} r={4.6} fill={k} />
+          {ln(`M${L - 8},${ey - 9} L${L + 7},${ey - 9}`, 0.9)}
+          {ln(`M${R - 7},${ey - 14} Q${R},${ey - 23} ${R + 9},${ey - 15}`, 0.9)}
+          {ln("M-8,23 Q-3,19 1,23 Q5,27 8,22", 0.75)}
+        </>
+      )}
+      {ex === "puff" && (
+        <>
+          {ln(`M${L - 7},${ey} Q${L},${ey - 6} ${L + 7},${ey} M${R - 7},${ey} Q${R},${ey - 6} ${R + 7},${ey}`, 0.95)}
+          {ln(`M${L - 7},${ey - 14} Q${L},${ey - 19} ${L + 7},${ey - 14} M${R - 7},${ey - 14} Q${R},${ey - 19} ${R + 7},${ey - 14}`, 0.7)}
+          <circle cx={0} cy={22} r={3.6} fill={k} />
+        </>
+      )}
+      {ex === "strain" && (
+        <>
+          {ln(`M${L - 7},${ey - 2} L${L + 6},${ey + 2} L${L - 7},${ey + 5} M${R + 7},${ey - 2} L${R - 6},${ey + 2} L${R + 7},${ey + 5}`, 0.9)}
+          {ln(`M${L - 8},${ey - 8} L${L + 7},${ey - 14} M${R - 7},${ey - 14} L${R + 8},${ey - 8}`, 1)}
+          <rect x={-10} y={18} width={20} height={8} rx={2} fill={ink.paper} stroke={k} strokeWidth={w * 0.55} />
+          {ln("M-10,22 L10,22", 0.35)}
+        </>
+      )}
+      {/* nose */}
+      {ln("M-1,5 Q4,11 6,8", 0.6)}
+      {spectacles && (
+        <g>
+          <circle cx={L} cy={ey} r={9.5} fill={ink.paper} fillOpacity={0.35} stroke={k} strokeWidth={w * 0.6} />
+          <circle cx={R} cy={ey} r={9.5} fill={ink.paper} fillOpacity={0.35} stroke={k} strokeWidth={w * 0.6} />
+          {ln(`M${L + 9},${ey - 2} Q0,${ey - 6} ${R - 9},${ey - 2}`, 0.5)}
+        </g>
+      )}
+      {showSweat && !lod && (
+        <>
+          <Sweat x={rx + 8} y={-16} r={5} w={w} />
+          <Sweat x={-rx - 6} y={-2} r={4} w={w} />
+        </>
+      )}
+    </g>
+  );
+};
+
+/** Ears + head ellipse (no features). */
+export const HeadShape: React.FC<{ rx: number; ry: number; w: number; off: number; ears?: boolean }> = ({ rx, ry, w, off, ears = true }) => (
+  <g>
+    {ears && (
+      <>
+        <Plate d={ell(-rx - 1, 4, 6, 9)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
+        <Plate d={ell(rx + 1, 4, 6, 9)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
+      </>
+    )}
+    <Plate d={ell(0, 2, rx, ry)} fill={ink.skin} w={w} off={off} />
+  </g>
+);
+
+/** A neck plate from the head down to the collar. */
+export const Neck: React.FC<{ headY: number; ry: number; collarY: number; hw: number; w: number; off: number }> = ({ headY, ry, collarY, hw, w, off }) => (
+  <Plate d={`M${-hw},${headY + ry - 12} L${hw},${headY + ry - 12} L${hw},${collarY} L${-hw},${collarY}Z`} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
+);
+
+// ---- headwear, all in head-local units for a head of about 30 × 34 -----------------------
+
+/** White linen coif: drawn in two parts around the face. */
+export const CoifBack: React.FC<{ w: number; off: number }> = ({ w, off }) => (
+  <Plate d="M-37,26 Q-46,-30 0,-46 Q46,-30 37,26 Q30,34 24,24 L-24,24 Q-30,34 -37,26Z" fill={ink.paper} w={w} off={off} />
+);
+export const CoifFront: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
+  <g>
+    <Plate d="M-33,6 Q-36,-38 0,-40 Q36,-38 33,6 Q30,-20 0,-22 Q-30,-20 -33,6Z" fill={ink.paper} w={w} off={off * 0.5} />
+    {!lod && <path d="M-26,-12 Q0,-30 26,-12" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" opacity={0.6} />}
+    {/* chin tie */}
+    <path d="M-29,16 Q0,46 29,16" stroke={ink.outline} strokeWidth={w * 0.5} fill="none" opacity={0.75} />
+  </g>
+);
+
+/** Troffea's brick kerchief with paper dots, knotted at the back (−x) with two tails. */
+export const Kerchief: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
+  <g>
+    <Plate d="M-30,-14 Q-44,-14 -56,-28 Q-52,-6 -40,-2 Q-52,6 -60,2 Q-50,16 -32,2Z" fill={ink.brick} w={w * 0.85} off={off * 0.5} />
+    <Plate d="M-36,8 Q-42,-42 0,-44 Q42,-42 36,8 Q34,-14 22,-18 Q0,-26 -22,-18 Q-34,-14 -36,8Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
+    <Plate d={ell(-34, -8, 8, 7)} fill={ink.brick} w={w * 0.8} off={off * 0.5} />
+    {!lod &&
+      [
+        [-18, -32],
+        [4, -36],
+        [24, -28],
+        [-28, -14],
+        [-6, -24],
+        [16, -20],
+      ].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={3} fill={ink.paper} />)}
+  </g>
+);
+
+/** A soft rounded cap (the men's everyday cap). */
+export const SoftCap: React.FC<{ color: string; w: number; off: number }> = ({ color, w, off }) => (
+  <g>
+    <Plate d="M-34,-10 Q-40,-50 -4,-54 Q38,-54 38,-14 Q2,-24 -34,-10Z" fill={color} w={w} off={off} ht="ht-navy" htOpacity={0.25} />
+    <Plate d="M-36,-6 Q0,-22 37,-10 L36,-2 Q0,-14 -35,2Z" fill={color} w={w * 0.85} off={off * 0.5} />
+  </g>
+);
+
+/** Short dark hair around the sides and back of a bare or capped head. */
+export const HairSides: React.FC<{ rx: number; w: number }> = ({ rx, w }) => (
+  <path d={`M${-rx - 2},10 Q${-rx - 6},-24 ${-rx + 10},-30 L${-rx + 8},-6 Q${-rx + 2},0 ${-rx - 2},10Z M${rx + 2},10 Q${rx + 6},-24 ${rx - 10},-30 L${rx - 8},-6 Q${rx - 2},0 ${rx + 2},10Z`} fill={ink.outline} stroke={ink.outline} strokeWidth={w * 0.4} />
+);
+
+/** The doctor's scholar cap: a soft, ridged biretta with a tuft. */
+export const ScholarCap: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
+  <g>
+    <Plate d="M-38,-12 Q-44,-44 -20,-50 L20,-50 Q44,-44 38,-12 Q0,-22 -38,-12Z" fill={ink.navy} w={w} off={off} />
+    {!lod && <path d="M-14,-48 Q-18,-30 -16,-16 M14,-48 Q18,-30 16,-16" stroke={ink.navy2} strokeWidth={w * 0.9} fill="none" />}
+    <Plate d="M-40,-10 Q0,-22 40,-10 L39,-1 Q0,-13 -39,-1Z" fill={ink.navy2} w={w * 0.8} off={off * 0.5} />
+    <Plate d="M-5,-50 L5,-50 L3,-60 L-3,-60Z" fill={ink.mustard} w={w * 0.6} off={off * 0.4} />
+  </g>
+);
+
+/** A brimmed musician's cap with a long mustard feather sweeping back (−x). */
+export const FeatherCap: React.FC<{ color: string; w: number; off: number; lod: boolean }> = ({ color, w, off, lod }) => (
+  <g>
+    <Plate d="M-20,-40 Q-60,-64 -86,-50 Q-60,-50 -34,-30Z" fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
+    {!lod && <path d="M-28,-36 Q-56,-54 -80,-50" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" />}
+    <Plate d="M-30,-14 Q-32,-50 0,-52 Q32,-50 30,-14Z" fill={color} w={w} off={off} ht="ht-navy" htOpacity={0.25} />
+    <Plate d="M-46,-8 Q0,-26 46,-8 Q48,0 40,0 Q0,-12 -40,0 Q-48,0 -46,-8Z" fill={color} w={w} off={off * 0.5} />
+  </g>
+);
--- docs/superpowers/sdd-ep03/snap/base1/package.json	2026-12-07 13:37:03
+++ package.json	2026-12-07 13:47:53
@@ -10,6 +10,7 @@
     "still:kit": "remotion still src/index.ts KitSheet docs/screenshots/kit-sheet.png",
     "still:cast": "remotion still src/index.ts CastSheet docs/screenshots/cast-sheet.png",
     "still:cast02": "remotion still src/index.ts CastSheetEp02 docs/screenshots/cast-sheet-ep02.png",
+    "still:cast03": "remotion still src/index.ts CastSheetEp03 docs/screenshots/cast-sheet-ep03.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-great-emu-war.mp4 --codec=h264",
```
