import React from "react";
import { ink } from "../palette";
import { ell, fmt, Limb, Plate, Pt } from "./shared";
import { useLn } from "./human";

/**
 * Drawing helpers shared by the Ep 3 medieval figures (Dancer, Doctor, Musician, StrongMan).
 * Built on shared.tsx / human.tsx; nothing here is used by the Ep 1 / Ep 2 figures.
 */

export const P = (p: Pt) => `${fmt(p[0])},${fmt(p[1])}`;
export const poly = (list: Pt[]) => list.map((p, i) => `${i ? "L" : "M"}${P(p)}`).join(" ");
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const mixPt = (a: Pt, b: Pt, t: number): Pt => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
export const smooth = (t: number) => t * t * (3 - 2 * t);

/** Two-bone IK: the knee (or elbow) between `root` and `end`. bend +1 puts it to the root→end line's left (screen). */
export const ik = (root: Pt, end: Pt, L1: number, L2: number, bend: 1 | -1): Pt => {
  const dx = end[0] - root[0];
  const dy = end[1] - root[1];
  const raw = Math.hypot(dx, dy) || 1;
  const d = Math.min(Math.max(raw, Math.abs(L1 - L2) + 0.01), L1 + L2 - 0.01);
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const ux = dx / raw;
  const uy = dy / raw;
  return [root[0] + ux * a - uy * h * bend, root[1] + uy * a + ux * h * bend];
};

/** A broad-toed 1500s shoe; the ankle is at (0,0), sole at y=12, toe along +x*t. */
export const shoePath = (t: number) =>
  `M${-11 * t},-7 L${7 * t},-7 Q${21 * t},-6 ${25 * t},3 Q${27 * t},12 ${20 * t},12 L${-12 * t},12 Q${-14 * t},2 ${-11 * t},-7Z`;

/** Hose leg (hip → knee → ankle) with a shoe; `shoe` colours the shoe (default near-black). */
export const HoseLeg: React.FC<{
  hip: Pt;
  knee: Pt;
  ankle: Pt;
  toe: number;
  footDeg?: number;
  width: number;
  color: string;
  shoe?: string;
  w: number;
  off: number;
  ht?: string;
}> = ({ hip, knee, ankle, toe, footDeg = 0, width, color, shoe = ink.outline, w, off, ht }) => (
  <g>
    <Limb d={`M${P(hip)} L${P(knee)} L${P(ankle)}`} width={width} color={color} w={w} off={off} ht={ht} htOpacity={0.35} />
    <g transform={`translate(${P(ankle)}) rotate(${fmt(footDeg * toe)})`}>
      <Plate d={shoePath(toe)} fill={shoe} w={w * 0.8} off={shoe === ink.outline ? 0 : off * 0.5} ht={shoe === ink.brick ? "ht-brick" : undefined} htOpacity={0.35} />
      <path d={`M${6 * toe},-3 Q${16 * toe},-2 ${20 * toe},3`} stroke={ink.paper} strokeWidth={2.2} fill="none" opacity={0.5} />
    </g>
  </g>
);

export type MedExpression = "neutral" | "weary" | "dazed" | "relieved" | "stern" | "puzzled" | "puff" | "strain";

/** A teardrop of sweat, tip up. */
export const Sweat: React.FC<{ x: number; y: number; r: number; w: number }> = ({ x, y, r, w }) => (
  <path
    d={`M${x},${y - r * 2} Q${x + r * 1.1},${y - r * 0.3} ${x + r},${y + r * 0.2} A${r},${r} 0 1,1 ${x - r},${y + r * 0.2} Q${x - r * 1.1},${y - r * 0.3} ${x},${y - r * 2}Z`}
    fill={ink.paper}
    stroke={ink.outline}
    strokeWidth={w * 0.55}
    strokeLinejoin="round"
  />
);

/** Face features in head-local units (head ellipse about 30 × 34, centred on 0,0). */
export const MedFace: React.FC<{ ex: MedExpression; w: number; lod: boolean; rx?: number; spectacles?: boolean; sweat?: boolean }> = ({
  ex,
  w,
  lod,
  rx = 30,
  spectacles,
  sweat,
}) => {
  const ln = useLn(w);
  const k = ink.outline;
  const L = -12;
  const R = 12;
  const ey = 0;
  const showSweat = sweat ?? (ex === "weary" || ex === "strain");
  return (
    <g>
      {!lod && (
        <>
          <circle cx={-20} cy={13} r={ex === "puff" ? 11 : 7} fill="url(#ht-brick)" />
          <circle cx={20} cy={13} r={ex === "puff" ? 11 : 7} fill="url(#ht-brick)" />
        </>
      )}
      {ex === "neutral" && (
        <>
          <circle cx={L} cy={ey} r={4.4} fill={k} />
          <circle cx={R} cy={ey} r={4.4} fill={k} />
          {ln(`M${L - 7},${ey - 11} Q${L},${ey - 15} ${L + 7},${ey - 11} M${R - 7},${ey - 11} Q${R},${ey - 15} ${R + 7},${ey - 11}`, 0.75)}
          {ln("M-6,21 Q0,24 6,21", 0.7)}
        </>
      )}
      {ex === "weary" && (
        <>
          {/* heavy half-closed lids over low pupils, bags under, brows tilted up in the middle */}
          {ln(`M${L - 7},${ey - 1} Q${L},${ey + 2} ${L + 7},${ey - 1} M${R - 7},${ey - 1} Q${R},${ey + 2} ${R + 7},${ey - 1}`, 0.85)}
          <circle cx={L} cy={ey + 3.5} r={3.2} fill={k} />
          <circle cx={R} cy={ey + 3.5} r={3.2} fill={k} />
          {!lod && ln(`M${L - 6},${ey + 10} Q${L},${ey + 13} ${L + 6},${ey + 10} M${R - 6},${ey + 10} Q${R},${ey + 13} ${R + 6},${ey + 10}`, 0.45)}
          {ln(`M${L - 8},${ey - 8} L${L + 7},${ey - 14} M${R - 7},${ey - 14} L${R + 8},${ey - 8}`, 0.85)}
          {ln("M-7,24 Q0,19 7,24", 0.75)}
        </>
      )}
      {ex === "dazed" && (
        <>
          {/* wide, unfocused eyes and a slack little mouth */}
          <circle cx={L} cy={ey} r={7.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
          <circle cx={R} cy={ey} r={7.5} fill={ink.paper} stroke={k} strokeWidth={w * 0.6} />
          <circle cx={L + 1.5} cy={ey - 1} r={2.8} fill={k} />
          <circle cx={R - 2} cy={ey + 1} r={2.8} fill={k} />
          {ln(`M${L - 7},${ey - 14} Q${L},${ey - 18} ${L + 7},${ey - 13} M${R - 7},${ey - 13} Q${R},${ey - 18} ${R + 7},${ey - 14}`, 0.7)}
          <path d={ell(0, 23, 4.5, 5.5)} fill={k} />
        </>
      )}
      {ex === "relieved" && (
        <>
          {ln(`M${L - 7},${ey} Q${L},${ey + 6} ${L + 7},${ey} M${R - 7},${ey} Q${R},${ey + 6} ${R + 7},${ey}`, 0.95)}
          {ln(`M${L - 7},${ey - 11} Q${L},${ey - 15} ${L + 7},${ey - 12} M${R - 7},${ey - 12} Q${R},${ey - 15} ${R + 7},${ey - 11}`, 0.7)}
          <path d={ell(1, 22, 4, 3.6)} fill={k} />
        </>
      )}
      {ex === "stern" && (
        <>
          <circle cx={L} cy={ey + 1} r={4} fill={k} />
          <circle cx={R} cy={ey + 1} r={4} fill={k} />
          {ln(`M${L - 8},${ey - 12} L${L + 7},${ey - 7} M${R - 7},${ey - 7} L${R + 8},${ey - 12}`, 1)}
          {ln("M-7,22 L7,22", 0.75)}
        </>
      )}
      {ex === "puzzled" && (
        <>
          <circle cx={L} cy={ey} r={4.2} fill={k} />
          <circle cx={R} cy={ey - 1} r={4.6} fill={k} />
          {ln(`M${L - 8},${ey - 9} L${L + 7},${ey - 9}`, 0.9)}
          {ln(`M${R - 7},${ey - 14} Q${R},${ey - 23} ${R + 9},${ey - 15}`, 0.9)}
          {ln("M-8,23 Q-3,19 1,23 Q5,27 8,22", 0.75)}
        </>
      )}
      {ex === "puff" && (
        <>
          {ln(`M${L - 7},${ey} Q${L},${ey - 6} ${L + 7},${ey} M${R - 7},${ey} Q${R},${ey - 6} ${R + 7},${ey}`, 0.95)}
          {ln(`M${L - 7},${ey - 14} Q${L},${ey - 19} ${L + 7},${ey - 14} M${R - 7},${ey - 14} Q${R},${ey - 19} ${R + 7},${ey - 14}`, 0.7)}
          <circle cx={0} cy={22} r={3.6} fill={k} />
        </>
      )}
      {ex === "strain" && (
        <>
          {ln(`M${L - 7},${ey - 2} L${L + 6},${ey + 2} L${L - 7},${ey + 5} M${R + 7},${ey - 2} L${R - 6},${ey + 2} L${R + 7},${ey + 5}`, 0.9)}
          {ln(`M${L - 8},${ey - 8} L${L + 7},${ey - 14} M${R - 7},${ey - 14} L${R + 8},${ey - 8}`, 1)}
          <rect x={-10} y={18} width={20} height={8} rx={2} fill={ink.paper} stroke={k} strokeWidth={w * 0.55} />
          {ln("M-10,22 L10,22", 0.35)}
        </>
      )}
      {/* nose */}
      {ln("M-1,5 Q4,11 6,8", 0.6)}
      {spectacles && (
        <g>
          <circle cx={L} cy={ey} r={9.5} fill={ink.paper} fillOpacity={0.35} stroke={k} strokeWidth={w * 0.6} />
          <circle cx={R} cy={ey} r={9.5} fill={ink.paper} fillOpacity={0.35} stroke={k} strokeWidth={w * 0.6} />
          {ln(`M${L + 9},${ey - 2} Q0,${ey - 6} ${R - 9},${ey - 2}`, 0.5)}
        </g>
      )}
      {showSweat && !lod && (
        <>
          <Sweat x={rx + 8} y={-16} r={5} w={w} />
          <Sweat x={-rx - 6} y={-2} r={4} w={w} />
        </>
      )}
    </g>
  );
};

/** Ears + head ellipse (no features). */
export const HeadShape: React.FC<{ rx: number; ry: number; w: number; off: number; ears?: boolean }> = ({ rx, ry, w, off, ears = true }) => (
  <g>
    {ears && (
      <>
        <Plate d={ell(-rx - 1, 4, 6, 9)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
        <Plate d={ell(rx + 1, 4, 6, 9)} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
      </>
    )}
    <Plate d={ell(0, 2, rx, ry)} fill={ink.skin} w={w} off={off} />
  </g>
);

/** A neck plate from the head down to the collar. */
export const Neck: React.FC<{ headY: number; ry: number; collarY: number; hw: number; w: number; off: number }> = ({ headY, ry, collarY, hw, w, off }) => (
  <Plate d={`M${-hw},${headY + ry - 12} L${hw},${headY + ry - 12} L${hw},${collarY} L${-hw},${collarY}Z`} fill={ink.skin} w={w * 0.8} off={off * 0.5} />
);

// ---- headwear, all in head-local units for a head of about 30 × 34 -----------------------

/** White linen coif: drawn in two parts around the face. */
export const CoifBack: React.FC<{ w: number; off: number }> = ({ w, off }) => (
  <Plate d="M-37,26 Q-46,-30 0,-46 Q46,-30 37,26 Q30,34 24,24 L-24,24 Q-30,34 -37,26Z" fill={ink.paper} w={w} off={off} />
);
export const CoifFront: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
  <g>
    <Plate d="M-33,6 Q-36,-38 0,-40 Q36,-38 33,6 Q30,-20 0,-22 Q-30,-20 -33,6Z" fill={ink.paper} w={w} off={off * 0.5} />
    {!lod && <path d="M-26,-12 Q0,-30 26,-12" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" opacity={0.6} />}
    {/* chin tie */}
    <path d="M-29,16 Q0,46 29,16" stroke={ink.outline} strokeWidth={w * 0.5} fill="none" opacity={0.75} />
  </g>
);

/** Troffea's brick kerchief with paper dots, knotted at the back (−x) with two tails. */
export const Kerchief: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
  <g>
    <Plate d="M-30,-14 Q-44,-14 -56,-28 Q-52,-6 -40,-2 Q-52,6 -60,2 Q-50,16 -32,2Z" fill={ink.brick} w={w * 0.85} off={off * 0.5} />
    <Plate d="M-36,8 Q-42,-42 0,-44 Q42,-42 36,8 Q34,-14 22,-18 Q0,-26 -22,-18 Q-34,-14 -36,8Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
    <Plate d={ell(-34, -8, 8, 7)} fill={ink.brick} w={w * 0.8} off={off * 0.5} />
    {!lod &&
      [
        [-18, -32],
        [4, -36],
        [24, -28],
        [-28, -14],
        [-6, -24],
        [16, -20],
      ].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={3} fill={ink.paper} />)}
  </g>
);

/** A soft rounded cap (the men's everyday cap). */
export const SoftCap: React.FC<{ color: string; w: number; off: number }> = ({ color, w, off }) => (
  <g>
    <Plate d="M-34,-10 Q-40,-50 -4,-54 Q38,-54 38,-14 Q2,-24 -34,-10Z" fill={color} w={w} off={off} ht="ht-navy" htOpacity={0.25} />
    <Plate d="M-36,-6 Q0,-22 37,-10 L36,-2 Q0,-14 -35,2Z" fill={color} w={w * 0.85} off={off * 0.5} />
  </g>
);

/** Short dark hair around the sides and back of a bare or capped head. */
export const HairSides: React.FC<{ rx: number; w: number }> = ({ rx, w }) => (
  <path d={`M${-rx - 2},10 Q${-rx - 6},-24 ${-rx + 10},-30 L${-rx + 8},-6 Q${-rx + 2},0 ${-rx - 2},10Z M${rx + 2},10 Q${rx + 6},-24 ${rx - 10},-30 L${rx - 8},-6 Q${rx - 2},0 ${rx + 2},10Z`} fill={ink.outline} stroke={ink.outline} strokeWidth={w * 0.4} />
);

/** The doctor's scholar cap: a soft, ridged biretta with a tuft. */
export const ScholarCap: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => (
  <g>
    <Plate d="M-38,-12 Q-44,-44 -20,-50 L20,-50 Q44,-44 38,-12 Q0,-22 -38,-12Z" fill={ink.navy} w={w} off={off} />
    {!lod && <path d="M-14,-48 Q-18,-30 -16,-16 M14,-48 Q18,-30 16,-16" stroke={ink.navy2} strokeWidth={w * 0.9} fill="none" />}
    <Plate d="M-40,-10 Q0,-22 40,-10 L39,-1 Q0,-13 -39,-1Z" fill={ink.navy2} w={w * 0.8} off={off * 0.5} />
    <Plate d="M-5,-50 L5,-50 L3,-60 L-3,-60Z" fill={ink.mustard} w={w * 0.6} off={off * 0.4} />
  </g>
);

/** A brimmed musician's cap with a long mustard feather sweeping back (−x). */
export const FeatherCap: React.FC<{ color: string; w: number; off: number; lod: boolean }> = ({ color, w, off, lod }) => (
  <g>
    <Plate d="M-20,-40 Q-60,-64 -86,-50 Q-60,-50 -34,-30Z" fill={ink.mustard} w={w * 0.8} off={off * 0.5} />
    {!lod && <path d="M-28,-36 Q-56,-54 -80,-50" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" />}
    <Plate d="M-30,-14 Q-32,-50 0,-52 Q32,-50 30,-14Z" fill={color} w={w} off={off} ht="ht-navy" htOpacity={0.25} />
    <Plate d="M-46,-8 Q0,-26 46,-8 Q48,0 40,0 Q0,-12 -40,0 Q-48,0 -46,-8Z" fill={color} w={w} off={off * 0.5} />
  </g>
);
