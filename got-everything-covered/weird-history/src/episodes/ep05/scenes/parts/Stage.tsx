import React from "react";
import { ink } from "../../../../kit/palette";
import { rng, W, H } from "../../../ep01/scenes/parts/Backdrop";

/** A theatre proscenium: brick drapes at both sides and a scalloped valance across the top. */
export const Curtains: React.FC<{ open?: number; top?: number }> = ({ open = 1, top = 0 }) => {
  const side = 150 + (1 - open) * 380;
  const drape = (x0: number, x1: number, flip: boolean) => {
    const folds = 4;
    const wv = (x1 - x0) / folds;
    const out: React.ReactNode[] = [];
    for (let i = 0; i < folds; i++) {
      const a = x0 + i * wv;
      const b = a + wv;
      const sway = (flip ? -1 : 1) * 18;
      out.push(
        <path
          key={i}
          d={`M${a},${top} L${b},${top} Q${b + sway},${H * 0.55} ${b},${H} L${a},${H} Q${a + sway},${H * 0.55} ${a},${top}Z`}
          fill={ink.brick}
        />,
      );
      if (i % 2 === 0) out.push(<rect key={`d${i}`} x={a} y={top} width={wv} height={H - top} fill="url(#ht-ink)" opacity={0.22} />);
      out.push(<path key={`s${i}`} d={`M${a + wv * 0.5},${top} Q${a + wv * 0.5 + sway},${H * 0.55} ${a + wv * 0.5},${H}`} stroke={ink.outline} strokeWidth={3} opacity={0.35} fill="none" />);
    }
    return (
      <g>
        {out}
        <rect x={x0} y={top} width={x1 - x0} height={H - top} fill="url(#ht-ink)" opacity={0.15} />
        <path d={`M${flip ? x0 : x1},${top} L${flip ? x0 : x1},${H}`} stroke={ink.outline} strokeWidth={8} />
      </g>
    );
  };
  let val = `M-20,${top} L${W + 20},${top} L${W + 20},${top + 120}`;
  const n = 7;
  for (let i = n; i > 0; i--) {
    const x0 = (W / n) * i;
    const x1 = (W / n) * (i - 1);
    val += ` Q${(x0 + x1) / 2},${top + 200} ${x1},${top + 120}`;
  }
  val += ` L-20,${top + 120}Z`;
  return (
    <g>
      {drape(-20, side, false)}
      {drape(W - side, W + 20, true)}
      <path d={val} fill={ink.outline} transform="translate(0,10)" opacity={0.8} />
      <path d={val} fill={ink.brick} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
      <path d={val} fill="url(#ht-ink)" opacity={0.18} />
      <path d={`M-20,${top + 104} L${W + 20},${top + 104}`} stroke={ink.mustard} strokeWidth={12} />
      <path d={`M-20,${top + 104} L${W + 20},${top + 104}`} stroke={ink.outline} strokeWidth={3} opacity={0.6} />
    </g>
  );
};

/** A spotlight cone from (x, y0) widening to a pool on the floor at (fx, fy). */
export const Spotlight: React.FC<{ x: number; y0: number; fx: number; fy: number; topW?: number; poolW?: number; opacity?: number }> = ({
  x,
  y0,
  fx,
  fy,
  topW = 70,
  poolW = 340,
  opacity = 1,
}) => (
  <g opacity={opacity}>
    <path d={`M${x - topW / 2},${y0} L${x + topW / 2},${y0} L${fx + poolW / 2},${fy} L${fx - poolW / 2},${fy}Z`} fill={ink.paper} opacity={0.32} />
    <path d={`M${x - topW / 2},${y0} L${x + topW / 2},${y0} L${fx + poolW / 2},${fy} L${fx - poolW / 2},${fy}Z`} fill="url(#ht-mustard)" opacity={0.5} />
    <ellipse cx={fx} cy={fy} rx={poolW / 2} ry={poolW * 0.11} fill={ink.mustard} opacity={0.75} />
    <ellipse cx={fx} cy={fy} rx={poolW / 2} ry={poolW * 0.11} fill="none" stroke={ink.outline} strokeWidth={5} opacity={0.6} />
  </g>
);

/** A camera-flash pop: a paper starburst that flares and fades over t 0..1. */
export const FlashBurst: React.FC<{ x: number; y: number; t: number; r?: number }> = ({ x, y, t, r = 70 }) => {
  if (t <= 0 || t >= 1) return null;
  const k = Math.sin(t * Math.PI);
  const rr = r * (0.6 + 0.6 * t);
  const d =
    Array.from({ length: 16 })
      .map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        const rk = i % 2 ? rr * 0.38 : rr;
        return `${i ? "L" : "M"}${(x + Math.cos(a) * rk).toFixed(1)},${(y + Math.sin(a) * rk).toFixed(1)}`;
      })
      .join(" ") + "Z";
  return (
    <g opacity={k}>
      <path d={d} fill={ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={x} cy={y} r={rr * 0.22} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
    </g>
  );
};

/** A four-point twinkle star. */
export const Twinkle: React.FC<{ x: number; y: number; s: number; color?: string }> = ({ x, y, s, color = ink.paper }) =>
  s <= 0 ? null : (
    <path
      d={`M${x},${y - s} Q${x + s * 0.18},${y - s * 0.18} ${x + s},${y} Q${x + s * 0.18},${y + s * 0.18} ${x},${y + s} Q${x - s * 0.18},${y + s * 0.18} ${x - s},${y} Q${x - s * 0.18},${y - s * 0.18} ${x},${y - s}Z`}
      fill={color}
      stroke={ink.outline}
      strokeWidth={4}
      strokeLinejoin="round"
    />
  );

/**
 * A chessboard in perspective, its far edge at y0 (x0..x1) and its near edge at y1 (spread wider).
 * `cols` × `rows` squares in paper and khaki.
 */
export const Chessboard: React.FC<{ y0: number; y1: number; x0: number; x1: number; spread?: number; cols?: number; rows?: number }> = ({
  y0,
  y1,
  x0,
  x1,
  spread = 200,
  cols = 8,
  rows = 5,
}) => {
  const at = (u: number, v: number): [number, number] => {
    // v: 0 far .. 1 near; rows foreshorten toward the far edge
    const vv = Math.pow(v, 1.25);
    const l = x0 - spread * vv;
    const r = x1 + spread * vv;
    return [l + (r - l) * u, y0 + (y1 - y0) * vv];
  };
  const quads: React.ReactNode[] = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const p = [at(i / cols, j / rows), at((i + 1) / cols, j / rows), at((i + 1) / cols, (j + 1) / rows), at(i / cols, (j + 1) / rows)];
      const dark = (i + j) % 2 === 1;
      quads.push(
        <path
          key={`${i}-${j}`}
          d={`M${p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" L")}Z`}
          fill={dark ? ink.khaki : ink.paper}
          stroke={ink.outline}
          strokeWidth={3}
        />,
      );
    }
  }
  const c = [at(0, 0), at(1, 0), at(1, 1), at(0, 1)];
  const edge = `M${c.map((q) => `${q[0]},${q[1]}`).join(" L")}Z`;
  const lip = `M${c[3][0]},${c[3][1]} L${c[2][0]},${c[2][1]} L${c[2][0]},${c[2][1] + 46} L${c[3][0]},${c[3][1] + 46}Z`;
  return (
    <g>
      <path d={edge} fill={ink.outline} transform="translate(10,14)" />
      <path d={lip} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
      {quads}
      <path d={edge} fill="url(#ht-navy)" opacity={0.14} />
      <path d={edge} fill="none" stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
    </g>
  );
};

/** Dusk: a brick-to-mustard banded sky above `horizon`, with a low half-set sun. */
export const DuskSky: React.FC<{ horizon: number; sun: [number, number]; sunR?: number }> = ({ horizon, sun, sunR = 170 }) => {
  const bands = [ink.navy, ink.navy2, ink.brick, ink.brick, ink.mustard];
  const bh = horizon / bands.length;
  return (
    <g>
      {bands.map((c, i) => (
        <rect key={i} x={0} y={i * bh - 1} width={W} height={bh + 2} fill={c} />
      ))}
      <rect x={0} y={3 * bh} width={W} height={bh} fill="url(#ht-mustard)" opacity={0.75} />
      {bands.map((_, i) => (
        <rect key={`h${i}`} x={0} y={(i + 1) * bh - 40} width={W} height={40} fill="url(#ht-ink)" opacity={0.12} />
      ))}
      <circle cx={sun[0]} cy={sun[1]} r={sunR * 1.5} fill={ink.mustard} opacity={0.45} />
      <circle cx={sun[0]} cy={sun[1]} r={sunR} fill={ink.paper} />
      <circle cx={sun[0]} cy={sun[1]} r={sunR} fill="url(#ht-mustard)" opacity={0.6} />
      <circle cx={sun[0]} cy={sun[1]} r={sunR} fill="none" stroke={ink.outline} strokeWidth={7} />
      {[0, 1, 2].map((i) => (
        <rect key={`c${i}`} x={sun[0] - sunR - 40 + i * 70} y={sun[1] - sunR * 0.3 + i * 34} width={sunR * 2 - i * 60} height={14} rx={7} fill={ink.brick} opacity={0.75} />
      ))}
    </g>
  );
};

/** A dry leaf tumbling along: pointed oval, midrib and veins, rotating as it goes. */
export const Leaf: React.FC<{ x: number; y: number; rot: number; s?: number; color?: string }> = ({ x, y, rot, s = 1, color = ink.mustard }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-46,0 Q-20,-30 30,-14 Q46,-6 52,0 Q46,6 30,14 Q-20,30 -46,0Z" fill={ink.outline} transform="translate(4,5)" />
    <path d="M-46,0 Q-20,-30 30,-14 Q46,-6 52,0 Q46,6 30,14 Q-20,30 -46,0Z" fill={color} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-60,4 L52,0 M-10,0 L6,-14 M14,0 L28,-10 M-10,0 L6,14 M14,0 L28,10" stroke={ink.outline} strokeWidth={3.5} strokeLinecap="round" fill="none" />
  </g>
);

/** A round-arched window opening (x0..x1, top of the arch at yTop, sill at ySill), clipping its children. */
export const ArchWindow: React.FC<{ id: string; x0: number; x1: number; yTop: number; ySill: number; children: React.ReactNode }> = ({ id, x0, x1, yTop, ySill, children }) => {
  const r = (x1 - x0) / 2;
  const d = `M${x0},${ySill} L${x0},${yTop + r} A${r},${r} 0 0,1 ${x1},${yTop + r} L${x1},${ySill}Z`;
  return (
    <g>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      {/* mullions */}
      <path d={`M${(x0 + x1) / 2},${yTop} L${(x0 + x1) / 2},${ySill} M${x0},${yTop + r + 140} L${x1},${yTop + r + 140}`} stroke={ink.outline} strokeWidth={12} />
      <path d={`M${(x0 + x1) / 2},${yTop} L${(x0 + x1) / 2},${ySill} M${x0},${yTop + r + 140} L${x1},${yTop + r + 140}`} stroke={ink.navy} strokeWidth={5} />
      <path d={d} fill="none" stroke={ink.paper} strokeWidth={26} />
      <path d={d} fill="none" stroke={ink.outline} strokeWidth={6} />
      <rect x={x0 - 30} y={ySill} width={x1 - x0 + 60} height={30} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
    </g>
  );
};

/** Little paper stars scattered across a night sky region, faded by `k` 0..1. */
export const NightStars: React.FC<{ x0: number; x1: number; y0: number; y1: number; k: number; seed?: number }> = ({ x0, x1, y0, y1, k, seed = 21 }) => {
  if (k <= 0.05) return null;
  const r = rng(seed);
  return (
    <g opacity={k} fill={ink.paper}>
      {Array.from({ length: 16 }).map((_, i) => (
        <circle key={i} cx={x0 + r() * (x1 - x0)} cy={y0 + r() * (y1 - y0)} r={2.5 + r() * 3} />
      ))}
    </g>
  );
};
