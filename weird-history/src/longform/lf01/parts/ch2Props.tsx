import React from "react";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { PoyaisCrest, starD } from "../../figures/lfShared";

/** Chapter 2 props (world units, 1 = 1 px at camera 1): tables, rum and jewels, chandeliers, goblets, documents. */

const W = 7;
const OFF = 3.5;

/** A plain wooden table seen front-on: top surface at y (x0..x1), skirt and legs to the floor. */
export const Table: React.FC<{ x0: number; x1: number; y: number; floor: number; cloth?: string }> = ({ x0, x1, y, floor, cloth }) => (
  <g>
    <Plate d={`M${x0},${y} L${x1},${y} L${x1 + 20},${y + 30} L${x0 - 20},${y + 30}Z`} fill={cloth ?? ink.khaki} w={W} off={OFF} ht={cloth ? "ht-khaki" : "ht-mustard"} htOpacity={0.3} />
    {cloth ? (
      <Plate d={`M${x0 - 20},${y + 30} L${x1 + 20},${y + 30} L${x1 + 24},${floor} L${x0 - 24},${floor}Z`} fill={cloth} w={W} off={OFF} ht="ht-khaki" htOpacity={0.25} />
    ) : (
      <g>
        <Plate d={`M${x0 - 20},${y + 30} L${x1 + 20},${y + 30} L${x1 + 20},${y + 74} L${x0 - 20},${y + 74}Z`} fill={ink.khaki} w={W} off={OFF} ht="ht-khaki" htOpacity={0.6} />
        {[x0 + 10, x1 - 40].map((lx) => (
          <Plate key={lx} d={`M${lx},${y + 74} L${lx + 30},${y + 74} L${lx + 26},${floor} L${lx + 4},${floor}Z`} fill={ink.khaki} w={W} off={OFF} ht="ht-khaki" htOpacity={0.6} />
        ))}
      </g>
    )}
    {cloth && Array.from({ length: Math.floor((x1 - x0) / 140) }, (_, i) => <path key={i} d={`M${x0 + 70 + i * 140},${y + 40} L${x0 + 64 + i * 140},${floor - 6}`} stroke={ink.outline} strokeWidth={3} opacity={0.25} />)}
  </g>
);

/** A crate of rum bottles, base centre (x,y), ~300 wide at s=1. */
export const RumCrate: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[-100, -34, 32, 98].map((bx, i) => (
      <g key={bx} transform={`translate(${bx},-110) rotate(${(i - 1.5) * 3})`}>
        <Plate d="M-24,0 L-24,-90 Q-24,-110 -10,-118 L-10,-150 L10,-150 L10,-118 Q24,-110 24,-90 L24,0Z" fill={i % 2 ? ink.navy2 : ink.navy} w={W * 0.8} off={OFF} ht="ht-navy" htOpacity={0.4} />
        <Plate d="M-12,-150 L12,-150 L12,-164 L-12,-164Z" fill={ink.brick} w={W * 0.6} off={0} />
        <Plate d="M-20,-74 L20,-74 L20,-34 L-20,-34Z" fill={ink.paper} w={W * 0.5} off={0} />
        <text x={0} y={-46} textAnchor="middle" fontFamily={titleFont} fontSize={18} fill={ink.brick}>
          RUM
        </text>
        <path d="M-14,-100 L-14,-20" stroke={ink.paper} strokeWidth={5} opacity={0.35} strokeLinecap="round" />
      </g>
    ))}
    <Plate d="M-150,0 L150,0 L150,-120 L-150,-120Z" fill={ink.khaki} w={W} off={OFF} ht="ht-khaki" htOpacity={0.6} />
    {[-80, -40].map((yy) => (
      <path key={yy} d={`M-150,${yy} L150,${yy}`} stroke={ink.outline} strokeWidth={4} opacity={0.5} />
    ))}
    <text x={0} y={-50} textAnchor="middle" fontFamily={titleFont} fontSize={44} letterSpacing={6} fill={ink.outline} opacity={0.75}>
      RUM · XXX
    </text>
  </g>
);

/** An open jewellery casket spilling pearls and gems, base centre (x,y), ~230 wide at s=1. `glint` = frame. */
export const JewelBox: React.FC<{ x: number; y: number; s?: number; glint?: number }> = ({ x, y, s = 1, glint = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Plate d="M-110,-90 L110,-90 L96,-190 L-96,-190Z" fill={ink.brick} w={W} off={OFF} ht="ht-brick" htOpacity={0.5} />
    <Plate d="M-80,-100 L80,-100 L70,-170 L-70,-170Z" fill={ink.navy2} w={W * 0.6} off={0} />
    {[-50, -20, 10, 40, 64].map((gx, i) => (
      <circle key={gx} cx={gx} cy={-98 - (i % 2) * 12} r={16} fill={i % 2 ? ink.paper : ink.mustard} stroke={ink.outline} strokeWidth={4} />
    ))}
    <path d="M-90,-96 Q-120,-40 -150,-10" stroke={ink.paper} strokeWidth={14} strokeDasharray="1 16" strokeLinecap="round" fill="none" />
    <Plate d="M-118,0 L118,0 L118,-96 L-118,-96Z" fill={ink.brick} w={W} off={OFF} ht="ht-brick" htOpacity={0.4} />
    <path d="M-118,-20 L118,-20 M-118,-76 L118,-76" stroke={ink.mustard} strokeWidth={8} />
    <Plate d="M-18,-60 L18,-60 L18,-34 L-18,-34Z" fill={ink.mustard} w={W * 0.6} off={0} />
    {[0, 1, 2].map((i) => {
      const p = ((glint + i * 17) % 45) / 45;
      return (
        <path key={i} d={starD(18 * Math.sin(p * Math.PI), 0.25, 4)} transform={`translate(${-40 + i * 44},${-140 - i * 10})`} fill={ink.paper} stroke={ink.outline} strokeWidth={2} />
      );
    })}
  </g>
);

/** A brass chandelier hanging from y=-40 to (x,y); candles flicker with t. ~360 wide at s=1. */
export const Chandelier: React.FC<{ x: number; y: number; s?: number; t: number; lit?: number }> = ({ x, y, s = 1, t, lit = 1 }) => {
  const sway = Math.sin(t / 40) * 1.6;
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${sway} 0 ${-y / s})`}>
      <path d={`M0,${-y / s - 40} L0,-120`} stroke={ink.outline} strokeWidth={8} />
      <circle cx={0} cy={0} r={260 * lit} fill={ink.mustard} opacity={0.12} />
      <path d="M-170,-10 Q0,80 170,-10" stroke={ink.outline} strokeWidth={18} fill="none" />
      <path d="M-170,-10 Q0,80 170,-10" stroke={ink.mustard} strokeWidth={9} fill="none" />
      <path d="M-100,-60 Q0,10 100,-60" stroke={ink.outline} strokeWidth={14} fill="none" />
      <path d="M-100,-60 Q0,10 100,-60" stroke={ink.mustard} strokeWidth={7} fill="none" />
      <Plate d="M-24,-130 L24,-130 L36,40 Q0,70 -36,40Z" fill={ink.mustard} w={W * 0.8} off={OFF} ht="ht-khaki" htOpacity={0.4} />
      {[-170, -110, -50, 50, 110, 170, -100, 0, 100].map((cx, i) => {
        const cy = i < 6 ? (Math.abs(cx) > 140 ? -16 : Math.abs(cx) > 80 ? 14 : 30) : i === 7 ? -26 : -50;
        const fl = 1 + Math.sin(t / 3 + i * 1.7) * 0.18;
        return (
          <g key={i} transform={`translate(${cx},${cy})`}>
            <Plate d="M-8,0 L8,0 L8,-40 L-8,-40Z" fill={ink.paper} w={W * 0.5} off={0} />
            <path d={`M0,-44 Q-10,${-58 * fl} 0,${-76 * fl} Q10,${-58 * fl} 0,-44Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={3} opacity={lit} />
          </g>
        );
      })}
      {[-130, -60, 60, 130].map((dx) => (
        <path key={dx} d={`M${dx},${dx % 120 === 0 ? 0 : 18} l0,40`} stroke={ink.paper} strokeWidth={6} strokeDasharray="6 8" opacity={0.8} />
      ))}
    </g>
  );
};

/** A raised hand holding a goblet (a toast), grip at (x,y), tilt degrees. */
export const ToastHand: React.FC<{ x: number; y: number; s?: number; tilt?: number; sleeve?: string }> = ({ x, y, s = 1, tilt = 0, sleeve = ink.navy }) => (
  <g transform={`translate(${x},${y}) rotate(${tilt}) scale(${s})`}>
    <Plate d="M-22,40 L22,40 L26,160 L-26,160Z" fill={sleeve} w={W} off={OFF} />
    <Plate d="M-24,30 L24,30 L24,46 L-24,46Z" fill={ink.paper} w={W * 0.7} off={0} />
    <Plate d="M-16,-46 Q-6,-90 0,-96 Q6,-90 16,-46Z" fill={ink.mustard} w={W * 0.7} off={OFF * 0.5} />
    <path d="M-12,-74 Q0,-66 12,-74" stroke={ink.brick} strokeWidth={9} fill="none" />
    <path d="M0,-46 L0,-14 M-14,-12 L14,-12" stroke={ink.outline} strokeWidth={8} strokeLinecap="round" />
    <Plate d="M-22,-12 Q-26,30 0,34 Q26,30 22,-12 Q0,-20 -22,-12Z" fill={ink.skin} w={W * 0.8} off={OFF * 0.5} />
  </g>
);

/**
 * An official paper (commission, patent of nobility, proclamation): paper sheet with a double rule, a title,
 * a subtitle, dummy lines, the Poyais crest and an optional wax seal on ribbons. Centre (x,y), 340×440 at s=1.
 */
export const Certificate: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  head?: string;
  title: string;
  sub?: string;
  seal?: boolean;
  tint?: string;
}> = ({ x, y, s = 1, rot = 0, head = "STATE OF POYAIS", title, sub, seal = true, tint = ink.navy }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-160} y={-206} width={340} height={440} fill={ink.outline} opacity={0.4} />
    <Plate d="M-170,-220 L170,-220 L170,220 L-170,220Z" fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.18} />
    <rect x={-150} y={-200} width={300} height={400} fill="none" stroke={tint} strokeWidth={6} />
    <rect x={-140} y={-190} width={280} height={380} fill="none" stroke={tint} strokeWidth={2} />
    <text x={0} y={-160} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={18} letterSpacing={4} fill={ink.outline}>
      {head}
    </text>
    <g transform="translate(0,-100)">
      <PoyaisCrest r={36} w={4} off={2} />
    </g>
    <text x={0} y={-22} textAnchor="middle" fontFamily={titleFont} fontSize={Math.min(52, 560 / Math.max(6, title.length))} letterSpacing={2} fill={tint}>
      {title}
    </text>
    {sub && (
      <text x={0} y={14} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={18} letterSpacing={2} fill={ink.outline}>
        {sub}
      </text>
    )}
    {[50, 74, 98, 122].map((ly, i) => (
      <path key={ly} d={`M-110,${ly} L${i === 3 ? 30 : 110},${ly}`} stroke={ink.outline} strokeWidth={3} opacity={0.3} strokeDasharray="60 8 30 8" />
    ))}
    <path d="M-120,170 q12,-20 24,-6 t22,-6 t20,4 q10,-14 36,-2" stroke={ink.outline} strokeWidth={3} fill="none" />
    {seal && (
      <g transform="translate(100,160)">
        <path d="M-8,10 L-24,70 L-10,62 L-2,76Z M8,10 L22,72 L8,64 L2,78Z" fill={ink.brick} stroke={ink.outline} strokeWidth={4} />
        <circle r={34} fill={ink.brick} stroke={ink.outline} strokeWidth={5} />
        <circle r={22} fill="none" stroke={ink.paper} strokeWidth={3} opacity={0.6} />
        <path d={starD(12)} fill={ink.paper} opacity={0.7} />
      </g>
    )}
  </g>
);

/** Thought-cloud poster frame: a paper cloud with bumps, children clipped to it. `open` 0..1 grows it from its tail. */
export const ThoughtCloud: React.FC<{ x: number; y: number; w: number; h: number; open: number; id: string; tail: [number, number]; children?: React.ReactNode }> = ({
  x,
  y,
  w,
  h,
  open,
  id,
  tail,
  children,
}) => {
  if (open <= 0) return null;
  const n = 14;
  const d =
    Array.from({ length: n }, (_, i) => {
      const a0 = (i / n) * Math.PI * 2;
      const a1 = ((i + 1) / n) * Math.PI * 2;
      const p0 = [Math.cos(a0) * w * 0.5, Math.sin(a0) * h * 0.5];
      const p1 = [Math.cos(a1) * w * 0.5, Math.sin(a1) * h * 0.5];
      const am = (a0 + a1) / 2;
      const c = [Math.cos(am) * w * 0.6, Math.sin(am) * h * 0.62];
      return `${i ? "" : `M${p0[0].toFixed(0)},${p0[1].toFixed(0)} `}Q${c[0].toFixed(0)},${c[1].toFixed(0)} ${p1[0].toFixed(0)},${p1[1].toFixed(0)}`;
    }).join(" ") + "Z";
  const sc = Math.min(1, open);
  const tx = tail[0] - x;
  const ty = tail[1] - y;
  return (
    <g>
      {[0.25, 0.5, 0.75].map((u, i) =>
        open > u * 0.6 ? <circle key={i} cx={tail[0] - tx * u * 0.5} cy={tail[1] - ty * u * 0.5} r={14 + i * 10} fill={ink.paper} stroke={ink.outline} strokeWidth={W} /> : null,
      )}
      <g transform={`translate(${x},${y}) scale(${sc})`}>
        <defs>
          <clipPath id={id}>
            <path d={d} />
          </clipPath>
        </defs>
        <path d={d} transform="translate(16,18)" fill={ink.outline} opacity={0.5} />
        <path d={d} fill={ink.paper} />
        <g clipPath={`url(#${id})`}>{children}</g>
        <path d={d} fill="none" stroke={ink.outline} strokeWidth={W * 1.4} strokeLinejoin="round" />
      </g>
    </g>
  );
};

/** A four-point glint at (x,y) that flashes for ~16 frames from `at`. */
export const Glint: React.FC<{ x: number; y: number; f: number; at: number; r?: number }> = ({ x, y, f, at, r = 40 }) => {
  const p = (f - at) / 16;
  if (p < 0 || p > 1) return null;
  return <path d={starD(r * Math.sin(p * Math.PI), 0.22, 4)} transform={`translate(${x},${y}) rotate(${p * 40})`} fill={ink.paper} stroke={ink.outline} strokeWidth={3} />;
};

/** A small label plate with a pointer line (call-outs in the St Joseph tour and the ministers' row). Centre (x,y). */
export const CallOut: React.FC<{ x: number; y: number; text: string; p: number; size?: number; to?: [number, number]; fill?: string }> = ({ x, y, text, p, size = 34, to, fill = ink.paper }) => {
  if (p <= 0) return null;
  const w = text.length * size * 0.56 + 40;
  return (
    <g>
      {to && <path d={`M${x},${y} L${x + (to[0] - x) * Math.min(1, p)},${y + (to[1] - y) * Math.min(1, p)}`} stroke={ink.outline} strokeWidth={6} strokeDasharray="2 12" strokeLinecap="round" />}
      <g transform={`translate(${x},${y}) scale(${p})`}>
        <Plate d={`M${-w / 2},${-size * 0.8} L${w / 2},${-size * 0.8} L${w / 2},${size * 0.8} L${-w / 2},${size * 0.8}Z`} fill={fill} w={W * 0.8} off={OFF} />
        <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={3} fill={fill === ink.paper ? ink.outline : ink.paper}>
          {text}
        </text>
      </g>
    </g>
  );
};

/** A rubber-stamp impression drawn in world space (so it rides the camera): thumps from 1.6× to 1× at `at`. */
export const WorldStamp: React.FC<{ x: number; y: number; text: string; f: number; at: number; size?: number; rot?: number; color?: string }> = ({
  x,
  y,
  text,
  f,
  at,
  size = 70,
  rot = -10,
  color = ink.brick,
}) => {
  const t = f - at;
  if (t < 0) return null;
  const s = 1 + 0.6 * Math.max(0, 1 - t / 6) ** 2;
  const w = text.length * size * 0.6 + 60;
  const h = size + 40;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={Math.min(0.92, t / 3)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={color} strokeWidth={9} rx={6} />
      <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} fill="none" stroke={color} strokeWidth={3} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={titleFont} fontSize={size} letterSpacing={6} fill={color}>
        {text}
      </text>
    </g>
  );
};
