import React from "react";
import { ink } from "../../kit/palette";
import { ell, Plate } from "../../kit/figures/shared";
import { useLn } from "../../kit/figures/human";
import { Bicorne } from "../../kit/figures/napoleonic";
import { RIG } from "../../kit/figures/pigwar";

/**
 * MacGregor's head and hats, in head-local units (head centre 0,0, rx 26 × ry 30, facing +x).
 * The constant signature across all five outfits: a dark swept quiff, long side-whiskers, a raised right brow and a
 * one-sided smirk. "old" turns hair and whiskers to paper (grey) and adds lines.
 */

export type MacGregorOutfit = "redcoat" | "general" | "cazique" | "civilian" | "old";
export type MacGregorExpression = "smug" | "neutral" | "alarm";

const { RX, RY } = RIG;

/** Old MacGregor's hair (head-local, facing +x): grey fringe and mutton-chops; the crown stays bare skin. */
const OldHair: React.FC<{ w: number; lod: boolean }> = ({ w, lod }) => {
  const k = ink.outline;
  const sw = w * 0.38;
  // back fringe: hugs the back of the skull from above the ear, tufted outer edge, down into the near mutton-chop
  const back =
    "M-17,-21 Q-25,-23 -29,-16 Q-36,-13 -33,-6 Q-38,-1 -33,4 Q-37,10 -31,14 Q-33,22 -25,24 " +
    "Q-22,31 -14,30 Q-10,22 -14,14 Q-17,6 -19,-2 Q-21,-12 -17,-21Z";
  // far side: a small tuft over the temple and a slimmer whisker down to the jaw
  const far = "M24,-20 Q31,-19 31,-12 Q35,-8 31,-3 Q33,4 30,10 Q31,18 24,22 Q20,14 22,6 Q23,-4 21,-12 Q21,-18 24,-20Z";
  return (
    <g>
      <path d={back} fill={ink.paper} stroke={k} strokeWidth={sw} strokeLinejoin="round" />
      <path d={far} fill={ink.paper} stroke={k} strokeWidth={sw} strokeLinejoin="round" />
      {!lod && (
        <g>
          {/* grey: a light halftone over the white */}
          <path d={back} fill="url(#ht-navy)" opacity={0.28} />
          <path d={far} fill="url(#ht-navy)" opacity={0.28} />
          {/* comb lines in the fringe */}
          <path d="M-29,-10 Q-27,-2 -29,8" stroke={k} strokeWidth={sw * 0.5} fill="none" strokeLinecap="round" />
          {/* bald crown: two thin combed strands and a shine, all inside the skull */}
          <path d="M-12,-21 Q-2,-26 9,-23" stroke={k} strokeWidth={sw * 0.35} fill="none" strokeLinecap="round" opacity={0.6} />
          <path d="M3,-25 Q11,-24 15,-19" stroke={ink.paper} strokeWidth={w * 0.55} fill="none" strokeLinecap="round" opacity={0.85} />
        </g>
      )}
    </g>
  );
};

export const MacGregorHead: React.FC<{ ex: MacGregorExpression; old: boolean; w: number; off: number; lod: boolean; hatted: boolean }> = ({
  ex,
  old,
  w,
  off,
  lod,
  hatted,
}) => {
  const ln = useLn(w);
  const k = ink.outline;
  const hair = old ? ink.paper : k;
  const L = -8;
  const R = 12;
  return (
    <g>
      <Plate d={ell(-RX - 1, 4, 5, 8)} fill={ink.skin} w={w * 0.55} off={off * 0.4} />
      <Plate d={ell(0, 2, RX, RY)} fill={ink.skin} w={w} off={off} />
      {/* side-whiskers, down to the jaw */}
      {!old && <Plate d="M-27,-6 L-20,-6 Q-18,12 -21,26 Q-28,20 -28,8Z" fill={hair} w={w * 0.5} off={0} />}
      {!old && <Plate d="M27,-8 L22,-8 Q20,10 23,22 Q28,18 28,6Z" fill={hair} w={w * 0.5} off={0} />}
      {/* hair: swept back with a quiff at the front (hidden under a hat except the sides) */}
      {!hatted && !old && <Plate d="M-28,6 Q-34,-30 -6,-34 Q16,-48 34,-34 Q36,-24 26,-16 Q22,-24 10,-22 Q-8,-22 -17,-12 Q-22,-4 -21,6Z" fill={hair} w={w * 0.8} off={0} />}
      {/* old: bare-headed and receding. A bald skin crown with a shine, a tufty grey fringe round the back of the head
          above the ear running into bushy white mutton-chop whiskers, a small tuft over the far temple, two thin strands. */}
      {old && <OldHair w={w} lod={lod} />}
      {!lod && (
        <g>
          <circle cx={-17} cy={14} r={6} fill="url(#ht-brick)" />
          <circle cx={21} cy={14} r={6} fill="url(#ht-brick)" />
        </g>
      )}
      {ex === "alarm" ? (
        <g>
          <circle cx={L} cy={0} r={6.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.55} />
          <circle cx={R} cy={0} r={6.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.55} />
          <circle cx={L + 1} cy={0} r={2.6} fill={k} />
          <circle cx={R + 1} cy={0} r={2.6} fill={k} />
          {ln(`M${L - 7},-13 Q${L},-18 ${L + 7},-13 M${R - 7},-13 Q${R},-18 ${R + 7},-13`, 0.8)}
          <path d={ell(4, 22, 4.5, 5.5)} fill={k} />
        </g>
      ) : (
        <g>
          {/* heavy-lidded, self-satisfied eyes */}
          <circle cx={L} cy={2} r={3.7} fill={k} />
          <circle cx={R} cy={2} r={3.7} fill={k} />
          {/* a heavy upper lid on each eye: half-closed, pleased with himself */}
          {ex === "smug" && <path d={`M${L - 5},2 A5,5 0 0,1 ${L + 5},2Z M${R - 5},2 A5,5 0 0,1 ${R + 5},2Z`} fill={ink.skin} stroke={k} strokeWidth={w * 0.4} />}
          {/* left brow level, right brow arched */}
          {ln(`M${L - 7},-11 L${L + 6},-11`, 0.85)}
          {ln(`M${R - 6},-12 Q${R},-20 ${R + 8},-14`, 0.85)}
          {/* mouth: a one-sided smirk */}
          {ex === "smug" ? ln("M-3,21 Q5,22 12,16", 0.65) : ln("M-4,21 Q3,23 9,20", 0.6)}
        </g>
      )}
      {ln("M2,4 Q9,12 5,13", 0.6)}
      {/* old: a white moustache */}
      {old && <path d="M-9,18 Q3,8 19,15 Q17,25 6,21 Q-3,25 -9,18Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.3} strokeLinejoin="round" />}
      {old && !lod && ln("M17,20 Q21,24 25,20", 0.35)}
    </g>
  );
};

/** 1800–1812 "stovepipe" infantry shako: black felt, brass plate, brick-and-paper plume on the near side. */
export const Shako: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
  <g>
    <Plate d="M-22,-62 Q-28,-92 -18,-112 Q-12,-96 -14,-64Z" fill={ink.paper} w={w * 0.6} off={off * 0.3} />
    <Plate d="M-21,-82 Q-25,-96 -18,-104 Q-15,-94 -16,-82Z" fill={ink.brick} w={w * 0.4} off={0} />
    <Plate d="M-25,-16 L-25,-80 Q0,-84 25,-80 L25,-16 Q0,-22 -25,-16Z" fill={ink.outline} w={w} off={0} />
    {!lod && <path d="M-20,-74 L-20,-24" stroke={ink.navy2} strokeWidth={w * 0.7} opacity={0.8} />}
    <Plate d="M2,-62 L20,-62 L20,-36 Q11,-28 2,-36Z" fill={ink.mustard} w={w * 0.5} off={0} />
    <path d="M-25,-22 Q0,-28 25,-22" stroke={ink.mustard} strokeWidth={w * 0.55} fill="none" />
    <Plate d="M6,-18 Q32,-20 42,-8 Q28,-4 6,-10Z" fill={ink.outline} w={w * 0.7} off={0} />
  </g>
);

/** The general's bicorne (broadside), a paper plume, brass loop instead of the French cockade. */
export const GeneralHat: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
  <g>
    <Bicorne w={w} off={off} lod={lod} plume cockade={false} />
    <path d="M38,-48 L38,-16" stroke={ink.mustard} strokeWidth={5} strokeLinecap="round" />
    <circle cx={38} cy={-32} r={7} fill={ink.brick} stroke={ink.outline} strokeWidth={w * 0.4} />
    <path d="M-74,-7 Q-36,-20 0,-19 Q36,-20 74,-7" stroke={ink.mustard} strokeWidth={w * 0.55} fill="none" />
  </g>
);

/**
 * The Cazique's invented hat: a brick-red bicorne edged in gold, its crown buried in fluffy white ostrich feathers,
 * with a tall curling gold-and-white aigrette rising from a jewel.
 */
export const CaziqueHat: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => {
  const puffs = [-62, -44, -26, -8, 10, 28, 46, 62];
  return (
    <g>
      {/* aigrette: a curling plume rising from the jewel */}
      <Plate d="M14,-52 Q4,-92 22,-122 Q40,-146 62,-140 Q44,-128 38,-108 Q30,-84 26,-50Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
      <Plate d="M16,-54 Q12,-84 26,-106 Q36,-120 48,-122 Q36,-104 32,-84 Q28,-66 24,-52Z" fill={ink.paper} w={w * 0.5} off={0} />
      <Plate d="M-80,-6 Q-40,-22 0,-20 Q40,-22 80,-6 Q68,-38 34,-54 Q0,-70 -34,-54 Q-68,-38 -80,-6Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
      {/* ostrich feather edging along the crown */}
      {puffs.map((px, i) => (
        <Plate key={px} d={ell(px, -40 - (1 - Math.abs(px) / 70) * 18 + (i % 2) * 3, 13, 10)} fill={ink.paper} w={w * 0.55} off={off * 0.3} />
      ))}
      {!lod && <path d="M-60,-42 Q-30,-62 0,-64 Q30,-62 60,-42" stroke={ink.outline} strokeWidth={w * 0.3} fill="none" opacity={0.5} strokeDasharray="3 6" />}
      <path d="M-76,-8 Q-38,-22 0,-21 Q38,-22 76,-8" stroke={ink.mustard} strokeWidth={w * 1.1} fill="none" />
      <circle cx={18} cy={-40} r={9} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.45} />
      <circle cx={18} cy={-40} r={3.5} fill={ink.navy} />
    </g>
  );
};

/** A tall Regency top hat (local units, head-local: brim at y ≈ -20). */
export const TopHat: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, lod }) => (
  <g>
    <Plate d="M-23,-22 L-27,-96 Q0,-102 27,-96 L23,-22 Z" fill={ink.outline} w={w} off={0} />
    {!lod && <path d="M-20,-88 L-18,-34" stroke={ink.navy2} strokeWidth={w * 0.8} opacity={0.8} />}
    <path d="M-24,-28 L24,-28 L24,-38 L-24,-38 Z" fill={ink.brick} />
    <Plate d="M-40,-18 Q-46,-30 -24,-26 L24,-26 Q46,-30 40,-18 Q20,-12 0,-14 Q-20,-12 -40,-18 Z" fill={ink.outline} w={w} off={0} />
  </g>
);

/** The hat for an outfit (null for "old", who goes bare-headed). */
export const HatFor: React.FC<{ outfit: MacGregorOutfit; w: number; off: number; lod: boolean }> = ({ outfit, ...p }) => {
  if (outfit === "redcoat") return <Shako {...p} />;
  if (outfit === "general") return <GeneralHat {...p} />;
  if (outfit === "cazique") return <CaziqueHat {...p} />;
  if (outfit === "civilian") return <TopHat {...p} />;
  return null;
};

/** Per-outfit inks. */
export type OutfitInk = { coat: string; coatHt: string; facing: string; cuff: string; legs: string; legHt?: string; boots: boolean };
export const OUTFIT: Record<MacGregorOutfit, OutfitInk> = {
  // British 57th Foot officer c. 1803–10: red coat, yellow facings, white breeches, black boots
  redcoat: { coat: ink.brick, coatHt: "ht-brick", facing: ink.mustard, cuff: ink.mustard, legs: ink.paper, boots: true },
  // patriot general, Venezuela c. 1817: blue coat, red facings, gold lace
  general: { coat: ink.navy, coatHt: "ht-navy", facing: ink.brick, cuff: ink.brick, legs: ink.paper, boots: true },
  // invented court regalia: white-and-gold coat, brick cape, navy trousers with a gold stripe
  cazique: { coat: ink.paper, coatHt: "ht-mustard", facing: ink.mustard, cuff: ink.mustard, legs: ink.navy, legHt: "ht-navy", boots: true },
  // Regency gentleman: khaki tailcoat, pale pantaloons, top hat
  civilian: { coat: ink.khaki, coatHt: "ht-khaki", facing: ink.khaki, cuff: ink.paper, legs: ink.paper, legHt: "ht-khaki", boots: false },
  // 1840s veteran: long navy frock coat, navy2 trousers
  old: { coat: ink.navy, coatHt: "ht-navy", facing: ink.navy2, cuff: ink.brick, legs: ink.navy2, legHt: "ht-navy", boots: false },
};
