import React from "react";
import { clamp01 } from "../anim";
import { D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { ArmchairBack, StaticNoise, TV_SCREEN, TvSet } from "./intrusion-shapes";

const S = TV_SCREEN;
const frameSeed = (base: number, drift: number) => base + Math.floor(drift * 24);

/** A dark room: wall, floor line and a soft screen-glow halo at (gx, gy). glow 0..1. */
const DarkRoom: React.FC<{ id: (n: string) => string; floor: number; gx: number; gy: number; glow?: number; r?: number }> = ({ id, floor, gx, gy, glow = 1, r = 360 }) => (
  <g>
    <defs>
      <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor={D4} stopOpacity={0.75} />
        <stop offset="1" stopColor={D4} stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={800} height={620} fill={D0} />
    <rect y={floor} width={800} height={620 - floor} fill={D1} />
    <circle cx={gx} cy={gy} r={r} fill={`url(#${id("halo")})`} opacity={0.55 * glow} />
    <ellipse cx={gx} cy={floor + 40} rx={r * 0.8} ry={50} fill={`url(#${id("halo")})`} opacity={0.6 * glow} />
    <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.8} color={D0} opacity={0.4} />
  </g>
);

/** Low wooden TV table, top centred on (0,0), 340 wide. */
const TvTable: React.FC = () => (
  <g fill={D0}>
    <rect x={-180} y={0} width={360} height={18} />
    <rect x={-166} y={18} width={14} height={90} />
    <rect x={152} y={18} width={14} height={90} />
    <rect x={-166} y={70} width={332} height={8} />
  </g>
);

/**
 * Beat 1 hook: an old CRT television glowing with snow in a dark room, rabbit ears up, on a low table.
 * drift 0..1 re-rolls the static (a new speckle frame every 1/24).
 */
export const CrtStatic: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("intcrt");
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <DarkRoom id={id} floor={490} gx={360} gy={320} />
      <g transform="translate(400,490)">
        <TvTable />
      </g>
      <g transform="translate(400,342) scale(0.98)">
        <TvSet id={id("tv")}>
          <StaticNoise x={S.x} y={S.y} w={S.w} h={S.h} seed={frameSeed(801, drift)} />
        </TvSet>
      </g>
    </svg>
  );
};

/** Studio picture on the tube: backdrop panels, an empty anchor desk and an empty chair. */
const EmptyNewsDesk: React.FC = () => (
  <g>
    <rect x={S.x} y={S.y} width={S.w} height={S.h} fill={D4} />
    <g fill={D3}>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={S.x + 8 + i * 58} y={S.y + 14} width={50} height={110} />
      ))}
    </g>
    <rect x={S.x + 66} y={S.y + 30} width={100} height={64} fill={D5} />
    <rect x={S.x + 66} y={S.y + 30} width={100} height={64} fill="none" stroke={D2} strokeWidth={3} />
    {/* empty chair back above the desk */}
    <path d={`M${S.x + 86},${S.y + 128} L${S.x + 88},${S.y + 92} Q${S.x + 116},${S.y + 82} ${S.x + 144},${S.y + 92} L${S.x + 146},${S.y + 128} Z`} fill={D1} />
    {/* the desk, front panel and lit top edge */}
    <path d={`M${S.x - 6},${S.y + 124} L${S.x + S.w + 6},${S.y + 124} L${S.x + S.w + 6},${S.y + S.h + 6} L${S.x - 6},${S.y + S.h + 6} Z`} fill={D2} />
    <rect x={S.x - 6} y={S.y + 120} width={S.w + 12} height={8} fill={D6} />
    <rect x={S.x + 40} y={S.y + 140} width={S.w - 80} height={40} fill={D1} opacity={0.7} />
  </g>
);

/**
 * Beat 3: a TV showing an empty news desk. black 0..1 cuts the picture to black (the room glow dies
 * with it; at black 1 the tube is dark slate with a faint dying line). drift 0..1 breathes the glow.
 */
export const NewsDeskTv: React.FC<SceneProps & { black?: number }> = ({ w, h, drift = 0, black = 0 }) => {
  const id = useIds("intnews");
  const b = clamp01(black);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <DarkRoom id={id} floor={500} gx={400} gy={300} glow={(1 - b) * (0.9 + drift * 0.1)} />
      <g transform="translate(436,330) scale(1.3)">
        <TvSet id={id("tv")} ears={false}>
          <EmptyNewsDesk />
          <rect x={S.x - 10} y={S.y - 10} width={S.w + 20} height={S.h + 20} fill={D0} opacity={b} />
          <rect x={S.x + 30} y={S.y + S.h / 2 - 1} width={S.w - 60} height={3} fill={D5} opacity={b > 0.5 && b < 1 ? (1 - b) * 1.6 : 0} />
        </TvSet>
      </g>
    </svg>
  );
};

/** Where the blank figure's head sits in BlankFigureTv (fractions of the 800 x 620 box) and its radius. */
export const BLANK_FIGURE_HEAD = { x: (400 + (S.x + S.w / 2 + 2) * 1.36) / 800, y: (300 + (S.y + 70) * 1.36) / 620, r: (58 * 1.36) / 800 };

/**
 * Beat 4: a TV showing a blank, featureless head-and-shoulders silhouette in front of a sheet of
 * vertical corrugated metal. No face, no features of any kind: a plain dark shape (smooth oval head, no
 * band or mark across it). drift 0..1 sways the figure a few degrees and re-rolls a faint interference
 * strip that stays low, over the shoulders only.
 */
export const BlankFigureTv: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("intfig");
  const cx = S.x + S.w / 2 + 2;
  const sway = Math.sin(drift * Math.PI * 2) * 4;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("rib")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={D2} />
          <stop offset="0.45" stopColor={D5} />
          <stop offset="0.7" stopColor={D4} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
        <pattern id={id("metal")} width={18} height={40} patternUnits="userSpaceOnUse">
          <rect width={18} height={40} fill={`url(#${id("rib")})`} />
        </pattern>
      </defs>
      <DarkRoom id={id} floor={530} gx={400} gy={300} r={400} />
      <g transform="translate(400,300) scale(1.36)">
        <TvSet id={id("tv")} ears={false}>
          <rect x={S.x - 10} y={S.y - 10} width={S.w + 20} height={S.h + 20} fill={`url(#${id("metal")})`} />
          <g transform={`rotate(${sway} ${cx} ${S.y + S.h})`} fill={D0}>
            <path d={`M${cx - 120},${S.y + S.h + 10} Q${cx - 118},${S.y + 150} ${cx - 64},${S.y + 140} Q${cx - 30},${S.y + 134} ${cx - 22},${S.y + 118}
              L${cx + 22},${S.y + 118} Q${cx + 30},${S.y + 134} ${cx + 64},${S.y + 140} Q${cx + 118},${S.y + 150} ${cx + 120},${S.y + S.h + 10} Z`} />
            <rect x={cx - 22} y={S.y + 100} width={44} height={30} />
            <ellipse cx={cx} cy={S.y + 70} rx={46} ry={56} />
          </g>
          <g opacity={0.3}>
            <StaticNoise x={S.x} y={S.y + S.h - 30 - drift * 20} w={S.w} h={14} seed={frameSeed(841, drift)} base={D3} />
          </g>
        </TvSet>
      </g>
    </svg>
  );
};

/**
 * Beat 6: a dark living room, a wingback armchair seen from behind in the foreground facing a TV
 * that glows with snow across the room. drift 0..1 re-rolls the static and flickers the glow.
 */
export const LivingRoomTv: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("intliving");
  const flicker = 0.85 + 0.15 * Math.abs(Math.sin(drift * 37));
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <DarkRoom id={id} floor={420} gx={540} gy={300} glow={flicker} r={340} />
      {/* skirting and a picture frame on the wall, caught in the glow */}
      <rect y={414} width={800} height={6} fill={D2} opacity={0.6} />
      <rect x={150} y={150} width={120} height={90} fill="none" stroke={D2} strokeWidth={6} opacity={0.7} />
      <g transform="translate(560,400)">
        <TvTable />
      </g>
      <g transform="translate(560,268) scale(0.66)">
        <TvSet id={id("tv")}>
          <StaticNoise x={S.x} y={S.y} w={S.w} h={S.h} seed={frameSeed(861, drift)} />
        </TvSet>
      </g>
      {/* glow pooled on the floor between chair and set */}
      <path d="M380,620 L470,430 L650,430 L760,620 Z" fill={D3} opacity={0.18 * flicker} />
      <g transform="translate(270,620) scale(1.05)">
        <ellipse cx={0} cy={0} rx={190} ry={20} fill={D0} opacity={0.6} />
        <ArmchairBack />
      </g>
      <rect width={800} height={620} fill={D0} opacity={0.08} />
    </svg>
  );
};
