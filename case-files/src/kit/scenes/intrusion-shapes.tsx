import React from "react";
import { rng } from "../inks";
import { D0, D1, D2, D3, D4, D5, D6 } from "./tones";

/** The picture tube's box in TvSet's local frame (cabinet centred on 0,0, feet on y=148). */
export const TV_SCREEN = { x: -166, y: -106, w: 232, h: 202 };
const S = TV_SCREEN;
// slightly bulged tube face: straight-ish edges bowing outward, big rounded corners
const SCREEN_D = `M${S.x + 34},${S.y} Q${S.x + S.w / 2},${S.y - 8} ${S.x + S.w - 34},${S.y} Q${S.x + S.w},${S.y} ${S.x + S.w},${S.y + 34}
  Q${S.x + S.w + 7},${S.y + S.h / 2} ${S.x + S.w},${S.y + S.h - 34} Q${S.x + S.w},${S.y + S.h} ${S.x + S.w - 34},${S.y + S.h}
  Q${S.x + S.w / 2},${S.y + S.h + 8} ${S.x + 34},${S.y + S.h} Q${S.x},${S.y + S.h} ${S.x},${S.y + S.h - 34}
  Q${S.x - 7},${S.y + S.h / 2} ${S.x},${S.y + 34} Q${S.x},${S.y} ${S.x + 34},${S.y} Z`;

/**
 * A 1980s wood-cabinet CRT television, front view, centred on (0,0): cabinet x -200..200, y -140..130,
 * feet to y=148. The tube sits left (TV_SCREEN), a knob-and-grille panel right. children are drawn
 * in the same local frame, clipped to the tube face, with a curved-glass vignette and glint on top.
 * ears adds a rabbit-ear aerial (tips about y=-262).
 */
export const TvSet: React.FC<{ id: string; fill?: string; trim?: string; ears?: boolean; children?: React.ReactNode }> = ({
  id,
  fill = D1,
  trim = D3,
  ears = true,
  children,
}) => (
  <g>
    <defs>
      <clipPath id={`${id}clip`}>
        <path d={SCREEN_D} />
      </clipPath>
      <radialGradient id={`${id}vig`} cx="0.5" cy="0.5" r="0.62">
        <stop offset="0.55" stopColor={D0} stopOpacity={0} />
        <stop offset="1" stopColor={D0} stopOpacity={0.85} />
      </radialGradient>
    </defs>
    {ears ? (
      <g stroke={fill} strokeLinecap="round">
        <line x1={-30} y1={-150} x2={-118} y2={-262} strokeWidth={5} />
        <line x1={-10} y1={-150} x2={62} y2={-258} strokeWidth={5} />
        <circle cx={-118} cy={-262} r={5} fill={fill} />
        <circle cx={62} cy={-258} r={5} fill={fill} />
        <path d="M-56,-140 Q-20,-172 16,-140 Z" fill={fill} strokeWidth={2} />
      </g>
    ) : null}
    {/* feet and cabinet */}
    <g fill={D0}>
      <rect x={-178} y={128} width={26} height={20} />
      <rect x={152} y={128} width={26} height={20} />
    </g>
    <rect x={-200} y={-140} width={400} height={270} rx={22} fill={fill} />
    <rect x={-200} y={-140} width={400} height={270} rx={22} fill="none" stroke={trim} strokeWidth={3} opacity={0.5} />
    <path d="M-182,-138 L182,-138" stroke={trim} strokeWidth={4} opacity={0.6} strokeLinecap="round" />
    <rect x={-182} y={-122} width={264} height={234} rx={30} fill={D0} />
    {/* control panel: two big knobs, two small buttons, a slatted speaker grille */}
    <g fill={D0} stroke={trim} strokeWidth={3}>
      <circle cx={140} cy={-78} r={24} />
      <circle cx={140} cy={-14} r={24} />
    </g>
    <g stroke={trim} strokeWidth={4} strokeLinecap="round">
      <line x1={140} y1={-78} x2={150} y2={-96} />
      <line x1={140} y1={-14} x2={124} y2={-26} />
    </g>
    <g fill={trim} opacity={0.7}>
      <rect x={112} y={22} width={20} height={10} rx={3} />
      <rect x={148} y={22} width={20} height={10} rx={3} />
    </g>
    <g stroke={D0} strokeWidth={5} strokeLinecap="round">
      {[48, 62, 76, 90, 104].map((y) => (
        <line key={y} x1={110} y1={y} x2={170} y2={y} />
      ))}
    </g>
    {/* the tube */}
    <g clipPath={`url(#${id}clip)`}>
      <rect x={S.x - 10} y={S.y - 10} width={S.w + 20} height={S.h + 20} fill={D0} />
      {children}
      <g stroke={D0} strokeWidth={1.2} opacity={0.22}>
        {Array.from({ length: Math.ceil(S.h / 5) + 2 }).map((_, i) => (
          <line key={i} x1={S.x - 10} y1={S.y - 6 + i * 5} x2={S.x + S.w + 10} y2={S.y - 6 + i * 5} />
        ))}
      </g>
      <rect x={S.x - 10} y={S.y - 10} width={S.w + 20} height={S.h + 20} fill={`url(#${id}vig)`} />
      <path d={`M${S.x + 26},${S.y + 30} Q${S.x + 60},${S.y + 8} ${S.x + 120},${S.y + 12}`} stroke={D6} strokeWidth={6} fill="none" opacity={0.22} strokeLinecap="round" />
    </g>
    <path d={SCREEN_D} fill="none" stroke={D0} strokeWidth={5} />
  </g>
);

/** Snow: random slate-and-fog speckle with a couple of rolling bright bands over a box. seed changes the frame. */
export const StaticNoise: React.FC<{ x: number; y: number; w: number; h: number; seed: number; base?: string }> = ({ x, y, w, h, seed, base = D4 }) => {
  const r = rng(seed);
  const tones = [D2, D3, D5, D6, D3, D5];
  const n = Math.round((w * h) / 70);
  const bands = [r(), r()];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={base} />
      {Array.from({ length: n }).map((_, i) => (
        <rect key={i} x={x + r() * w} y={y + r() * h} width={2 + r() * 6} height={2 + r() * 2} fill={tones[Math.floor(r() * tones.length)]} />
      ))}
      {bands.map((b, i) => (
        <rect key={i} x={x} y={y + b * h} width={w} height={6 + i * 8} fill={i ? D6 : D2} opacity={0.35} />
      ))}
    </g>
  );
};

/**
 * Tapering lattice transmission mast, foot centred on (0,0), top at (0,-h). base is the foot width.
 * Zig-zag bracing between the legs, platforms at a third and two thirds, a thin antenna whip on top
 * (the whip tip is at (0,-h-whip)).
 */
export const LatticeTower: React.FC<{ h: number; base: number; fill?: string; whip?: number; stroke?: number }> = ({ h, base, fill = D0, whip = 0, stroke = 4 }) => {
  const top = Math.max(8, base * 0.08);
  const half = (y: number) => top / 2 + (base / 2 - top / 2) * (y / h); // y measured up from the top
  const n = Math.max(6, Math.round(h / 34));
  const ys = Array.from({ length: n + 1 }).map((_, i) => -h + (h * i) / n);
  return (
    <g stroke={fill} strokeLinecap="round" fill="none">
      <path d={`M${-base / 2},0 L${-top / 2},${-h} M${base / 2},0 L${top / 2},${-h}`} strokeWidth={stroke * 1.6} />
      <path
        d={ys
          .slice(0, -1)
          .map((y, i) => {
            const y2 = ys[i + 1];
            const a = half(y + h);
            const b = half(y2 + h);
            return `M${-a},${y} L${b},${y2} M${a},${y} L${-b},${y2} M${-a},${y} L${a},${y}`;
          })
          .join(" ")}
        strokeWidth={stroke * 0.7}
      />
      {[1 / 3, 2 / 3].map((t) => {
        const y = -h + h * t;
        const a = half(h * t) + 10;
        return <line key={t} x1={-a} y1={y} x2={a} y2={y} strokeWidth={stroke * 1.4} />;
      })}
      {whip ? <line x1={0} y1={-h} x2={0} y2={-h - whip} strokeWidth={stroke} /> : null}
    </g>
  );
};

/**
 * Wingback armchair seen from behind, seat bottom on y=0, centred on x=0: tall back to y=-300,
 * wings either side, rolled arms. rim is the edge light on the side toward the glow (right).
 */
export const ArmchairBack: React.FC<{ fill?: string; rim?: string }> = ({ fill = D0, rim = D3 }) => (
  <g>
    <g fill={fill}>
      <path d="M-150,0 L-150,-150 Q-176,-160 -170,-190 Q-150,-210 -118,-196 L-112,-150 L112,-150 L118,-196 Q150,-210 170,-190 Q176,-160 150,-150 L150,0 Z" />
      <path d="M-120,-150 L-130,-262 Q-128,-300 -80,-304 L80,-304 Q128,-300 130,-262 L120,-150 Z" />
      <rect x={-136} y={-6} width={22} height={28} />
      <rect x={114} y={-6} width={22} height={28} />
    </g>
    <path d="M80,-304 Q128,-300 130,-262 L120,-150 M150,-150 L150,0 M118,-196 Q150,-210 170,-190" fill="none" stroke={rim} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
    <path d="M-60,-296 L-64,-160 M0,-298 L0,-160 M60,-296 L64,-160" stroke={D1} strokeWidth={3} opacity={0.8} />
  </g>
);

/** Night-city skyline strip on baseline y, random blocks with a few lit windows. */
export const CityBlocks: React.FC<{ seed: number; x0: number; x1: number; y: number; hMin: number; hMax: number; fill?: string; lit?: string }> = ({
  seed,
  x0,
  x1,
  y,
  hMin,
  hMax,
  fill = D0,
  lit = D4,
}) => {
  const r = rng(seed);
  const blocks: { x: number; w: number; h: number }[] = [];
  for (let x = x0; x < x1; ) {
    const bw = 24 + r() * 46;
    blocks.push({ x, w: bw, h: hMin + r() * (hMax - hMin) });
    x += bw - 4;
  }
  return (
    <g>
      <g fill={fill}>
        {blocks.map((b, i) => (
          <rect key={i} x={b.x} y={y - b.h} width={b.w} height={b.h + 2} />
        ))}
      </g>
      <g fill={lit}>
        {blocks.flatMap((b, i) =>
          Array.from({ length: Math.floor(b.h / 16) * 2 })
            .map((_, k) => ({ k, on: r() > 0.78 }))
            .filter((q) => q.on)
            .map(({ k }) => <rect key={`${i}-${k}`} x={b.x + 6 + (k % 2) * (b.w / 2 - 4)} y={y - b.h + 8 + Math.floor(k / 2) * 16} width={5} height={6} opacity={0.6} />),
        )}
      </g>
    </g>
  );
};

/** Drum-style microwave relay dish, side view, its circular face toward +x, centred on (0,0); face rx 26 ry 78. */
export const MicrowaveDrum: React.FC<{ fill?: string; face?: string }> = ({ fill = D0, face = D3 }) => (
  <g>
    <path d="M-60,-70 L0,-78 L0,78 L-60,70 Q-74,0 -60,-70 Z" fill={fill} />
    <ellipse cx={0} cy={0} rx={26} ry={78} fill={face} stroke={fill} strokeWidth={6} />
    <ellipse cx={6} cy={0} rx={12} ry={52} fill={D5} opacity={0.35} />
    <rect x={-96} y={-12} width={40} height={24} fill={fill} />
  </g>
);
