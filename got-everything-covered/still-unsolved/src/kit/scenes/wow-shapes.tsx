import React from "react";
import { rng } from "../inks";
import { D0, D2, D4, D5, D6 } from "./tones";

type Pt = [number, number];

/** Smooth path through points (Catmull-Rom -> cubic Bezier). Used for the hand-drawn marker loop. */
export const smoothPath = (p: Pt[]) => {
  let d = `M${p[0][0].toFixed(1)},${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[Math.max(0, i - 1)];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[Math.min(p.length - 1, i + 2)];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
};

/** Hand-drawn loop (overshooting its start) around (cx, cy) with radii rx/ry, as a path d. */
export const markerLoopPath = (cx: number, cy: number, rx: number, ry: number, seed = 1) => {
  const pts: Pt[] = [];
  const n = 44;
  const a0 = -Math.PI * 0.62;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = a0 + t * Math.PI * 2.18;
    const k = 1 + 0.045 * Math.sin(3 * a + seed) - 0.06 * t;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k * (1 + 0.03 * t)]);
  }
  return smoothPath(pts);
};

/** Scattered stars above y=yMax: small dots, a few brighter with a soft cross. twinkle 0..1 shifts brightness. */
export const StarField: React.FC<{ seed: number; n?: number; yMax?: number; twinkle?: number; color?: string }> = ({
  seed,
  n = 140,
  yMax = 620,
  twinkle = 0,
  color = D6,
}) => {
  const r = rng(seed);
  const stars = Array.from({ length: n }).map(() => ({ x: r() * 800, y: r() * yMax, s: Math.pow(r(), 3), p: r() }));
  return (
    <g fill={color}>
      {stars.map((s, i) => {
        const o = 0.35 + 0.6 * s.s * (0.75 + 0.25 * Math.sin((twinkle + s.p) * Math.PI * 2));
        const rad = 0.9 + s.s * 2.6;
        return (
          <g key={i} opacity={o}>
            <circle cx={s.x} cy={s.y} r={rad} />
            {s.s > 0.55 ? <path d={`M${s.x - rad * 3},${s.y} L${s.x + rad * 3},${s.y} M${s.x},${s.y - rad * 3} L${s.x},${s.y + rad * 3}`} stroke={color} strokeWidth={0.9} /> : null}
          </g>
        );
      })}
    </g>
  );
};

/** Lattice lines across a quad a-b (bottom) / d-c (top): `cols` struts between, `rows` rails. */
const Lattice: React.FC<{ a: Pt; b: Pt; c: Pt; d: Pt; cols: number; rows: number; stroke: string; width: number }> = ({ a, b, c, d, cols, rows, stroke, width }) => {
  const mix = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const lines: [Pt, Pt][] = [];
  for (let i = 1; i < cols; i++) lines.push([mix(a, b, i / cols), mix(d, c, i / cols)]);
  for (let j = 1; j < rows; j++) lines.push([mix(a, d, j / rows), mix(b, c, j / rows)]);
  return (
    <g stroke={stroke} strokeWidth={width}>
      {lines.map(([p, q], i) => (
        <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />
      ))}
    </g>
  );
};

/**
 * Big Ear in a 3/4 view, drawn straight into the 800 x 620 box (wrap in a transform to move it).
 * Left: the tall flat reflector, leaning back on its trusses. Middle: the long pale ground plane.
 * Right: the lower curved paraboloid wall. `plane` is the ground plane's tone (moonlit or overcast).
 */
export const BigEar: React.FC<{ fill?: string; edge?: string; plane?: string }> = ({ fill = D0, edge = D2, plane = D4 }) => {
  // flat reflector: base A (front) - B (back), top A2 - B2 leaning back to the left
  const A: Pt = [120, 498];
  const B: Pt = [300, 440];
  const A2: Pt = [70, 300];
  const B2: Pt = [268, 296];
  // paraboloid at the far right end of the ground plane
  const C: Pt = [724, 466];
  const D: Pt = [566, 520];
  const C2: Pt = [748, 372];
  const D2p: Pt = [592, 412];
  const mixP = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  // the paraboloid's face bows toward the field: bottom and top edges are curves bulging left
  const bow = (p: Pt, q: Pt, k: number) => `Q${(p[0] + q[0]) / 2 - k},${(p[1] + q[1]) / 2 + k * 0.15} ${q[0]},${q[1]}`;
  return (
    <g>
      {/* ground plane: long aluminium sheet between the two walls */}
      <path d={`M${A[0]},${A[1]} L${B[0]},${B[1]} L${C[0]},${C[1]} L${D[0]},${D[1]} Z`} fill={plane} />
      <g stroke={edge} strokeWidth={1.4} opacity={0.55}>
        {Array.from({ length: 9 }).map((_, i) => {
          const t = (i + 1) / 10;
          return <line key={i} x1={A[0] + (B[0] - A[0]) * t} y1={A[1] + (B[1] - A[1]) * t} x2={D[0] + (C[0] - D[0]) * t} y2={D[1] + (C[1] - D[1]) * t} />;
        })}
      </g>
      {/* trusses behind the flat reflector */}
      <g stroke={fill} strokeWidth={6} fill="none" strokeLinecap="round">
        {[0, 0.33, 0.66, 1].map((t) => {
          const top: Pt = [A2[0] + (B2[0] - A2[0]) * t, A2[1] + (B2[1] - A2[1]) * t];
          const foot: Pt = [A[0] - 92 + (B[0] - A[0]) * t * 0.92, A[1] + 2 + (B[1] - A[1]) * t];
          return <path key={t} d={`M${top[0]},${top[1]} L${foot[0]},${foot[1]} M${top[0] + (foot[0] - top[0]) * 0.5},${top[1] + (foot[1] - top[1]) * 0.5} L${A[0] + (B[0] - A[0]) * t},${A[1] + (B[1] - A[1]) * t}`} />;
        })}
      </g>
      {/* flat reflector face */}
      <path d={`M${A[0]},${A[1]} L${B[0]},${B[1]} L${B2[0]},${B2[1]} L${A2[0]},${A2[1]} Z`} fill={fill} />
      <Lattice a={A} b={B} c={B2} d={A2} cols={9} rows={6} stroke={edge} width={2} />
      <path d={`M${A[0]},${A[1]} L${B[0]},${B[1]} L${B2[0]},${B2[1]} L${A2[0]},${A2[1]} Z`} fill="none" stroke={fill} strokeWidth={5} />
      {/* feed-horn house on its rails near the flat reflector */}
      <g fill={fill}>
        <rect x={318} y={452} width={34} height={24} />
        <path d="M314,452 L335,440 L356,452 Z" />
      </g>
      {/* paraboloid supports behind, then the curved wall, concave face toward the field */}
      <g stroke={fill} strokeWidth={5}>
        {[0, 0.5, 1].map((t) => {
          const top = mixP(D2p, C2, t);
          const foot = mixP(D, C, t);
          return <line key={t} x1={top[0]} y1={top[1]} x2={foot[0] + 46} y2={foot[1] + 2} />;
        })}
      </g>
      <path d={`M${D[0]},${D[1]} ${bow(D, C, 18)} L${C2[0]},${C2[1]} ${bow(C2, D2p, 36)} Z`} fill={fill} />
      <g stroke={edge} strokeWidth={2} fill="none">
        {[0.33, 0.66].map((t) => {
          const p = mixP(D, D2p, t);
          const q = mixP(C, C2, t);
          return <path key={t} d={`M${p[0]},${p[1]} ${bow(p, q, 18 + 18 * t)}`} />;
        })}
        {[0.2, 0.4, 0.6, 0.8].map((t) => {
          const p = mixP(D, C, t);
          const q = mixP(D2p, C2, t);
          return <line key={t} x1={p[0] - 12} y1={p[1]} x2={q[0] - 18} y2={q[1]} />;
        })}
      </g>
    </g>
  );
};

/** A rounded deciduous tree on y=0, trunk at x=0, height h. bare = winter branches only. */
export const RoundTree: React.FC<{ h: number; fill?: string; seed?: number; bare?: boolean }> = ({ h, fill = D0, seed = 1, bare = false }) => {
  const r = rng(seed);
  if (bare) {
    const branch = (x: number, y: number, a: number, len: number, depth: number): React.ReactNode[] => {
      if (depth === 0) return [];
      const x2 = x + Math.cos(a) * len;
      const y2 = y + Math.sin(a) * len;
      return [
        <line key={`${x}-${y}-${depth}-${a}`} x1={x} y1={y} x2={x2} y2={y2} strokeWidth={depth * 1.8} />,
        ...branch(x2, y2, a - 0.42 - r() * 0.2, len * 0.72, depth - 1),
        ...branch(x2, y2, a + 0.38 + r() * 0.2, len * 0.7, depth - 1),
      ];
    };
    return (
      <g stroke={fill} strokeLinecap="round">
        <line x1={0} y1={0} x2={0} y2={-h * 0.38} strokeWidth={h * 0.06} />
        {branch(0, -h * 0.36, -Math.PI / 2, h * 0.24, 5)}
      </g>
    );
  }
  const blobs = Array.from({ length: 7 }).map(() => ({ x: (r() - 0.5) * h * 0.6, y: -h * 0.55 - r() * h * 0.3, r: h * (0.18 + r() * 0.12) }));
  return (
    <g fill={fill}>
      <rect x={-h * 0.03} y={-h * 0.45} width={h * 0.06} height={h * 0.45} />
      {blobs.map((b, i) => (
        <circle key={i} cx={b.x} cy={b.y} r={b.r} />
      ))}
    </g>
  );
};

/** A ragged band of rounded tree tops on y from x0..x1. */
export const TreeLine: React.FC<{ seed: number; x0: number; x1: number; y: number; hMin: number; hMax: number; fill?: string }> = ({ seed, x0, x1, y, hMin, hMax, fill = D0 }) => {
  const r = rng(seed);
  const trees: { x: number; h: number }[] = [];
  for (let x = x0; x < x1; x += 14 + r() * 18) trees.push({ x, h: hMin + r() * (hMax - hMin) });
  return (
    <g fill={fill}>
      {trees.map((t, i) => (
        <ellipse key={i} cx={t.x} cy={y - t.h * 0.5} rx={t.h * 0.42} ry={t.h * 0.55} />
      ))}
      <rect x={x0 - 20} y={y - 4} width={x1 - x0 + 40} height={12} />
    </g>
  );
};

/** Desk lamp silhouette: weighted base at (0,0), two-part arm, cone shade pointing down-right to about (150,-210). */
export const DeskLamp: React.FC<{ fill?: string; bulb?: string }> = ({ fill = D0, bulb = D5 }) => (
  <g>
    <ellipse cx={0} cy={0} rx={70} ry={16} fill={fill} />
    <g stroke={fill} strokeWidth={10} strokeLinecap="round" fill="none">
      <path d="M0,-6 L-36,-190 L120,-290" />
    </g>
    <circle cx={-36} cy={-190} r={11} fill={fill} />
    <g transform="translate(120,-290) rotate(38)">
      <path d="M-30,-14 L30,-14 L70,70 L-70,70 Z" fill={fill} />
      <ellipse cx={0} cy={70} rx={70} ry={12} fill={bulb} />
    </g>
  </g>
);

/** Fanfold printout side edge: zig-zag folded layers from y0 to y1 at x, depth d. */
export const FanfoldEdge: React.FC<{ x: number; y0: number; y1: number; d: number; pitch?: number; stroke?: string }> = ({ x, y0, y1, d, pitch = 9, stroke = D2 }) => {
  let p = `M${x},${y0}`;
  let k = 0;
  for (let y = y0 + pitch; y <= y1; y += pitch, k++) p += ` L${x + (k % 2 ? 0 : d)},${y}`;
  return <path d={p} fill="none" stroke={stroke} strokeWidth={1.6} />;
};
