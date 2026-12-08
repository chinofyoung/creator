import React from "react";
import { ink } from "../palette";
import { fmt, offFor, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";
import { Cathedral, CathedralProps, gothicArch } from "./Cathedral";

export { Cathedral, gothicArch };
export type { CathedralProps };

/**
 * Strasbourg, 1518: half-timbered houses, the cathedral (Cathedral.tsx), the dance stage and the hill chapel.
 * All props: x,y = base centre on the ground; scale 1 matches the Ep 3 figures at scale 1
 * (a Dancer at scale 1 fits the TimberHouse door).
 */

// ---- TimberHouse ------------------------------------------------------------------------

export type TimberHouseProps = {
  x: number;
  y: number;
  /** 1 = about 900 px tall and 480 px wide (door 280 px: a scale-1 Dancer fits). */
  scale?: number;
  /** 0 = paper plaster, 1 = mustard plaster, 2 = khaki plaster (also varies the window layout). Default 0. */
  variant?: 0 | 1 | 2;
  /** 0..1 swings the street door open (hinged on its left edge). Default 0. */
  door?: number;
  /** Mirror the house (door on the right). Default false. */
  flip?: boolean;
};

/** The house's door opening, in house-local units, for placing a figure in the doorway. */
export const HOUSE_DOOR = { x: -80, width: 124, height: 280 };

const PLASTER = [ink.paper, ink.mustard, ink.khaki];

const Window: React.FC<{ cx: number; cy: number; ww: number; wh: number; w: number; off: number; shutters?: boolean; lod: boolean }> = ({
  cx,
  cy,
  ww,
  wh,
  w,
  off,
  shutters = true,
  lod,
}) => (
  <g>
    {shutters && (
      <>
        <Plate d={`M${cx - ww / 2 - 30},${cy - wh / 2} L${cx - ww / 2},${cy - wh / 2} L${cx - ww / 2},${cy + wh / 2} L${cx - ww / 2 - 30},${cy + wh / 2}Z`} fill={ink.brick} w={w * 0.8} off={off * 0.5} />
        <Plate d={`M${cx + ww / 2},${cy - wh / 2} L${cx + ww / 2 + 30},${cy - wh / 2} L${cx + ww / 2 + 30},${cy + wh / 2} L${cx + ww / 2},${cy + wh / 2}Z`} fill={ink.brick} w={w * 0.8} off={off * 0.5} />
        {!lod && <path d={`M${cx - ww / 2 - 26},${cy - wh / 4} l22,0 M${cx - ww / 2 - 26},${cy + wh / 4} l22,0 M${cx + ww / 2 + 4},${cy - wh / 4} l22,0 M${cx + ww / 2 + 4},${cy + wh / 4} l22,0`} stroke={ink.outline} strokeWidth={w * 0.4} />}
      </>
    )}
    <Plate d={`M${cx - ww / 2},${cy - wh / 2} L${cx + ww / 2},${cy - wh / 2} L${cx + ww / 2},${cy + wh / 2} L${cx - ww / 2},${cy + wh / 2}Z`} fill={ink.navy2} w={w} off={off * 0.5} ht="ht-navy" htOpacity={0.5} />
    <path d={`M${cx},${cy - wh / 2} L${cx},${cy + wh / 2} M${cx - ww / 2},${cy} L${cx + ww / 2},${cy}`} stroke={ink.outline} strokeWidth={w * 0.7} />
    {!lod && <path d={`M${cx - ww / 2 + 6},${cy - wh / 2 + 8} l10,0 M${cx + 6},${cy - wh / 2 + 8} l10,0`} stroke={ink.paper} strokeWidth={2.4} opacity={0.6} />}
  </g>
);

/** A jettied, half-timbered Alsatian house with a steep street-facing gable and a door that swings open. */
export const TimberHouse: React.FC<TimberHouseProps> = ({ x, y, scale = 1, variant = 0, door = 0, flip = false }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.3;
  const id = useFigureId("house");
  const plaster = PLASTER[variant];
  const T = ink.outline; // timber
  const beam = (d: string, k = 1) => <path d={d} stroke={T} strokeWidth={14 * k} strokeLinecap="square" fill="none" />;
  const open = Math.min(1, Math.max(0, door));
  const dx0 = HOUSE_DOOR.x - HOUSE_DOOR.width / 2;
  const dw = HOUSE_DOOR.width;
  const dh = HOUSE_DOOR.height;
  const doorArch = `M${dx0},0 L${dx0},${-dh + 40} Q${dx0},${-dh} ${dx0 + dw / 2},${-dh} Q${dx0 + dw},${-dh} ${dx0 + dw},${-dh + 40} L${dx0 + dw},0Z`;
  const panelW = dw * Math.cos((open * Math.PI) / 2.2);
  const ground = "M-200,0 L-200,-330 L200,-330 L200,0Z";
  const upper = "M-224,-330 L-224,-600 L224,-600 L224,-330Z";
  const gable = "M-210,-600 L0,-910 L210,-600Z";

  return (
    <g transform={`translate(${x},${y}) scale(${scale * (flip ? -1 : 1)},${scale})`}>
      {/* roof slopes behind the gable */}
      <Plate d="M-252,-588 L0,-948 L252,-588 L224,-588 L0,-904 L-224,-588Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.5} />
      {/* ground floor */}
      <Plate d={ground} fill={plaster} w={w} off={off} ht={variant === 0 ? undefined : "ht-khaki"} htOpacity={0.25} />
      <defs>
        <clipPath id={`${id}-g`}>
          <path d={ground} />
        </clipPath>
        <clipPath id={`${id}-u`}>
          <path d={upper} />
        </clipPath>
        <clipPath id={`${id}-t`}>
          <path d={gable} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-g)`}>
        {beam("M-200,-330 L-200,0 M200,-330 L200,0 M-200,-326 L200,-326")}
        {beam(variant === 1 ? "M60,-320 L190,-130" : "M200,-320 L60,-130", 0.8)}
        <rect x={110} y={-340} width={100} height={340} fill="url(#ht-navy)" opacity={0.25} />
      </g>
      <Window cx={variant === 1 ? 120 : 110} cy={-190} ww={variant === 2 ? 96 : 80} wh={96} w={w} off={off} lod={lod} shutters={variant !== 2} />
      {/* doorway: dark interior, then the swinging door */}
      <path d={doorArch} fill={ink.outline} />
      {!lod && open > 0.05 && <path d={doorArch} fill="url(#ht-navy)" opacity={0.6} />}
      {panelW > 2 && (
        <g transform={`translate(${dx0},0) scale(${fmt(panelW / dw)},1) translate(${-dx0},0)`}>
          <Plate d={doorArch} fill={ink.navy2} w={w} off={off * 0.5} />
          {!lod && [1, 2, 3].map((i) => <path key={i} d={`M${dx0 + (dw * i) / 4},${-dh + 14} L${dx0 + (dw * i) / 4},0`} stroke={T} strokeWidth={w * 0.5} />)}
          <path d={`M${dx0 + 6},${-dh + 60} l50,0 M${dx0 + 6},-60 l50,0`} stroke={ink.mustard} strokeWidth={7} strokeLinecap="round" />
          <circle cx={dx0 + dw - 18} cy={-130} r={6} fill={ink.mustard} stroke={T} strokeWidth={w * 0.4} />
        </g>
      )}
      <path d={doorArch} fill="none" stroke={T} strokeWidth={w * 1.6} />
      {/* step */}
      <Plate d={`M${dx0 - 14},0 L${dx0 + dw + 14},0 L${dx0 + dw + 14},-10 L${dx0 - 14},-10Z`} fill={ink.khaki} w={w * 0.7} off={off * 0.4} />

      {/* jettied upper floor */}
      <Plate d={upper} fill={plaster} w={w} off={off} ht={variant === 0 ? undefined : "ht-khaki"} htOpacity={0.25} />
      <g clipPath={`url(#${id}-u)`}>
        {beam("M-224,-334 L224,-334 M-224,-596 L224,-596 M-224,-466 L224,-466", 1)}
        {beam("M-218,-330 L-218,-600 M-74,-330 L-74,-600 M74,-330 L74,-600 M218,-330 L218,-600")}
        {/* braces: the "Mann" figure in the outer bays */}
        {beam("M-218,-334 L-150,-466 M-74,-334 L-142,-466 M218,-334 L150,-466 M74,-334 L142,-466", 0.8)}
        <rect x={140} y={-610} width={100} height={290} fill="url(#ht-navy)" opacity={0.25} />
      </g>
      <Window cx={-146} cy={-534} ww={70} wh={70} w={w} off={off} lod={lod} shutters={false} />
      <Window cx={0} cy={-470} ww={84} wh={110} w={w} off={off} lod={lod} shutters={variant !== 1} />
      <Window cx={146} cy={-534} ww={70} wh={70} w={w} off={off} lod={lod} shutters={false} />
      {/* jetty beam ends */}
      {!lod && [-210, -150, -90, -30, 30, 90, 150, 210].map((bx) => <rect key={bx} x={bx - 7} y={-344} width={14} height={14} fill={T} />)}

      {/* street gable */}
      <Plate d={gable} fill={plaster} w={w} off={off} />
      <g clipPath={`url(#${id}-t)`}>
        {beam("M-210,-604 L210,-604 M-150,-720 L150,-720 M0,-910 L0,-600", 0.9)}
        {beam("M-150,-604 L-60,-720 M150,-604 L60,-720 M-70,-724 L0,-820 M70,-724 L0,-820", 0.7)}
        <rect x={60} y={-920} width={160} height={330} fill="url(#ht-navy)" opacity={0.25} />
      </g>
      <Window cx={0} cy={-664} ww={58} wh={64} w={w} off={off} lod={lod} shutters={false} />
      {/* roof edge boards over the gable */}
      <path d="M-240,-590 L0,-932 L240,-590" stroke={T} strokeWidth={w * 1.2} fill="none" strokeLinejoin="round" />
    </g>
  );
};

// ---- Stage ------------------------------------------------------------------------------

export type StageProps = {
  x: number;
  y: number;
  /** 1 = a 640 px wide platform, deck at STAGE_TOP (120 px up), bunting poles 430 px tall. */
  scale?: number;
};

/** Height of the stage deck above its base at scale 1: stand performers at y - STAGE_TOP * scale. */
export const STAGE_TOP = 120;

/** The wooden dance stage the town council built, with a bunting line. */
export const Stage: React.FC<StageProps> = ({ x, y, scale = 1 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.3;
  const id = useFigureId("stage");
  const front = `M-320,0 L-320,${-STAGE_TOP} L320,${-STAGE_TOP} L320,0Z`;
  const flags = Array.from({ length: 11 }).map((_, i) => {
    const t = (i + 0.5) / 11;
    const fx = -300 + 600 * t;
    const fy = -420 + 70 * 4 * t * (1 - t);
    return { fx, fy, c: [ink.brick, ink.mustard, ink.navy2][i % 3] };
  });
  return (
    <g transform={`translate(${x},${y}) scale(${scale},${scale})`}>
      {/* poles and bunting */}
      {[-304, 304].map((px) => (
        <Plate key={px} d={`M${px - 7},${-STAGE_TOP} L${px - 7},-430 L${px + 7},-430 L${px + 7},${-STAGE_TOP}Z`} fill={ink.khaki} w={w * 0.8} off={off * 0.5} />
      ))}
      <path d="M-300,-420 Q0,-280 300,-420" stroke={ink.outline} strokeWidth={w * 0.6} fill="none" />
      {flags.map(({ fx, fy, c }, i) => (
        <Plate key={i} d={`M${fmt(fx - 20)},${fmt(fy - 2)} L${fmt(fx + 20)},${fmt(fy - 2)} L${fmt(fx)},${fmt(fy + 40)}Z`} fill={c} w={w * 0.6} off={off * 0.4} />
      ))}
      {/* deck */}
      <Plate d={`M-334,${-STAGE_TOP - 16} L334,${-STAGE_TOP - 16} L334,${-STAGE_TOP + 4} L-334,${-STAGE_TOP + 4}Z`} fill={ink.mustard} w={w} off={off * 0.5} ht="ht-mustard" htOpacity={0.4} />
      <Plate d={front} fill={ink.khaki} w={w} off={off} />
      <defs>
        <clipPath id={`${id}-f`}>
          <path d={front} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-f)`}>
        {!lod && Array.from({ length: 15 }).map((_, i) => <path key={i} d={`M${-320 + i * 44},${-STAGE_TOP} L${-320 + i * 44},0`} stroke={ink.outline} strokeWidth={w * 0.5} />)}
        <rect x={200} y={-STAGE_TOP} width={140} height={STAGE_TOP} fill="url(#ht-navy)" opacity={0.35} />
        <path d={`M-320,${-STAGE_TOP + 8} L320,${-STAGE_TOP + 8}`} stroke={ink.outline} strokeWidth={w * 0.8} />
      </g>
      {/* corner posts and cross-brace */}
      {[-320, 0, 320].map((px) => (
        <Plate key={px} d={`M${px - 12},0 L${px - 12},${-STAGE_TOP} L${px + 12},${-STAGE_TOP} L${px + 12},0Z`} fill={ink.outline} w={w * 0.5} off={0} />
      ))}
      {/* steps up the right side */}
      {[0, 1, 2].map((i) => (
        <Plate key={i} d={`M332,${-i * 40} L${396 - i * 20},${-i * 40} L${396 - i * 20},${-(i + 1) * 40} L332,${-(i + 1) * 40}Z`} fill={ink.mustard} w={w * 0.8} off={off * 0.4} />
      ))}
    </g>
  );
};

// ---- HillChapel -------------------------------------------------------------------------

export type HillChapelProps = {
  x: number;
  y: number;
  /** 1 = a 500 px wide hilltop with a 300 px tall chapel. */
  scale?: number;
};

/** The small whitewashed shrine on the hilltop the dancers were sent to, with its bell-cote. */
export const HillChapel: React.FC<HillChapelProps> = ({ x, y, scale = 1 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.3;
  const base = -60;
  return (
    <g transform={`translate(${x},${y}) scale(${scale},${scale})`}>
      {/* hilltop */}
      <Plate d={`M-260,0 Q-190,${base} -110,${base} L110,${base} Q190,${base} 260,0Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.6} />
      {!lod && <path d={`M-40,${base + 2} Q-30,-20 -90,0`} stroke={ink.paper} strokeWidth={6} strokeDasharray="10 10" fill="none" />}
      {/* nave */}
      <Plate d={`M-100,${base} L-100,${base - 140} L100,${base - 140} L100,${base}Z`} fill={ink.paper} w={w} off={off} />
      <rect x={50} y={base - 140} width={50} height={140} fill="url(#ht-navy)" opacity={0.3} />
      {/* roof and front gable */}
      <Plate d={`M-122,${base - 132} L0,${base - 250} L122,${base - 132}Z`} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
      <Plate d={`M-92,${base - 140} L0,${base - 224} L92,${base - 140}Z`} fill={ink.paper} w={w * 0.8} off={off * 0.5} />
      <circle cx={0} cy={base - 172} r={14} fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.6} />
      {/* bell-cote with bell and cross */}
      <Plate d={`M-22,${base - 236} L-22,${base - 296} L22,${base - 296} L22,${base - 236}Z`} fill={ink.paper} w={w * 0.8} off={off * 0.5} />
      <path d={gothicArch(-12, 12, base - 242, base - 274, base - 290)} fill={ink.outline} />
      <path d={`M-9,${base - 248} Q-9,${base - 276} 0,${base - 276} Q9,${base - 276} 9,${base - 248}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} />
      <Plate d={`M-30,${base - 294} L0,${base - 318} L30,${base - 294}Z`} fill={ink.brick} w={w * 0.7} off={off * 0.4} />
      <path d={`M0,${base - 318} L0,${base - 352} M-11,${base - 340} L11,${base - 340}`} stroke={ink.outline} strokeWidth={w * 1.1} strokeLinecap="round" />
      {/* door and windows */}
      <path d={gothicArch(-30, 30, base, base - 70, base - 104)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.8} />
      {[-66, 66].map((wx) => (
        <path key={wx} d={gothicArch(wx - 10, wx + 10, base - 70, base - 104, base - 120)} fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.6} />
      ))}
    </g>
  );
};
