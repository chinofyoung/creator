import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { rnd } from "../../figures/lfShared";
import { Greek, SunPage } from "../../figures/NewsProps";
import { CamKey, camAt, lerpF, Stage } from "./stage";

/**
 * Chapter 2 scaffolding (parts: any scene may import these).
 *
 *  - Desk: the lamplit editor's desk every SunPage lies on.
 *  - Iris: the telescope-eyepiece wipe from a page into its Moon vision (a mustard brass ring that opens).
 *  - ArticleOpen: the "spine" of Ch 2: a dated SunPage on the desk, the camera pushes into it, then the
 *    eyepiece iris opens on the vision.
 *  - InsidePage, FruitTree, SpeechPuff, Ruler, HeightRod.
 */

/** A lamplit desk top: khaki planks under a mustard pool of light (world w × h). */
export const Desk: React.FC<{ w: number; h: number; lx?: number; ly?: number }> = ({ w, h, lx = w / 2, ly = h / 2 }) => (
  <g>
    <rect x={-400} y={-400} width={w + 800} height={h + 800} fill={ink.khaki} />
    <rect x={-400} y={-400} width={w + 800} height={h + 800} fill="url(#ht-brick)" opacity={0.18} />
    {Array.from({ length: Math.ceil((h + 800) / 150) }, (_, i) => (
      <g key={i}>
        <path d={`M-400,${-400 + i * 150} L${w + 400},${-400 + i * 150}`} stroke={ink.outline} strokeWidth={5} opacity={0.45} />
        {Array.from({ length: 4 }, (_, j) => {
          const gx = rnd(i * 7 + j, 3) * (w + 400) - 200;
          const gy = -400 + i * 150 + 40 + rnd(i * 7 + j, 5) * 70;
          return <path key={j} d={`M${gx},${gy} q120,-14 260,0`} stroke={ink.outline} strokeWidth={3} fill="none" opacity={0.22} />;
        })}
      </g>
    ))}
    <defs>
      <radialGradient id="lf02-desk-pool">
        <stop offset="0%" stopColor={ink.mustard} stopOpacity={0.55} />
        <stop offset="60%" stopColor={ink.mustard} stopOpacity={0.15} />
        <stop offset="100%" stopColor={ink.outline} stopOpacity={0.35} />
      </radialGradient>
    </defs>
    <ellipse cx={lx} cy={ly} rx={w * 0.75} ry={h * 0.85} fill="url(#lf02-desk-pool)" />
  </g>
);

export const IRIS_MAX = 1160;

/**
 * Telescope-eyepiece wipe, in frame pixels: `children` (a full <Stage>) shows through a circle of radius r
 * centred on (cx, cy), edged with a mustard brass ring. At r >= IRIS_MAX the children simply fill the frame.
 */
export const Iris: React.FC<{ r: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ r, cx = 960, cy = 540, children }) => {
  if (r <= 0) return null;
  const full = r >= IRIS_MAX;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={full ? undefined : { clipPath: `circle(${r}px at ${cx}px ${cy}px)` }}>{children}</AbsoluteFill>
      {!full && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <circle cx={cx} cy={cy} r={r + 9} fill="none" stroke={ink.outline} strokeWidth={30} />
          <circle cx={cx} cy={cy} r={r + 9} fill="none" stroke={ink.mustard} strokeWidth={18} />
          <circle cx={cx} cy={cy} r={r + 9} fill="none" stroke="url(#ht-brick)" strokeWidth={18} opacity={0.3} />
          <circle cx={cx} cy={cy} r={r + 1} fill="none" stroke={ink.outline} strokeWidth={4} />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** Iris radius over [at, at + len]: opens from a pin-point to past the frame corners. */
export const irisR = (f: number, at: number, len = 26) => lerpF(f, [at, at + len], [0, IRIS_MAX + 10], Easing.in(Easing.cubic));

/**
 * The Ch 2 spine: SunPage `day` lies on the desk; the camera follows `pageCam`; from frame `irisAt` the
 * eyepiece iris opens (over `irisLen` frames) on `vision`, which must be a full-frame <Stage>.
 */
export const ArticleOpen: React.FC<{
  f: number;
  day: number;
  pageCam: CamKey[];
  irisAt: number;
  irisLen?: number;
  rot?: number;
  vision: React.ReactNode;
  /** extra world children drawn over the page (e.g. a highlight) */
  extra?: React.ReactNode;
  overlay?: React.ReactNode;
}> = ({ f, day, pageCam, irisAt, irisLen = 26, rot = -2, vision, extra, overlay }) => {
  const r = irisR(f, irisAt, irisLen);
  return (
    <AbsoluteFill>
      {r < IRIS_MAX && (
        <Stage cam={camAt(pageCam, f)} overlay={overlay}>
          <Desk w={1920} h={1080} />
          <SunPage x={960} y={560} scale={1.15} rot={rot} day={day} />
          {extra}
        </Stage>
      )}
      <Iris r={r}>{vision}</Iris>
    </AbsoluteFill>
  );
};

/** A standard push into a page centred at (960, 560): wide on the whole page, then in to the headline. */
export const pagePush = (end: number, to: { x: number; y: number; scale: number } = { x: 960, y: 420, scale: 1.7 }): CamKey[] => [
  [0, { x: 960, y: 560, scale: 1.0 }],
  [end, to],
];

/**
 * An inside page (no masthead): a running head, greeked columns, and one small boxed item at local (ix, iy)
 * (the 2.1a page-two notice). Centred on (x, y); 600 × 840 at scale 1.
 */
export const InsidePage: React.FC<{ x: number; y: number; scale?: number; rot?: number; head: string; item: [number, number] }> = ({ x, y, scale = 1, rot = 0, head, item }) => {
  const w = 5;
  const [ix, iy] = item;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <Plate d="M-300,-420 L300,-420 L300,420 L-300,420Z" fill={ink.paper} w={w} off={4} ht="ht-khaki" htOpacity={0.12} />
      <text x={0} y={-380} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} letterSpacing={2} fill={ink.outline}>
        {head}
      </text>
      <path d="M-276,-366 L276,-366 M-276,-360 L276,-360" stroke={ink.outline} strokeWidth={2.5} />
      <Greek x0={-276} y0={-340} x1={276} y1={396} cols={4} seed={21} dark={0.45} w={w} />
      {/* the small item: a cleared box with its own little rule and a few lines */}
      <g transform={`translate(${ix},${iy})`}>
        <rect x={-64} y={-34} width={128} height={70} fill={ink.paper} />
        <path d="M-40,-24 L40,-24" stroke={ink.outline} strokeWidth={5} />
        {[-10, 0, 10, 20].map((ly, i) => (
          <path key={ly} d={`M-60,${ly} L${i === 3 ? 20 : 60},${ly}`} stroke={ink.outline} strokeWidth={4.6} opacity={0.55} />
        ))}
      </g>
    </g>
  );
};

/** A lunar fruit tree: a khaki trunk, a round navy2 crown, mustard and brick fruit. Ground at (x, y). */
export const FruitTree: React.FC<{ x: number; y: number; scale?: number; seed?: number; sway?: number }> = ({ x, y, scale = 1, seed = 1, sway = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${scale})`}>
    <Plate d="M-16,0 L-10,-170 Q-40,-200 -60,-210 L-50,-220 Q-20,-206 0,-186 Q24,-214 56,-226 L62,-214 Q30,-196 12,-168 L18,0Z" fill={ink.khaki} w={5} off={3} ht="ht-brick" htOpacity={0.4} />
    <g transform={`rotate(${sway} 0 -160)`}>
      <Plate d="M-150,-250 Q-170,-360 -60,-390 Q0,-440 80,-392 Q180,-370 160,-260 Q170,-190 60,-190 Q0,-170 -60,-192 Q-170,-180 -150,-250Z" fill={ink.navy2} w={5} off={4} ht="ht-navy" htOpacity={0.45} />
      <path d="M-110,-300 Q-60,-360 10,-360" stroke={ink.paper} strokeWidth={5} fill="none" opacity={0.35} strokeLinecap="round" />
      {Array.from({ length: 9 }, (_, i) => {
        const fx = -120 + rnd(i, seed) * 250;
        const fy = -360 + rnd(i, seed + 1) * 150;
        return <circle key={i} cx={fx} cy={fy} r={15} fill={i % 3 ? ink.mustard : ink.brick} stroke={ink.outline} strokeWidth={4} />;
      })}
    </g>
  </g>
);

/** A small speech puff with a squiggle (no words): pops at scale p. Tail points down-left (dir 1) or down-right (-1). */
export const SpeechPuff: React.FC<{ x: number; y: number; p: number; dir?: 1 | -1; t?: number }> = ({ x, y, p, dir = 1, t = 0 }) => {
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) scale(${p * dir},${p})`}>
      <Plate d="M-70,-36 Q-74,-70 -20,-72 Q40,-80 66,-50 Q84,-14 50,6 Q20,20 -10,12 L-40,40 L-30,8 Q-74,0 -70,-36Z" fill={ink.paper} w={5} off={3} />
      <path d={`M-42,-30 q10,${-12 + Math.sin(t) * 4} 20,0 t20,0 t20,0 t20,0`} stroke={ink.brick} strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** A vertical measuring rod from ground y up `h` px, with feet ticks every h/4 (for "four feet tall"). */
export const HeightRod: React.FC<{ x: number; y: number; h: number; p: number }> = ({ x, y, h, p }) => {
  if (p <= 0) return null;
  const hh = h * p;
  return (
    <g>
      <rect x={x - 12} y={y - hh} width={24} height={hh} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
      {[1, 2, 3, 4].map((i) =>
        i * (h / 4) <= hh + 1 ? <path key={i} d={`M${x - 12},${y - i * (h / 4)} L${x + 22},${y - i * (h / 4)}`} stroke={ink.outline} strokeWidth={5} /> : null,
      )}
      {[0, 1, 2, 3].map((i) => (i * (h / 4) + h / 8 <= hh ? <rect key={i} x={x - 12} y={y - (i + 1) * (h / 4)} width={24} height={h / 8} fill={ink.brick} opacity={0.75} /> : null))}
    </g>
  );
};

/** Plain title-font caption in the world (for diagram callouts). */
export const Callout: React.FC<{ x: number; y: number; size: number; text: string; fill?: string; anchor?: "start" | "middle" | "end" }> = ({ x, y, size, text, fill = ink.paper, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={titleFont} fontSize={size} letterSpacing={2} fill={fill} stroke={ink.outline} strokeWidth={size * 0.06} paintOrder="stroke">
    {text}
  </text>
);
