import React from "react";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { rnd } from "../../figures/lfShared";

/** Chapter 2 town pieces (world units): London's skyline, a Regency terrace, cobbles, a City bank, a banqueting hall. */

const W = 7;
const OFF = 3.5;

/** London rooftops c. 1821 against the sky, baseline y, from x0 to x1: chimneys, spires and a great dome (St Paul's-like). */
export const LondonSkyline: React.FC<{ x0: number; x1: number; y: number; domeX: number; fill?: string }> = ({ x0, x1, y, domeX, fill = ink.navy2 }) => {
  const roofs: string[] = [];
  let x = x0;
  let i = 0;
  while (x < x1) {
    const w = 90 + rnd(i, 5) * 110;
    const h = 70 + rnd(i, 9) * 90;
    roofs.push(`L${x.toFixed(0)},${(y - h).toFixed(0)} L${(x + w * 0.2).toFixed(0)},${(y - h).toFixed(0)} L${(x + w * 0.2).toFixed(0)},${(y - h - 30).toFixed(0)} L${(x + w * 0.3).toFixed(0)},${(y - h - 30).toFixed(0)} L${(x + w * 0.3).toFixed(0)},${(y - h).toFixed(0)} L${(x + w).toFixed(0)},${(y - h).toFixed(0)}`);
    x += w;
    i++;
  }
  const d = `M${x0},${y + 40} ${roofs.join(" ")} L${x1},${y + 40}Z`;
  const spires = [x0 + 260, x0 + 700, domeX + 520, x1 - 300];
  return (
    <g>
      {spires.map((sx, j) => {
        const t = y - 230 - (j % 2) * 40; // top of the tower
        return (
          <g key={j}>
            {/* a Georgian church steeple: square tower, arched belfry, octagonal lantern, short spire, cross */}
            <Plate d={`M${sx - 44},${y - 60} L${sx + 44},${y - 60} L${sx + 44},${t} L${sx - 44},${t}Z`} fill={fill} w={W * 0.8} off={OFF} ht="ht-navy" htOpacity={0.5} />
            <path d={`M${sx - 14},${t + 70} L${sx - 14},${t + 34} Q${sx - 14},${t + 20} ${sx},${t + 20} Q${sx + 14},${t + 20} ${sx + 14},${t + 34} L${sx + 14},${t + 70}Z`} fill={ink.outline} />
            <circle cx={sx} cy={t + 110} r={14} fill={ink.paper} stroke={ink.outline} strokeWidth={4} />
            <Plate d={`M${sx - 52},${t} L${sx + 52},${t} L${sx + 52},${t - 14} L${sx - 52},${t - 14}Z`} fill={fill} w={W * 0.7} off={0} />
            <Plate d={`M${sx - 30},${t - 14} L${sx + 30},${t - 14} L${sx + 30},${t - 70} L${sx - 30},${t - 70}Z`} fill={fill} w={W * 0.7} off={OFF * 0.5} ht="ht-navy" htOpacity={0.5} />
            <path d={`M${sx - 10},${t - 24} L${sx - 10},${t - 52} M${sx + 10},${t - 24} L${sx + 10},${t - 52}`} stroke={ink.paper} strokeWidth={5} opacity={0.5} />
            <Plate d={`M${sx - 22},${t - 70} L${sx + 22},${t - 70} L${sx},${t - 150}Z`} fill={fill} w={W * 0.7} off={OFF * 0.5} />
            <path d={`M${sx},${t - 150} L${sx},${t - 186} M${sx - 12},${t - 174} L${sx + 12},${t - 174}`} stroke={ink.outline} strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      })}
      {/* the dome */}
      <g transform={`translate(${domeX},${y - 150})`}>
        <Plate d="M-150,0 L150,0 L150,-90 L-150,-90Z" fill={fill} w={W} off={OFF} ht="ht-navy" htOpacity={0.5} />
        <Plate d="M-110,-90 L110,-90 L110,-150 L-110,-150Z" fill={fill} w={W} off={OFF} ht="ht-navy" htOpacity={0.5} />
        <Plate d="M-110,-150 Q-110,-290 0,-300 Q110,-290 110,-150Z" fill={fill} w={W} off={OFF} ht="ht-navy" htOpacity={0.5} />
        <Plate d="M-16,-298 L16,-298 L12,-350 L-12,-350Z" fill={fill} w={W * 0.7} off={0} />
        <circle cx={0} cy={-362} r={12} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
        {[-80, -40, 0, 40, 80].map((cx) => (
          <path key={cx} d={`M${cx},-96 L${cx},-144`} stroke={ink.paper} strokeWidth={5} opacity={0.4} />
        ))}
      </g>
      <Plate d={d} fill={fill} w={W} off={OFF} ht="ht-navy" htOpacity={0.55} />
    </g>
  );
};

/** A Regency terrace: stucco/brick house fronts from x0..x1, ground at y, ~520 tall at s=1 (s scales about the ground). */
export const Terrace: React.FC<{ x0: number; x1: number; y: number; seed?: number; s?: number }> = ({ x0, x1, y: yy, seed = 0, s = 1 }) => {
  const n = Math.ceil((x1 - x0) / (260 * s));
  const y = 0;
  return (
    <g transform={`translate(${x0},${yy}) scale(${s}) translate(${-x0},0)`}>
      {Array.from({ length: n }, (_, i) => {
        const hx = x0 + i * 260;
        const stucco = (i + seed) % 3 !== 1;
        const h = 470 + rnd(i, seed + 3) * 80;
        return (
          <g key={i}>
            <Plate d={`M${hx},${y} L${hx + 260},${y} L${hx + 260},${y - h} L${hx},${y - h}Z`} fill={stucco ? ink.paper : ink.brick} w={W} off={OFF} ht={stucco ? "ht-khaki" : "ht-brick"} htOpacity={0.35} />
            <Plate d={`M${hx - 6},${y - h} L${hx + 266},${y - h} L${hx + 266},${y - h - 24} L${hx - 6},${y - h - 24}Z`} fill={ink.navy2} w={W * 0.8} off={0} />
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <g key={`${r}-${c}`}>
                  <rect x={hx + 30 + c * 76} y={y - h + 50 + r * 118} width={46} height={r === 0 ? 86 : 70} fill={ink.navy} stroke={ink.outline} strokeWidth={5} />
                  <path d={`M${hx + 53 + c * 76},${y - h + 50 + r * 118} l0,${r === 0 ? 86 : 70}`} stroke={ink.paper} strokeWidth={3} opacity={0.6} />
                </g>
              )),
            )}
            <Plate d={`M${hx + 96},${y} L${hx + 96},${y - 120} Q${hx + 130},${y - 156} ${hx + 164},${y - 120} L${hx + 164},${y}Z`} fill={i % 2 ? ink.navy : ink.brick} w={W * 0.8} off={OFF} />
            <path d={`M${hx + 10},${y - 140} L${hx + 250},${y - 140}`} stroke={ink.outline} strokeWidth={5} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
              <path key={k} d={`M${hx + 14 + k * 30},${y} l0,-40`} stroke={ink.outline} strokeWidth={4} />
            ))}
            <path d={`M${hx + 6},${y - 40} L${hx + 254},${y - 40}`} stroke={ink.outline} strokeWidth={5} />
          </g>
        );
      })}
    </g>
  );
};

/** Cobbled street from y down to the bottom (x0..x1), with a kerb line. */
export const Cobbles: React.FC<{ x0: number; x1: number; y: number; bottom?: number }> = ({ x0, x1, y, bottom = 1200 }) => (
  <g>
    <Plate d={`M${x0},${y} L${x1},${y} L${x1},${bottom} L${x0},${bottom}Z`} fill={ink.khaki} w={W} off={OFF} ht="ht-navy" htOpacity={0.25} />
    <path d={`M${x0},${y + 40} L${x1},${y + 40}`} stroke={ink.outline} strokeWidth={6} />
    {Array.from({ length: 6 }, (_, r) =>
      Array.from({ length: Math.ceil((x1 - x0) / 90) }, (_, c) => (
        <path key={`${r}-${c}`} d={`M${x0 + c * 90 + (r % 2) * 45},${y + 80 + r * 46} q22,-10 44,0`} stroke={ink.outline} strokeWidth={4} fill="none" opacity={0.35} />
      )),
    )}
  </g>
);

/** A colonnaded City of London bank front (generic), ground centre (x,y), ~1100 wide, ~760 tall at s=1. */
export const BankFacade: React.FC<{ x: number; y: number; s?: number; label?: string }> = ({ x, y, s = 1, label = "BANK" }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Plate d="M-560,0 L560,0 L560,-60 L-560,-60Z" fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.4} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${-560 + i * 20},${-20 * i} L${560 - i * 20},${-20 * i}`} stroke={ink.outline} strokeWidth={4} />
    ))}
    <Plate d="M-500,-60 L500,-60 L500,-520 L-500,-520Z" fill={ink.khaki} w={W} off={OFF} ht="ht-khaki" htOpacity={0.5} />
    <Plate d="M-80,-60 L-80,-280 Q0,-340 80,-280 L80,-60Z" fill={ink.navy} w={W} off={OFF} ht="ht-navy" htOpacity={0.5} />
    {[-420, -300, -180, 180, 300, 420].map((cx) => (
      <g key={cx}>
        <Plate d={`M${cx - 34},-70 L${cx + 34},-70 L${cx + 34},-500 L${cx - 34},-500Z`} fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.25} />
        {[-16, 0, 16].map((fx) => (
          <path key={fx} d={`M${cx + fx},-90 L${cx + fx},-480`} stroke={ink.outline} strokeWidth={3} opacity={0.35} />
        ))}
        <Plate d={`M${cx - 46},-500 L${cx + 46},-500 L${cx + 46},-520 L${cx - 46},-520Z`} fill={ink.paper} w={W * 0.7} off={0} />
      </g>
    ))}
    <Plate d="M-540,-520 L540,-520 L540,-580 L-540,-580Z" fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.3} />
    <text x={0} y={-536} textAnchor="middle" fontFamily={titleFont} fontSize={44} letterSpacing={20} fill={ink.navy}>
      {label}
    </text>
    <Plate d="M-560,-580 L560,-580 L0,-760Z" fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.35} />
    <path d="M-470,-596 L470,-596 L0,-736Z" fill="none" stroke={ink.outline} strokeWidth={4} />
    <circle cx={0} cy={-650} r={38} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
    <text x={0} y={-636} textAnchor="middle" fontFamily={titleFont} fontSize={40} fill={ink.outline}>
      £
    </text>
  </g>
);

/** A grand hall interior wall (Guildhall-like, generic): panelled stone, tall pointed windows, hanging banners. World w×h. */
export const HallWall: React.FC<{ w: number; h: number; floorY: number; t: number }> = ({ w, h, floorY, t }) => {
  const bays = Math.ceil(w / 420);
  return (
    <g>
      <rect x={-60} y={-60} width={w + 120} height={h + 120} fill={ink.navy2} />
      <rect x={-60} y={-60} width={w + 120} height={h + 120} fill="url(#ht-navy)" opacity={0.55} />
      {Array.from({ length: bays }, (_, i) => {
        const bx = i * 420 + 210;
        return (
          <g key={i}>
            {/* stone pier */}
            <Plate d={`M${bx + 170},${floorY} L${bx + 250},${floorY} L${bx + 250},-60 L${bx + 170},-60Z`} fill={ink.khaki} w={W} off={OFF} ht="ht-khaki" htOpacity={0.6} />
            {/* pointed window */}
            <Plate d={`M${bx - 110},${floorY - 360} L${bx - 110},${floorY - 760} Q${bx - 110},${floorY - 900} ${bx},${floorY - 960} Q${bx + 110},${floorY - 900} ${bx + 110},${floorY - 760} L${bx + 110},${floorY - 360}Z`} fill={ink.mustard} w={W} off={OFF} ht="ht-khaki" htOpacity={0.4} />
            <path d={`M${bx},${floorY - 950} L${bx},${floorY - 360} M${bx - 110},${floorY - 560} L${bx + 110},${floorY - 560} M${bx - 110},${floorY - 760} L${bx + 110},${floorY - 760}`} stroke={ink.outline} strokeWidth={6} />
            {/* banner */}
            {i % 2 === 0 && (
              <g transform={`translate(${bx + 210},${floorY - 820}) rotate(${Math.sin(t / 50 + i) * 1.2})`}>
                <Plate d="M-50,0 L50,0 L50,220 L0,190 L-50,220Z" fill={i % 4 ? ink.navy : ink.brick} w={W * 0.8} off={OFF} ht={i % 4 ? "ht-navy" : "ht-brick"} htOpacity={0.4} />
                <circle cx={0} cy={80} r={26} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
              </g>
            )}
          </g>
        );
      })}
      {/* wainscot */}
      <Plate d={`M-60,${floorY - 300} L${w + 60},${floorY - 300} L${w + 60},${floorY} L-60,${floorY}Z`} fill={ink.brick} w={W} off={OFF} ht="ht-brick" htOpacity={0.45} />
      {Array.from({ length: Math.ceil(w / 160) + 1 }, (_, i) => (
        <rect key={i} x={i * 160 - 40} y={floorY - 270} width={120} height={230} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.45} />
      ))}
      <Plate d={`M-60,${floorY} L${w + 60},${floorY} L${w + 60},${h + 60} L-60,${h + 60}Z`} fill={ink.navy} w={W} off={OFF} ht="ht-navy" htOpacity={0.6} />
    </g>
  );
};

/** A big poster-type headline strip (paper banner with brick lettering) centred at (x,y), unrolling with p. */
export const HallBanner: React.FC<{ x: number; y: number; text: string; p: number; size?: number }> = ({ x, y, text, p, size = 46 }) => {
  if (p <= 0) return null;
  const w = text.length * size * 0.6 + 120;
  return (
    <g transform={`translate(${x},${y}) scale(${p},1)`}>
      <Plate d={`M${-w / 2},${-size} L${w / 2},${-size} L${w / 2 - 30},0 L${w / 2},${size} L${-w / 2},${size} L${-w / 2 + 30},0Z`} fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.3} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={5} fill={ink.brick}>
        {text}
      </text>
    </g>
  );
};

/** Edinburgh on the skyline: the castle on its crag, ground centre (x,y). */
export const EdinburghSkyline: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <Plate d="M-520,0 Q-420,-60 -300,-150 Q-180,-250 -40,-260 L120,-250 Q260,-200 380,-80 Q450,-30 520,0Z" fill={ink.khaki} w={7} off={3.5} ht="ht-khaki" htOpacity={0.6} />
    <Plate
      d="M-200,-250 L-200,-330 L-170,-330 L-170,-310 L-140,-310 L-140,-330 L-110,-330 L-110,-300 L40,-300 L40,-380 L70,-380 L70,-360 L100,-360 L100,-380 L130,-380 L130,-260 L-200,-250Z"
      fill={ink.navy2}
      w={7}
      off={3.5}
      ht="ht-navy"
      htOpacity={0.5}
    />
    <path d="M85,-380 L85,-440" stroke={ink.outline} strokeWidth={6} />
    <path d="M85,-440 L130,-428 L85,-416Z" fill={ink.brick} stroke={ink.outline} strokeWidth={4} />
  </g>
);
