import React from "react";
import { ink } from "../../kit/palette";
import { titleFont } from "../../kit/fonts";
import { fmt, Limb, Plate, useFigureId } from "../../kit/figures/shared";
import { clamp01, PoyaisCrest, Txt, useInk } from "./lfShared";

export { Guidebook, GrantScroll, Passport } from "./PoyaisDocs";
export type { GuidebookProps, GrantScrollProps, PassportProps } from "./PoyaisDocs";

/**
 * LF01 recurring Poyais props: the banknote, the loan bond and the flag (docs are in PoyaisDocs.tsx and re-exported
 * here). Every prop: translate(x,y) scale(scale), centred on (x,y) unless noted, ink widths via useScreenScale.
 */

// ===================================================================================== Banknote

export type BanknoteProps = {
  /** Centre of the note. Scale 1 = 520 × 260 px. */
  x: number;
  y: number;
  scale?: number;
  /** Degrees. */
  rot?: number;
  /** Optional rubber stamp across the note, e.g. "DOES NOT EXIST" (brick, Oswald). */
  stamp?: string;
  /** 0..1: stamp opacity/scale-in (1 = fully down). Default 1. */
  stampProgress?: number;
  /** 0..1: rain-soaked (navy wash, a sag and creases), for beat 3.8. Default 0. */
  wet?: number;
};

export const NOTE_W = 520;
export const NOTE_H = 260;

/** "BANK OF POYAIS · ONE DOLLAR": the Edinburgh-printed note. Engraved border, crest, corner numerals, serial. */
export const Banknote: React.FC<BanknoteProps> = ({ x, y, scale = 1, rot = 0, stamp, stampProgress = 1, wet = 0 }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const hw = NOTE_W / 2;
  const hh = NOTE_H / 2;
  const sag = wet * 10;
  const body = `M${-hw},${-hh} Q0,${-hh + sag} ${hw},${-hh} L${hw},${hh} Q0,${hh + sag} ${-hw},${hh}Z`;
  const clip = useFigureId("note");
  const sp = clamp01(stampProgress);
  const guilloche = Array.from({ length: 2 }, (_, j) =>
    `M${-hw + 40},${fmt(-hh + 30 + j * 6)} ` + Array.from({ length: 22 }, (_, i) => `Q${fmt(-hw + 50 + i * 20)},${fmt(-hh + 22 + j * 6 + (i % 2) * 16)} ${fmt(-hw + 60 + i * 20)},${fmt(-hh + 30 + j * 6)}`).join(" "),
  );
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <defs>
        <clipPath id={clip}>
          <path d={body} />
        </clipPath>
      </defs>
      <Plate d={body} fill={ink.paper} w={w} off={off} />
      <g clipPath={`url(#${clip})`}>
        {/* engraved mustard border band and inner frame */}
        <path d={`M${-hw},${-hh} L${hw},${-hh} L${hw},${hh} L${-hw},${hh}Z M${-hw + 18},${-hh + 18} L${-hw + 18},${hh - 18} L${hw - 18},${hh - 18} L${hw - 18},${-hh + 18}Z`} fill={ink.mustard} fillRule="evenodd" />
        <path d={`M${-hw},${-hh} L${hw},${-hh} L${hw},${hh} L${-hw},${hh}Z M${-hw + 18},${-hh + 18} L${-hw + 18},${hh - 18} L${hw - 18},${hh - 18} L${hw - 18},${-hh + 18}Z`} fill="url(#ht-khaki)" fillRule="evenodd" opacity={0.55} />
        <rect x={-hw + 26} y={-hh + 26} width={NOTE_W - 52} height={NOTE_H - 52} fill="none" stroke={k} strokeWidth={w * 0.4} />
        {!lod && guilloche.map((d, i) => <path key={i} d={d} stroke={ink.navy2} strokeWidth={1.6} fill="none" opacity={0.55} />)}
        {!lod && guilloche.map((d, i) => <path key={`b${i}`} d={d} transform={`translate(0,${NOTE_H - 66})`} stroke={ink.navy2} strokeWidth={1.6} fill="none" opacity={0.55} />)}
        {/* crest left, corner numerals */}
        <g transform={`translate(${-hw + 92},8)`}>
          <PoyaisCrest r={56} w={w} off={off} lod={lod} />
        </g>
        {[
          [hw - 50, -hh + 50],
          [hw - 50, hh - 50],
        ].map(([cx, cy]) => (
          <g key={cy}>
            <circle cx={cx} cy={cy} r={22} fill={ink.paper} stroke={k} strokeWidth={w * 0.5} />
            {!lod && <circle cx={cx} cy={cy} r={17} fill="none" stroke={ink.navy2} strokeWidth={1.4} strokeDasharray="3 3" />}
            <text x={cx} y={cy + 11} textAnchor="middle" fontFamily={titleFont} fontSize={30} fill={k}>
              1
            </text>
          </g>
        ))}
        {/* lettering */}
        <Txt x={42} y={-hh + 70} size={25} spacing={4}>
          BANK OF POYAIS
        </Txt>
        <text x={42} y={20} textAnchor="middle" fontFamily={titleFont} fontSize={58} letterSpacing={2} fill={ink.navy}>
          ONE DOLLAR
        </text>
        {!lod && (
          <g>
            <Txt x={42} y={50} size={13} weight={500} spacing={1}>
              PROMISES TO PAY THE BEARER ON DEMAND
            </Txt>
            <Txt x={42} y={68} size={13} weight={500} spacing={1}>
              ONE HARD DOLLAR AT ST JOSEPH
            </Txt>
            <Txt x={-hw + 92} y={hh - 34} size={16} fill={ink.brick} spacing={2}>
              No. 1822
            </Txt>
            <path d={`M50,${hh - 40} q12,-16 24,-2 t22,-4 t18,2 q10,-12 30,-2`} stroke={k} strokeWidth={2} fill="none" />
            <path d={`M44,${hh - 34} L170,${hh - 34}`} stroke={k} strokeWidth={1} opacity={0.6} />
          </g>
        )}
        {/* soaked: navy wash, creases */}
        {wet > 0 && (
          <g opacity={clamp01(wet)}>
            <path d={body} fill={ink.navy} opacity={0.32} />
            <path d={body} fill="url(#ht-navy)" opacity={0.5} />
            <path d={`M-60,${-hh} L-30,${hh} M140,${-hh} L120,${hh} M${-hw},20 L${hw},-10`} stroke={k} strokeWidth={w * 0.4} opacity={0.5} />
          </g>
        )}
      </g>
      <path d={body} fill="none" stroke={k} strokeWidth={w} strokeLinejoin="round" />
      {stamp && sp > 0 && (
        <g transform={`rotate(-9) scale(${fmt(1 + (1 - sp) * 0.5)})`} opacity={sp * 0.95}>
          <rect x={-hw * 0.86} y={-44} width={hw * 1.72} height={88} rx={8} fill={ink.paper} opacity={0.7} />
          <rect x={-hw * 0.86} y={-44} width={hw * 1.72} height={88} rx={8} fill="none" stroke={ink.brick} strokeWidth={9} />
          <rect x={-hw * 0.86 + 10} y={-34} width={hw * 1.72 - 20} height={68} rx={4} fill="none" stroke={ink.brick} strokeWidth={3} />
          <text x={0} y={22} textAnchor="middle" fontFamily={titleFont} fontSize={60} letterSpacing={4} fill={ink.brick}>
            {stamp}
          </text>
        </g>
      )}
    </g>
  );
};

// ===================================================================================== Bond

export type BondProps = {
  /** Centre of the certificate. Scale 1 = 380 × 500 px. */
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  /** Country line (for the BondBoard row of other nations' loans). Default "POYAIS". */
  country?: string;
  /** Big amount line. Default "£200,000". */
  amount?: string;
  /** Year line. Default "1822". */
  year?: string;
  /** Header ink. Default brick. */
  tint?: string;
  /** Wax seal and ribbon. Default true. */
  seal?: boolean;
};

export const BOND_W = 380;
export const BOND_H = 500;

/** "POYAIS LOAN £200,000", 1822: a government loan certificate with crest, seal and tear-off coupons. */
export const Bond: React.FC<BondProps> = ({ x, y, scale = 1, rot = 0, country = "POYAIS", amount = "£200,000", year = "1822", tint = ink.brick, seal = true }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const hw = BOND_W / 2;
  const hh = BOND_H / 2;
  const poyais = country === "POYAIS";
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <Plate d={`M${-hw},${-hh} L${hw},${-hh} L${hw},${hh} L${-hw},${hh}Z`} fill={ink.paper} w={w} off={off} ht="ht-mustard" htOpacity={0.12} />
      <rect x={-hw + 14} y={-hh + 14} width={BOND_W - 28} height={BOND_H - 28} fill="none" stroke={tint} strokeWidth={6} />
      <rect x={-hw + 24} y={-hh + 24} width={BOND_W - 48} height={BOND_H - 48} fill="none" stroke={k} strokeWidth={w * 0.3} />
      {/* header band */}
      <Plate d={`M${-hw + 24},${-hh + 24} L${hw - 24},${-hh + 24} L${hw - 24},${-hh + 96} L${-hw + 24},${-hh + 96}Z`} fill={tint} w={w * 0.5} off={0} />
      <text x={0} y={-hh + 80} textAnchor="middle" fontFamily={titleFont} fontSize={country.length > 7 ? 42 : 50} letterSpacing={3} fill={ink.paper}>
        {`${country} LOAN`}
      </text>
      {poyais ? (
        <g transform={`translate(0,${-hh + 160})`}>
          <PoyaisCrest r={48} w={w} off={off} lod={lod} />
        </g>
      ) : (
        <g transform={`translate(0,${-hh + 160})`}>
          <circle r={38} fill={ink.mustard} stroke={k} strokeWidth={w * 0.6} />
          <circle r={26} fill="none" stroke={k} strokeWidth={w * 0.4} />
        </g>
      )}
      <text x={0} y={36} textAnchor="middle" fontFamily={titleFont} fontSize={70} letterSpacing={2} fill={ink.navy}>
        {amount}
      </text>
      <Txt x={0} y={70} size={20} spacing={3}>
        {`GOVERNMENT BOND · ${year}`}
      </Txt>
      {!lod && (
        <g>
          {[96, 112, 128].map((ly) => (
            <path key={ly} d={`M${-hw + 50},${ly} L${hw - 50},${ly}`} stroke={k} strokeWidth={2} opacity={0.35} strokeDasharray={ly === 128 ? "60 8 90 8" : undefined} />
          ))}
          {/* coupons */}
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={-hw + 34 + i * 79} y={hh - 92} width={70} height={52} fill="none" stroke={k} strokeWidth={w * 0.35} strokeDasharray="5 4" />
              <Txt x={-hw + 69 + i * 79} y={hh - 60} size={14}>
                {`No.${i + 1}`}
              </Txt>
            </g>
          ))}
        </g>
      )}
      {seal && (
        <g transform={`translate(${hw - 60},${hh - 120})`}>
          <Limb d="M-6,10 L-22,58" width={12} color={tint} w={w * 0.5} off={0} />
          <Limb d="M6,10 L20,60" width={12} color={tint} w={w * 0.5} off={0} />
          <Plate d="M-30,0 Q-32,-26 -6,-30 Q22,-34 30,-8 Q34,18 8,28 Q-26,32 -30,0Z" fill={ink.brick} w={w * 0.7} off={off * 0.4} ht="ht-brick" htOpacity={0.5} />
          <circle r={14} fill="none" stroke={k} strokeWidth={w * 0.35} opacity={0.6} />
        </g>
      )}
    </g>
  );
};

// ===================================================================================== PoyaisFlag

export type PoyaisFlagProps = {
  /** Foot of the pole (pole = 360 tall at scale 1; flag 220 × 132 at its top). With pole={false}: the hoist's top corner. */
  x: number;
  y: number;
  scale?: number;
  /** 0..1 loop ripple. Use (frame / 40) % 1. */
  wave?: number;
  pole?: boolean;
};

/** The invented Poyais flag: navy field, mustard cross, brick canton. */
export const PoyaisFlag: React.FC<PoyaisFlagProps> = ({ x, y, scale = 1, wave = 0, pole = true }) => {
  const { w, off } = useInk(scale, 0.3);
  const id = useFigureId("pflag");
  const fw = 220;
  const fh = 132;
  const a = wave * Math.PI * 2;
  const r = fw * 0.06;
  const y1 = Math.sin(a) * r;
  const y2 = Math.sin(a + 2) * r;
  const cloth = `M0,0 Q${fmt(fw * 0.35)},${fmt(y1 - r)} ${fmt(fw * 0.6)},${fmt(y1)} T${fw},${fmt(y2)} L${fw},${fmt(fh + y2)} Q${fmt(fw * 0.85)},${fmt(fh + y2 + r)} ${fmt(fw * 0.6)},${fmt(fh + y1)} T0,${fh}Z`;
  const top = pole ? -350 : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {pole && (
        <g>
          <Limb d="M-4,0 L-4,-356" width={9} color={ink.khaki} w={w * 0.7} off={off * 0.4} />
          <circle cx={-4} cy={-362} r={10} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.5} />
        </g>
      )}
      <g transform={`translate(0,${top})`}>
        <defs>
          <clipPath id={id}>
            <path d={cloth} />
          </clipPath>
        </defs>
        <g transform={`translate(${fmt(off)},${fmt(off * 0.7)})`} clipPath={`url(#${id})`}>
          <rect x={-2} y={-fh} width={fw + 4} height={fh * 3} fill={ink.navy} />
          <rect x={-2} y={-fh} width={fw + 4} height={fh * 3} fill="url(#ht-navy)" opacity={0.4} />
          <path d={`M${fw * 0.4},-${fh} L${fw * 0.4},${fh * 2} M-2,${fh / 2} L${fw + 2},${fh / 2}`} stroke={ink.mustard} strokeWidth={fh * 0.2} />
          <rect x={-2} y={-fh} width={fw * 0.4 - fh * 0.1 + 2} height={fh * 1.5 - fh * 0.1} fill={ink.brick} />
        </g>
        <path d={cloth} fill="none" stroke={ink.outline} strokeWidth={w * 0.8} strokeLinejoin="round" />
      </g>
    </g>
  );
};
