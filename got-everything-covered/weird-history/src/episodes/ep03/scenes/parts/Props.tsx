import React from "react";
import { interpolate } from "remotion";
import { bodyFont, titleFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";
import { shoePath } from "../../../../kit/figures/medieval";

/** Props for Ep 3 beats 7–11. All SVG <g>s in screen units; they need HalftoneDefs in the same svg. */

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const K = ink.outline;

/** An inked plate with a misregistered fill (the poster look), for props drawn at screen scale. */
const Ink: React.FC<{ d: string; fill: string; w?: number; off?: number; ht?: string; htOpacity?: number }> = ({
  d,
  fill,
  w = 8,
  off = 4,
  ht,
  htOpacity = 0.4,
}) => (
  <g>
    <g transform={`translate(${off},${off * 0.7})`}>
      <path d={d} fill={fill} />
      {ht && <path d={d} fill={`url(#${ht})`} opacity={htOpacity} />}
    </g>
    <path d={d} fill="none" stroke={K} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
  </g>
);

/**
 * The fife's sour note, from the instrument's tip at (x, y). `f` is frames since the note:
 * a crooked eighth note wobbles out, rises, then sags and tips over, trailing queasy squiggles.
 */
export const SourNote: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => {
  if (f < 0) return null;
  const p = interpolate(f, [0, 20], [0, 1], clamp);
  const pop = interpolate(f, [0, 4], [0.3, 1], clamp);
  const nx = x + 40 + 90 * p;
  const ny = y - 30 - 160 * p + 170 * p * p;
  const rot = 10 + 70 * p * p + Math.sin(f * 1.4) * 8 * (1 - p * 0.6);
  return (
    <g>
      {[0, 1].map((i) => {
        const yy = y - 6 + i * 26;
        const len = 40 + 50 * pop;
        return (
          <path
            key={i}
            d={`M${x + 14},${yy} q${len / 6},-14 ${len / 3},0 t${len / 3},0 t${len / 3},0`}
            stroke={K}
            strokeWidth={6}
            fill="none"
            strokeLinecap="round"
            opacity={interpolate(f, [0, 3, 30, 40], [0, 1, 1, 0.6], clamp)}
          />
        );
      })}
      <g transform={`translate(${nx},${ny}) rotate(${rot}) scale(${pop * 1.5})`}>
        {/* crooked stem and a limp flag */}
        <path d="M16,-4 L18,-34 L12,-48 L16,-72" stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16,-72 q26,14 18,40 q-2,6 -8,10" stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" />
        <g transform="rotate(-22)">
          <ellipse cx={4} cy={6} rx={20} ry={14} fill={ink.brick} />
          <ellipse cx={0} cy={2} rx={20} ry={14} fill="none" stroke={K} strokeWidth={6} />
        </g>
      </g>
    </g>
  );
};

/** A lute in its own units: body centred on (0,0), about 150 wide, neck up and to the right. */
const Lute: React.FC = () => (
  <g transform="rotate(32)">
    <Ink d="M-34,-150 L34,-150 L30,-40 L-30,-40Z" fill={ink.khaki} w={7} off={3} />
    <Ink d="M-30,-150 L-44,-196 L28,-196 L30,-150Z" fill={ink.brick} w={7} off={3} />
    {[-178, -164].map((py) => (
      <path key={py} d={`M-48,${py} L-30,${py} M30,${py} L44,${py}`} stroke={K} strokeWidth={7} strokeLinecap="round" />
    ))}
    <Ink d="M0,-60 C70,-60 92,20 80,70 C66,124 30,140 0,140 C-30,140 -66,124 -80,70 C-92,20 -70,-60 0,-60Z" fill={ink.mustard} w={8} off={4} ht="ht-brick" htOpacity={0.3} />
    <circle cx={0} cy={22} r={22} fill={K} />
    <rect x={-30} y={90} width={60} height={12} rx={4} fill={ink.navy2} stroke={K} strokeWidth={5} />
    {[-9, -3, 3, 9].map((sx) => (
      <path key={sx} d={`M${sx},-196 L${sx},96`} stroke={K} strokeWidth={2} opacity={0.75} />
    ))}
  </g>
);

/**
 * The council's "NO MUSIC" notice: a paper board nailed to two posts, with a lute under a brick
 * circle-and-slash and the words "NO MUSIC". (x, y) is the centre of the board.
 */
export const NoMusicSign: React.FC<{ x: number; y: number; scale?: number; postsTo?: number }> = ({ x, y, scale = 1, postsTo }) => {
  const board = "M-270,-240 L270,-240 L270,250 L-270,250Z";
  const postLen = postsTo !== undefined ? (postsTo - y) / scale : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {postLen > 0 &&
        [-190, 190].map((px) => <Ink key={px} d={`M${px - 22},0 L${px + 22},0 L${px + 22},${postLen} L${px - 22},${postLen}Z`} fill={ink.khaki} ht="ht-navy" htOpacity={0.3} />)}
      <path d={board} fill={K} transform="translate(14,16)" />
      <Ink d={board} fill={ink.paper} w={10} ht="ht-khaki" htOpacity={0.25} />
      <path d="M-246,-216 L246,-216 L246,226 L-246,226Z" fill="none" stroke={ink.brick} strokeWidth={6} />
      {[-232, 232].map((nx) => [-226, 236].map((ny) => <circle key={`${nx}${ny}`} cx={nx} cy={ny} r={7} fill={K} />))}
      <g transform="translate(0,-62) scale(0.78)">
        <Lute />
      </g>
      {/* the ban */}
      <circle cx={0} cy={-62} r={150} fill="none" stroke={K} strokeWidth={44} />
      <circle cx={0} cy={-62} r={150} fill="none" stroke={ink.brick} strokeWidth={30} />
      <path d="M-106,-168 L106,44" stroke={K} strokeWidth={44} strokeLinecap="butt" />
      <path d="M-106,-168 L106,44" stroke={ink.brick} strokeWidth={30} strokeLinecap="butt" />
      <text x={0} y={202} textAnchor="middle" fontFamily={titleFont} fontSize={112} fill={ink.brick} letterSpacing={4}>
        NO MUSIC
      </text>
    </g>
  );
};

/** Expanding ring arcs either side of a bell at (x, y); `f` is frames since the toll. */
export const BellRings: React.FC<{ x: number; y: number; f: number; size?: number }> = ({ x, y, f, size = 1 }) => {
  if (f < 0 || f > 40) return null;
  return (
    <g>
      {[0, 8, 16].map((d) =>
        [-1, 1].map((side) => {
          const t = (f - d) / 22;
          if (t < 0 || t > 1) return null;
          const r = (24 + 70 * t) * size;
          return (
            <path
              key={`${d}${side}`}
              d={`M${x + side * r * 0.5},${y - r * 0.8} Q${x + side * r * 1.05},${y} ${x + side * r * 0.5},${y + r * 0.8}`}
              stroke={K}
              strokeWidth={7 * size}
              fill="none"
              strokeLinecap="round"
              opacity={1 - t}
            />
          );
        }),
      )}
    </g>
  );
};

const MONTHS_GRID = Array.from({ length: 28 }, (_, i) => i);

/** One calendar page, its top edge at y = 0 (centre x = 0). */
const CalPage: React.FC<{ month: string }> = ({ month }) => (
  <g>
    <path d="M-220,0 L220,0 L220,400 L-220,400Z" fill={K} transform="translate(12,14)" />
    <Ink d="M-220,0 L220,0 L220,400 L-220,400Z" fill={ink.paper} w={9} ht="ht-khaki" htOpacity={0.15} />
    <Ink d="M-220,0 L220,0 L220,78 L-220,78Z" fill={ink.brick} w={9} off={0} />
    <text x={0} y={58} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={46} fill={ink.paper} letterSpacing={10}>
      1518
    </text>
    <text x={0} y={190} textAnchor="middle" fontFamily={titleFont} fontSize={month.length > 6 ? 84 : 104} fill={ink.navy} letterSpacing={3}>
      {month}
    </text>
    {MONTHS_GRID.map((i) => (
      <rect key={i} x={-182 + (i % 7) * 52} y={226 + Math.floor(i / 7) * 40} width={40} height={30} fill="none" stroke={K} strokeWidth={3} opacity={0.55} />
    ))}
  </g>
);

/**
 * A wall calendar hung from a nail, its top edge at y. `pages` lists the months from the first
 * shown to the last; page i flips up and away at flips[i] (beat-local), over 5 frames.
 */
export const Calendar: React.FC<{ x: number; y: number; f: number; pages: string[]; flips: number[] }> = ({ x, y, f, pages, flips }) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-120,10 L0,-58 L120,10" stroke={K} strokeWidth={6} fill="none" />
    <circle cx={0} cy={-60} r={11} fill={K} />
    {pages
      .map((m, i) => ({ m, i }))
      .reverse()
      .map(({ m, i }) => {
        const at = flips[i];
        if (at === undefined) return <CalPage key={m} month={m} />;
        const s = interpolate(f, [at, at + 5], [1, 0], clamp);
        if (s <= 0.02) return null;
        return (
          <g key={m} transform={`scale(1,${s})`}>
            <CalPage month={m} />
          </g>
        );
      })}
    {/* binding rings */}
    {[-150, -50, 50, 150].map((rx) => (
      <rect key={rx} x={rx - 8} y={-14} width={16} height={34} rx={8} fill={ink.navy} stroke={K} strokeWidth={5} />
    ))}
  </g>
);

/** A soft exhaled breath: three paper puffs drifting out and fading. `f` = frames since the exhale. */
export const Puff: React.FC<{ x: number; y: number; f: number; dir?: 1 | -1 }> = ({ x, y, f, dir = 1 }) => {
  if (f < 0 || f > 36) return null;
  const t = f / 36;
  const o = interpolate(f, [0, 4, 24, 36], [0, 1, 1, 0], clamp);
  return (
    <g opacity={o} transform={`translate(${x + dir * 70 * t},${y - 20 * t})`}>
      {[
        [0, 0, 16],
        [dir * 26, -8, 20],
        [dir * 52, 2, 14],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r * (0.7 + t * 0.6)} fill={ink.paper} stroke={K} strokeWidth={5} />
      ))}
    </g>
  );
};

/**
 * A single brick-red 1500s shoe, big, at heel-ground point (x, y). `lift` raises the toe
 * (degrees, pivoting on the heel).
 */
export const RedShoe: React.FC<{ x: number; y: number; scale: number; lift?: number }> = ({ x, y, scale, lift = 0 }) => {
  const d = shoePath(1);
  const w = 9 / scale;
  return (
    <g transform={`translate(${x},${y}) scale(${scale}) rotate(${-lift}) translate(12,-12)`}>
      <g transform={`translate(${0.5},${0.35})`}>
        <path d={d} fill={ink.brick} />
        <path d={d} fill="url(#ht-brick)" opacity={0.4} />
      </g>
      {/* the dark opening and the heel line */}
      <path d="M-11,-7 Q-2,3 10,-7Z" fill={K} stroke={K} strokeWidth={w * 0.8} strokeLinejoin="round" />
      <path d={d} fill="none" stroke={K} strokeWidth={w} strokeLinejoin="round" />
      <path d="M-12,8 L22,8" stroke={K} strokeWidth={w * 0.6} opacity={0.8} />
      <path d="M9,-3 Q18,-2 21,4" stroke={ink.paper} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" opacity={0.85} />
      <path d="M-6,-4 Q-2,-2 2,-4" stroke={ink.mustard} strokeWidth={w * 0.5} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Short ink motion ticks fanning around a point, for an impact. `f` = frames since the hit. */
export const ImpactTicks: React.FC<{ x: number; y: number; f: number; r?: number }> = ({ x, y, f, r = 120 }) => {
  if (f < 0 || f > 14) return null;
  const t = f / 14;
  return (
    <g opacity={1 - t * t}>
      {[-160, -130, -100, -80, -50, -20].map((a) => {
        const rad = (a * Math.PI) / 180;
        const r0 = r * (0.7 + 0.4 * t);
        const r1 = r0 + 46;
        return (
          <path
            key={a}
            d={`M${x + Math.cos(rad) * r0},${y + Math.sin(rad) * r0 * 0.7} L${x + Math.cos(rad) * r1},${y + Math.sin(rad) * r1 * 0.7}`}
            stroke={K}
            strokeWidth={9}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};
