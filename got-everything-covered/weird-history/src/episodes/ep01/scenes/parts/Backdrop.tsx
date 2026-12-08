import React from "react";
import { AbsoluteFill, interpolate, spring } from "remotion";
import { ink } from "../../../../kit/palette";
import { ell } from "../../../../kit/figures/shared";

export const W = 1080;
export const H = 1920;
export const FPS = 30;

/** Deterministic PRNG (mulberry32). */
export const rng = (seed: number) => {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** Springy 0..1 entrance from a beat-local frame (damping ~12). */
export const enter = (frame: number, at: number, damping = 12, stiffness = 140) =>
  spring({ frame: frame - at, fps: FPS, config: { damping, stiffness, mass: 0.8 } });

/** Sunburst rotation in degrees at ~6 deg/s. */
export const raysDeg = (frame: number, dir = 1) => (frame / FPS) * 6 * dir;

/** Slow camera push-in (1 -> 1.06 over the beat) around an origin; wraps HTML layers. */
export const PushIn: React.FC<{
  frame: number;
  duration: number;
  origin?: [number, number];
  shake?: [number, number];
  children: React.ReactNode;
}> = ({ frame, duration, origin = [475, 900], shake = [0, 0], children }) => {
  const s = interpolate(frame, [0, duration], [1, 1.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill
      style={{
        transform: `translate(${shake[0]}px, ${shake[1]}px) scale(${s})`,
        transformOrigin: `${origin[0]}px ${origin[1]}px`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** A decaying camera jolt starting at `at`. */
export const jolt = (frame: number, at: number, amp = 14, len = 12): [number, number] => {
  const t = frame - at;
  if (t < 0 || t > len) return [0, 0];
  const k = (1 - t / len) * amp;
  return [Math.sin(t * 2.7) * k, Math.cos(t * 3.3) * k * 0.6];
};

/** A full-frame <svg> layer in screen coordinates. */
export const Layer: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>
    {children}
  </svg>
);

/** Paper-dot pattern + growing-dot halftone bands, for skies. Render once per svg. */
export const SkyDefs: React.FC = () => (
  <defs>
    {[2.2, 3.2, 4.2, 5.2, 6.2, 7.2].map((r, i) => (
      <pattern key={i} id={`sky-dot-${i}`} width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <circle cx={9} cy={9} r={r} fill={ink.paper} />
      </pattern>
    ))}
    <pattern id="ht-paper" width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <circle cx={5} cy={5} r={3} fill={ink.paper} />
    </pattern>
    <pattern id="ht-ink" width={10} height={10} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <circle cx={5} cy={5} r={2.6} fill={ink.outline} />
    </pattern>
    {/* solid off-black silhouette of whatever it is applied to */}
    <filter id="silhouette" x="-20%" y="-20%" width="140%" height="140%">
      <feFlood floodColor={ink.outline} result="f" />
      <feComposite in="f" in2="SourceAlpha" operator="in" />
    </filter>
  </defs>
);

/** Halftone dot bands that fade a sky into the horizon (needs SkyDefs). */
export const SkyBands: React.FC<{ y0: number; y1: number; opacity?: number }> = ({ y0, y1, opacity = 1 }) => {
  const n = 6;
  const h = (y1 - y0) / n;
  return (
    <g opacity={opacity}>
      {Array.from({ length: n }).map((_, i) => (
        <rect key={i} x={0} y={y0 + i * h} width={W} height={h + 1} fill={`url(#sky-dot-${i})`} />
      ))}
    </g>
  );
};

/** The poster sun: brick ring, mustard core, inked. */
export const Sun: React.FC<{ cx: number; cy: number; r: number; core?: number }> = ({ cx, cy, r, core = 0.64 }) => (
  <g>
    <circle cx={cx + 8} cy={cy + 6} r={r} fill={ink.outline} opacity={0.9} />
    <circle cx={cx} cy={cy} r={r} fill={ink.brick} />
    <circle cx={cx} cy={cy} r={r} fill="url(#ht-ink)" opacity={0.25} />
    <circle cx={cx} cy={cy} r={r * core} fill={ink.mustard} />
    <circle cx={cx} cy={cy} r={r * core} fill="none" stroke={ink.outline} strokeWidth={5} />
    <circle cx={cx} cy={cy} r={r} fill="none" stroke={ink.outline} strokeWidth={7} />
  </g>
);

/** Distant khaki ridge sitting on the horizon. */
export const Ridge: React.FC<{ y: number; seed?: number; amp?: number; fill?: string }> = ({ y, seed = 3, amp = 50, fill = ink.khaki }) => {
  const r = rng(seed);
  const p: string[] = [`M-20,${y + 20}`];
  for (let x = -20; x <= W + 40; x += 120 + r() * 80) p.push(`L${x.toFixed(0)},${(y - 18 - r() * amp).toFixed(0)}`);
  p.push(`L${W + 40},${y + 20}Z`);
  const d = p.join(" ");
  return (
    <g>
      <path d={d} fill={fill} />
      <path d={d} fill="url(#ht-navy)" opacity={0.55} />
      <path d={d} fill="none" stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};

/** Ploughed mustard field from the horizon down, with perspective furrows and stubble. */
export const Field: React.FC<{ horizon: number; vx?: number; seed?: number; stalks?: number; color?: string }> = ({
  horizon,
  vx = 475,
  seed = 77,
  stalks = 380,
  color = ink.mustard,
}) => {
  const r = rng(seed);
  const furrows = [];
  for (let i = -16; i <= 16; i++) {
    furrows.push(<path key={i} d={`M${vx + i * 7},${horizon} L${vx + i * 150},${H}`} stroke={ink.brick} strokeWidth={3} opacity={0.5} />);
  }
  const marks = [];
  for (let i = 0; i < stalks; i++) {
    const t = Math.pow(r(), 1.6);
    const y = horizon + 10 + t * (H - horizon);
    const x = r() * W;
    const sc = 0.3 + t * 1.5;
    const h = 22 * sc;
    const lean = (r() - 0.5) * 9 * sc;
    marks.push(
      <path
        key={i}
        d={`M${x.toFixed(1)},${y.toFixed(1)} q${(lean * 0.4).toFixed(1)},${(-h * 0.6).toFixed(1)} ${lean.toFixed(1)},${(-h).toFixed(1)}`}
        stroke={i % 3 ? ink.khaki : ink.brick}
        strokeWidth={Math.max(2, 3 * sc)}
        fill="none"
        strokeLinecap="round"
      />,
    );
  }
  return (
    <g>
      <rect x={0} y={horizon} width={W} height={H - horizon} fill={color} />
      <rect x={0} y={horizon} width={W} height={H - horizon} fill="url(#ht-brick)" opacity={0.35} />
      {furrows}
      {marks}
      <path d={`M0,${horizon} L${W},${horizon}`} stroke={ink.outline} strokeWidth={6} />
    </g>
  );
};

/** One wheat stalk with an ear of grain, foot at (x, y). `grow` 0..1 shrinks it into the ground. */
export const WheatStalk: React.FC<{ x: number; y: number; h: number; sway?: number; grow?: number; w?: number }> = ({
  x,
  y,
  h,
  sway = 0,
  grow = 1,
  w = 4,
}) => {
  if (grow <= 0.01) return null;
  const hh = h * grow;
  const tipX = x + sway;
  const tipY = y - hh;
  const ear = Math.max(6, h * 0.11);
  const grains = [0, 1, 2, 3].map((i) => {
    const gy = tipY + i * ear * 0.62;
    return (
      <g key={i}>
        <path d={ell(tipX - ear * 0.32, gy, ear * 0.3, ear * 0.48)} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
        <path d={ell(tipX + ear * 0.32, gy, ear * 0.3, ear * 0.48)} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
      </g>
    );
  });
  const stem = `M${x},${y} Q${x + sway * 0.2},${y - hh * 0.5} ${tipX},${tipY + ear * 1.6}`;
  return (
    <g>
      <path d={stem} stroke={ink.outline} strokeWidth={w + 4} fill="none" strokeLinecap="round" />
      <path d={stem} stroke={ink.mustard} strokeWidth={w} fill="none" strokeLinecap="round" />
      {grow > 0.5 && grains}
      {grow > 0.5 && (
        <path d={`M${tipX},${tipY - ear * 0.2} l${sway * 0.1},${-ear * 1.1}`} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinecap="round" />
      )}
    </g>
  );
};

/** Speed lines trailing behind something moving in direction (dx, dy). */
export const SpeedLines: React.FC<{ x: number; y: number; dx: number; dy: number; len?: number; spread?: number; n?: number; w?: number }> = ({
  x,
  y,
  dx,
  dy,
  len = 90,
  spread = 50,
  n = 3,
  w = 5,
}) => {
  const l = Math.hypot(dx, dy) || 1;
  const ux = dx / l;
  const uy = dy / l;
  return (
    <g stroke={ink.outline} strokeWidth={w} strokeLinecap="round">
      {Array.from({ length: n }).map((_, i) => {
        const o = (i - (n - 1) / 2) * (spread / Math.max(1, n - 1)) * 2;
        const sx = x - ux * 20 - uy * o;
        const sy = y - uy * 20 + ux * o;
        const ll = len * (i % 2 ? 0.7 : 1);
        return <path key={i} d={`M${sx.toFixed(1)},${sy.toFixed(1)} l${(-ux * ll).toFixed(1)},${(-uy * ll).toFixed(1)}`} />;
      })}
    </g>
  );
};

/** A puff of cartoon dust (inked cream blobs with brick halftone). */
export const Dust: React.FC<{ x: number; y: number; r: number; opacity?: number }> = ({ x, y, r, opacity = 1 }) => {
  const bits = [
    [0, 0, 1],
    [-0.9, 0.1, 0.8],
    [0.8, 0.05, 0.75],
    [-0.3, -0.55, 0.8],
    [0.35, -0.45, 0.7],
  ];
  const sw = Math.max(2.2, r * 0.08);
  return (
    <g transform={`translate(${x},${y})`} opacity={opacity}>
      {bits.map(([dx, dy, k], i) => (
        <circle key={`s${i}`} cx={dx * r} cy={dy * r} r={k * r} fill={ink.outline} stroke={ink.outline} strokeWidth={sw * 2} />
      ))}
      {bits.map(([dx, dy, k], i) => (
        <circle key={`f${i}`} cx={dx * r} cy={dy * r} r={k * r} fill={ink.paper} />
      ))}
      {bits.slice(0, 3).map(([dx, dy, k], i) => (
        <circle key={`h${i}`} cx={dx * r + r * 0.12} cy={dy * r + r * 0.28} r={k * r * 0.7} fill="url(#ht-brick)" />
      ))}
    </g>
  );
};

/** Inked panel frame with an off-register shadow (comic-panel inset). */
export const PanelFrame: React.FC<{ x: number; y: number; w: number; h: number; fill?: string }> = ({ x, y, w, h, fill = ink.paper }) => (
  <g>
    <rect x={x + 12} y={y + 14} width={w} height={h} fill={ink.outline} />
    <rect x={x} y={y} width={w} height={h} fill={fill} stroke={ink.outline} strokeWidth={8} />
  </g>
);
