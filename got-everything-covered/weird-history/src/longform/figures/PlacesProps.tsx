import React from "react";
import { ink } from "../../kit/palette";
import { titleFont } from "../../kit/fonts";
import { ell, fmt, Limb, ParentScale, Plate } from "../../kit/figures/shared";
import { clamp01, Txt, useInk } from "./lfShared";
import { Banknote, Bond } from "./Poyais";

/** LF01 set pieces: the ruined hut, the land office shopfront, the printing press and the bond board. */

// ===================================================================================== RuinedHut

export type RuinedHutProps = {
  /** Centre of the ground line. ≈ 320 wide × 230 tall at scale 1. */
  x: number;
  y: number;
  scale?: number;
  /** 0..1 loop: the vines stir. */
  sway?: number;
};

/** What was left of the old Black River settlement: leaning posts, a caved-in thatch, one wall standing. */
export const RuinedHut: React.FC<RuinedHutProps> = ({ x, y, scale = 1, sway = 0 }) => {
  const { w, off, lod } = useInk(scale, 0.35);
  const k = ink.outline;
  const s = Math.sin(sway * Math.PI * 2) * 3;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* the one standing wall of wattle */}
      <Plate d="M-130,0 L-130,-120 L-10,-130 L-6,0Z" fill={ink.khaki} w={w} off={off} ht="ht-navy" htOpacity={0.45} />
      {!lod && (
        <g stroke={k} strokeWidth={w * 0.35} opacity={0.55}>
          {[-110, -80, -50, -24].map((lx) => (
            <path key={lx} d={`M${lx},0 L${lx + 4},-124`} />
          ))}
          <path d="M-130,-40 L-8,-44 M-130,-80 L-9,-86" />
        </g>
      )}
      {/* a dark gap where the wall fell */}
      <Plate d="M-100,0 L-100,-66 L-56,-70 L-52,0Z" fill={ink.navy} w={w * 0.7} off={0} />
      {/* leaning posts */}
      <Limb d="M-136,4 L-140,-150" width={12} color={ink.khaki} w={w * 0.8} off={off * 0.4} />
      <Limb d="M60,4 L90,-136" width={12} color={ink.khaki} w={w * 0.8} off={off * 0.4} />
      <Limb d="M130,4 L150,-60" width={11} color={ink.khaki} w={w * 0.8} off={off * 0.4} />
      {/* caved-in thatch: sagging from the wall down to the ground */}
      <Plate d="M-170,-138 L94,-146 Q110,-90 150,-30 L170,0 L120,0 Q70,-60 20,-90 L-160,-108Z" fill={ink.mustard} w={w} off={off} ht="ht-khaki" htOpacity={0.85} />
      {!lod && (
        <g stroke={k} strokeWidth={w * 0.4} opacity={0.55} strokeLinecap="round">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M${-150 + i * 28},${-130 - i} L${-142 + i * 28},${-104 + i * 2}`} />
          ))}
          <path d="M100,-120 L120,-90 M118,-80 L140,-52 M130,-46 L150,-20" />
        </g>
      )}
      {/* a hole in the roof */}
      <Plate d="M-60,-126 Q-30,-140 0,-124 Q-24,-112 -60,-126Z" fill={ink.navy} w={w * 0.6} off={0} />
      {/* creepers */}
      <g transform={`rotate(${fmt(s)} -120 -140)`}>
        <path d="M-120,-140 Q-100,-90 -126,-40 Q-140,-10 -120,0" stroke={ink.navy2} strokeWidth={w * 1.1} fill="none" />
        {!lod && [-110, -80, -40].map((ly, i) => <path key={ly} d={ell(-118 + (i % 2) * 10, ly, 9, 5)} fill={ink.navy2} stroke={k} strokeWidth={w * 0.3} />)}
      </g>
      {/* tufts of swamp grass */}
      {[-170, -20, 100, 180].map((gx) => (
        <path key={gx} d={`M${gx - 14},2 L${gx - 6},-26 L${gx},2 L${gx + 6},-32 L${gx + 10},2 L${gx + 18},-20 L${gx + 20},2Z`} fill={ink.navy} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
      ))}
    </g>
  );
};

// ===================================================================================== LandOffice

export type LandOfficeProps = {
  /** Centre of the pavement line. ≈ 720 wide × 600 tall at scale 1. */
  x: number;
  y: number;
  scale?: number;
  /** Fascia board text. Default "POYAIS LAND OFFICE" (also "NOUVELLE NEUSTRIE" for Paris). */
  sign?: string;
  /** Show the window price card "2s 3d PER ACRE". Default true. */
  price?: boolean;
  /** Shut up: dark windows, a "CLOSED" board hanging in the door. Default false. */
  closed?: boolean;
};

/** A Georgian shopfront: stone upper storey, navy shopfront with two bow windows, gilt fascia, a door between. */
export const LandOffice: React.FC<LandOfficeProps> = ({ x, y, scale = 1, sign = "POYAIS LAND OFFICE", price = true, closed = false }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const glass = closed ? ink.navy : ink.mustard;
  const win = (cx: number) => (
    <g>
      <Plate d={`M${cx - 120},-60 L${cx + 120},-60 L${cx + 120},-290 L${cx - 120},-290Z`} fill={glass} w={w} off={off} ht={closed ? "ht-navy" : "ht-khaki"} htOpacity={0.35} />
      {!closed && !lod && (
        <g>
          {/* a poster of the promised capital in the window */}
          <rect x={cx - 96} y={-270} width={92} height={120} fill={ink.paper} stroke={k} strokeWidth={w * 0.4} />
          <path d={`M${cx - 90},-170 L${cx - 80},-206 L${cx - 66},-206 L${cx - 66},-226 L${cx - 50},-240 L${cx - 34},-226 L${cx - 34},-206 L${cx - 18},-206 L${cx - 10},-170Z`} fill={ink.brick} stroke={k} strokeWidth={w * 0.3} />
          <circle cx={cx - 50} cy={-252} r={10} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />
          <Txt x={cx - 50} y={-158} size={11}>ST JOSEPH</Txt>
        </g>
      )}
      {/* glazing bars */}
      <g stroke={k} strokeWidth={w * 0.5}>
        {[-60, 0, 60].map((gx) => (
          <path key={gx} d={`M${cx + gx},-60 L${cx + gx},-290`} />
        ))}
        <path d={`M${cx - 120},-140 L${cx + 120},-140 M${cx - 120},-216 L${cx + 120},-216`} />
      </g>
      <Plate d={`M${cx - 130},-60 L${cx + 130},-60 L${cx + 130},-36 L${cx - 130},-36Z`} fill={ink.navy} w={w * 0.7} off={0} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* upper storey of pale stone with two sash windows */}
      <Plate d="M-360,-360 L360,-360 L360,-600 L-360,-600Z" fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={0.3} />
      {[-180, 180].map((cx) => (
        <g key={cx}>
          <Plate d={`M${cx - 54},-390 L${cx + 54},-390 L${cx + 54},-540 L${cx - 54},-540Z`} fill={ink.navy2} w={w * 0.8} off={off * 0.5} ht="ht-navy" htOpacity={0.4} />
          <path d={`M${cx},-390 L${cx},-540 M${cx - 54},-465 L${cx + 54},-465`} stroke={ink.paper} strokeWidth={5} />
        </g>
      ))}
      <Plate d="M-376,-600 L376,-600 L376,-584 L-376,-584Z" fill={ink.paper} w={w * 0.8} off={0} />
      {/* shopfront */}
      <Plate d="M-360,0 L360,0 L360,-360 L-360,-360Z" fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
      {win(-200)}
      {win(200)}
      {/* door */}
      <Plate d="M-56,0 L56,0 L56,-270 L-56,-270Z" fill={closed ? ink.outline : ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
      {!lod && <path d="M-40,-20 L-40,-250 L40,-250 L40,-20Z M-40,-135 L40,-135" stroke={k} strokeWidth={w * 0.4} fill="none" />}
      <circle cx={34} cy={-130} r={5} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />
      {/* fascia */}
      <Plate d="M-370,-300 L370,-300 L370,-372 L-370,-372Z" fill={ink.mustard} w={w} off={off} ht="ht-khaki" htOpacity={0.3} />
      <text x={0} y={-318} textAnchor="middle" fontFamily={titleFont} fontSize={sign.length > 18 ? 48 : 54} letterSpacing={4} fill={ink.navy}>
        {sign}
      </text>
      {price && !closed && (
        <g transform="translate(250,-120) rotate(-4)">
          <Plate d="M-62,-40 L62,-40 L62,40 L-62,40Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} />
          <text x={0} y={-2} textAnchor="middle" fontFamily={titleFont} fontSize={38} fill={ink.brick}>
            2s 3d
          </text>
          <Txt x={0} y={28} size={17} spacing={2}>
            PER ACRE
          </Txt>
        </g>
      )}
      {closed && (
        <g transform="translate(0,-196)">
          <path d="M-20,-24 L0,-44 L20,-24" stroke={k} strokeWidth={w * 0.4} fill="none" />
          <Plate d="M-50,-24 L50,-24 L50,20 L-50,20Z" fill={ink.paper} w={w * 0.7} off={off * 0.4} />
          <text x={0} y={10} textAnchor="middle" fontFamily={titleFont} fontSize={30} letterSpacing={2} fill={ink.brick}>
            CLOSED
          </text>
        </g>
      )}
      {/* pavement step */}
      <Plate d="M-390,0 L390,0 L390,18 L-390,18Z" fill={ink.khaki} w={w * 0.7} off={0} ht="ht-khaki" htOpacity={0.4} />
    </g>
  );
};

// ===================================================================================== PrintingPress

export type PrintingPressProps = {
  /** Ground under the press. ≈ 620 wide (with the delivery table) × 500 tall at scale 1. */
  x: number;
  y: number;
  scale?: number;
  /** 0..1 loop: the bar is pulled and the platen comes down (0.5), then back up. Use (frame / 30) % 1. */
  phase?: number;
  /** Printed notes stacked on the delivery table (0–12). Default 5. */
  notes?: number;
};

/** An 1820s iron hand press (Edinburgh), printing Poyais dollars; finished notes stack on the table beside it. */
export const PrintingPress: React.FC<PrintingPressProps> = ({ x, y, scale = 1, phase = 0, notes = 5 }) => {
  const { screen, w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const press = Math.sin(clamp01(phase) * Math.PI); // 0 up → 1 down → 0
  const platenY = -270 + press * 34;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* delivery table with the stack of notes */}
      <Plate d="M150,-160 L380,-160 L380,-146 L150,-146Z" fill={ink.khaki} w={w * 0.8} off={off * 0.4} ht="ht-khaki" htOpacity={0.5} />
      <Limb d="M164,-146 L164,0 M366,-146 L366,0" width={12} color={ink.khaki} w={w * 0.7} off={0} />
      <ParentScale.Provider value={screen}>
        {Array.from({ length: Math.min(12, notes) }, (_, i) => (
          <Banknote key={i} x={265 + ((i * 7) % 5) - 2} y={-166 - i * 4} scale={0.4} rot={((i * 13) % 7) - 3} />
        ))}
      </ParentScale.Provider>
      {/* iron frame: two cheeks, a head, a crown ornament */}
      <Plate d="M-150,0 L-110,0 L-110,-380 L-150,-380Z M110,0 L150,0 L150,-380 L110,-380Z" fill={k} w={w} off={0} />
      <Plate d="M-170,-380 L170,-380 L150,-430 L-150,-430Z" fill={k} w={w} off={0} />
      {!lod && <path d="M-140,-370 L-140,-20 M120,-370 L120,-20" stroke={ink.navy2} strokeWidth={w * 0.7} opacity={0.8} />}
      <Plate d="M-40,-430 Q-44,-470 0,-480 Q44,-470 40,-430Z" fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
      <circle cx={0} cy={-494} r={12} fill={ink.mustard} stroke={k} strokeWidth={w * 0.5} />
      {/* screw, platen */}
      <Limb d={`M0,-380 L0,${fmt(platenY - 10)}`} width={16} color={ink.navy2} w={w * 0.7} off={0} />
      <Plate d={`M-100,${fmt(platenY)} L100,${fmt(platenY)} L100,${fmt(platenY + 24)} L-100,${fmt(platenY + 24)}Z`} fill={ink.navy2} w={w} off={off * 0.4} ht="ht-navy" htOpacity={0.5} />
      {/* bed with the sheet on it, the tympan */}
      <Plate d="M-210,-200 L220,-200 L220,-176 L-210,-176Z" fill={k} w={w} off={0} />
      <Plate d="M-96,-212 L96,-212 L96,-200 L-96,-200Z" fill={ink.paper} w={w * 0.6} off={0} />
      {!lod && <path d="M-80,-206 L80,-206" stroke={ink.mustard} strokeWidth={4} />}
      <Limb d="M-110,-176 L-110,0 M110,-176 L110,0" width={14} color={k} w={w * 0.6} off={0} />
      {/* the bar: swings toward the pressman as the platen comes down */}
      <g transform={`rotate(${fmt(-press * 38)} 100 -330)`}>
        <Limb d="M100,-330 L250,-300" width={12} color={k} w={w * 0.7} off={0} />
        <Limb d="M232,-304 L270,-296" width={18} color={ink.khaki} w={w * 0.7} off={0} />
      </g>
      {/* ink ball */}
      <g transform="translate(-200,-228)">
        <Limb d="M0,0 L0,-30" width={8} color={ink.khaki} w={w * 0.5} off={0} />
        <Plate d={ell(0, 8, 22, 14)} fill={k} w={w * 0.6} off={0} />
      </g>
    </g>
  );
};

// ===================================================================================== BondBoard

export type BondBoardProps = {
  /** Centre of the board. ≈ 900 × 420 at scale 1. */
  x: number;
  y: number;
  scale?: number;
  /** 0..1: the Poyais bond drops into its slot (0 = above the board, hidden; 1 = in place). Default 1. */
  slot?: number;
  /** Header text. Default "FOREIGN LOANS · LONDON 1822". */
  title?: string;
};

const BOARD_BONDS = [
  { country: "COLOMBIA", amount: "£2,000,000", tint: ink.navy },
  { country: "CHILE", amount: "£1,000,000", tint: ink.navy2 },
  { country: "PERU", amount: "£450,000", tint: ink.khaki },
];

/** The craze of 1822: Latin American government loans pinned in a row; Poyais slots in among them. */
export const BondBoard: React.FC<BondBoardProps> = ({ x, y, scale = 1, slot = 1, title = "FOREIGN LOANS · LONDON 1822" }) => {
  const { screen, w, off } = useInk(scale, 0.3);
  const s = clamp01(slot);
  const bx = (i: number) => -330 + i * 220;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <Plate d="M-450,-210 L450,-210 L450,210 L-450,210Z" fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.6} />
      <rect x={-434} y={-194} width={868} height={388} fill="none" stroke={ink.outline} strokeWidth={w * 0.4} />
      <Plate d="M-300,-236 L300,-236 L300,-184 L-300,-184Z" fill={ink.navy} w={w * 0.8} off={off * 0.4} />
      <Txt x={0} y={-200} size={30} spacing={4} fill={ink.mustard}>
        {title}
      </Txt>
      <ParentScale.Provider value={screen}>
        {BOARD_BONDS.map((b, i) => (
          <Bond key={b.country} x={bx(i)} y={24} scale={0.5} country={b.country} amount={b.amount} tint={b.tint} seal={false} />
        ))}
        {s > 0 && <Bond x={bx(3)} y={fmt(24 - (1 - s) * 260)} scale={0.5} rot={fmt((1 - s) * -8)} />}
      </ParentScale.Provider>
      {/* brass pins */}
      {[0, 1, 2, 3].map((i) => (i < 3 || s > 0.95) && <circle key={i} cx={bx(i)} cy={-96} r={7} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} />)}
    </g>
  );
};
