import React from "react";
import { ink } from "../../kit/palette";
import { bodyFont, titleFont } from "../../kit/fonts";
import { ell, fmt, Limb, ParentScale, Plate, Pt, useFigureId } from "../../kit/figures/shared";
import { clamp01, rnd, Txt, useInk } from "./lfShared";
import { ManBat } from "./MoonCreatures";

/**
 * LF02 paper props: The Sun itself (the episode's spine) and everything printed around it.
 * Headlines, mastheads and titles are legible Anton / Oswald; body text is greeked bars.
 * All props are centred on (x, y) unless noted, drawn in local units and scaled.
 */

// ---- shared ---------------------------------------------------------------------------------------------------------

/** Greeked newspaper columns inside a box (local units). Deterministic per `seed`. */
export const Greek: React.FC<{ x0: number; y0: number; x1: number; y1: number; cols: number; gap?: number; line?: number; seed?: number; dark?: number; w: number; rules?: boolean }> = ({
  x0,
  y0,
  x1,
  y1,
  cols,
  gap = 16,
  line = 11,
  seed = 0,
  dark = 0.45,
  w,
  rules = true,
}) => {
  const cw = (x1 - x0 - gap * (cols - 1)) / cols;
  const rows = Math.floor((y1 - y0) / line);
  const d: string[] = [];
  for (let c = 0; c < cols; c++) {
    const cx = x0 + c * (cw + gap);
    for (let r = 0; r < rows; r++) {
      const v = rnd(r + c * 97, seed);
      if (v < 0.06) continue; // paragraph break
      const end = v > 0.88 ? cw * (0.3 + rnd(r, seed + c) * 0.5) : cw;
      const indent = rnd(r - 1 + c * 97, seed) < 0.06 ? cw * 0.08 : 0;
      d.push(`M${fmt(cx + indent)},${fmt(y0 + r * line + line * 0.5)} L${fmt(cx + end)},${fmt(y0 + r * line + line * 0.5)}`);
    }
  }
  const ruleD = Array.from({ length: cols - 1 }, (_, c) => {
    const rx = x0 + (c + 1) * cw + c * gap + gap / 2;
    return `M${fmt(rx)},${fmt(y0)} L${fmt(rx)},${fmt(y1)}`;
  }).join(" ");
  return (
    <g>
      <path d={d.join(" ")} stroke={ink.outline} strokeWidth={line * 0.42} opacity={dark} />
      {rules && cols > 1 && <path d={ruleD} stroke={ink.outline} strokeWidth={w * 0.3} opacity={0.6} />}
    </g>
  );
};

const PaperSheet: React.FC<{ hw: number; hh: number; w: number; off: number; tint?: number }> = ({ hw, hh, w, off, tint = 0.12 }) => (
  <Plate d={`M${-hw},${-hh} L${hw},${-hh} L${hw},${hh} L${-hw},${hh}Z`} fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={tint} />
);

// ===================================================================================== SunPage

export type SunPageProps = {
  /** Page centre. The page is 600 × 840 at scale 1. */
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  /**
   * Which of the six articles (1..6), or 0 for the cold-open front page (August 25, with a fold crease).
   * Sets the date and the default headline/subhead; day 4 has the larger, darker headline.
   */
  day?: number;
  /** Date line override, e.g. "SATURDAY, APRIL 13, 1844". Default from `day`. */
  date?: string;
  /** Headline override (Anton, may contain "\n"). Default "GREAT ASTRONOMICAL\nDISCOVERIES". */
  headline?: string;
  /** Subhead override (Oswald, may contain "\n"). */
  sub?: string;
  /** 0..1: mustard highlight boxes over the measurements in the columns (3.5 "it sounded like real science"). */
  highlight?: number;
  /** Small "[CONTINUED.]" / "VOL. II" furniture. Default true. */
  furniture?: boolean;
};

/** The six days of the series (Monday 31 follows the Sunday break). */
export const SUN_DATES: Record<number, string> = {
  0: "TUESDAY, AUGUST 25, 1835",
  1: "TUESDAY, AUGUST 25, 1835",
  2: "WEDNESDAY, AUGUST 26, 1835",
  3: "THURSDAY, AUGUST 27, 1835",
  4: "FRIDAY, AUGUST 28, 1835",
  5: "SATURDAY, AUGUST 29, 1835",
  6: "MONDAY, AUGUST 31, 1835",
};

const SUN_HEAD = "GREAT ASTRONOMICAL\nDISCOVERIES";
const SUN_SUB1 = "LATELY MADE BY SIR JOHN HERSCHEL, L.L.D. F.R.S. &c.\nAT THE CAPE OF GOOD HOPE.";
const HL_FIGURES = ["24 FEET", "7 TONS", "18 INCHES"];

/** The masthead title only ("THE SUN." between two rising-sun devices), baseline at y = 0, ≈ 580 × 110 at the default size. */
export const SunMasthead: React.FC<{ w: number; size?: number }> = ({ w, size = 108 }) => {
  const sun = (sx: number) => (
    <g transform={`translate(${fmt(sx)},${fmt(-size * 0.3)})`}>
      {Array.from({ length: 9 }, (_, i) => {
        const a = Math.PI + (i / 8) * Math.PI;
        return <path key={i} d={`M${fmt(Math.cos(a) * size * 0.2)},${fmt(Math.sin(a) * size * 0.2)} L${fmt(Math.cos(a) * size * 0.32)},${fmt(Math.sin(a) * size * 0.32)}`} stroke={ink.outline} strokeWidth={w * 0.4} />;
      })}
      <path d={`M${fmt(-size * 0.16)},0 A${fmt(size * 0.16)},${fmt(size * 0.16)} 0 0,1 ${fmt(size * 0.16)},0Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.4} />
      <path d={`M${fmt(-size * 0.3)},0 L${fmt(size * 0.3)},0`} stroke={ink.outline} strokeWidth={w * 0.4} />
    </g>
  );
  return (
    <g>
      {/* a little rising-sun device either side of the title */}
      {sun(-size * 2.42)}
      {sun(size * 2.42)}
      <text x={0} y={0} textAnchor="middle" fontFamily={titleFont} fontSize={size} letterSpacing={size * 0.05} fill={ink.outline}>
        THE SUN.
      </text>
    </g>
  );
};

const lines = (s: string) => s.split("\n");

/** A page of The Sun, New York, August 1835: masthead, date line, Anton headline, greeked columns. */
export const SunPage: React.FC<SunPageProps> = ({ x, y, scale = 1, rot = 0, day = 1, date, headline, sub, highlight = 0, furniture = true }) => {
  const { w, off, lod } = useInk(scale, 0.25);
  const k = ink.outline;
  const d = Math.max(0, Math.min(6, Math.round(day)));
  const big = d === 4;
  const head = lines(headline ?? SUN_HEAD);
  const subT = lines(sub ?? (d <= 1 ? SUN_SUB1 : "[CONTINUED.]"));
  const hs = big ? 78 : 62;
  const headTop = -196;
  const headBottom = headTop + head.length * hs * 1.02;
  const subTop = headBottom + 18;
  const colTop = subTop + subT.length * 24 + 22;
  const hl = clamp01(highlight);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <PaperSheet hw={300} hh={420} w={w} off={off} />
      {/* top furniture */}
      {furniture && !lod && (
        <g>
          <Txt x={-270} y={-384} size={17} anchor="start" spacing={1}>VOL. II.</Txt>
          <Txt x={270} y={-384} size={17} anchor="end" spacing={1}>PRICE ONE CENT.</Txt>
        </g>
      )}
      <g transform="translate(0,-286)">
        <SunMasthead w={w} />
      </g>
      <path d="M-276,-268 L276,-268 M-276,-261 L276,-261" stroke={k} strokeWidth={w * 0.4} />
      <text x={0} y={-236} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} letterSpacing={1.5} fill={k}>
        {`NEW-YORK, ${date ?? SUN_DATES[d]}.`}
      </text>
      <path d="M-276,-224 L276,-224" stroke={k} strokeWidth={w * 0.4} />
      {/* headline */}
      {head.map((ln, i) => (
        <text key={i} x={0} y={headTop + (i + 0.86) * hs * 1.02} textAnchor="middle" fontFamily={titleFont} fontSize={hs} letterSpacing={1} fill={k} textLength={ln.length > 14 ? 540 : undefined} lengthAdjust="spacingAndGlyphs">
          {ln}
        </text>
      ))}
      {subT.map((ln, i) => (
        <text key={i} x={0} y={subTop + (i + 0.8) * 24} textAnchor="middle" fontFamily={bodyFont} fontWeight={500} fontSize={18} letterSpacing={0.8} fill={k}>
          {ln}
        </text>
      ))}
      <path d={`M-120,${colTop - 10} L120,${colTop - 10}`} stroke={k} strokeWidth={w * 0.4} />
      {/* the dense columns */}
      <Greek x0={-276} y0={colTop} x1={276} y1={396} cols={4} seed={d * 13 + 3} dark={big ? 0.72 : 0.45} w={w} />
      {/* the measurements, highlighted */}
      {hl > 0 &&
        HL_FIGURES.map((f, i) => {
          const bx = -276 + (i % 4) * 142 + 6 + (i === 2 ? 142 : 0);
          const by = colTop + 40 + i * 92;
          return (
            <g key={f} opacity={clamp01(hl * 3 - i)}>
              <rect x={bx - 4} y={by - 18} width={124} height={28} fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} />
              <text x={bx + 58} y={by + 2} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={19} letterSpacing={1} fill={k}>
                {f}
              </text>
            </g>
          );
        })}
      {/* the cold-open copy has been folded and dropped */}
      {d === 0 && (
        <g>
          <path d="M-300,40 L300,40" stroke={k} strokeWidth={w * 0.5} opacity={0.35} />
          <rect x={-300} y={40} width={600} height={380} fill="url(#ht-khaki)" opacity={0.18} />
        </g>
      )}
    </g>
  );
};

// ===================================================================================== Pamphlet

export type PamphletProps = {
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  /** Copies stacked beneath (0 = a single pamphlet). Default 0. */
  stack?: number;
};

/** The series reprinted as a pamphlet (1835), ≈ 300 × 420 at scale 1. */
export const Pamphlet: React.FC<PamphletProps> = ({ x, y, scale = 1, rot = 0, stack = 0 }) => {
  const { screen, w, off, lod } = useInk(scale, 0.25);
  const k = ink.outline;
  const n = Math.min(30, Math.max(0, Math.round(stack)));
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${fmt(((i * 7) % 5) - 2)},${fmt((n - i) * 7)}) rotate(${fmt(((i * 13) % 5) - 2)})`}>
          <Plate d="M-150,-210 L150,-210 L150,210 L-150,210Z" fill={ink.paper} w={w * 0.8} off={0} ht="ht-khaki" htOpacity={0.25} />
        </g>
      ))}
      <PaperSheet hw={150} hh={210} w={w} off={off} tint={0.2} />
      <rect x={-134} y={-194} width={268} height={388} fill="none" stroke={k} strokeWidth={w * 0.5} />
      <rect x={-126} y={-186} width={252} height={372} fill="none" stroke={k} strokeWidth={w * 0.25} />
      {!lod && (
        <g>
          <text x={0} y={-140} textAnchor="middle" fontFamily={titleFont} fontSize={40} fill={k}>
            GREAT
          </text>
          <text x={0} y={-100} textAnchor="middle" fontFamily={titleFont} fontSize={30} fill={k}>
            ASTRONOMICAL
          </text>
          <text x={0} y={-62} textAnchor="middle" fontFamily={titleFont} fontSize={34} fill={ink.brick}>
            DISCOVERIES
          </text>
          <Txt x={0} y={-36} size={12} spacing={0.6}>LATELY MADE BY SIR JOHN HERSCHEL</Txt>
          <Txt x={0} y={-20} size={12} spacing={0.6}>AT THE CAPE OF GOOD HOPE</Txt>
        </g>
      )}
      {/* a little engraved roundel of a man-bat */}
      <circle cx={0} cy={56} r={62} fill={ink.navy} stroke={k} strokeWidth={w * 0.6} />
      <ParentScale.Provider value={screen}>
        <ManBat x={0} y={100} scale={0.19} pose="wings" />
      </ParentScale.Provider>
      {!lod && (
        <g>
          <Txt x={0} y={150} size={14} spacing={1}>NEW-YORK:</Txt>
          <Txt x={0} y={168} size={13} spacing={1} weight={500}>PRINTED AT THE SUN OFFICE · 1835</Txt>
        </g>
      )}
    </g>
  );
};

// ===================================================================================== HeraldMasthead

export type HeraldMastheadProps = {
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  /** Title text. Default "THE HERALD". */
  name?: string;
  /** Show a strip of columns under the masthead (a torn top-of-page). Default true. */
  page?: boolean;
};

/** The rival: the top of a Herald page, ≈ 640 × 300 at scale 1 (title ≈ 640 × 150 without the page). */
export const HeraldMasthead: React.FC<HeraldMastheadProps> = ({ x, y, scale = 1, rot = 0, name = "THE HERALD", page = true }) => {
  const { w, off, lod } = useInk(scale, 0.25);
  const k = ink.outline;
  const hh = page ? 150 : 78;
  const torn = Array.from({ length: 17 }, (_, i) => `L${fmt(320 - i * 40)},${fmt(hh + (i % 2 ? 8 : -4))}`).join(" ");
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <g transform={`translate(${off},${off * 0.7})`}>
        <path d={`M-320,-150 L320,-150 L320,${hh} ${torn} L-320,-150Z`} fill={ink.paper} />
        <path d={`M-320,-150 L320,-150 L320,${hh} ${torn} L-320,-150Z`} fill="url(#ht-khaki)" opacity={0.2} />
      </g>
      <path d={`M-320,-150 L320,-150 L320,${hh} ${torn} L-320,-150Z`} fill="none" stroke={k} strokeWidth={w} strokeLinejoin="round" />
      {/* an engraved eagle-less, plain black-letter-ish band: navy title on a ruled band */}
      <text x={0} y={-48} textAnchor="middle" fontFamily={titleFont} fontSize={96} letterSpacing={4} fill={ink.navy}>
        {name}
      </text>
      <path d="M-296,-32 L296,-32 M-296,-25 L296,-25" stroke={k} strokeWidth={w * 0.4} />
      {!lod && (
        <text x={0} y={-4} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={20} letterSpacing={1.5} fill={k}>
          NEW-YORK, 1835 · PRICE ONE CENT
        </text>
      )}
      <path d="M-296,8 L296,8" stroke={k} strokeWidth={w * 0.4} />
      {page && <Greek x0={-296} y0={24} x1={296} y1={hh - 10} cols={4} seed={71} w={w} />}
    </g>
  );
};

// ===================================================================================== CirculationChart

export type CirculationChartProps = {
  x: number;
  y: number;
  scale?: number;
  /** 0..1: how much of the Sun's line has been drawn, left to right (1833 → 1836). */
  value?: number;
  /** Faint dashed flat lines for the six-cent papers. Default true. */
  rivals?: boolean;
  /** Title over the chart. Default "THE SUN · COPIES SOLD". */
  title?: string;
};

/** Sun line points in chart units (x 0..1 across 1833–36, y 0..1 up). The August 1835 jump sits at x ≈ 0.72. */
const SUN_LINE: Pt[] = [
  [0, 0.05],
  [0.12, 0.12],
  [0.25, 0.22],
  [0.4, 0.33],
  [0.55, 0.42],
  [0.68, 0.48],
  [0.72, 0.5],
  [0.74, 0.86],
  [0.78, 0.9],
  [0.84, 0.8],
  [0.92, 0.84],
  [1, 0.92],
];

/** A hand-ruled ledger chart of The Sun's sales climbing (no y numbers: the shape is the claim). ≈ 680 × 460. */
export const CirculationChart: React.FC<CirculationChartProps> = ({ x, y, scale = 1, value = 1, rivals = true, title = "THE SUN · COPIES SOLD" }) => {
  const { w, off, lod } = useInk(scale, 0.25);
  const k = ink.outline;
  const v = clamp01(value);
  const X0 = -280;
  const X1 = 300;
  const Y0 = 170;
  const Y1 = -150;
  const P = (p: Pt): Pt => [X0 + p[0] * (X1 - X0), Y0 + p[1] * (Y1 - Y0)];
  // clip the line at x = v
  const pts: Pt[] = [];
  for (let i = 0; i < SUN_LINE.length; i++) {
    const p = SUN_LINE[i];
    if (p[0] <= v) pts.push(p);
    else {
      const q = SUN_LINE[i - 1];
      const u = (v - q[0]) / (p[0] - q[0]);
      pts.push([v, q[1] + (p[1] - q[1]) * u]);
      break;
    }
  }
  const lineD = pts.map((p, i) => `${i ? "L" : "M"}${fmt(P(p)[0])},${fmt(P(p)[1])}`).join(" ");
  const tip = P(pts[pts.length - 1]);
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <PaperSheet hw={340} hh={230} w={w} off={off} tint={0.18} />
      {/* ledger grid */}
      {!lod && Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${X0},${fmt(Y0 - i * 50)} L${X1},${fmt(Y0 - i * 50)}`} stroke={ink.navy2} strokeWidth={w * 0.25} opacity={0.35} />)}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path d={`M${fmt(X0 + (i / 3) * (X1 - X0))},${Y0} L${fmt(X0 + (i / 3) * (X1 - X0))},${Y1}`} stroke={ink.brick} strokeWidth={w * 0.25} opacity={0.4} />
          <Txt x={X0 + (i / 3) * (X1 - X0)} y={Y0 + 30} size={20} spacing={1}>{`${1833 + i}`}</Txt>
        </g>
      ))}
      <path d={`M${X0},${Y1 - 10} L${X0},${Y0} L${X1 + 10},${Y0}`} stroke={k} strokeWidth={w * 0.8} fill="none" />
      <Txt x={0} y={-180} size={24} spacing={2}>{title}</Txt>
      {rivals && <path d={`M${X0},${fmt(Y0 - 40)} L${X1},${fmt(Y0 - 44)}`} stroke={k} strokeWidth={w * 0.5} strokeDasharray="10 10" opacity={0.6} />}
      {rivals && !lod && <Txt x={X1 - 4} y={Y0 - 56} size={14} anchor="end" spacing={1} weight={500}>SIX-CENT PAPERS</Txt>}
      {/* the Sun's line */}
      {pts.length > 1 && <path d={lineD} stroke={k} strokeWidth={w * 2.2} fill="none" strokeLinejoin="round" strokeLinecap="round" />}
      {pts.length > 1 && <path d={lineD} stroke={ink.brick} strokeWidth={w * 1.1} fill="none" strokeLinejoin="round" strokeLinecap="round" />}
      {v > 0.01 && (
        <g transform={`translate(${fmt(tip[0])},${fmt(tip[1])})`}>
          <circle r={16} fill={ink.mustard} stroke={k} strokeWidth={w * 0.5} />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return <path key={i} d={`M${fmt(Math.cos(a) * 20)},${fmt(Math.sin(a) * 20)} L${fmt(Math.cos(a) * 28)},${fmt(Math.sin(a) * 28)}`} stroke={k} strokeWidth={w * 0.4} />;
          })}
        </g>
      )}
    </g>
  );
};

// ===================================================================================== HandPress

export type HandPressProps = {
  /** Ground under the press. ≈ 560 wide × 520 tall at scale 1. */
  x: number;
  y: number;
  scale?: number;
  /** 0..1 loop: the bar is pulled and the platen comes down (0.5), then back up. Use (frame / 30) % 1. */
  pullT?: number;
  /** A printed Sun lying on the tympan. Default true. */
  sheet?: boolean;
};

/** Where the bar's handle is at pull `t` (press-local): put BenDay so that his BENDAY_GRIP lands here. */
export const handPressBarEnd = (pullT: number): Pt => {
  const p = Math.sin(clamp01(pullT) * Math.PI);
  const a = (-10 + p * 44) * (Math.PI / 180);
  return [fmt(-90 - Math.cos(a) * 170), fmt(-300 + Math.sin(a) * 170)];
};

/** An 1830s Washington-type iron hand press: arched frame, platen on a toggle, bed on rails, the bar to the left (pressman's side). */
export const HandPress: React.FC<HandPressProps> = ({ x, y, scale = 1, pullT = 0, sheet = true }) => {
  const { w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const p = Math.sin(clamp01(pullT) * Math.PI);
  const platenY = -262 + p * 30;
  const bar = handPressBarEnd(pullT);
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* rails and bed running out to the right */}
      <Plate d="M-200,-172 L270,-172 L270,-150 L-200,-150Z" fill={k} w={w} off={0} />
      <Limb d="M250,-150 L250,0 M-190,-150 L-190,0" width={12} color={ink.khaki} w={w * 0.7} off={0} />
      {/* the arched iron frame */}
      <Plate d="M-120,0 L-80,0 L-80,-380 Q0,-440 80,-380 L80,0 L120,0 L120,-390 Q0,-480 -120,-390Z" fill={k} w={w} off={0} />
      {!lod && <path d="M-100,-20 L-100,-380 Q0,-450 100,-380 L100,-20" stroke={ink.navy2} strokeWidth={w * 0.8} fill="none" opacity={0.9} />}
      <Plate d="M-26,-450 Q0,-482 26,-450Z" fill={ink.mustard} w={w * 0.7} off={0} />
      {/* toggle + platen */}
      <Limb d={`M0,-400 L0,${fmt(platenY - 8)}`} width={18} color={ink.navy2} w={w * 0.7} off={0} />
      <Plate d={`M-74,${fmt(platenY)} L74,${fmt(platenY)} L74,${fmt(platenY + 22)} L-74,${fmt(platenY + 22)}Z`} fill={ink.navy2} w={w} off={off * 0.4} ht="ht-navy" htOpacity={0.5} />
      {/* tympan and sheet */}
      <Plate d="M-90,-184 L150,-184 L150,-172 L-90,-172Z" fill={ink.khaki} w={w * 0.7} off={0} />
      {sheet && <Plate d="M-70,-192 L120,-192 L120,-184 L-70,-184Z" fill={ink.paper} w={w * 0.5} off={0} />}
      {/* the rounce (bed crank) out front */}
      <g transform="translate(232,-196)">
        <circle r={20} fill={ink.mustard} stroke={k} strokeWidth={w * 0.6} />
        <Limb d="M0,0 L26,-26" width={6} color={k} w={w * 0.4} off={0} />
      </g>
      {/* the bar: pivots at the frame's left, handle swings toward the pressman */}
      <Limb d={`M-90,-300 L${bar[0]},${bar[1]}`} width={12} color={k} w={w * 0.7} off={0} />
      <Limb d={`M${bar[0] + 14},${fmt(bar[1] + 2)} L${bar[0] - 18},${fmt(bar[1] - 2)}`} width={18} color={ink.khaki} w={w * 0.7} off={0} />
      <circle cx={-90} cy={-300} r={10} fill={ink.mustard} stroke={k} strokeWidth={w * 0.5} />
    </g>
  );
};

// ===================================================================================== SpecimenLabel

export type SpecimenLabelProps = {
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  /** The name, Anton. Default "VESPERTILIO-HOMO". */
  text?: string;
  /** Second line, Oswald. Default "THE MAN-BAT · LUNAR SPECIMEN". Pass "" to omit. */
  sub?: string;
};

/** A natural-history specimen card, pinned at the top; ≈ (text width + 80) × 170 at scale 1. */
export const SpecimenLabel: React.FC<SpecimenLabelProps> = ({ x, y, scale = 1, rot = 0, text = "VESPERTILIO-HOMO", sub = "THE MAN-BAT · LUNAR SPECIMEN" }) => {
  const { w, off } = useInk(scale, 0.25);
  const k = ink.outline;
  const hw = Math.max(200, text.length * 34 * 0.5 + 44);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <Plate d={`M${-hw},-80 L${hw},-80 L${hw},80 L${-hw},80Z`} fill={ink.paper} w={w} off={off} ht="ht-mustard" htOpacity={0.15} />
      <rect x={-hw + 14} y={-66} width={hw * 2 - 28} height={132} fill="none" stroke={k} strokeWidth={w * 0.5} />
      <rect x={-hw + 20} y={-60} width={hw * 2 - 40} height={120} fill="none" stroke={ink.brick} strokeWidth={w * 0.3} />
      <Txt x={-hw + 34} y={-30} size={16} anchor="start" spacing={1} weight={500} fill={ink.brick}>{"No. 4"}</Txt>
      <text x={0} y={sub ? 18 : 26} textAnchor="middle" fontFamily={titleFont} fontSize={56} letterSpacing={2} fill={k} textLength={Math.min(text.length * 31, hw * 2 - 70)} lengthAdjust="spacingAndGlyphs">
        {text}
      </text>
      {sub && <Txt x={0} y={52} size={18} spacing={1.5} weight={500}>{sub}</Txt>}
      {/* the pin */}
      <circle cx={0} cy={-80} r={10} fill={ink.brick} stroke={k} strokeWidth={w * 0.5} />
      <circle cx={-3} cy={-83} r={3} fill={ink.paper} />
    </g>
  );
};

// ===================================================================================== JournalCover

export type JournalCoverProps = {
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  /** 0..1 fades the cover away (2.3: the journal had stopped publishing). Default 0. */
  fade?: number;
};

/** "The Edinburgh Journal of Science", which The Sun claimed as its source. ≈ 320 × 440. */
export const JournalCover: React.FC<JournalCoverProps> = ({ x, y, scale = 1, rot = 0, fade = 0 }) => {
  const { w, off, lod } = useInk(scale, 0.25);
  const k = ink.outline;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`} opacity={fmt(1 - clamp01(fade) * 0.85)}>
      <Plate d="M-160,-220 L160,-220 L160,220 L-160,220Z" fill={ink.khaki} w={w} off={off} ht="ht-navy" htOpacity={0.2} />
      <Plate d="M-136,-196 L136,-196 L136,196 L-136,196Z" fill={ink.paper} w={w * 0.6} off={0} ht="ht-khaki" htOpacity={0.15} />
      <rect x={-126} y={-186} width={252} height={372} fill="none" stroke={k} strokeWidth={w * 0.3} />
      <Txt x={0} y={-134} size={20} spacing={2}>THE</Txt>
      <text x={0} y={-82} textAnchor="middle" fontFamily={titleFont} fontSize={48} letterSpacing={2} fill={k}>
        EDINBURGH
      </text>
      <text x={0} y={-30} textAnchor="middle" fontFamily={titleFont} fontSize={44} letterSpacing={1} fill={ink.brick}>
        JOURNAL
      </text>
      <Txt x={0} y={4} size={20} spacing={2}>OF</Txt>
      <text x={0} y={56} textAnchor="middle" fontFamily={titleFont} fontSize={52} letterSpacing={3} fill={k}>
        SCIENCE
      </text>
      {!lod && (
        <g>
          <path d="M-80,82 L80,82" stroke={k} strokeWidth={w * 0.4} />
          <Txt x={0} y={112} size={16} spacing={1.5} weight={500}>SUPPLEMENT</Txt>
          <Txt x={0} y={166} size={15} spacing={1.5} weight={500}>EDINBURGH</Txt>
        </g>
      )}
    </g>
  );
};

// ===================================================================================== GrantPortrait

export type GrantPortraitProps = {
  x: number;
  y: number;
  scale?: number;
  /** Name plate text. Default "DR. ANDREW GRANT". */
  name?: string;
};

/** An oval portrait frame with nobody in it: a dashed, empty silhouette and a question mark. ≈ 320 × 430. */
export const GrantPortrait: React.FC<GrantPortraitProps> = ({ x, y, scale = 1, name = "DR. ANDREW GRANT" }) => {
  const { w, off } = useInk(scale, 0.25);
  const k = ink.outline;
  const clip = useFigureId("grant");
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <Plate d={ell(0, -20, 150, 190)} fill={ink.mustard} w={w} off={off} ht="ht-brick" htOpacity={0.25} />
      <Plate d={ell(0, -20, 124, 164)} fill={ink.navy} w={w * 0.7} off={0} ht="ht-navy" htOpacity={0.4} />
      <defs>
        <clipPath id={clip}>
          <path d={ell(0, -20, 124, 164)} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <path d="M-120,150 Q-110,30 -40,20 Q-70,-10 -70,-60 Q-70,-130 0,-134 Q70,-130 70,-60 Q70,-10 40,20 Q110,30 120,150Z" fill="none" stroke={ink.paper} strokeWidth={w * 0.8} strokeDasharray="14 12" opacity={0.8} />
      </g>
      <text x={0} y={-24} textAnchor="middle" fontFamily={titleFont} fontSize={120} fill={ink.mustard} stroke={k} strokeWidth={w * 0.6}>
        ?
      </text>
      <Plate d="M-130,176 L130,176 L130,214 L-130,214Z" fill={ink.paper} w={w * 0.7} off={0} />
      <Txt x={0} y={204} size={22} spacing={1.5}>{name}</Txt>
    </g>
  );
};

// ===================================================================================== CelestialBook

export type CelestialBookProps = {
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  /** Title on the cover. Default "CELESTIAL SCENERY". */
  title?: string;
  /** A big figure printed on the open page beside it (e.g. the author's estimate). Omit for none. */
  figure?: string;
  /** Second line under the figure. Default "INHABITANTS OF THE MOON". */
  figureLabel?: string;
};

/** A popular astronomy book of the 1830s, closed cover on the left, an open page with a big number on the right. */
export const CelestialBook: React.FC<CelestialBookProps> = ({ x, y, scale = 1, rot = 0, title = "CELESTIAL SCENERY", figure, figureLabel = "INHABITANTS OF THE MOON" }) => {
  const { w, off, lod } = useInk(scale, 0.25);
  const k = ink.outline;
  const words = title.split(" ");
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <Plate d="M-170,-220 L150,-220 L150,220 L-170,220Z" fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
      <Plate d="M-170,-220 L-140,-220 L-140,220 L-170,220Z" fill={ink.brick} w={w * 0.7} off={0} />
      <rect x={-120} y={-196} width={250} height={392} fill="none" stroke={ink.mustard} strokeWidth={w * 0.6} />
      {words.map((wd, i) => (
        <text key={i} x={5} y={-90 + i * 64} textAnchor="middle" fontFamily={titleFont} fontSize={wd.length > 9 ? 46 : 56} letterSpacing={2} fill={ink.mustard}>
          {wd}
        </text>
      ))}
      {!lod && (
        <g>
          {[[-30, 80, 6], [40, 110, 4], [10, 140, 8], [-50, 150, 3], [60, 70, 5]].map(([sx, sy, r], i) => (
            <circle key={i} cx={sx} cy={sy} r={r} fill={ink.paper} />
          ))}
          <circle cx={40} cy={30 + words.length * 20} r={26} fill={ink.paper} stroke={k} strokeWidth={w * 0.4} />
        </g>
      )}
      {figure && (
        <g transform="translate(400,0)">
          <PaperSheet hw={210} hh={150} w={w} off={off} tint={0.15} />
          <Greek x0={-180} y0={-126} x1={180} y1={-70} cols={1} seed={9} w={w} />
          <text x={0} y={22} textAnchor="middle" fontFamily={titleFont} fontSize={figure.length > 9 ? 58 : 76} fill={ink.brick} textLength={Math.min(360, figure.length * 40)} lengthAdjust="spacingAndGlyphs">
            {figure}
          </text>
          <Txt x={0} y={64} size={20} spacing={1.5}>{figureLabel}</Txt>
          <Greek x0={-180} y0={86} x1={180} y1={130} cols={1} seed={10} w={w} />
        </g>
      )}
    </g>
  );
};

// ===================================================================================== MessengerMag

export type MessengerMagProps = {
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  /** Story title on the cover. Default "HANS PHAALL". */
  story?: string;
};

/** Poe's magazine, the Southern Literary Messenger (Richmond, June 1835), with his Moon-voyage tale and a balloon roundel. ≈ 320 × 440. */
export const MessengerMag: React.FC<MessengerMagProps> = ({ x, y, scale = 1, rot = 0, story = "HANS PHAALL" }) => {
  const { screen, w, off, lod } = useInk(scale, 0.25);
  const k = ink.outline;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <PaperSheet hw={160} hh={220} w={w} off={off} tint={0.25} />
      <rect x={-140} y={-200} width={280} height={400} fill="none" stroke={k} strokeWidth={w * 0.4} />
      <Txt x={0} y={-166} size={18} spacing={2}>THE</Txt>
      <text x={0} y={-124} textAnchor="middle" fontFamily={titleFont} fontSize={40} letterSpacing={2} fill={k}>
        SOUTHERN
      </text>
      <text x={0} y={-84} textAnchor="middle" fontFamily={titleFont} fontSize={40} letterSpacing={2} fill={k}>
        LITERARY
      </text>
      <text x={0} y={-44} textAnchor="middle" fontFamily={titleFont} fontSize={40} letterSpacing={2} fill={ink.brick}>
        MESSENGER
      </text>
      <path d="M-100,-28 L100,-28" stroke={k} strokeWidth={w * 0.4} />
      <circle cx={0} cy={56} r={62} fill={ink.navy} stroke={k} strokeWidth={w * 0.6} />
      <ParentScale.Provider value={screen}>
        <Balloon x={0} y={64} scale={0.26} kind="round" />
      </ParentScale.Provider>
      <circle cx={34} cy={20} r={12} fill={ink.paper} stroke={k} strokeWidth={w * 0.3} />
      <Txt x={0} y={150} size={24} spacing={1.5}>{story}</Txt>
      {!lod && <Txt x={0} y={178} size={14} spacing={1.5} weight={500}>RICHMOND · JUNE 1835</Txt>}
    </g>
  );
};

// ===================================================================================== Balloon

export type BalloonProps = {
  x: number;
  y: number;
  scale?: number;
  /** "round": Hans Phaall's Moon balloon; "airship": the 1844 hoax's elongated balloon with a screw and rudder. */
  kind?: "round" | "airship";
  /** 0..1 loop: sway, propeller turn. */
  phase?: number;
};

/** A gas balloon with net and car. ≈ 260 × 380 ("round") or 480 × 300 ("airship") at scale 1; (x, y) is the envelope's centre. */
export const Balloon: React.FC<BalloonProps> = ({ x, y, scale = 1, kind = "airship", phase = 0 }) => {
  const { w, off, lod } = useInk(scale, 0.25);
  const k = ink.outline;
  const a = phase * Math.PI * 2;
  const sway = Math.sin(a) * 3;
  if (kind === "round") {
    return (
      <g transform={`translate(${x},${y}) rotate(${fmt(sway)}) scale(${scale})`}>
        <Plate d="M0,-160 Q120,-160 120,-40 Q120,40 30,90 L-30,90 Q-120,40 -120,-40 Q-120,-160 0,-160Z" fill={ink.brick} w={w} off={off} ht="ht-mustard" htOpacity={0.3} />
        {!lod && <path d="M0,-160 L0,90 M-60,-148 Q-80,-20 -30,90 M60,-148 Q80,-20 30,90 M-118,-40 Q0,-20 118,-40" stroke={ink.mustard} strokeWidth={w * 0.6} fill="none" />}
        <path d="M-30,90 L-26,150 M30,90 L26,150 M0,90 L0,150" stroke={k} strokeWidth={w * 0.4} />
        <Plate d="M-34,150 L34,150 L28,190 L-28,190Z" fill={ink.khaki} w={w * 0.8} off={0} />
      </g>
    );
  }
  return (
    <g transform={`translate(${x},${y}) rotate(${fmt(sway)}) scale(${scale})`}>
      <Plate d={ell(0, 0, 220, 90)} fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={0.35} />
      {!lod && (
        <g stroke={k} strokeWidth={w * 0.3} fill="none" opacity={0.55}>
          {[-150, -90, -30, 30, 90, 150].map((nx) => (
            <path key={nx} d={`M${nx},${fmt(-Math.sqrt(1 - (nx / 220) ** 2) * 90)} Q${nx * 0.9},0 ${nx * 0.6},${fmt(Math.sqrt(1 - (nx / 220) ** 2) * 90 + 40)}`} />
          ))}
        </g>
      )}
      {/* the car slung beneath */}
      <path d="M-120,70 L-80,150 M120,70 L80,150 M-40,88 L-40,150 M40,88 L40,150" stroke={k} strokeWidth={w * 0.4} />
      <Plate d="M-90,150 L90,150 L80,182 L-80,182Z" fill={ink.khaki} w={w * 0.8} off={off * 0.4} ht="ht-navy" htOpacity={0.3} />
      {/* rudder and the Archimedean screw at the stern */}
      <Plate d="M-210,40 L-290,10 L-290,80 L-210,70Z" fill={ink.brick} w={w * 0.7} off={0} />
      <Limb d="M90,166 L170,166" width={6} color={k} w={w * 0.4} off={0} />
      <g transform={`translate(176,166) scale(${fmt(Math.cos(a * 4))},1)`}>
        <Plate d="M0,-28 Q14,-14 0,0 Q-14,14 0,28 Q8,14 0,0 Q-8,-14 0,-28Z" fill={ink.mustard} w={w * 0.6} off={0} />
      </g>
    </g>
  );
};

// ===================================================================================== LetterPile

export type LetterPileProps = {
  /** Base of the pile. */
  x: number;
  y: number;
  scale?: number;
  /** Letters in the pile (0–60). Default 12. Animate it upward for 4.10. */
  count?: number;
};

/** Sealed letters piling up on Herschel's desk; ≈ 300 wide, ≈ 8 px per letter tall. */
export const LetterPile: React.FC<LetterPileProps> = ({ x, y, scale = 1, count = 12 }) => {
  const { w, lod } = useInk(scale, 0.25);
  const k = ink.outline;
  const n = Math.max(0, Math.min(60, Math.floor(count)));
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {Array.from({ length: n }, (_, i) => {
        const lx = (rnd(i, 81) - 0.5) * 70;
        const ly = -i * 9 - 18;
        const r = (rnd(i, 82) - 0.5) * 18;
        return (
          <g key={i} transform={`translate(${fmt(lx)},${fmt(ly)}) rotate(${fmt(r)})`}>
            <path d="M-110,-22 L110,-22 L110,22 L-110,22Z" fill={ink.paper} stroke={k} strokeWidth={w * 0.6} strokeLinejoin="round" />
            {!lod && <path d="M-110,-22 L0,6 L110,-22" fill="none" stroke={k} strokeWidth={w * 0.3} opacity={0.6} />}
            <circle cx={0} cy={6} r={8} fill={ink.brick} stroke={k} strokeWidth={w * 0.3} />
          </g>
        );
      })}
    </g>
  );
};

// ===================================================================================== Lithograph

export type LithographProps = {
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  /** Caption under the picture. Default "LUNAR ANIMALS AND OTHER OBJECTS". */
  caption?: string;
  /** 0..1 loop for the little man-bats. */
  phase?: number;
};

/** A framed print of the man-bats, as sold in 1835 print shops. ≈ 420 × 340. */
export const Lithograph: React.FC<LithographProps> = ({ x, y, scale = 1, rot = 0, caption = "LUNAR ANIMALS AND OTHER OBJECTS", phase = 0 }) => {
  const { screen, w, off, lod } = useInk(scale, 0.25);
  const k = ink.outline;
  const clip = useFigureId("litho");
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <Plate d="M-210,-170 L210,-170 L210,170 L-210,170Z" fill={ink.khaki} w={w} off={off} ht="ht-brick" htOpacity={0.3} />
      <Plate d="M-186,-146 L186,-146 L186,146 L-186,146Z" fill={ink.paper} w={w * 0.6} off={0} />
      <defs>
        <clipPath id={clip}>
          <rect x={-170} y={-130} width={340} height={210} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect x={-170} y={-130} width={340} height={210} fill={ink.navy} />
        <path d="M-170,40 Q-60,20 40,36 Q120,46 170,30 L170,80 L-170,80Z" fill={ink.khaki} />
        {/* trees */}
        {[-150, -126, 130, 154].map((tx) => (
          <path key={tx} d={`M${tx},-30 L${tx + 16},34 L${tx - 16},34Z`} fill={ink.navy2} stroke={k} strokeWidth={w * 0.4} />
        ))}
        <ParentScale.Provider value={screen}>
          <ManBat x={-60} y={56} scale={0.34} pose="talk" phase={phase} />
          <ManBat x={30} y={58} scale={0.34} pose="wings" facing="left" phase={phase + 0.3} />
          <ManBat x={96} y={-20} scale={0.18} pose="wings" phase={phase + 0.6} />
        </ParentScale.Provider>
      </g>
      <rect x={-170} y={-130} width={340} height={210} fill="none" stroke={k} strokeWidth={w * 0.5} />
      {!lod && <Txt x={0} y={114} size={17} spacing={1.2}>{caption}</Txt>}
    </g>
  );
};

// ===================================================================================== PriceCard

export type PriceCardProps = {
  x: number;
  y: number;
  scale?: number;
  /** Front and back text. Default "6¢" → "1¢". */
  front?: string;
  back?: string;
  /** 0..1: the card flips over (front at 0, back at 1). */
  flip?: number;
};

/** A swing-tag price card that flips from one price to another. ≈ 220 × 160. */
export const PriceCard: React.FC<PriceCardProps> = ({ x, y, scale = 1, front = "6¢", back = "1¢", flip = 0 }) => {
  const { w, off } = useInk(scale, 0.25);
  const f = clamp01(flip);
  const sx = Math.cos(f * Math.PI);
  const showBack = sx < 0;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <g transform={`scale(${fmt(Math.max(0.02, Math.abs(sx)))},1)`}>
        <Plate d="M-110,-80 L80,-80 L110,0 L80,80 L-110,80Z" fill={showBack ? ink.mustard : ink.paper} w={w} off={off} ht={showBack ? "ht-brick" : "ht-khaki"} htOpacity={0.25} />
        <circle cx={76} cy={0} r={9} fill={ink.paper} stroke={ink.outline} strokeWidth={w * 0.5} />
        <text x={-20} y={40} textAnchor="middle" fontFamily={titleFont} fontSize={112} fill={showBack ? ink.brick : ink.outline}>
          {showBack ? back : front}
        </text>
      </g>
    </g>
  );
};

// ===================================================================================== HeadlineStrip

export type HeadlineStripProps = {
  x: number;
  y: number;
  scale?: number;
  rot?: number;
  /** Headline text (Anton, one line). */
  text: string;
  /** Strip colour. Default paper. */
  tone?: "paper" | "mustard";
};

/** A clipped headline strip for collages: one Anton line over a few greeked lines. Width follows the text. */
export const HeadlineStrip: React.FC<HeadlineStripProps> = ({ x, y, scale = 1, rot = 0, text, tone = "paper" }) => {
  const { w, off } = useInk(scale, 0.25);
  const hw = Math.max(140, text.length * 15 + 30);
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
      <Plate d={`M${-hw},-50 L${hw},-46 L${hw - 4},54 L${-hw + 6},50Z`} fill={tone === "paper" ? ink.paper : ink.mustard} w={w} off={off} ht="ht-khaki" htOpacity={0.15} />
      <text x={0} y={2} textAnchor="middle" fontFamily={titleFont} fontSize={48} letterSpacing={1} fill={ink.outline} textLength={hw * 2 - 50} lengthAdjust="spacingAndGlyphs">
        {text}
      </text>
      <Greek x0={-hw + 24} y0={14} x1={hw - 24} y1={44} cols={3} seed={text.length} w={w} line={10} />
    </g>
  );
};

// ===================================================================================== CalendarPage

export type CalendarPageProps = {
  x: number;
  y: number;
  scale?: number;
  /** Month name. */
  month: string;
  /** Year line. Default "1835". */
  year?: string;
  /** 0..1: the page tears up and away. */
  tear?: number;
};

/** A tear-off wall-calendar page (month + year) for "news took months". ≈ 260 × 300. */
export const CalendarPage: React.FC<CalendarPageProps> = ({ x, y, scale = 1, month, year = "1835", tear = 0 }) => {
  const { w, off } = useInk(scale, 0.25);
  const t = clamp01(tear);
  return (
    <g transform={`translate(${x},${y}) scale(${scale}) translate(${fmt(t * 120)},${fmt(-t * 260)}) rotate(${fmt(t * 40)})`} opacity={fmt(1 - t)}>
      <Plate d="M-130,-150 L130,-150 L130,150 L-130,150Z" fill={ink.paper} w={w} off={off} ht="ht-khaki" htOpacity={0.15} />
      <Plate d="M-130,-150 L130,-150 L130,-80 L-130,-80Z" fill={ink.brick} w={w * 0.7} off={0} />
      <text x={0} y={-100} textAnchor="middle" fontFamily={titleFont} fontSize={44} letterSpacing={2} fill={ink.paper} textLength={month.length > 7 ? 230 : undefined} lengthAdjust="spacingAndGlyphs">
        {month}
      </text>
      <text x={0} y={60} textAnchor="middle" fontFamily={titleFont} fontSize={96} fill={ink.outline}>
        {year}
      </text>
      {[-90, -30, 30, 90].map((hx) => (
        <circle key={hx} cx={hx} cy={-150} r={7} fill={ink.outline} />
      ))}
    </g>
  );
};
