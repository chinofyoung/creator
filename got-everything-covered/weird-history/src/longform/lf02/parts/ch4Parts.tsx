import React from "react";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Greek } from "../../figures/NewsProps";
import { Moon } from "../../figures/MoonPlaces";
import { rnd } from "../../figures/lfShared";

/**
 * Chapter 4 props (parts: any scene may import these).
 *  Study, StarChart, BookStack, Letter, MarginCartoon, Manicule, LaughPuff, CorrectionNotice, ObitColumn.
 */

const k = ink.outline;

/** A writer's room at night: navy2 wall, wainscot, plank floor (top at gy), one tall window with the Moon at wx. */
export const Study: React.FC<{ w: number; gy: number; wx: number; moon?: boolean; f: number }> = ({ w, gy, wx, moon = true, f }) => (
  <g>
    <rect x={-400} y={-400} width={w + 800} height={gy + 400} fill={ink.navy2} />
    <rect x={-400} y={-400} width={w + 800} height={gy + 400} fill="url(#ht-navy)" opacity={0.45} />
    <Plate d={`M-400,${gy - 130} L${w + 400},${gy - 130} L${w + 400},${gy} L-400,${gy}Z`} fill={ink.khaki} w={6} off={0} ht="ht-khaki" htOpacity={0.5} />
    <Plate d={`M-400,${gy} L${w + 400},${gy} L${w + 400},${gy + 900} L-400,${gy + 900}Z`} fill={ink.khaki} w={6} off={0} ht="ht-brick" htOpacity={0.3} />
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d={`M-400,${gy + 60 + i * 70} L${w + 400},${gy + 60 + i * 70}`} stroke={k} strokeWidth={3} opacity={0.3} />
    ))}
    <g>
      <Plate d={`M${wx - 160},${gy - 200} L${wx - 160},${gy - 760} L${wx + 160},${gy - 760} L${wx + 160},${gy - 200}Z`} fill={ink.navy} w={8} off={6} ht="ht-navy" htOpacity={0.5} />
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={wx - 140 + rnd(i, 4) * 280} cy={gy - 740 + rnd(i, 5) * 500} r={2 + rnd(i, 6) * 3} fill={ink.paper} opacity={0.5 + 0.4 * Math.sin(f / 9 + i)} />
      ))}
      {moon && <Moon x={wx + 50} y={gy - 600 + f * 0.08} r={66} glow={0.6} />}
      <path d={`M${wx},${gy - 760} L${wx},${gy - 200} M${wx - 160},${gy - 480} L${wx + 160},${gy - 480}`} stroke={ink.paper} strokeWidth={14} />
      <rect x={wx - 160} y={gy - 760} width={320} height={560} fill="none" stroke={ink.paper} strokeWidth={16} />
      <Plate d={`M${wx - 190},${gy - 200} L${wx + 190},${gy - 200} L${wx + 190},${gy - 172} L${wx - 190},${gy - 172}Z`} fill={ink.paper} w={5} off={3} />
    </g>
  </g>
);

/** A pinned star chart: paper sheet with a ruled circle and constellations; lines draw on with `draw` 0..1. ≈ 360 × 300. */
export const StarChart: React.FC<{ x: number; y: number; scale?: number; rot?: number; draw?: number; seed?: number }> = ({ x, y, scale = 1, rot = 0, draw = 1, seed = 1 }) => {
  const stars = Array.from({ length: 7 }, (_, i) => [(rnd(i, seed) - 0.5) * 220, (rnd(i, seed + 9) - 0.5) * 170] as [number, number]);
  const d = stars.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(0)},${p[1].toFixed(0)}`).join(" ");
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <Plate d="M-180,-150 L180,-150 L180,150 L-180,150Z" fill={ink.paper} w={5} off={4} ht="ht-khaki" htOpacity={0.2} />
      <circle r={128} fill={ink.navy} stroke={k} strokeWidth={4} />
      <circle r={128} fill="url(#ht-navy)" opacity={0.5} />
      <circle r={92} fill="none" stroke={ink.paper} strokeWidth={1.5} opacity={0.4} />
      <path d="M-128,0 L128,0 M0,-128 L0,128" stroke={ink.paper} strokeWidth={1.5} opacity={0.4} />
      <path d={d} stroke={ink.mustard} strokeWidth={3.5} fill="none" pathLength={100} strokeDasharray={`${draw * 100} 100`} />
      {stars.map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r={6 + rnd(i, seed + 3) * 4} fill={ink.paper} stroke={k} strokeWidth={1.5} />
      ))}
      <circle cx={-170} cy={-140} r={7} fill={ink.brick} stroke={k} strokeWidth={2} />
    </g>
  );
};

/** A stack of leather books, spines out, base centre at (x, y). */
export const BookStack: React.FC<{ x: number; y: number; scale?: number; n?: number; seed?: number }> = ({ x, y, scale = 1, n = 4, seed = 2 }) => {
  const cols = [ink.brick, ink.navy, ink.khaki, ink.navy2, ink.mustard];
  let yy = 0;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {Array.from({ length: n }, (_, i) => {
        const h = 34 + rnd(i, seed) * 18;
        const wd = 200 + rnd(i, seed + 1) * 60;
        const dx = (rnd(i, seed + 2) - 0.5) * 30;
        yy -= h;
        return (
          <g key={i}>
            <Plate d={`M${dx - wd / 2},${yy} L${dx + wd / 2},${yy} L${dx + wd / 2},${yy + h} L${dx - wd / 2},${yy + h}Z`} fill={cols[(i + seed) % cols.length]} w={5} off={3} />
            <path d={`M${dx - wd / 2 + 22},${yy + 8} L${dx - wd / 2 + 22},${yy + h - 8} M${dx + wd / 2 - 22},${yy + 8} L${dx + wd / 2 - 22},${yy + h - 8}`} stroke={ink.mustard} strokeWidth={4} />
          </g>
        );
      })}
    </g>
  );
};

/**
 * A letter: sealed envelope (open 0) that opens into the written sheet (open 1). ≈ 560 × 720 sheet at scale 1.
 * `head` is the salutation line; children draw over the sheet (e.g. a MarginCartoon).
 */
export const Letter: React.FC<{ x: number; y: number; scale?: number; rot?: number; open: number; head?: string; sign?: string; children?: React.ReactNode }> = ({
  x,
  y,
  scale = 1,
  rot = 0,
  open,
  head = "TO THE EDITOR OF THE NEW WORLD.",
  sign = "R. A. LOCKE.",
  children,
}) => {
  const o = Math.max(0, Math.min(1, open));
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      {o < 1 && (
        <g opacity={1 - o} transform={`scale(${1 + o * 0.2})`}>
          <Plate d="M-300,-190 L300,-190 L300,190 L-300,190Z" fill={ink.paper} w={6} off={5} ht="ht-khaki" htOpacity={0.25} />
          <path d="M-300,-190 L0,40 L300,-190" fill="none" stroke={k} strokeWidth={4} />
          <path d="M-300,190 L-60,0 M300,190 L60,0" fill="none" stroke={k} strokeWidth={3} opacity={0.5} />
          <circle cx={0} cy={40} r={44} fill={ink.brick} stroke={k} strokeWidth={5} />
          <text x={0} y={56} textAnchor="middle" fontFamily={titleFont} fontSize={44} fill={ink.paper}>
            L
          </text>
        </g>
      )}
      {o > 0 && (
        <g opacity={o} transform={`scale(${0.8 + 0.2 * o})`}>
          <Plate d="M-280,-360 L280,-360 L280,360 L-280,360Z" fill={ink.paper} w={6} off={5} ht="ht-khaki" htOpacity={0.15} />
          <text x={-240} y={-290} fontFamily={bodyFont} fontWeight={700} fontSize={26} letterSpacing={1.5} fill={k} textLength={head.length > 26 ? 480 : undefined} lengthAdjust="spacingAndGlyphs">
            {head}
          </text>
          {Array.from({ length: 15 }, (_, i) => {
            const ln = 400 - rnd(i, 21) * 120 - (i % 5 === 4 ? 140 : 0);
            return <path key={i} d={`M-240,${-230 + i * 34} q${ln / 4},${-5} ${ln / 2},0 t${ln / 2},0`} stroke={ink.navy} strokeWidth={4} fill="none" opacity={0.75} />;
          })}
          <text x={230} y={320} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={28} letterSpacing={2} fill={ink.navy}>
            {sign}
          </text>
          {children}
        </g>
      )}
    </g>
  );
};

/** A quick ink doodle in a letter's margin: an astronomer at a long telescope aimed at a planet with tiny houses. Draws on with p. */
export const MarginCartoon: React.FC<{ x: number; y: number; scale?: number; p: number }> = ({ x, y, scale = 1, p }) => {
  const dash = (a: number, b: number) => {
    const u = Math.max(0, Math.min(1, (p - a) / (b - a)));
    return { pathLength: 100, strokeDasharray: `${u * 100} 100` };
  };
  const st = { stroke: ink.brick, strokeWidth: 5, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* the astronomer: round head, stick body */}
      <circle cx={-110} cy={40} r={16} {...st} {...dash(0, 0.2)} />
      <path d="M-110,56 L-110,110 M-110,110 L-126,150 M-110,110 L-94,150 M-110,74 L-80,60" {...st} {...dash(0.1, 0.35)} />
      {/* the telescope, absurdly long */}
      <path d="M-96,40 L70,-60 L80,-44 L-86,56Z" {...st} {...dash(0.3, 0.6)} />
      <path d="M-40,40 L-60,150 M-40,40 L-20,150" {...st} {...dash(0.45, 0.65)} />
      {/* the planet, with little houses and a "?" */}
      <circle cx={130} cy={-110} r={44} {...st} {...dash(0.6, 0.8)} />
      <path d="M104,-132 l10,-12 l10,12 v14 h-20Z M134,-140 l8,-10 l8,10 v12 h-16Z" {...st} {...dash(0.75, 0.9)} />
      <text x={190} y={-140} fontFamily={titleFont} fontSize={56} fill={ink.brick} opacity={p > 0.9 ? 1 : 0}>
        ?
      </text>
    </g>
  );
};

/** A printer's fist (manicule) pointing right, ≈ 300 × 120 at scale 1, base at (x, y). Pops/extends with p. */
export const Manicule: React.FC<{ x: number; y: number; scale?: number; p: number }> = ({ x, y, scale = 1, p }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x},${y}) scale(${scale * p},${scale})`}>
      <Plate d="M-150,-46 L-80,-46 L-80,46 L-150,46Z" fill={ink.navy} w={6} off={4} />
      <Plate d="M-80,-40 Q-60,-58 -20,-50 L130,-50 Q154,-40 130,-26 L10,-26 Q24,0 10,14 Q30,30 4,44 L-80,44Z" fill={ink.paper} w={6} off={4} />
      <path d="M-30,-6 Q0,-10 8,0 M-30,22 Q-6,18 4,28" stroke={k} strokeWidth={4} fill="none" />
      <circle cx={-115} cy={0} r={8} fill={ink.mustard} />
    </g>
  );

/** A wobbly "HA!" puff over a laughing reader (pops with p, jiggles with f). */
export const LaughPuff: React.FC<{ x: number; y: number; p: number; f: number; text?: string; size?: number }> = ({ x, y, p, f, text = "HA!", size = 64 }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x},${y + Math.sin(f / 3) * 4}) rotate(${Math.sin(f / 5) * 6}) scale(${p})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={titleFont} fontSize={size} letterSpacing={2} fill={ink.mustard} stroke={k} strokeWidth={size * 0.1} paintOrder="stroke">
        {text}
      </text>
    </g>
  );

/** The Sun's small correction item: a ruled box with a heading and greeked lines; `mark` 0..1 swipes one line in mustard. ≈ 620 × 300. */
export const CorrectionNotice: React.FC<{ x: number; y: number; scale?: number; rot?: number; mark?: number }> = ({ x, y, scale = 1, rot = 0, mark = 0 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
    <Plate d="M-310,-150 L310,-150 L310,150 L-310,150Z" fill={ink.paper} w={6} off={5} ht="ht-khaki" htOpacity={0.2} />
    <rect x={-290} y={-130} width={580} height={260} fill="none" stroke={k} strokeWidth={3} />
    <text x={0} y={-88} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={20} letterSpacing={2} fill={k}>
      THE SUN · NEW-YORK, MONDAY, APRIL 15, 1844.
    </text>
    <path d="M-260,-74 L260,-74" stroke={k} strokeWidth={2.5} />
    <text x={0} y={-24} textAnchor="middle" fontFamily={titleFont} fontSize={52} letterSpacing={3} fill={k}>
      THE BALLOON.
    </text>
    <rect x={-262} y={28} width={524 * Math.max(0, Math.min(1, mark))} height={26} fill={ink.mustard} opacity={0.85} />
    <Greek x0={-262} y0={0} x1={262} y1={116} cols={1} seed={44} w={6} line={14} />
  </g>
);

/**
 * A black-bordered obituary column, ≈ 420 × 900 at scale 1 (centre at x, y): heading, name, greeked text.
 * `mark` 0..1 swipes two lines in mustard (the paper's verdict on the hoax).
 */
export const ObitColumn: React.FC<{ x: number; y: number; scale?: number; mark?: number }> = ({ x, y, scale = 1, mark = 0 }) => {
  const m = Math.max(0, Math.min(1, mark));
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <Plate d="M-230,-460 L230,-460 L230,460 L-230,460Z" fill={ink.paper} w={6} off={6} ht="ht-khaki" htOpacity={0.18} />
      <rect x={-205} y={-435} width={410} height={870} fill="none" stroke={k} strokeWidth={14} />
      <rect x={-186} y={-416} width={372} height={832} fill="none" stroke={k} strokeWidth={3} />
      <text x={0} y={-362} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={26} letterSpacing={4} fill={k}>
        OBITUARY.
      </text>
      <path d="M-150,-344 L150,-344" stroke={k} strokeWidth={2.5} />
      <text x={0} y={-290} textAnchor="middle" fontFamily={titleFont} fontSize={44} letterSpacing={1} fill={k} textLength={330} lengthAdjust="spacingAndGlyphs">
        RICHARD ADAMS LOCKE.
      </text>
      <text x={0} y={-248} textAnchor="middle" fontFamily={bodyFont} fontWeight={500} fontSize={22} letterSpacing={2} fill={k}>
        DIED 1871.
      </text>
      <path d="M-60,-226 L60,-226" stroke={k} strokeWidth={2.5} />
      <rect x={-166} y={-14} width={332 * Math.min(1, m * 2)} height={26} fill={ink.mustard} opacity={0.85} />
      <rect x={-166} y={20} width={332 * Math.max(0, m * 2 - 1)} height={26} fill={ink.mustard} opacity={0.85} />
      <Greek x0={-166} y0={-200} x1={166} y1={396} cols={1} seed={8} w={6} line={17} />
    </g>
  );
};
