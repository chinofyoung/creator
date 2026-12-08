# Task 1 review package (diff vs snap/base1; only Task 1 files: src/kit, src/CastSheetEp10.tsx, src/Root.tsx, package.json — concurrent ep08/ep09/longform work excluded)
```diff
diff --color -ruN docs/superpowers/sdd-ep10/snap/base1/src/kit/figures/StinkProps.tsx src/kit/figures/StinkProps.tsx
--- docs/superpowers/sdd-ep10/snap/base1/src/kit/figures/StinkProps.tsx	1970-01-01 08:00:00
+++ src/kit/figures/StinkProps.tsx	2026-12-07 23:29:08
@@ -0,0 +1,823 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, offFor, ParentScale, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+import { Worker } from "./Victorian";
+
+/**
+ * Ep 10 (The Great Stink, 1858) props: the stink ribbon, the Thames (clean → murky), the sewer outfall, floating
+ * debris, the thermometer, the soaked curtain, the glass of water, the grand sewer cross-section, the skyline (1858 and
+ * modern) and a stone bridge. Built on shared.tsx; nothing here is used by Ep 1–9.
+ *
+ * Content rule: pollution is murky khaki water with a dense outline-halftone overprint, mustard scum, bubbles and
+ * floating junk. Smell is the outlined khaki/mustard ribbon. No excrement anywhere.
+ */
+
+const K = ink.outline;
+
+const useInk = (scale: number) => {
+  const screen = useScreenScale(scale);
+  return { screen, w: strokeFor(screen, Math.abs(scale)), off: offFor(screen, Math.abs(scale)), lod: screen < 0.3 };
+};
+const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
+/** Deterministic pseudo-random in 0..1. */
+const rnd = (i: number, salt = 0) => {
+  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
+  return s - Math.floor(s);
+};
+const asAmount = (v: boolean | number | undefined) => (v === true ? 1 : v === false || v === undefined ? 0 : clamp01(v));
+
+/** A dense outline halftone (the "murk" overprint). Registers its own pattern; returns the fill url. */
+const MurkPattern: React.FC<{ id: string; sp?: number; r?: number }> = ({ id, sp = 9, r = 2.7 }) => (
+  <defs>
+    <pattern id={id} width={sp} height={sp} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
+      <circle cx={sp / 2} cy={sp / 2} r={r} fill={K} />
+    </pattern>
+  </defs>
+);
+
+// ===================================================================================== StinkRibbon
+
+export type StinkRibbonProps = {
+  /** Base point the ribbon rises from. */
+  x: number;
+  y: number;
+  /** 1 = a ribbon about 36 px wide. */
+  scale?: number;
+  /** 0..1 loop phase: the waves travel up the ribbon. Use (frame / 30) % 1 (offset per ribbon so they don't march in step). */
+  phase?: number;
+  /** Rise height in local units (default 300). Animate 0 → full to make a ribbon grow out of the ground. */
+  length?: number;
+};
+
+/** The poster "stink line": a wavy, tapering khaki ribbon with a mustard core and a heavy outline, rising and curling at the tip. */
+export const StinkRibbon: React.FC<StinkRibbonProps> = ({ x, y, scale = 1, phase = 0, length = 300 }) => {
+  const { w, off, lod } = useInk(scale);
+  if (length < 4) return null;
+  const N = 32;
+  const W = 32;
+  const waves = Math.max(0.8, length / 115);
+  const pt = (t: number) => {
+    const amp = 8 + 13 * t;
+    const cx = amp * Math.sin(Math.PI * 2 * (waves * t - phase));
+    return [cx, -t * length] as Pt;
+  };
+  const half = (t: number) => (W / 2) * Math.min(1, t / 0.1) * Math.min(1, (1 - t) / 0.22) * (1 - 0.35 * t);
+  const left: string[] = [];
+  const right: string[] = [];
+  for (let i = 0; i <= N; i++) {
+    const t = i / N;
+    const [cx, cy] = pt(t);
+    const h = half(t);
+    left.push(`${fmt(cx - h)},${fmt(cy)}`);
+    right.unshift(`${fmt(cx + h)},${fmt(cy)}`);
+  }
+  const tip = pt(1);
+  const curlDir = Math.cos(Math.PI * 2 * (waves - phase)) >= 0 ? 1 : -1;
+  const curl = `M${fmt(tip[0])},${fmt(tip[1])} q${fmt(curlDir * 16)},-14 ${fmt(curlDir * 6)},-26 q-${fmt(curlDir * 8)},-8 -${fmt(curlDir * 12)},2`;
+  const d = `M${left.join(" L")} L${right.join(" L")} Z`;
+  const core: string[] = [];
+  for (let i = 3; i <= N - 6; i++) {
+    const [cx, cy] = pt(i / N);
+    core.push(`${fmt(cx)},${fmt(cy)}`);
+  }
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <Plate d={d} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.6} />
+      {!lod && core.length > 1 && <path d={`M${core.join(" L")}`} stroke={ink.mustard} strokeWidth={W * 0.18} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${fmt(off)},${fmt(off * 0.7)})`} />}
+      <path d={curl} stroke={K} strokeWidth={w} fill="none" strokeLinecap="round" />
+    </g>
+  );
+};
+
+// ===================================================================================== Thames
+
+export type ThamesProps = {
+  /** Centre of the water surface line. The water fills from y down to y + height. */
+  x: number;
+  y: number;
+  width: number;
+  height: number;
+  /** 0 = a clean navy river with paper wave lines; 1 = murky khaki with a dense outline-halftone overprint and mustard scum. */
+  murk?: number;
+  /** Bubbles rising and popping at the surface. true = full; a number 0..1 = how hard it's "cooking". */
+  bubble?: boolean | number;
+  /** Animation time in loops (use frame / 30): drifts the waves, scum and bubbles. */
+  phase?: number;
+};
+
+export const Thames: React.FC<ThamesProps> = ({ x, y, width, height, murk = 0, bubble, phase = 0 }) => {
+  const { w } = useInk(1);
+  const id = useFigureId("thames");
+  const m = clamp01(murk);
+  const b = asAmount(bubble);
+  const x0 = -width / 2;
+  const x1 = width / 2;
+  const wl = 70;
+  let surf = `M${x0},${height} L${x0},0`;
+  for (let sx = x0; sx < x1; sx += wl) {
+    const dy = 5 * Math.sin(phase * Math.PI * 2 + sx * 0.05);
+    surf += ` Q${fmt(sx + wl / 4)},${fmt(-7 + dy)} ${fmt(sx + wl / 2)},0 T${fmt(Math.min(sx + wl, x1))},0`;
+  }
+  surf += ` L${x1},${height} Z`;
+  const waves = Array.from({ length: Math.ceil(height / 46) }, (_, r) => r);
+  const nb = Math.round(16 * b);
+  return (
+    <g transform={`translate(${x},${y})`}>
+      <MurkPattern id={id} />
+      <defs>
+        <clipPath id={`${id}-c`}>
+          <path d={surf} />
+        </clipPath>
+      </defs>
+      <g clipPath={`url(#${id}-c)`}>
+        <rect x={x0} y={-20} width={width} height={height + 20} fill={ink.navy2} />
+        <rect x={x0} y={-20} width={width} height={height + 20} fill="url(#ht-navy)" opacity={0.5 * (1 - m)} />
+        {m > 0 && <rect x={x0} y={-20} width={width} height={height + 20} fill={ink.khaki} opacity={m} />}
+        {m > 0 && <rect x={x0} y={-20} width={width} height={height + 20} fill={`url(#${id})`} opacity={0.6 * m} />}
+        {/* wave dashes: paper when clean, outline when murky */}
+        {waves.map((r) =>
+          Array.from({ length: Math.ceil(width / 150) + 1 }, (_, c) => {
+            const cx = x0 + c * 150 + (r % 2) * 75 + ((phase * 40 * (r % 2 ? 1 : -1)) % 150);
+            const cy = 26 + r * 46;
+            return (
+              <path
+                key={`${r}-${c}`}
+                d={`M${fmt(cx - 28)},${cy} q14,-9 28,0 t28,0`}
+                stroke={m > 0.5 ? K : ink.paper}
+                strokeWidth={w * 0.5}
+                fill="none"
+                opacity={m > 0.5 ? 0.55 * m : 0.8 * (1 - m)}
+                strokeLinecap="round"
+              />
+            );
+          }),
+        )}
+        {/* mustard scum drifting on the surface */}
+        {m > 0.05 &&
+          Array.from({ length: Math.ceil(width / 110) }, (_, i) => {
+            const sx = x0 + ((i * 110 + rnd(i, 1) * 60 + phase * 22) % (width + 60)) - 30;
+            const sy = 10 + rnd(i, 2) * Math.min(70, height * 0.4);
+            const rx = 18 + rnd(i, 3) * 26;
+            return (
+              <g key={i} opacity={m}>
+                <path d={`M${fmt(sx - rx)},${fmt(sy)} Q${fmt(sx - rx * 0.6)},${fmt(sy - 9)} ${fmt(sx)},${fmt(sy - 7)} Q${fmt(sx + rx * 0.7)},${fmt(sy - 10)} ${fmt(sx + rx)},${fmt(sy)} Q${fmt(sx + rx * 0.3)},${fmt(sy + 8)} ${fmt(sx - rx)},${fmt(sy)} Z`} fill={ink.mustard} stroke={K} strokeWidth={w * 0.4} />
+              </g>
+            );
+          })}
+        {/* bubbles rising and popping */}
+        {Array.from({ length: nb }, (_, i) => {
+          const bx = x0 + rnd(i, 4) * width;
+          const t = (phase * (0.5 + rnd(i, 5) * 0.6) + rnd(i, 6)) % 1;
+          const by = height * 0.9 * (1 - t) + 8;
+          const r = 6 + rnd(i, 7) * 10;
+          if (by < 14) {
+            return <path key={i} d={`M${fmt(bx - 18)},${-10} l-8,-8 M${fmt(bx)},${-16} l0,-12 M${fmt(bx + 18)},${-10} l8,-8`} stroke={K} strokeWidth={w * 0.55} strokeLinecap="round" />;
+          }
+          return (
+            <g key={i}>
+              <circle cx={fmt(bx)} cy={fmt(by)} r={fmt(r)} fill={ink.khaki} stroke={K} strokeWidth={w * 0.45} />
+              <circle cx={fmt(bx - r * 0.35)} cy={fmt(by - r * 0.35)} r={fmt(r * 0.25)} fill={ink.paper} />
+            </g>
+          );
+        })}
+      </g>
+      {/* big domes blooping at the surface while it cooks */}
+      {b > 0 &&
+        Array.from({ length: Math.round(5 * b) }, (_, i) => {
+          const bx = x0 + (i + 0.5 + (rnd(i, 8) - 0.5) * 0.6) * (width / Math.round(5 * b));
+          const grow = (phase * 0.8 + rnd(i, 9)) % 1;
+          const r = 8 + grow * 22;
+          return <path key={i} d={`M${fmt(bx - r)},2 A${fmt(r)},${fmt(r * 0.9)} 0 0,1 ${fmt(bx + r)},2 Z`} fill={ink.khaki} stroke={K} strokeWidth={w * 0.55} />;
+        })}
+      <path d={surf} fill="none" stroke={K} strokeWidth={w * 0.8} strokeLinejoin="round" />
+    </g>
+  );
+};
+
+// ===================================================================================== SewerOutflow
+
+/** How far below the pipe mouth the pour lands (local units): put the river's surface there. */
+export const OUTFLOW_DROP = 200;
+
+export type SewerOutflowProps = {
+  /** Centre of the pipe mouth in the embankment wall. */
+  x: number;
+  y: number;
+  /** 1 ≈ 200 px wide wall section, pour landing OUTFLOW_DROP below the mouth. */
+  scale?: number;
+  /** 0..1: how hard it pours (0 = dry, 1 = a full gush). */
+  flow?: number;
+  /** Animation time in loops (frame / 30): runs the streaks and splash. */
+  phase?: number;
+};
+
+/** A brick embankment wall with a round outfall pipe gushing murky khaki water down into the river. */
+export const SewerOutflow: React.FC<SewerOutflowProps> = ({ x, y, scale = 1, flow = 1, phase = 0 }) => {
+  const { w, off, lod } = useInk(scale);
+  const id = useFigureId("outflow");
+  const f = clamp01(flow);
+  const R = 46;
+  const half = 8 + 30 * f;
+  const pour = `M${-half},${R * 0.3} Q${-half - 4},${OUTFLOW_DROP * 0.5} ${-half - 16 * f},${OUTFLOW_DROP} L${half + 16 * f},${OUTFLOW_DROP} Q${half + 4},${OUTFLOW_DROP * 0.5} ${half},${R * 0.3} Z`;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <MurkPattern id={id} sp={8} r={2.4} />
+      {/* wall */}
+      <Plate d={`M-110,-110 L110,-110 L110,${OUTFLOW_DROP + 10} L-110,${OUTFLOW_DROP + 10} Z`} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
+      {!lod &&
+        Array.from({ length: 11 }, (_, r) => (
+          <g key={r}>
+            <path d={`M-110,${-110 + r * 30} L110,${-110 + r * 30}`} stroke={K} strokeWidth={w * 0.3} opacity={0.5} />
+            {Array.from({ length: 5 }, (_, c) => (
+              <path key={c} d={`M${-110 + c * 50 + (r % 2) * 25},${-110 + r * 30} l0,30`} stroke={K} strokeWidth={w * 0.3} opacity={0.5} />
+            ))}
+          </g>
+        ))}
+      {/* coping stone */}
+      <Plate d="M-120,-110 L120,-110 L120,-134 L-120,-134 Z" fill={ink.khaki} w={w} off={off * 0.6} ht="ht-khaki" htOpacity={0.5} />
+      {/* pipe mouth with a brick arch ring */}
+      <circle cx={0} cy={0} r={R + 16} fill={ink.brick} stroke={K} strokeWidth={w} />
+      {Array.from({ length: 12 }, (_, i) => {
+        const a = (i / 12) * Math.PI * 2;
+        return <path key={i} d={`M${fmt(Math.cos(a) * R)},${fmt(Math.sin(a) * R)} L${fmt(Math.cos(a) * (R + 16))},${fmt(Math.sin(a) * (R + 16))}`} stroke={K} strokeWidth={w * 0.4} />;
+      })}
+      <circle cx={0} cy={0} r={R} fill={K} />
+      {f > 0 && (
+        <g>
+          {/* water filling the bottom of the pipe */}
+          <path d={`M${-R + 4},${R * 0.3} A${R - 2},${R - 2} 0 0,0 ${R - 4},${R * 0.3} Z`} fill={ink.khaki} />
+          {/* the pour */}
+          <Plate d={pour} fill={ink.khaki} w={w} off={off} />
+          <path d={pour} fill={`url(#${id})`} opacity={0.5} />
+          {!lod &&
+            [-0.5, 0, 0.5].map((k, i) => {
+              const s = (phase * 2 + i * 0.33) % 1;
+              const y0 = R * 0.3 + s * (OUTFLOW_DROP - 60);
+              return <path key={k} d={`M${fmt(k * half)},${fmt(y0)} l${fmt(k * 4)},40`} stroke={ink.mustard} strokeWidth={w * 0.8} strokeLinecap="round" />;
+            })}
+          {/* splash */}
+          {Array.from({ length: 7 }, (_, i) => {
+            const t = (phase * 1.6 + i / 7) % 1;
+            const sx = (i - 3) * (12 + 10 * f) * (0.6 + t);
+            const sy = OUTFLOW_DROP - 10 - Math.sin(t * Math.PI) * 40 * f;
+            return <circle key={i} cx={fmt(sx)} cy={fmt(sy)} r={fmt(4 + 5 * f * (1 - t))} fill={ink.khaki} stroke={K} strokeWidth={w * 0.4} />;
+          })}
+        </g>
+      )}
+    </g>
+  );
+};
+
+// ===================================================================================== Debris
+
+export type DebrisProps = {
+  /** Waterline centre: the object floats here, its lower part sunk in the murk. */
+  x: number;
+  y: number;
+  kind?: "boot" | "bottle";
+  /** 0..1 loop phase: bobbing up and down and rocking. */
+  bob?: number;
+  /** 1 ≈ 110 px long. */
+  scale?: number;
+};
+
+/** A floating old boot or a corked bottle, half sunk, with ripple lines at the waterline. */
+export const Debris: React.FC<DebrisProps> = ({ x, y, kind = "boot", bob = 0, scale = 1 }) => {
+  const { w, off, lod } = useInk(scale);
+  const id = useFigureId("debris");
+  const a = bob * Math.PI * 2;
+  const dy = Math.sin(a) * 6;
+  const deg = Math.sin(a + 0.8) * 9;
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <defs>
+        <clipPath id={id}>
+          <rect x={-200} y={-300} width={400} height={302} />
+        </clipPath>
+      </defs>
+      {/* everything below the waterline is hidden in the murk */}
+      <g clipPath={`url(#${id})`}>
+        <g transform={`translate(0,${fmt(dy)}) rotate(${fmt(deg)})`}>
+          {kind === "boot" ? (
+            <g transform="translate(-6,16) rotate(-14)">
+              {/* an old boot bobbing toe-up: tall shaft, foot to +x, a flapping sole */}
+              <Plate d="M-34,-96 L0,-96 L2,-40 Q36,-42 58,-26 Q68,-14 60,-4 L-36,-4 Q-42,-50 -34,-96 Z" fill={K} w={w} off={0} />
+              <path d="M-33,-96 L-1,-96 L-1,-84 L-33,-84 Z" fill={ink.navy2} stroke={K} strokeWidth={w * 0.4} />
+              {!lod && <path d="M-2,-74 L-20,-70 M-2,-62 L-20,-58 M-1,-50 L-19,-47" stroke={ink.paper} strokeWidth={w * 0.5} strokeLinecap="round" />}
+              {!lod && <path d="M8,-34 Q34,-34 50,-20" stroke={ink.navy2} strokeWidth={w * 0.7} fill="none" strokeLinecap="round" />}
+              <path d="M-38,-2 L60,-2" stroke={ink.khaki} strokeWidth={w * 1.1} />
+              <path d="M60,-4 Q80,4 84,-12" stroke={K} strokeWidth={w * 0.9} fill="none" strokeLinecap="round" />
+            </g>
+          ) : (
+            <g transform="translate(0,4) rotate(-64)">
+              <Plate d="M-15,42 L-15,-6 Q-15,-20 -6,-26 L-6,-46 L6,-46 L6,-26 Q15,-20 15,-6 L15,42 Q0,46 -15,42 Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
+              <Plate d="M-7,-46 L7,-46 L7,-60 L-7,-60 Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+              <Plate d="M-15,2 L15,2 L15,24 L-15,24 Z" fill={ink.paper} w={w * 0.6} off={0} />
+              <path d="M-8,-14 L-8,34" stroke={ink.paper} strokeWidth={w * 0.6} opacity={0.6} strokeLinecap="round" />
+            </g>
+          )}
+        </g>
+      </g>
+      {/* ripple rings at the waterline */}
+      <path d={`M-90,4 Q-70,-6 -50,4 M50,4 Q70,-6 90,4 M-34,${fmt(10 + dy * 0.2)} Q0,${fmt(2 + dy * 0.2)} 34,${fmt(10 + dy * 0.2)}`} stroke={K} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" />
+    </g>
+  );
+};
+
+// ===================================================================================== Thermometer
+
+export type ThermometerProps = {
+  /** Bottom centre (under the bulb). */
+  x: number;
+  y: number;
+  /** 1 ≈ 340 px tall, 110 wide. */
+  scale?: number;
+  /** 0..1 mercury height. Above 0.8 heat ticks flare out of the top. */
+  level?: number;
+};
+
+/** A big wall thermometer on a mustard board: brick mercury climbing, heat ticks when it's nearly maxed. */
+export const Thermometer: React.FC<ThermometerProps> = ({ x, y, scale = 1, level = 0.5 }) => {
+  const { w, off, lod } = useInk(scale);
+  const lv = clamp01(level);
+  const top = -300;
+  const bulbY = -44;
+  const tubeBot = bulbY - 20;
+  const merc = tubeBot - (tubeBot - (top + 16)) * lv;
+  const hot = clamp01((lv - 0.8) / 0.2);
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <Plate d={`M-52,${top - 36} L52,${top - 36} L52,-4 Q52,6 42,6 L-42,6 Q-52,6 -52,-4 Z`} fill={ink.mustard} w={w} off={off} ht="ht-khaki" htOpacity={0.35} />
+      {!lod &&
+        Array.from({ length: 11 }, (_, i) => {
+          const ty = tubeBot - ((tubeBot - (top + 16)) * i) / 10;
+          return <path key={i} d={`M${i % 5 === 0 ? -40 : -32},${fmt(ty)} L-20,${fmt(ty)} M20,${fmt(ty)} L${i % 5 === 0 ? 40 : 32},${fmt(ty)}`} stroke={K} strokeWidth={w * (i % 5 === 0 ? 0.6 : 0.35)} />;
+        })}
+      {/* glass tube */}
+      <Plate d={`M-14,${tubeBot} L-14,${top + 10} Q-14,${top - 4} 0,${top - 4} Q14,${top - 4} 14,${top + 10} L14,${tubeBot} Z`} fill={ink.paper} w={w} off={off * 0.4} />
+      <path d={`M-7,${tubeBot + 4} L-7,${fmt(merc)} L7,${fmt(merc)} L7,${tubeBot + 4} Z`} fill={ink.brick} />
+      <circle cx={0} cy={bulbY} r={30} fill={ink.brick} stroke={K} strokeWidth={w} />
+      <circle cx={-9} cy={bulbY - 9} r={7} fill={ink.paper} opacity={0.7} />
+      {hot > 0 && (
+        <g opacity={hot}>
+          {[-60, -30, 0, 30, 60].map((deg) => {
+            const r0 = 36;
+            const r1 = 36 + 34 * hot;
+            const a = ((deg - 90) * Math.PI) / 180;
+            return <path key={deg} d={`M${fmt(Math.cos(a) * r0)},${fmt(top - 4 + Math.sin(a) * r0)} L${fmt(Math.cos(a) * r1)},${fmt(top - 4 + Math.sin(a) * r1)}`} stroke={ink.brick} strokeWidth={w * 1.1} strokeLinecap="round" />;
+          })}
+        </g>
+      )}
+    </g>
+  );
+};
+
+// ===================================================================================== Curtain
+
+export type CurtainProps = {
+  /** Centre of the curtain rod. */
+  x: number;
+  y: number;
+  /** 1 ≈ 300 px wide, 380 tall. */
+  scale?: number;
+  /** Soaked in chloride of lime: darker, sagging, dripping. true = fully; 0..1 blends in. */
+  wet?: boolean | number;
+  /** Animation time in loops (frame / 30): drips fall. */
+  phase?: number;
+};
+
+/** A pair of heavy brick drapes on a brass rod. Wet: a dark soaked tint, a sagging hem and drips falling from it. */
+export const Curtain: React.FC<CurtainProps> = ({ x, y, scale = 1, wet, phase = 0 }) => {
+  const { w, off, lod } = useInk(scale);
+  const wv = asAmount(wet);
+  const H = 360 + 18 * wv;
+  const panelD = (side: 1 | -1) => {
+    const xi = side * 8;
+    const xo = side * 150;
+    let d = `M${xi},6 L${xo},6 L${xo + side * 6},${H}`;
+    for (let i = 4; i >= 0; i--) {
+      const t0 = (i + 1) / 5;
+      const t1 = i / 5;
+      const ax = xi + (xo + side * 6 - xi) * t0;
+      const bx = xi + (xo + side * 6 - xi) * t1;
+      d += ` L${fmt(ax)},${H} Q${fmt((ax + bx) / 2)},${fmt(H + 12 + 14 * wv)} ${fmt(bx)},${H}`;
+    }
+    return `${d} Z`;
+  };
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {([-1, 1] as const).map((side) => {
+        const d = panelD(side);
+        return (
+          <g key={side}>
+            <Plate d={d} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.45} />
+            {wv > 0 && <path d={d} fill="url(#ht-navy)" opacity={0.75 * wv} />}
+            {/* pleats */}
+            {!lod &&
+              [0.2, 0.4, 0.6, 0.8].map((t) => {
+                const px = side * (8 + 142 * t);
+                return <path key={t} d={`M${fmt(px)},12 Q${fmt(px + side * 6)},${H * 0.5} ${fmt(px)},${H - 4}`} stroke={K} strokeWidth={w * 0.45} fill="none" opacity={0.6} />;
+              })}
+            {/* wet sheen streaks */}
+            {wv > 0 && !lod && [0.3, 0.7].map((t) => <path key={t} d={`M${fmt(side * (20 + 120 * t))},40 L${fmt(side * (24 + 120 * t))},${H * 0.6}`} stroke={ink.paper} strokeWidth={w * 0.7} opacity={0.6 * wv} strokeLinecap="round" />)}
+          </g>
+        );
+      })}
+      {/* rod with finials */}
+      <path d="M-176,4 L176,4" stroke={K} strokeWidth={w * 2.6} strokeLinecap="round" />
+      <path d="M-176,4 L176,4" stroke={ink.mustard} strokeWidth={w * 1.2} strokeLinecap="round" />
+      <circle cx={-182} cy={4} r={12} fill={ink.mustard} stroke={K} strokeWidth={w * 0.7} />
+      <circle cx={182} cy={4} r={12} fill={ink.mustard} stroke={K} strokeWidth={w * 0.7} />
+      {/* drips */}
+      {wv > 0 &&
+        Array.from({ length: 6 }, (_, i) => {
+          const dx = -130 + i * 52 + (i % 2) * 8;
+          const t = (phase * 1.3 + rnd(i, 11)) % 1;
+          const dy = H + 16 + t * 90;
+          const r = 6;
+          return (
+            <path
+              key={i}
+              opacity={wv * (1 - t * 0.6)}
+              d={`M${fmt(dx)},${fmt(dy - r * 2.2)} Q${fmt(dx + r * 1.1)},${fmt(dy - r * 0.3)} ${fmt(dx + r)},${fmt(dy + r * 0.2)} A${r},${r} 0 1,1 ${fmt(dx - r)},${fmt(dy + r * 0.2)} Q${fmt(dx - r * 1.1)},${fmt(dy - r * 0.3)} ${fmt(dx)},${fmt(dy - r * 2.2)}Z`}
+              fill={ink.paper}
+              stroke={K}
+              strokeWidth={w * 0.5}
+            />
+          );
+        })}
+    </g>
+  );
+};
+
+// ===================================================================================== WaterGlass
+
+export type WaterGlassProps = {
+  /** Bottom centre of the glass. */
+  x: number;
+  y: number;
+  /** 1 ≈ 160 px wide, 220 tall. */
+  scale?: number;
+  /** 0 = clear navy2 water; 1 = murky khaki with the outline overprint, specks and tiny comma-shaped germs. */
+  murk?: number;
+};
+
+/** A tumbler of Thames water: clear at murk 0, alarming at murk 1 (specks and little comma "germs", nothing worse). */
+export const WaterGlass: React.FC<WaterGlassProps> = ({ x, y, scale = 1, murk = 1 }) => {
+  const { w, off, lod } = useInk(scale);
+  const id = useFigureId("glass");
+  const m = clamp01(murk);
+  const glass = "M-78,-220 L78,-220 L64,0 L-64,0 Z";
+  const water = "M-73,-170 Q-36,-178 0,-170 Q36,-162 73,-170 L64,-4 L-64,-4 Z";
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      <MurkPattern id={id} sp={8} r={2.2} />
+      <Plate d={glass} fill={ink.paper} w={w} off={off * 0.5} />
+      <path d={water} fill={ink.navy2} opacity={0.55 * (1 - m) + 0.2} />
+      {m > 0 && <path d={water} fill={ink.khaki} opacity={m} />}
+      {m > 0 && <path d={water} fill={`url(#${id})`} opacity={0.5 * m} />}
+      {m > 0.3 &&
+        !lod &&
+        Array.from({ length: 9 }, (_, i) => (
+          <circle key={i} cx={fmt(-50 + rnd(i, 21) * 100)} cy={fmt(-150 + rnd(i, 22) * 130)} r={fmt(2.5 + rnd(i, 23) * 3)} fill={K} opacity={m} />
+        ))}
+      {m > 0.6 &&
+        !lod &&
+        [
+          [-30, -110, 20],
+          [26, -70, -30],
+          [-6, -40, 60],
+        ].map(([gx, gy, gd], i) => (
+          <g key={i} transform={`translate(${gx},${gy}) rotate(${gd})`} opacity={(m - 0.6) / 0.4}>
+            <path d="M-8,0 Q-2,-9 6,-4 Q10,0 4,4" stroke={K} strokeWidth={w * 0.7} fill="none" strokeLinecap="round" />
+            <path d="M6,-4 q6,-3 10,2" stroke={K} strokeWidth={w * 0.35} fill="none" />
+          </g>
+        ))}
+      {/* surface line and glass highlights */}
+      <path d="M-73,-170 Q-36,-178 0,-170 Q36,-162 73,-170" stroke={K} strokeWidth={w * 0.5} fill="none" />
+      <path d="M-56,-200 L-48,-20" stroke={ink.paper} strokeWidth={w * 1.4} opacity={0.8} strokeLinecap="round" />
+      <path d="M-62,-12 L62,-12" stroke={K} strokeWidth={w * 0.35} opacity={0.5} />
+      <path d={glass} fill="none" stroke={K} strokeWidth={w} strokeLinejoin="round" />
+    </g>
+  );
+};
+
+// ===================================================================================== SewerCrossSection
+
+export type SewerCrossSectionProps = {
+  /** Centre of the street surface (top of the road strip). Houses rise above y; the ground and tunnels fill below. */
+  x: number;
+  y: number;
+  /** Width in px; the section is about 0.18 × width above the street and 0.95 × width below it. */
+  width: number;
+  /** 0..1: the tunnels are uncovered outward from the great central sewer (0 = solid ground, 1 = the whole network). */
+  reveal?: number;
+};
+
+/** Depth (fraction of width) of the great central sewer's centre below the street. */
+export const SEWER_MAIN_DEPTH = 0.56;
+
+/**
+ * Bazalgette's network in section: a terrace street on top, then the ground cut away to show brick tunnels — street
+ * drains dropping down shafts into laterals, laterals branching into big intercepting sewers, all feeding a giant
+ * egg-shaped brick main in the centre (two tiny workers inside it for scale). Clean navy water flows along the bottoms.
+ */
+export const SewerCrossSection: React.FC<SewerCrossSectionProps> = ({ x, y, width, reveal = 1 }) => {
+  const s = width / 1000;
+  const { screen, w, off, lod } = useInk(s);
+  const id = useFigureId("sewer");
+  const rv = clamp01(reveal);
+  const D = 950;
+  const mainY = SEWER_MAIN_DEPTH * 1000;
+  // network as polylines with a tunnel diameter
+  type Tube = { d: string; r: number; arrows?: [Pt, number][] };
+  const tubes: Tube[] = [
+    // intercepting sewers into the main, both sides
+    { d: `M-520,${mainY - 20} L-130,${mainY + 10}`, r: 74 },
+    { d: `M520,${mainY - 20} L130,${mainY + 10}`, r: 74 },
+    // laterals under the street
+    { d: `M-500,250 L-330,262 Q-260,268 -230,330 L-170,${mainY - 40}`, r: 46 },
+    { d: `M500,250 L330,262 Q260,268 230,330 L170,${mainY - 40}`, r: 46 },
+    // lower branches
+    { d: `M-500,${mainY + 210} L-350,${mainY + 200} Q-280,${mainY + 190} -260,${mainY + 40}`, r: 40 },
+    { d: `M500,${mainY + 210} L350,${mainY + 200} Q280,${mainY + 190} 260,${mainY + 40}`, r: 40 },
+    // street drains: shafts from the road down to the laterals
+    { d: `M-420,48 L-420,250`, r: 26 },
+    { d: `M-300,48 L-300,258`, r: 26 },
+    { d: `M300,48 L300,258`, r: 26 },
+    { d: `M420,48 L420,250`, r: 26 },
+    { d: `M-76,48 L-76,${mainY - 180}`, r: 26 },
+    { d: `M76,48 L76,${mainY - 180}`, r: 26 },
+  ];
+  const arrows: [number, number, number][] = [
+    [-400, mainY - 14, 4],
+    [-260, mainY - 4, 4],
+    [400, mainY - 14, 176],
+    [260, mainY - 4, 176],
+    [-430, 255, 3],
+    [430, 255, 177],
+  ];
+  const egg = (rx: number, ry: number) => `M0,${-ry} C${rx * 1.05},${-ry} ${rx * 1.0},${ry * 0.2} ${rx * 0.55},${ry * 0.75} Q0,${ry * 1.15} ${-rx * 0.55},${ry * 0.75} C${-rx},${ry * 0.2} ${-rx * 1.05},${-ry} 0,${-ry} Z`;
+  const brickW = 22;
+  return (
+    <g transform={`translate(${x},${y}) scale(${s})`}>
+      <defs>
+        <pattern id={`${id}-brick`} width={40} height={20} patternUnits="userSpaceOnUse">
+          <rect width={40} height={20} fill={ink.brick} />
+          <path d="M0,0 L40,0 M0,10 L40,10 M10,0 L10,10 M30,10 L30,20" stroke={K} strokeWidth={2.6} opacity={0.7} />
+        </pattern>
+        <clipPath id={`${id}-ground`}>
+          <rect x={-500} y={40} width={1000} height={D - 40} />
+        </clipPath>
+        <clipPath id={`${id}-rev`}>
+          <circle cx={0} cy={mainY} r={rv * 1050} />
+        </clipPath>
+      </defs>
+
+      {/* terrace houses above the street */}
+      {Array.from({ length: 6 }, (_, i) => {
+        const hx = -500 + i * 166.7;
+        const hh = 120 + (i % 3) * 22;
+        return (
+          <g key={i}>
+            <Plate d={`M${hx},0 L${hx},${-hh} L${hx + 83},${-hh - 40} L${hx + 166.7},${-hh} L${hx + 166.7},0 Z`} fill={i % 2 ? ink.navy2 : ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
+            <Plate d={`M${hx + 120},${-hh - 14} L${hx + 120},${-hh - 50} L${hx + 140},${-hh - 50} L${hx + 140},${-hh - 4} Z`} fill={ink.brick} w={w * 0.7} off={off * 0.5} />
+            {!lod && [hx + 30, hx + 110].map((wx) => <rect key={wx} x={wx} y={-hh + 30} width={30} height={40} fill={ink.mustard} stroke={K} strokeWidth={w * 0.4} />)}
+            {!lod && <rect x={hx + 70} y={-60} width={30} height={60} fill={K} />}
+          </g>
+        );
+      })}
+      {/* lamp post */}
+      <path d="M-30,0 L-30,-150" stroke={K} strokeWidth={w * 1.1} />
+      <Plate d="M-44,-150 L-16,-150 L-22,-178 L-38,-178 Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
+
+      {/* ground */}
+      <Plate d={`M-500,40 L500,40 L500,${D} L-500,${D} Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.7} />
+      {!lod && [180, 420, 700, 860].map((sy, i) => <path key={sy} d={`M-500,${sy} Q-250,${sy + (i % 2 ? 14 : -14)} 0,${sy} T500,${sy}`} stroke={K} strokeWidth={w * 0.4} fill="none" opacity={0.35} />)}
+      {!lod && Array.from({ length: 26 }, (_, i) => <path key={i} d={ell(-480 + rnd(i, 31) * 960, 80 + rnd(i, 32) * 840, 7 + rnd(i, 33) * 6, 5)} fill={ink.paper} stroke={K} strokeWidth={w * 0.3} opacity={0.6} />)}
+
+      {/* the uncovered network */}
+      <g clipPath={`url(#${id}-ground)`}>
+        <g clipPath={`url(#${id}-rev)`}>
+          {/* dark cut-away halo, so the tunnels read as dug out */}
+          {tubes.map((t, i) => (
+            <path key={`o${i}`} d={t.d} stroke={K} strokeWidth={t.r + brickW * 2 + w * 2} fill="none" strokeLinejoin="round" strokeLinecap="butt" />
+          ))}
+          {tubes.map((t, i) => (
+            <path key={`b${i}`} d={t.d} stroke={`url(#${id}-brick)`} strokeWidth={t.r + brickW * 2} fill="none" strokeLinejoin="round" strokeLinecap="butt" />
+          ))}
+          {tubes.map((t, i) => (
+            <path key={`i${i}`} d={t.d} stroke={K} strokeWidth={t.r + w * 0.6} fill="none" strokeLinejoin="round" strokeLinecap="butt" />
+          ))}
+          {tubes.map((t, i) => (
+            <path key={`n${i}`} d={t.d} stroke={ink.navy} strokeWidth={t.r} fill="none" strokeLinejoin="round" strokeLinecap="butt" />
+          ))}
+          {tubes.map((t, i) => (
+            <path key={`w${i}`} d={t.d} stroke={ink.navy2} strokeWidth={t.r * 0.32} fill="none" strokeLinejoin="round" transform={`translate(0,${fmt(t.r * 0.3)})`} />
+          ))}
+          {/* flow chevrons */}
+          {!lod &&
+            arrows.map(([ax, ay, deg], i) => (
+              <path key={i} d="M-10,-9 L4,0 L-10,9" transform={`translate(${ax},${ay}) rotate(${deg})`} stroke={ink.paper} strokeWidth={w * 0.7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
+            ))}
+
+          {/* the great main, end-on: a giant egg of brick */}
+          <g transform={`translate(0,${mainY})`}>
+            <path d={egg(204, 230)} fill={K} />
+            <path d={egg(196, 222)} fill={`url(#${id}-brick)`} />
+            {Array.from({ length: 32 }, (_, i) => {
+              const a = (i / 32) * Math.PI * 2;
+              return <path key={i} d={`M${fmt(Math.cos(a) * 150)},${fmt(Math.sin(a) * 170 - 4)} L${fmt(Math.cos(a) * 202)},${fmt(Math.sin(a) * 228 - 4)}`} stroke={K} strokeWidth={w * 0.45} opacity={0.7} />;
+            })}
+            <path d={egg(154, 176)} fill={K} />
+            <path d={egg(146, 168)} fill={ink.navy} />
+            <path d={egg(146, 168)} fill="url(#ht-navy)" opacity={0.6} />
+            {/* the arch ring keystone */}
+            <Plate d="M-16,-226 L16,-226 L11,-172 L-11,-172 Z" fill={ink.khaki} w={w * 0.7} off={off * 0.4} />
+            {/* water channel and the walkway ledges */}
+            <path d="M-108,112 Q0,178 108,112 Z" fill={ink.navy2} stroke={K} strokeWidth={w * 0.5} />
+            {!lod && <path d="M-60,134 q12,-6 24,0 t24,0 M12,140 q12,-6 24,0 t24,0" stroke={ink.paper} strokeWidth={w * 0.5} fill="none" />}
+            <path d="M-140,74 L-70,74 M140,74 L70,74" stroke={ink.khaki} strokeWidth={w * 1.8} />
+            {/* two tiny workers for scale */}
+            <ParentScale.Provider value={screen}>
+              <Worker x={-98} y={70} scale={0.3} pose="dig" />
+              <Worker x={100} y={70} scale={0.3} facing="left" pose="hang" />
+            </ParentScale.Provider>
+          </g>
+        </g>
+      </g>
+
+      {/* street strip */}
+      <Plate d="M-500,0 L500,0 L500,40 L-500,40 Z" fill={ink.navy} w={w} off={off * 0.6} ht="ht-navy" htOpacity={0.5} />
+      {!lod && Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-470 + i * 62},20 l30,0`} stroke={ink.paper} strokeWidth={w * 0.6} opacity={0.7} />)}
+      <path d="M-500,0 L500,0" stroke={ink.paper} strokeWidth={w * 0.5} transform="translate(0,4)" />
+      {/* drain grates where the shafts meet the road */}
+      {[-420, -300, -76, 76, 300, 420].map((gx) => (
+        <rect key={gx} x={gx - 16} y={30} width={32} height={10} fill={K} />
+      ))}
+      <rect x={-500} y={-230} width={1000} height={D + 230} fill="none" stroke={K} strokeWidth={w} />
+    </g>
+  );
+};
+
+// ===================================================================================== VictorianSkyline
+
+export type VictorianSkylineProps = {
+  /** Centre of the ground line. The skyline rises above y. */
+  x: number;
+  y: number;
+  /** Width in px (heights scale with it: 1000 wide ≈ 380 tall, or ≈ 560 with modern towers). */
+  width: number;
+  /** false: 1858, chimneys, spires, St Paul's and the clock tower. true: the same old landmarks among glass towers, the Shard, the Gherkin and the Eye. */
+  modern?: boolean;
+};
+
+export const VictorianSkyline: React.FC<VictorianSkylineProps> = ({ x, y, width, modern = false }) => {
+  const s = width / 1000;
+  const { w, off, lod } = useInk(s);
+  const back = ink.navy2;
+  const front = ink.navy;
+  const roofs = (base: number, seed: number, color: string, hMin: number, hVar: number) =>
+    Array.from({ length: 12 }, (_, i) => {
+      const hx = -500 + i * 84;
+      const hh = hMin + rnd(i, seed) * hVar;
+      const pitch = rnd(i, seed + 1) > 0.5;
+      const d = pitch ? `M${hx},${base} L${hx},${base - hh} L${hx + 42},${base - hh - 30} L${hx + 84},${base - hh} L${hx + 84},${base} Z` : `M${hx},${base} L${hx},${base - hh} L${hx + 84},${base - hh} L${hx + 84},${base} Z`;
+      return (
+        <g key={`${seed}-${i}`}>
+          <Plate d={d} fill={color} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+          {!modern && <Plate d={`M${hx + 56},${base - hh + 2} L${hx + 56},${base - hh - 30} L${hx + 70},${base - hh - 30} L${hx + 70},${base - hh + 2} Z`} fill={color} w={w * 0.7} off={off * 0.5} />}
+          {!lod && <rect x={hx + 18} y={base - hh + 22} width={14} height={20} fill={ink.mustard} opacity={0.9} />}
+        </g>
+      );
+    });
+  return (
+    <g transform={`translate(${x},${y}) scale(${s})`}>
+      {modern && (
+        <g>
+          {/* London Eye */}
+          <circle cx={360} cy={-210} r={150} fill="none" stroke={K} strokeWidth={w * 1.1} />
+          {!lod && Array.from({ length: 12 }, (_, i) => {
+            const a = (i / 12) * Math.PI * 2;
+            return (
+              <g key={i}>
+                <path d={`M360,-210 L${fmt(360 + Math.cos(a) * 150)},${fmt(-210 + Math.sin(a) * 150)}`} stroke={K} strokeWidth={w * 0.3} />
+                <circle cx={fmt(360 + Math.cos(a) * 150)} cy={fmt(-210 + Math.sin(a) * 150)} r={8} fill={ink.mustard} stroke={K} strokeWidth={w * 0.4} />
+              </g>
+            );
+          })}
+          <path d="M300,0 L360,-210 L420,0" stroke={K} strokeWidth={w * 0.9} fill="none" />
+          {/* glass towers */}
+          {[
+            [-470, 260, 70],
+            [-380, 330, 80],
+            [-150, 300, 70],
+            [200, 280, 80],
+          ].map(([tx, th, tw]) => (
+            <g key={tx}>
+              <Plate d={`M${tx},0 L${tx},${-th} L${tx + tw},${-th} L${tx + tw},0 Z`} fill={back} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
+              {!lod && Array.from({ length: Math.floor(th / 30) }, (_, r) => <path key={r} d={`M${tx + 8},${-th + 16 + r * 30} L${tx + tw - 8},${-th + 16 + r * 30}`} stroke={ink.mustard} strokeWidth={w * 0.45} opacity={0.8} />)}
+            </g>
+          ))}
+          {/* the Shard */}
+          <Plate d="M40,0 L92,-560 L150,0 Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.25} />
+          {!lod && <path d="M80,-400 L70,0 M100,-460 L110,0 M118,-260 L132,0" stroke={ink.paper} strokeWidth={w * 0.4} opacity={0.7} />}
+          {/* the Gherkin */}
+          <Plate d="M-80,0 Q-120,-180 -40,-300 Q40,-180 0,0 Z" fill={ink.navy2} w={w} off={off} />
+          {!lod && <path d="M-92,-60 L-10,-170 M-100,-130 L-30,-240 M-80,-20 L0,-100" stroke={ink.mustard} strokeWidth={w * 0.6} />}
+        </g>
+      )}
+      {/* St Paul's: drum, dome, lantern */}
+      <g transform="translate(-250,0)">
+        <Plate d="M-90,0 L-90,-140 L90,-140 L90,0 Z" fill={back} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
+        <Plate d="M-62,-140 L-62,-196 L62,-196 L62,-140 Z" fill={back} w={w} off={off} />
+        {!lod && [-46, -24, 0, 24, 46].map((cx) => <path key={cx} d={`M${cx},-146 L${cx},-190`} stroke={K} strokeWidth={w * 0.4} />)}
+        <Plate d="M-66,-196 Q-66,-300 0,-306 Q66,-300 66,-196 Z" fill={back} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
+        <Plate d="M-12,-304 L12,-304 L10,-346 L-10,-346 Z" fill={back} w={w * 0.8} off={off * 0.5} />
+        <path d="M0,-346 L0,-374 M-8,-364 L8,-364" stroke={K} strokeWidth={w * 0.7} />
+        {/* its two west towers */}
+        {[-80, 80].map((tx) => (
+          <Plate key={tx} d={`M${tx - 14},-140 L${tx - 14},-210 L${tx},-238 L${tx + 14},-210 L${tx + 14},-140 Z`} fill={back} w={w * 0.8} off={off * 0.5} />
+        ))}
+      </g>
+      {/* church spires */}
+      {[-430, 20, 250].map((sx) => (
+        <Plate key={sx} d={`M${sx - 16},0 L${sx - 16},-180 L${sx},-290 L${sx + 16},-180 L${sx + 16},0 Z`} fill={back} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
+      ))}
+      {/* the clock tower, small and far */}
+      <g transform="translate(470,0)">
+        <Plate d="M-16,0 L-16,-260 L16,-260 L16,0 Z" fill={back} w={w} off={off} />
+        <Plate d="M-21,-260 L21,-260 L21,-300 L-21,-300 Z" fill={back} w={w} off={off} />
+        <circle cx={0} cy={-280} r={13} fill={ink.mustard} stroke={K} strokeWidth={w * 0.5} />
+        <Plate d="M-21,-300 L21,-300 L0,-350 Z" fill={front} w={w} off={off} />
+      </g>
+      {/* rooftops, back then front */}
+      {roofs(-40, 41, back, 90, 60)}
+      {roofs(0, 51, front, 50, 50)}
+      {/* 1858 coal smoke from the chimneys (soft paper puffs, not stink) */}
+      {!modern &&
+        !lod &&
+        [-380, -130, 150, 330].map((cx, i) => (
+          <g key={cx} opacity={0.85}>
+            {[0, 1, 2].map((k) => (
+              <circle key={k} cx={cx + k * 14} cy={-150 - i * 6 - k * 26} r={12 + k * 5} fill={ink.paper} stroke={K} strokeWidth={w * 0.4} />
+            ))}
+          </g>
+        ))}
+    </g>
+  );
+};
+
+// ===================================================================================== Bridge
+
+/** Height of the deck surface above the water line, px. Stand people at y - BRIDGE_DECK. */
+export const BRIDGE_DECK = 110;
+
+export type BridgeProps = {
+  /** Centre of the bridge at the water line. */
+  x: number;
+  y: number;
+  /** Total width in px; arches are added to fit (about one per 190 px). */
+  width: number;
+};
+
+/** A stone river bridge: khaki piers and arches, a balustraded parapet and lamp posts. Not scaled: width only. */
+export const Bridge: React.FC<BridgeProps> = ({ x, y, width }) => {
+  const { w, off, lod } = useInk(1);
+  const n = Math.max(2, Math.round(width / 190));
+  const span = width / n;
+  const x0 = -width / 2;
+  const deck = -BRIDGE_DECK;
+  let body = `M${x0},${deck} L${-x0},${deck} L${-x0},0`;
+  for (let i = n - 1; i >= 0; i--) {
+    const ax = x0 + i * span;
+    const pier = span * 0.14;
+    body += ` L${fmt(ax + span - pier / 2)},0 Q${fmt(ax + span - pier / 2)},${fmt(deck + 26)} ${fmt(ax + span / 2)},${fmt(deck + 24)} Q${fmt(ax + pier / 2)},${fmt(deck + 26)} ${fmt(ax + pier / 2)},0`;
+  }
+  body += ` L${x0},0 Z`;
+  return (
+    <g transform={`translate(${x},${y})`}>
+      <Plate d={body} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.55} />
+      {/* deck edge */}
+      <Plate d={`M${x0 - 6},${deck} L${-x0 + 6},${deck} L${-x0 + 6},${deck + 14} L${x0 - 6},${deck + 14} Z`} fill={ink.navy2} w={w * 0.8} off={off * 0.5} />
+      {/* balustrade */}
+      <path d={`M${x0},${deck - 40} L${-x0},${deck - 40}`} stroke={K} strokeWidth={w * 1.6} strokeLinecap="round" />
+      <path d={`M${x0},${deck - 40} L${-x0},${deck - 40}`} stroke={ink.khaki} strokeWidth={w * 0.7} strokeLinecap="round" />
+      {!lod &&
+        Array.from({ length: Math.floor(width / 22) }, (_, i) => {
+          const bx = x0 + 11 + i * 22;
+          return <path key={i} d={`M${bx},${deck - 36} L${bx},${deck - 2}`} stroke={K} strokeWidth={w * 0.6} />;
+        })}
+      {/* lamp posts over the piers */}
+      {Array.from({ length: n + 1 }, (_, i) => {
+        const lx = x0 + i * span;
+        return (
+          <g key={i}>
+            <path d={`M${fmt(lx)},${deck} L${fmt(lx)},${deck - 110}`} stroke={K} strokeWidth={w * 0.9} />
+            <Plate d={`M${fmt(lx - 12)},${deck - 110} L${fmt(lx + 12)},${deck - 110} L${fmt(lx + 8)},${deck - 136} L${fmt(lx - 8)},${deck - 136} Z`} fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
+          </g>
+        );
+      })}
+    </g>
+  );
+};
diff --color -ruN docs/superpowers/sdd-ep10/snap/base1/src/kit/figures/Victorian.tsx src/kit/figures/Victorian.tsx
--- docs/superpowers/sdd-ep10/snap/base1/src/kit/figures/Victorian.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Victorian.tsx	2026-12-07 23:25:44
@@ -0,0 +1,476 @@
+import React from "react";
+import { ink } from "../palette";
+import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";
+import { Arm, ArmSpec, Shoe } from "./human";
+import { MedExpression, SoftCap } from "./medieval";
+import { armTo, dirOf, Facing, Head1859, legRig, LegMode, LegPts, Neck1859, RIG } from "./pigwar";
+
+/**
+ * Ep 10 (The Great Stink, London 1858) people. Same rig as the Ep 7/8 Londoners and settlers: feet at y = 0, hips at
+ * -140, shoulders at -232, head centre at (0, -270). Scale 1 ≈ 300 px to the crown (top hats stand ~80 px taller).
+ *
+ * - Gentleman1858: a London gentleman in a navy2 frock coat, brick waistcoat and tall black top hat.
+ * - MP: a Member of Parliament in a black (navy/outline) frock coat, grey trousers and top hat. `variant` 0/1/2 changes
+ *   whiskers and waistcoat so a bench of MPs is not a row of clones.
+ * - Worker: a labourer in a cap, rolled shirt sleeves, waistcoat and neckerchief.
+ * - Bazalgette: Joseph Bazalgette, engineer: mutton-chops and a walrus moustache, top hat, the sewer plans.
+ *
+ * Built on shared / human / medieval / pigwar; nothing here is used by Ep 1–9.
+ */
+
+const { HIP_Y, SH_Y, SH_X, HEAD_Y } = RIG;
+const K = ink.outline;
+
+const useInk = (scale: number) => {
+  const screen = useScreenScale(scale);
+  return { w: strokeFor(screen, Math.abs(scale)), off: offFor(screen, Math.abs(scale)), lod: screen < 0.45 };
+};
+
+/** Trouser leg with a boot; any fill and halftone strength. */
+const VLeg: React.FC<{ l: LegPts; color: string; ht?: string; htOpacity?: number; width?: number; w: number; off: number }> = ({ l, color, ht, htOpacity = 0.3, width = 22, w, off }) => (
+  <g>
+    <Limb d={`M${fmt(l.hip[0])},${fmt(l.hip[1])} L${fmt(l.knee[0])},${fmt(l.knee[1])} L${fmt(l.ankle[0])},${fmt(l.ankle[1])}`} width={width} color={color} w={w} off={off} ht={ht} htOpacity={htOpacity} />
+    <Shoe f={l.foot} t={l.toe} kind="boot" w={w} off={off} />
+  </g>
+);
+
+/** A knee-length frock coat over a waistcoat, shirt front and cravat. `top` = collar line. */
+const FrockCoat: React.FC<{
+  top: number;
+  hipY: number;
+  coat: string;
+  coatHt?: string;
+  coatHtOpacity?: number;
+  vest: string;
+  vestHt?: string;
+  cravat?: string;
+  chain?: boolean;
+  w: number;
+  off: number;
+  lod: boolean;
+}> = ({ top, hipY, coat, coatHt, coatHtOpacity = 0.45, vest, vestHt, cravat = K, chain, w, off, lod }) => {
+  const skirt = -64;
+  const body = `M-33,${top} L33,${top} Q42,${top + 50} 37,${hipY} L45,${skirt} Q0,${skirt + 6} -45,${skirt} L-37,${hipY} Q-42,${top + 50} -33,${top} Z`;
+  const front = `M-15,${top + 2} L15,${top + 2} L19,${hipY - 2} L0,${hipY + 6} L-19,${hipY - 2} Z`;
+  return (
+    <g>
+      <Plate d={body} fill={coat} w={w} off={off} ht={coatHt} htOpacity={coatHtOpacity} />
+      <Plate d={front} fill={vest} w={w * 0.8} off={off * 0.6} ht={vestHt} htOpacity={0.35} />
+      {!lod && [top + 40, top + 58, top + 76].map((by) => <circle key={by} cx={0} cy={by} r={2.5} fill={K} />)}
+      {chain && !lod && <path d={`M-2,${top + 60} Q-10,${top + 72} -16,${top + 64}`} stroke={ink.mustard} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />}
+      {/* shirt front and cravat */}
+      <Plate d={`M-9,${top} L9,${top} L0,${top + 26} Z`} fill={ink.paper} w={w * 0.6} off={0} />
+      <Plate d={`M-11,${top + 2} L11,${top + 2} L4,${top + 10} L0,${top + 22} L-4,${top + 10} Z`} fill={cravat} w={w * 0.5} off={0} />
+      {/* wide lapels */}
+      <path d={`M-15,${top + 2} L-6,${top + 40} L-24,${top + 24} L-22,${top + 4} Z M15,${top + 2} L6,${top + 40} L24,${top + 24} L22,${top + 4} Z`} fill={coat} stroke={K} strokeWidth={w * 0.5} strokeLinejoin="round" />
+      {/* skirt seam */}
+      {!lod && <path d={`M0,${hipY + 6} L0,${skirt + 3}`} stroke={K} strokeWidth={w * 0.45} opacity={0.7} />}
+      <path d={`M-37,${hipY} Q0,${hipY + 8} 37,${hipY}`} stroke={K} strokeWidth={w * 0.4} fill="none" opacity={0.55} />
+    </g>
+  );
+};
+
+/** A tall Victorian stovepipe hat in head-local units, brim at y ≈ -20, crown at y ≈ -106. */
+const TopHat: React.FC<{ w: number; off: number; band?: string; sheen?: string }> = ({ w, band = K, sheen = ink.navy2 }) => (
+  <g transform="translate(0,-5)">
+    <Plate d="M-23,-22 L-25,-106 Q0,-110 25,-106 L23,-22 Z" fill={K} w={w} off={0} />
+    <path d="M-17,-98 L-16,-36" stroke={sheen} strokeWidth={w * 0.9} opacity={0.9} strokeLinecap="round" />
+    <path d="M-23,-28 L23,-28 L23,-40 L-23,-40 Z" fill={band} stroke={K} strokeWidth={w * 0.3} />
+    <Plate d="M-42,-18 Q-46,-30 -24,-26 L24,-26 Q46,-30 42,-18 Q20,-12 0,-14 Q-20,-12 -42,-18 Z" fill={K} w={w} off={0} />
+  </g>
+);
+
+type WhiskerKind = "chops" | "beard" | "walrus" | "moustache" | "none";
+
+/** Facial hair in head-local units (head 26 × 30). Leaves the eyes and the centre of the mouth clear unless walrus. */
+const Whiskers: React.FC<{ kind: WhiskerKind; w: number }> = ({ kind, w }) => {
+  if (kind === "none") return null;
+  const chops = "M-27,-6 L-18,-6 Q-14,16 -20,30 Q-29,24 -29,8Z M27,-6 L18,-6 Q14,16 20,30 Q29,24 29,8Z";
+  return (
+    <g>
+      {(kind === "chops" || kind === "walrus") && <path d={chops} fill={K} stroke={K} strokeWidth={w * 0.4} strokeLinejoin="round" />}
+      {kind === "beard" && <path d="M-27,0 Q-28,46 0,50 Q28,46 27,0 Q22,24 12,26 Q0,30 -12,26 Q-22,24 -27,0Z" fill={K} />}
+      {(kind === "walrus" || kind === "moustache") && (
+        <path
+          d={kind === "walrus" ? "M1,11 Q-10,8 -24,22 Q-12,20 -2,17 L4,17 Q14,20 26,22 Q14,8 3,11Z" : "M1,12 Q-8,10 -14,17 Q-6,16 1,15 Q8,16 16,17 Q10,10 3,12Z"}
+          fill={K}
+          stroke={K}
+          strokeWidth={w * 0.3}
+          strokeLinejoin="round"
+        />
+      )}
+    </g>
+  );
+};
+
+/** A queasy khaki halftone over the lower face (for anyone caught in the stink). */
+const Queasy: React.FC = () => <path d={ell(0, 16, 21, 11)} fill="url(#ht-khaki)" opacity={0.75} />;
+
+/** Little cough puffs: outlined paper clouds and burst ticks, starting at (x, y), heading +x. */
+const CoughPuffs: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
+  <g>
+    {[
+      [0, 0, 8],
+      [18, -8, 11],
+      [38, 2, 9],
+    ].map(([dx, dy, r]) => (
+      <circle key={dx} cx={x + dx} cy={y + dy} r={r} fill={ink.paper} stroke={K} strokeWidth={w * 0.55} />
+    ))}
+    <path d={`M${x + 52},${y - 18} L${x + 64},${y - 26} M${x + 56},${y + 2} L${x + 70},${y + 2} M${x + 52},${y + 18} L${x + 64},${y + 26}`} stroke={K} strokeWidth={w * 0.6} strokeLinecap="round" />
+  </g>
+);
+
+// ===================================================================================== Gentleman1858
+
+export type Gentleman1858Pose = "pinch" | "reel" | "relief";
+
+export type Gentleman1858Props = {
+  /** Foot centre. */
+  x: number;
+  y: number;
+  /** 1 ≈ 300 px to the crown of the head (the top hat adds ~85). */
+  scale?: number;
+  facing?: Facing;
+  /**
+   * "pinch": pinching his nose shut, eyes squeezed, a queasy khaki tint on his face (beat 1);
+   * "reel": recoiling backwards with a hanky clamped over his face, hat jumping off his head (beat 4);
+   * "relief": nose let go, smiling, thumb at his lapel (beat 11).
+   */
+  pose?: Gentleman1858Pose;
+};
+
+export const Gentleman1858: React.FC<Gentleman1858Props> = ({ x, y, scale = 1, facing = "right", pose = "pinch" }) => {
+  const { w, off, lod } = useInk(scale);
+  const dir = dirOf(facing);
+  const mode: LegMode = pose === "reel" ? "wide" : "stand";
+  const [legB, legF] = legRig(mode);
+  const shY = SH_Y;
+  const SB: Pt = [-SH_X, shY];
+  const SF: Pt = [SH_X, shY];
+  const top = shY - 4;
+  const headY = HEAD_Y;
+  const hangB: ArmSpec = { elbow: armTo(SB, [-32, shY + 84], 1), hand: [-32, shY + 84], shape: "fist" };
+  let armB = hangB;
+  let armF: ArmSpec;
+  let ex: MedExpression = "neutral";
+  let tilt = 0;
+  let lean = 0;
+  switch (pose) {
+    case "pinch":
+      armF = { elbow: [44, shY + 28], hand: [10, headY + 12], shape: "grip", handDeg: -100 };
+      ex = "strain";
+      tilt = -5;
+      break;
+    case "reel":
+      armB = { elbow: [-56, shY + 10], hand: [-94, shY - 6], shape: "open", handDeg: 190 };
+      armF = { elbow: [50, shY + 30], hand: [22, headY + 22], shape: "grip", handDeg: -110 };
+      ex = "dazed";
+      tilt = -8;
+      lean = -12;
+      break;
+    default:
+      armF = { elbow: [40, shY + 50], hand: [12, shY + 30], shape: "fist", handDeg: -60 };
+      ex = "relieved";
+      tilt = 4;
+  }
+  const sleeve = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={19} color={ink.navy2} w={w} off={off} ht="ht-navy" cuff={ink.paper} handR={10} />;
+  const hat = pose === "reel" ? "translate(-24,-46) rotate(-26)" : "";
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <VLeg l={legB} color={ink.khaki} ht="ht-khaki" w={w} off={off} />
+      <VLeg l={legF} color={ink.khaki} ht="ht-khaki" w={w} off={off} />
+      <g transform={`rotate(${lean},0,${HIP_Y})`}>
+        {sleeve(SB, armB)}
+        <Neck1859 headY={headY} collarY={top + 6} w={w} off={off} />
+        <FrockCoat top={top} hipY={HIP_Y} coat={ink.navy2} coatHt="ht-navy" vest={ink.brick} vestHt="ht-brick" chain w={w} off={off} lod={lod} />
+        <g transform={`translate(0,${headY}) rotate(${tilt})`}>
+          <Head1859 ex={ex} w={w} off={off} lod={lod}>
+            {pose !== "relief" && !lod && <Queasy />}
+            <Whiskers kind="moustache" w={w} />
+            {pose === "reel" && (
+              <g>
+                <Plate d="M-8,6 L46,0 L42,46 L-6,44 Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} />
+                {!lod && <path d="M-1,11 L39,7 L36,39 L1,38 Z" fill="none" stroke={ink.brick} strokeWidth={w * 0.45} strokeDasharray="4 3" />}
+              </g>
+            )}
+            <g transform={hat}>
+              <TopHat w={w} off={off} />
+            </g>
+          </Head1859>
+        </g>
+        {sleeve(SF, armF)}
+      </g>
+    </g>
+  );
+};
+
+// ===================================================================================== MP
+
+export type MPPose = "cough" | "fan" | "gesture" | "vote";
+
+export type MPProps = {
+  /** Foot centre. */
+  x: number;
+  y: number;
+  /** 1 ≈ 300 px to the crown (top hat adds ~85). */
+  scale?: number;
+  facing?: Facing;
+  /**
+   * "cough": hunched, fist at his mouth, cough puffs (beat 5); "fan": wafting an order paper at his face (beat 5);
+   * "gesture": arm out, pointing (beat 7, at the map); "vote": hand shot straight up (beat 9).
+   */
+  pose?: MPPose;
+  /** 0 = mutton-chops + mustard waistcoat, 1 = full beard + brick waistcoat, 2 = moustache + khaki waistcoat. */
+  variant?: 0 | 1 | 2;
+  /** 0..1 loop phase for "fan" (the paper flaps). Use (frame / 15) % 1. */
+  phase?: number;
+};
+
+const MP_LOOK: { whiskers: WhiskerKind; vest: string; vestHt: string }[] = [
+  { whiskers: "chops", vest: ink.mustard, vestHt: "ht-khaki" },
+  { whiskers: "beard", vest: ink.brick, vestHt: "ht-brick" },
+  { whiskers: "moustache", vest: ink.khaki, vestHt: "ht-khaki" },
+];
+
+export const MP: React.FC<MPProps> = ({ x, y, scale = 1, facing = "right", pose = "cough", variant = 0, phase = 0 }) => {
+  const { w, off, lod } = useInk(scale);
+  const dir = dirOf(facing);
+  const look = MP_LOOK[variant] ?? MP_LOOK[0];
+  const [legB, legF] = legRig(pose === "gesture" ? "wide" : "stand");
+  const shY = SH_Y;
+  const SB: Pt = [-SH_X, shY];
+  const SF: Pt = [SH_X, shY];
+  const top = shY - 4;
+  const headY = HEAD_Y;
+  const armB: ArmSpec = { elbow: armTo(SB, [-30, shY + 84], 1), hand: [-30, shY + 84], shape: "fist" };
+  let armF: ArmSpec;
+  let ex: MedExpression = "neutral";
+  let tilt = 0;
+  let lean = 0;
+  const fanDeg = -18 + Math.sin(phase * Math.PI * 2) * 22;
+  switch (pose) {
+    case "cough":
+      armF = { elbow: [50, shY + 30], hand: [26, headY + 20], shape: "fist", handDeg: -120 };
+      ex = "strain";
+      tilt = 10;
+      lean = 9;
+      break;
+    case "fan":
+      armF = { elbow: [58, shY + 22], hand: [58, headY + 4], shape: "grip", handDeg: -90 };
+      ex = "weary";
+      tilt = -4;
+      break;
+    case "gesture":
+      armF = { elbow: [62, shY - 8], hand: [104, shY - 26], shape: "point" };
+      ex = "stern";
+      tilt = -4;
+      break;
+    default:
+      armF = { elbow: [38, shY - 44], hand: [44, shY - 96], shape: "open", handDeg: -90 };
+      ex = "relieved";
+      tilt = -3;
+  }
+  const sleeve = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={19} color={ink.navy} w={w} off={off} cuff={ink.paper} handR={10} />;
+  const grey = ink.navy2;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <VLeg l={legB} color={grey} ht="ht-navy" htOpacity={0.6} w={w} off={off} />
+      <VLeg l={legF} color={grey} ht="ht-navy" htOpacity={0.6} w={w} off={off} />
+      <g transform={`rotate(${lean},0,${HIP_Y})`}>
+        {sleeve(SB, armB)}
+        <Neck1859 headY={headY} collarY={top + 6} w={w} off={off} />
+        <FrockCoat top={top} hipY={HIP_Y} coat={ink.navy} vest={look.vest} vestHt={look.vestHt} chain={variant === 0} w={w} off={off} lod={lod} />
+        <g transform={`translate(0,${headY}) rotate(${tilt})`}>
+          <Head1859 ex={ex} w={w} off={off} lod={lod}>
+            {(pose === "cough" || pose === "fan") && !lod && <Queasy />}
+            <Whiskers kind={look.whiskers} w={w} />
+            <TopHat w={w} off={off} band={variant === 1 ? ink.navy2 : K} />
+          </Head1859>
+        </g>
+        {pose === "fan" && (
+          <g transform={`translate(${fmt(armF.hand[0])},${fmt(armF.hand[1])}) rotate(${fmt(fanDeg)})`}>
+            <Plate d="M-8,-4 L52,-14 L58,40 L-2,48 Z" fill={ink.paper} w={w * 0.75} off={off * 0.4} />
+            {!lod && <path d="M6,6 L46,0 M8,18 L48,12 M10,30 L50,24" stroke={K} strokeWidth={w * 0.3} opacity={0.6} />}
+          </g>
+        )}
+        {pose === "fan" && !lod && <path d="M96,-300 Q112,-270 98,-238 M110,-310 Q130,-270 112,-228" stroke={K} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />}
+        {sleeve(SF, armF)}
+        {pose === "cough" && <CoughPuffs x={44} y={headY + 18} w={w} />}
+        {pose === "vote" && !lod && <path d="M70,-350 L84,-360 M74,-326 L92,-326 M18,-352 L8,-366" stroke={K} strokeWidth={w * 0.6} strokeLinecap="round" />}
+      </g>
+    </g>
+  );
+};
+
+// ===================================================================================== Worker
+
+export type WorkerPose = "hang" | "dig";
+
+export type WorkerProps = {
+  /** Foot centre. */
+  x: number;
+  y: number;
+  /** 1 ≈ 300 px to the crown. */
+  scale?: number;
+  facing?: Facing;
+  /**
+   * "hang": both arms raised, gripping at WORKER_GRIP (hang a curtain rod there), cheeks puffed holding his breath (beat 6);
+   * "dig": crouched over a shovel biting into a clod of earth (beat 10).
+   */
+  pose?: WorkerPose;
+};
+
+/** Where the "hang" hands grip, worker-local (facing right): back hand and front hand. Lay a curtain rod through both. */
+export const WORKER_GRIP: [Pt, Pt] = [
+  [-30, -356],
+  [34, -360],
+];
+
+export const Worker: React.FC<WorkerProps> = ({ x, y, scale = 1, facing = "right", pose = "hang" }) => {
+  const { w, off, lod } = useInk(scale);
+  const dir = dirOf(facing);
+  const dig = pose === "dig";
+  const hipY = dig ? -122 : HIP_Y;
+  const drop = hipY - HIP_Y;
+  const [legB, legF] = legRig(dig ? "wide" : "stand", 0, hipY);
+  const shY = SH_Y + drop;
+  const SB: Pt = [-SH_X, shY];
+  const SF: Pt = [SH_X, shY];
+  const top = shY - 4;
+  const headY = HEAD_Y + drop + (dig ? 6 : 0);
+  let armB: ArmSpec;
+  let armF: ArmSpec;
+  if (dig) {
+    armB = { elbow: [-24, shY + 44], hand: [2, shY + 52], shape: "grip" };
+    armF = { elbow: [58, shY + 40], hand: [44, shY + 100], shape: "grip" };
+  } else {
+    armB = { elbow: [-50, shY - 50], hand: WORKER_GRIP[0], shape: "grip", handDeg: -90 };
+    armF = { elbow: [56, shY - 52], hand: WORKER_GRIP[1], shape: "grip", handDeg: -90 };
+  }
+  const sleeve = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={19} color={ink.paper} w={w} off={off} cuff={null} forearm={ink.skin} handR={10} />;
+  const shirt = `M-31,${top} L31,${top} Q39,${top + 50} 33,${hipY + 2} L-33,${hipY + 2} Q-39,${top + 50} -31,${top} Z`;
+  const vest = `M-30,${top + 4} L-10,${top + 4} L0,${top + 40} L10,${top + 4} L30,${top + 4} Q36,${top + 50} 32,${hipY + 4} L-32,${hipY + 4} Q-36,${top + 50} -30,${top + 4} Z`;
+  // shovel: T-grip at the back hand, shaft through the front hand, blade in a clod of earth
+  const g0: Pt = armB.hand;
+  const g1: Pt = armF.hand;
+  const ux = (g1[0] - g0[0]) / Math.hypot(g1[0] - g0[0], g1[1] - g0[1]);
+  const uy = (g1[1] - g0[1]) / Math.hypot(g1[0] - g0[0], g1[1] - g0[1]);
+  const L = (-14 - g0[1]) / uy;
+  const tip: Pt = [g0[0] + ux * L, g0[1] + uy * L];
+  const bladeDeg = (Math.atan2(uy, ux) * 180) / Math.PI;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      {dig && <Plate d={`M${fmt(tip[0] - 52)},0 Q${fmt(tip[0] - 40)},-34 ${fmt(tip[0])},-36 Q${fmt(tip[0] + 44)},-34 ${fmt(tip[0] + 56)},0 Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.6} />}
+      <VLeg l={legB} color={ink.khaki} ht="ht-khaki" width={23} w={w} off={off} />
+      <VLeg l={legF} color={ink.khaki} ht="ht-khaki" width={23} w={w} off={off} />
+      {!dig && sleeve(SB, armB)}
+      <Neck1859 headY={headY} collarY={top + 6} w={w} off={off} />
+      <Plate d={shirt} fill={ink.paper} w={w} off={off} />
+      <Plate d={vest} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
+      <path d={`M-13,${top + 2} Q0,${top + 14} 13,${top + 2} L6,${top + 20} L0,${top + 13} L-6,${top + 20} Z`} fill={ink.brick} stroke={K} strokeWidth={w * 0.45} strokeLinejoin="round" />
+      <g transform={`translate(0,${headY}) rotate(${dig ? 10 : -6})`}>
+        <Head1859 ex={dig ? "strain" : "puff"} w={w} off={off} lod={lod}>
+          <path d="M-25,12 Q-20,34 -8,32 M25,12 Q20,34 8,32" stroke={K} strokeWidth={w * 0.5} fill="none" opacity={0.5} />
+          <g transform="translate(2,-4) scale(0.88)">
+            <SoftCap color={ink.navy2} w={w / 0.88} off={off / 0.88} />
+          </g>
+        </Head1859>
+      </g>
+      {dig && (
+        <g>
+          <Limb d={`M${fmt(g0[0] - ux * 14)},${fmt(g0[1] - uy * 14)} L${fmt(tip[0] - ux * 20)},${fmt(tip[1] - uy * 20)}`} width={8} color={ink.mustard} w={w * 0.7} off={off * 0.4} />
+          <Limb d={`M${fmt(g0[0] - ux * 14 - uy * 12)},${fmt(g0[1] - uy * 14 + ux * 12)} L${fmt(g0[0] - ux * 14 + uy * 12)},${fmt(g0[1] - uy * 14 - ux * 12)}`} width={7} color={ink.mustard} w={w * 0.7} off={off * 0.4} />
+          <g transform={`translate(${fmt(tip[0])},${fmt(tip[1])}) rotate(${fmt(bladeDeg)})`}>
+            <Plate d="M-24,-15 L8,-13 Q20,0 8,13 L-24,15 Z" fill={ink.navy2} w={w * 0.8} off={off * 0.4} ht="ht-navy" htOpacity={0.4} />
+          </g>
+          {sleeve(SB, armB)}
+        </g>
+      )}
+      {sleeve(SF, armF)}
+    </g>
+  );
+};
+
+// ===================================================================================== Bazalgette
+
+export type BazalgettePose = "proud" | "plans";
+
+export type BazalgetteProps = {
+  /** Foot centre. */
+  x: number;
+  y: number;
+  /** 1 ≈ 300 px to the crown (top hat adds ~85). */
+  scale?: number;
+  facing?: Facing;
+  /**
+   * "proud": chest out, fist on hip, a rolled plan held upright like a baton (beat 10);
+   * "plans": holding the sewer plan unrolled in front of him and studying it.
+   */
+  pose?: BazalgettePose;
+};
+
+/** A plan sheet: paper with navy tunnels branching from a thick main line. Local 0..pw × 0..ph. */
+const PlanSheet: React.FC<{ pw: number; ph: number; w: number; off: number; lod: boolean }> = ({ pw, ph, w, off, lod }) => (
+  <g>
+    <Plate d={`M0,0 L${pw},0 L${pw},${ph} L0,${ph} Z`} fill={ink.paper} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.25} />
+    <path d={`M8,${ph * 0.45} Q${pw * 0.5},${ph * 0.38} ${pw - 8},${ph * 0.5}`} stroke={ink.navy} strokeWidth={w * 0.9} fill="none" />
+    {!lod &&
+      [0.2, 0.4, 0.6, 0.8].map((t) => (
+        <path key={t} d={`M${pw * t},${ph * 0.43} L${pw * t - 6},${ph * 0.12} M${pw * t},${ph * 0.45} L${pw * t + 8},${ph * 0.86}`} stroke={ink.navy2} strokeWidth={w * 0.4} fill="none" />
+      ))}
+    <path d={`M-4,-2 L-4,${ph + 2} M${pw + 4},-2 L${pw + 4},${ph + 2}`} stroke={K} strokeWidth={w * 1.6} strokeLinecap="round" />
+  </g>
+);
+
+export const Bazalgette: React.FC<BazalgetteProps> = ({ x, y, scale = 1, facing = "right", pose = "proud" }) => {
+  const { w, off, lod } = useInk(scale);
+  const dir = dirOf(facing);
+  const [legB, legF] = legRig(pose === "proud" ? "wide" : "stand");
+  const shY = SH_Y;
+  const SB: Pt = [-SH_X, shY];
+  const SF: Pt = [SH_X, shY];
+  const top = shY - 4;
+  const headY = HEAD_Y;
+  const proud = pose === "proud";
+  const armB: ArmSpec = proud ? { elbow: [-62, shY + 46], hand: [-32, HIP_Y - 6], shape: "fist", handDeg: 20 } : { elbow: [-10, shY + 56], hand: [12, shY + 52], shape: "grip", handDeg: -90 };
+  const armF: ArmSpec = proud ? { elbow: [54, shY + 46], hand: [50, shY + 6], shape: "grip", handDeg: -90 } : { elbow: [62, shY + 44], hand: [98, shY + 52], shape: "grip", handDeg: -90 };
+  const sleeve = (s: Pt, a: ArmSpec) => <Arm sh={s} a={a} width={20} color={ink.navy2} w={w} off={off} ht="ht-navy" cuff={ink.paper} handR={10} />;
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
+      <VLeg l={legB} color={ink.navy} ht="ht-navy" w={w} off={off} />
+      <VLeg l={legF} color={ink.navy} ht="ht-navy" w={w} off={off} />
+      {proud && sleeve(SB, armB)}
+      <Neck1859 headY={headY} collarY={top + 6} w={w} off={off} />
+      <FrockCoat top={top} hipY={HIP_Y} coat={ink.navy2} coatHt="ht-navy" coatHtOpacity={0.7} vest={ink.mustard} vestHt="ht-khaki" cravat={ink.brick} chain w={w} off={off} lod={lod} />
+      <g transform={`translate(0,${headY}) rotate(${proud ? -7 : 9})`}>
+        <Head1859 ex={proud ? "relieved" : "neutral"} w={w} off={off} lod={lod}>
+          <Whiskers kind="walrus" w={w} />
+          <TopHat w={w} off={off} band={ink.brick} />
+        </Head1859>
+      </g>
+      {proud && (
+        <g>
+          <Plate d={`M38,${shY - 74} L62,${shY - 74} L62,${shY + 24} L38,${shY + 24} Z`} fill={ink.paper} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.3} />
+          <path d={ell(50, shY - 74, 12, 4)} fill={ink.paper} stroke={K} strokeWidth={w * 0.6} />
+          <path d={`M37,${shY - 30} L63,${shY - 30}`} stroke={ink.brick} strokeWidth={w * 0.9} />
+          {sleeve(SF, armF)}
+        </g>
+      )}
+      {!proud && (
+        <g>
+          {sleeve(SB, armB)}
+          <g transform={`translate(10,${shY + 14}) rotate(-6)`}>
+            <PlanSheet pw={92} ph={72} w={w} off={off} lod={lod} />
+          </g>
+          {sleeve(SF, armF)}
+        </g>
+      )}
+    </g>
+  );
+};
+
+export type { Facing };
diff --color -ruN docs/superpowers/sdd-ep10/snap/base1/src/kit/figures/Westminster.tsx src/kit/figures/Westminster.tsx
--- docs/superpowers/sdd-ep10/snap/base1/src/kit/figures/Westminster.tsx	1970-01-01 08:00:00
+++ src/kit/figures/Westminster.tsx	2026-12-07 23:29:08
@@ -0,0 +1,230 @@
+import React from "react";
+import { ink } from "../palette";
+import { fmt, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
+
+/**
+ * Ep 10: the Palace of Westminster seen from across the Thames (poster silhouette), and the Commons chamber interior.
+ * Built on shared.tsx; nothing here is used by Ep 1–9.
+ */
+
+const K = ink.outline;
+
+const useInk = (scale: number) => {
+  const screen = useScreenScale(scale);
+  return { w: strokeFor(screen, Math.abs(scale)), off: offFor(screen, Math.abs(scale)), lod: screen < 0.35 };
+};
+
+// ===================================================================================== Westminster
+
+export type WestminsterProps = {
+  /** Centre of the base (the riverside terrace line, where the building meets the water). */
+  x: number;
+  y: number;
+  /** 1 ≈ 900 px wide; the clock tower stands ≈ 610 px tall, the Victoria Tower ≈ 520. */
+  scale?: number;
+};
+
+/** Facade width in local units (x from WM_LEFT to WM_RIGHT). */
+export const WM_LEFT = -460;
+export const WM_RIGHT = 440;
+/** Riverside windows of the main facade, local units (facing the viewer): aim stink ribbons that curl in here. */
+export const WESTMINSTER_WINDOWS: Pt[] = [
+  [-300, -96],
+  [-140, -96],
+  [40, -96],
+  [200, -96],
+];
+/** Centre of the clock face, local units. */
+export const WM_CLOCK: Pt = [370, -420];
+
+/** The Palace of Westminster: Victoria Tower (left), the long Gothic river front, the central spire, and the clock tower (right). */
+export const Westminster: React.FC<WestminsterProps> = ({ x, y, scale = 1 }) => {
+  const { w, off, lod } = useInk(scale);
+  const body = ink.navy2;
+  const roof = ink.navy;
+  const lit = ink.mustard;
+  // the facade's buttress pinnacles, every 40 units
+  const pins: number[] = [];
+  for (let px = -340; px <= 300; px += 40) pins.push(px);
+  const winRow = (yTop: number, h: number) =>
+    pins.slice(0, -1).filter((px) => !(px >= -240 && px < -160) && !(px >= 110 && px < 190)).map((px) => (
+      <path key={`${px}-${yTop}`} d={`M${px + 14},${yTop + h} L${px + 14},${yTop + 6} Q${px + 20},${yTop - 2} ${px + 26},${yTop + 6} L${px + 26},${yTop + h} Z`} fill={lit} stroke={K} strokeWidth={w * 0.35} />
+    ));
+  // tower helper: a pinnacled square tower
+  const pinnacle = (cx: number, base: number, h: number, wd = 10) => (
+    <Plate key={`${cx}-${base}`} d={`M${cx - wd / 2},${base} L${cx - wd / 2},${base - h * 0.55} L${cx},${base - h} L${cx + wd / 2},${base - h * 0.55} L${cx + wd / 2},${base} Z`} fill={body} w={w * 0.6} off={off * 0.4} />
+  );
+
+  return (
+    <g transform={`translate(${x},${y}) scale(${scale})`}>
+      {/* ---- the central spire (behind the facade) */}
+      <Plate d="M-62,-150 L-62,-300 L-18,-300 L-18,-150 Z" fill={body} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
+      <Plate d="M-70,-300 L-10,-300 L-40,-418 Z" fill={roof} w={w} off={off} />
+      {pinnacle(-66, -300, 40, 9)}
+      {pinnacle(-14, -300, 40, 9)}
+      {!lod && <path d="M-50,-280 L-50,-230 M-30,-280 L-30,-230" stroke={lit} strokeWidth={w * 0.9} />}
+
+      {/* ---- main river front with its roof */}
+      <Plate d="M-360,-150 L-340,-176 L300,-176 L318,-150 Z" fill={roof} w={w} off={off} />
+      <Plate d="M-360,0 L-360,-150 L320,-150 L320,0 Z" fill={body} w={w} off={off} ht="ht-navy" htOpacity={0.45} />
+      {/* two taller pavilions break the line */}
+      {[-230, 120].map((px) => (
+        <g key={px}>
+          <Plate d={`M${px},0 L${px},-196 L${px + 70},-196 L${px + 70},0 Z`} fill={body} w={w} off={off} ht="ht-navy" htOpacity={0.45} />
+          <Plate d={`M${px - 4},-196 L${px + 35},-250 L${px + 74},-196 Z`} fill={roof} w={w} off={off} />
+          {pinnacle(px + 2, -196, 34, 8)}
+          {pinnacle(px + 68, -196, 34, 8)}
+          {!lod && <path d={`M${px + 22},-120 L${px + 22},-176 Q${px + 35},-190 ${px + 48},-176 L${px + 48},-120 Z`} fill={lit} stroke={K} strokeWidth={w * 0.4} />}
+        </g>
+      ))}
+      {/* buttress pinnacles along the roofline */}
+      {pins.filter((px) => !(px > -236 && px < -156) && !(px > 114 && px < 194)).map((px) => pinnacle(px, -150, 44, 9))}
+      {/* two rows of tall Gothic windows */}
+      {!lod && winRow(-128, 40)}
+      {!lod && winRow(-70, 40)}
+      {lod && <path d="M-350,-100 L310,-100 M-350,-48 L310,-48" stroke={lit} strokeWidth={w * 1.4} strokeDasharray={`${w * 1.4} ${w * 2}`} />}
+      {/* string course */}
+      <path d="M-360,-80 L320,-80 M-360,-20 L320,-20" stroke={K} strokeWidth={w * 0.5} opacity={0.7} />
+
+      {/* ---- the Victoria Tower (left) */}
+      <Plate d="M-460,0 L-460,-450 L-350,-450 L-350,0 Z" fill={body} w={w} off={off} ht="ht-navy" htOpacity={0.5} />
+      <Plate d="M-466,-450 L-344,-450 L-344,-470 L-466,-470 Z" fill={roof} w={w} off={off} />
+      {[-462, -440, -420, -400, -380, -360].map((cx) => (
+        <path key={cx} d={`M${cx},-470 L${cx},-480 L${cx + 10},-480 L${cx + 10},-470 Z`} fill={roof} stroke={K} strokeWidth={w * 0.4} />
+      ))}
+      {pinnacle(-462, -470, 60, 14)}
+      {pinnacle(-348, -470, 60, 14)}
+      {/* flagpole and a small brick flag */}
+      <path d="M-405,-480 L-405,-560" stroke={K} strokeWidth={w * 0.7} />
+      <Plate d="M-405,-558 L-366,-552 L-405,-534 Z" fill={ink.brick} w={w * 0.5} off={off * 0.3} />
+      {!lod && [-430, -380].map((cx) => <path key={cx} d={`M${cx - 8},-150 L${cx - 8},-380 Q${cx},-394 ${cx + 8},-380 L${cx + 8},-150 Z`} fill={lit} stroke={K} strokeWidth={w * 0.4} />)}
+      {!lod && <path d="M-424,-60 L-424,-118 Q-405,-140 -386,-118 L-386,-60 Z" fill={roof} stroke={K} strokeWidth={w * 0.5} />}
+
+      {/* ---- the clock tower (right) */}
+      <Plate d="M336,0 L336,-380 L404,-380 L404,0 Z" fill={body} w={w} off={off} ht="ht-navy" htOpacity={0.5} />
+      {!lod && <path d="M352,-40 L352,-360 M370,-40 L370,-360 M388,-40 L388,-360" stroke={K} strokeWidth={w * 0.35} opacity={0.45} />}
+      {/* clock stage, slightly wider */}
+      <Plate d="M326,-376 L414,-376 L414,-466 L326,-466 Z" fill={body} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
+      <circle cx={WM_CLOCK[0]} cy={WM_CLOCK[1]} r={36} fill={lit} stroke={K} strokeWidth={w * 0.8} />
+      <circle cx={WM_CLOCK[0]} cy={WM_CLOCK[1]} r={27} fill={ink.paper} stroke={K} strokeWidth={w * 0.5} />
+      {!lod && Array.from({ length: 12 }, (_, i) => {
+        const a = (i * Math.PI) / 6;
+        return <path key={i} d={`M${fmt(370 + Math.sin(a) * 22)},${fmt(-420 - Math.cos(a) * 22)} L${fmt(370 + Math.sin(a) * 26)},${fmt(-420 - Math.cos(a) * 26)}`} stroke={K} strokeWidth={w * 0.35} />;
+      })}
+      <path d="M370,-420 L370,-438 M370,-420 L382,-414" stroke={K} strokeWidth={w * 0.6} strokeLinecap="round" />
+      {/* belfry with arched openings */}
+      <Plate d="M332,-466 L408,-466 L408,-504 L332,-504 Z" fill={body} w={w} off={off} />
+      {[346, 364, 382].map((bx) => (
+        <path key={bx} d={`M${bx},-472 L${bx},-490 Q${bx + 6},-498 ${bx + 12},-490 L${bx + 12},-472 Z`} fill={K} />
+      ))}
+      {/* the steep spire roof with corner pinnacles and a lantern */}
+      <Plate d="M326,-504 L414,-504 L392,-560 L348,-560 Z" fill={roof} w={w} off={off} />
+      <Plate d="M356,-560 L384,-560 L384,-580 L356,-580 Z" fill={body} w={w * 0.8} off={off * 0.5} />
+      <Plate d="M352,-580 L388,-580 L370,-616 Z" fill={roof} w={w * 0.8} off={off * 0.5} />
+      <path d="M370,-616 L370,-632" stroke={K} strokeWidth={w * 0.6} />
+      {pinnacle(330, -504, 34, 9)}
+      {pinnacle(410, -504, 34, 9)}
+
+      {/* ---- riverside terrace */}
+      <Plate d="M-472,0 L452,0 L452,-14 L-472,-14 Z" fill={ink.khaki} w={w} off={off * 0.6} ht="ht-khaki" htOpacity={0.5} />
+    </g>
+  );
+};
+
+// ===================================================================================== Chamber
+
+export type ChamberProps = {
+  /** Bottom centre of the scene (the floor's front edge). */
+  x: number;
+  y: number;
+  /** Width in px; the room is drawn 0.95 × width tall, above y. */
+  width: number;
+};
+
+/** Height of the chamber as a fraction of its width. */
+export const CHAMBER_H = 0.95;
+/** Bench rows the MPs stand on, as fractions: [x, y] of width from the bottom centre (y negative = up). Left side then right. */
+export const CHAMBER_BENCHES: Pt[] = [
+  [-0.36, -0.08],
+  [-0.3, -0.2],
+  [0.36, -0.08],
+  [0.3, -0.2],
+];
+
+/**
+ * The House of Commons: brick-panelled back wall with tall mustard Gothic windows, the Speaker's canopied chair in the
+ * middle, tiers of khaki ("green") benches down both sides, the Table of the House and the red floor lines.
+ */
+export const Chamber: React.FC<ChamberProps> = ({ x, y, width }) => {
+  const s = width / 1000;
+  const { w, off, lod } = useInk(s);
+  const id = useFigureId("chamber");
+  const H = 950;
+  const back = -560; // floor/back-wall junction
+  return (
+    <g transform={`translate(${x},${y}) scale(${s})`}>
+      <defs>
+        <clipPath id={id}>
+          <rect x={-500} y={-H} width={1000} height={H} />
+        </clipPath>
+      </defs>
+      <g clipPath={`url(#${id})`}>
+        {/* back wall panelling */}
+        <rect x={-500} y={-H} width={1000} height={H} fill={ink.brick} />
+        <rect x={-500} y={-H} width={1000} height={H} fill="url(#ht-navy)" opacity={0.55} />
+        {/* tall Gothic windows */}
+        {[-390, -230, 150, 310].map((wx) => (
+          <g key={wx}>
+            <Plate d={`M${wx},${back - 80} L${wx},${-H + 150} Q${wx + 40},${-H + 70} ${wx + 80},${-H + 150} L${wx + 80},${back - 80} Z`} fill={ink.mustard} w={w} off={off} ht="ht-mustard" htOpacity={0.5} />
+            {!lod && <path d={`M${wx + 40},${back - 80} L${wx + 40},${-H + 100} M${wx},${back - 170} L${wx + 80},${back - 170} M${wx},${-H + 250} L${wx + 80},${-H + 250}`} stroke={K} strokeWidth={w * 0.6} />}
+          </g>
+        ))}
+        {/* panel ribs */}
+        {!lod && [-460, -310, -150, 110, 270, 430].map((px) => <path key={px} d={`M${px},${back} L${px},${-H}`} stroke={K} strokeWidth={w * 0.4} opacity={0.5} />)}
+        {/* gallery rail */}
+        <Plate d={`M-500,${back - 40} L500,${back - 40} L500,${back - 70} L-500,${back - 70} Z`} fill={ink.navy} w={w} off={off * 0.6} />
+        {/* Speaker's chair with its tall canopy */}
+        <Plate d={`M-70,${back} L-70,${back - 150} L70,${back - 150} L70,${back} Z`} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.5} />
+        <Plate d={`M-44,${back - 20} L-44,${back - 120} L44,${back - 120} L44,${back - 20} Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.5} ht="ht-khaki" htOpacity={0.5} />
+        <Plate d={`M-84,${back - 150} L84,${back - 150} L60,${back - 230} L0,${back - 330} L-60,${back - 230} Z`} fill={ink.navy} w={w} off={off} />
+        {pinnacleSmall(-76, back - 150, w, off)}
+        {pinnacleSmall(76, back - 150, w, off)}
+        {/* floor */}
+        <path d={`M-500,${back} L500,${back} L500,0 L-500,0 Z`} fill={ink.navy2} />
+        <path d={`M-500,${back} L500,${back} L500,0 L-500,0 Z`} fill="url(#ht-navy)" opacity={0.5} />
+        {/* the red lines on the carpet, converging to the Speaker */}
+        <path d={`M-150,0 L-60,${back} M150,0 L60,${back}`} stroke={ink.brick} strokeWidth={w * 1.4} />
+        {/* Table of the House */}
+        <Plate d={`M-70,${back + 150} L70,${back + 150} L90,${back + 230} L-90,${back + 230} Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
+        <Plate d={`M-90,${back + 230} L90,${back + 230} L90,${back + 262} L-90,${back + 262} Z`} fill={ink.navy} w={w} off={off * 0.5} />
+        {/* the mace on the table */}
+        <path d={`M-50,${back + 190} L46,${back + 186}`} stroke={ink.mustard} strokeWidth={w * 1.6} strokeLinecap="round" />
+        <circle cx={52} cy={back + 186} r={12} fill={ink.mustard} stroke={K} strokeWidth={w * 0.6} />
+        {/* tiers of benches down both sides, in perspective toward the Speaker */}
+        {[-1, 1].map((side) =>
+          [0, 1, 2, 3].map((i) => {
+            const yb = -60 - i * 120;
+            const inner = 180 + i * 30;
+            const outer = 520;
+            const sx = (v: number) => side * v;
+            const seat = `M${sx(inner)},${yb} L${sx(outer)},${yb + 30} L${sx(outer)},${yb - 6} L${sx(inner)},${yb - 30} Z`;
+            const backrest = `M${sx(inner + 8)},${yb - 30} L${sx(outer)},${yb - 6} L${sx(outer)},${yb - 70} L${sx(inner + 8)},${yb - 80} Z`;
+            const riser = `M${sx(inner)},${yb} L${sx(outer)},${yb + 30} L${sx(outer)},${yb + 80} L${sx(inner)},${yb + 50} Z`;
+            return (
+              <g key={`${side}-${i}`}>
+                <Plate d={riser} fill={ink.navy} w={w} off={off * 0.6} />
+                <Plate d={backrest} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.6} />
+                <Plate d={seat} fill={ink.khaki} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
+              </g>
+            );
+          }),
+        )}
+      </g>
+      <rect x={-500} y={-H} width={1000} height={H} fill="none" stroke={K} strokeWidth={w} />
+    </g>
+  );
+};
+
+const pinnacleSmall = (cx: number, base: number, w: number, off: number) => (
+  <Plate d={`M${cx - 7},${base} L${cx - 7},${base - 50} L${cx},${base - 80} L${cx + 7},${base - 50} L${cx + 7},${base} Z`} fill={ink.navy} w={w * 0.6} off={off * 0.4} />
+);
--- docs/superpowers/sdd-ep10/snap/base1/src/CastSheetEp10.tsx	1970-01-01 08:00:00
+++ src/CastSheetEp10.tsx	2026-12-07 23:29:41
@@ -0,0 +1,116 @@
+import React from "react";
+import { Paper } from "./kit/Paper";
+import { HalftoneDefs } from "./kit/Halftone";
+import { SafeAreaGuide } from "./kit/SafeAreaGuide";
+import { bodyFont, titleFont } from "./kit/fonts";
+import { ink } from "./kit/palette";
+import { ParentScale } from "./kit/figures/shared";
+import { Bazalgette, Gentleman1858, MP, MPPose, Worker } from "./kit/figures/Victorian";
+import { Chamber, Westminster } from "./kit/figures/Westminster";
+import { Bridge, Curtain, Debris, OUTFLOW_DROP, SewerCrossSection, SewerOutflow, StinkRibbon, Thames, Thermometer, VictorianSkyline, WaterGlass } from "./kit/figures/StinkProps";
+
+const Label: React.FC<{ x: number; y: number; children: React.ReactNode; size?: number; color?: string }> = ({ x, y, children, size = 16, color = ink.outline }) => (
+  <text x={x} y={y} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1.2} fill={color}>
+    {children}
+  </text>
+);
+
+const Ground: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
+  <path d={`M${x0},${y} L${x1},${y}`} stroke={ink.outline} strokeWidth={3} opacity={0.5} />
+);
+
+const R1A = 330;
+const R1B = 570;
+const R2 = 880;
+const RIVER = 965;
+const R3 = 1205;
+const SKY = 1888;
+
+const MP_POSES: MPPose[] = ["cough", "fan", "gesture", "vote"];
+
+/** Ep 10 design-review sheet: The Great Stink, London 1858. */
+export const CastSheetEp10: React.FC = () => (
+  <Paper>
+    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
+      <HalftoneDefs />
+      <text x={70} y={104} fontFamily={titleFont} fontSize={56} fill={ink.brick}>
+        CAST SHEET
+      </text>
+      <text x={1010} y={100} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
+        WEIRD HISTORY · EP10
+      </text>
+
+      {/* Row 1a: the gentleman's three poses, the worker, stink ribbons */}
+      <Ground x0={50} x1={1030} y={R1A} />
+      {(["pinch", "reel", "relief"] as const).map((p, i) => (
+        <g key={p}>
+          <Gentleman1858 x={100 + i * 140} y={R1A} scale={0.5} pose={p} />
+          <Label x={100 + i * 140} y={R1A + 24}>GENT · {p.toUpperCase()}</Label>
+        </g>
+      ))}
+      <Worker x={560} y={R1A} scale={0.5} pose="hang" />
+      <path d="M535,152 L600,150" stroke={ink.outline} strokeWidth={7} strokeLinecap="round" />
+      <Label x={560} y={R1A + 24}>WORKER · HANG</Label>
+      <Worker x={680} y={R1A} scale={0.5} pose="dig" />
+      <Label x={700} y={R1A + 24}>WORKER · DIG</Label>
+      {[0, 0.33, 0.66].map((ph, i) => (
+        <StinkRibbon key={ph} x={850 + i * 60} y={R1A} scale={0.7} phase={ph} length={240 - i * 30} />
+      ))}
+      <Label x={910} y={R1A + 24}>STINK RIBBONS</Label>
+
+      {/* Row 1b: an MP in each pose (three looks), Bazalgette */}
+      <Ground x0={50} x1={1030} y={R1B} />
+      {MP_POSES.map((p, i) => (
+        <g key={p}>
+          <MP x={95 + i * 130} y={R1B} scale={0.5} pose={p} variant={(i % 3) as 0 | 1 | 2} phase={0.25} />
+          <Label x={95 + i * 130} y={R1B + 24}>MP · {p.toUpperCase()}</Label>
+        </g>
+      ))}
+      <Bazalgette x={690} y={R1B} scale={0.5} pose="proud" />
+      <Label x={690} y={R1B + 24}>BAZALGETTE · PROUD</Label>
+      <Bazalgette x={870} y={R1B} scale={0.5} pose="plans" />
+      <Label x={890} y={R1B + 24}>BAZALGETTE · PLANS</Label>
+
+      {/* Row 2: Westminster, the chamber, the Thames clean and murky with debris and the outfall */}
+      <Westminster x={262} y={R2} scale={0.42} />
+      <Chamber x={862} y={R2} width={290} />
+      <Thames x={285} y={RIVER} width={450} height={100} murk={0} />
+      <SewerOutflow x={600} y={RIVER - OUTFLOW_DROP * 0.32} scale={0.32} flow={1} phase={0.2} />
+      <Thames x={785} y={RIVER} width={450} height={100} murk={1} bubble phase={0.3} />
+      <Debris x={700} y={RIVER + 4} kind="boot" scale={0.6} bob={0.2} />
+      <Debris x={960} y={RIVER + 4} kind="bottle" scale={0.6} bob={0.6} />
+      {[790, 860].map((sx, i) => (
+        <StinkRibbon key={sx} x={sx} y={RIVER - 4} scale={0.45} phase={i * 0.4} length={150} />
+      ))}
+      <Label x={262} y={RIVER + 128}>WESTMINSTER · THAMES MURK 0</Label>
+      <Label x={785} y={RIVER + 128}>CHAMBER · OUTFLOW · MURK 1 + BUBBLE · BOOT · BOTTLE</Label>
+
+      {/* Row 3: the cross-section at reveal 1 and 0.5, thermometer, curtain, glass */}
+      <Label x={265} y={R3 - 30}>SEWER CROSS-SECTION · REVEAL 1</Label>
+      <SewerCrossSection x={265} y={R3 + 88} width={400} reveal={1} />
+      <Label x={855} y={R3 - 30}>REVEAL 0.5</Label>
+      <SewerCrossSection x={855} y={R3 + 64} width={300} reveal={0.5} />
+      <Thermometer x={690} y={1690} scale={0.38} level={1} />
+      <Label x={690} y={1712}>THERMO · 1</Label>
+      <Curtain x={830} y={1568} scale={0.34} wet phase={0.3} />
+      <Label x={830} y={1745}>CURTAIN · WET</Label>
+      <WaterGlass x={970} y={1690} scale={0.38} murk={1} />
+      <Label x={970} y={1712}>GLASS · MURK 1</Label>
+
+      {/* The bridge (unscaled prop), shown at 0.35 inside a ParentScale so its outlines stay right */}
+      <g transform="translate(535,1200) scale(0.35)">
+        <ParentScale.Provider value={0.35}>
+          <Bridge x={0} y={0} width={400} />
+        </ParentScale.Provider>
+      </g>
+      <Label x={535} y={1222} size={13}>BRIDGE</Label>
+
+      {/* Bottom: both skylines */}
+      <VictorianSkyline x={265} y={SKY} width={360} modern />
+      <VictorianSkyline x={800} y={SKY} width={400} />
+      <Label x={265} y={SKY + 22} size={14}>SKYLINE · MODERN</Label>
+      <Label x={800} y={SKY + 22} size={14}>SKYLINE 1858</Label>
+    </svg>
+    <SafeAreaGuide />
+  </Paper>
+);
--- docs/superpowers/sdd-ep10/snap/base1/src/Root.tsx	2026-12-07 23:13:52
+++ src/Root.tsx	2026-12-07 23:24:13
@@ -11,6 +11,7 @@
 import { CastSheetEp07 } from "./CastSheetEp07";
 import { CastSheetEp08 } from "./CastSheetEp08";
 import { CastSheetEp09 } from "./CastSheetEp09";
+import { CastSheetEp10 } from "./CastSheetEp10";
 import { Ep01 } from "./episodes/ep01/Ep01";
 import { timeline as ep01Timeline } from "./episodes/ep01/timeline";
 import { Ep02 } from "./episodes/ep02/Ep02";
@@ -44,6 +45,7 @@
       <Still id="CastSheetEp07" component={CastSheetEp07} width={1080} height={1920} />
       <Still id="CastSheetEp08" component={CastSheetEp08} width={1080} height={1920} />
       <Still id="CastSheetEp09" component={CastSheetEp09} width={1080} height={1920} />
+      <Still id="CastSheetEp10" component={CastSheetEp10} width={1080} height={1920} />
       <Composition
         id="Ep01"
         component={Ep01}
--- docs/superpowers/sdd-ep10/snap/base1/package.json	2026-12-07 23:13:52
+++ package.json	2026-12-07 23:24:13
@@ -17,6 +17,7 @@
     "still:cast07": "remotion still src/index.ts CastSheetEp07 docs/screenshots/cast-sheet-ep07.png",
     "still:cast08": "remotion still src/index.ts CastSheetEp08 docs/screenshots/cast-sheet-ep08.png",
     "still:cast09": "remotion still src/index.ts CastSheetEp09 docs/screenshots/cast-sheet-ep09.png",
+    "still:cast10": "remotion still src/index.ts CastSheetEp10 docs/screenshots/cast-sheet-ep10.png",
     "stills:ep01": "node scripts/render_beat_stills.mjs ep01",
     "stills:ep02": "node scripts/render_beat_stills.mjs ep02",
     "stills:ep03": "node scripts/render_beat_stills.mjs ep03",
```
