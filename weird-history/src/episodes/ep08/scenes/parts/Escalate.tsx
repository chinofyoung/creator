import React from "react";
import { spring } from "remotion";
import { bodyFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";
import { ramp, smooth } from "../../timeline";

/** Props for Ep 8 beats 7–8: the ticking tally tag, the gunner's linstock, the frigate's deck. Screen units. */

const K = ink.outline;
const commas = (n: number) => Math.round(n).toLocaleString("en-US");

/**
 * A big Oswald tag on a paper plate whose number ticks up from 0 to `to` over [at, at + len] (beat-local),
 * then sits. Reads `${prefix}${count}${suffix}`; it pops in with a small spring at `at`. Centre (x, y).
 */
export const TallyTag: React.FC<{
  f: number;
  at: number;
  len: number;
  to: number;
  prefix?: string;
  suffix: string;
  x: number;
  y: number;
  color: string;
  size?: number;
  rotateDeg?: number;
}> = ({ f, at, len, to, prefix = "", suffix, x, y, color, size = 60, rotateDeg = -3 }) => {
  const t = f - at;
  if (t < 0) return null;
  const pop = spring({ frame: t, fps: 30, config: { damping: 11, stiffness: 240, mass: 0.6 } });
  const k = smooth(ramp(f, at, at + len));
  // count in whole steps that land exactly on `to`
  const n = k >= 1 ? to : Math.floor((to * k) / (to > 100 ? 10 : 1)) * (to > 100 ? 10 : 1);
  const text = `${prefix}${commas(n)}${suffix}`;
  const full = `${prefix}${commas(to)}${suffix}`;
  const w = full.length * size * 0.56 + 60;
  const h = size + 34;
  // a tiny kick on each tick while counting
  const tick = k > 0 && k < 1 ? Math.sin(f * 2.2) * 1.5 : 0;
  return (
    <g transform={`translate(${x},${y + tick}) rotate(${rotateDeg}) scale(${0.6 + 0.4 * pop})`} opacity={Math.min(1, t / 3)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={K} transform="translate(8,9)" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={ink.paper} stroke={K} strokeWidth={6} />
      <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} rx={4} fill="none" stroke={color} strokeWidth={4} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={3} fill={color}>
        {text}
      </text>
    </g>
  );
};

/**
 * A gunner's linstock: a short staff with a forked head holding a smouldering slow match. `lit` 1 = a little
 * flame, 0 = out (a curl of grey smoke rises instead). The staff runs from (x0, y0) up to the head at (x1, y1).
 */
export const Linstock: React.FC<{ x0: number; y0: number; x1: number; y1: number; lit: number; f: number }> = ({ x0, y0, x1, y1, lit, f }) => {
  const ang = Math.atan2(y1 - y0, x1 - x0);
  const deg = (ang * 180) / Math.PI;
  const flick = Math.sin(f * 0.9) * 0.12 + Math.sin(f * 1.7) * 0.06;
  const fl = Math.max(0, lit) * (1 + flick) * 1.5;
  const out = 1 - Math.max(0, lit);
  // the match's glowing end, (18, -44) in the fork's rotated frame
  const th = ((deg + 90) * Math.PI) / 180;
  const tx = x1 + 18 * Math.cos(th) + 44 * Math.sin(th);
  const ty = y1 + 18 * Math.sin(th) - 44 * Math.cos(th);
  return (
    <g>
      <path d={`M${x0},${y0} L${x1},${y1}`} stroke={K} strokeWidth={16} strokeLinecap="round" />
      <path d={`M${x0},${y0} L${x1},${y1}`} stroke={ink.khaki} strokeWidth={8} strokeLinecap="round" />
      <g transform={`translate(${x1},${y1}) rotate(${deg + 90})`}>
        {/* the brass fork */}
        <path d="M-16,-26 Q-18,0 0,4 Q18,0 16,-26" stroke={K} strokeWidth={11} fill="none" strokeLinecap="round" />
        <path d="M-16,-26 Q-18,0 0,4 Q18,0 16,-26" stroke={ink.mustard} strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* the coiled match cord, its glowing end at the fork's tip */}
        <path d="M14,-26 Q30,-34 18,-44" stroke={K} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M14,-26 Q30,-34 18,-44" stroke={ink.paper} strokeWidth={4} fill="none" strokeLinecap="round" />
        <circle cx={18} cy={-44} r={7} fill={lit > 0.05 ? ink.brick : ink.outline} stroke={K} strokeWidth={3} />
      </g>
      {fl > 0.03 && (
        <g transform={`translate(${tx},${ty - 4}) scale(${fl})`}>
          <path d="M0,10 Q-22,-10 -6,-34 Q-4,-18 4,-22 Q2,-40 10,-56 Q30,-24 18,-2 Q12,12 0,10Z" fill={ink.brick} stroke={K} strokeWidth={5} strokeLinejoin="round" />
          <path d="M2,6 Q-8,-8 2,-22 Q6,-12 10,-16 Q20,-4 12,4 Q8,10 2,6Z" fill={ink.mustard} />
        </g>
      )}
      {out > 0.05 &&
        [0, 1, 2].map((i) => {
          const t = ((f / 40 + i / 3) % 1 + 1) % 1;
          return (
            <circle
              key={i}
              cx={tx + Math.sin(t * 6 + i) * 10}
              cy={ty - 10 - t * 90}
              r={6 + t * 12}
              fill={ink.paper}
              stroke={K}
              strokeWidth={3}
              opacity={out * (1 - t) * 0.9}
            />
          );
        })}
    </g>
  );
};

/**
 * The frigate's quarterdeck seen from on board: a khaki plank deck from `y` down, and in front of the sea a
 * black bulwark (rail) with the white strake, its top at `railY`. x spans the whole frame plus overscan.
 */
export const DeckRail: React.FC<{ railY: number }> = ({ railY }) => (
  <g>
    <path d={`M-200,${railY} L1280,${railY} L1280,${railY + 120} L-200,${railY + 120}Z`} fill={K} />
    <path d={`M-200,${railY + 40} L1280,${railY + 40}`} stroke={ink.paper} strokeWidth={22} />
    <path d={`M-200,${railY + 40} L1280,${railY + 40}`} stroke={ink.outline} strokeWidth={3} opacity={0.4} />
    <path d={`M-200,${railY - 10} L1280,${railY - 10}`} stroke={K} strokeWidth={26} strokeLinecap="round" />
    <path d={`M-200,${railY - 12} L1280,${railY - 12}`} stroke={ink.khaki} strokeWidth={12} />
    {[-80, 160, 400, 640, 880, 1120].map((x) => (
      <rect key={x} x={x - 9} y={railY - 4} width={18} height={44} fill={ink.mustard} stroke={K} strokeWidth={4} />
    ))}
  </g>
);

export const Deck: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={-200} y={y} width={1480} height={2000 - y} fill={ink.khaki} />
    <rect x={-200} y={y} width={1480} height={2000 - y} fill="url(#ht-khaki)" opacity={0.5} />
    {Array.from({ length: 9 }, (_, i) => y + 30 + i * i * 9 + i * 26).map((yy) => (
      <path key={yy} d={`M-200,${yy} L1280,${yy}`} stroke={K} strokeWidth={4} opacity={0.55} />
    ))}
    <path d={`M-200,${y} L1280,${y}`} stroke={K} strokeWidth={8} />
  </g>
);
