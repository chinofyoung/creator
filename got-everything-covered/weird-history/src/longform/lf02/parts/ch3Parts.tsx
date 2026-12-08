import React from "react";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { clamp01, rnd } from "../../figures/lfShared";
import { Greek, Lithograph } from "../../figures/NewsProps";

/**
 * Chapter 3 props (parts: any scene may import these).
 *  - RivalPage: another New York paper reprinting the Moon story.
 *  - ClaimChart: The Sun's sales by its own account, July–September 1835. The line stays roughly level
 *    (fact-check: no hoax-driven spike); the Moon-series week is shaded so the flat line reads against it.
 *  - BoastFlag, QuestionPlate, OfficeRow, PointCard, Orrery, Rat, PrintShopWindow.
 */

const k = ink.outline;

/** Navy pin-board with faint ruled lines (world w × h), as in the Ch1 collage. */
export const NavyBoard: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <g>
    <rect x={-400} y={-400} width={w + 800} height={h + 800} fill={ink.navy} />
    <rect x={-400} y={-400} width={w + 800} height={h + 800} fill="url(#ht-navy)" opacity={0.5} />
    {Array.from({ length: Math.ceil((h + 800) / 100) }, (_, i) => (
      <path key={i} d={`M-400,${i * 100 - 400} L${w + 400},${i * 100 - 370}`} stroke={ink.navy2} strokeWidth={6} opacity={0.5} />
    ))}
  </g>
);

// ===================================================================================== RivalPage

/** A rival paper's front page, ≈ 520 × 680 at scale 1: masthead name, date line, a big headline, greeked columns. */
export const RivalPage: React.FC<{ x: number; y: number; scale?: number; rot?: number; name: string; head: string[]; seed?: number }> = ({
  x,
  y,
  scale = 1,
  rot = 0,
  name,
  head,
  seed = 1,
}) => {
  const w = 6;
  const hs = 78;
  const colTop = -150 + head.length * hs + 30;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <Plate d="M-260,-340 L260,-340 L260,340 L-260,340Z" fill={ink.paper} w={w} off={6} ht="ht-khaki" htOpacity={0.18} />
      <text x={0} y={-262} textAnchor="middle" fontFamily={titleFont} fontSize={name.length > 14 ? 50 : 62} letterSpacing={2} fill={ink.navy} textLength={name.length > 12 ? 460 : undefined} lengthAdjust="spacingAndGlyphs">
        {name}
      </text>
      <path d="M-236,-244 L236,-244 M-236,-237 L236,-237" stroke={k} strokeWidth={2.5} />
      <text x={0} y={-212} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={20} letterSpacing={1.5} fill={k}>
        NEW-YORK, AUGUST 1835
      </text>
      <path d="M-236,-198 L236,-198" stroke={k} strokeWidth={2.5} />
      {head.map((ln, i) => (
        <text key={i} x={0} y={-150 + (i + 0.82) * hs} textAnchor="middle" fontFamily={titleFont} fontSize={hs} fill={i === 0 ? ink.brick : k} textLength={ln.length > 11 ? 460 : undefined} lengthAdjust="spacingAndGlyphs">
          {ln}
        </text>
      ))}
      <Greek x0={-236} y0={colTop} x1={236} y1={316} cols={3} seed={seed * 17 + 5} w={w} />
    </g>
  );
};

// ===================================================================================== ClaimChart

/** Days since 1 July 1835 → chart x (local units). July 1 .. Sept 30 = 92 days. */
const X0 = -500;
const X1 = 520;
const Y0 = 220;
const Y1 = -170;
export const claimX = (day: number) => X0 + (day / 92) * (X1 - X0);
/** The Sun's line by its own figures: roughly level, a little wobble, no spike (chart units y 0..1). */
const LINE: [number, number][] = Array.from({ length: 24 }, (_, i) => {
  const d = (i / 23) * 92;
  return [d, 0.6 + Math.sin(i * 1.7) * 0.025 + Math.sin(i * 0.6) * 0.02 - (d > 50 && d < 62 ? 0.02 : 0)];
});
export const claimY = (v: number) => Y0 + v * (Y1 - Y0);
/** Point on the drawn line at chart day d (local units). */
export const claimAt = (d: number): [number, number] => {
  for (let i = 1; i < LINE.length; i++) {
    if (LINE[i][0] >= d) {
      const [d0, v0] = LINE[i - 1];
      const [d1, v1] = LINE[i];
      const u = (d - d0) / (d1 - d0);
      return [claimX(d), claimY(v0 + (v1 - v0) * u)];
    }
  }
  return [claimX(92), claimY(LINE[LINE.length - 1][1])];
};

/** A ledger chart, ≈ 1200 × 680 at scale 1: the Sun's sales line drawn up to `value` (0..1 of the span). */
export const ClaimChart: React.FC<{ x: number; y: number; scale?: number; value: number; band?: number }> = ({ x, y, scale = 1, value, band = 1 }) => {
  const w = 6;
  const v = clamp01(value) * 92;
  const pts = LINE.filter(([d]) => d <= v).map(([d, yv]) => [claimX(d), claimY(yv)] as [number, number]);
  if (v > 0) pts.push(claimAt(v));
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const tip = pts[pts.length - 1];
  const bx0 = claimX(55);
  const bx1 = claimX(61);
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <Plate d="M-600,-330 L600,-330 L600,340 L-600,340Z" fill={ink.paper} w={w} off={7} ht="ht-khaki" htOpacity={0.18} />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M${X0},${Y0 - i * 55} L${X1},${Y0 - i * 55}`} stroke={ink.navy2} strokeWidth={2} opacity={0.35} />
      ))}
      {/* the Moon-series week, shaded */}
      <g opacity={band}>
        <rect x={bx0} y={Y1 - 10} width={bx1 - bx0} height={Y0 - Y1 + 10} fill={ink.mustard} opacity={0.35} />
        <rect x={bx0} y={Y1 - 10} width={bx1 - bx0} height={Y0 - Y1 + 10} fill="url(#ht-brick)" opacity={0.25} />
        <text x={(bx0 + bx1) / 2} y={Y1 - 22} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} letterSpacing={2} fill={ink.brick}>
          MOON SERIES
        </text>
      </g>
      {/* month ticks */}
      {[
        [0, "JULY"],
        [31, "AUGUST"],
        [62, "SEPTEMBER"],
      ].map(([day, m]) => (
        <g key={m as string}>
          <path d={`M${claimX(day as number)},${Y0} L${claimX(day as number)},${Y1}`} stroke={ink.brick} strokeWidth={2} opacity={0.45} />
          <text x={claimX(day as number) + 12} y={Y0 + 40} fontFamily={bodyFont} fontWeight={700} fontSize={28} letterSpacing={2} fill={k}>
            {m as string}
          </text>
        </g>
      ))}
      <text x={X1} y={Y0 + 40} textAnchor="end" fontFamily={bodyFont} fontWeight={700} fontSize={28} letterSpacing={2} fill={k}>
        1835
      </text>
      <path d={`M${X0},${Y1 - 20} L${X0},${Y0} L${X1 + 16},${Y0}`} stroke={k} strokeWidth={5} fill="none" />
      <text x={0} y={-270} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={3} fill={k}>
        THE SUN · COPIES A DAY · BY ITS OWN ACCOUNT
      </text>
      <path d="M-420,-252 L420,-252" stroke={k} strokeWidth={2.5} />
      {pts.length > 1 && <path d={d} stroke={k} strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" />}
      {pts.length > 1 && <path d={d} stroke={ink.brick} strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" />}
      {v > 0.5 && <circle cx={tip[0]} cy={tip[1]} r={15} fill={ink.mustard} stroke={k} strokeWidth={4} />}
    </g>
  );
};

/** A mustard pennant with The Sun's boast on a stick planted at (x, y) (a point on the chart line); pops at p. */
export const BoastFlag: React.FC<{ x: number; y: number; p: number; rot?: number; text?: string; size?: number; lift?: number }> = ({
  x,
  y,
  p,
  rot = -4,
  text = "“LARGEST IN THE WORLD!”",
  size = 26,
  lift = 0,
}) => {
  if (p <= 0) return null;
  const hw = text.length * size * 0.24 + 26;
  const b = -36 - lift;
  const h = size * 2.3;
  return (
    <g transform={`translate(${x},${y}) scale(${p})`}>
      <path d={`M0,0 L0,${b}`} stroke={k} strokeWidth={4} />
      <g transform={`translate(0,${b}) rotate(${rot})`}>
        <Plate d={`M${-hw},${-h} L${hw},${-h} L${hw - 16},${-h / 2} L${hw},0 L${-hw},0 L${-hw + 16},${-h / 2}Z`} fill={ink.mustard} w={4} off={3} ht="ht-brick" htOpacity={0.2} />
        <text x={0} y={-h / 2 + size * 0.36} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={1} fill={k}>
          {text}
        </text>
      </g>
      <circle cx={0} cy={0} r={8} fill={ink.brick} stroke={k} strokeWidth={3} />
    </g>
  );
};

/** A mustard plate with a big "?" (pops at p). */
export const QuestionPlate: React.FC<{ x: number; y: number; p: number; rot?: number; s?: number }> = ({ x, y, p, rot = 4, s = 1 }) =>
  p > 0 ? (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${p * s})`}>
      <Plate d="M-80,-100 L80,-100 L80,90 L-80,90Z" fill={ink.mustard} w={6} off={5} ht="ht-brick" htOpacity={0.22} />
      <text x={0} y={66} textAnchor="middle" fontFamily={titleFont} fontSize={170} fill={k}>
        ?
      </text>
    </g>
  ) : null;

// ===================================================================================== OfficeRow

/** A brick office front along a street (world x0..x1, ground at gy, 760 tall) with doors at `doors` (x centres). */
export const OfficeRow: React.FC<{ x0: number; x1: number; gy: number; doors: number[]; open?: number[] }> = ({ x0, x1, gy, doors, open = [] }) => {
  const top = gy - 760;
  return (
    <g>
      <Plate d={`M${x0},${gy} L${x0},${top} L${x1},${top} L${x1},${gy}Z`} fill={ink.brick} w={6} off={0} ht="ht-brick" htOpacity={0.5} />
      <Plate d={`M${x0 - 20},${top} L${x1 + 20},${top} L${x1 + 20},${top - 34} L${x0 - 20},${top - 34}Z`} fill={ink.paper} w={5} off={0} />
      {/* brick courses */}
      {Array.from({ length: 18 }, (_, i) => (
        <path key={i} d={`M${x0},${top + 40 + i * 40} L${x1},${top + 40 + i * 40}`} stroke={k} strokeWidth={2} opacity={0.18} />
      ))}
      {/* upper windows */}
      {Array.from({ length: Math.floor((x1 - x0) / 220) }, (_, i) => {
        const wx = x0 + 110 + i * 220;
        return (
          <g key={i}>
            <rect x={wx - 44} y={top + 60} width={88} height={110} fill={ink.navy} stroke={k} strokeWidth={5} />
            <path d={`M${wx},${top + 60} L${wx},${top + 170} M${wx - 44},${top + 115} L${wx + 44},${top + 115}`} stroke={k} strokeWidth={3} />
            <rect x={wx - 52} y={top + 44} width={104} height={16} fill={ink.paper} stroke={k} strokeWidth={3} />
          </g>
        );
      })}
      {/* sidewalk */}
      <Plate d={`M${x0 - 400},${gy} L${x1 + 400},${gy} L${x1 + 400},${gy + 400} L${x0 - 400},${gy + 400}Z`} fill={ink.khaki} w={5} off={0} ht="ht-khaki" htOpacity={0.5} />
      {Array.from({ length: Math.ceil((x1 - x0 + 800) / 160) }, (_, i) => (
        <path key={i} d={`M${x0 - 400 + i * 160},${gy} L${x0 - 440 + i * 160},${gy + 400}`} stroke={k} strokeWidth={2.5} opacity={0.3} />
      ))}
      {doors.map((dx, i) => {
        const o = clamp01(open[i] ?? 0);
        return (
          <g key={dx}>
            <Plate d={`M${dx - 90},${gy} L${dx - 90},${gy - 420} Q${dx},${gy - 476} ${dx + 90},${gy - 420} L${dx + 90},${gy}Z`} fill={ink.paper} w={5} off={4} />
            <rect x={dx - 72} y={gy - 420} width={144} height={420} fill={ink.outline} />
            {/* the door leaf swings in (narrows) as it opens */}
            <Plate d={`M${dx - 72},${gy} L${dx - 72},${gy - 420} L${dx - 72 + 144 * (1 - o * 0.7)},${gy - 420} L${dx - 72 + 144 * (1 - o * 0.7)},${gy}Z`} fill={ink.navy2} w={4} off={0} ht="ht-navy" htOpacity={0.4} />
            <circle cx={dx - 72 + 144 * (1 - o * 0.7) - 22} cy={gy - 200} r={7} fill={ink.mustard} stroke={k} strokeWidth={3} />
            {/* brass plate with a greeked name */}
            <Plate d={`M${dx - 70},${gy - 566} L${dx + 70},${gy - 566} L${dx + 70},${gy - 522} L${dx - 70},${gy - 522}Z`} fill={ink.mustard} w={4} off={3} />
            <path d={`M${dx - 52},${gy - 551} L${dx + 52},${gy - 551} M${dx - 40},${gy - 536} L${dx + 40},${gy - 536}`} stroke={k} strokeWidth={4} opacity={0.6} />
            {/* step */}
            <Plate d={`M${dx - 110},${gy} L${dx + 110},${gy} L${dx + 110},${gy + 18} L${dx - 110},${gy + 18}Z`} fill={ink.paper} w={4} off={0} />
          </g>
        );
      })}
    </g>
  );
};

/** A paper card on a stick with a pointing arrow ("try next door"), ≈ 150 × 90. Pops at p. */
export const PointCard: React.FC<{ x: number; y: number; p: number; dir?: 1 | -1 }> = ({ x, y, p, dir = 1 }) =>
  p > 0 ? (
    <g transform={`translate(${x},${y}) scale(${p * dir},${p})`}>
      <Plate d="M-80,-44 L80,-44 L80,44 L-80,44Z" fill={ink.paper} w={5} off={4} />
      <path d="M-50,0 L30,0 M8,-24 L40,0 L8,24" stroke={ink.brick} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ) : null;

// ===================================================================================== Orrery

const PLANETS: { r: number; size: number; c: string; a0: number; sp: number }[] = [
  { r: 140, size: 16, c: ink.khaki, a0: 0.4, sp: 1.6 },
  { r: 220, size: 24, c: ink.mustard, a0: 2.2, sp: 1.2 },
  { r: 310, size: 28, c: ink.navy2, a0: 4.1, sp: 0.9 },
  { r: 400, size: 22, c: ink.brick, a0: 1.0, sp: 0.7 },
  { r: 520, size: 52, c: ink.khaki, a0: 3.3, sp: 0.45 },
  { r: 640, size: 42, c: ink.mustard, a0: 5.4, sp: 0.35 },
];
export const ORRERY_N = PLANETS.length;

/** A tilted orrery: the Sun, six planets on dashed orbits; `lit[i]` (0..1) switches on tiny window lights on planet i. */
export const Orrery: React.FC<{ cx: number; cy: number; f: number; lit: number[]; s?: number }> = ({ cx, cy, f, lit, s = 1 }) => (
  <g transform={`translate(${cx},${cy}) scale(${s})`}>
    {PLANETS.map((p, i) => (
      <ellipse key={`o${i}`} cx={0} cy={0} rx={p.r} ry={p.r * 0.34} fill="none" stroke={ink.paper} strokeWidth={3} strokeDasharray="10 12" opacity={0.45} />
    ))}
    {/* the Sun */}
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2 + f / 90;
      return <path key={i} d={`M${Math.cos(a) * 62},${Math.sin(a) * 62} L${Math.cos(a) * 86},${Math.sin(a) * 86}`} stroke={ink.mustard} strokeWidth={8} strokeLinecap="round" />;
    })}
    <circle r={54} fill={ink.mustard} stroke={k} strokeWidth={6} />
    <circle r={54} fill="url(#ht-brick)" opacity={0.25} />
    {PLANETS.map((p, i) => {
      const a = p.a0 + (f / 300) * p.sp;
      const x = Math.cos(a) * p.r;
      const y = Math.sin(a) * p.r * 0.34;
      const l = clamp01(lit[i] ?? 0);
      return (
        <g key={i} transform={`translate(${x.toFixed(1)},${y.toFixed(1)})`}>
          {l > 0 && <circle r={p.size + 6 + 8 * l} fill="none" stroke={ink.mustard} strokeWidth={5} opacity={0.9 * l} />}
          {l > 0 && <circle r={p.size + 22 + 6 * l} fill="none" stroke={ink.mustard} strokeWidth={3} strokeDasharray="4 10" opacity={0.7 * l} />}
          <circle r={p.size} fill={p.c} stroke={k} strokeWidth={5} />
          <circle r={p.size} fill="url(#ht-navy)" opacity={0.35} />
          {/* night side */}
          <path d={`M0,${-p.size} A${p.size},${p.size} 0 0 0 0,${p.size} A${p.size * 0.5},${p.size} 0 0 1 0,${-p.size}Z`} fill={ink.navy} opacity={0.6} />
          {/* window lights on the night side */}
          {l > 0 &&
            Array.from({ length: 4 }, (_, j) => (
              <rect key={j} x={-p.size * (0.3 + rnd(i * 5 + j, 2) * 0.55)} y={-p.size * 0.55 + j * p.size * 0.3} width={Math.max(4, p.size * 0.2)} height={Math.max(4, p.size * 0.2)} fill={ink.mustard} opacity={clamp01(l * 4 - j)} />
            ))}
        </g>
      );
    })}
  </g>
);

// ===================================================================================== Rat

/** A small ink-and-khaki rat, nose to the right when facing 1. (x, y) = feet. ≈ 220 long at scale 1. */
export const Rat: React.FC<{ x: number; y: number; scale?: number; dir?: 1 | -1; phase?: number }> = ({ x, y, scale = 1, dir = 1, phase = 0 }) => {
  const leg = Math.sin(phase * Math.PI * 2) * 10;
  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      <path d="M-70,-22 Q-130,-20 -150,-50 Q-170,-80 -200,-70" stroke={k} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M-70,-22 Q-130,-20 -150,-50 Q-170,-80 -200,-70" stroke={ink.skin} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d={`M-40,-10 L${-46 + leg},2 M30,-10 L${36 - leg},2`} stroke={k} strokeWidth={8} strokeLinecap="round" />
      <Plate d="M-80,-24 Q-74,-76 -10,-74 Q40,-72 62,-46 L96,-26 Q70,-8 40,-8 L-60,-6 Q-80,-8 -80,-24Z" fill={ink.khaki} w={5} off={3} ht="ht-navy" htOpacity={0.35} />
      <circle cx={30} cy={-74} r={16} fill={ink.skin} stroke={k} strokeWidth={4} />
      <circle cx={62} cy={-44} r={5} fill={k} />
      <circle cx={96} cy={-26} r={6} fill={ink.brick} stroke={k} strokeWidth={2} />
      <path d="M96,-26 l24,-10 M96,-26 l26,2" stroke={k} strokeWidth={2} />
    </g>
  );
};

// ===================================================================================== PrintShopWindow

/** A print-seller's window (centre x, ground gy), ≈ 1100 × 900: brick front, a sign, three framed man-bat prints. */
export const PrintShopWindow: React.FC<{ x: number; gy: number; f: number; shown: number[] }> = ({ x, gy, f, shown }) => {
  const top = gy - 900;
  return (
    <g>
      <Plate d={`M${x - 560},${gy} L${x - 560},${top} L${x + 560},${top} L${x + 560},${gy}Z`} fill={ink.navy2} w={6} off={6} ht="ht-navy" htOpacity={0.4} />
      <Plate d={`M${x - 500},${top + 40} L${x + 500},${top + 40} L${x + 500},${top + 160} L${x - 500},${top + 160}Z`} fill={ink.paper} w={5} off={4} ht="ht-khaki" htOpacity={0.2} />
      <text x={x} y={top + 130} textAnchor="middle" fontFamily={titleFont} fontSize={88} letterSpacing={8} fill={ink.brick}>
        PRINTS · ENGRAVINGS
      </text>
      {/* the window */}
      <Plate d={`M${x - 480},${gy - 80} L${x - 480},${top + 210} L${x + 480},${top + 210} L${x + 480},${gy - 80}Z`} fill={ink.mustard} w={8} off={0} ht="ht-brick" htOpacity={0.15} />
      <path d={`M${x - 160},${top + 210} L${x - 160},${gy - 80} M${x + 160},${top + 210} L${x + 160},${gy - 80}`} stroke={k} strokeWidth={6} />
      {[-320, 0, 320].map((dx, i) =>
        (shown[i] ?? 0) > 0 ? (
          <g key={dx} transform={`translate(${x + dx},${top + 420}) scale(${shown[i]})`}>
            <Lithograph x={0} y={0} scale={0.66} rot={(i - 1) * 2} phase={(f / 40 + i * 0.3) % 1} />
          </g>
        ) : null,
      )}
      {/* sill */}
      <Plate d={`M${x - 520},${gy - 80} L${x + 520},${gy - 80} L${x + 520},${gy - 50} L${x - 520},${gy - 50}Z`} fill={ink.paper} w={5} off={3} />
    </g>
  );
};
