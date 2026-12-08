import React from "react";
import { ink } from "../../kit/palette";
import { ell, fmt, Limb, Plate } from "../../kit/figures/shared";
import { RIG } from "../../kit/figures/pigwar";
import { starD } from "./lfShared";
import { MacGregorOutfit, OUTFIT } from "./macgregorParts";

/**
 * MacGregor's coats, drawn on the kit RIG (hips -140, shoulders -232). Three layers so the arms can sit between:
 * Behind (cape, coat tails, scabbard), Torso (coat front and trimmings), Over (front epaulette, ermine collar).
 */

const { HIP_Y, SH_Y } = RIG;
const top = SH_Y - 4;

type L = { outfit: MacGregorOutfit; w: number; off: number; lod: boolean };

const Buttons: React.FC<{ xs: number[]; ys: number[]; w: number; fill?: string; r?: number }> = ({ xs, ys, w, fill = ink.mustard, r = 2.8 }) => (
  <g>
    {xs.flatMap((x) => ys.map((y) => <circle key={`${x},${y}`} cx={x} cy={y} r={r} fill={fill} stroke={ink.outline} strokeWidth={w * 0.3} />))}
  </g>
);

/** A fringed gold epaulette on the shoulder at (sx, sy). */
export const Epaulette: React.FC<{ sx: number; sy: number; w: number; off: number; big?: boolean }> = ({ sx, sy, w, off, big = true }) => {
  const s = big ? 1 : 0.7;
  return (
    <g transform={`translate(${sx},${sy}) scale(${s})`}>
      {big &&
        [-14, -8, -2, 4, 10, 16].map((fx) => <path key={fx} d={`M${fx},4 L${fx * 1.1},20`} stroke={ink.mustard} strokeWidth={4.5} strokeLinecap="round" />)}
      {big && <path d="M-16,4 L-17,20 M18,4 L19,20" stroke={ink.outline} strokeWidth={w * 0.4} />}
      <Plate d="M-18,6 Q-20,-8 0,-10 Q20,-8 18,6 Q0,12 -18,6Z" fill={ink.mustard} w={w * 0.6} off={off * 0.4} ht="ht-khaki" htOpacity={0.3} />
    </g>
  );
};

export const Behind: React.FC<L & { sword: boolean }> = ({ outfit, w, off, lod, sword }) => {
  const o = OUTFIT[outfit];
  const tail = (len: number, turn?: string) => (
    <g>
      <Plate d={`M-36,${HIP_Y} L-6,${HIP_Y} L-12,${len} L-32,${len - 6}Z`} fill={o.coat} w={w} off={off} ht={o.coatHt} htOpacity={0.35} />
      <Plate d={`M36,${HIP_Y} L8,${HIP_Y} L14,${len} L32,${len - 8}Z`} fill={o.coat} w={w} off={off} ht={o.coatHt} htOpacity={0.35} />
      {turn && !lod && <path d={`M-30,${HIP_Y + 6} L-28,${len - 10} M30,${HIP_Y + 6} L28,${len - 12}`} stroke={turn} strokeWidth={6} />}
    </g>
  );
  return (
    <g>
      {outfit === "cazique" && (
        <g>
          <Plate d={`M-40,${top} Q-74,-130 -84,-26 Q-42,-12 0,-16 Q42,-12 84,-26 Q74,-130 40,${top}Z`} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
          {!lod && <path d="M-80,-30 Q-42,-16 0,-20 Q42,-16 80,-30" stroke={ink.mustard} strokeWidth={6} fill="none" />}
        </g>
      )}
      {outfit === "redcoat" && tail(-100, ink.paper)}
      {outfit === "general" && tail(-70, ink.brick)}
      {outfit === "civilian" && tail(-78)}
      {sword && (outfit === "general" || outfit === "redcoat") && (
        <g>
          <Limb d={`M-30,${HIP_Y + 4} L-74,-34`} width={9} color={ink.outline} w={w * 0.6} off={0} />
          <path d={`M-70,-42 L-76,-30`} stroke={ink.mustard} strokeWidth={8} strokeLinecap="round" />
          <path d={`M-28,${HIP_Y - 2} L-38,${HIP_Y + 14}`} stroke={ink.mustard} strokeWidth={9} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

export const Torso: React.FC<L> = ({ outfit, w, off, lod }) => {
  const o = OUTFIT[outfit];
  const k = ink.outline;
  const short = `M-33,${top} L33,${top} Q41,${top + 50} 36,${HIP_Y + 6} L-36,${HIP_Y + 6} Q-41,${top + 50} -33,${top} Z`;
  const skirt = (hem: number) => `M-34,${top} L34,${top} Q42,${top + 50} 38,${HIP_Y} L46,${hem} L-46,${hem} L-38,${HIP_Y} Q-42,${top + 50} -34,${top} Z`;
  const collar = (c: string) => <Plate d={`M-15,${top - 7} L15,${top - 7} L17,${top + 8} L-17,${top + 8}Z`} fill={c} w={w * 0.7} off={off * 0.4} />;

  if (outfit === "redcoat")
    return (
      <g>
        <Plate d={short} fill={o.coat} w={w} off={off} ht={o.coatHt} htOpacity={0.35} />
        <Plate d={`M-13,${top + 4} L13,${top + 4} L11,${HIP_Y - 14} L-11,${HIP_Y - 14}Z`} fill={ink.mustard} w={w * 0.6} off={off * 0.4} />
        {!lod && <Buttons xs={[-7, 7]} ys={[top + 16, top + 34, top + 52, top + 70]} w={w} fill={ink.paper} r={2.6} />}
        {/* white shoulder belt, front shoulder → back hip, with a brass plate */}
        <path d={`M28,${top + 2} L-30,${HIP_Y - 4}`} stroke={k} strokeWidth={Math.max(w * 2.2, 11)} strokeLinecap="round" />
        <path d={`M28,${top + 2} L-30,${HIP_Y - 4}`} stroke={ink.paper} strokeWidth={Math.max(w * 1.3, 7)} strokeLinecap="round" />
        <Plate d={ell(2, (top + HIP_Y) / 2, 6, 7)} fill={ink.mustard} w={w * 0.4} off={0} />
        {/* crimson officer's sash: brick overprinted navy */}
        <Plate d={`M-38,${HIP_Y - 16} L38,${HIP_Y - 16} L38,${HIP_Y - 2} L-38,${HIP_Y - 2}Z`} fill={ink.brick} w={w * 0.7} off={off * 0.3} ht="ht-navy" htOpacity={0.6} />
        <Limb d={`M-30,${HIP_Y - 6} L-36,${HIP_Y + 30}`} width={7} color={ink.brick} w={w * 0.5} off={0} ht="ht-navy" htOpacity={0.6} />
        {collar(ink.mustard)}
      </g>
    );

  if (outfit === "general")
    return (
      <g>
        <Plate d={short} fill={o.coat} w={w} off={off} ht={o.coatHt} htOpacity={0.35} />
        <Plate d={`M-16,${top + 4} L16,${top + 4} L13,${HIP_Y - 14} L-13,${HIP_Y - 14}Z`} fill={ink.brick} w={w * 0.6} off={off * 0.4} ht="ht-brick" htOpacity={0.35} />
        {/* gold frogging across the chest */}
        {!lod && [top + 16, top + 32, top + 48, top + 64].map((y) => <path key={y} d={`M-14,${y} L14,${y}`} stroke={ink.mustard} strokeWidth={4.2} strokeLinecap="round" />)}
        {!lod && <Buttons xs={[-16, 16]} ys={[top + 16, top + 32, top + 48, top + 64]} w={w} />}
        {/* gold general's sash with a knot and tassel */}
        <Plate d={`M-38,${HIP_Y - 16} L38,${HIP_Y - 16} L38,${HIP_Y - 2} L-38,${HIP_Y - 2}Z`} fill={ink.mustard} w={w * 0.7} off={off * 0.3} ht="ht-khaki" htOpacity={0.35} />
        <Limb d={`M-28,${HIP_Y - 6} L-34,${HIP_Y + 34}`} width={8} color={ink.mustard} w={w * 0.5} off={0} />
        {collar(ink.brick)}
        {!lod && <path d={`M-12,${top - 1} L12,${top - 1}`} stroke={ink.mustard} strokeWidth={3.4} />}
      </g>
    );

  if (outfit === "cazique")
    return (
      <g>
        <Plate d={skirt(-96)} fill={o.coat} w={w} off={off} ht={o.coatHt} htOpacity={0.25} />
        {/* gold embroidered edges */}
        <path d={`M0,${top + 4} L0,-96 M-44,-102 L44,-102`} stroke={ink.mustard} strokeWidth={7} />
        {!lod && <path d={`M0,${top + 4} L0,-96`} stroke={k} strokeWidth={w * 0.3} />}
        {!lod && <Buttons xs={[-8]} ys={[top + 20, top + 40, top + 60, top + 80]} w={w} />}
        {/* brick sash, front shoulder → back hip */}
        <path d={`M28,${top + 2} L-32,${HIP_Y + 2}`} stroke={k} strokeWidth={Math.max(w * 2.4 + 16, 22)} strokeLinecap="butt" />
        <path d={`M28,${top + 2} L-32,${HIP_Y + 2}`} stroke={ink.brick} strokeWidth={16} strokeLinecap="butt" />
        <path d={`M28,${top + 2} L-32,${HIP_Y + 2}`} stroke={ink.mustard} strokeWidth={3} strokeLinecap="butt" opacity={0.9} />
        {/* the great star of the Order of the Green Cross, as invented */}
        <g transform={`translate(-14,${top + 46})`}>
          <path d={starD(20, 0.42, 8)} fill={ink.mustard} stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
          <circle r={7} fill={ink.brick} stroke={k} strokeWidth={w * 0.4} />
        </g>
        <g transform={`translate(18,${top + 70})`}>
          <path d={starD(9)} fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
        </g>
        {collar(ink.mustard)}
      </g>
    );

  if (outfit === "civilian")
    return (
      <g>
        <Plate d={`M-32,${top} L32,${top} Q38,${top + 46} 30,${HIP_Y - 10} L-34,${HIP_Y} Q-40,${top + 46} -32,${top}Z`} fill={o.coat} w={w} off={off} ht={o.coatHt} htOpacity={0.4} />
        {/* mustard waistcoat between the lapels, shirt frill, high cravat */}
        <Plate d={`M-12,${top + 6} L14,${top + 6} L16,${HIP_Y - 4} L2,${HIP_Y + 4} L-12,${HIP_Y - 4}Z`} fill={ink.mustard} w={w * 0.7} off={off * 0.4} ht="ht-khaki" htOpacity={0.3} />
        {!lod && <Buttons xs={[2]} ys={[top + 30, top + 46, top + 62, top + 78]} w={w} fill={ink.paper} r={2.4} />}
        <path d={`M-12,${top + 6} L-20,${HIP_Y - 6} M14,${top + 6} L24,${HIP_Y - 14}`} stroke={k} strokeWidth={w * 0.6} />
        <Plate d={`M-14,${top - 6} L14,${top - 6} L10,${top + 14} L0,${top + 22} L-10,${top + 14}Z`} fill={ink.paper} w={w * 0.7} off={0} />
        <Plate d={`M-18,${top - 10} L-12,${top - 24} L-4,${top - 8}Z M18,${top - 10} L12,${top - 24} L4,${top - 8}Z`} fill={ink.paper} w={w * 0.5} off={0} />
        {/* fob seal on a ribbon */}
        {!lod && <path d={`M6,${HIP_Y - 2} L8,${HIP_Y + 16}`} stroke={k} strokeWidth={w * 0.4} />}
        {!lod && <circle cx={8} cy={HIP_Y + 20} r={4.5} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />}
      </g>
    );

  // old: a long navy frock coat, double-breasted, small shoulder boards, one medal
  return (
    <g>
      <Plate d={skirt(-84)} fill={o.coat} w={w} off={off} ht={o.coatHt} htOpacity={0.35} />
      <path d={`M2,${top + 6} L2,-84`} stroke={k} strokeWidth={w * 0.5} />
      {!lod && <Buttons xs={[-10, 14]} ys={[top + 20, top + 40, top + 60, top + 80]} w={w} />}
      <Plate d={`M-36,${HIP_Y - 12} L36,${HIP_Y - 12} L38,${HIP_Y + 2} L-38,${HIP_Y + 2}Z`} fill={ink.mustard} w={w * 0.6} off={off * 0.3} ht="ht-khaki" htOpacity={0.35} />
      <g transform={`translate(-16,${top + 34})`}>
        <path d="M-6,-14 L6,-14 L6,0 L-6,0Z" fill={ink.brick} stroke={k} strokeWidth={w * 0.35} />
        <path d={starD(9)} transform="translate(0,8)" fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
      </g>
      <Plate d={`M-15,${top - 7} L15,${top - 7} L17,${top + 8} L-17,${top + 8}Z`} fill={ink.navy2} w={w * 0.7} off={off * 0.4} />
      {!lod && <path d={`M-12,${top} L12,${top}`} stroke={ink.mustard} strokeWidth={2.6} />}
    </g>
  );
};

/** Things that sit over the front arm/shoulder: epaulettes, the ermine collar. */
export const Over: React.FC<L & { shX: number }> = ({ outfit, w, off, lod, shX }) => {
  if (outfit === "general") return <Epaulette sx={shX + 2} sy={SH_Y - 4} w={w} off={off} />;
  if (outfit === "redcoat") return <Epaulette sx={shX + 2} sy={SH_Y - 4} w={w} off={off} big />;
  if (outfit === "old") return <Epaulette sx={shX + 2} sy={SH_Y - 2} w={w} off={off} big={false} />;
  if (outfit === "cazique")
    return (
      <g>
        <Plate d={`M-46,${top - 4} Q0,${top + 18} 46,${top - 4} L48,${top + 16} Q0,${top + 40} -48,${top + 16}Z`} fill={ink.paper} w={w * 0.8} off={off * 0.4} />
        {!lod && [-36, -20, -4, 12, 28, 42].map((x, i) => <path key={x} d={ell(x, top + 14 + (i % 2) * 6 - Math.abs(x) * 0.12, 2.4, 4)} fill={ink.outline} />)}
        <Epaulette sx={shX + 4} sy={SH_Y - 2} w={w} off={off} />
      </g>
    );
  return null;
};

/** The back epaulette (drawn before the back arm). */
export const BackEpaulette: React.FC<L & { shX: number }> = ({ outfit, w, off, shX }) =>
  outfit === "general" || outfit === "cazique" ? <Epaulette sx={-shX - 2} sy={SH_Y - 4} w={w} off={off} /> : outfit === "old" ? <Epaulette sx={-shX - 2} sy={SH_Y - 2} w={w} off={off} big={false} /> : null;

export const fmtPt = (p: [number, number]) => `${fmt(p[0])},${fmt(p[1])}`;
