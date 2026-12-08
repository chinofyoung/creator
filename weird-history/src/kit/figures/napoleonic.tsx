import React from "react";
import { ink } from "../palette";
import { fmt, Limb, Plate, Pt } from "./shared";
import { Hand, HandShape, lerp } from "./human";
import { P, shoePath } from "./medieval";

/**
 * Drawing helpers shared by the Ep 6 Napoleonic figures (Napoleon, Berthier, Hunter, Coachman, Farmer).
 * Built on shared.tsx / human.tsx / medieval.tsx; nothing here is used by the Ep 1–5 figures.
 */

/** The kit's facing convention is "left" | "right"; the Ep 6 figures also accept 1 | -1. */
export type Facing = "left" | "right" | 1 | -1;
export const dirOf = (f: Facing | undefined): 1 | -1 => (f === "left" || f === -1 ? -1 : 1);

/** "Grey" greatcoat cloth: paper overprinted with a fine navy halftone (ink-only grey). Figures register their own fine pattern id. */
export const GREY = { fill: ink.paper, htOpacity: 1 } as const;

/** Breeches thigh (hip → knee) and a tall black riding boot from just above the knee to the foot. */
export const BootLeg: React.FC<{
  hip: Pt;
  knee: Pt;
  ankle: Pt;
  toe: number;
  footDeg?: number;
  width: number;
  breeches?: string;
  boot?: string;
  w: number;
  off: number;
  /** Turned-down boot top in this colour (e.g. khaki for a hunter); none by default. */
  cuff?: string;
}> = ({ hip, knee, ankle, toe, footDeg = 0, width, breeches = ink.paper, boot = ink.outline, w, off, cuff }) => {
  const top = lerp(hip, knee, 0.78);
  return (
    <g>
      <Limb d={`M${P(hip)} L${P(knee)}`} width={width} color={breeches} w={w} off={off} />
      <Limb d={`M${P(top)} L${P(knee)} L${P(ankle)}`} width={width + 3} color={boot} w={w} off={0} />
      {cuff && <Limb d={`M${P(top)} L${P(lerp(top, knee, 0.55))}`} width={width + 6} color={cuff} w={w * 0.8} off={off * 0.5} />}
      {/* a paper shine down the boot shaft */}
      <path d={`M${P(lerp(knee, ankle, 0.15))} L${P(lerp(knee, ankle, 0.7))}`} transform={`translate(${fmt(toe * width * 0.22)},0)`} stroke={ink.paper} strokeWidth={2.4} opacity={0.4} strokeLinecap="round" />
      <g transform={`translate(${P(ankle)}) rotate(${fmt(footDeg * toe)})`}>
        <Plate d={shoePath(toe)} fill={boot} w={w * 0.8} off={0} />
      </g>
    </g>
  );
};

/** A coat sleeve (shoulder → elbow → wrist) with a cuff, then the hand. `hand: null` hides the hand (tucked away). */
export const Sleeve: React.FC<{
  sh: Pt;
  elbow: Pt;
  hand: Pt;
  shape?: HandShape | null;
  handDeg?: number;
  width: number;
  color: string;
  ht?: string;
  htOpacity?: number;
  cuff?: string;
  w: number;
  off: number;
  handR?: number;
  glove?: string;
}> = ({ sh, elbow, hand, shape = "fist", handDeg, width, color, ht, htOpacity = 0.9, cuff, w, off, handR = 11, glove }) => {
  const wrist = lerp(elbow, hand, 0.74);
  const cuffEnd = lerp(elbow, hand, shape ? 0.86 : 1);
  const deg = handDeg ?? (Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]) * 180) / Math.PI;
  return (
    <g>
      <Limb d={`M${P(sh)} L${P(elbow)} L${P(shape ? wrist : hand)}`} width={width} color={color} w={w} off={off} ht={ht} htOpacity={htOpacity} />
      {cuff && shape && <Limb d={`M${P(wrist)} L${P(cuffEnd)}`} width={width * 0.9} color={cuff} w={w * 0.8} off={off * 0.5} />}
      {shape && <Hand at={hand} deg={deg} shape={shape} w={w} off={off} r={handR} color={glove} />}
    </g>
  );
};

/**
 * A bicorne worn broadside (points to the sides), in head-local units for a head of about 30 × 34.
 * Brim edge sits at about y = -18 in the middle, the crown tops out at y ≈ -64 (BICORNE_TOP).
 */
export const BICORNE_TOP = -64;
export const Bicorne: React.FC<{ w: number; off: number; lod: boolean; plume?: boolean; cockade?: boolean }> = ({ w, off, lod, plume, cockade = true }) => {
  const hat = "M-78,-6 Q-40,-22 0,-20 Q40,-22 78,-6 Q66,-36 34,-52 Q0,-68 -34,-52 Q-66,-36 -78,-6Z";
  return (
    <g>
      {plume && (
        <path
          d="M-74,-12 Q-70,-30 -56,-38 Q-50,-50 -34,-54 Q-24,-66 -6,-64 Q8,-72 22,-62 Q40,-62 48,-50 Q64,-46 66,-32 Q78,-24 76,-10 Q56,-36 0,-50 Q-56,-36 -74,-12Z"
          fill={ink.paper}
          stroke={ink.outline}
          strokeWidth={w * 0.8}
          strokeLinejoin="round"
          transform="translate(0,-6)"
        />
      )}
      <Plate d={hat} fill={ink.outline} w={w} off={0} />
      {/* felt sheen along the crown, and the brim binding */}
      <path d="M-56,-24 Q-30,-46 0,-53 Q30,-46 56,-24" stroke={ink.navy2} strokeWidth={w * 0.45} fill="none" strokeLinecap="round" opacity={0.75} />
      {!lod && <path d="M-70,-9 Q-36,-22 0,-21 Q36,-22 70,-9" stroke={ink.navy2} strokeWidth={w * 0.5} fill="none" opacity={0.7} />}
      {cockade && (
        <g transform="translate(40,-34)">
          {/* gold loop (ganse) over a tricolour cockade */}
          <circle r={12} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.5} />
          <circle r={8} fill={ink.paper} />
          <circle r={4} fill={ink.brick} />
          <path d="M0,-12 L0,10" stroke={ink.mustard} strokeWidth={4.5} strokeLinecap="round" />
        </g>
      )}
      {plume && !lod && (
        <path d="M-48,-44 Q-40,-56 -26,-56 M-4,-68 Q6,-74 18,-66 M38,-58 Q50,-54 56,-44" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" opacity={0.6} />
      )}
    </g>
  );
};

/** A musket from `butt` to `muzzle` (khaki stock, dark barrel, a brass band). Always drawn upright or shouldered. */
export const Musket: React.FC<{ butt: Pt; muzzle: Pt; w: number; off: number; lod: boolean }> = ({ butt, muzzle, w, off, lod }) => {
  const stockEnd = lerp(butt, muzzle, 0.62);
  const lock = lerp(butt, muzzle, 0.3);
  return (
    <g>
      <Limb d={`M${P(lerp(butt, muzzle, 0.5))} L${P(muzzle)}`} width={5} color={ink.outline} w={w * 0.6} off={0} />
      <Limb d={`M${P(butt)} L${P(stockEnd)}`} width={10} color={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.5} />
      <Limb d={`M${P(butt)} L${P(lerp(butt, muzzle, 0.08))}`} width={14} color={ink.khaki} w={w * 0.8} off={off * 0.5} />
      {[0.42, 0.58].map((t) => (
        <circle key={t} cx={fmt(lerp(butt, muzzle, t)[0])} cy={fmt(lerp(butt, muzzle, t)[1])} r={5.5} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} />
      ))}
      {!lod && <circle cx={fmt(lock[0])} cy={fmt(lock[1])} r={4} fill={ink.outline} />}
    </g>
  );
};
