# Review package Task 2 (diff vs pre-task snapshot; no git)
diff --color -ruN docs/superpowers/sdd/snap/base2/src/CastSheet.tsx src/CastSheet.tsx
--- docs/superpowers/sdd/snap/base2/src/CastSheet.tsx	1970-01-01 08:00:00
+++ src/CastSheet.tsx	2026-12-07 10:34:41
@@ -0,0 +1,119 @@
+import React from "react";
+import { Paper } from "./kit/Paper";
+import { HalftoneDefs } from "./kit/Halftone";
+import { SafeAreaGuide } from "./kit/SafeAreaGuide";
+import { bodyFont, titleFont } from "./kit/fonts";
+import { ink } from "./kit/palette";
+import { Emu, EmuExpression, EmuPose } from "./kit/figures/Emu";
+import { Soldier, SoldierExpression, SoldierPose } from "./kit/figures/Soldier";
+import { Truck, TRUCK_BED } from "./kit/figures/Truck";
+import { LewisGun } from "./kit/figures/LewisGun";
+
+const EMUS: [EmuPose, EmuExpression][] = [
+  ["run", "smug"],
+  ["stand", "neutral"],
+  ["peck", "chewing"],
+  ["lookBack", "alert"],
+  ["heroic", "smug"],
+];
+
+const SOLDIERS: [SoldierPose, SoldierExpression, "slouch" | "peaked"][] = [
+  ["stand", "neutral", "slouch"],
+  ["salute", "proud", "peaked"],
+  ["panic", "shocked", "slouch"],
+  ["gunner", "gritted", "slouch"],
+  ["slump", "glum", "slouch"],
+  ["spin", "shocked", "slouch"],
+];
+
+const HERO_EMU = 0.82;
+const HERO_SOLDIER = 0.74;
+
+const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number }> = ({ x, y, children, size = 22 }) => (
+  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.5} fill={ink.outline}>
+    {children}
+  </text>
+);
+
+const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
+  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
+);
+
+/** Design-review sheet for every figure pose, at hero size and at 25% (phone-distance) size. */
+export const CastSheet: React.FC = () => {
+  const col = (i: number, n: number) => 80 + ((1000 - 80) * (i + 0.5)) / n;
+  return (
+    <Paper>
+      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
+        <HalftoneDefs />
+        <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
+          CAST SHEET
+        </text>
+        <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
+          WEIRD HISTORY · EP01
+        </text>
+
+        {/* Row 1: emu poses at hero scale */}
+        <Ground x0={50} x1={1030} y={500} />
+        {EMUS.map(([pose, ex], i) => (
+          <g key={pose}>
+            <Emu x={col(i, 5) - (pose === "peck" ? 50 : 0)} y={500} scale={HERO_EMU} facing="right" pose={pose} expression={ex} cycle={0.15} />
+            <Label x={col(i, 5)} y={536}>{`${pose.toUpperCase()} · ${ex}`}</Label>
+          </g>
+        ))}
+
+        {/* Row 2: the same poses at 25% */}
+        <Ground x0={50} x1={1030} y={660} />
+        {EMUS.map(([pose, ex], i) => (
+          <Emu key={pose} x={col(i, 5)} y={660} scale={HERO_EMU * 0.25} facing="right" pose={pose} expression={ex} cycle={0.15} />
+        ))}
+        <Label x={540} y={694} size={20}>
+          25% SCALE
+        </Label>
+
+        {/* Row 3: soldier poses */}
+        <Ground x0={50} x1={1030} y={1010} />
+        {SOLDIERS.map(([pose, ex, hat], i) => (
+          <g key={pose}>
+            <Soldier x={col(i, 6)} y={1010} scale={HERO_SOLDIER} facing="right" pose={pose} expression={ex} hat={hat} />
+            <Label x={col(i, 6)} y={1044} size={20}>{`${pose.toUpperCase()}`}</Label>
+            <Label x={col(i, 6)} y={1066} size={18}>{ex}</Label>
+          </g>
+        ))}
+
+        {/* Row 4: the truck at bounce 0 and 0.5, plus the gun alone */}
+        <Ground x0={50} x1={620} y={1400} />
+        <Truck
+          x={330}
+          y={1400}
+          scale={0.66}
+          facing="right"
+          bounce={0}
+          withGun
+          crew={<Soldier x={TRUCK_BED.gunnerX} y={TRUCK_BED.floorY} scale={0.62} facing="left" pose="gunner" expression="gritted" />}
+        />
+        <Label x={330} y={1436}>TRUCK · BOUNCE 0</Label>
+        <Ground x0={50} x1={620} y={1800} />
+        <Truck
+          x={330}
+          y={1800}
+          scale={0.66}
+          facing="right"
+          bounce={0.5}
+          withGun
+          crew={<Soldier x={TRUCK_BED.gunnerX} y={TRUCK_BED.floorY} scale={0.62} facing="left" pose="panic" expression="shocked" />}
+        />
+        <Label x={330} y={1836}>TRUCK · BOUNCE 0.5</Label>
+        <Ground x0={680} x1={1030} y={1400} />
+        <LewisGun x={840} y={1400} scale={0.9} angleDeg={12} />
+        <Label x={840} y={1436}>LEWIS GUN · 12°</Label>
+        <Ground x0={680} x1={1030} y={1800} />
+        <LewisGun x={850} y={1800} scale={0.9 * 0.25 * 2} angleDeg={168} />
+        <Emu x={960} y={1800} scale={0.3} facing="left" pose="run" expression="smug" cycle={0.6} />
+        <Soldier x={720} y={1800} scale={0.3} facing="right" pose="panic" expression="shocked" />
+        <Label x={850} y={1836} size={20}>SMALL MIX · 30%</Label>
+      </svg>
+      <SafeAreaGuide />
+    </Paper>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base2/src/Root.tsx src/Root.tsx
--- docs/superpowers/sdd/snap/base2/src/Root.tsx	2026-12-07 10:20:57
+++ src/Root.tsx	2026-12-07 10:29:09
@@ -2,12 +2,14 @@
 import { Still } from "remotion";
 import StylePoster from "./styles/StylePoster";
 import { KitSheet } from "./KitSheet";
+import { CastSheet } from "./CastSheet";
 
 export const RemotionRoot: React.FC = () => {
   return (
     <>
       <Still id="StylePoster" component={StylePoster} width={1080} height={1920} />
       <Still id="KitSheet" component={KitSheet} width={1080} height={1920} />
+      <Still id="CastSheet" component={CastSheet} width={1080} height={1920} />
     </>
   );
 };
diff --color -ruN docs/superpowers/sdd/snap/base2/src/kit/figures/Emu.tsx src/kit/figures/Emu.tsx
--- docs/superpowers/sdd/snap/base2/src/kit/figures/Emu.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Emu.tsx	2026-12-07 10:34:24
@@ -0,0 +1,434 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, offFor, Plate, Pt, pts, rot, strokeFor, useFigureId, useScreenScale } from "./shared";
+
+export type EmuPose = "run" | "stand" | "peck" | "lookBack" | "heroic";
+export type EmuExpression = "neutral" | "smug" | "alert" | "chewing";
+
+export type EmuProps = {
+  /** Foot centre (ground point between the feet), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = hero size, about 345 px tall and 230 px long. */
+  scale?: number;
+  facing?: "left" | "right";
+  pose?: EmuPose;
+  expression?: EmuExpression;
+  /** 0..1 loop phase for the run cycle, bob and chewing. Animate as (frame / 12) % 1. */
+  cycle?: number;
+};
+
+// Leg segment lengths (hip -> backward-bending joint -> foot).
+const L1 = 110;
+const L2 = 104;
+/** The feather mop is drawn at this size relative to its path coordinates. */
+const BODY_S = 0.9;
+/** Head drawn slightly over life size so the face reads at phone size. */
+const HEAD_S = 1.4;
+
+/** Two-bone IK. The joint always bends backwards (towards -x), like an emu's ankle. */
+const legJoint = (hip: Pt, foot: Pt): Pt => {
+  const dx = foot[0] - hip[0];
+  const dy = foot[1] - hip[1];
+  let d = Math.hypot(dx, dy);
+  const max = L1 + L2 - 0.5;
+  const ux = dx / d;
+  const uy = dy / d;
+  if (d > max) d = max;
+  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
+  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
+  const px = hip[0] + ux * a;
+  const py = hip[1] + uy * a;
+  const c1: Pt = [px - uy * h, py + ux * h];
+  const c2: Pt = [px + uy * h, py - ux * h];
+  return c1[0] < c2[0] ? c1 : c2;
+};
+
+type Foot = { p: Pt; toe: number };
+
+type PoseSpec = {
+  hip: Pt;
+  tilt: number; // body rotation about the hip, + = nose down
+  near: Foot;
+  far: Foot;
+  head: Pt;
+  headRot: number;
+  headBack?: boolean; // head turned to look behind
+  c1: Pt; // neck bezier controls, offsets from neck base / head
+  c2: Pt;
+  sway: number; // how far the feather fringe swings back
+};
+
+const runFoot = (p: number): Foot => {
+  if (p < 0.55) {
+    const u = p / 0.55;
+    return { p: [74 - 156 * u, 0], toe: 0 };
+  }
+  const u = (p - 0.55) / 0.45;
+  return { p: [-82 + 156 * (0.5 - 0.5 * Math.cos(Math.PI * u)), -70 * Math.sin(Math.PI * u)], toe: 55 * Math.sin(Math.PI * u) };
+};
+
+const poseSpec = (pose: EmuPose, cycle: number): PoseSpec => {
+  const c = ((cycle % 1) + 1) % 1;
+  switch (pose) {
+    case "run": {
+      const bob = -7 * Math.cos(4 * Math.PI * c);
+      return {
+        hip: [0, -180 + bob],
+        tilt: 12,
+        near: runFoot(c),
+        far: runFoot((c + 0.5) % 1),
+        head: [124, -330 + bob * 1.4],
+        headRot: 4,
+        c1: [10, -34],
+        c2: [-26, 18],
+        sway: 14 + 4 * Math.sin(2 * Math.PI * c),
+      };
+    }
+    case "peck": {
+      const dip = 6 * Math.sin(2 * Math.PI * c);
+      return {
+        hip: [-16, -150],
+        tilt: 38,
+        near: { p: [14, 0], toe: 0 },
+        far: { p: [-40, 0], toe: 0 },
+        head: [128, -38 + dip],
+        headRot: 62,
+        c1: [34, 4],
+        c2: [-2, -56],
+        sway: 2,
+      };
+    }
+    case "lookBack":
+      return {
+        hip: [0, -188],
+        tilt: -3,
+        near: { p: [24, 0], toe: 0 },
+        far: { p: [-26, 0], toe: 0 },
+        head: [18, -372],
+        headRot: -6,
+        headBack: true,
+        c1: [18, -50],
+        c2: [34, 4],
+        sway: 3,
+      };
+    case "heroic":
+      return {
+        hip: [0, -196],
+        tilt: -14,
+        near: { p: [52, 0], toe: -6 },
+        far: { p: [-48, 0], toe: 0 },
+        head: [76, -382],
+        headRot: -14,
+        c1: [2, -46],
+        c2: [-6, 34],
+        sway: 0,
+      };
+    case "stand":
+    default:
+      return {
+        hip: [0, -188],
+        tilt: -2,
+        near: { p: [22, 0], toe: 0 },
+        far: { p: [-28, 0], toe: 0 },
+        head: [82, -366],
+        headRot: 0,
+        c1: [4, -40],
+        c2: [-18, 28],
+        sway: 3,
+      };
+  }
+};
+
+// ---- body: the shaggy, drooping feather mop (body-local, hip at origin) ---------
+const bodyPath = (sway: number) => {
+  // top dome, chest to rump
+  let d = "M60,-34 C74,-62 66,-96 40,-108 C10,-124 -52,-122 -84,-94 C-108,-72 -114,-34 -104,-4";
+  // hanging fringe of hair-like locks, rump to chest
+  const n = 8;
+  const x0 = -104;
+  const x1 = 60;
+  for (let i = 0; i < n; i++) {
+    const a = x0 + ((x1 - x0) * i) / n;
+    const b = x0 + ((x1 - x0) * (i + 1)) / n;
+    const k = i / (n - 1); // 0 rump .. 1 chest
+    const tipY = 40 - 26 * k + (i % 2 ? 4 : 0);
+    const notchY = 8 - 14 * k;
+    const tipX = (a + b) / 2 - 7 - sway * (1 - k * 0.5);
+    d += ` Q${fmt(a + 2 - sway * 0.3)},${fmt(tipY * 0.7)} ${fmt(tipX)},${fmt(tipY)}`;
+    d += ` Q${fmt(b - 6)},${fmt(tipY * 0.45)} ${fmt(b)},${fmt(i === n - 1 ? -34 : notchY)}`;
+  }
+  return d + "Z";
+};
+
+// Hair strands inside the mop, drooping down and back (the double plumes).
+const STRANDS: [number, number, number][] = [
+  [28, -98, 40],
+  [-4, -110, 62],
+  [-36, -108, 74],
+  [-66, -94, 70],
+  [-90, -70, 56],
+  [36, -62, 34],
+  [10, -74, 58],
+  [-20, -70, 72],
+  [-52, -58, 66],
+];
+
+// ---- head (head-local: eye area at origin, facing right) -----------------------
+const HEAD =
+  "M15,-10 C8,-19 -6,-21 -14,-16 L-12,-25 L-19,-17 L-24,-24 L-24,-12 C-27,-4 -24,8 -14,13 C-4,17 8,14 15,9Z";
+
+const Head: React.FC<{ expression: EmuExpression; w: number; off: number; cycle: number; lod: boolean }> = ({
+  expression,
+  w,
+  off,
+  cycle,
+  lod,
+}) => {
+  const chew = expression === "chewing" ? 0.5 + 0.5 * Math.sin(4 * Math.PI * cycle) : 0;
+  const open = chew * 14;
+  const eyeR = expression === "alert" ? 9 : 7.5;
+  return (
+    <g>
+      {/* lower mandible (opens when chewing) */}
+      <g transform={`rotate(${open} 12 2)`}>
+        <Plate d="M10,1 L38,1 Q30,7 12,9Z" fill={ink.paper} ht="ht-navy" htOpacity={0.9} w={w * 1.2} off={off} />
+      </g>
+      {expression === "chewing" && (
+        <g transform={`rotate(${open * 0.5} 12 2)`}>
+          <path d="M18,3 L60,-14" stroke={ink.outline} strokeWidth={w * 1.2 + 5} strokeLinecap="round" />
+          <path d="M18,3 L60,-14" stroke={ink.mustard} strokeWidth={5} strokeLinecap="round" />
+          <Plate d="M52,-12 L64,-26 L70,-16 Z" fill={ink.mustard} w={w * 1.1} off={off * 0.5} />
+        </g>
+      )}
+      <Plate d={HEAD} fill={ink.khaki} ht="ht-navy" htOpacity={0.95} w={w * 1.6} off={off} />
+      {/* bare bluish face skin around the eye */}
+      <path d={ell(3, -1, 11, 9)} fill={ink.paper} />
+      <path d={ell(3, -1, 11, 9)} fill="url(#ht-navy)" opacity={0.45} />
+      {/* upper beak: short, broad, flat */}
+      <Plate d="M11,-8 Q26,-8 40,-1 Q34,2 11,2Z" fill={ink.paper} ht="ht-navy" htOpacity={0.9} w={w * 1.2} off={off} />
+      {!lod && <path d="M30,-4.5 L33,-4" stroke={ink.outline} strokeWidth={w * 0.5} strokeLinecap="round" />}
+      {/* eye */}
+      {expression === "chewing" ? (
+        <path d="M-3,-1 Q4,-8 11,-1" stroke={ink.outline} strokeWidth={w * 0.9} fill="none" strokeLinecap="round" />
+      ) : (
+        <>
+          <circle cx={4} cy={-2} r={eyeR} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.7} />
+          <circle cx={6} cy={-2} r={expression === "alert" ? 2.6 : 3.4} fill={ink.outline} />
+          {!lod && <circle cx={7.2} cy={-3.6} r={1.2} fill={ink.paper} />}
+        </>
+      )}
+      {expression === "smug" && (
+        <>
+          {/* heavy half lid */}
+          <path d={`M${4 - eyeR - 1},-2 A${eyeR + 1},${eyeR + 1} 0 0,1 ${4 + eyeR + 1},-2Z`} fill={ink.khaki} />
+          <path d={`M${4 - eyeR - 1},-2 A${eyeR + 1},${eyeR + 1} 0 0,1 ${4 + eyeR + 1},-2Z`} fill="url(#ht-navy)" opacity={0.95} />
+          <path d={`M${4 - eyeR - 2},-2 L${4 + eyeR + 2},-2`} stroke={ink.outline} strokeWidth={w * 0.9} strokeLinecap="round" />
+          {/* smirk at the gape */}
+          <path d="M12,3 Q17,5 21,0" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" />
+        </>
+      )}
+      {/* brow: the attitude */}
+      {expression === "alert" && (
+        <path d="M-6,-14 Q4,-22 15,-14" stroke={ink.outline} strokeWidth={w * 1.1} fill="none" strokeLinecap="round" />
+      )}
+      {expression === "neutral" && (
+        <path d="M-6,-11 L15,-8" stroke={ink.outline} strokeWidth={w * 1.1} fill="none" strokeLinecap="round" />
+      )}
+      {expression === "smug" && (
+        <path d="M-7,-8 Q3,-13 15,-7" stroke={ink.outline} strokeWidth={w * 1.1} fill="none" strokeLinecap="round" />
+      )}
+      {expression === "chewing" && (
+        <path d="M-5,-12 Q4,-15 13,-11" stroke={ink.outline} strokeWidth={w * 0.9} fill="none" strokeLinecap="round" />
+      )}
+    </g>
+  );
+};
+
+// ---- neck: thick at the body, tapering, dark feathers low, blue skin at the throat --
+const bez = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
+  const u = 1 - t;
+  return [
+    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
+    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
+  ];
+};
+
+const neckGeometry = (b: Pt, c1: Pt, c2: Pt, h: Pt, wb: number, wh: number) => {
+  const N = 18;
+  const front: Pt[] = [];
+  const back: Pt[] = [];
+  const at = (t: number) => {
+    const p = bez(b, c1, c2, h, t);
+    const q = bez(b, c1, c2, h, Math.min(1, t + 0.01));
+    const r = bez(b, c1, c2, h, Math.max(0, t - 0.01));
+    let tx = q[0] - r[0];
+    let ty = q[1] - r[1];
+    const l = Math.hypot(tx, ty) || 1;
+    tx /= l;
+    ty /= l;
+    // normal pointing "forward" (+x side when the neck rises)
+    // Raw normal: the throat side (forward when rising, underneath when pecking).
+    const nx = -ty;
+    const ny = tx;
+    const wd = (wb + (wh - wb) * Math.pow(t, 0.75)) / 2;
+    return { p, nx, ny, wd };
+  };
+  for (let i = 0; i <= N; i++) {
+    const t = i / N;
+    const { p, nx, ny, wd } = at(t);
+    // ragged feather tufts on the lower neck
+    const jag = t < 0.5 && i % 2 === 1 ? 5 * (1 - t * 1.6) : 0;
+    front.push([p[0] + nx * (wd + jag), p[1] + ny * (wd + jag)]);
+    back.push([p[0] - nx * (wd + jag * 1.3), p[1] - ny * (wd + jag * 1.3)]);
+  }
+  const outline = `M${pts(front)} L${pts([...back].reverse())}Z`;
+  // Dark feathered region: whole back edge up to t=.85, front edge up to t=.42, jagged boundary between.
+  const fi = Math.round(0.42 * N);
+  const bi = Math.round(0.85 * N);
+  const boundary: Pt[] = [];
+  const K = 6;
+  for (let k = 0; k <= K; k++) {
+    const s = k / K;
+    const t = 0.42 + 0.43 * s;
+    const { p, nx, ny, wd } = at(t);
+    const side = 1 - 2 * s;
+    const zig = k % 2 === 1 ? 10 : 0;
+    const tx = -ny;
+    const ty = nx; // tangent-ish (sign irrelevant for a zigzag)
+    boundary.push([p[0] + nx * wd * side + tx * zig, p[1] + ny * wd * side + ty * zig]);
+  }
+  const dark = `M${pts(front.slice(0, fi + 1))} L${pts(boundary)} L${pts(back.slice(0, bi + 1).reverse())}Z`;
+  return { outline, dark };
+};
+
+/** The emu: a rounded shaggy feather mop on two long, thick, backward-bending legs. */
+export const Emu: React.FC<EmuProps> = ({
+  x,
+  y,
+  scale = 1,
+  facing = "right",
+  pose = "stand",
+  expression = "neutral",
+  cycle = 0,
+}) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45; // drop fine texture when small
+  const id = useFigureId("emu");
+  const sp = poseSpec(pose, cycle);
+  const dir = facing === "left" ? -1 : 1;
+
+  const toBody = (p: Pt): Pt => {
+    const r = rot(p, sp.tilt);
+    return [r[0] + sp.hip[0], r[1] + sp.hip[1]];
+  };
+  const neckBase = toBody([40 * BODY_S, -84 * BODY_S]);
+  const c1: Pt = [neckBase[0] + sp.c1[0], neckBase[1] + sp.c1[1]];
+  const c2: Pt = [sp.head[0] + sp.c2[0], sp.head[1] + sp.c2[1]];
+  const neck = neckGeometry(neckBase, c1, c2, sp.head, 58, 26);
+
+  const leg = (f: Foot, far: boolean, key: string) => {
+    const hip: Pt = [sp.hip[0] + (far ? -16 : 12), sp.hip[1] + 4];
+    const foot: Pt = [f.p[0], f.p[1] - 5];
+    const j = legJoint(hip, foot);
+    const thigh = `M${fmt(hip[0])},${fmt(hip[1])} L${fmt(j[0])},${fmt(j[1])}`;
+    // muscular drumstick at the top of the leg, tapering fast
+    const drum = `M${fmt(hip[0])},${fmt(hip[1])} L${fmt(hip[0] + (j[0] - hip[0]) * 0.38)},${fmt(hip[1] + (j[1] - hip[1]) * 0.38)}`;
+    const shank = `M${fmt(j[0])},${fmt(j[1])} L${fmt(foot[0])},${fmt(foot[1])}`;
+    const toes = [
+      [38, 2],
+      [28, 9],
+      [26, -6],
+    ].map(([tx, ty]) => rot([tx, ty], f.toe));
+    const toePath = toes.map(([tx, ty]) => `M${fmt(foot[0])},${fmt(foot[1])} l${fmt(tx)},${fmt(ty)}`).join(" ");
+    const D = 28; // drumstick width
+    const T = 14; // lower thigh width
+    const S = 11; // shank width
+    const layers = (stroke: string, add: number, op = 1) => (
+      <g opacity={op}>
+        <path d={drum} stroke={stroke} strokeWidth={D + add} strokeLinecap="round" />
+        <path d={thigh} stroke={stroke} strokeWidth={T + add} strokeLinecap="round" />
+        <path d={shank} stroke={stroke} strokeWidth={S + add} strokeLinecap="round" />
+        <path d={toePath} stroke={stroke} strokeWidth={6 + add} strokeLinecap="round" />
+        <circle cx={j[0]} cy={j[1]} r={(T + 4 + add) / 2} fill={stroke} />
+      </g>
+    );
+    return (
+      <g key={key}>
+        {layers(ink.outline, 2 * w)}
+        <g transform={`translate(${off * 0.6},${off * 0.4})`}>
+          {/* bare grey leg: paper + navy halftone; the far leg sits in shadow */}
+          {layers(ink.paper, 0)}
+          {layers(ink.navy2, 0, 0.3)}
+          {layers("url(#ht-navy)", 0, 0.7)}
+          {far && layers(ink.navy, 0, 0.5)}
+        </g>
+        {!lod &&
+          [0.3, 0.5, 0.7].map((t) => {
+            const px = j[0] + (foot[0] - j[0]) * t;
+            const py = j[1] + (foot[1] - j[1]) * t;
+            return <path key={t} d={`M${fmt(px - 5)},${fmt(py)} L${fmt(px + 5)},${fmt(py + 1)}`} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinecap="round" />;
+          })}
+      </g>
+    );
+  };
+
+  const body = bodyPath(sp.sway);
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <defs>
+        <clipPath id={`${id}-body`}>
+          <path d={body} />
+        </clipPath>
+      </defs>
+      {leg(sp.far, true, "far")}
+      {leg(sp.near, false, "near")}
+      {/* neck behind the mop's front feathers */}
+      <g>
+        <g transform={`translate(${off},${off * 0.7})`}>
+          <path d={neck.outline} fill={ink.paper} />
+          <path d={neck.outline} fill="url(#ht-navy)" opacity={0.85} />
+          <path d={neck.dark} fill={ink.khaki} />
+          <path d={neck.dark} fill={ink.navy} opacity={0.35} />
+          <path d={neck.dark} fill="url(#ht-navy)" opacity={0.95} />
+        </g>
+        <path d={neck.outline} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+      </g>
+      <g transform={`translate(${sp.hip[0]},${sp.hip[1]}) rotate(${sp.tilt}) scale(${BODY_S})`}>
+        <g transform={`translate(${off},${off * 0.7})`}>
+          <path d={body} fill={ink.khaki} />
+          <path d={body} fill="url(#ht-brick)" opacity={0.45} />
+          <g clipPath={`url(#${id}-body)`}>
+            <path d="M-130,-30 Q-20,-6 90,-44 L90,60 L-130,60Z" fill="url(#ht-navy)" opacity={0.9} />
+          </g>
+        </g>
+        {!lod &&
+          STRANDS.map(([sx, sy, len], i) => (
+            <path
+              key={i}
+              d={`M${sx},${sy} c${-2},${fmt(len * 0.3)} ${fmt(-2 - sp.sway * 0.4)},${fmt(len * 0.65)} ${fmt(-11 - sp.sway * 0.6)},${len}`}
+              stroke={ink.outline}
+              strokeWidth={(w * 0.55) / BODY_S}
+              fill="none"
+              strokeLinecap="round"
+              opacity={0.6}
+            />
+          ))}
+        <path d={body} fill="none" stroke={ink.outline} strokeWidth={w / BODY_S} strokeLinejoin="round" />
+      </g>
+      <g
+        transform={`translate(${fmt(sp.head[0])},${fmt(sp.head[1])}) rotate(${sp.headRot}) scale(${sp.headBack ? -HEAD_S : HEAD_S},${HEAD_S})`}
+      >
+        <Head expression={expression} w={(w * 0.55) / HEAD_S} off={off / HEAD_S} cycle={cycle} lod={lod} />
+      </g>
+      {expression === "alert" && (
+        <g transform={`translate(${fmt(sp.head[0])},${fmt(sp.head[1] - 50)})`}>
+          <path d="M0,-6 L0,-26 M-18,0 L-30,-14 M18,0 L30,-14" stroke={ink.outline} strokeWidth={w * 0.9} strokeLinecap="round" />
+        </g>
+      )}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base2/src/kit/figures/LewisGun.tsx src/kit/figures/LewisGun.tsx
--- docs/superpowers/sdd/snap/base2/src/kit/figures/LewisGun.tsx	1970-01-01 08:00:00
+++ src/kit/figures/LewisGun.tsx	2026-12-07 10:28:11
@@ -0,0 +1,70 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, offFor, Plate, strokeFor, useScreenScale } from "./shared";
+
+export type LewisGunProps = {
+  /** Ground point under the tripod's centre, in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 340 px long, 190 px tall. */
+  scale?: number;
+  /**
+   * Barrel direction in degrees: 0 = pointing right, 90 = straight up, 180 = pointing left.
+   * Past vertical the gun is mirrored so the pan magazine always stays on top.
+   */
+  angleDeg?: number;
+};
+
+/** Pivot height of the gun above the ground (gun-local units). */
+export const LEWIS_PIVOT_H = 118;
+
+/** Lewis gun on a tripod: fat finned barrel jacket, flat pan magazine on top, wooden butt. */
+export const LewisGun: React.FC<LewisGunProps> = ({ x, y, scale = 1, angleDeg = 0 }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const a = ((angleDeg % 360) + 360) % 360;
+  const mirrored = a > 90 && a < 270;
+  const elev = mirrored ? 180 - a : a; // elevation in the un-mirrored drawing
+  const fins = [];
+  for (let fx = 14; fx <= 132; fx += 13) fins.push(`M${fx},-19 L${fx},15`);
+  const spokes = [];
+  for (let i = 0; i < 10; i++) {
+    const t = (i / 10) * Math.PI * 2;
+    spokes.push(`M${-46 + Math.cos(t) * 10},${-33 + Math.sin(t) * 3} L${-46 + Math.cos(t) * 40},${-33 + Math.sin(t) * 11}`);
+  }
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * (mirrored ? -1 : 1)},${scale})`}>
+      {/* tripod */}
+      <g strokeLinecap="round">
+        <path d={`M0,${-LEWIS_PIVOT_H} L-70,0 M0,${-LEWIS_PIVOT_H} L72,0 M0,${-LEWIS_PIVOT_H} L12,-10`} stroke={ink.outline} strokeWidth={9 + 2 * w} />
+        <path d={`M0,${-LEWIS_PIVOT_H} L-70,0 M0,${-LEWIS_PIVOT_H} L72,0 M0,${-LEWIS_PIVOT_H} L12,-10`} stroke={ink.navy2} strokeWidth={9} />
+        <path d="M-80,0 L-60,0 M62,0 L82,0 M4,-10 L20,-10" stroke={ink.outline} strokeWidth={w * 1.4} />
+      </g>
+      <Plate d={`M-14,${-LEWIS_PIVOT_H - 6} L14,${-LEWIS_PIVOT_H - 6} L18,${-LEWIS_PIVOT_H + 22} L-18,${-LEWIS_PIVOT_H + 22}Z`} fill={ink.brick} w={w} off={off} />
+      <g transform={`translate(0,${-LEWIS_PIVOT_H}) rotate(${-elev})`}>
+        {/* wooden butt stock */}
+        <Plate d="M-150,-6 L-86,-10 L-86,10 L-150,26 Q-158,10 -150,-6Z" fill={ink.khaki} w={w} off={off} />
+        {/* pistol grip + trigger guard */}
+        <Plate d="M-82,6 L-64,6 L-70,34 L-88,32Z" fill={ink.khaki} w={w * 0.9} off={off} />
+        <path d="M-64,8 Q-54,20 -66,22" stroke={ink.outline} strokeWidth={w * 0.7} fill="none" />
+        {/* receiver */}
+        <Plate d="M-90,-14 L0,-14 L0,12 L-90,12Z" fill={ink.navy2} w={w} off={off} />
+        {/* fat finned barrel jacket */}
+        <Plate d="M-2,-21 L136,-21 L136,17 L-2,17Z" fill={ink.navy2} ht="ht-navy" htOpacity={0.6} w={w} off={off} />
+        {!lod && <path d={fins.join(" ")} stroke={ink.outline} strokeWidth={w * 0.5} />}
+        {lod && <path d="M40,-19 L40,15 M80,-19 L80,15 M120,-19 L120,15" stroke={ink.outline} strokeWidth={w * 0.5} />}
+        <path d="M4,-15 L132,-15" stroke={ink.paper} strokeWidth={3.5} opacity={0.65} />
+        {/* jacket nose cone + muzzle */}
+        <Plate d="M134,-21 L170,-9 L170,5 L134,17Z" fill={ink.navy2} w={w} off={off} />
+        <Plate d="M168,-6 L192,-6 L192,2 L168,2Z" fill={ink.outline} w={w * 0.7} off={0} />
+        {/* pan magazine: flat drum on top */}
+        <Plate d="M-88,-33 L-4,-33 L-4,-24 Q-46,-12 -88,-24Z" fill={ink.khaki} ht="ht-navy" htOpacity={0.55} w={w} off={off} />
+        <Plate d={ell(-46, -33, 42, 12)} fill={ink.khaki} w={w} off={off} />
+        {!lod && <path d={spokes.join(" ")} stroke={ink.outline} strokeWidth={w * 0.4} />}
+        <path d={ell(-46, -33, 9, 3.4)} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
+      </g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base2/src/kit/figures/Soldier.tsx src/kit/figures/Soldier.tsx
--- docs/superpowers/sdd/snap/base2/src/kit/figures/Soldier.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Soldier.tsx	2026-12-07 10:33:12
@@ -0,0 +1,349 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+
+export type SoldierPose = "stand" | "salute" | "panic" | "gunner" | "slump" | "spin";
+export type SoldierExpression = "neutral" | "proud" | "shocked" | "gritted" | "glum";
+
+export type SoldierProps = {
+  /** Foot centre (ground point between the boots), in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = hero size, about 340 px tall. */
+  scale?: number;
+  /** Which way the action points (gunner arms, salute arm, pinned brim). Default "right". */
+  facing?: "left" | "right";
+  pose?: SoldierPose;
+  expression?: SoldierExpression;
+  /** "slouch" = digger slouch hat; "peaked" = staff officer's peaked cap (the Major). */
+  hat?: "slouch" | "peaked";
+};
+
+// Figure-local layout, feet at y=0. Front-facing, drawn for facing="right".
+const HIP: Pt = [0, -136];
+const SH_L: Pt = [-46, -212]; // viewer's left shoulder
+const SH_R: Pt = [46, -212];
+const HEAD: Pt = [0, -262];
+
+type LegSpec = { hip: Pt; knee: Pt; foot: Pt };
+type ArmSpec = { elbow: Pt; hand: Pt };
+type Spec = {
+  lean: number;
+  drop: number; // upper body drop (slump)
+  legL: LegSpec;
+  legR: LegSpec;
+  armL: ArmSpec; // viewer's left arm
+  armR: ArmSpec;
+  headRot: number;
+  headDy: number;
+  saluteOnTop?: boolean;
+  sweat?: boolean;
+  swirl?: boolean;
+};
+
+const leg = (hx: number, kx: number, fx: number, fy = 0, ky = -72): LegSpec => ({
+  hip: [hx, -138],
+  knee: [kx, ky],
+  foot: [fx, fy],
+});
+
+const spec = (pose: SoldierPose): Spec => {
+  switch (pose) {
+    case "salute":
+      return {
+        lean: 0,
+        drop: 0,
+        legL: leg(-18, -18, -14),
+        legR: leg(18, 18, 14),
+        armL: { elbow: [-108, -258], hand: [-50, -300] },
+        armR: { elbow: [58, -168], hand: [54, -128] },
+        headRot: -3,
+        headDy: 0,
+        saluteOnTop: true,
+      };
+    case "panic":
+      return {
+        lean: -3,
+        drop: 0,
+        legL: leg(-20, -48, -60),
+        legR: leg(20, 44, 66, -14, -78),
+        armL: { elbow: [-98, -262], hand: [-104, -328] },
+        armR: { elbow: [100, -262], hand: [110, -326] },
+        headRot: 4,
+        headDy: 0,
+        sweat: true,
+      };
+    case "gunner":
+      return {
+        lean: 6,
+        drop: 8,
+        legL: leg(-20, -38, -52),
+        legR: leg(20, 46, 50, 0, -66),
+        armL: { elbow: [-10, -150], hand: [70, -170] },
+        armR: { elbow: [84, -200], hand: [118, -178] },
+        headRot: 4,
+        headDy: 4,
+      };
+    case "slump":
+      return {
+        lean: 5,
+        drop: 18,
+        legL: leg(-18, -26, -20, 0, -66),
+        legR: leg(18, 26, 22, 0, -66),
+        armL: { elbow: [-46, -156], hand: [-34, -106] },
+        armR: { elbow: [46, -156], hand: [34, -106] },
+        headRot: 12,
+        headDy: 26,
+      };
+    case "spin":
+      return {
+        lean: -10,
+        drop: 0,
+        legL: leg(-18, -24, -12),
+        legR: leg(18, 64, 30, -60, -96),
+        armL: { elbow: [-96, -240], hand: [-128, -282] },
+        armR: { elbow: [92, -186], hand: [126, -154] },
+        headRot: -14,
+        headDy: 0,
+        swirl: true,
+      };
+    case "stand":
+    default:
+      return {
+        lean: 0,
+        drop: 0,
+        legL: leg(-18, -20, -18),
+        legR: leg(18, 20, 18),
+        armL: { elbow: [-58, -168], hand: [-56, -126] },
+        armR: { elbow: [58, -168], hand: [56, -126] },
+        headRot: 0,
+        headDy: 0,
+      };
+  }
+};
+
+// ---- face (head-local, centre at origin, radius 38) ------------------------
+const Face: React.FC<{ expression: SoldierExpression; w: number; mo: boolean; lod: boolean }> = ({ expression, w, mo, lod }) => {
+  const k = ink.outline;
+  const ln = (d: string, ww = 1) => (
+    <path d={d} stroke={k} strokeWidth={w * ww} fill="none" strokeLinecap="round" strokeLinejoin="round" />
+  );
+  return (
+    <g>
+      {!lod && (
+        <>
+          <circle cx={-23} cy={12} r={7} fill="url(#ht-brick)" />
+          <circle cx={23} cy={12} r={7} fill="url(#ht-brick)" />
+        </>
+      )}
+      {expression === "neutral" && (
+        <>
+          <circle cx={-13} cy={-4} r={4.6} fill={k} />
+          <circle cx={13} cy={-4} r={4.6} fill={k} />
+          {ln("M-21,-15 L-6,-15 M6,-15 L21,-15", 0.9)}
+          {!mo && ln("M-8,19 L8,19", 0.8)}
+        </>
+      )}
+      {expression === "proud" && (
+        <>
+          {ln("M-20,-2 Q-13,-11 -6,-2 M6,-2 Q13,-11 20,-2", 0.9)}
+          {ln("M-22,-17 Q-14,-22 -5,-18 M5,-18 Q14,-22 22,-17", 0.8)}
+          <path d="M-13,15 Q0,30 13,15Z" fill={ink.outline} />
+          <path d="M-9,17 Q0,21 9,17" stroke={ink.paper} strokeWidth={3} fill="none" />
+        </>
+      )}
+      {expression === "shocked" && (
+        <>
+          <circle cx={-13} cy={-5} r={10.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.75} />
+          <circle cx={13} cy={-5} r={10.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.75} />
+          <circle cx={-13} cy={-5} r={3.4} fill={k} />
+          <circle cx={13} cy={-5} r={3.4} fill={k} />
+          {ln("M-24,-24 Q-14,-32 -4,-24 M4,-24 Q14,-32 24,-24", 0.9)}
+          <path d={ell(0, 22, 9, 11)} fill={k} />
+          <path d="M-5,28 Q0,22 5,28 Q0,32 -5,28Z" fill={ink.brick} />
+        </>
+      )}
+      {expression === "gritted" && (
+        <>
+          <path d="M-20,-5 L-6,-5 Q-8,3 -14,3 Q-19,2 -20,-5Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
+          <path d="M6,-5 L20,-5 Q19,2 14,3 Q8,3 6,-5Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
+          <circle cx={-12} cy={-2} r={2.6} fill={k} />
+          <circle cx={12} cy={-2} r={2.6} fill={k} />
+          {ln("M-23,-16 L-5,-8 M5,-8 L23,-16", 1.1)}
+          <rect x={-14} y={13} width={28} height={11} rx={2} fill={ink.paper} stroke={k} strokeWidth={w * 0.7} />
+          {ln("M-14,18.5 L14,18.5 M-7,13 L-7,24 M0,13 L0,24 M7,13 L7,24", 0.4)}
+        </>
+      )}
+      {expression === "glum" && (
+        <>
+          <path d="M-20,-4 A7,7 0 0,0 -6,-4Z" fill={k} />
+          <path d="M6,-4 A7,7 0 0,0 20,-4Z" fill={k} />
+          {ln("M-21,-4 L-5,-4 M5,-4 L21,-4", 0.8)}
+          {ln("M-21,-12 L-6,-18 M6,-18 L21,-12", 0.9)}
+          {!mo && ln("M-9,22 Q0,14 9,22", 0.8)}
+        </>
+      )}
+      {/* nose */}
+      {ln("M-3,4 Q1,11 5,5", 0.7)}
+      {/* the Major's moustache */}
+      {mo && (
+        <path
+          d="M0,12 Q-10,8 -20,14 Q-24,20 -16,19 Q-8,18 0,16 Q8,18 16,19 Q24,20 20,14 Q10,8 0,12Z"
+          fill={ink.navy}
+          stroke={k}
+          strokeWidth={w * 0.6}
+        />
+      )}
+      {mo && expression === "glum" && ln("M-7,25 Q0,21 7,25", 0.7)}
+    </g>
+  );
+};
+
+// ---- hats (head-local) --------------------------------------------------------
+const SlouchHat: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
+  <g>
+    {/* crown */}
+    <Plate d="M-36,-22 Q-42,-70 -2,-74 Q38,-72 34,-22 Q0,-30 -36,-22Z" fill={ink.khaki} w={w} off={off} />
+    <path d="M-6,-72 Q-2,-56 -4,-34" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" />
+    <path d="M10,-70 Q34,-64 32,-26 Q18,-30 8,-30Z" fill="url(#ht-navy)" opacity={0.6} />
+    {/* puggaree band with folds */}
+    <Plate d="M-38,-40 Q0,-50 36,-40 L35,-24 Q0,-34 -37,-24Z" fill={ink.brick} w={w * 0.8} off={off * 0.6} />
+    {!lod && <path d="M-36,-34 Q0,-43 35,-34" stroke={ink.paper} strokeWidth={2.5} fill="none" opacity={0.75} />}
+    {/* wide brim, flat on the near side */}
+    <Plate d="M-82,-16 Q-74,-30 -30,-24 L30,-24 Q40,-24 46,-18 Q50,-6 20,-6 L-50,-6 Q-90,-4 -82,-16Z" fill={ink.khaki} w={w} off={off} />
+    <path d="M-80,-12 Q-40,-14 30,-12" stroke="url(#ht-navy)" strokeWidth={6} fill="none" opacity={0.6} />
+    {/* the other side pinned up against the crown */}
+    <Plate d="M20,-20 L48,-22 Q58,-24 58,-36 L58,-66 Q50,-76 38,-70 Q34,-46 20,-20Z" fill={ink.khaki} ht="ht-navy" htOpacity={0.35} w={w} off={off} />
+    <path d="M30,-25 L50,-27 Q52,-46 52,-64" stroke={ink.outline} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />
+    <circle cx={46} cy={-46} r={8.5} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.7} />
+    {!lod && (
+      <path d="M46,-52 L46,-56 M51,-50 L54,-53 M41,-50 L38,-53" stroke={ink.outline} strokeWidth={w * 0.35} strokeLinecap="round" />
+    )}
+  </g>
+);
+
+const PeakedCap: React.FC<{ w: number; off: number }> = ({ w, off }) => (
+  <g>
+    <Plate d="M-46,-50 Q-50,-74 0,-76 Q50,-74 46,-50 L38,-30 L-38,-30Z" fill={ink.khaki} w={w} off={off} />
+    <path d="M12,-74 Q46,-70 42,-46 L36,-32 L18,-32Z" fill="url(#ht-navy)" opacity={0.55} />
+    <Plate d="M-38,-44 L38,-44 L37,-26 L-37,-26Z" fill={ink.brick} w={w * 0.8} off={off * 0.6} />
+    <Plate d="M-40,-28 L40,-28 Q46,-14 0,-10 Q-46,-14 -40,-28Z" fill={ink.outline} w={w * 0.6} off={0} />
+    <path d="M-26,-22 Q0,-18 24,-22" stroke={ink.paper} strokeWidth={2.5} fill="none" opacity={0.5} />
+    <circle cx={0} cy={-36} r={8} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.7} />
+  </g>
+);
+
+/** A 1932 Australian soldier: slouch hat (or the Major's peaked cap), four-pocket tunic, puttees. */
+export const Soldier: React.FC<SoldierProps> = ({
+  x,
+  y,
+  scale = 1,
+  facing = "right",
+  pose = "stand",
+  expression = "neutral",
+  hat = "slouch",
+}) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const sp = spec(pose);
+  const dir = facing === "left" ? -1 : 1;
+  const major = hat === "peaked";
+
+  const drawLeg = (l: LegSpec, key: string) => {
+    const [hx, hy] = l.hip;
+    const [kx, ky] = l.knee;
+    const [fx, fy] = l.foot;
+    const side = hx < 0 ? -1 : 1;
+    // breeches: flared jodhpur thigh
+    const thigh = `M${hx - 20},${hy} L${hx + 20},${hy} Q${kx + 22 + side * 10},${(hy + ky) / 2} ${kx + 13},${ky} L${kx - 13},${ky} Q${kx - 22 + side * 10},${(hy + ky) / 2} ${hx - 20},${hy}Z`;
+    const ax = fx;
+    const ay = fy - 16;
+    const putt = `M${fmt(kx)},${fmt(ky)} L${fmt(ax)},${fmt(ay)}`;
+    const bands = [0.2, 0.4, 0.6, 0.8].map((t) => {
+      const px = kx + (ax - kx) * t;
+      const py = ky + (ay - ky) * t;
+      return `M${fmt(px - 10)},${fmt(py + 4)} L${fmt(px + 10)},${fmt(py - 4)}`;
+    });
+    const toe = facing === "left" ? -1 : 1;
+    const boot = `M${fx - 14},${fy - 20} L${fx + 12},${fy - 20} Q${fx + 14 + toe * side * 4 + side * 8},${fy - 12} ${fx + side * 22},${fy - 6} L${fx + side * 22},${fy} L${fx - side * 16},${fy} Z`;
+    return (
+      <g key={key}>
+        <Limb d={putt} width={24} color={ink.khaki} w={w} off={off} />
+        {!lod && <path d={bands.join(" ")} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinecap="round" />}
+        <Plate d={boot} fill={ink.outline} w={w * 0.8} off={0} />
+        <Plate d={thigh} fill={ink.khaki} w={w} off={off} />
+      </g>
+    );
+  };
+
+  const drawArm = (sh: Pt, a: ArmSpec, key: string) => {
+    const d = `M${sh[0]},${sh[1]} L${a.elbow[0]},${a.elbow[1]} L${a.hand[0]},${a.hand[1]}`;
+    return (
+      <g key={key}>
+        <Limb d={d} width={26} color={ink.khaki} w={w} off={off} />
+        <circle cx={a.hand[0]} cy={a.hand[1]} r={14} fill={ink.skin} stroke={ink.outline} strokeWidth={w} />
+      </g>
+    );
+  };
+
+  const torso = "M-44,-216 L44,-216 Q58,-196 54,-150 L58,-112 L-58,-112 L-54,-150 Q-58,-196 -44,-216Z";
+  const upper = `translate(0,${sp.drop}) rotate(${sp.lean} ${HIP[0]} ${HIP[1]})`;
+  const headT = `translate(${HEAD[0]},${HEAD[1] + sp.headDy}) rotate(${sp.headRot})`;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {drawLeg(sp.legL, "ll")}
+      {drawLeg(sp.legR, "lr")}
+      <g transform={upper}>
+        {/* tunic */}
+        <Plate d={torso} fill={ink.khaki} w={w} off={off} />
+        <path d="M24,-212 Q50,-196 50,-150 L56,-114 L30,-114Z" fill="url(#ht-navy)" opacity={0.45} />
+        {/* four pockets with flaps */}
+        <g stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" fill="none">
+          <path d="M-36,-190 L-10,-190 L-10,-166 L-36,-166Z M10,-190 L36,-190 L36,-166 L10,-166Z" />
+          <path d="M-38,-142 L-8,-142 L-8,-116 L-38,-116Z M8,-142 L38,-142 L38,-116 L8,-116Z" />
+        </g>
+        <path d="M-37,-190 L-9,-190 L-23,-182Z M9,-190 L37,-190 L23,-182Z M-39,-142 L-7,-142 L-23,-134Z M7,-142 L39,-142 L23,-134Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={w * 0.5} strokeLinejoin="round" />
+        {/* belt + buckle */}
+        <Plate d="M-56,-158 L56,-158 L56,-146 L-56,-146Z" fill={major ? ink.brick : ink.khaki} ht={major ? undefined : "ht-navy"} htOpacity={0.6} w={w * 0.8} off={off * 0.5} />
+        <rect x={-8} y={-160} width={16} height={16} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
+        {/* buttons */}
+        {!lod && [-200, -178, -132].map((by) => <circle key={by} cx={0} cy={by} r={3} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.35} />)}
+        {/* the Major's Sam Browne strap */}
+        {major && <path d="M40,-214 L-50,-152" stroke={ink.outline} strokeWidth={w * 1.2} strokeLinecap="round" />}
+        {/* collar */}
+        <Plate d="M-24,-218 L0,-198 L24,-218 L18,-228 L-18,-228Z" fill={ink.khaki} w={w * 0.8} off={off * 0.5} />
+        <circle cx={-14} cy={-214} r={3.6} fill={ink.mustard} />
+        <circle cx={14} cy={-214} r={3.6} fill={ink.mustard} />
+        {/* arms (salute arm drawn over the head) */}
+        {!sp.saluteOnTop && drawArm(SH_L, sp.armL, "al")}
+        {drawArm(SH_R, sp.armR, "ar")}
+        {/* head */}
+        <g transform={headT}>
+          <Plate d={ell(-37, 4, 7, 10)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
+          <Plate d={ell(37, 4, 7, 10)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
+          <Plate d={ell(0, 2, 38, 40)} fill={ink.skin} w={w} off={off} />
+          <Face expression={expression} w={w} mo={major} lod={lod} />
+          <g transform="translate(0,-6)">{major ? <PeakedCap w={w} off={off} /> : <SlouchHat w={w} off={off} lod={lod} />}</g>
+          {sp.sweat && (
+            <path
+              d="M54,-4 Q60,-20 66,-4 Q60,4 54,-4Z M-60,8 Q-54,-8 -48,8 Q-54,16 -60,8Z"
+              fill={ink.navy2}
+              stroke={ink.outline}
+              strokeWidth={w * 0.6}
+            />
+          )}
+        </g>
+        {sp.saluteOnTop && drawArm(SH_L, sp.armL, "al")}
+        {sp.swirl && (
+          <g stroke={ink.outline} strokeWidth={w * 0.8} fill="none" strokeLinecap="round">
+            <path d="M-70,-368 A76,18 0 0,1 76,-362" />
+            <path d="M84,-366 l12,-8 M-78,-366 l-10,6" />
+          </g>
+        )}
+      </g>
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base2/src/kit/figures/Truck.tsx src/kit/figures/Truck.tsx
--- docs/superpowers/sdd/snap/base2/src/kit/figures/Truck.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Truck.tsx	2026-12-07 10:33:12
@@ -0,0 +1,135 @@
+import React from "react";
+import { ink } from "../palette";
+import { LewisGun } from "./LewisGun";
+import { Soldier } from "./Soldier";
+import { ell, offFor, ParentScale, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
+
+export type TruckProps = {
+  /** Ground point under the middle of the truck, in the parent SVG's units. */
+  x: number;
+  y: number;
+  /** 1 = about 720 px long, 440 px tall with the gun. */
+  scale?: number;
+  /** Direction of travel (cab end). Default "right". */
+  facing?: "left" | "right";
+  /** 0..1 vertical jolt: body lifts and tips, front wheel hops. Animate e.g. |sin|. */
+  bounce?: number;
+  /** Lewis gun on a tripod in the bed, aimed back over the tailgate. */
+  withGun?: boolean;
+  /**
+   * Optional figures standing in the bed (e.g. a gunner), drawn behind the gun and the bed's side
+   * panel. Coordinates are truck-local, drawn as if facing right: the bed floor is at y = -180,
+   * spanning x = -320..-28 (see TRUCK_BED).
+   */
+  crew?: React.ReactNode;
+};
+
+/** Truck-local anchors (facing right, ground centre at 0,0) for composing crew in the bed. */
+export const TRUCK_BED = { floorY: -180, x0: -320, x1: -28, gunnerX: -70 };
+
+// The body is drawn in the approved test frame's coordinates, then shifted so the
+// ground centre sits at the origin.
+const OX = 380;
+const OY = 1442;
+const WINDOW = "M370,1022 L478,1022 L514,1126 L370,1126Z";
+
+/** A 1930s flatbed truck in brick and mustard, with a driver and an optional Lewis gun. */
+export const Truck: React.FC<TruckProps> = ({ x, y, scale = 1, facing = "right", bounce = 0, withGun = true, crew }) => {
+  const screen = useScreenScale(scale);
+  const w = strokeFor(screen, Math.abs(scale));
+  const off = offFor(screen, Math.abs(scale));
+  const lod = screen < 0.45;
+  const id = useFigureId("truck");
+  const dir = facing === "left" ? -1 : 1;
+  const b = Math.max(0, Math.min(1, bounce));
+
+  const planks = [];
+  for (let i = 0; i < 6; i++) planks.push(`M60,${1156 + i * 17} L352,${1156 + i * 17}`);
+
+  const wheel = (cx: number, cy: number, key: string) => (
+    <g key={key}>
+      <circle cx={cx} cy={cy} r={90} fill={ink.outline} />
+      <circle cx={cx} cy={cy} r={64} fill="none" stroke={ink.paper} strokeWidth={3} opacity={0.25} />
+      <circle cx={cx} cy={cy} r={48} fill={ink.paper} stroke={ink.outline} strokeWidth={w} />
+      {Array.from({ length: 8 }).map((_, i) => {
+        const a = (i / 8) * Math.PI * 2 + b * 0.6;
+        return (
+          <path
+            key={i}
+            d={`M${cx + Math.cos(a) * 16},${cy + Math.sin(a) * 16} L${cx + Math.cos(a) * 46},${cy + Math.sin(a) * 46}`}
+            stroke={ink.outline}
+            strokeWidth={w * 0.7}
+          />
+        );
+      })}
+      <circle cx={cx} cy={cy} r={16} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.8} />
+    </g>
+  );
+
+  return (
+    <ParentScale.Provider value={screen}>
+      <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+        <defs>
+          <clipPath id={`${id}-win`}>
+            <path d={WINDOW} />
+          </clipPath>
+        </defs>
+        <g transform={`translate(${-OX},${-OY})`}>
+          {/* ground shadow */}
+          <path d="M30,1436 L700,1436 L740,1462 L0,1462Z" fill={ink.outline} opacity={0.3} />
+          {wheel(168, 1352, "w1")}
+          {wheel(478, 1352 - 14 * b, "w2")}
+          {/* everything sprung: lifts and tips back on a jolt */}
+          <g transform={`translate(0,${-28 * b}) rotate(${-3 * b} 168 1352)`}>
+            {/* chassis */}
+            <Plate d="M40,1262 L640,1262 L640,1304 L40,1304Z" fill={ink.navy2} w={w} off={off} />
+            {/* cab */}
+            <Plate
+              d="M350,1262 L350,1018 Q350,992 378,992 L488,992 L528,1128 L632,1138 Q660,1144 660,1176 L660,1262Z"
+              fill={ink.brick}
+              w={w}
+              off={off}
+            />
+            <path d="M362,1136 L362,1250 M362,1192 L520,1192" stroke={ink.outline} strokeWidth={w * 0.55} fill="none" />
+            <path d={WINDOW} fill={ink.paper} />
+            <path d={WINDOW} fill="url(#ht-navy)" opacity={0.5} />
+            {/* driver, seen through the window */}
+            <g clipPath={`url(#${id}-win)`}>
+              <Soldier x={428} y={1244} scale={0.66} pose="stand" expression="gritted" />
+            </g>
+            <Plate d="M364,1122 L516,1122 L516,1142 L364,1142Z" fill={ink.brick} w={w} off={off} />
+            <path d={WINDOW} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
+            {/* hood louvres, radiator, headlamp, bumper */}
+            {!lod && <path d="M538,1150 L538,1250 M566,1152 L566,1250 M594,1154 L594,1250" stroke={ink.outline} strokeWidth={w * 0.55} />}
+            <Plate d="M656,1160 L692,1160 L692,1262 L656,1262Z" fill={ink.paper} w={w} off={off} />
+            <path d="M666,1170 L666,1252 M676,1170 L676,1252 M684,1170 L684,1252" stroke={ink.outline} strokeWidth={w * 0.4} />
+            <Plate d={ell(676, 1146, 24, 20)} fill={ink.mustard} w={w} off={off} />
+            <Plate d="M648,1290 L708,1290 L708,1312 L648,1312Z" fill={ink.navy2} w={w} off={off} />
+            {/* fenders */}
+            <Plate d="M72,1352 Q72,1238 168,1238 Q264,1238 264,1352 L242,1352 Q242,1270 168,1270 Q94,1270 94,1352Z" fill={ink.brick} w={w} off={off} />
+            <Plate d="M382,1352 Q382,1238 478,1238 Q574,1238 574,1352 L552,1352 Q552,1270 478,1270 Q404,1270 404,1352Z" fill={ink.brick} w={w} off={off} />
+            {/* bed back wall (behind crew) */}
+            <path d="M60,1176 L352,1176 L352,1262 L60,1262Z" fill={ink.outline} opacity={0.35} />
+            {crew && <g transform={`translate(${OX},${OY})`}>{crew}</g>}
+            {withGun && <LewisGun x={200} y={1206} scale={0.7} angleDeg={174} />}
+            {/* bed side panel: low flatbed sides with planks */}
+            <Plate d="M60,1196 L352,1196 L352,1262 L60,1262Z" fill={ink.mustard} w={w} off={off} />
+            {!lod && <path d={planks.slice(3).join(" ")} stroke={ink.outline} strokeWidth={w * 0.5} />}
+            <path d="M60,1196 L352,1196 L352,1214 L60,1214Z" fill="url(#ht-brick)" opacity={0.5} />
+            <Plate d="M50,1184 L362,1184 L362,1204 L50,1204Z" fill={ink.brick} w={w} off={off} />
+            <Plate d="M56,1204 L72,1204 L72,1262 L56,1262Z M334,1204 L350,1204 L350,1262 L334,1262Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} />
+          </g>
+          {b > 0.15 && (
+            <path
+              d={`M60,1450 l-40,0 M90,1462 l-60,0 M400,1450 l-30,0`}
+              stroke={ink.outline}
+              strokeWidth={w * 0.8}
+              strokeLinecap="round"
+              opacity={Math.min(1, b * 1.5)}
+            />
+          )}
+        </g>
+      </g>
+    </ParentScale.Provider>
+  );
+};
diff --color -ruN docs/superpowers/sdd/snap/base2/src/kit/figures/shared.tsx src/kit/figures/shared.tsx
--- docs/superpowers/sdd/snap/base2/src/kit/figures/shared.tsx	1970-01-01 08:00:00
+++ src/kit/figures/shared.tsx	2026-12-07 10:25:32
@@ -0,0 +1,90 @@
+import React from "react";
+import { ink, OUTLINE_W } from "../palette";
+
+/**
+ * Shared drawing helpers for the poster figures.
+ *
+ * Every figure is drawn in its own local units and placed with
+ * `translate(x,y) scale(±scale, scale)`. Outline width and the misregistration
+ * offset are computed in *screen pixels* and converted back to local units, so a
+ * figure at 25% scale keeps a readable (thinner, never hairline) ink line.
+ */
+
+/** Scale of an enclosing figure (e.g. a Soldier drawn inside a Truck). */
+export const ParentScale = React.createContext(1);
+
+/** Screen scale of a figure, including any enclosing figure's scale. */
+export const useScreenScale = (scale: number) => Math.abs(scale) * React.useContext(ParentScale);
+
+/** Outline width in local units: OUTLINE_W px at scale 1, shrinking with sqrt, never under 2.4 px. */
+export const strokeFor = (screen: number, local: number) =>
+  Math.max(2.4, OUTLINE_W * Math.sqrt(screen)) / local;
+
+/** Misregistration offset of the fill plate, in local units (3.5 px at hero scale, 1.5 px at minimum). */
+export const offFor = (screen: number, local: number) =>
+  Math.min(4, Math.max(1.5, 3.5 * Math.sqrt(screen))) / local;
+
+/** Unique, CSS-safe id for clip paths inside one figure instance. */
+export const useFigureId = (prefix: string) => {
+  const raw = React.useId();
+  return `${prefix}-${raw.replace(/[^a-zA-Z0-9_-]/g, "")}`;
+};
+
+export const ell = (cx: number, cy: number, rx: number, ry: number) =>
+  `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${2 * rx},0 a${rx},${ry} 0 1,0 ${-2 * rx},0Z`;
+
+/**
+ * A flat ink plate printed slightly out of register with its outline.
+ * `ht` lays a halftone pattern (e.g. "ht-navy") over the fill, on the same offset.
+ */
+export const Plate: React.FC<{
+  d: string;
+  fill: string;
+  w: number;
+  off: number;
+  ht?: string;
+  htOpacity?: number;
+  stroke?: string;
+}> = ({ d, fill, w, off, ht, htOpacity = 0.8, stroke = ink.outline }) => (
+  <g>
+    <g transform={`translate(${off},${off * 0.7})`}>
+      <path d={d} fill={fill} />
+      {ht && <path d={d} fill={`url(#${ht})`} opacity={htOpacity} />}
+    </g>
+    <path d={d} fill="none" stroke={stroke} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
+  </g>
+);
+
+/** A thick inked stroke (limb, strap): outline underneath, colour on top, the colour slightly off-register. */
+export const Limb: React.FC<{
+  d: string;
+  width: number;
+  color: string;
+  w: number;
+  off: number;
+  ht?: string;
+  htOpacity?: number;
+}> = ({ d, width, color, w, off, ht, htOpacity = 0.8 }) => (
+  <g>
+    <path d={d} stroke={ink.outline} strokeWidth={width + 2 * w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
+    <g transform={`translate(${off * 0.6},${off * 0.4})`}>
+      <path d={d} stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round" />
+      {ht && (
+        <path d={d} stroke={`url(#${ht})`} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={htOpacity} />
+      )}
+    </g>
+  </g>
+);
+
+export type Pt = [number, number];
+
+/** Rotate point p about origin o by deg (SVG sense: positive = clockwise on screen). */
+export const rot = (p: Pt, deg: number, o: Pt = [0, 0]): Pt => {
+  const a = (deg * Math.PI) / 180;
+  const dx = p[0] - o[0];
+  const dy = p[1] - o[1];
+  return [o[0] + dx * Math.cos(a) - dy * Math.sin(a), o[1] + dx * Math.sin(a) + dy * Math.cos(a)];
+};
+
+export const fmt = (n: number) => Math.round(n * 10) / 10;
+export const pts = (list: Pt[]) => list.map(([a, b]) => `${fmt(a)},${fmt(b)}`).join(" L");
diff --color -ruN docs/superpowers/sdd/snap/base2/src/kit/palette.ts src/kit/palette.ts
--- docs/superpowers/sdd/snap/base2/src/kit/palette.ts	2026-12-07 10:20:57
+++ src/kit/palette.ts	2026-12-07 10:23:03
@@ -6,6 +6,9 @@
   mustard: "#e5a52e",
   khaki: "#9a8f56",
   outline: "#19151a",
+  // Secondary inks from the approved frame: faces and the lighter navy plate.
+  skin: "#efc59a",
+  navy2: "#2b4073",
 } as const;
 
 export const OUTLINE_W = 8;
--- docs/superpowers/sdd/snap/base2/package.json	2026-12-07 10:20:57
+++ package.json	2026-12-07 10:29:09
@@ -7,7 +7,8 @@
     "studio": "remotion studio",
     "still:poster": "remotion still src/index.ts StylePoster docs/screenshots/style-poster.png",
     "typecheck": "tsc --noEmit",
-    "still:kit": "remotion still src/index.ts KitSheet docs/screenshots/kit-sheet.png"
+    "still:kit": "remotion still src/index.ts KitSheet docs/screenshots/kit-sheet.png",
+    "still:cast": "remotion still src/index.ts CastSheet docs/screenshots/cast-sheet.png"
   },
   "dependencies": {
     "@remotion/cli": "4.0.548",
