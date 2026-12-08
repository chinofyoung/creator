# Review package Ep2 Task 1 (diff vs pre-task snapshot; no git)
diff --color -ruN docs/superpowers/sdd-ep02/snap/base1/src/CastSheetEp02.tsx src/CastSheetEp02.tsx
--- docs/superpowers/sdd-ep02/snap/base1/src/CastSheetEp02.tsx	1970-01-01 08:00:00
+++ src/CastSheetEp02.tsx	2026-12-07 12:14:30
@@ -0,0 +1,122 @@
+import React from "react";
+import { Paper } from "./kit/Paper";
+import { HalftoneDefs } from "./kit/Halftone";
+import { SafeAreaGuide } from "./kit/SafeAreaGuide";
+import { bodyFont, titleFont } from "./kit/fonts";
+import { ink } from "./kit/palette";
+import { DealerTint, Gentleman, GentlemanExpression, GentlemanPose } from "./kit/figures/Gentleman";
+import { Lady } from "./kit/figures/Lady";
+import { Gendarme } from "./kit/figures/Gendarme";
+import { EiffelTower } from "./kit/figures/EiffelTower";
+import { Train, TRAIN_WINDOW } from "./kit/figures/Train";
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
+const LUSTIG: [GentlemanPose, GentlemanExpression][] = [
+  ["tipHat", "wink"],
+  ["shush", "smug"],
+  ["whisper", "smug"],
+  ["readPaper", "neutral"],
+];
+
+const DEALERS: [DealerTint, GentlemanExpression][] = [
+  ["khaki", "neutral"],
+  ["brick", "greedy"],
+  ["navy2", "smug"],
+];
+
+const R1 = 520;
+const R2 = 900;
+const R3 = 1270;
+const R4 = 1832;
+
+/** Ep 2 design-review sheet: the Paris cast and props, at hero size and at 25% (phone-distance) size. */
+export const CastSheetEp02: React.FC = () => {
+  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
+  return (
+    <Paper>
+      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
+        <HalftoneDefs />
+        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
+          CAST SHEET
+        </text>
+        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
+          WEIRD HISTORY · EP02
+        </text>
+
+        {/* Row 1: Victor Lustig */}
+        <Ground x0={50} x1={1030} y={R1} />
+        {LUSTIG.map(([pose, ex], i) => (
+          <g key={pose}>
+            <Gentleman x={col(i, 4)} y={R1} scale={0.95} variant="lustig" pose={pose} expression={ex} />
+            <Label x={col(i, 4)} y={R1 + 32}>{`LUSTIG · ${pose.toUpperCase()}`}</Label>
+            <Label x={col(i, 4)} y={R1 + 54} size={17}>{ex}</Label>
+          </g>
+        ))}
+
+        {/* Row 2: three dealers, then André Poisson */}
+        <Ground x0={50} x1={1030} y={R2} />
+        {DEALERS.map(([tint, ex], i) => (
+          <g key={tint}>
+            <Gentleman x={col(i, 5)} y={R2} scale={0.78} variant="dealer" tint={tint} pose="stand" expression={ex} />
+            <Label x={col(i, 5)} y={R2 + 32}>{`DEALER · ${tint.toUpperCase()}`}</Label>
+            <Label x={col(i, 5)} y={R2 + 54} size={17}>{ex}</Label>
+          </g>
+        ))}
+        <Gentleman x={col(3, 5)} y={R2} scale={0.78} variant="poisson" pose="point" expression="eager" />
+        <Label x={col(3, 5)} y={R2 + 32}>POISSON · POINT</Label>
+        <Label x={col(3, 5)} y={R2 + 54} size={17}>eager</Label>
+        <Gentleman x={col(4, 5)} y={R2} scale={0.78} variant="poisson" pose="hideFace" expression="embarrassed" />
+        <Label x={col(4, 5)} y={R2 + 32}>POISSON · HIDEFACE</Label>
+        <Label x={col(4, 5)} y={R2 + 54} size={17}>embarrassed</Label>
+
+        {/* Row 3: Madame Poisson and the gendarme */}
+        <Ground x0={50} x1={1030} y={R3} />
+        <Lady x={col(0, 4)} y={R3} scale={0.9} pose="armsCrossed" expression="suspicious" />
+        <Label x={col(0, 4)} y={R3 + 32}>LADY · ARMSCROSSED</Label>
+        <Label x={col(0, 4)} y={R3 + 54} size={17}>suspicious</Label>
+        <Lady x={col(1, 4)} y={R3} scale={0.9} pose="nod" expression="convinced" />
+        <Label x={col(1, 4)} y={R3 + 32}>LADY · NOD</Label>
+        <Label x={col(1, 4)} y={R3 + 54} size={17}>convinced</Label>
+        <Gendarme x={col(2, 4)} y={R3} scale={0.85} pose="blowWhistle" expression="angry" />
+        <Label x={col(2, 4)} y={R3 + 32}>GENDARME · WHISTLE</Label>
+        <Label x={col(2, 4)} y={R3 + 54} size={17}>angry</Label>
+        <Gendarme x={col(3, 4) - 10} y={R3} scale={0.85} pose="run" expression="shocked" />
+        <Label x={col(3, 4)} y={R3 + 32}>GENDARME · RUN</Label>
+        <Label x={col(3, 4)} y={R3 + 54} size={17}>shocked</Label>
+
+        {/* Row 4: the tower (clean, rusty, 25%) and the train */}
+        <Ground x0={50} x1={1030} y={R4} />
+        <EiffelTower x={170} y={R4} scale={0.42} rust={0} />
+        <Label x={170} y={R4 + 32}>TOWER · RUST 0</Label>
+        <EiffelTower x={420} y={R4} scale={0.42} rust={0.7} flakePhase={0.3} />
+        <Label x={420} y={R4 + 32}>TOWER · RUST 0.7</Label>
+        <EiffelTower x={640} y={R4} scale={0.25} sign="NOT FOR SALE" />
+        <Label x={640} y={R4 + 32}>25% · SIGN</Label>
+        <Gentleman x={770} y={R4} scale={0.25} variant="lustig" pose="tipHat" expression="wink" />
+        <Gendarme x={830} y={R4} scale={0.25} pose="run" expression="angry" facing="left" />
+        <Lady x={890} y={R4} scale={0.25} pose="armsCrossed" expression="suspicious" />
+        <Gentleman x={950} y={R4} scale={0.25} variant="poisson" pose="stand" expression="eager" />
+        <Label x={860} y={R4 + 32}>PEOPLE · 25%</Label>
+        <Ground x0={680} x1={1030} y={1560} />
+        <Train
+          x={850}
+          y={1560}
+          scale={0.36}
+          progress={0.1}
+          passenger={<Gentleman x={TRAIN_WINDOW.cx - 16} y={TRAIN_WINDOW.sill + 84} scale={0.55} variant="lustig" pose="wave" expression="wink" />}
+        />
+        <Label x={850} y={1592}>TRAIN · LUSTIG WAVING</Label>
+      </svg>
+      <SafeAreaGuide />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base1/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd-ep02/snap/base1/src/Root.tsx	2026-12-07 11:57:12
+++ src/Root.tsx	2026-12-07 12:16:33
@@ -3,6 +3,7 @@
 import StylePoster from "./styles/StylePoster";
 import { KitSheet } from "./KitSheet";
 import { CastSheet } from "./CastSheet";
+import { CastSheetEp02 } from "./CastSheetEp02";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 
@@ -12,6 +13,7 @@
       <Still id="StylePoster" component={StylePoster} width={1080} height={1920} />
       <Still id="KitSheet" component={KitSheet} width={1080} height={1920} />
       <Still id="CastSheet" component={CastSheet} width={1080} height={1920} />
+      <Still id="CastSheetEp02" component={CastSheetEp02} width={1080} height={1920} />
       <Composition
         id="Ep01"
         component={Ep01}
diff --color -ruN docs/superpowers/sdd-ep02/snap/base1/src/kit/figures/EiffelTower.tsx src/kit/figures/EiffelTower.tsx
--- docs/superpowers/sdd-ep02/snap/base1/src/kit/figures/EiffelTower.tsx	1970-01-01 08:00:00
+++ src/kit/figures/EiffelTower.tsx	2026-12-07 12:15:30
@@ -0,0 +1,246 @@
+import React from "react";
+import { ink } from "../palette";
+import { bodyFont } from "../fonts";
+import { fmt, offFor, strokeFor, useFigureId, useScreenScale } from "./shared";
+
+export type EiffelTowerProps = {
+  /** Base centre (ground point between the four feet), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 1050 px tall (flag included) and 490 px wide at the feet. */
+  scale?: number;
+  /** 0..1: brick halftone rust patches, streaks and falling flakes. */
+  rust?: number;
+  /** 0..1 loop phase for the falling rust flakes. Animate as (frame / 45) % 1. */
+  flakePhase?: number;
+  /** Hangs a small plate with this text under the big arch (e.g. "NOT FOR SALE"). */
+  sign?: string;
+  /** Body ink. Default khaki (the tower's iron brown); mustard for a sunset glow. */
+  color?: string;
+};
+
+type P = [number, number];
+
+/** x on a quadratic Bezier edge p0 → c → p2 at height y (edges are monotonic in y). */
+const qx = (p0: P, c: P, p2: P, y: number) => {
+  let lo = 0;
+  let hi = 1;
+  const yAt = (t: number) => (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p2[1];
+  const up = p2[1] < p0[1];
+  for (let i = 0; i < 30; i++) {
+    const m = (lo + hi) / 2;
+    if (up ? yAt(m) > y : yAt(m) < y) lo = m;
+    else hi = m;
+  }
+  const t = (lo + hi) / 2;
+  return (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p2[0];
+};
+
+// ---- geometry (tower-local, base centre at 0,0, drawn symmetric) ---------------------
+// Outer edges of the middle legs and the upper shaft (used to place the bracing rungs).
+const MID_O: [P, P, P] = [[-114, -222], [-82, -300], [-70, -392]];
+const TOP_O: [P, P, P] = [[-62, -414], [-28, -650], [-18, -900]];
+
+// Base: four splayed legs (seen as two) joined by the great arch.
+const ARCH = "M-96,-60 C-96,-128 -52,-150 0,-150 C52,-150 96,-128 96,-60";
+const BASE_PATH = `M-238,0 Q-156,-84 -116,-196 L116,-196 Q156,-84 238,0 L142,0 Q104,-24 96,-60 C96,-128 52,-150 0,-150 C-52,-150 -96,-128 -96,-60 Q-104,-24 -142,0 Z`;
+// Middle: legs converging, with a pointed opening between them.
+const MID_PATH = `M-114,-222 Q-82,-300 -70,-392 L70,-392 Q82,-300 114,-222 Z M-58,-222 Q-30,-232 -34,-340 Q-6,-356 0,-372 Q6,-356 34,-340 Q30,-232 58,-222 Z`;
+// Upper shaft, with the gap between the legs closing about a third of the way up.
+const TOP_PATH = `M-62,-414 Q-28,-650 -18,-900 L18,-900 Q28,-650 62,-414 Z M-30,-414 Q-12,-470 0,-580 Q12,-470 30,-414 Z`;
+const PLAT1 = "M-140,-194 L140,-194 L134,-224 L-134,-224 Z";
+const PLAT2 = "M-82,-390 L82,-390 L76,-416 L-76,-416 Z";
+const PLAT3 = "M-30,-896 L30,-896 L28,-916 L-28,-916 Z";
+const CABIN = "M-17,-914 L17,-914 L15,-950 L-15,-950 Z";
+const LANTERN = "M-12,-948 Q-12,-972 0,-984 Q12,-972 12,-948 Z";
+
+// Deterministic rust patches [x, y, rx, ry] in reveal order, and flake seeds.
+const PATCHES: [number, number, number, number][] = [
+  [-150, -70, 34, 26],
+  [90, -260, 26, 34],
+  [24, -520, 18, 40],
+  [170, -40, 30, 22],
+  [-84, -300, 22, 30],
+  [-30, -700, 14, 36],
+  [-120, -170, 30, 20],
+  [120, -150, 26, 22],
+  [-44, -460, 20, 30],
+  [8, -820, 12, 30],
+  [-196, -18, 26, 16],
+  [60, -360, 22, 22],
+];
+const FLAKES: [number, number, number][] = [
+  [-170, -120, 0.0],
+  [150, -260, 0.37],
+  [-90, -380, 0.71],
+  [110, -60, 0.18],
+  [-40, -620, 0.52],
+  [60, -480, 0.86],
+  [-200, -40, 0.64],
+  [200, -170, 0.09],
+  [-120, -250, 0.29],
+  [30, -760, 0.44],
+];
+
+/** The Eiffel Tower in poster style: four splayed legs, the great arch, three platforms, lattice, flag. */
+export const EiffelTower: React.FC<EiffelTowerProps> = ({ x, y, scale = 1, rust = 0, flakePhase = 0, sign, color = ink.khaki }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const tiny = screen < 0.2;
+  const id = useFigureId("eiffel");
+  const r = Math.max(0, Math.min(1, rust));
+
+  // Lattice: X bracing whose cell never shrinks below ~11 px on screen.
+  const s = Math.max(26, 11 / screen);
+  const lw = Math.max(1.1, 1.6 * Math.sqrt(screen)) / Math.abs(scale);
+  const lattice: string[] = [];
+  for (let k = -1100; k < 1400; k += s) {
+    lattice.push(`M${fmt(k - 300)},0 L${fmt(k + 800)},-1100`);
+    lattice.push(`M${fmt(-k + 300)},0 L${fmt(-k - 800)},-1100`);
+  }
+  // Horizontal bracing levels on the shaft and the legs.
+  const rungs: string[] = [];
+  for (const yy of tiny ? [-560, -730] : lod ? [-500, -620, -740, -840] : [-470, -540, -610, -680, -750, -820, -870]) {
+    const xx = Math.abs(qx(TOP_O[0], TOP_O[1], TOP_O[2], yy));
+    rungs.push(`M${fmt(-xx)},${yy} L${fmt(xx)},${yy}`);
+  }
+  for (const yy of lod ? [-300] : [-270, -330]) {
+    const xx = Math.abs(qx(MID_O[0], MID_O[1], MID_O[2], yy));
+    rungs.push(`M${fmt(-xx)},${yy} L${fmt(xx)},${yy}`);
+  }
+
+  const body = [BASE_PATH, MID_PATH, TOP_PATH];
+  const plate = (d: string, fill: string, ww = w, o = off) => (
+    <g>
+      <path d={d} fill={fill} fillRule="evenodd" transform={`translate(${o},${o * 0.7})`} />
+      <path d={d} fill="none" stroke={ink.outline} strokeWidth={ww} strokeLinejoin="round" />
+    </g>
+  );
+
+  // Platform frieze: little arches under the first platform.
+  const frieze: string[] = [];
+  if (!tiny) {
+    const n = lod ? 7 : 11;
+    for (let i = 0; i < n; i++) {
+      const x0 = -130 + (260 / n) * i;
+      const x1 = x0 + 260 / n;
+      frieze.push(`M${fmt(x0)},-196 Q${fmt((x0 + x1) / 2)},-212 ${fmt(x1)},-196`);
+    }
+  }
+
+  const nPatch = Math.round(r * PATCHES.length);
+  const nFlake = Math.round(r * FLAKES.length);
+  const signW = sign ? sign.length * 19 + 44 : 0;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <defs>
+        <clipPath id={`${id}-body`}>
+          {body.map((d, i) => (
+            <path key={i} d={d} clipRule="evenodd" />
+          ))}
+        </clipPath>
+      </defs>
+
+      {/* flagpole and tricolour (behind the lantern) */}
+      <path d="M0,-980 L0,-1052" stroke={ink.outline} strokeWidth={Math.max(w * 0.8, 6)} strokeLinecap="round" />
+      <g>
+        <path d="M2,-1050 Q20,-1056 40,-1048 L40,-1022 Q20,-1030 2,-1024 Z" fill={ink.paper} />
+        <path d="M2,-1050 Q8,-1052 14,-1051 L14,-1026 Q8,-1026 2,-1024 Z" fill={ink.navy} />
+        <path d="M28,-1050 Q34,-1049 40,-1048 L40,-1022 Q34,-1024 28,-1026 Z" fill={ink.brick} />
+        <path d="M2,-1050 Q20,-1056 40,-1048 L40,-1022 Q20,-1030 2,-1024 Z" fill="none" stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
+      </g>
+
+      {/* body plates */}
+      {body.map((d, i) => (
+        <path key={i} d={d} fill={color} fillRule="evenodd" transform={`translate(${off},${off * 0.7})`} />
+      ))}
+      <g clipPath={`url(#${id}-body)`}>
+        {/* shade the right-hand faces */}
+        <rect x={6} y={-1000} width={300} height={1000} fill="url(#ht-navy)" opacity={0.55} />
+        <g stroke={ink.outline} strokeWidth={lw} opacity={tiny ? 0.55 : 0.8}>
+          {lattice.map((d, i) => (
+            <path key={i} d={d} />
+          ))}
+        </g>
+        <g stroke={ink.outline} strokeWidth={lw * 1.6}>
+          {rungs.map((d, i) => (
+            <path key={i} d={d} />
+          ))}
+        </g>
+        {/* rust */}
+        {PATCHES.slice(0, nPatch).map(([px, py, rx, ry], i) => (
+          <g key={i}>
+            <ellipse cx={px} cy={py} rx={rx * 1.35} ry={ry * 1.3} fill="url(#ht-brick)" />
+            <path
+              d={`M${px - rx * 0.8},${py} Q${px - rx * 0.6},${py - ry * 0.9} ${px},${py - ry * 0.7} Q${px + rx * 0.9},${py - ry * 0.8} ${px + rx * 0.7},${py + ry * 0.1} Q${px + rx * 0.6},${py + ry * 0.9} ${px - rx * 0.1},${py + ry * 0.7} Q${px - rx},${py + ry * 0.6} ${px - rx * 0.8},${py}Z`}
+              fill={ink.brick}
+            />
+          </g>
+        ))}
+        {r > 0.3 &&
+          [-150, -70, 50, 130].map((sx, i) => (
+            <path key={i} d={`M${sx},-196 l${i % 2 ? 3 : -3},${50 + i * 14}`} stroke={ink.brick} strokeWidth={12} strokeLinecap="round" opacity={Math.min(1, (r - 0.3) * 2)} />
+          ))}
+      </g>
+      {body.map((d, i) => (
+        <path key={i} d={d} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" fillRule="evenodd" />
+      ))}
+
+      {/* the great ornamental arch girder */}
+      {plate(`${ARCH} L112,-60 C112,-140 60,-166 0,-166 C-60,-166 -112,-140 -112,-60 Z`, color, w * 0.8, off * 0.6)}
+
+      {/* masonry piers */}
+      {plate("M-250,2 L-130,2 L-134,-16 L-246,-16 Z", ink.paper, w * 0.8, off * 0.5)}
+      {plate("M250,2 L130,2 L134,-16 L246,-16 Z", ink.paper, w * 0.8, off * 0.5)}
+
+      {/* platforms */}
+      {plate(PLAT1, ink.mustard)}
+      <g stroke={ink.outline} strokeWidth={lw * 1.3} fill="none">
+        {frieze.map((d, i) => (
+          <path key={i} d={d} transform="translate(0,-14)" />
+        ))}
+      </g>
+      {!lod && <path d="M-134,-224 L134,-224" stroke={ink.outline} strokeWidth={w * 0.5} />}
+      {plate(PLAT2, ink.mustard)}
+      {plate(PLAT3, ink.mustard, w * 0.9, off * 0.6)}
+      {plate(CABIN, color, w * 0.9, off * 0.6)}
+      {plate(LANTERN, ink.mustard, w * 0.8, off * 0.5)}
+
+      {/* falling rust flakes */}
+      {FLAKES.slice(0, nFlake).map(([fx, fy, ph], i) => {
+        const t = (((flakePhase + ph) % 1) + 1) % 1;
+        const yy = fy + t * Math.min(220, -fy - 14);
+        const xx = fx + Math.sin((t + ph) * Math.PI * 2) * 14;
+        const a = (t * 360 + i * 47) % 360;
+        return (
+          <path
+            key={i}
+            d="M-9,-5 L7,-8 L10,4 L-6,7 Z"
+            transform={`translate(${fmt(xx)},${fmt(yy)}) rotate(${fmt(a)}) scale(${lod ? 2.2 : 1.5})`}
+            fill={ink.brick}
+            stroke={ink.outline}
+            strokeWidth={w * 0.45}
+            opacity={1 - t * 0.6}
+          />
+        );
+      })}
+
+      {/* a small hanging sign */}
+      {sign && (
+        <g>
+          <path d={`M${-signW / 2 + 18},-104 L-30,-150 M${signW / 2 - 18},-104 L30,-150`} stroke={ink.outline} strokeWidth={w * 0.5} />
+          <g transform="rotate(-3 0 -80)">
+            <path d={`M${-signW / 2},-106 L${signW / 2},-106 L${signW / 2},-56 L${-signW / 2},-56 Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.8} strokeLinejoin="round" />
+            <path d={`M${-signW / 2 + 7},-99 L${signW / 2 - 7},-99 L${signW / 2 - 7},-63 L${-signW / 2 + 7},-63 Z`} fill="none" stroke={ink.brick} strokeWidth={3} />
+            <text x={0} y={-68} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={1} fill={ink.brick}>
+              {sign}
+            </text>
+          </g>
+        </g>
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base1/src/kit/figures/Gendarme.tsx src/kit/figures/Gendarme.tsx
--- docs/superpowers/sdd-ep02/snap/base1/src/kit/figures/Gendarme.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Gendarme.tsx	2026-12-07 12:14:30
@@ -0,0 +1,254 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+import { add, Arm, ArmSpec, Leg, LegSpec, Motion, useLn } from "./human";
+
+export type GendarmePose = "stand" | "blowWhistle" | "run";
+export type GendarmeExpression = "neutral" | "angry" | "shocked";
+
+export type GendarmeProps = {
+  /** Foot centre (ground point between the boots), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = hero size, about 350 px tall to the kepi top. */
+  scale?: number;
+  /** Which way he runs / blows. Default "right". */
+  facing?: "left" | "right";
+  pose?: GendarmePose;
+  expression?: GendarmeExpression;
+};
+
+const HIP_Y = -136;
+const SH: Pt = [46, -204];
+const HEAD: Pt = [0, -258];
+const RX = 37;
+const RY = 38;
+
+type Spec = {
+  lean: number;
+  drop: number;
+  headRot: number;
+  legB: LegSpec;
+  legF: LegSpec;
+  armB: ArmSpec;
+  armF: ArmSpec;
+  armFTop?: boolean;
+  whistle?: boolean;
+  run?: boolean;
+};
+
+const spec = (pose: GendarmePose): Spec => {
+  const SB: Pt = [-SH[0], SH[1]];
+  const SF: Pt = [SH[0], SH[1]];
+  const legB: LegSpec = { hip: [-18, HIP_Y], knee: [-20, -70], foot: [-19, 0] };
+  const legF: LegSpec = { hip: [18, HIP_Y], knee: [20, -70], foot: [19, 0] };
+  switch (pose) {
+    case "blowWhistle":
+      return {
+        lean: -3,
+        drop: 0,
+        headRot: -4,
+        legB,
+        legF: { ...legF, knee: [26, -70], foot: [30, 0] },
+        armB: { elbow: add(SB, [-30, 40]), hand: [-38, -142], shape: "fist" },
+        armF: { elbow: add(SF, [30, 46]), hand: add(HEAD, [30, 40]), shape: "grip", handDeg: -100 },
+        armFTop: true,
+        whistle: true,
+      };
+    case "run":
+      return {
+        lean: 11,
+        drop: 4,
+        headRot: 4,
+        legB: { hip: [-18, HIP_Y], knee: [-46, -64], foot: [-88, -34], toe: 1 },
+        legF: { hip: [18, HIP_Y], knee: [58, -88], foot: [52, 0], toe: 1 },
+        armB: { elbow: add(SB, [-30, 36]), hand: add(SB, [-58, 12]), shape: "fist" },
+        armF: { elbow: add(SF, [36, 20]), hand: add(SF, [70, -12]), shape: "grip", handDeg: -60 },
+        armFTop: true,
+        run: true,
+      };
+    case "stand":
+    default:
+      return {
+        lean: 0,
+        drop: 0,
+        headRot: 0,
+        legB,
+        legF,
+        armB: { elbow: add(SB, [-12, 44]), hand: add(SB, [-8, 88]) },
+        armF: { elbow: add(SF, [12, 44]), hand: add(SF, [8, 88]) },
+      };
+  }
+};
+
+const Face: React.FC<{ ex: GendarmeExpression; whistle: boolean; w: number; lod: boolean }> = ({ ex, whistle, w, lod }) => {
+  const ln = useLn(w);
+  const k = ink.outline;
+  const L = -13;
+  const R = 13;
+  const ey = -3;
+  return (
+    <g>
+      {!lod && (
+        <>
+          <circle cx={-23} cy={12} r={whistle ? 11 : 7} fill="url(#ht-brick)" />
+          <circle cx={23} cy={12} r={whistle ? 11 : 7} fill="url(#ht-brick)" />
+        </>
+      )}
+      {whistle && (
+        <path d={`M${-RX + 1},6 Q${-RX - 5},18 ${-RX + 8},26 M${RX - 1},6 Q${RX + 5},18 ${RX - 8},26`} stroke={k} strokeWidth={w * 0.7} fill="none" strokeLinecap="round" />
+      )}
+      {ex === "neutral" && (
+        <>
+          <circle cx={L} cy={ey} r={4.6} fill={k} />
+          <circle cx={R} cy={ey} r={4.6} fill={k} />
+        </>
+      )}
+      {ex === "angry" && (
+        <>
+          <path d={`M${L - 8},${ey - 4} L${L + 7},${ey} Q${L + 5},${ey + 7} ${L - 1},${ey + 7} Q${L - 7},${ey + 6} ${L - 8},${ey - 4}Z`} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
+          <path d={`M${R + 8},${ey - 4} L${R - 7},${ey} Q${R - 5},${ey + 7} ${R + 1},${ey + 7} Q${R + 7},${ey + 6} ${R + 8},${ey - 4}Z`} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
+          <circle cx={L} cy={ey + 2} r={2.8} fill={k} />
+          <circle cx={R} cy={ey + 2} r={2.8} fill={k} />
+        </>
+      )}
+      {ex === "shocked" && (
+        <>
+          <circle cx={L} cy={ey - 2} r={10.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.75} />
+          <circle cx={R} cy={ey - 2} r={10.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.75} />
+          <circle cx={L} cy={ey - 2} r={3.4} fill={k} />
+          <circle cx={R} cy={ey - 2} r={3.4} fill={k} />
+        </>
+      )}
+      {/* bushy brows */}
+      {ex === "angry" ? (
+        <path d={`M${L - 12},${ey - 16} L${L + 9},${ey - 6} L${L + 8},${ey - 1} L${L - 12},${ey - 10}Z M${R + 12},${ey - 16} L${R - 9},${ey - 6} L${R - 8},${ey - 1} L${R + 12},${ey - 10}Z`} fill={k} />
+      ) : (
+        <path
+          d={
+            ex === "shocked"
+              ? `M${L - 11},${ey - 20} Q${L},${ey - 30} ${L + 10},${ey - 21} L${L + 9},${ey - 17} Q${L},${ey - 24} ${L - 10},${ey - 16}Z M${R + 11},${ey - 20} Q${R},${ey - 30} ${R - 10},${ey - 21} L${R - 9},${ey - 17} Q${R},${ey - 24} ${R + 10},${ey - 16}Z`
+              : `M${L - 11},${ey - 11} Q${L},${ey - 18} ${L + 10},${ey - 12} L${L + 9},${ey - 8} Q${L},${ey - 13} ${L - 10},${ey - 7}Z M${R + 11},${ey - 11} Q${R},${ey - 18} ${R - 10},${ey - 12} L${R - 9},${ey - 8} Q${R},${ey - 13} ${R + 10},${ey - 7}Z`
+          }
+          fill={k}
+        />
+      )}
+      {/* big nose */}
+      <Plate d={ell(1, 7, 7.5, 7)} fill={ink.skin} w={w * 0.7} off={0} />
+      {/* mouth under the moustache */}
+      {!whistle && ex === "neutral" && ln("M-7,27 L7,27", 0.7)}
+      {!whistle && ex === "angry" && (
+        <>
+          <rect x={-11} y={22} width={22} height={9} rx={2} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
+          {ln("M-11,26.5 L11,26.5 M-4,22 L-4,31 M4,22 L4,31", 0.35)}
+        </>
+      )}
+      {!whistle && ex === "shocked" && <path d={ell(0, 28, 7, 8)} fill={k} />}
+      {/* handlebar moustache */}
+      <path d="M0,14 Q-12,8 -22,14 Q-29,18 -33,10 Q-34,21 -24,22 Q-12,22 0,18 Q12,22 24,22 Q34,21 33,10 Q29,18 22,14 Q12,8 0,14Z" fill={k} />
+    </g>
+  );
+};
+
+const Kepi: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
+  <g>
+    <Plate d="M-29,-4 L-25,-50 Q0,-56 25,-50 L29,-4 Q0,-9 -29,-4Z" fill={ink.navy} w={w} off={off} />
+    <path d="M10,-53 L25,-50 L29,-4 L14,-6Z" fill={ink.outline} opacity={0.3} />
+    <Plate d="M-25,-50 Q0,-58 25,-50 Q0,-44 -25,-50Z" fill={ink.brick} w={w * 0.7} off={off * 0.5} />
+    <Plate d="M-29,-20 Q0,-26 29,-20 L29,-4 Q0,-9 -29,-4Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} />
+    <path d="M-28,-22 Q0,-28 28,-22" stroke={ink.mustard} strokeWidth={3.4} fill="none" />
+    {!lod && <path d="M-26,-43 Q0,-49 26,-43" stroke={ink.mustard} strokeWidth={2.4} fill="none" opacity={0.9} />}
+    <circle cx={0} cy={-32} r={7} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
+    {/* visor */}
+    <Plate d="M-31,-4 Q0,-10 31,-4 Q33,7 0,11 Q-33,7 -31,-4Z" fill={ink.outline} w={w * 0.6} off={0} />
+    {!lod && <path d="M-18,2 Q0,5 18,2" stroke={ink.paper} strokeWidth={2.4} fill="none" opacity={0.45} />}
+  </g>
+);
+
+/** A 1920s Paris policeman: kepi, short cape, handlebar moustache, whistle and white baton. */
+export const Gendarme: React.FC<GendarmeProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", expression = "neutral" }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const dir = facing === "left" ? -1 : 1;
+  const sp = spec(pose);
+  const SB: Pt = [-SH[0], SH[1]];
+  const SF: Pt = [SH[0], SH[1]];
+  const upper = `translate(0,${sp.drop}) rotate(${sp.lean} 0 ${HIP_Y})`;
+  const headT = `translate(${HEAD[0]},${HEAD[1]}) rotate(${sp.headRot})`;
+
+  const tunic = "M-44,-210 L44,-210 Q56,-186 52,-148 L54,-110 L-54,-110 L-52,-148 Q-56,-186 -44,-210Z";
+  const cape = sp.run
+    ? "M-22,-222 Q-70,-214 -104,-150 Q-118,-130 -92,-128 Q-20,-120 50,-140 Q60,-200 22,-222Z"
+    : "M-22,-222 Q-62,-214 -68,-132 Q0,-120 68,-132 Q62,-214 22,-222Z";
+  const arm = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={26} color={ink.navy} w={w} off={off} cuff={ink.navy2} />;
+  const baton = sp.run ? (
+    <g>
+      <path d={`M${fmt(sp.armF.hand[0] - 6)},${fmt(sp.armF.hand[1] + 10)} L${fmt(sp.armF.hand[0] + 26)},${fmt(sp.armF.hand[1] - 52)}`} stroke={ink.outline} strokeWidth={9 + 2 * w} strokeLinecap="round" />
+      <path d={`M${fmt(sp.armF.hand[0] - 6)},${fmt(sp.armF.hand[1] + 10)} L${fmt(sp.armF.hand[0] + 26)},${fmt(sp.armF.hand[1] - 52)}`} stroke={ink.paper} strokeWidth={9} strokeLinecap="round" />
+    </g>
+  ) : null;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {sp.run && <Motion d="M-112,-240 L-156,-240 M-118,-200 L-170,-200 M-112,-160 L-146,-160" w={w} />}
+      <Leg l={sp.legB} width={29} color={ink.navy2} w={w} off={off} shoe="boot" />
+      <Leg l={sp.legF} width={29} color={ink.navy2} w={w} off={off} shoe="boot" />
+      {/* trouser side stripes */}
+      {!lod &&
+        [sp.legB, sp.legF].map((l, i) => (
+          <path
+            key={i}
+            d={`M${l.hip[0]},${l.hip[1]} L${l.knee[0]},${l.knee[1]} L${l.foot[0]},${l.foot[1] - 18}`}
+            stroke={ink.brick}
+            strokeWidth={4}
+            fill="none"
+            strokeLinejoin="round"
+            transform={`translate(${l.hip[0] < 0 ? -9 : 9},0)`}
+          />
+        ))}
+      <g transform={upper}>
+        {arm(SB, sp.armB)}
+        {!sp.armFTop && arm(SF, sp.armF)}
+        <Plate d={`M-12,${HEAD[1] + RY - 12} L12,${HEAD[1] + RY - 12} L12,-206 L-12,-206Z`} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
+        <Plate d={tunic} fill={ink.navy} w={w} off={off} />
+        <Plate d="M-54,-142 L54,-142 L54,-128 L-54,-128Z" fill={ink.outline} w={w * 0.6} off={0} />
+        <rect x={-9} y={-144} width={18} height={18} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
+        {[-120].map((by) => (
+          <circle key={by} cx={0} cy={by} r={3.4} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} />
+        ))}
+        {/* cape */}
+        <Plate d={cape} fill={ink.navy} w={w} off={off} />
+        <path d={sp.run ? "M10,-220 Q56,-200 50,-140 L30,-136 Q38,-190 10,-220Z" : "M22,-222 Q62,-214 68,-132 L44,-128 Q44,-200 22,-222Z"} fill={ink.navy2} opacity={0.75} />
+        {!lod && <path d={sp.run ? "M-60,-196 Q-80,-170 -88,-136 M-30,-200 Q-40,-170 -40,-128" : "M-36,-200 Q-48,-170 -50,-132 M36,-200 Q48,-170 50,-132"} stroke={ink.outline} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />}
+        {/* collar with insignia */}
+        <Plate d="M-24,-224 L24,-224 L20,-204 L0,-196 L-20,-204Z" fill={ink.navy} w={w * 0.8} off={off * 0.5} />
+        <path d="M-17,-218 L-8,-218 L-8,-208 L-17,-208Z M17,-218 L8,-218 L8,-208 L17,-208Z" fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.35} />
+        <circle cx={0} cy={-202} r={3.6} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} />
+        {/* head */}
+        <g transform={headT}>
+          <Plate d={ell(-RX - 2, 4, 7, 10)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
+          <Plate d={ell(RX + 2, 4, 7, 10)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
+          <Plate d={ell(0, 2, RX, RY)} fill={ink.skin} w={w} off={off} />
+          <Face ex={expression} whistle={!!sp.whistle} w={w} lod={lod} />
+          <g transform={`translate(0,${-RY * 0.5}) scale(${RX / 32})`}>
+            <Kepi w={w * (32 / RX)} off={off} lod={lod} />
+          </g>
+          {sp.whistle && (
+            <g>
+              <path d="M2,22 L34,26" stroke={ink.outline} strokeWidth={11 + 2 * w} strokeLinecap="round" />
+              <path d="M2,22 L34,26" stroke={ink.mustard} strokeWidth={11} strokeLinecap="round" />
+              <circle cx={30} cy={31} r={7} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
+              <g stroke={ink.outline} strokeWidth={w * 0.8} strokeLinecap="round">
+                <path d="M50,14 L66,6 M52,28 L72,28 M50,42 L66,50" />
+              </g>
+            </g>
+          )}
+        </g>
+        {baton}
+        {sp.armFTop && arm(SF, sp.armF)}
+      </g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base1/src/kit/figures/Gentleman.tsx src/kit/figures/Gentleman.tsx
--- docs/superpowers/sdd-ep02/snap/base1/src/kit/figures/Gentleman.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Gentleman.tsx	2026-12-07 12:16:38
@@ -0,0 +1,741 @@
+import React from "react";
+import { ink } from "../palette";
+import { titleFont } from "../fonts";
+import { ell, fmt, offFor, Plate, Pt, rot, strokeFor, useFigureId, useScreenScale, Limb } from "./shared";
+import { add, Arm, ArmSpec, Hand, Leg, LegSpec, Motion, Sparkle, useLn } from "./human";
+
+export type GentlemanVariant = "lustig" | "dealer" | "poisson";
+export type GentlemanPose = "stand" | "tipHat" | "point" | "shush" | "whisper" | "readPaper" | "sit" | "wave" | "hideFace" | "run";
+export type GentlemanExpression = "neutral" | "wink" | "smug" | "eager" | "greedy" | "embarrassed" | "shocked";
+export type DealerTint = "khaki" | "brick" | "navy2";
+
+export type GentlemanProps = {
+  /** Foot centre (ground point between the shoes), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = hero size, about 340 px tall to the hat crown. */
+  scale?: number;
+  /** Which way the action points (pointing arm, wink side, seated legs, run). Default "right". */
+  facing?: "left" | "right";
+  /** "lustig" = the con man; "dealer" = a bowler-hatted scrap dealer; "poisson" = André Poisson. */
+  variant?: GentlemanVariant;
+  pose?: GentlemanPose;
+  expression?: GentlemanExpression;
+  /** Dealer jacket colour, for telling the dealers apart. Default "khaki". */
+  tint?: DealerTint;
+  /** Lustig's cane (only drawn in poses with a free hand). Default true for Lustig. */
+  cane?: boolean;
+  /** "sit": draw the café chair. Default true. */
+  chair?: boolean;
+  /** "readPaper": optional headline printed on the front page. */
+  headline?: string;
+};
+
+type Build = {
+  hipY: number;
+  hipX: number;
+  shY: number;
+  shX: number;
+  head: Pt;
+  rx: number;
+  ry: number;
+  armW: number;
+  legW: number;
+  footX: number;
+  kneeY: number;
+};
+
+const BUILDS: Record<GentlemanVariant, Build> = {
+  lustig: { hipY: -140, hipX: 14, shY: -206, shX: 38, head: [0, -268], rx: 34, ry: 41, armW: 23, legW: 25, footX: 16, kneeY: -72 },
+  dealer: { hipY: -134, hipX: 18, shY: -202, shX: 45, head: [0, -257], rx: 39, ry: 38, armW: 27, legW: 30, footX: 19, kneeY: -70 },
+  poisson: { hipY: -106, hipX: 22, shY: -190, shX: 50, head: [0, -241], rx: 42, ry: 38, armW: 28, legW: 32, footX: 23, kneeY: -54 },
+};
+
+type HatState = "on" | "tip" | "face";
+type Spec = {
+  lean: number;
+  drop: number;
+  headRot: number;
+  headDy: number;
+  legB: LegSpec;
+  legF: LegSpec;
+  armB: ArmSpec;
+  armF: ArmSpec;
+  armBTop?: boolean;
+  armFTop?: boolean;
+  hat: HatState;
+  cane?: "B" | "F";
+  paper?: boolean;
+  chair?: boolean;
+  wave?: boolean;
+  run?: boolean;
+  sweat?: boolean;
+};
+
+const SEAT_Y = -96;
+/** Head-local brim position of the hat (at rest), as a fraction of the head's ry. */
+const HAT_Y = 0.6;
+
+/** Where a hat-local point ends up, head-local, for a given hat state. */
+const hatXform = (st: HatState, b: Build, tilt: number) => {
+  const k = b.rx / 32;
+  if (st === "tip") return { t: [22, -b.ry * HAT_Y - 46] as Pt, r: -26, k };
+  if (st === "face") return { t: [0, 10] as Pt, r: -4, k: k * 1.1 };
+  return { t: [0, -b.ry * HAT_Y] as Pt, r: tilt, k };
+};
+const hatPoint = (st: HatState, b: Build, tilt: number, p: Pt): Pt => {
+  const x = hatXform(st, b, tilt);
+  return add(x.t, rot([p[0] * x.k, p[1] * x.k], x.r));
+};
+
+const spec = (pose: GentlemanPose, b: Build, v: GentlemanVariant, tilt: number): Spec => {
+  const SB: Pt = [-b.shX, b.shY];
+  const SF: Pt = [b.shX, b.shY];
+  const H = b.head;
+  const legs = (): [LegSpec, LegSpec] => [
+    { hip: [-b.hipX, b.hipY], knee: [-b.footX - 1, b.kneeY], foot: [-b.footX, 0] },
+    { hip: [b.hipX, b.hipY], knee: [b.footX + 1, b.kneeY], foot: [b.footX, 0] },
+  ];
+  const [legB, legF] = legs();
+  const down = (s: Pt, dir: number): ArmSpec => ({ elbow: add(s, [dir * 10, 44]), hand: add(s, [dir * 9, 86]) });
+  const caneArm = (s: Pt, dir: number): ArmSpec => ({ elbow: add(s, [dir * 14, 44]), hand: add(s, [dir * 20, 84]), shape: "grip" });
+  const lustig = v === "lustig";
+  switch (pose) {
+    case "tipHat": {
+      const hr = 4;
+      const hand = add(H, rot(hatPoint("tip", b, tilt, [50, -3]), hr));
+      return {
+        lean: 2,
+        drop: 0,
+        headRot: hr,
+        headDy: 0,
+        legB,
+        legF: { ...legF, foot: [b.footX + 6, 0], knee: [b.footX + 5, b.kneeY] },
+        armB: lustig ? caneArm(SB, -1) : down(SB, -1),
+        armF: { elbow: add(SF, [54, -30]), hand, shape: "grip", handDeg: -80 },
+        armFTop: true,
+        hat: "tip",
+        cane: lustig ? "B" : undefined,
+      };
+    }
+    case "point":
+      return {
+        lean: -2,
+        drop: 0,
+        headRot: 3,
+        headDy: 0,
+        legB,
+        legF,
+        armB: { elbow: add(SB, [-34, 40]), hand: [-b.hipX - 18, b.hipY - 12], shape: "fist" },
+        armF: { elbow: add(SF, [42, 10]), hand: add(SF, [94, 2]), shape: "point" },
+        hat: "on",
+      };
+    case "shush":
+      return {
+        lean: 0,
+        drop: 0,
+        headRot: 0,
+        headDy: 0,
+        legB,
+        legF,
+        armB: lustig ? caneArm(SB, -1) : down(SB, -1),
+        armF: { elbow: add(SF, [22, 52]), hand: add(H, [12, 50]), shape: "up", handDeg: -92 },
+        armFTop: true,
+        hat: "on",
+        cane: lustig ? "B" : undefined,
+      };
+    case "whisper":
+      return {
+        lean: 7,
+        drop: 0,
+        headRot: 8,
+        headDy: 0,
+        legB,
+        legF,
+        armB: { elbow: add(SB, [-6, 44]), hand: add(SB, [6, 84]) },
+        armF: { elbow: add(SF, [34, 50]), hand: add(H, [42, 32]), shape: "cup", handDeg: -80 },
+        armFTop: true,
+        hat: "on",
+      };
+    case "readPaper":
+      return {
+        lean: 0,
+        drop: 0,
+        headRot: 0,
+        headDy: 0,
+        legB,
+        legF,
+        armB: { elbow: add(SB, [-26, 50]), hand: [-100, H[1] + 64], shape: "grip", handDeg: -90 },
+        armF: { elbow: add(SF, [26, 50]), hand: [100, H[1] + 64], shape: "grip", handDeg: -90 },
+        hat: "on",
+        paper: true,
+      };
+    case "sit": {
+      const drop = SEAT_Y - 8 - b.hipY;
+      return {
+        lean: 0,
+        drop,
+        headRot: 0,
+        headDy: 0,
+        legB: { hip: [-6, SEAT_Y - 10], knee: [56, SEAT_Y - 8], foot: [60, 0], toe: 1 },
+        legF: { hip: [10, SEAT_Y - 6], knee: [72, SEAT_Y - 4], foot: [78, 0], toe: 1 },
+        armB: { elbow: add(SB, [2, 46]), hand: [44, SEAT_Y - 14 - drop], shape: "fist" },
+        armF: { elbow: add(SF, [16, 44]), hand: [70, SEAT_Y - 10 - drop], shape: "fist" },
+        armBTop: true,
+        armFTop: true,
+        hat: "on",
+        chair: true,
+      };
+    }
+    case "wave":
+      return {
+        lean: -2,
+        drop: 0,
+        headRot: 4,
+        headDy: 0,
+        legB,
+        legF,
+        armB: lustig ? caneArm(SB, -1) : down(SB, -1),
+        armF: { elbow: add(SF, [46, -26]), hand: add(SF, [56, -90]), shape: "open" },
+        hat: "on",
+        cane: lustig ? "B" : undefined,
+        wave: true,
+      };
+    case "hideFace": {
+      const hr = 6;
+      const hp = (p: Pt) => add(add(H, [0, 8]), rot(hatPoint("face", b, tilt, p), hr));
+      return {
+        lean: 4,
+        drop: 8,
+        headRot: hr,
+        headDy: 8,
+        legB: { ...legB, knee: [-b.footX + 4, b.kneeY], foot: [-b.footX + 6, 0] },
+        legF: { ...legF, knee: [b.footX - 4, b.kneeY], foot: [b.footX - 6, 0] },
+        armB: { elbow: add(SB, [-12, 50]), hand: hp([-40, -4]), shape: "grip", handDeg: -60 },
+        armF: { elbow: add(SF, [12, 50]), hand: hp([40, -4]), shape: "grip", handDeg: -120 },
+        armBTop: true,
+        armFTop: true,
+        hat: "face",
+        sweat: true,
+      };
+    }
+    case "run":
+      return {
+        lean: 10,
+        drop: 4,
+        headRot: 4,
+        headDy: 0,
+        legB: { hip: [-b.hipX, b.hipY], knee: [-44, b.kneeY + 4], foot: [-84, -36], toe: 1 },
+        legF: { hip: [b.hipX, b.hipY], knee: [56, b.kneeY - 18], foot: [50, 0], toe: 1 },
+        armB: { elbow: add(SB, [-34, 34]), hand: add(SB, [-60, 6]) },
+        armF: { elbow: add(SF, [30, 34]), hand: add(SF, [62, 4]) },
+        armFTop: true,
+        hat: "on",
+        run: true,
+      };
+    case "stand":
+    default:
+      return {
+        lean: 0,
+        drop: 0,
+        headRot: 0,
+        headDy: 0,
+        legB,
+        legF,
+        armB: down(SB, -1),
+        armF: lustig ? caneArm(SF, 1) : down(SF, 1),
+        hat: "on",
+        cane: lustig ? "F" : undefined,
+      };
+  }
+};
+
+// ---- hats (hat-local, brim centre at 0,0, drawn for a head of rx 32) -----------
+const Fedora: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
+  <g>
+    <Plate d="M-30,-4 Q-35,-34 -25,-50 Q-12,-43 0,-48 Q12,-43 25,-50 Q35,-34 30,-4 Z" fill={ink.navy2} w={w} off={off} />
+    <path d="M12,-45 Q25,-50 31,-30 L30,-6 L14,-8Z" fill="url(#ht-navy)" opacity={0.7} />
+    {!lod && <path d="M0,-46 Q-2,-34 1,-22" stroke={ink.outline} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />}
+    <Plate d="M-31,-16 Q0,-21 31,-16 L30,-4 Q0,-9 -30,-4 Z" fill={ink.brick} w={w * 0.8} off={off * 0.6} />
+    {!lod && <path d="M21,-16 L27,-8 M25,-17 L30,-10" stroke={ink.outline} strokeWidth={w * 0.4} strokeLinecap="round" />}
+    <Plate d="M-62,1 Q-60,-9 -30,-7 Q0,-10 30,-7 Q60,-9 64,0 Q52,6 30,4 Q0,9 -30,4 Q-52,6 -62,1 Z" fill={ink.navy2} w={w} off={off} />
+    <path d="M-50,2 Q-20,6 0,6 Q24,6 52,2" stroke="url(#ht-navy)" strokeWidth={5} fill="none" opacity={0.8} />
+  </g>
+);
+
+const Bowler: React.FC<{ w: number; off: number; lod: boolean; color?: string }> = ({ w, off, lod, color = ink.outline }) => (
+  <g>
+    <Plate d="M-31,-5 Q-34,-50 0,-50 Q34,-50 31,-5 Z" fill={color} w={w} off={off * 0.5} />
+    {!lod && <path d="M-20,-36 Q-12,-45 2,-46" stroke={ink.paper} strokeWidth={3.5} fill="none" opacity={0.5} strokeLinecap="round" />}
+    <path d="M-31,-14 Q0,-18 31,-14 L31,-6 Q0,-10 -31,-6Z" fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.5} />
+    <Plate d="M-45,0 Q-48,-11 -34,-8 Q0,-12 34,-8 Q48,-11 45,0 Q30,-3 0,-1 Q-30,-3 -45,0 Z" fill={color} w={w} off={off * 0.5} />
+  </g>
+);
+
+// ---- faces (head-local, centre at origin) -------------------------------------
+const Face: React.FC<{
+  ex: GentlemanExpression;
+  v: GentlemanVariant;
+  tint: DealerTint;
+  w: number;
+  lod: boolean;
+  b: Build;
+}> = ({ ex, v, tint, w, lod, b }) => {
+  const ln = useLn(w);
+  const k = ink.outline;
+  const fx = v === "lustig" ? 4 : 0;
+  const ey = v === "poisson" ? -1 : -4;
+  const sep = v === "poisson" ? 15 : 13;
+  const L = fx - sep;
+  const R = fx + sep;
+  const my = v === "lustig" ? 27 : v === "poisson" ? 22 : 25;
+  const walrus = v === "dealer" && tint === "navy2";
+  const showMouth = !walrus;
+  const blush = ex === "embarrassed" || ex === "eager" || v === "poisson";
+  return (
+    <g>
+      {!lod && (
+        <>
+          <circle cx={L - 9} cy={12} r={blush ? 9 : 6.5} fill="url(#ht-brick)" />
+          <circle cx={R + 9} cy={12} r={blush ? 9 : 6.5} fill="url(#ht-brick)" />
+        </>
+      )}
+      {ex === "embarrassed" && (
+        <g stroke={ink.brick} strokeWidth={w * 0.45} strokeLinecap="round">
+          <path d={`M${L - 15},14 l5,-7 M${L - 9},16 l5,-7 M${L - 3},15 l4,-6 M${R + 15},14 l-5,-7 M${R + 9},16 l-5,-7 M${R + 3},15 l-4,-6`} />
+        </g>
+      )}
+      {/* eyes + brows */}
+      {ex === "neutral" && (
+        <>
+          <circle cx={L} cy={ey} r={4.6} fill={k} />
+          <circle cx={R} cy={ey} r={4.6} fill={k} />
+          {ln(`M${L - 8},${ey - 12} Q${L},${ey - 16} ${L + 8},${ey - 12} M${R - 8},${ey - 12} Q${R},${ey - 16} ${R + 8},${ey - 12}`, 0.9)}
+        </>
+      )}
+      {ex === "wink" && (
+        <>
+          <circle cx={L} cy={ey} r={5} fill={k} />
+          <circle cx={L + 1.6} cy={ey - 1.6} r={1.5} fill={ink.paper} />
+          {ln(`M${L - 9},${ey - 13} Q${L},${ey - 24} ${L + 9},${ey - 14}`, 1)}
+          {ln(`M${R - 9},${ey + 1} Q${R},${ey - 9} ${R + 9},${ey + 1}`, 1.2)}
+          {ln(`M${R + 9},${ey + 1} l5,1`, 0.8)}
+          {ln(`M${R - 9},${ey - 11} Q${R},${ey - 10} ${R + 9},${ey - 7}`, 1)}
+        </>
+      )}
+      {ex === "smug" && (
+        <>
+          {ln(`M${L - 8},${ey - 1} Q${L},${ey - 5} ${L + 8},${ey - 1} M${R - 8},${ey - 1} Q${R},${ey - 5} ${R + 8},${ey - 1}`, 1.05)}
+          <circle cx={L + 2} cy={ey + 3.5} r={3.6} fill={k} />
+          <circle cx={R + 2} cy={ey + 3.5} r={3.6} fill={k} />
+          {ln(`M${L - 9},${ey - 13} Q${L},${ey - 22} ${L + 9},${ey - 14} M${R - 9},${ey - 10} Q${R},${ey - 12} ${R + 9},${ey - 11}`, 0.95)}
+        </>
+      )}
+      {(ex === "eager" || ex === "shocked") && (
+        <>
+          <circle cx={L} cy={ey - 1} r={ex === "shocked" ? 10.5 : 9.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.75} />
+          <circle cx={R} cy={ey - 1} r={ex === "shocked" ? 10.5 : 9.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.75} />
+          <circle cx={L + (ex === "eager" ? 2 : 0)} cy={ey} r={ex === "eager" ? 5.6 : 3.4} fill={k} />
+          <circle cx={R + (ex === "eager" ? 2 : 0)} cy={ey} r={ex === "eager" ? 5.6 : 3.4} fill={k} />
+          {ex === "eager" && (
+            <>
+              <circle cx={L + 4} cy={ey - 2.5} r={1.8} fill={ink.paper} />
+              <circle cx={R + 4} cy={ey - 2.5} r={1.8} fill={ink.paper} />
+            </>
+          )}
+          {ln(`M${L - 10},${ey - 18} Q${L},${ey - 27} ${L + 9},${ey - 19} M${R - 9},${ey - 19} Q${R},${ey - 27} ${R + 10},${ey - 18}`, 0.9)}
+        </>
+      )}
+      {ex === "greedy" && (
+        <>
+          {[L, R].map((cx) => (
+            <g key={cx}>
+              <circle cx={cx} cy={ey - 1} r={10.5} fill={ink.mustard} stroke={k} strokeWidth={w * 0.75} />
+              <circle cx={cx} cy={ey - 1} r={6} fill="none" stroke={k} strokeWidth={w * 0.4} />
+              {ln(`M${cx},${ey - 5} L${cx},${ey + 3}`, 0.45)}
+            </g>
+          ))}
+          {ln(`M${L - 10},${ey - 16} Q${L},${ey - 24} ${L + 9},${ey - 20} M${R - 9},${ey - 20} Q${R},${ey - 24} ${R + 10},${ey - 16}`, 0.9)}
+          {!lod && <Sparkle x={R + 22} y={ey - 20} r={7} w={w} />}
+        </>
+      )}
+      {ex === "embarrassed" && (
+        <>
+          {ln(`M${L - 8},${ey - 5} L${L + 5},${ey} L${L - 8},${ey + 5} M${R + 8},${ey - 5} L${R - 5},${ey} L${R + 8},${ey + 5}`, 1)}
+          {ln(`M${L - 9},${ey - 12} Q${L - 1},${ey - 14} ${L + 7},${ey - 20} M${R + 9},${ey - 12} Q${R + 1},${ey - 14} ${R - 7},${ey - 20}`, 0.9)}
+        </>
+      )}
+      {/* nose */}
+      {ln(`M${fx + 1},${1} Q${fx + 8},${9} ${fx + 1},${9}`, 0.7)}
+      {/* mouths */}
+      {showMouth && ex === "neutral" && ln(`M${fx - 8},${my} Q${fx},${my + 4} ${fx + 8},${my - 1}`, 0.8)}
+      {showMouth && (ex === "wink" || ex === "smug") && (
+        <>
+          {ln(`M${fx - 9},${my} Q${fx + 3},${my + 5} ${fx + 15},${my - 6}`, 0.95)}
+          {ln(`M${fx + 15},${my - 6} l3,3`, 0.6)}
+        </>
+      )}
+      {showMouth && ex === "eager" && (
+        <>
+          <path d={`M${fx - 14},${my - 6} Q${fx},${my + 16} ${fx + 14},${my - 6} Z`} fill={k} />
+          <path d={`M${fx - 11},${my - 5} Q${fx},${my - 2} ${fx + 11},${my - 5} L${fx + 10},${my - 1} Q${fx},${my + 2} ${fx - 10},${my - 1}Z`} fill={ink.paper} />
+          <path d={`M${fx - 6},${my + 4} Q${fx},${my} ${fx + 6},${my + 4} Q${fx},${my + 8} ${fx - 6},${my + 4}Z`} fill={ink.brick} />
+        </>
+      )}
+      {showMouth && ex === "greedy" && (
+        <>
+          <path d={`M${fx - 17},${my - 7} Q${fx},${my + 14} ${fx + 17},${my - 7} Q${fx},${my - 2} ${fx - 17},${my - 7}Z`} fill={ink.paper} stroke={k} strokeWidth={w * 0.7} strokeLinejoin="round" />
+          {ln(`M${fx - 15},${my - 3} Q${fx},${my + 3} ${fx + 15},${my - 3} M${fx - 6},${my - 4} L${fx - 6},${my + 4} M${fx + 6},${my - 4} L${fx + 6},${my + 4}`, 0.4)}
+        </>
+      )}
+      {showMouth && ex === "embarrassed" && ln(`M${fx - 10},${my} q5,-4 10,0 q5,4 10,0`, 0.85)}
+      {showMouth && ex === "shocked" && (
+        <>
+          <path d={ell(fx, my + 1, 8, 10)} fill={k} />
+          <path d={`M${fx - 4},${my + 7} Q${fx},${my + 2} ${fx + 4},${my + 7} Q${fx},${my + 10} ${fx - 4},${my + 7}Z`} fill={ink.brick} />
+        </>
+      )}
+      {/* facial hair and specs */}
+      {v === "lustig" && (
+        <path
+          d={`M${fx - 14},${16} Q${fx - 7},${12} ${fx},${14} Q${fx + 7},${12} ${fx + 14},${16} Q${fx + 7},${14.4} ${fx},${15.8} Q${fx - 7},${14.4} ${fx - 14},${16}Z`}
+          fill={k}
+          stroke={k}
+          strokeWidth={w * 0.3}
+          strokeLinejoin="round"
+        />
+      )}
+      {v === "poisson" && (
+        <path d="M0,13 Q-9,9 -15,13 Q-20,16 -21,11 Q-19,18 -12,17 Q-5,17 0,15 Q5,17 12,17 Q19,18 21,11 Q20,16 15,13 Q9,9 0,13Z" fill={ink.navy} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
+      )}
+      {walrus && (
+        <path d="M0,10 Q-14,6 -24,14 Q-26,26 -18,30 Q-14,22 -8,24 Q-3,26 0,22 Q3,26 8,24 Q14,22 18,30 Q26,26 24,14 Q14,6 0,10Z" fill={ink.outline} />
+      )}
+      {v === "dealer" && tint === "khaki" && (
+        <g>
+          <path d={`M${-b.rx + 1},-10 Q${-b.rx - 3},16 -16,22 Q-6,16 0,17 Q6,16 16,22 Q${b.rx + 3},16 ${b.rx - 1},-10 L${b.rx - 7},-6 Q${b.rx - 8},10 14,14 Q4,11 0,13 Q-4,11 -14,14 Q${-b.rx + 8},10 ${-b.rx + 7},-6Z`} fill={ink.brick} stroke={k} strokeWidth={w * 0.55} strokeLinejoin="round" />
+        </g>
+      )}
+      {v === "dealer" && tint === "brick" && (
+        <g fill="none" stroke={k} strokeWidth={w * 0.6}>
+          <circle cx={L} cy={ey} r={10} fill={ink.paper} fillOpacity={0.35} />
+          <circle cx={R} cy={ey} r={10} fill={ink.paper} fillOpacity={0.35} />
+          <path d={`M${L + 10},${ey} Q${fx},${ey - 4} ${R - 10},${ey} M${L - 10},${ey - 1} L${-b.rx},${ey - 4} M${R + 10},${ey - 1} L${b.rx},${ey - 4}`} />
+        </g>
+      )}
+      {v === "dealer" && tint === "brick" && ex !== "eager" && ex !== "greedy" && ex !== "shocked" && (
+        <path d="M-12,14 Q0,10 12,14 Q6,18 0,16 Q-6,18 -12,14Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.5} />
+      )}
+    </g>
+  );
+};
+
+/** A 1920s gentleman: Victor Lustig (the con man), a bowler-hatted scrap dealer, or André Poisson. */
+export const Gentleman: React.FC<GentlemanProps> = ({
+  x,
+  y,
+  scale = 1,
+  facing = "right",
+  variant = "lustig",
+  pose = "stand",
+  expression = "neutral",
+  tint = "khaki",
+  cane,
+  chair = true,
+  headline,
+}) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("gent");
+  const dir = facing === "left" ? -1 : 1;
+  const b = BUILDS[variant];
+  const lustig = variant === "lustig";
+  const tilt = lustig ? 7 : variant === "poisson" ? -4 : 0;
+  const sp = spec(pose, b, variant, tilt);
+  const withCane = (cane ?? lustig) && !!sp.cane;
+  const H = b.head;
+
+  // colours
+  const suit = lustig ? ink.navy : variant === "poisson" ? ink.khaki : ink[tint];
+  const suitHt = lustig ? undefined : "ht-navy";
+  const trousers = lustig ? ink.navy : variant === "poisson" ? ink.khaki : tint === "brick" ? ink.navy : ink[tint];
+  const vest = variant === "poisson" ? ink.mustard : tint === "khaki" ? ink.brick : ink.mustard;
+  const shoe = lustig ? "spat" : "oxford";
+
+  const upper = `translate(0,${sp.drop}) rotate(${sp.lean} 0 ${b.hipY})`;
+  const headT = `translate(${H[0]},${H[1] + sp.headDy}) rotate(${sp.headRot})`;
+  const SB: Pt = [-b.shX, b.shY];
+  const SF: Pt = [b.shX, b.shY];
+
+  // ---- torso ----
+  let torso: React.ReactNode;
+  if (lustig) {
+    const jacket = "M-41,-212 L41,-212 Q51,-188 42,-160 Q36,-140 45,-104 L-45,-104 Q-36,-140 -42,-160 Q-51,-188 -41,-212Z";
+    torso = (
+      <g>
+        <defs>
+          <clipPath id={`${id}-jk`}>
+            <path d={jacket} />
+          </clipPath>
+        </defs>
+        <Plate d={jacket} fill={ink.navy} w={w} off={off} />
+        {!lod && (
+          <g clipPath={`url(#${id}-jk)`} stroke={ink.paper} strokeWidth={1.6} opacity={0.42}>
+            {Array.from({ length: 12 }).map((_, i) => (
+              <path key={i} d={`M${-44 + i * 8},-214 L${-44 + i * 8},-100`} />
+            ))}
+          </g>
+        )}
+        <path d="M22,-212 L41,-212 Q51,-188 42,-160 Q36,-140 45,-104 L26,-104 Z" fill={ink.outline} opacity={0.28} />
+        {/* shirt, tie, collar */}
+        <path d="M-15,-214 L15,-214 L0,-163Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+        <path d="M-4.5,-205 L4.5,-205 L7,-180 L0,-168 L-7,-180Z" fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+        <path d="M-6,-215 L6,-215 L4.5,-205 L-4.5,-205Z" fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+        {/* peak lapels */}
+        <path d="M-15,-214 L0,-162 L-13,-184 L-27,-190 L-20,-200 Z M15,-214 L0,-162 L13,-184 L27,-190 L20,-200 Z" fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
+        <path d="M-17,-217 L-4,-214 L-11,-205Z M17,-217 L4,-214 L11,-205Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinejoin="round" />
+        {/* cutaway front, button, pockets */}
+        <path d="M0,-162 Q-1,-130 -14,-105 M0,-162 Q1,-130 14,-105" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" />
+        <circle cx={0} cy={-150} r={3.4} fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.4} />
+        {!lod && <path d="M-37,-128 L-19,-130 M37,-128 L19,-130" stroke={ink.outline} strokeWidth={w * 0.45} strokeLinecap="round" />}
+        <path d="M-36,-191 L-20,-191" stroke={ink.outline} strokeWidth={w * 0.45} strokeLinecap="round" />
+        <path d="M-34,-191 L-22,-191 L-24,-200 L-28,-195 L-31,-201Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} strokeLinejoin="round" />
+        {/* boutonniere */}
+        <circle cx={21} cy={-195} r={5} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.45} />
+        {!lod && <circle cx={21} cy={-195} r={1.6} fill={ink.mustard} />}
+      </g>
+    );
+  } else if (variant === "dealer") {
+    const jacket = "M-46,-208 L46,-208 Q58,-184 54,-146 L56,-102 L-56,-102 L-54,-146 Q-58,-184 -46,-208Z";
+    torso = (
+      <g>
+        <Plate d={jacket} fill={suit} w={w} off={off} />
+        <path d="M24,-208 L46,-208 Q58,-184 54,-146 L56,-102 L30,-102Z" fill="url(#ht-navy)" opacity={tint === "navy2" ? 0.9 : 0.5} />
+        <Plate d="M-22,-210 L22,-210 L25,-116 Q0,-108 -25,-116Z" fill={vest} w={w * 0.8} off={off * 0.6} />
+        <path d="M-14,-210 L14,-210 L0,-180Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+        <path d="M-4,-204 L4,-204 L6,-188 L0,-180 L-6,-188Z" fill={tint === "navy2" ? ink.brick : ink.navy} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinejoin="round" />
+        {!lod && [-168, -152, -136].map((by) => <circle key={by} cx={0} cy={by} r={2.8} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.35} />)}
+        {!lod && <path d="M-19,-150 Q-9,-139 0,-146" stroke={ink.mustard} strokeWidth={2.6} fill="none" />}
+        <path d="M-22,-210 L-31,-200 L-20,-160 M22,-210 L31,-200 L20,-160" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" strokeLinejoin="round" strokeLinecap="round" />
+        <path d="M-22,-210 L-26,-104 M22,-210 L26,-104" stroke={ink.outline} strokeWidth={w * 0.7} fill="none" strokeLinecap="round" />
+      </g>
+    );
+  } else {
+    const jacket = "M-44,-196 L44,-196 Q76,-174 74,-136 Q72,-106 52,-96 L-52,-96 Q-72,-106 -74,-136 Q-76,-174 -44,-196Z";
+    torso = (
+      <g>
+        <defs>
+          <clipPath id={`${id}-jk`}>
+            <path d={jacket} />
+          </clipPath>
+        </defs>
+        <Plate d={jacket} fill={ink.khaki} w={w} off={off} />
+        {!lod && (
+          <g clipPath={`url(#${id}-jk)`} stroke={ink.navy} strokeWidth={1.8} opacity={0.45}>
+            {Array.from({ length: 11 }).map((_, i) => (
+              <path key={`v${i}`} d={`M${-75 + i * 15},-200 L${-75 + i * 15},-90`} />
+            ))}
+            {Array.from({ length: 8 }).map((_, i) => (
+              <path key={`h${i}`} d={`M-80,${-190 + i * 14} L80,${-190 + i * 14}`} />
+            ))}
+          </g>
+        )}
+        <path d="M30,-196 L44,-196 Q76,-174 74,-136 Q72,-106 52,-96 L34,-96Z" fill="url(#ht-navy)" opacity={0.55} />
+        <Plate d="M-22,-198 L22,-198 Q52,-162 44,-110 Q0,-98 -44,-110 Q-52,-162 -22,-198Z" fill={ink.mustard} w={w * 0.85} off={off * 0.6} />
+        <path d="M-13,-198 L13,-198 L0,-180Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+        {[-166, -148, -130, -114].map((by) => (
+          <circle key={by} cx={0} cy={by} r={3.2} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.4} />
+        ))}
+        {!lod && <path d="M-7,-148 L-12,-150 M7,-148 L12,-150 M-7,-130 L-12,-128 M7,-130 L12,-128" stroke={ink.outline} strokeWidth={w * 0.35} strokeLinecap="round" />}
+        {!lod && <path d="M-30,-146 Q-14,-132 0,-140" stroke={ink.outline} strokeWidth={4.6} fill="none" />}
+        {!lod && <path d="M-30,-146 Q-14,-132 0,-140" stroke={ink.mustard} strokeWidth={2.2} fill="none" />}
+        <path d="M-22,-198 L-30,-188 L-24,-150 M22,-198 L30,-188 L24,-150" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" strokeLinejoin="round" strokeLinecap="round" />
+        {/* bow tie */}
+        <path d="M0,-197 L-17,-207 L-17,-187Z M0,-197 L17,-207 L17,-187Z" fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.55} strokeLinejoin="round" />
+        <circle cx={0} cy={-197} r={4.5} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.5} />
+      </g>
+    );
+  }
+
+  // ---- head ----
+  const hatState = sp.hat;
+  const hx = hatXform(hatState, b, tilt);
+  const hat = (
+    <g transform={`translate(${fmt(hx.t[0])},${fmt(hx.t[1])}) rotate(${hx.r}) scale(${fmt(hx.k)})`}>
+      {lustig ? <Fedora w={w / hx.k} off={off / hx.k} lod={lod} /> : <Bowler w={w / hx.k} off={off / hx.k} lod={lod} />}
+    </g>
+  );
+  const hairColor = variant === "dealer" && tint === "khaki" ? ink.brick : ink.outline;
+  const head = (
+    <g transform={headT}>
+      <Plate d={ell(-b.rx - 2, 4, 6.5, 9.5)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
+      <Plate d={ell(b.rx + 2, 4, 6.5, 9.5)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
+      <Plate d={ell(0, 2, b.rx, b.ry)} fill={ink.skin} w={w} off={off} />
+      {/* hair */}
+      {lustig && (
+        <g>
+          <path d={`M${-b.rx + 1},-4 Q${-b.rx - 1},${-b.ry - 3} 0,${-b.ry - 2} Q${b.rx + 1},${-b.ry - 3} ${b.rx - 1},-4 Q${b.rx - 4},-24 6,-27 Q-14,-28 ${-b.rx + 1},-4Z`} fill={ink.outline} />
+          {!lod && <path d={`M-10,${-b.ry + 2} Q4,${-b.ry - 1} 18,${-b.ry + 6}`} stroke={ink.paper} strokeWidth={2.5} fill="none" opacity={0.5} strokeLinecap="round" />}
+          <path d={`M${-b.rx + 1},-12 L${-b.rx + 3},8 L${-b.rx + 8},-12Z M${b.rx - 1},-12 L${b.rx - 3},8 L${b.rx - 8},-12Z`} fill={ink.outline} />
+        </g>
+      )}
+      {variant === "poisson" && (
+        <g>
+          <path d={`M${-b.rx + 1},-2 Q${-b.rx + 4},-20 -28,-24 L-24,-8Z M${b.rx - 1},-2 Q${b.rx - 4},-20 28,-24 L24,-8Z`} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+          {!lod && <path d={`M-14,${-b.ry + 6} Q0,${-b.ry + 1} 14,${-b.ry + 6}`} stroke={ink.paper} strokeWidth={3} fill="none" opacity={0.6} strokeLinecap="round" />}
+        </g>
+      )}
+      {variant === "dealer" && (
+        <path d={`M${-b.rx + 1},-6 L${-b.rx + 4},-22 L${-b.rx + 12},-20 L${-b.rx + 9},-4Z M${b.rx - 1},-6 L${b.rx - 4},-22 L${b.rx - 12},-20 L${b.rx - 9},-4Z`} fill={hairColor} stroke={ink.outline} strokeWidth={w * 0.4} strokeLinejoin="round" />
+      )}
+      <Face ex={expression} v={variant} tint={tint} w={w} lod={lod} b={b} />
+      {expression === "wink" && <Sparkle x={(lustig ? 4 : 0) + 34} y={-24} r={lod ? 12 : 9} w={w} />}
+      {(sp.sweat || expression === "embarrassed") && (
+        <path d={`M${b.rx + 10},-26 Q${b.rx + 16},-42 ${b.rx + 22},-26 Q${b.rx + 16},-18 ${b.rx + 10},-26Z`} fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.6} />
+      )}
+      {hatState !== "tip" && hat}
+    </g>
+  );
+
+  // hat carried in the hand (tip) rides on the head transform, drawn above the arm
+  const tipHat = hatState === "tip" ? <g transform={headT}>{hat}</g> : null;
+
+  // ---- cane ----
+  const caneNode = (() => {
+    if (!withCane) return null;
+    const hand = sp.cane === "F" ? sp.armF.hand : sp.armB.hand;
+    const s = sp.cane === "F" ? 1 : -1;
+    const top: Pt = [hand[0], hand[1] - 16];
+    const bot: Pt = [hand[0] + s * 14, -sp.drop];
+    return (
+      <g>
+        <path d={`M${fmt(top[0])},${fmt(top[1])} L${fmt(bot[0])},${fmt(bot[1])}`} stroke={ink.outline} strokeWidth={7 + w} strokeLinecap="round" />
+        <path d={`M${fmt(top[0])},${fmt(top[1])} L${fmt(bot[0])},${fmt(bot[1] - 8)}`} stroke={ink.navy2} strokeWidth={4} strokeLinecap="round" opacity={0.9} />
+        <path d={`M${fmt(bot[0] - s * 0.7)},${fmt(bot[1] - 10)} L${fmt(bot[0])},${fmt(bot[1] - 1)}`} stroke={ink.paper} strokeWidth={4} strokeLinecap="round" />
+        <circle cx={top[0]} cy={top[1] - 2} r={8} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.8} />
+        {!lod && <circle cx={top[0] - 2.5} cy={top[1] - 4.5} r={2.2} fill={ink.paper} opacity={0.7} />}
+      </g>
+    );
+  })();
+
+  // ---- newspaper ----
+  const paperNode = (() => {
+    if (!sp.paper) return null;
+    const top = H[1] + 9;
+    const bot = top + 168;
+    const d = `M-104,${top + 6} Q-52,${top - 2} 0,${top + 4} Q52,${top - 2} 104,${top + 6} L102,${bot} Q52,${bot - 6} 0,${bot} Q-52,${bot - 6} -102,${bot} Z`;
+    // Headline: one or two lines of Anton across both pages, sized to fit.
+    let lines: string[] = [];
+    if (headline) {
+      const words = headline.split(/\s+/);
+      if (headline.length <= 12 || words.length < 2) lines = [headline];
+      else {
+        let best = 1;
+        let bestMax = Infinity;
+        for (let i = 1; i < words.length; i++) {
+          const m = Math.max(words.slice(0, i).join(" ").length, words.slice(i).join(" ").length);
+          if (m < bestMax) {
+            bestMax = m;
+            best = i;
+          }
+        }
+        lines = [words.slice(0, best).join(" "), words.slice(best).join(" ")];
+      }
+    }
+    const maxLen = Math.max(1, ...lines.map((l) => l.length));
+    const fs = Math.min(30, 170 / (maxLen * 0.47));
+    const colTop = top + (lines.length === 2 ? 34 + fs * 2.1 : 64);
+    const cols: string[] = [];
+    if (!lod) {
+      for (const cx of [-90, -46, 12, 56]) {
+        for (let yy = colTop; yy < bot - 10; yy += 11) {
+          cols.push(`M${cx},${fmt(yy)} L${cx + 32 - (Math.round(yy) % 3) * 5},${fmt(yy)}`);
+        }
+      }
+    }
+    return (
+      <g>
+        <Plate d={d} fill={ink.paper} w={w} off={off} />
+        <path d={`M0,${top + 4} L0,${bot}`} stroke={ink.outline} strokeWidth={w * 0.5} />
+        <path d={`M0,${top + 4} L-8,${top + 6} L-8,${bot - 1} L0,${bot}Z`} fill="url(#ht-khaki)" opacity={0.7} />
+        <path d={`M-92,${top + 14} L-8,${top + 14} L-8,${top + 24} L-92,${top + 24}Z M8,${top + 14} L92,${top + 14} L92,${top + 24} L8,${top + 24}Z`} fill={ink.outline} opacity={0.85} />
+        {lines.length ? (
+          <g transform={dir < 0 ? `scale(-1,1)` : undefined}>
+            {lines.map((l, i) => (
+              <text key={i} x={0} y={fmt(top + 30 + fs * (i + 1) * 1.02)} textAnchor="middle" fontFamily={titleFont} fontSize={fmt(fs)} fill={ink.brick}>
+                {l}
+              </text>
+            ))}
+          </g>
+        ) : (
+          <path d={`M-92,${top + 34} L-8,${top + 34} L-8,${top + 52} L-92,${top + 52}Z M8,${top + 34} L92,${top + 34} L92,${top + 52} L8,${top + 52}Z`} fill={ink.brick} />
+        )}
+        <g stroke={ink.outline} strokeWidth={2.4} opacity={0.45} strokeLinecap="round">
+          {cols.map((c, i) => (
+            <path key={i} d={c} />
+          ))}
+        </g>
+        {!lod && lines.length < 2 && <rect x={44} y={top + 62} width={48} height={40} fill="url(#ht-navy)" stroke={ink.outline} strokeWidth={w * 0.4} opacity={0.8} />}
+      </g>
+    );
+  })();
+
+  // ---- chair (side-on bentwood café chair, behind the sitter) ----
+  const chairNode =
+    sp.chair && chair ? (
+      <g>
+        <Limb d={`M-40,${SEAT_Y} L-46,0`} width={9} color={ink.navy} w={w * 0.8} off={off * 0.5} />
+        <Limb d={`M46,${SEAT_Y} L52,0`} width={9} color={ink.navy} w={w * 0.8} off={off * 0.5} />
+        <Limb d={`M-40,${SEAT_Y} Q-50,-170 -44,-236 Q-36,-262 -22,-236`} width={10} color={ink.navy} w={w * 0.8} off={off * 0.5} />
+        <path d={`M-38,-40 Q0,-28 48,-40`} stroke={ink.outline} strokeWidth={w * 0.9} fill="none" strokeLinecap="round" />
+        <Plate d={`M-50,${SEAT_Y - 4} L56,${SEAT_Y - 4} L54,${SEAT_Y + 10} L-48,${SEAT_Y + 10}Z`} fill={ink.navy2} w={w * 0.8} off={off * 0.5} />
+      </g>
+    ) : null;
+
+  const arm = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={b.armW} color={suit} w={w} off={off} ht={suitHt} />;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {sp.run && (
+        <g>
+          <Motion d="M-104,-236 L-146,-236 M-100,-196 L-156,-196 M-108,-156 L-138,-156" w={w} />
+        </g>
+      )}
+      {chairNode}
+      <Leg l={sp.legB} width={b.legW} color={trousers} w={w} off={off} shoe={shoe} ht={lustig ? undefined : "ht-navy"} stripes={lustig && !lod} />
+      <Leg l={sp.legF} width={b.legW} color={trousers} w={w} off={off} shoe={shoe} ht={lustig ? undefined : "ht-navy"} stripes={lustig && !lod} />
+      <g transform={upper}>
+        {sp.cane === "B" && caneNode}
+        {!sp.armBTop && arm(SB, sp.armB)}
+        <Plate d={`M-11,${H[1] + b.ry - 14} L11,${H[1] + b.ry - 14} L11,${b.shY - 2} L-11,${b.shY - 2}Z`} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
+        {torso}
+        {sp.cane === "F" && caneNode}
+        {!sp.armFTop && arm(SF, sp.armF)}
+        {head}
+        {paperNode}
+        {sp.paper && (
+          <>
+            <Hand at={sp.armB.hand} deg={-90} shape="grip" w={w} off={off} />
+            <Hand at={sp.armF.hand} deg={-90} shape="grip" w={w} off={off} />
+          </>
+        )}
+        {sp.armBTop && arm(SB, sp.armB)}
+        {sp.armFTop && arm(SF, sp.armF)}
+        {tipHat}
+        {pose === "whisper" && (
+          <g transform={headT} stroke={ink.outline} strokeWidth={w * 0.55} fill="none" strokeLinecap="round">
+            <path d="M62,18 q6,4 0,8 M72,14 q8,6 0,14 M82,10 q10,8 0,20" />
+          </g>
+        )}
+        {sp.wave && (
+          <g>
+            <Motion d={`M${SF[0] + 86},${SF[1] - 116} Q${SF[0] + 100},${SF[1] - 92} ${SF[0] + 88},${SF[1] - 66}`} w={w} />
+            <Motion d={`M${SF[0] + 24},${SF[1] - 120} Q${SF[0] + 12},${SF[1] - 96} ${SF[0] + 22},${SF[1] - 70}`} w={w} />
+          </g>
+        )}
+      </g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base1/src/kit/figures/Lady.tsx src/kit/figures/Lady.tsx
--- docs/superpowers/sdd-ep02/snap/base1/src/kit/figures/Lady.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Lady.tsx	2026-12-07 12:16:19
@@ -0,0 +1,273 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { add, Arm, ArmSpec, Leg, LegSpec, Motion, useLn } from "./human";
+
+export type LadyPose = "stand" | "armsCrossed" | "sit" | "nod";
+export type LadyExpression = "neutral" | "suspicious" | "convinced";
+
+export type LadyProps = {
+  /** Foot centre (ground point between the shoes), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = hero size, about 320 px tall to the hat crown. */
+  scale?: number;
+  /** Which way she looks (raised brow, side glance, seated legs). Default "right". */
+  facing?: "left" | "right";
+  pose?: LadyPose;
+  expression?: LadyExpression;
+  /** "sit": draw the café chair. Default true. */
+  chair?: boolean;
+};
+
+const HIP_Y = -134;
+const SH: Pt = [33, -202];
+const HEAD: Pt = [0, -256];
+const RX = 31;
+const RY = 36;
+const SEAT_Y = -96;
+const DRESS = ink.brick;
+
+type Spec = {
+  lean: number;
+  drop: number;
+  headRot: number;
+  headDy: number;
+  legB: LegSpec;
+  legF: LegSpec;
+  armB: ArmSpec;
+  armF: ArmSpec;
+  sit?: boolean;
+  purse?: boolean;
+  nod?: boolean;
+};
+
+const spec = (pose: LadyPose): Spec => {
+  const SB: Pt = [-SH[0], SH[1]];
+  const SF: Pt = [SH[0], SH[1]];
+  const legB: LegSpec = { hip: [-10, -104], knee: [-10, -60], foot: [-11, 0] };
+  const legF: LegSpec = { hip: [10, -104], knee: [10, -60], foot: [11, 0] };
+  switch (pose) {
+    case "armsCrossed":
+      return {
+        lean: -2,
+        drop: 0,
+        headRot: -5,
+        headDy: 0,
+        legB,
+        legF: { ...legF, knee: [14, -60], foot: [20, 0] },
+        armB: { elbow: [-42, -156], hand: [20, -168], shape: "fist" },
+        armF: { elbow: [42, -150], hand: [-22, -160], shape: "fist" },
+      };
+    case "sit": {
+      const drop = SEAT_Y - 6 - HIP_Y;
+      return {
+        lean: 0,
+        drop,
+        headRot: 0,
+        headDy: 0,
+        legB: { hip: [-4, SEAT_Y - 10], knee: [56, SEAT_Y - 8], foot: [58, 0], toe: 1 },
+        legF: { hip: [10, SEAT_Y - 6], knee: [68, SEAT_Y - 4], foot: [72, 0], toe: 1 },
+        armB: { elbow: add(SB, [4, 44]), hand: [40, SEAT_Y - 16 - drop], shape: "fist" },
+        armF: { elbow: add(SF, [12, 42]), hand: [58, SEAT_Y - 14 - drop], shape: "fist" },
+        sit: true,
+      };
+    }
+    case "nod":
+      return {
+        lean: 2,
+        drop: 0,
+        headRot: 10,
+        headDy: 6,
+        legB,
+        legF,
+        armB: { elbow: add(SB, [-6, 46]), hand: [-4, -140], shape: "fist" },
+        armF: { elbow: add(SF, [6, 46]), hand: [6, -142], shape: "fist" },
+        nod: true,
+      };
+    case "stand":
+    default:
+      return {
+        lean: 0,
+        drop: 0,
+        headRot: 0,
+        headDy: 0,
+        legB,
+        legF,
+        armB: { elbow: add(SB, [-8, 44]), hand: add(SB, [-4, 84]) },
+        armF: { elbow: add(SF, [10, 42]), hand: add(SF, [8, 82]), shape: "grip" },
+        purse: true,
+      };
+  }
+};
+
+const Face: React.FC<{ ex: LadyExpression; w: number; lod: boolean }> = ({ ex, w, lod }) => {
+  const ln = useLn(w);
+  const k = ink.outline;
+  const L = -12;
+  const R = 12;
+  const ey = 0;
+  return (
+    <g>
+      {!lod && (
+        <>
+          <circle cx={-21} cy={13} r={7} fill="url(#ht-brick)" />
+          <circle cx={21} cy={13} r={7} fill="url(#ht-brick)" />
+        </>
+      )}
+      {ex === "neutral" && (
+        <>
+          <circle cx={L} cy={ey} r={4.4} fill={k} />
+          <circle cx={R} cy={ey} r={4.4} fill={k} />
+          {ln(`M${L - 4},${ey - 3} l-5,-4 M${R + 4},${ey - 3} l5,-4`, 0.6)}
+          {ln(`M${L - 8},${ey - 11} Q${L},${ey - 17} ${L + 7},${ey - 12} M${R - 7},${ey - 12} Q${R},${ey - 17} ${R + 8},${ey - 11}`, 0.75)}
+        </>
+      )}
+      {ex === "suspicious" && (
+        <>
+          {/* heavy lids, eyes sliding sideways */}
+          {ln(`M${L - 8},${ey - 1} Q${L},${ey - 4} ${L + 7},${ey - 1} M${R - 7},${ey - 2} Q${R},${ey - 5} ${R + 8},${ey - 2}`, 1.05)}
+          <circle cx={L + 3} cy={ey + 3} r={3.4} fill={k} />
+          <circle cx={R + 4} cy={ey + 2} r={3.4} fill={k} />
+          {ln(`M${L - 8},${ey - 1} l-4,-3 M${R + 8},${ey - 2} l4,-4`, 0.6)}
+          {/* one brow flat and low, the other arched high */}
+          {ln(`M${L - 9},${ey - 9} L${L + 7},${ey - 6}`, 1)}
+          {ln(`M${R - 8},${ey - 14} Q${R},${ey - 26} ${R + 10},${ey - 16}`, 1)}
+          {/* pursed lips pulled to one side */}
+          <path d={ell(5, 21, 5, 3.6)} fill={ink.brick} stroke={k} strokeWidth={w * 0.45} />
+          {ln(`M-2,19 L-6,18`, 0.5)}
+        </>
+      )}
+      {ex === "convinced" && (
+        <>
+          {ln(`M${L - 7},${ey + 2} Q${L},${ey - 7} ${L + 7},${ey + 2} M${R - 7},${ey + 2} Q${R},${ey - 7} ${R + 7},${ey + 2}`, 1.05)}
+          {ln(`M${L - 7},${ey + 2} l-4,-2 M${R + 7},${ey + 2} l4,-2`, 0.6)}
+          {ln(`M${L - 8},${ey - 13} Q${L},${ey - 20} ${L + 7},${ey - 15} M${R - 7},${ey - 15} Q${R},${ey - 20} ${R + 8},${ey - 13}`, 0.75)}
+          <path d="M-9,17 Q0,30 9,17 Q0,20 -9,17Z" fill={ink.brick} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
+        </>
+      )}
+      {ln("M-1,5 Q3,11 5,8", 0.6)}
+      {ex === "neutral" && <path d="M-7,20 Q-3,17 0,19 Q3,17 7,20 Q3,24 0,24 Q-3,24 -7,20Z" fill={ink.brick} stroke={k} strokeWidth={w * 0.45} />}
+    </g>
+  );
+};
+
+const Cloche: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
+  <g>
+    <Plate d="M-37,-2 Q-42,-46 0,-50 Q42,-46 37,-2 Q20,-7 0,-7 Q-20,-7 -37,-2Z" fill={ink.navy2} w={w} off={off} />
+    <path d="M14,-46 Q40,-40 37,-4 L22,-6 Q24,-30 14,-46Z" fill="url(#ht-navy)" opacity={0.7} />
+    <Plate d="M-37,-19 Q0,-25 37,-19 L37,-9 Q0,-15 -37,-9Z" fill={ink.mustard} w={w * 0.7} off={off * 0.5} />
+    <Plate d="M-41,3 Q-42,-7 -36,-6 Q0,-12 36,-6 Q42,-7 41,3 Q20,-2 0,-2 Q-20,-2 -41,3Z" fill={ink.navy2} w={w} off={off} />
+    <circle cx={25} cy={-15} r={8.5} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.6} />
+    {!lod && <path d="M25,-20 Q30,-15 25,-11 Q21,-15 25,-18" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" />}
+  </g>
+);
+
+/** Madame Poisson: a 1920s lady in a cloche hat and a drop-waist dress. */
+export const Lady: React.FC<LadyProps> = ({ x, y, scale = 1, facing = "right", pose = "stand", expression = "neutral", chair = true }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("lady");
+  const dir = facing === "left" ? -1 : 1;
+  const sp = spec(pose);
+  const SB: Pt = [-SH[0], SH[1]];
+  const SF: Pt = [SH[0], SH[1]];
+  const upper = `translate(0,${sp.drop}) rotate(${sp.lean} 0 ${HIP_Y})`;
+  const headT = `translate(${HEAD[0]},${HEAD[1] + sp.headDy}) rotate(${sp.headRot})`;
+
+  const bodice = "M-30,-206 L30,-206 Q38,-188 36,-150 L37,-134 L-37,-134 L-36,-150 Q-38,-188 -30,-206Z";
+  const skirt = sp.sit
+    ? `M-38,-136 L38,-136 Q40,${SEAT_Y - 16 - sp.drop} 60,${SEAT_Y - 18 - sp.drop} L76,${SEAT_Y - 18 - sp.drop} Q94,${SEAT_Y - 14 - sp.drop} 92,${SEAT_Y + 4 - sp.drop} L94,${SEAT_Y + 18 - sp.drop} Q40,${SEAT_Y + 20 - sp.drop} -42,${SEAT_Y + 10 - sp.drop}Z`
+    : "M-38,-136 L38,-136 L52,-94 Q26,-90 0,-94 Q-26,-90 -52,-94Z";
+
+  const arm = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={18} color={DRESS} forearm={ink.skin} w={w} off={off} handR={10} />;
+  const legs = (
+    <>
+      <Leg l={sp.legB} width={13} color={ink.skin} w={w * 0.85} off={off} shoe="tbar" smallShoe />
+      <Leg l={sp.legF} width={13} color={ink.skin} w={w * 0.85} off={off} shoe="tbar" smallShoe />
+    </>
+  );
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {sp.sit && chair && (
+        <g>
+          <path d={`M-40,${SEAT_Y} L-46,0 M46,${SEAT_Y} L52,0`} stroke={ink.outline} strokeWidth={9 + 2 * w} strokeLinecap="round" />
+          <path d={`M-40,${SEAT_Y} L-46,0 M46,${SEAT_Y} L52,0`} stroke={ink.navy} strokeWidth={9} strokeLinecap="round" />
+          <path d={`M-40,${SEAT_Y} Q-50,-170 -44,-236 Q-36,-262 -22,-236`} stroke={ink.outline} strokeWidth={10 + 2 * w} fill="none" strokeLinecap="round" />
+          <path d={`M-40,${SEAT_Y} Q-50,-170 -44,-236 Q-36,-262 -22,-236`} stroke={ink.navy} strokeWidth={10} fill="none" strokeLinecap="round" />
+          <Plate d={`M-50,${SEAT_Y - 4} L56,${SEAT_Y - 4} L54,${SEAT_Y + 10} L-48,${SEAT_Y + 10}Z`} fill={ink.navy2} w={w * 0.8} off={off * 0.5} />
+        </g>
+      )}
+      {legs}
+      <g transform={upper}>
+        {pose !== "armsCrossed" && arm(SB, sp.armB)}
+        {/* neck */}
+        <Plate d={`M-9,${HEAD[1] + RY - 12} L9,${HEAD[1] + RY - 12} L9,-200 L-9,-200Z`} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
+        {/* dress */}
+        <defs>
+          <clipPath id={`${id}-sk`}>
+            <path d={skirt} />
+          </clipPath>
+        </defs>
+        <Plate d={skirt} fill={DRESS} w={w} off={off} />
+        {!lod && !sp.sit && (
+          <g clipPath={`url(#${id}-sk)`} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinecap="round">
+            {[-30, -15, 0, 15, 30].map((px) => (
+              <path key={px} d={`M${px * 0.8},-134 L${px * 1.3},-92`} />
+            ))}
+          </g>
+        )}
+        <path d={sp.sit ? "M20,-136 L38,-136 L36,-110 L22,-110Z" : "M22,-136 L38,-136 L52,-94 L32,-92Z"} fill="url(#ht-navy)" opacity={0.45} />
+        <Plate d={bodice} fill={DRESS} w={w} off={off} />
+        <path d="M20,-206 L30,-206 Q38,-188 36,-150 L37,-136 L24,-136Z" fill="url(#ht-navy)" opacity={0.45} />
+        {/* drop-waist sash with a side bow */}
+        <Plate d="M-39,-152 L39,-152 L39,-134 L-39,-134Z" fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
+        <path d="M24,-143 L14,-154 L14,-132Z M24,-143 L34,-154 L34,-132Z M22,-140 L16,-116 M26,-140 L32,-118" fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" strokeLinecap="round" />
+        {/* Peter Pan collar */}
+        <path d="M0,-204 Q-6,-192 -18,-194 Q-26,-200 -20,-208 Z M0,-204 Q6,-192 18,-194 Q26,-200 20,-208 Z" fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.55} strokeLinejoin="round" />
+        {/* long pearls */}
+        {!lod &&
+          Array.from({ length: 13 }).map((_, i) => {
+            const t = i / 12;
+            const px = -19 + 38 * t;
+            const py = -197 + 30 * Math.sin(Math.PI * t);
+            return <circle key={i} cx={fmt(px)} cy={fmt(py)} r={2.8} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.3} />;
+          })}
+        {pose === "armsCrossed" && arm(SB, sp.armB)}
+        {arm(SF, sp.armF)}
+        {sp.purse && (
+          <g>
+            <path d={`M${sp.armF.hand[0] - 4},${sp.armF.hand[1] + 4} L${sp.armF.hand[0] - 4},${sp.armF.hand[1] + 14}`} stroke={ink.outline} strokeWidth={w * 0.6} />
+            <Plate
+              d={`M${sp.armF.hand[0] - 20},${sp.armF.hand[1] + 14} L${sp.armF.hand[0] + 12},${sp.armF.hand[1] + 14} L${sp.armF.hand[0] + 10},${sp.armF.hand[1] + 36} L${sp.armF.hand[0] - 18},${sp.armF.hand[1] + 36}Z`}
+              fill={ink.navy2}
+              w={w * 0.8}
+              off={off * 0.5}
+            />
+            <circle cx={sp.armF.hand[0] - 4} cy={sp.armF.hand[1] + 15} r={3} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.3} />
+          </g>
+        )}
+        {/* head */}
+        <g transform={headT}>
+          {/* bob, finger-waved */}
+          <Plate d="M-39,20 Q-46,-28 0,-40 Q46,-28 39,20 Q31,27 23,18 L-23,18 Q-31,27 -39,20Z" fill={ink.outline} w={w * 0.6} off={0} />
+          <Plate d={ell(0, 2, RX, RY)} fill={ink.skin} w={w} off={off} />
+          <Face ex={expression} w={w} lod={lod} />
+          <path d={`M${-RX - 2},-8 Q${-RX + 10},2 ${-RX + 4},14 Q${-RX - 4},6 ${-RX - 2},-8Z M${RX + 2},-8 Q${RX - 10},2 ${RX - 4},14 Q${RX + 4},6 ${RX + 2},-8Z`} fill={ink.outline} />
+          <g transform={`translate(0,${-RY * 0.5}) scale(${RX / 32})`}>
+            <Cloche w={w * (32 / RX)} off={off} lod={lod} />
+          </g>
+        </g>
+        {sp.nod && (
+          <g>
+            <Motion d={`M-44,${HEAD[1] - 60} Q-52,${HEAD[1] - 40} -46,${HEAD[1] - 20}`} w={w} />
+            <Motion d={`M50,${HEAD[1] - 56} Q58,${HEAD[1] - 36} 52,${HEAD[1] - 16}`} w={w} />
+          </g>
+        )}
+      </g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base1/src/kit/figures/Train.tsx src/kit/figures/Train.tsx
--- docs/superpowers/sdd-ep02/snap/base1/src/kit/figures/Train.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Train.tsx	2026-12-07 12:14:35
@@ -0,0 +1,194 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, offFor, ParentScale, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
+
+export type TrainProps = {
+  /** Rail point under the middle of the train, in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 880 px long and 340 px tall to the funnel top (steam extra). */
+  scale?: number;
+  /** Direction of travel (locomotive end). Default "right". */
+  facing?: "left" | "right";
+  /** 0..1 drives the wheels (8 turns) and the steam puffs (6 cycles). Animate as frame / total. */
+  progress?: number;
+  /**
+   * Optional figure seen through the open carriage window (e.g. Lustig waving). Coordinates are
+   * train-local, drawn as if facing right; it is drawn behind the carriage wall so only what sits
+   * inside the window opening shows. See TRAIN_WINDOW.
+   */
+  passenger?: React.ReactNode;
+};
+
+/**
+ * Train-local anchor (facing right, rail centre at 0,0) for the open carriage window:
+ * cx = window centre x, top / sill = window top and bottom y, w = width.
+ * A Gentleman at scale 0.55 standing at (cx - 16, sill + 84) shows head, shoulders and a waving hand.
+ */
+export const TRAIN_WINDOW = { cx: -196, top: -262, sill: -150, w: 104 };
+
+const WIN = `M${TRAIN_WINDOW.cx - TRAIN_WINDOW.w / 2},${TRAIN_WINDOW.top} L${TRAIN_WINDOW.cx + TRAIN_WINDOW.w / 2},${TRAIN_WINDOW.top} L${TRAIN_WINDOW.cx + TRAIN_WINDOW.w / 2},${TRAIN_WINDOW.sill} L${TRAIN_WINDOW.cx - TRAIN_WINDOW.w / 2},${TRAIN_WINDOW.sill} Z`;
+
+/** A 1920s steam locomotive pulling one carriage with an open window. */
+export const Train: React.FC<TrainProps> = ({ x, y, scale = 1, facing = "right", progress = 0, passenger }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("train");
+  const dir = facing === "left" ? -1 : 1;
+  const p = Math.max(0, Math.min(1, progress));
+  const spin = p * Math.PI * 2 * 8;
+
+  const wheel = (cx: number, r: number, key: string, spokes = 8) => {
+    const cy = -r;
+    return (
+      <g key={key}>
+        <circle cx={cx} cy={cy} r={r} fill={ink.outline} />
+        <circle cx={cx} cy={cy} r={r * 0.8} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.6} />
+        {Array.from({ length: spokes }).map((_, i) => {
+          const a = (i / spokes) * Math.PI * 2 + spin * (52 / r);
+          return (
+            <path
+              key={i}
+              d={`M${fmt(cx + Math.cos(a) * r * 0.2)},${fmt(cy + Math.sin(a) * r * 0.2)} L${fmt(cx + Math.cos(a) * r * 0.78)},${fmt(cy + Math.sin(a) * r * 0.78)}`}
+              stroke={ink.outline}
+              strokeWidth={w * 0.55}
+            />
+          );
+        })}
+        <circle cx={cx} cy={cy} r={r * 0.22} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
+      </g>
+    );
+  };
+
+  // Driving wheels share one crank phase; the coupling rod joins their crank pins.
+  const DR = 50;
+  const drivers = [110, 218, 326];
+  const pin = (cx: number): [number, number] => [cx + Math.cos(spin) * DR * 0.5, -DR + Math.sin(spin) * DR * 0.5];
+  const p0 = pin(drivers[0]);
+  const p2 = pin(drivers[2]);
+
+  // Steam: four puffs drifting back and up, growing and fading.
+  const puffs = [0, 1, 2, 3].map((i) => {
+    const t = (((p * 6 + i / 4) % 1) + 1) % 1;
+    return { t, cx: 350 - t * 300, cy: -336 - t * 110 - Math.sin(t * Math.PI) * 20, r: 16 + t * 34 };
+  });
+  const puffShape = (cx: number, cy: number, r: number) => [
+    [cx, cy, r],
+    [cx - r * 0.85, cy + r * 0.25, r * 0.7],
+    [cx + r * 0.8, cy + r * 0.3, r * 0.62],
+    [cx - r * 0.2, cy - r * 0.55, r * 0.66],
+  ];
+
+  return (
+    <ParentScale.Provider value={screen}>
+      <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+        <defs>
+          <clipPath id={`${id}-win`}>
+            <path d={WIN} />
+          </clipPath>
+        </defs>
+
+        {/* steam (behind everything) */}
+        {puffs
+          .slice()
+          .sort((a, b) => b.t - a.t)
+          .map((pf, i) => {
+            const c = puffShape(pf.cx, pf.cy, pf.r);
+            return (
+              <g key={i} opacity={1 - pf.t * 0.75}>
+                {c.map(([a, b, rr], j) => (
+                  <circle key={`o${j}`} cx={fmt(a)} cy={fmt(b)} r={fmt(rr + w / 2)} fill={ink.outline} />
+                ))}
+                {c.map(([a, b, rr], j) => (
+                  <circle key={`f${j}`} cx={fmt(a)} cy={fmt(b)} r={fmt(rr - w / 2)} fill={ink.paper} />
+                ))}
+                {!lod && <circle cx={fmt(pf.cx + pf.r * 0.3)} cy={fmt(pf.cy + pf.r * 0.3)} r={fmt(pf.r * 0.5)} fill="url(#ht-navy)" opacity={0.35} />}
+              </g>
+            );
+          })}
+
+        {/* ---------- carriage ---------- */}
+        <path d={WIN} fill={ink.outline} />
+        <g clipPath={`url(#${id}-win)`}>
+          <rect x={TRAIN_WINDOW.cx - 60} y={TRAIN_WINDOW.top} width={120} height={120} fill="url(#ht-navy)" opacity={0.6} />
+        </g>
+        {passenger && <g clipPath={`url(#${id}-win)`}>{passenger}</g>}
+        {/* carriage wall with the open window cut out */}
+        <Plate
+          d={`M-440,-280 L-36,-280 L-36,-86 L-440,-86 Z ${WIN.replace(/M([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+) L([-\d.]+),([-\d.]+) Z/, "M$1,$2 L$7,$8 L$5,$6 L$3,$4 Z")}`}
+          fill={ink.navy2}
+          w={w}
+          off={off}
+        />
+        <path d="M-120,-280 L-36,-280 L-36,-86 L-110,-86Z" fill="url(#ht-navy)" opacity={0.55} />
+        <path d="M-440,-122 L-36,-122 M-440,-110 L-36,-110" stroke={ink.mustard} strokeWidth={5} />
+        {/* closed windows */}
+        {[-392, -300, -96].map((wx) => (
+          <g key={wx}>
+            <Plate d={`M${wx - 34},-250 L${wx + 34},-250 L${wx + 34},-170 L${wx - 34},-170 Z`} fill={ink.paper} w={w * 0.8} off={off * 0.5} />
+            {!lod && <path d={`M${wx - 24},-178 L${wx + 6},-244 M${wx - 6},-176 L${wx + 22},-238`} stroke={ink.navy2} strokeWidth={5} opacity={0.35} />}
+          </g>
+        ))}
+        {/* open window frame + sill */}
+        <path d={WIN} fill="none" stroke={ink.outline} strokeWidth={w} />
+        <Plate d={`M${TRAIN_WINDOW.cx - TRAIN_WINDOW.w / 2 - 8},${TRAIN_WINDOW.sill} L${TRAIN_WINDOW.cx + TRAIN_WINDOW.w / 2 + 8},${TRAIN_WINDOW.sill} L${TRAIN_WINDOW.cx + TRAIN_WINDOW.w / 2 + 8},${TRAIN_WINDOW.sill + 12} L${TRAIN_WINDOW.cx - TRAIN_WINDOW.w / 2 - 8},${TRAIN_WINDOW.sill + 12} Z`} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+        {/* roof */}
+        <Plate d="M-452,-276 Q-446,-306 -400,-308 L-76,-308 Q-30,-306 -24,-276 Z" fill={ink.navy} w={w} off={off} />
+        {/* doors */}
+        {!lod && <path d="M-440,-268 L-440,-96 M-36,-268 L-36,-96" stroke={ink.outline} strokeWidth={w * 0.5} />}
+        {/* underframe + bogies */}
+        <Plate d="M-430,-86 L-46,-86 L-46,-66 L-430,-66 Z" fill={ink.outline} w={w * 0.6} off={0} />
+        {wheel(-382, 30, "c1", 6)}
+        {wheel(-312, 30, "c2", 6)}
+        {wheel(-164, 30, "c3", 6)}
+        {wheel(-94, 30, "c4", 6)}
+        {/* coupling */}
+        <path d="M-46,-78 L-10,-78" stroke={ink.outline} strokeWidth={w * 1.4} strokeLinecap="round" />
+
+        {/* ---------- locomotive ---------- */}
+        {/* cab */}
+        <Plate d="M-14,-300 L112,-300 L112,-90 L-14,-90 Z" fill={ink.brick} w={w} off={off} />
+        <path d="M70,-300 L112,-300 L112,-90 L78,-90Z" fill="url(#ht-navy)" opacity={0.45} />
+        <Plate d="M14,-276 L84,-276 L84,-206 L14,-206 Z" fill={ink.paper} w={w * 0.8} off={off * 0.5} />
+        {!lod && <path d="M24,-212 L52,-270 M44,-210 L70,-266" stroke={ink.navy2} strokeWidth={5} opacity={0.35} />}
+        <Plate d="M-28,-298 Q-24,-318 0,-318 L110,-318 Q126,-318 126,-298 Z" fill={ink.navy} w={w} off={off} />
+        {/* boiler */}
+        <Plate d="M112,-232 L356,-232 L356,-100 L112,-100 Z" fill={ink.navy} w={w} off={off} />
+        <path d="M112,-132 L356,-132 L356,-100 L112,-100Z" fill={ink.outline} opacity={0.3} />
+        {!lod && <path d="M120,-216 L346,-216" stroke={ink.paper} strokeWidth={4} opacity={0.3} strokeLinecap="round" />}
+        {[170, 236, 302].map((bx) => (
+          <path key={bx} d={`M${bx},-232 L${bx},-100`} stroke={ink.mustard} strokeWidth={7} />
+        ))}
+        {/* smokebox */}
+        <Plate d="M352,-240 L398,-240 Q406,-170 398,-96 L352,-96 Z" fill={ink.outline} w={w * 0.7} off={0} />
+        {!lod && [-216, -188, -160, -132].map((ry) => <circle key={ry} cx={392} cy={ry} r={2.6} fill={ink.paper} opacity={0.5} />)}
+        {/* funnel */}
+        <Plate d="M346,-240 L340,-298 L326,-318 L392,-318 L378,-298 L372,-240 Z" fill={ink.outline} w={w * 0.7} off={0} />
+        <path d="M341,-292 L377,-292" stroke={ink.brick} strokeWidth={8} />
+        {/* domes */}
+        <Plate d="M212,-230 Q212,-266 236,-268 Q260,-266 260,-230 Z" fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
+        <Plate d="M276,-230 Q278,-252 290,-252 Q302,-252 304,-230 Z" fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
+        <path d="M150,-232 L150,-258" stroke={ink.outline} strokeWidth={w * 1.1} strokeLinecap="round" />
+        <circle cx={150} cy={-262} r={6} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.5} />
+        {/* headlamp */}
+        <Plate d="M392,-266 L414,-266 L414,-242 L392,-242 Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+        {/* running board, buffer beam, buffers */}
+        <Plate d="M-14,-100 L420,-100 L420,-80 L-14,-80 Z" fill={ink.outline} w={w * 0.6} off={0} />
+        <Plate d="M404,-112 L432,-112 L432,-70 L404,-70 Z" fill={ink.brick} w={w * 0.7} off={off * 0.4} />
+        <path d="M432,-100 L448,-100 M432,-82 L448,-82" stroke={ink.outline} strokeWidth={w * 1.3} strokeLinecap="round" />
+        {/* wheels */}
+        {wheel(408, 26, "lead", 6)}
+        {drivers.map((dx, i) => wheel(dx, DR, `d${i}`))}
+        {/* coupling rod and crank pins */}
+        <path d={`M${fmt(p0[0])},${fmt(p0[1])} L${fmt(p2[0])},${fmt(p2[1])}`} stroke={ink.outline} strokeWidth={10 + w} strokeLinecap="round" />
+        <path d={`M${fmt(p0[0])},${fmt(p0[1])} L${fmt(p2[0])},${fmt(p2[1])}`} stroke={ink.paper} strokeWidth={8} strokeLinecap="round" />
+        {drivers.map((dx) => {
+          const [a, b] = pin(dx);
+          return <circle key={dx} cx={fmt(a)} cy={fmt(b)} r={5} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} />;
+        })}
+      </g>
+    </ParentScale.Provider>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep02/snap/base1/src/kit/figures/human.tsx src/kit/figures/human.tsx
--- docs/superpowers/sdd-ep02/snap/base1/src/kit/figures/human.tsx	1970-01-01 08:00:00
+++ src/kit/figures/human.tsx	2026-12-07 12:02:32
@@ -0,0 +1,195 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, Limb, Plate, Pt } from "./shared";
+
+/**
+ * Drawing helpers shared by the Ep 2 human figures (Gentleman, Lady, Gendarme).
+ * Built on top of shared.tsx; nothing here is used by the Ep 1 figures.
+ */
+
+export const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
+export const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
+const angleOf = (a: Pt, b: Pt) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
+
+export type HandShape = "fist" | "point" | "open" | "up" | "cup" | "grip";
+
+/** A hand in hand-local units (+x = along the forearm), drawn at `at`, rotated `deg`. */
+export const Hand: React.FC<{ at: Pt; deg: number; shape: HandShape; w: number; off: number; r?: number; color?: string }> = ({
+  at,
+  deg,
+  shape,
+  w,
+  off,
+  r = 12.5,
+  color = ink.skin,
+}) => {
+  const finger = (a: number, len: number, fw = 7.5) => {
+    const rad = (a * Math.PI) / 180;
+    const s = r * 0.55;
+    return (
+      <Limb
+        key={a}
+        d={`M${fmt(Math.cos(rad) * s)},${fmt(Math.sin(rad) * s)} L${fmt(Math.cos(rad) * (s + len))},${fmt(Math.sin(rad) * (s + len))}`}
+        width={fw}
+        color={color}
+        w={w * 0.8}
+        off={off * 0.3}
+      />
+    );
+  };
+  return (
+    <g transform={`translate(${fmt(at[0])},${fmt(at[1])}) rotate(${fmt(deg)})`}>
+      {shape === "open" && [-46, -18, 10, 38].map((a) => finger(a, 13))}
+      {shape === "open" && finger(96, 9)}
+      {shape === "point" && finger(0, 17)}
+      {shape === "up" && finger(0, 19, 8)}
+      <circle cx={0} cy={0} r={r} fill={color} stroke={ink.outline} strokeWidth={w} />
+      {shape === "cup" && (
+        <path d={`M${r * 0.2},${-r * 0.8} Q${r * 1.1},0 ${r * 0.2},${r * 0.8}`} stroke={ink.outline} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" />
+      )}
+      {(shape === "grip" || shape === "fist") && (
+        <path d={`M${r * 0.3},${-r * 0.6} L${r * 0.3},${r * 0.6}`} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinecap="round" opacity={0.7} />
+      )}
+    </g>
+  );
+};
+
+export type ArmSpec = { elbow: Pt; hand: Pt; shape?: HandShape; handDeg?: number };
+
+/** Sleeve (shoulder → elbow → wrist), a shirt cuff, then the hand. */
+export const Arm: React.FC<{
+  sh: Pt;
+  a: ArmSpec;
+  width: number;
+  color: string;
+  w: number;
+  off: number;
+  ht?: string;
+  cuff?: string | null;
+  /** Forearm in a second colour (e.g. bare skin below a short sleeve). */
+  forearm?: string;
+  handR?: number;
+}> = ({ sh, a, width, color, w, off, ht, cuff = ink.paper, forearm, handR }) => {
+  const wrist = lerp(a.elbow, a.hand, 0.72);
+  const cuffEnd = lerp(a.elbow, a.hand, 0.84);
+  const deg = a.handDeg ?? angleOf(a.elbow, a.hand);
+  return (
+    <g>
+      {forearm ? (
+        <>
+          <Limb d={`M${fmt(a.elbow[0])},${fmt(a.elbow[1])} L${fmt(cuffEnd[0])},${fmt(cuffEnd[1])}`} width={width * 0.62} color={forearm} w={w} off={off} />
+          <Limb d={`M${fmt(sh[0])},${fmt(sh[1])} L${fmt(a.elbow[0])},${fmt(a.elbow[1])}`} width={width} color={color} w={w} off={off} ht={ht} htOpacity={0.4} />
+        </>
+      ) : (
+        <>
+          <Limb
+            d={`M${fmt(sh[0])},${fmt(sh[1])} L${fmt(a.elbow[0])},${fmt(a.elbow[1])} L${fmt(wrist[0])},${fmt(wrist[1])}`}
+            width={width}
+            color={color}
+            w={w}
+            off={off}
+            ht={ht}
+            htOpacity={0.4}
+          />
+          {cuff && (
+            <Limb d={`M${fmt(wrist[0])},${fmt(wrist[1])} L${fmt(cuffEnd[0])},${fmt(cuffEnd[1])}`} width={width * 0.78} color={cuff} w={w * 0.8} off={off * 0.5} />
+          )}
+        </>
+      )}
+      <Hand at={a.hand} deg={deg} shape={a.shape ?? "fist"} w={w} off={off} r={handR} />
+    </g>
+  );
+};
+
+export type LegSpec = { hip: Pt; knee: Pt; foot: Pt; toe?: 1 | -1 };
+export type ShoeKind = "spat" | "oxford" | "tbar" | "boot";
+
+/** A shoe on the ground point `f`, toe pointing `t` (+1 right, -1 left). */
+export const Shoe: React.FC<{ f: Pt; t: number; kind: ShoeKind; w: number; off: number; small?: boolean }> = ({ f, t, kind, w, off, small }) => {
+  const [fx, fy] = f;
+  const k = small ? 0.72 : 1;
+  const L = 24 * k;
+  const B = 13 * k;
+  const H = (kind === "boot" ? 20 : 15) * k;
+  const shoe = `M${fx - t * B},${fy - H} L${fx + t * 8 * k},${fy - H} Q${fx + t * (L - 2)},${fy - H * 0.6} ${fx + t * L},${fy - 4} L${fx + t * L},${fy} L${fx - t * B},${fy} Z`;
+  return (
+    <g>
+      <Plate d={shoe} fill={ink.outline} w={w * 0.8} off={0} />
+      {kind === "spat" && (
+        <Plate d={`M${fx - t * (B + 1)},${fy - H - 2} L${fx + t * 9},${fy - H - 2} L${fx + t * 13},${fy - 7} L${fx - t * (B + 1)},${fy - 6} Z`} fill={ink.paper} w={w * 0.6} off={off * 0.4} />
+      )}
+      {kind === "tbar" && <path d={`M${fx - t * 4},${fy - H} L${fx + t * 2},${fy - 4}`} stroke={ink.skin} strokeWidth={3} />}
+      {kind !== "tbar" && <path d={`M${fx + t * 6},${fy - H + 3} Q${fx + t * 16},${fy - 9} ${fx + t * 20},${fy - 5}`} stroke={ink.paper} strokeWidth={2.2} fill="none" opacity={0.45} />}
+    </g>
+  );
+};
+
+/** Offset a polyline sideways by d (for trouser stripes / creases). */
+export const offsetLine = (p: Pt[], d: number) => {
+  const out: Pt[] = [];
+  for (let i = 0; i < p.length; i++) {
+    const a = p[Math.max(0, i - 1)];
+    const b = p[Math.min(p.length - 1, i + 1)];
+    const dx = b[0] - a[0];
+    const dy = b[1] - a[1];
+    const len = Math.hypot(dx, dy) || 1;
+    out.push([p[i][0] - (dy / len) * d, p[i][1] + (dx / len) * d]);
+  }
+  return out.map(([x, y], i) => `${i ? "L" : "M"}${fmt(x)},${fmt(y)}`).join(" ");
+};
+
+/** Trouser leg from hip to ankle with a shoe; `stripes` draws pinstripes down the leg. */
+export const Leg: React.FC<{
+  l: LegSpec;
+  width: number;
+  color: string;
+  w: number;
+  off: number;
+  shoe: ShoeKind;
+  ht?: string;
+  stripes?: boolean;
+  smallShoe?: boolean;
+}> = ({ l, width, color, w, off, shoe, ht, stripes, smallShoe }) => {
+  const t = l.toe ?? (l.hip[0] < 0 ? -1 : 1);
+  const ankle: Pt = [l.foot[0] - t * 2, l.foot[1] - 12];
+  const line: Pt[] = [l.hip, l.knee, ankle];
+  const d = line.map(([x, y], i) => `${i ? "L" : "M"}${fmt(x)},${fmt(y)}`).join(" ");
+  return (
+    <g>
+      <Limb d={d} width={width} color={color} w={w} off={off} ht={ht} htOpacity={0.35} />
+      {stripes && (
+        <g transform={`translate(${off * 0.6},${off * 0.4})`} stroke={ink.paper} strokeWidth={1.6} fill="none" opacity={0.5}>
+          {[-width * 0.3, 0, width * 0.3].map((o) => (
+            <path key={o} d={offsetLine(line, o)} />
+          ))}
+        </g>
+      )}
+      <Shoe f={l.foot} t={t} kind={shoe} w={w} off={off} small={smallShoe} />
+    </g>
+  );
+};
+
+/** Little curved motion strokes, e.g. behind a runner or around a waving hand. */
+export const Motion: React.FC<{ d: string; w: number }> = ({ d, w }) => (
+  <path d={d} stroke={ink.outline} strokeWidth={w * 0.7} fill="none" strokeLinecap="round" />
+);
+
+/** A four-point sparkle (wink glint). */
+export const Sparkle: React.FC<{ x: number; y: number; r: number; w: number }> = ({ x, y, r, w }) => (
+  <path
+    d={`M${x},${y - r} Q${x + r * 0.18},${y - r * 0.18} ${x + r},${y} Q${x + r * 0.18},${y + r * 0.18} ${x},${y + r} Q${x - r * 0.18},${y + r * 0.18} ${x - r},${y} Q${x - r * 0.18},${y - r * 0.18} ${x},${y - r}Z`}
+    fill={ink.mustard}
+    stroke={ink.outline}
+    strokeWidth={w * 0.5}
+    strokeLinejoin="round"
+  />
+);
+
+/** Inked line helper for faces. */
+export const useLn = (w: number) =>
+  React.useCallback(
+    (d: string, ww = 1, color: string = ink.outline) => (
+      <path d={d} stroke={color} strokeWidth={w * ww} fill="none" strokeLinecap="round" strokeLinejoin="round" />
+    ),
+    [w],
+  );
--- docs/superpowers/sdd-ep02/snap/base1/package.json	2026-12-07 11:57:12
+++ package.json	2026-12-07 12:06:54
@@ -9,6 +9,7 @@
     "typecheck": "tsc --noEmit",
     "still:kit": "remotion still src/index.ts KitSheet docs/screenshots/kit-sheet.png",
     "still:cast": "remotion still src/index.ts CastSheet docs/screenshots/cast-sheet.png",
+    "still:cast02": "remotion still src/index.ts CastSheetEp02 docs/screenshots/cast-sheet-ep02.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "render:ep01": "remotion render src/index.ts Ep01 out/ep01-great-emu-war.mp4 --codec=h264"
   },
