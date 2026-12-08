import React from "react";
import { ink } from "../../kit/palette";
import { titleFont } from "../../kit/fonts";
import { ell, fmt, Limb, Plate, Pt } from "../../kit/figures/shared";
import { Shoe } from "../../kit/figures/human";
import { MedExpression } from "../../kit/figures/medieval";
import { Sleeve } from "../../kit/figures/napoleonic";
import { armTo, Head1859, legRig, LegMode, Neck1859, RIG, TrouserLeg } from "../../kit/figures/pigwar";

/**
 * A small shared body for the LF01 ordinary people of the 1820s (Regency.tsx, RegencyTown.tsx), on the kit RIG:
 * feet y = 0, hips -140, shoulders -232, head (0,-270); scale 1 ≈ 300 px to the crown. Plain and dignified.
 */

const { HIP_Y, SH_Y, SH_X, HEAD_Y } = RIG;
export const TOP = SH_Y - 4;
export const SB: Pt = [-SH_X, SH_Y];
export const SF: Pt = [SH_X, SH_Y];

export type ArmP = { elbow: Pt; hand: Pt; shape: "fist" | "grip" | "open" | "point"; handDeg?: number };

/** A hanging arm, hand `out` px to the side. */
export const hang = (s: Pt, out: number): ArmP => {
  const hand: Pt = [s[0] + out, s[1] + 84];
  return { elbow: armTo(s, hand, s[0] < 0 ? 1 : -1), hand, shape: "fist" };
};

export type PersonSpec = {
  /** Trousers (omit for a long dress, which hides the legs). */
  legs?: { color: string; ht?: string; mode?: LegMode };
  /** Long skirt hem colour (woman); drawn instead of legs. */
  dress?: { color: string; ht?: string };
  /** The body garment: a path drawn in the rig's torso box, plus its fill. */
  body: { d: string; color: string; ht?: string };
  sleeve: { color: string; ht?: string; cuff?: string };
  /** Extra torso details (waistcoat, apron, shawl, buttons), drawn over the body. */
  details?: React.ReactNode;
  armB: ArmP;
  armF: ArmP;
  ex?: MedExpression;
  tilt?: number;
  /** Head-local nodes over the face: hair, hats, spectacles. */
  head?: React.ReactNode;
  /** Head-local nodes under the head (a bonnet's back). */
  headUnder?: React.ReactNode;
  /** Drawn behind the back arm (e.g. a coat's tails). */
  behind?: React.ReactNode;
  /** Drawn after the body, before the front arm (held items). */
  held?: React.ReactNode;
  /** Drawn after the front arm (items in front of the hand). */
  front?: React.ReactNode;
  /** Head size multiplier and lift (a child's bigger head). Default 1 / 0. */
  headScale?: number;
  headDy?: number;
};

export const Person: React.FC<{ spec: PersonSpec; w: number; off: number; lod: boolean }> = ({ spec, w: w0, off, lod }) => {
  const s = spec;
  const hs = s.headScale ?? 1;
  const w = w0;
  const [legB, legF] = legRig(s.legs?.mode ?? "stand");
  const sleeve = (sh: Pt, a: ArmP) => (
    <Sleeve sh={sh} elbow={a.elbow} hand={a.hand} shape={a.shape} handDeg={a.handDeg} width={19} color={s.sleeve.color} ht={s.sleeve.ht} htOpacity={0.35} cuff={s.sleeve.cuff} w={w} off={off} handR={10} />
  );
  return (
    <g>
      {s.legs && <TrouserLeg l={legB} width={22} color={s.legs.color} ht={s.legs.ht} w={w} off={off} />}
      {s.behind}
      {sleeve(SB, s.armB)}
      {s.legs && <TrouserLeg l={legF} width={22} color={s.legs.color} ht={s.legs.ht} w={w} off={off} />}
      {s.dress && (
        <g>
          <Shoe f={[-12, 0]} t={1} kind="oxford" w={w} off={off} small />
          <Shoe f={[12, 0]} t={1} kind="oxford" w={w} off={off} small />
          <Plate d={`M-30,${HIP_Y - 30} L30,${HIP_Y - 30} Q44,-80 50,-12 Q0,-4 -50,-12 Q-44,-80 -30,${HIP_Y - 30}Z`} fill={s.dress.color} w={w} off={off} ht={s.dress.ht} htOpacity={0.3} />
          {!lod && <path d="M-46,-30 Q0,-22 46,-30" stroke={ink.outline} strokeWidth={w * 0.35} fill="none" opacity={0.4} />}
        </g>
      )}
      <Neck1859 headY={HEAD_Y} collarY={TOP + 6} w={w} off={off} />
      <Plate d={s.body.d} fill={s.body.color} w={w} off={off} ht={s.body.ht} htOpacity={0.35} />
      {s.details}
      <g transform={`translate(0,${HEAD_Y + (s.headDy ?? 0)}) rotate(${s.tilt ?? 0}) scale(${s.headScale ?? 1})`}>
        <Head1859 ex={s.ex ?? "neutral"} w={w / hs} off={off / hs} lod={lod} under={s.headUnder}>
          {s.head}
        </Head1859>
      </g>
      {s.held}
      {sleeve(SF, s.armF)}
      {s.front}
    </g>
  );
};

// ---- garment paths ----------------------------------------------------------------------------------------------

/** Short jacket to the hips. */
export const JACKET = `M-31,${TOP} L31,${TOP} Q39,${TOP + 50} 34,${HIP_Y + 8} L-34,${HIP_Y + 8} Q-39,${TOP + 50} -31,${TOP} Z`;
/** A cutaway tailcoat front (pair with TAILS behind). */
export const TAILCOAT = `M-32,${TOP} L32,${TOP} Q40,${TOP + 46} 34,${HIP_Y - 8} L22,${HIP_Y - 8} L12,${TOP + 34} L0,${TOP + 40} L-12,${TOP + 34} L-22,${HIP_Y - 8} L-34,${HIP_Y - 8} Q-40,${TOP + 46} -32,${TOP} Z`;
/** Coat tails hanging behind the legs. */
export const tails = (color: string, ht: string | undefined, w: number, off: number) => (
  <g>
    <Plate d={`M-34,${HIP_Y - 10} L-6,${HIP_Y - 10} L-12,-80 L-32,-86Z`} fill={color} w={w} off={off} ht={ht} htOpacity={0.35} />
    <Plate d={`M34,${HIP_Y - 10} L8,${HIP_Y - 10} L14,-80 L32,-88Z`} fill={color} w={w} off={off} ht={ht} htOpacity={0.35} />
  </g>
);
/** Shirt body (sleeves rolled). */
export const SHIRT = `M-30,${TOP} L30,${TOP} Q38,${TOP + 50} 32,${HIP_Y + 2} L-32,${HIP_Y + 2} Q-38,${TOP + 50} -30,${TOP} Z`;
/** A high-waisted bodice (woman). */
export const BODICE = `M-24,${TOP + 2} L24,${TOP + 2} Q32,${TOP + 40} 30,${HIP_Y - 26} L-30,${HIP_Y - 26} Q-32,${TOP + 40} -24,${TOP + 2} Z`;

/** Cravat + collar points. */
export const Cravat: React.FC<{ w: number; color?: string }> = ({ w, color = ink.paper }) => (
  <g>
    <path d={`M-12,${TOP - 8} L-6,${TOP + 6} L-14,${TOP + 4} Z M12,${TOP - 8} L6,${TOP + 6} L14,${TOP + 4} Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.4} strokeLinejoin="round" />
    <Plate d={ell(0, TOP + 9, 12, 9)} fill={color} w={w * 0.7} off={0} />
  </g>
);
export const Neckerchief: React.FC<{ w: number; color?: string }> = ({ w, color = ink.brick }) => (
  <path d={`M-13,${TOP + 2} Q0,${TOP + 14} 13,${TOP + 2} L6,${TOP + 20} L0,${TOP + 13} L-6,${TOP + 20} Z`} fill={color} stroke={ink.outline} strokeWidth={w * 0.45} strokeLinejoin="round" />
);

// ---- head-local hair and hats -------------------------------------------------------------------------------------

export const ShortHair: React.FC<{ color?: string }> = ({ color = ink.outline }) => (
  <path d="M-27,4 Q-32,-30 0,-33 Q30,-32 28,0 Q24,-18 10,-20 Q-14,-22 -22,-8Z" fill={color} />
);
/** Low-crowned, wide-brimmed round felt hat (countryman). */
export const RoundHat: React.FC<{ w: number; off: number; color?: string }> = ({ w, off, color = ink.navy }) => (
  <g>
    <Plate d="M-23,-22 Q-24,-50 0,-52 Q24,-50 23,-22Z" fill={color} w={w} off={off * 0.5} ht={color === ink.outline ? undefined : "ht-navy"} htOpacity={0.4} />
    <path d="M-23,-28 L23,-28" stroke={ink.khaki} strokeWidth={5} />
    <Plate d="M-50,-16 Q-48,-28 -22,-26 L22,-26 Q48,-28 50,-16 Q0,-8 -50,-16Z" fill={color} w={w} off={off * 0.4} />
  </g>
);

/** Regency top hat. */
export const TallHat: React.FC<{ w: number; off: number; color?: string }> = ({ w, off, color = ink.outline }) => (
  <g>
    <Plate d="M-21,-24 L-25,-96 Q0,-102 25,-96 L21,-24 Z" fill={color} w={w} off={off * 0.5} ht={color === ink.outline ? undefined : "ht-navy"} htOpacity={0.4} />
    <path d="M-22,-34 L22,-34 L22,-42 L-22,-42 Z" fill={ink.outline} opacity={0.9} />
    <Plate d="M-40,-20 Q-44,-32 -22,-28 L22,-28 Q44,-32 40,-20 Q20,-14 0,-16 Q-20,-14 -40,-20 Z" fill={color} w={w} off={off * 0.4} />
  </g>
);
export const Specs: React.FC<{ w: number }> = ({ w }) => (
  <g fill="none" stroke={ink.outline} strokeWidth={w * 0.5}>
    <circle cx={-9} cy={1} r={8} />
    <circle cx={11} cy={1} r={8} />
    <path d="M-1,0 Q1,-3 3,0" />
  </g>
);

// ---- small held items ---------------------------------------------------------------------------------------------

/** A closed book held flat (brick, like the guidebook), centred at `at`. */
export const SmallBook: React.FC<{ at: Pt; w: number; off: number; open?: boolean }> = ({ at, w, off, open }) => (
  <g transform={`translate(${fmt(at[0])},${fmt(at[1])}) rotate(-12)`}>
    {open ? (
      <g>
        <Plate d="M0,-4 L-38,-12 L-38,22 L0,30Z M0,-4 L38,-12 L38,22 L0,30Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} />
        <path d="M-32,0 L-6,6 M-32,8 L-6,14 M6,6 L32,0 M6,14 L32,8" stroke={ink.outline} strokeWidth={w * 0.3} opacity={0.6} />
      </g>
    ) : (
      <Plate d="M-24,-30 L24,-30 L24,30 L-24,30Z" fill={ink.brick} w={w * 0.7} off={off * 0.4} ht="ht-brick" htOpacity={0.4} />
    )}
  </g>
);
/** A small Poyais note held up (a mini of the Banknote). */
export const SmallNote: React.FC<{ at: Pt; w: number; off: number; lod: boolean }> = ({ at, w, off, lod }) => (
  <g transform={`translate(${fmt(at[0])},${fmt(at[1])}) rotate(-8)`}>
    <Plate d="M-6,-22 L62,-22 L62,14 L-6,14Z" fill={ink.paper} w={w * 0.8} off={off * 0.4} />
    <path d="M-6,-22 L62,-22 L62,14 L-6,14Z M0,-16 L56,-16 L56,8 L0,8Z" fill={ink.mustard} fillRule="evenodd" />
    {!lod && (
      <text x={28} y={4} textAnchor="middle" fontFamily={titleFont} fontSize={15} fill={ink.navy}>
        $1
      </text>
    )}
  </g>
);
/** A brass telescope from the eye at `eye` along +x. */
export const Telescope: React.FC<{ eye: Pt; w: number; off: number; deg?: number }> = ({ eye, w, off, deg = -6 }) => (
  <g transform={`translate(${fmt(eye[0])},${fmt(eye[1])}) rotate(${deg})`}>
    <Limb d="M0,0 L40,0" width={10} color={ink.mustard} w={w * 0.6} off={off * 0.3} />
    <Limb d="M38,0 L96,0" width={14} color={ink.navy2} w={w * 0.6} off={off * 0.3} />
    <path d="M96,-8 L96,8" stroke={ink.mustard} strokeWidth={5} />
  </g>
);

export { HIP_Y, SH_Y, SH_X, HEAD_Y };
