import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, Plate, Pt } from "./shared";
import { Shoe } from "./human";
import { HeadShape, ik, MedExpression, MedFace, P } from "./medieval";

/**
 * Drawing helpers shared by the Ep 8 (Pig War, 1859) figures: Settler (Farmer, HbcMan), Soldier1859 (+ Admiral),
 * Kaiser and PigWarProps. Built on shared.tsx / human.tsx / medieval.tsx; nothing here is used by Ep 1–7.
 *
 * Every 1859 human uses the same rig (Londoner proportions): feet at y = 0, hips at -140, shoulders at -232,
 * head centre at (0, -270). Scale 1 ≈ 300 px to the crown of the head.
 */

export { dirOf } from "./napoleonic";
export type { Facing } from "./napoleonic";

export const RIG = {
  HIP_Y: -140,
  SH_Y: -232,
  SH_X: 24,
  HEAD_Y: -270,
  RX: 26,
  RY: 30,
  THIGH: 66,
  SHIN: 64,
  UPPER: 46,
  FORE: 44,
} as const;

export type LegMode = "stand" | "wide" | "walk" | "sit";
export type LegPts = { hip: Pt; knee: Pt; ankle: Pt; foot: Pt; toe: 1 | -1 };

/** Back and front leg geometry for a stance. `phase` drives "walk" (0..1 loop). "sit" puts the hips on a seat at y = -62. */
export const legRig = (mode: LegMode, phase = 0, hipY: number = RIG.HIP_Y): [LegPts, LegPts] => {
  const a = phase * Math.PI * 2;
  const make = (hip: Pt, foot: Pt, toe: 1 | -1, bend: 1 | -1 = -1): LegPts => {
    const ankle: Pt = [foot[0] - toe * 2, foot[1] - 12];
    return { hip, knee: ik(hip, ankle, RIG.THIGH, RIG.SHIN, bend), ankle, foot, toe };
  };
  if (mode === "sit") {
    const hipB: Pt = [-6, -62];
    const hipF: Pt = [6, -62];
    return [
      { hip: hipB, knee: [52, -74], ankle: [58, -12], foot: [60, 0], toe: 1 },
      { hip: hipF, knee: [64, -70], ankle: [72, -12], foot: [74, 0], toe: 1 },
    ];
  }
  if (mode === "walk") {
    const foot = (o: number): Pt => {
      const s = Math.sin(a + o);
      const c = Math.cos(a + o);
      return [28 * s, c > 0 ? -c * 12 : 0];
    };
    return [make([-8, hipY], foot(Math.PI), 1), make([8, hipY], foot(0), 1)];
  }
  const spread = mode === "wide" ? 30 : 13;
  return [make([-9, hipY], [-spread, 0], -1), make([9, hipY], [spread, 0], 1)];
};

/** A trouser leg (hip → knee → ankle) with a boot. `stripe` adds a welt down the outer seam. */
export const TrouserLeg: React.FC<{
  l: LegPts;
  width: number;
  color: string;
  ht?: string;
  stripe?: string;
  w: number;
  off: number;
}> = ({ l, width, color, ht, stripe, w, off }) => (
  <g>
    <Limb d={`M${P(l.hip)} L${P(l.knee)} L${P(l.ankle)}`} width={width} color={color} w={w} off={off} ht={ht} htOpacity={0.3} />
    {stripe && (
      <path
        d={`M${P(l.hip)} L${P(l.knee)} L${P(l.ankle)}`}
        transform={`translate(${fmt(off * 0.6 + width * 0.18)},${fmt(off * 0.4)})`}
        stroke={stripe}
        strokeWidth={width * 0.16}
        fill="none"
        strokeLinejoin="round"
      />
    )}
    <Shoe f={l.foot} t={l.toe} kind="boot" w={w} off={off} />
  </g>
);

/** Two-bone arm (shoulder → hand) with an elbow solved by IK. bend +1 bows the elbow outward/downward on a hanging arm. */
export const armTo = (sh: Pt, hand: Pt, bend: 1 | -1 = 1): Pt => ik(sh, hand, RIG.UPPER, RIG.FORE, bend);

/** Head with a MedFace (head-local units, centre 0,0). Children (hats, whiskers) are drawn on top. */
export const Head1859: React.FC<{
  ex: MedExpression;
  w: number;
  off: number;
  lod: boolean;
  /** Horizontal shift of the features (head turn / shake). */
  look?: number;
  ears?: boolean;
  under?: React.ReactNode;
  children?: React.ReactNode;
}> = ({ ex, w, off, lod, look = 0, ears = true, under, children }) => (
  <g>
    {under}
    {ears && (
      <>
        <Plate d={ell(-RIG.RX - 1, 4, 5, 8)} fill={ink.skin} w={w * 0.55} off={off * 0.4} />
        <Plate d={ell(RIG.RX + 1, 4, 5, 8)} fill={ink.skin} w={w * 0.55} off={off * 0.4} />
      </>
    )}
    <HeadShape rx={RIG.RX} ry={RIG.RY} w={w} off={off} ears={false} />
    {!lod && (
      <g transform={`translate(${fmt(look)},0) scale(0.85)`}>
        <MedFace ex={ex} w={w / 0.85} lod={lod} rx={RIG.RX / 0.85} sweat={false} />
      </g>
    )}
    {lod && (
      <>
        <circle cx={fmt(-7 + look)} cy={0} r={3.6} fill={ink.outline} />
        <circle cx={fmt(10 + look)} cy={0} r={3.6} fill={ink.outline} />
      </>
    )}
    {children}
  </g>
);

/** A neck block from under the head down into the collar. */
export const Neck1859: React.FC<{ headY: number; collarY: number; w: number; off: number; hw?: number }> = ({ headY, collarY, w, off, hw = 11 }) => (
  <Plate d={`M${-hw},${headY + RIG.RY - 12} L${hw},${headY + RIG.RY - 12} L${hw},${collarY} L${-hw},${collarY}Z`} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
);

export type FlagSide = "us" | "british";

/**
 * A flag on its own, hoist edge at (0,0), flying to +x, `fw` × `fw * 0.6` (local units). `wave` 0..1 ripples the fly.
 * "us": 1859 Stars and Stripes (navy canton, paper star dots, brick/paper stripes). "british": a simplified Union Flag.
 */
export const FlagCloth: React.FC<{ side: FlagSide; fw: number; wave?: number; w: number; off: number; lod?: boolean; id: string }> = ({ side, fw, wave = 0, w, off, lod, id }) => {
  const fh = fw * 0.6;
  const a = wave * Math.PI * 2;
  const r = fw * 0.06;
  const y1 = Math.sin(a) * r;
  const y2 = Math.sin(a + 2) * r;
  const cloth = `M0,0 Q${fmt(fw * 0.35)},${fmt(y1 - r)} ${fmt(fw * 0.6)},${fmt(y1)} T${fmt(fw)},${fmt(y2)} L${fmt(fw)},${fmt(fh + y2)} Q${fmt(fw * 0.85)},${fmt(fh + y2 + r)} ${fmt(fw * 0.6)},${fmt(fh + y1)} T0,${fmt(fh)}Z`;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <path d={cloth} />
        </clipPath>
      </defs>
      <g transform={`translate(${fmt(off)},${fmt(off * 0.7)})`} clipPath={`url(#${id})`}>
        {side === "us" ? (
          <g>
            <rect x={-2} y={-fh} width={fw + 4} height={fh * 3} fill={ink.paper} />
            {Array.from({ length: lod ? 4 : 7 }, (_, i) => {
              const n = lod ? 4 : 7;
              const sh = (fh * 1.3) / (2 * n - 1);
              return <rect key={i} x={-2} y={fmt(-fh * 0.15 + i * 2 * sh)} width={fw + 4} height={fmt(sh)} fill={ink.brick} />;
            })}
            <rect x={-2} y={-fh} width={fw * 0.45} height={fh * 1.55} fill={ink.navy} />
            {!lod &&
              [0, 1, 2].flatMap((rI) =>
                [0, 1, 2, 3].map((cI) => <circle key={`${rI}${cI}`} cx={fmt(fw * (0.06 + cI * 0.1))} cy={fmt(fh * (0.1 + rI * 0.15))} r={fmt(fw * 0.022)} fill={ink.paper} />),
              )}
          </g>
        ) : (
          <g>
            <rect x={-2} y={-fh} width={fw + 4} height={fh * 3} fill={ink.navy} />
            <path d={`M0,0 L${fw},${fh} M${fw},0 L0,${fh}`} stroke={ink.paper} strokeWidth={fh * 0.2} />
            <path d={`M0,0 L${fw},${fh} M${fw},0 L0,${fh}`} stroke={ink.brick} strokeWidth={fh * 0.07} />
            <path d={`M${fw / 2},-${fh} L${fw / 2},${fh * 2} M-2,${fh / 2} L${fw + 2},${fh / 2}`} stroke={ink.paper} strokeWidth={fh * 0.32} />
            <path d={`M${fw / 2},-${fh} L${fw / 2},${fh * 2} M-2,${fh / 2} L${fw + 2},${fh / 2}`} stroke={ink.brick} strokeWidth={fh * 0.18} />
          </g>
        )}
      </g>
      <path d={cloth} fill="none" stroke={ink.outline} strokeWidth={w * 0.8} strokeLinejoin="round" />
    </g>
  );
};

/** A tin mug (navy2 with a paper rim) held at `at`, upright. */
export const Mug: React.FC<{ at: Pt; w: number; off: number; foam?: boolean }> = ({ at, w, off, foam = true }) => (
  <g transform={`translate(${P(at)})`}>
    <path d="M10,-20 Q22,-18 20,-6 Q18,2 10,0" fill="none" stroke={ink.outline} strokeWidth={w * 0.9} strokeLinecap="round" />
    <Plate d="M-11,-26 L11,-26 L10,6 L-10,6Z" fill={ink.navy2} w={w * 0.85} off={off * 0.4} ht="ht-navy" htOpacity={0.3} />
    {foam && <Plate d="M-13,-26 Q-14,-36 -4,-34 Q0,-40 6,-34 Q15,-36 13,-26Z" fill={ink.paper} w={w * 0.7} off={0} />}
  </g>
);

/** A bat drawn from the grip at (0,0) along +x. "cricket": a flat khaki blade; "baseball": a tapered round bat. */
export const Bat: React.FC<{ kind: "cricket" | "baseball"; w: number; off: number }> = ({ kind, w, off }) =>
  kind === "cricket" ? (
    <g>
      <Limb d="M-6,0 L34,0" width={7} color={ink.outline} w={w * 0.6} off={0} />
      <Plate d="M30,-13 L112,-15 Q118,0 112,15 L30,13 Q26,0 30,-13Z" fill={ink.paper} w={w * 0.85} off={off * 0.5} ht="ht-khaki" htOpacity={0.6} />
      <path d="M40,0 L104,0" stroke={ink.outline} strokeWidth={w * 0.3} opacity={0.5} />
    </g>
  ) : (
    <g>
      <Plate d="M-8,-4 L40,-5 Q80,-8 108,-10 Q118,0 108,10 Q80,8 40,5 L-8,4Z" fill={ink.mustard} w={w * 0.85} off={off * 0.5} ht="ht-khaki" htOpacity={0.3} />
      <path d={ell(-9, 0, 3, 6)} fill={ink.outline} />
    </g>
  );
