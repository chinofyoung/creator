import React from "react";
import { ink } from "../../kit/palette";
import { titleFont } from "../../kit/fonts";
import { ell, fmt, Limb, ParentScale, Plate } from "../../kit/figures/shared";
import { dirOf, Facing } from "../../kit/figures/pigwar";
import { clamp01, rnd, Txt, useInk } from "./lfShared";
import { Moon } from "./MoonPlaces";

/**
 * LF02 New York, 1833–35: a low, pre-Civil-War city of Federal-style red-brick row houses (two and three storeys,
 * pitched roofs with dormers, white stone lintels, stoops, fanlight doors), shop signs, cobbles, wooden posts with
 * whale-oil lanterns, horse carts. No gas lamps, no brownstone, no Victorian London.
 */

// ===================================================================================== OilLamp

export type OilLampProps = {
  /** Foot of the post. ≈ 60 × 320 at scale 1. */
  x: number;
  y: number;
  scale?: number;
  /** Lantern lit, with a mustard glow. Default true. */
  lit?: boolean;
  /** 0..1 flicker loop. */
  t?: number;
};

/** A New York street lamp of the 1830s: a plain wooden post with a four-sided whale-oil lantern on an iron bracket. */
export const OilLamp: React.FC<OilLampProps> = ({ x, y, scale = 1, lit = true, t = 0 }) => {
  const { w, off } = useInk(scale, 0.25);
  const k = ink.outline;
  const fl = 1 + Math.sin(t * Math.PI * 2 * 3) * 0.06;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {lit && <circle cy={-290} r={fmt(110 * fl)} fill={ink.mustard} opacity={0.2} />}
      {lit && <circle cy={-290} r={fmt(64 * fl)} fill={ink.mustard} opacity={0.25} />}
      <Limb d="M0,0 L0,-250" width={16} color={ink.khaki} w={w} off={off * 0.4} ht="ht-navy" htOpacity={0.3} />
      <Limb d="M-14,-250 L14,-250" width={8} color={k} w={w * 0.5} off={0} />
      {/* the lantern: a tapering glass box with a little cap */}
      <Plate d="M-20,-256 L20,-256 L28,-316 L-28,-316Z" fill={lit ? ink.mustard : ink.navy2} w={w} off={off * 0.4} ht={lit ? "ht-brick" : "ht-navy"} htOpacity={0.2} />
      <path d="M0,-256 L0,-316 M-24,-286 L24,-286" stroke={k} strokeWidth={w * 0.5} />
      <Plate d="M-34,-316 L34,-316 L0,-344Z" fill={k} w={w * 0.6} off={0} />
      {lit && <path d={`M-6,-270 Q0,${fmt(-290 * fl)} 6,-270Z`} fill={ink.paper} />}
    </g>
  );
};

// ===================================================================================== HorseCart

export type HorseCartProps = {
  /** Ground under the middle. ≈ 520 × 250 at scale 1. */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  /** 0..1 walk loop. */
  phase?: number;
};

/** A carter's horse and two-wheeled dray loaded with barrels. */
export const HorseCart: React.FC<HorseCartProps> = ({ x, y, scale = 1, facing = "right", phase = 0 }) => {
  const { w, off, lod } = useInk(scale, 0.25);
  const k = ink.outline;
  const a = phase * Math.PI * 2;
  const legX = [100, 120, 200, 220];
  return (
    <g transform={`translate(${x},${y}) scale(${fmt(scale * dirOf(facing))},${fmt(scale)})`}>
      {/* cart */}
      <Limb d="M-60,-96 L110,-120" width={8} color={ink.khaki} w={w * 0.6} off={0} />
      <Plate d="M-250,-150 L-40,-150 L-40,-96 L-250,-96Z" fill={ink.khaki} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
      {[-220, -160, -100].map((bx) => (
        <g key={bx}>
          <Plate d={`M${bx - 26},-150 L${bx + 26},-150 Q${bx + 32},-180 ${bx + 26},-210 L${bx - 26},-210 Q${bx - 32},-180 ${bx - 26},-150Z`} fill={ink.brick} w={w * 0.8} off={off * 0.4} ht="ht-brick" htOpacity={0.3} />
          <path d={`M${bx - 30},-166 L${bx + 30},-166 M${bx - 30},-194 L${bx + 30},-194`} stroke={k} strokeWidth={w * 0.6} />
        </g>
      ))}
      <g transform="translate(-145,-60)">
        <circle r={60} fill="none" stroke={k} strokeWidth={w * 2.4} />
        <circle r={60} fill="none" stroke={ink.mustard} strokeWidth={w * 1.1} />
        {!lod && Array.from({ length: 6 }, (_, i) => {
          const sa = (i / 6) * Math.PI + a * 0.5;
          return <path key={i} d={`M${fmt(Math.cos(sa) * 58)},${fmt(Math.sin(sa) * 58)} L${fmt(-Math.cos(sa) * 58)},${fmt(-Math.sin(sa) * 58)}`} stroke={k} strokeWidth={w * 0.6} />;
        })}
        <circle r={10} fill={k} />
      </g>
      {/* horse */}
      {legX.map((lx, i) => {
        const sw = Math.sin(a + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI / 2 : 0)) * 10;
        return <Limb key={i} d={`M${lx},-120 L${fmt(lx + sw * 0.4)},-60 L${fmt(lx + sw)},-6`} width={14} color={ink.navy2} w={w} off={off * 0.4} ht="ht-navy" htOpacity={0.3} />;
      })}
      <Plate d="M80,-176 Q150,-196 230,-176 Q250,-150 232,-110 Q150,-100 92,-110 Q72,-140 80,-176Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
      <Plate d="M210,-174 Q240,-240 270,-250 L300,-214 Q270,-206 244,-150Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
      <Plate d="M262,-256 Q300,-262 318,-224 Q318,-210 300,-208 Q280,-212 266,-226Z" fill={ink.navy2} w={w} off={off} />
      <path d="M216,-178 Q230,-230 262,-252" stroke={k} strokeWidth={w * 1.6} fill="none" />
      <Plate d="M266,-252 L262,-272 L276,-256Z" fill={ink.navy2} w={w * 0.6} off={0} />
      <circle cx={288} cy={-238} r={3.4} fill={ink.paper} />
      <path d="M82,-166 Q60,-150 66,-110" stroke={k} strokeWidth={w * 2} fill="none" strokeLinecap="round" />
      {/* harness collar */}
      <path d="M232,-186 Q250,-160 240,-132" stroke={ink.brick} strokeWidth={w * 2} fill="none" />
    </g>
  );
};

// ===================================================================================== NYStreet1835

export type NYStreet1835Props = {
  /** Scene size in px, drawn from (0,0). Typically 1920 × 1080. */
  width: number;
  height: number;
  /** Night: navy sky, lit windows and lanterns. Default false (a bright khaki-paper day). */
  night?: boolean;
  /** Parallax pan in px: the steeple 0.2×, the row houses 0.6×, the street and lamps 1×. */
  pan?: number;
  /** 0..1 loop: lantern flicker, cart walk. */
  t?: number;
  /** 0..1: the Moon rising over the rooftops (4.12). Omit for no Moon. */
  moon?: number;
  /** Shop signs along the ground floors. Default true. */
  signs?: boolean;
  /** A horse cart in the street. Default true (day only). */
  cart?: boolean;
};

const SIGNS = ["DRY GOODS", "BOOKSELLER", "OYSTERS", "HATTER", "PRINTER", "GROCER", "TOBACCO", "SHIP CHANDLER"];

/** One Federal row house, front elevation, base at (0,0), `wd` wide, `floors` storeys + dormer. */
const RowHouse: React.FC<{ wd: number; floors: number; i: number; s: number; night: boolean; sign?: string }> = ({ wd, floors, i, s, night, sign }) => {
  const k = ink.outline;
  const fh = 118 * s;
  const top = -floors * fh;
  const sw = 6 * s;
  const bays = wd > 230 * s ? 3 : 2;
  const winW = 34 * s;
  const winH = 62 * s;
  const lit = (r: number, c: number) => night && rnd(i * 31 + r * 7 + c, 5) > 0.45;
  const roofH = 70 * s;
  return (
    <g>
      {/* chimneys at the party walls */}
      <path d={`M${4 * s},${top - roofH + 6 * s} L${4 * s},${top - roofH - 34 * s} L${30 * s},${top - roofH - 34 * s} L${30 * s},${top - roofH + 6 * s}Z`} fill={ink.brick} stroke={k} strokeWidth={sw * 0.8} />
      {/* pitched roof with a dormer */}
      <path d={`M${-4 * s},${top} L${10 * s},${top - roofH} L${wd - 10 * s},${top - roofH} L${wd + 4 * s},${top}Z`} fill={night ? ink.navy : ink.navy2} stroke={k} strokeWidth={sw} strokeLinejoin="round" />
      <path d={`M${wd / 2 - 26 * s},${top - 6 * s} L${wd / 2 - 26 * s},${top - 46 * s} L${wd / 2},${top - 66 * s} L${wd / 2 + 26 * s},${top - 46 * s} L${wd / 2 + 26 * s},${top - 6 * s}Z`} fill={ink.paper} stroke={k} strokeWidth={sw * 0.8} strokeLinejoin="round" />
      <rect x={wd / 2 - 14 * s} y={top - 42 * s} width={28 * s} height={32 * s} fill={night && i % 2 ? ink.mustard : ink.navy} stroke={k} strokeWidth={sw * 0.6} />
      {/* brick front */}
      <rect x={0} y={top} width={wd} height={-top} fill={ink.brick} stroke={k} strokeWidth={sw} />
      <rect x={0} y={top} width={wd} height={-top} fill="url(#ht-brick)" opacity={0.5} />
      {night && <rect x={0} y={top} width={wd} height={-top} fill={ink.navy} opacity={0.45} />}
      {/* white cornice */}
      <rect x={-4 * s} y={top - 4 * s} width={wd + 8 * s} height={12 * s} fill={ink.paper} stroke={k} strokeWidth={sw * 0.6} />
      {/* upper windows with stone lintels and sills, 6-over-6 */}
      {Array.from({ length: floors - 1 }, (_, r) =>
        Array.from({ length: bays }, (_, c) => {
          const wx = (wd / bays) * (c + 0.5) - winW / 2;
          const wy = top + r * fh + 26 * s;
          return (
            <g key={`${r}-${c}`}>
              <rect x={wx} y={wy} width={winW} height={winH} fill={lit(r, c) ? ink.mustard : ink.navy} stroke={k} strokeWidth={sw * 0.6} />
              <path d={`M${wx + winW / 2},${wy} L${wx + winW / 2},${wy + winH} M${wx},${wy + winH / 2} L${wx + winW},${wy + winH / 2}`} stroke={k} strokeWidth={sw * 0.35} />
              <rect x={wx - 5 * s} y={wy - 9 * s} width={winW + 10 * s} height={9 * s} fill={ink.paper} stroke={k} strokeWidth={sw * 0.4} />
              <rect x={wx - 3 * s} y={wy + winH} width={winW + 6 * s} height={6 * s} fill={ink.paper} stroke={k} strokeWidth={sw * 0.4} />
            </g>
          );
        }),
      )}
      {/* ground floor: a shop front with a painted sign, or a house door up a stoop */}
      {sign ? (
        <g>
          <rect x={10 * s} y={-fh + 8 * s} width={wd - 20 * s} height={30 * s} fill={ink.paper} stroke={k} strokeWidth={sw * 0.6} />
          <text x={wd / 2} y={-fh + 31 * s} textAnchor="middle" fontFamily={titleFont} fontSize={22 * s} letterSpacing={1.5 * s} fill={ink.outline}>
            {sign}
          </text>
          <rect x={16 * s} y={-fh + 48 * s} width={wd * 0.55} height={fh - 56 * s} fill={night ? ink.mustard : ink.navy2} stroke={k} strokeWidth={sw * 0.6} />
          <path d={`M${16 * s + wd * 0.275},${-fh + 48 * s} L${16 * s + wd * 0.275},${-8 * s}`} stroke={k} strokeWidth={sw * 0.4} />
          <rect x={wd * 0.66} y={-fh + 48 * s} width={wd * 0.26} height={fh - 48 * s} fill={ink.navy} stroke={k} strokeWidth={sw * 0.6} />
        </g>
      ) : (
        <g>
          {Array.from({ length: bays - 1 }, (_, c) => {
            const wx = (wd / bays) * (c + 0.5) - winW / 2;
            return <rect key={c} x={wx} y={-fh + 30 * s} width={winW} height={winH} fill={night && (i + c) % 2 ? ink.mustard : ink.navy} stroke={k} strokeWidth={sw * 0.6} />;
          })}
          {/* door with fanlight, up a stoop with iron rails */}
          <path d={`M${wd - 70 * s},${-20 * s} L${wd - 70 * s},${-fh + 44 * s} A${22 * s},${22 * s} 0 0,1 ${wd - 26 * s},${-fh + 44 * s} L${wd - 26 * s},${-20 * s}Z`} fill={ink.navy2} stroke={k} strokeWidth={sw * 0.6} />
          <path d={`M${wd - 70 * s},${-fh + 44 * s} A${22 * s},${22 * s} 0 0,1 ${wd - 26 * s},${-fh + 44 * s}Z`} fill={night ? ink.mustard : ink.paper} stroke={k} strokeWidth={sw * 0.4} />
          <path d={`M${wd - 82 * s},0 L${wd - 14 * s},0 L${wd - 14 * s},${-10 * s} L${wd - 82 * s},${-10 * s}Z M${wd - 78 * s},${-10 * s} L${wd - 18 * s},${-10 * s} L${wd - 18 * s},${-20 * s} L${wd - 78 * s},${-20 * s}Z`} fill={ink.paper} stroke={k} strokeWidth={sw * 0.5} />
          <path d={`M${wd - 84 * s},0 L${wd - 84 * s},${-40 * s} L${wd - 72 * s},${-40 * s}`} stroke={k} strokeWidth={sw * 0.5} fill="none" />
        </g>
      )}
    </g>
  );
};

/** A street of 1830s New York: Federal row houses, shop signs, a church steeple beyond, cobbles, oil lamps, a cart. */
export const NYStreet1835: React.FC<NYStreet1835Props> = ({ width, height, night = false, pan = 0, t = 0, moon, signs = true, cart = true }) => {
  const W = width;
  const H = height;
  const k = ink.outline;
  const s = H / 1080;
  const base = H * 0.74;
  const houses: { x: number; wd: number; floors: number }[] = [];
  let hx = -W * 0.3;
  let i = 0;
  while (hx < W * 1.5) {
    const wd = (200 + rnd(i, 71) * 80) * s;
    houses.push({ x: hx, wd, floors: rnd(i, 72) > 0.4 ? 3 : 2 });
    hx += wd;
    i++;
  }
  return (
    <g>
      {/* sky */}
      <rect x={0} y={0} width={W} height={base} fill={night ? ink.navy : ink.paper} />
      <rect x={0} y={0} width={W} height={base} fill={night ? "url(#ht-navy)" : "url(#ht-khaki)"} opacity={night ? 0.5 : 0.35} />
      {night &&
        Array.from({ length: 30 }, (_, j) => (
          <circle key={j} cx={fmt(rnd(j, 91) * W - pan * 0.05)} cy={fmt(rnd(j, 92) * H * 0.35)} r={fmt((1.5 + rnd(j, 93) * 2) * s)} fill={ink.paper} opacity={0.7} />
        ))}
      {moon !== undefined && (
        <ParentScale.Provider value={1}>
          <Moon x={W * 0.7 - pan * 0.1} y={H * (0.62 - clamp01(moon) * 0.42)} r={120 * s} glow={0.7} />
        </ParentScale.Provider>
      )}
      {/* a church steeple beyond the roofs */}
      <g transform={`translate(${fmt(W * 0.32 - pan * 0.2)},${fmt(base - 240 * s)})`}>
        <path d={`M${-40 * s},0 L${-40 * s},${-160 * s} L${40 * s},${-160 * s} L${40 * s},0Z`} fill={night ? ink.navy2 : ink.khaki} stroke={k} strokeWidth={5 * s} />
        <path d={`M${-30 * s},${-160 * s} L${-30 * s},${-230 * s} L${30 * s},${-230 * s} L${30 * s},${-160 * s}Z`} fill={ink.paper} stroke={k} strokeWidth={5 * s} />
        <path d={`M${-22 * s},${-230 * s} L0,${-380 * s} L${22 * s},${-230 * s}Z`} fill={night ? ink.navy2 : ink.khaki} stroke={k} strokeWidth={5 * s} strokeLinejoin="round" />
        <path d={`M${-12 * s},${-210 * s} L${-12 * s},${-180 * s} M${12 * s},${-210 * s} L${12 * s},${-180 * s}`} stroke={k} strokeWidth={5 * s} />
        <circle cy={-120 * s} r={18 * s} fill={ink.paper} stroke={k} strokeWidth={4 * s} />
      </g>
      {/* the row */}
      <g transform={`translate(${fmt(-pan * 0.6)},${fmt(base)})`}>
        {houses.map((h, j) => (
          <g key={j} transform={`translate(${fmt(h.x)},0)`}>
            <RowHouse wd={h.wd} floors={h.floors} i={j} s={s} night={night} sign={signs && j % 2 === 1 ? SIGNS[j % SIGNS.length] : undefined} />
          </g>
        ))}
      </g>
      {/* brick sidewalk and cobbled street */}
      <rect x={0} y={base} width={W} height={H * 0.06} fill={ink.brick} />
      <rect x={0} y={base} width={W} height={H * 0.06} fill="url(#ht-khaki)" opacity={0.6} />
      <path d={`M0,${base} L${W},${base} M0,${base + H * 0.06} L${W},${base + H * 0.06}`} stroke={k} strokeWidth={6 * s} />
      <rect x={0} y={base + H * 0.06} width={W} height={H} fill={night ? ink.navy2 : ink.khaki} />
      <g transform={`translate(${fmt(-((pan * 1) % (60 * s)))},0)`}>
        {Array.from({ length: 6 }, (_, r) =>
          Array.from({ length: Math.ceil(W / (60 * s)) + 2 }, (_, c) => (
            <path key={`${r}-${c}`} d={ell(c * 60 * s + (r % 2) * 30 * s, base + H * 0.09 + r * 34 * s, 24 * s, 11 * s)} fill="none" stroke={k} strokeWidth={3 * s} opacity={0.35} />
          )),
        )}
      </g>
      {night && <rect x={0} y={base} width={W} height={H - base} fill={ink.navy} opacity={0.35} />}
      {/* lamps along the kerb */}
      <g transform={`translate(${fmt(-pan)},0)`}>
        <ParentScale.Provider value={1}>
          {Array.from({ length: 5 }, (_, j) => (
            <OilLamp key={j} x={(-0.1 + j * 0.42) * W} y={base + H * 0.06} scale={0.95 * s} lit={night} t={t + j * 0.2} />
          ))}
          {cart && !night && <HorseCart x={W * 0.62} y={base + H * 0.2} scale={0.7 * s} phase={t} />}
        </ParentScale.Provider>
      </g>
    </g>
  );
};

// ===================================================================================== SunOffice

export type SunOfficeProps = {
  /** Centre of the pavement line. ≈ 720 × 720 at scale 1. */
  x: number;
  y: number;
  scale?: number;
  /** Night: windows lit. Default false. */
  lit?: boolean;
  /** Bills pasted in the windows ("MOON!"). Default true. */
  bills?: boolean;
};

/** The Sun's office, a brick building with its name across the front, papers in the windows. */
export const SunOffice: React.FC<SunOfficeProps> = ({ x, y, scale = 1, lit = false, bills = true }) => {
  const { w, off, lod } = useInk(scale, 0.25);
  const k = ink.outline;
  const win = lit ? ink.mustard : ink.navy;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* roof and chimneys */}
      <Plate d="M-370,-560 L-340,-640 L340,-640 L370,-560Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
      <Plate d="M-300,-640 L-300,-690 L-260,-690 L-260,-640Z M260,-640 L260,-690 L300,-690 L300,-640Z" fill={ink.brick} w={w * 0.8} off={0} />
      {/* brick front */}
      <Plate d="M-360,0 L360,0 L360,-560 L-360,-560Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.5} />
      {lit && <rect x={-360} y={-560} width={720} height={560} fill={ink.navy} opacity={0.35} />}
      <Plate d="M-374,-572 L374,-572 L374,-552 L-374,-552Z" fill={ink.paper} w={w * 0.7} off={0} />
      {/* upper windows */}
      {[-250, -84, 84, 250].map((wx) =>
        [-500, -380].map((wy) => (
          <g key={`${wx}${wy}`}>
            <rect x={wx - 36} y={wy} width={72} height={90} fill={win} stroke={k} strokeWidth={w * 0.6} />
            <path d={`M${wx},${wy} L${wx},${wy + 90} M${wx - 36},${wy + 45} L${wx + 36},${wy + 45}`} stroke={k} strokeWidth={w * 0.35} />
            <rect x={wx - 42} y={wy - 12} width={84} height={12} fill={ink.paper} stroke={k} strokeWidth={w * 0.4} />
          </g>
        )),
      )}
      {/* the big signboard */}
      <Plate d="M-330,-278 L330,-278 L330,-182 L-330,-182Z" fill={ink.paper} w={w} off={off * 0.5} ht="ht-khaki" htOpacity={0.2} />
      <text x={0} y={-200} textAnchor="middle" fontFamily={titleFont} fontSize={84} letterSpacing={10} fill={ink.outline}>
        THE SUN
      </text>
      {!lod && <Txt x={0} y={-150} size={22} spacing={3} fill={ink.paper}>OFFICE OF THE SUN · DAILY · ONE CENT</Txt>}
      {/* ground floor: door between two shop windows full of papers */}
      {[-220, 220].map((sx) => (
        <g key={sx}>
          <rect x={sx - 110} y={-128} width={220} height={118} fill={lit ? ink.mustard : ink.navy2} stroke={k} strokeWidth={w * 0.7} />
          {bills &&
            [-70, 0, 70].map((bx, j) => (
              <g key={bx} transform={`translate(${sx + bx},-72) rotate(${(j - 1) * 4})`}>
                <rect x={-30} y={-40} width={60} height={80} fill={ink.paper} stroke={k} strokeWidth={w * 0.4} />
                {!lod && (
                  <text x={0} y={-14} textAnchor="middle" fontFamily={titleFont} fontSize={18} fill={ink.brick}>
                    {j === 1 ? "MOON!" : "SUN"}
                  </text>
                )}
                {!lod && <path d="M-22,0 L22,0 M-22,10 L22,10 M-22,20 L12,20" stroke={k} strokeWidth={2} opacity={0.45} />}
              </g>
            ))}
          <path d={`M${sx},-128 L${sx},-10`} stroke={k} strokeWidth={w * 0.4} />
        </g>
      ))}
      <Plate d="M-60,0 L-60,-130 Q0,-160 60,-130 L60,0Z" fill={ink.navy} w={w} off={off * 0.4} ht="ht-navy" htOpacity={0.4} />
      <circle cx={36} cy={-62} r={6} fill={ink.mustard} stroke={k} strokeWidth={w * 0.3} />
      <Plate d="M-90,0 L90,0 L90,10 L-90,10Z" fill={ink.paper} w={w * 0.6} off={0} />
    </g>
  );
};

// ===================================================================================== Tavern

export type TavernProps = {
  /** Centre of the floor line. ≈ 1100 × 640 at scale 1; the table top is at y = -150 (standing-height). */
  x: number;
  y: number;
  scale?: number;
  /** 0..1 candle flicker loop. */
  t?: number;
  /** The rival reporter's notebook open on the table. Default true. */
  notebook?: boolean;
};

/** A low tavern interior: panelled wall, a shelf of mugs and bottles, a lantern, a table with two tankards and a candle. */
export const Tavern: React.FC<TavernProps> = ({ x, y, scale = 1, t = 0, notebook = true }) => {
  const { w, off, lod } = useInk(scale, 0.25);
  const k = ink.outline;
  const fl = 1 + Math.sin(t * Math.PI * 2 * 3) * 0.07;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* back wall: plaster above, panelling below, a ceiling beam */}
      <rect x={-560} y={-640} width={1120} height={640} fill={ink.paper} />
      <rect x={-560} y={-640} width={1120} height={640} fill="url(#ht-khaki)" opacity={0.5} />
      <rect x={-560} y={-300} width={1120} height={300} fill={ink.khaki} stroke={k} strokeWidth={w * 0.8} />
      <rect x={-560} y={-300} width={1120} height={300} fill="url(#ht-navy)" opacity={0.3} />
      {!lod && [-420, -280, -140, 0, 140, 280, 420].map((px) => <rect key={px} x={px - 56} y={-270} width={112} height={240} fill="none" stroke={k} strokeWidth={w * 0.4} opacity={0.6} />)}
      <Plate d="M-560,-640 L560,-640 L560,-600 L-560,-600Z" fill={ink.navy} w={w} off={0} />
      {/* shelf with mugs and bottles */}
      <Plate d="M-460,-430 L-120,-430 L-120,-416 L-460,-416Z" fill={ink.khaki} w={w * 0.8} off={0} />
      {[-430, -380, -330, -280].map((mx, j) => (
        <Plate key={mx} d={`M${mx - 16},-430 L${mx + 16},-430 L${mx + 14},-474 L${mx - 14},-474Z`} fill={j % 2 ? ink.navy2 : ink.paper} w={w * 0.6} off={0} />
      ))}
      {[-220, -170].map((bx) => (
        <Plate key={bx} d={`M${bx - 14},-430 L${bx + 14},-430 L${bx + 14},-480 L${bx + 5},-494 L${bx + 5},-512 L${bx - 5},-512 L${bx - 5},-494 L${bx - 14},-480Z`} fill={ink.navy} w={w * 0.6} off={0} />
      ))}
      {/* a hanging lantern */}
      <g transform="translate(300,-600)">
        <path d="M0,0 L0,60" stroke={k} strokeWidth={w * 0.5} />
        <circle cy={100} r={fmt(90 * fl)} fill={ink.mustard} opacity={0.22} />
        <Plate d="M-22,60 L22,60 L28,130 L-28,130Z" fill={ink.mustard} w={w * 0.8} off={0} ht="ht-brick" htOpacity={0.2} />
        <path d="M0,60 L0,130" stroke={k} strokeWidth={w * 0.4} />
      </g>
      {/* the table */}
      <Plate d="M-260,-150 L260,-150 L260,-126 L-260,-126Z" fill={ink.khaki} w={w} off={off * 0.4} ht="ht-brick" htOpacity={0.3} />
      <Limb d="M-230,-126 L-230,0 M230,-126 L230,0" width={18} color={ink.khaki} w={w * 0.7} off={0} />
      {/* tankards, candle, notebook */}
      {[-150, 120].map((mx) => (
        <g key={mx} transform={`translate(${mx},-150)`}>
          <path d="M14,-36 Q30,-34 28,-18 Q26,-6 14,-8" fill="none" stroke={k} strokeWidth={w * 0.9} />
          <Plate d="M-16,0 L16,0 L14,-46 L-14,-46Z" fill={ink.navy2} w={w * 0.8} off={0} ht="ht-navy" htOpacity={0.3} />
        </g>
      ))}
      <g transform="translate(-20,-150)">
        <circle cy={-64} r={fmt(46 * fl)} fill={ink.mustard} opacity={0.3} />
        <Plate d="M-16,0 L16,0 L12,-8 L-12,-8Z" fill={ink.mustard} w={w * 0.5} off={0} />
        <Plate d="M-7,-8 L7,-8 L7,-50 L-7,-50Z" fill={ink.paper} w={w * 0.6} off={0} />
        <path d={`M0,-52 Q${fmt(-6 * fl)},-64 0,${fmt(-76 * fl)} Q${fmt(6 * fl)},-64 0,-52Z`} fill={ink.brick} />
      </g>
      {notebook && (
        <g transform="translate(40,-156) rotate(-6)">
          <Plate d="M0,0 L54,-6 L58,4 L4,10Z M54,-6 L108,0 L104,10 L58,4Z" fill={ink.paper} w={w * 0.6} off={0} />
          {!lod && <path d="M10,2 L48,-2 M62,-1 L98,2" stroke={k} strokeWidth={w * 0.25} opacity={0.7} />}
          <Limb d="M80,-14 L110,-30" width={4} color={ink.mustard} w={w * 0.4} off={0} />
        </g>
      )}
    </g>
  );
};
