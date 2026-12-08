import React from "react";
import { ink } from "../palette";
import { fmt, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";

/**
 * Ep 10: the Palace of Westminster seen from across the Thames (poster silhouette), and the Commons chamber interior.
 * Built on shared.tsx; nothing here is used by Ep 1–9.
 */

const K = ink.outline;

const useInk = (scale: number) => {
  const screen = useScreenScale(scale);
  return { w: strokeFor(screen, Math.abs(scale)), off: offFor(screen, Math.abs(scale)), lod: screen < 0.35 };
};

// ===================================================================================== Westminster

export type WestminsterProps = {
  /** Centre of the base (the riverside terrace line, where the building meets the water). */
  x: number;
  y: number;
  /** 1 ≈ 900 px wide; the clock tower stands ≈ 610 px tall, the Victoria Tower ≈ 520. */
  scale?: number;
};

/** Facade width in local units (x from WM_LEFT to WM_RIGHT). */
export const WM_LEFT = -460;
export const WM_RIGHT = 440;
/** Riverside windows of the main facade, local units (facing the viewer): aim stink ribbons that curl in here. */
export const WESTMINSTER_WINDOWS: Pt[] = [
  [-300, -96],
  [-140, -96],
  [40, -96],
  [200, -96],
];
/** Centre of the clock face, local units. */
export const WM_CLOCK: Pt = [370, -420];

/** The Palace of Westminster: Victoria Tower (left), the long Gothic river front, the central spire, and the clock tower (right). */
export const Westminster: React.FC<WestminsterProps> = ({ x, y, scale = 1 }) => {
  const { w, off, lod } = useInk(scale);
  const body = ink.navy2;
  const roof = ink.navy;
  const lit = ink.mustard;
  // the facade's buttress pinnacles, every 40 units
  const pins: number[] = [];
  for (let px = -340; px <= 300; px += 40) pins.push(px);
  const winRow = (yTop: number, h: number) =>
    pins.slice(0, -1).filter((px) => !(px >= -240 && px < -160) && !(px >= 110 && px < 190)).map((px) => (
      <path key={`${px}-${yTop}`} d={`M${px + 14},${yTop + h} L${px + 14},${yTop + 6} Q${px + 20},${yTop - 2} ${px + 26},${yTop + 6} L${px + 26},${yTop + h} Z`} fill={lit} stroke={K} strokeWidth={w * 0.35} />
    ));
  // tower helper: a pinnacled square tower
  const pinnacle = (cx: number, base: number, h: number, wd = 10) => (
    <Plate key={`${cx}-${base}`} d={`M${cx - wd / 2},${base} L${cx - wd / 2},${base - h * 0.55} L${cx},${base - h} L${cx + wd / 2},${base - h * 0.55} L${cx + wd / 2},${base} Z`} fill={body} w={w * 0.6} off={off * 0.4} />
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* ---- the central spire (behind the facade) */}
      <Plate d="M-62,-150 L-62,-300 L-18,-300 L-18,-150 Z" fill={body} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
      <Plate d="M-70,-300 L-10,-300 L-40,-418 Z" fill={roof} w={w} off={off} />
      {pinnacle(-66, -300, 40, 9)}
      {pinnacle(-14, -300, 40, 9)}
      {!lod && <path d="M-50,-280 L-50,-230 M-30,-280 L-30,-230" stroke={lit} strokeWidth={w * 0.9} />}

      {/* ---- main river front with its roof */}
      <Plate d="M-360,-150 L-340,-176 L300,-176 L318,-150 Z" fill={roof} w={w} off={off} />
      <Plate d="M-360,0 L-360,-150 L320,-150 L320,0 Z" fill={body} w={w} off={off} ht="ht-navy" htOpacity={0.45} />
      {/* two taller pavilions break the line */}
      {[-230, 120].map((px) => (
        <g key={px}>
          <Plate d={`M${px},0 L${px},-196 L${px + 70},-196 L${px + 70},0 Z`} fill={body} w={w} off={off} ht="ht-navy" htOpacity={0.45} />
          <Plate d={`M${px - 4},-196 L${px + 35},-250 L${px + 74},-196 Z`} fill={roof} w={w} off={off} />
          {pinnacle(px + 2, -196, 34, 8)}
          {pinnacle(px + 68, -196, 34, 8)}
          {!lod && <path d={`M${px + 22},-120 L${px + 22},-176 Q${px + 35},-190 ${px + 48},-176 L${px + 48},-120 Z`} fill={lit} stroke={K} strokeWidth={w * 0.4} />}
        </g>
      ))}
      {/* buttress pinnacles along the roofline */}
      {pins.filter((px) => !(px > -236 && px < -156) && !(px > 114 && px < 194)).map((px) => pinnacle(px, -150, 44, 9))}
      {/* two rows of tall Gothic windows */}
      {!lod && winRow(-128, 40)}
      {!lod && winRow(-70, 40)}
      {lod && <path d="M-350,-100 L310,-100 M-350,-48 L310,-48" stroke={lit} strokeWidth={w * 1.4} strokeDasharray={`${w * 1.4} ${w * 2}`} />}
      {/* string course */}
      <path d="M-360,-80 L320,-80 M-360,-20 L320,-20" stroke={K} strokeWidth={w * 0.5} opacity={0.7} />

      {/* ---- the Victoria Tower (left) */}
      <Plate d="M-460,0 L-460,-450 L-350,-450 L-350,0 Z" fill={body} w={w} off={off} ht="ht-navy" htOpacity={0.5} />
      <Plate d="M-466,-450 L-344,-450 L-344,-470 L-466,-470 Z" fill={roof} w={w} off={off} />
      {[-462, -440, -420, -400, -380, -360].map((cx) => (
        <path key={cx} d={`M${cx},-470 L${cx},-480 L${cx + 10},-480 L${cx + 10},-470 Z`} fill={roof} stroke={K} strokeWidth={w * 0.4} />
      ))}
      {pinnacle(-462, -470, 60, 14)}
      {pinnacle(-348, -470, 60, 14)}
      {/* flagpole and a small brick flag */}
      <path d="M-405,-480 L-405,-560" stroke={K} strokeWidth={w * 0.7} />
      <Plate d="M-405,-558 L-366,-552 L-405,-534 Z" fill={ink.brick} w={w * 0.5} off={off * 0.3} />
      {!lod && [-430, -380].map((cx) => <path key={cx} d={`M${cx - 8},-150 L${cx - 8},-380 Q${cx},-394 ${cx + 8},-380 L${cx + 8},-150 Z`} fill={lit} stroke={K} strokeWidth={w * 0.4} />)}
      {!lod && <path d="M-424,-60 L-424,-118 Q-405,-140 -386,-118 L-386,-60 Z" fill={roof} stroke={K} strokeWidth={w * 0.5} />}

      {/* ---- the clock tower (right) */}
      <Plate d="M336,0 L336,-380 L404,-380 L404,0 Z" fill={body} w={w} off={off} ht="ht-navy" htOpacity={0.5} />
      {!lod && <path d="M352,-40 L352,-360 M370,-40 L370,-360 M388,-40 L388,-360" stroke={K} strokeWidth={w * 0.35} opacity={0.45} />}
      {/* clock stage, slightly wider */}
      <Plate d="M326,-376 L414,-376 L414,-466 L326,-466 Z" fill={body} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
      <circle cx={WM_CLOCK[0]} cy={WM_CLOCK[1]} r={36} fill={lit} stroke={K} strokeWidth={w * 0.8} />
      <circle cx={WM_CLOCK[0]} cy={WM_CLOCK[1]} r={27} fill={ink.paper} stroke={K} strokeWidth={w * 0.5} />
      {!lod && Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return <path key={i} d={`M${fmt(370 + Math.sin(a) * 22)},${fmt(-420 - Math.cos(a) * 22)} L${fmt(370 + Math.sin(a) * 26)},${fmt(-420 - Math.cos(a) * 26)}`} stroke={K} strokeWidth={w * 0.35} />;
      })}
      <path d="M370,-420 L370,-438 M370,-420 L382,-414" stroke={K} strokeWidth={w * 0.6} strokeLinecap="round" />
      {/* belfry with arched openings */}
      <Plate d="M332,-466 L408,-466 L408,-504 L332,-504 Z" fill={body} w={w} off={off} />
      {[346, 364, 382].map((bx) => (
        <path key={bx} d={`M${bx},-472 L${bx},-490 Q${bx + 6},-498 ${bx + 12},-490 L${bx + 12},-472 Z`} fill={K} />
      ))}
      {/* the steep spire roof with corner pinnacles and a lantern */}
      <Plate d="M326,-504 L414,-504 L392,-560 L348,-560 Z" fill={roof} w={w} off={off} />
      <Plate d="M356,-560 L384,-560 L384,-580 L356,-580 Z" fill={body} w={w * 0.8} off={off * 0.5} />
      <Plate d="M352,-580 L388,-580 L370,-616 Z" fill={roof} w={w * 0.8} off={off * 0.5} />
      <path d="M370,-616 L370,-632" stroke={K} strokeWidth={w * 0.6} />
      {pinnacle(330, -504, 34, 9)}
      {pinnacle(410, -504, 34, 9)}

      {/* ---- riverside terrace */}
      <Plate d="M-472,0 L452,0 L452,-14 L-472,-14 Z" fill={ink.khaki} w={w} off={off * 0.6} ht="ht-khaki" htOpacity={0.5} />
    </g>
  );
};

// ===================================================================================== Chamber

export type ChamberProps = {
  /** Bottom centre of the scene (the floor's front edge). */
  x: number;
  y: number;
  /** Width in px; the room is drawn 0.95 × width tall, above y. */
  width: number;
};

/** Height of the chamber as a fraction of its width. */
export const CHAMBER_H = 0.95;
/** Bench rows the MPs stand on, as fractions: [x, y] of width from the bottom centre (y negative = up). Left side then right. */
export const CHAMBER_BENCHES: Pt[] = [
  [-0.36, -0.08],
  [-0.3, -0.2],
  [0.36, -0.08],
  [0.3, -0.2],
];

/**
 * The House of Commons: brick-panelled back wall with tall mustard Gothic windows, the Speaker's canopied chair in the
 * middle, tiers of khaki ("green") benches down both sides, the Table of the House and the red floor lines.
 */
export const Chamber: React.FC<ChamberProps> = ({ x, y, width }) => {
  const s = width / 1000;
  const { w, off, lod } = useInk(s);
  const id = useFigureId("chamber");
  const H = 950;
  const back = -560; // floor/back-wall junction
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <clipPath id={id}>
          <rect x={-500} y={-H} width={1000} height={H} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        {/* back wall panelling */}
        <rect x={-500} y={-H} width={1000} height={H} fill={ink.brick} />
        <rect x={-500} y={-H} width={1000} height={H} fill="url(#ht-navy)" opacity={0.55} />
        {/* tall Gothic windows */}
        {[-390, -230, 150, 310].map((wx) => (
          <g key={wx}>
            <Plate d={`M${wx},${back - 80} L${wx},${-H + 150} Q${wx + 40},${-H + 70} ${wx + 80},${-H + 150} L${wx + 80},${back - 80} Z`} fill={ink.mustard} w={w} off={off} ht="ht-mustard" htOpacity={0.5} />
            {!lod && <path d={`M${wx + 40},${back - 80} L${wx + 40},${-H + 100} M${wx},${back - 170} L${wx + 80},${back - 170} M${wx},${-H + 250} L${wx + 80},${-H + 250}`} stroke={K} strokeWidth={w * 0.6} />}
          </g>
        ))}
        {/* panel ribs */}
        {!lod && [-460, -310, -150, 110, 270, 430].map((px) => <path key={px} d={`M${px},${back} L${px},${-H}`} stroke={K} strokeWidth={w * 0.4} opacity={0.5} />)}
        {/* ceiling: a dark timbered band with ribs and a hanging lantern, so the room reads as an interior */}
        <Plate d={`M-500,${-H} L500,${-H} L500,${-H + 70} Q0,${-H + 100} -500,${-H + 70} Z`} fill={ink.navy} w={w} off={off * 0.6} ht="ht-navy" htOpacity={0.5} />
        {!lod && [-400, -260, -130, 0, 130, 260, 400].map((cx) => <path key={cx} d={`M${cx},${-H} L${cx * 0.92},${-H + 80}`} stroke={ink.mustard} strokeWidth={w * 0.5} opacity={0.7} />)}
        <path d={`M0,${-H + 90} L0,${-H + 130}`} stroke={K} strokeWidth={w * 0.6} />
        <Plate d={`M-16,${-H + 130} L16,${-H + 130} L10,${-H + 160} L-10,${-H + 160} Z`} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
        {/* side walls angling in, so the bench tiers sit inside a room */}
        <path d={`M-500,${-H + 60} L-380,${back} M500,${-H + 60} L380,${back}`} stroke={K} strokeWidth={w * 0.6} opacity={0.55} />
        {/* gallery rail */}
        <Plate d={`M-500,${back - 40} L500,${back - 40} L500,${back - 70} L-500,${back - 70} Z`} fill={ink.navy} w={w} off={off * 0.6} />
        {/* Speaker's chair with its tall canopy */}
        <Plate d={`M-70,${back} L-70,${back - 150} L70,${back - 150} L70,${back} Z`} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.5} />
        <Plate d={`M-44,${back - 20} L-44,${back - 120} L44,${back - 120} L44,${back - 20} Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.5} ht="ht-khaki" htOpacity={0.5} />
        <Plate d={`M-84,${back - 150} L84,${back - 150} L60,${back - 230} L0,${back - 330} L-60,${back - 230} Z`} fill={ink.navy} w={w} off={off} />
        {pinnacleSmall(-76, back - 150, w, off)}
        {pinnacleSmall(76, back - 150, w, off)}
        {/* floor */}
        <path d={`M-500,${back} L500,${back} L500,0 L-500,0 Z`} fill={ink.navy2} />
        <path d={`M-500,${back} L500,${back} L500,0 L-500,0 Z`} fill="url(#ht-navy)" opacity={0.5} />
        {/* the red lines on the carpet, converging to the Speaker */}
        <path d={`M-150,0 L-60,${back} M150,0 L60,${back}`} stroke={ink.brick} strokeWidth={w * 1.4} />
        {/* Table of the House */}
        <Plate d={`M-70,${back + 150} L70,${back + 150} L90,${back + 230} L-90,${back + 230} Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.5} />
        <Plate d={`M-90,${back + 230} L90,${back + 230} L90,${back + 262} L-90,${back + 262} Z`} fill={ink.navy} w={w} off={off * 0.5} />
        {/* the mace on the table */}
        <path d={`M-50,${back + 190} L46,${back + 186}`} stroke={ink.mustard} strokeWidth={w * 1.6} strokeLinecap="round" />
        <circle cx={52} cy={back + 186} r={12} fill={ink.mustard} stroke={K} strokeWidth={w * 0.6} />
        {/* tiers of benches down both sides, in perspective toward the Speaker */}
        {[-1, 1].map((side) =>
          [0, 1, 2, 3].map((i) => {
            const yb = -60 - i * 120;
            const inner = 180 + i * 30;
            const outer = 520;
            const sx = (v: number) => side * v;
            const seat = `M${sx(inner)},${yb} L${sx(outer)},${yb + 30} L${sx(outer)},${yb - 6} L${sx(inner)},${yb - 30} Z`;
            const backrest = `M${sx(inner + 8)},${yb - 30} L${sx(outer)},${yb - 6} L${sx(outer)},${yb - 70} L${sx(inner + 8)},${yb - 80} Z`;
            const riser = `M${sx(inner)},${yb} L${sx(outer)},${yb + 30} L${sx(outer)},${yb + 80} L${sx(inner)},${yb + 50} Z`;
            return (
              <g key={`${side}-${i}`}>
                <Plate d={riser} fill={ink.navy} w={w} off={off * 0.6} />
                <Plate d={backrest} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.6} />
                <Plate d={seat} fill={ink.khaki} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
              </g>
            );
          }),
        )}
      </g>
      <rect x={-500} y={-H} width={1000} height={H} fill="none" stroke={K} strokeWidth={w} />
    </g>
  );
};

const pinnacleSmall = (cx: number, base: number, w: number, off: number) => (
  <Plate d={`M${cx - 7},${base} L${cx - 7},${base - 50} L${cx},${base - 80} L${cx + 7},${base - 50} L${cx + 7},${base} Z`} fill={ink.navy} w={w * 0.6} off={off * 0.4} />
);
