# Task 2 fix round 1 diff (vs pre-fix snapshot)
diff --color -ruN docs/superpowers/sdd/snap/fix2/src/CastSheet.tsx src/CastSheet.tsx
--- docs/superpowers/sdd/snap/fix2/src/CastSheet.tsx	2026-12-07 10:37:01
+++ src/CastSheet.tsx	2026-12-07 10:37:39
@@ -57,7 +57,7 @@
         <Ground x0={50} x1={1030} y={500} />
         {EMUS.map(([pose, ex], i) => (
           <g key={pose}>
-            <Emu x={col(i, 5) - (pose === "peck" ? 50 : 0)} y={500} scale={HERO_EMU} facing="right" pose={pose} expression={ex} cycle={0.15} />
+            <Emu x={col(i, 5) - (pose === "peck" ? 60 : 0)} y={500} scale={HERO_EMU} facing="right" pose={pose} expression={ex} cycle={0.15} />
             <Label x={col(i, 5)} y={536}>{`${pose.toUpperCase()} · ${ex}`}</Label>
           </g>
         ))}
diff --color -ruN docs/superpowers/sdd/snap/fix2/src/kit/figures/Emu.tsx src/kit/figures/Emu.tsx
--- docs/superpowers/sdd/snap/fix2/src/kit/figures/Emu.tsx	2026-12-07 10:37:01
+++ src/kit/figures/Emu.tsx	2026-12-07 10:37:39
@@ -30,7 +30,7 @@
 const legJoint = (hip: Pt, foot: Pt): Pt => {
   const dx = foot[0] - hip[0];
   const dy = foot[1] - hip[1];
-  let d = Math.hypot(dx, dy);
+  let d = Math.max(Math.hypot(dx, dy), 1e-3);
   const max = L1 + L2 - 0.5;
   const ux = dx / d;
   const uy = dy / d;
@@ -92,7 +92,7 @@
         tilt: 38,
         near: { p: [14, 0], toe: 0 },
         far: { p: [-40, 0], toe: 0 },
-        head: [128, -38 + dip],
+        head: [124, -64 + dip], // beak tip stays just above the ground
         headRot: 62,
         c1: [34, 4],
         c2: [-2, -56],
@@ -178,8 +178,9 @@
 const HEAD =
   "M15,-10 C8,-19 -6,-21 -14,-16 L-12,-25 L-19,-17 L-24,-24 L-24,-12 C-27,-4 -24,8 -14,13 C-4,17 8,14 15,9Z";
 
-const Head: React.FC<{ expression: EmuExpression; w: number; off: number; cycle: number; lod: boolean }> = ({
+const Head: React.FC<{ expression: EmuExpression; w: number; off: number; cycle: number; lod: boolean; stalk: boolean }> = ({
   expression,
+  stalk,
   w,
   off,
   cycle,
@@ -194,11 +195,25 @@
       <g transform={`rotate(${open} 12 2)`}>
         <Plate d="M10,1 L38,1 Q30,7 12,9Z" fill={ink.paper} ht="ht-navy" htOpacity={0.9} w={w * 1.2} off={off} />
       </g>
-      {expression === "chewing" && (
-        <g transform={`rotate(${open * 0.5} 12 2)`}>
-          <path d="M18,3 L60,-14" stroke={ink.outline} strokeWidth={w * 1.2 + 5} strokeLinecap="round" />
-          <path d="M18,3 L60,-14" stroke={ink.mustard} strokeWidth={5} strokeLinecap="round" />
-          <Plate d="M52,-12 L64,-26 L70,-16 Z" fill={ink.mustard} w={w * 1.1} off={off * 0.5} />
+      {stalk && (
+        // a short curved wheat wisp poking out of the side of the beak, bending away from the ground
+        <g transform={`rotate(${open * 0.4} 12 2)`}>
+          <path d="M24,3 Q34,-4 36,-20" stroke={ink.outline} strokeWidth={w * 1.2 + 4} fill="none" strokeLinecap="round" />
+          <path d="M24,3 Q34,-4 36,-20" stroke={ink.mustard} strokeWidth={4} fill="none" strokeLinecap="round" />
+          {[
+            [36, -22, -10],
+            [31, -16, -40],
+            [39, -14, 30],
+          ].map(([gx, gy, ga], i) => (
+            <path
+              key={i}
+              d={ell(gx, gy, 3.2, 5.2)}
+              transform={`rotate(${ga} ${gx} ${gy})`}
+              fill={ink.mustard}
+              stroke={ink.outline}
+              strokeWidth={w * 1.1}
+            />
+          ))}
         </g>
       )}
       <Plate d={HEAD} fill={ink.khaki} ht="ht-navy" htOpacity={0.95} w={w * 1.6} off={off} />
@@ -422,7 +437,14 @@
       <g
         transform={`translate(${fmt(sp.head[0])},${fmt(sp.head[1])}) rotate(${sp.headRot}) scale(${sp.headBack ? -HEAD_S : HEAD_S},${HEAD_S})`}
       >
-        <Head expression={expression} w={(w * 0.55) / HEAD_S} off={off / HEAD_S} cycle={cycle} lod={lod} />
+        <Head
+          expression={expression}
+          w={(w * 0.55) / HEAD_S}
+          off={off / HEAD_S}
+          cycle={cycle}
+          lod={lod}
+          stalk={expression === "chewing" && pose === "peck"}
+        />
       </g>
       {expression === "alert" && (
         <g transform={`translate(${fmt(sp.head[0])},${fmt(sp.head[1] - 50)})`}>
diff --color -ruN docs/superpowers/sdd/snap/fix2/src/kit/figures/Soldier.tsx src/kit/figures/Soldier.tsx
--- docs/superpowers/sdd/snap/fix2/src/kit/figures/Soldier.tsx	2026-12-07 10:37:01
+++ src/kit/figures/Soldier.tsx	2026-12-07 10:37:29
@@ -266,8 +266,7 @@
       const py = ky + (ay - ky) * t;
       return `M${fmt(px - 10)},${fmt(py + 4)} L${fmt(px + 10)},${fmt(py - 4)}`;
     });
-    const toe = facing === "left" ? -1 : 1;
-    const boot = `M${fx - 14},${fy - 20} L${fx + 12},${fy - 20} Q${fx + 14 + toe * side * 4 + side * 8},${fy - 12} ${fx + side * 22},${fy - 6} L${fx + side * 22},${fy} L${fx - side * 16},${fy} Z`;
+    const boot = `M${fx - 14},${fy - 20} L${fx + 12},${fy - 20} Q${fx + 14 + side * 12},${fy - 12} ${fx + side * 22},${fy - 6} L${fx + side * 22},${fy} L${fx - side * 16},${fy} Z`;
     return (
       <g key={key}>
         <Limb d={putt} width={24} color={ink.khaki} w={w} off={off} />
diff --color -ruN docs/superpowers/sdd/snap/fix2/src/kit/figures/Truck.tsx src/kit/figures/Truck.tsx
--- docs/superpowers/sdd/snap/fix2/src/kit/figures/Truck.tsx	2026-12-07 10:37:01
+++ src/kit/figures/Truck.tsx	2026-12-07 10:37:39
@@ -16,6 +16,8 @@
   bounce?: number;
   /** Lewis gun on a tripod in the bed, aimed back over the tailgate. */
   withGun?: boolean;
+  /** 0..1 = one full wheel rotation (seamless at 1), independent of bounce. Animate as (frame / N) % 1. */
+  wheelPhase?: number;
   /**
    * Optional figures standing in the bed (e.g. a gunner), drawn behind the gun and the bed's side
    * panel. Coordinates are truck-local, drawn as if facing right: the bed floor is at y = -180,
@@ -34,7 +36,7 @@
 const WINDOW = "M370,1022 L478,1022 L514,1126 L370,1126Z";
 
 /** A 1930s flatbed truck in brick and mustard, with a driver and an optional Lewis gun. */
-export const Truck: React.FC<TruckProps> = ({ x, y, scale = 1, facing = "right", bounce = 0, withGun = true, crew }) => {
+export const Truck: React.FC<TruckProps> = ({ x, y, scale = 1, facing = "right", bounce = 0, withGun = true, wheelPhase, crew }) => {
   const screen = useScreenScale(scale);
   const w = strokeFor(screen, Math.abs(scale));
   const off = offFor(screen, Math.abs(scale));
@@ -42,6 +44,8 @@
   const id = useFigureId("truck");
   const dir = facing === "left" ? -1 : 1;
   const b = Math.max(0, Math.min(1, bounce));
+  // Spoke rotation: one full turn per wheelPhase unit; without it, the old small bounce-driven turn.
+  const spin = wheelPhase === undefined ? b * 0.6 : (((wheelPhase % 1) + 1) % 1) * Math.PI * 2;
 
   const planks = [];
   for (let i = 0; i < 6; i++) planks.push(`M60,${1156 + i * 17} L352,${1156 + i * 17}`);
@@ -50,9 +54,11 @@
     <g key={key}>
       <circle cx={cx} cy={cy} r={90} fill={ink.outline} />
       <circle cx={cx} cy={cy} r={64} fill="none" stroke={ink.paper} strokeWidth={3} opacity={0.25} />
+      {/* tyre valve: makes a full rotation visible */}
+      <circle cx={cx + Math.cos(spin) * 70} cy={cy + Math.sin(spin) * 70} r={5} fill={ink.mustard} />
       <circle cx={cx} cy={cy} r={48} fill={ink.paper} stroke={ink.outline} strokeWidth={w} />
       {Array.from({ length: 8 }).map((_, i) => {
-        const a = (i / 8) * Math.PI * 2 + b * 0.6;
+        const a = (i / 8) * Math.PI * 2 + spin;
         return (
           <path
             key={i}
