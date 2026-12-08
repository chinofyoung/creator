import React from "react";
import { ink } from "../palette";
import { bodyFont, titleFont } from "../fonts";
import { ell, fmt, Limb, offFor, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
import { P } from "./medieval";

/**
 * Ep 9 (Hiroo Onoda, Lubang Island, 1944–1974) props: jungle layers, leaflets, the hut and fire, the Philippines
 * map, the 1945 newspaper, the orders card, the shore memorial (candles and flowers, no figures) and the sword.
 * Built on shared.tsx; nothing here is used by Ep 1–8.
 *
 * Every prop is drawn in local units and placed with translate(x,y) scale(scale); outline widths go through
 * strokeFor / useScreenScale so they stay correct inside a scaled parent (ParentScale).
 */

const useInk = (scale: number) => {
  const screen = useScreenScale(scale);
  return { screen, w: strokeFor(screen, Math.abs(scale)), off: offFor(screen, Math.abs(scale)), lod: screen < 0.35 };
};

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** Deterministic pseudo-random in 0..1 for index i (stable across frames). */
const rnd = (i: number, salt = 0) => {
  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

// ===================================================================================== JungleLayer

export type JungleLayerProps = {
  /** Centre of the layer's base line. */
  x: number;
  y: number;
  /** Total width in px (at scale 1). */
  width: number;
  /**
   * 0 = nearest (navy, tallest, biggest leaves), 0.5 = middle (navy2), 1 = farthest (khaki, shorter, smaller).
   * Stack three layers far → near for the jungle.
   */
  depth?: number;
  /** Wind phase 0..1 (loop). Each leaf rocks a few degrees about its base. Use (frame / 90) % 1. */
  sway?: number;
  scale?: number;
  /** Seed so two layers of the same depth don't repeat. */
  seed?: number;
};

/** A broad tropical leaf pointing up from (0,0) to (0,-len). */
const leafD = (len: number, wid: number) =>
  `M0,0 Q${fmt(wid)},${fmt(-len * 0.35)} ${fmt(wid * 0.55)},${fmt(-len * 0.75)} Q${fmt(wid * 0.2)},${fmt(-len * 0.95)} 0,${fmt(-len)} Q${fmt(-wid * 0.2)},${fmt(-len * 0.95)} ${fmt(-wid * 0.55)},${fmt(-len * 0.75)} Q${fmt(-wid)},${fmt(-len * 0.35)} 0,0Z`;

export const JungleLayer: React.FC<JungleLayerProps> = ({ x, y, width, depth = 0, sway = 0, scale = 1, seed = 0 }) => {
  const { w, off, lod } = useInk(scale);
  const d = clamp01(depth);
  const fill = d < 0.34 ? ink.navy : d < 0.67 ? ink.navy2 : ink.khaki;
  const ht = d < 0.67 ? "ht-navy" : "ht-khaki";
  const size = 1 - d * 0.35;
  const H = 380 * size;
  const half = width / 2;
  const a = sway * Math.PI * 2;
  const clip = useFigureId("jungle");

  // canopy mass: a scalloped band across the full width
  const bump = 70 * size;
  const n = Math.max(2, Math.ceil(width / bump));
  const step = width / n;
  let mass = `M${fmt(-half)},6 L${fmt(-half)},${fmt(-H * 0.36)}`;
  for (let i = 0; i < n; i++) {
    const x1 = -half + (i + 1) * step;
    const top = -H * (0.4 + rnd(i, seed + 1) * 0.14);
    mass += ` Q${fmt(x1 - step / 2)},${fmt(top - step * 0.55)} ${fmt(x1)},${fmt(-H * 0.36 + rnd(i, seed + 2) * 10)}`;
  }
  mass += ` L${fmt(half)},6Z`;

  // leaves rising out of the mass
  const leafStep = 46 * size;
  const count = Math.max(3, Math.floor(width / leafStep));
  const leaves = Array.from({ length: count }, (_, i) => {
    const lx = -half + ((i + 0.5) * width) / count + (rnd(i, seed + 3) - 0.5) * leafStep * 0.6;
    const len = H * (0.42 + rnd(i, seed + 4) * 0.42);
    const wid = len * (0.22 + rnd(i, seed + 5) * 0.12);
    const base = -H * (0.18 + rnd(i, seed + 6) * 0.14);
    const tilt = (rnd(i, seed + 7) - 0.5) * 70 + Math.sin(a + i * 1.7) * 4;
    return { lx, len, wid, base, tilt, i };
  });

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <clipPath id={clip}>
          <rect x={-half - 2} y={-H * 1.4} width={width + 4} height={H * 1.4 + 20} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {leaves
          .filter((l) => l.i % 2 === 1)
          .map((l) => (
            <g key={`b${l.i}`} transform={`translate(${fmt(l.lx)},${fmt(l.base)}) rotate(${fmt(l.tilt * 1.2)})`}>
              <Plate d={leafD(l.len * 0.9, l.wid)} fill={fill} w={w} off={off} ht={ht} htOpacity={0.45} />
              {!lod && <path d={`M0,0 L0,${fmt(-l.len * 0.82)}`} stroke={ink.outline} strokeWidth={w * 0.4} opacity={0.7} />}
            </g>
          ))}
        <Plate d={mass} fill={fill} w={w} off={off} ht={ht} htOpacity={0.7} />
        {leaves
          .filter((l) => l.i % 2 === 0)
          .map((l) => (
            <g key={`f${l.i}`} transform={`translate(${fmt(l.lx)},${fmt(l.base * 0.6)}) rotate(${fmt(l.tilt)})`}>
              <Plate d={leafD(l.len, l.wid)} fill={fill} w={w} off={off} ht={ht} htOpacity={0.3} />
              {!lod && (
                <g stroke={ink.outline} strokeWidth={w * 0.4} fill="none" opacity={0.7} strokeLinecap="round">
                  <path d={`M0,0 L0,${fmt(-l.len * 0.9)}`} />
                  {[0.3, 0.5, 0.7].map((t) => (
                    <path key={t} d={`M0,${fmt(-l.len * t)} L${fmt(l.wid * 0.5)},${fmt(-l.len * (t + 0.1))} M0,${fmt(-l.len * t)} L${fmt(-l.wid * 0.5)},${fmt(-l.len * (t + 0.1))}`} />
                  ))}
                </g>
              )}
            </g>
          ))}
      </g>
    </g>
  );
};

// ===================================================================================== Leaflet

export type LeafletProps = { x: number; y: number; scale?: number; /** degrees */ rot?: number };

/** A small paper leaflet (centre x,y): a heading bar and illegible lines of type. About 90 × 120 local. */
export const Leaflet: React.FC<LeafletProps> = ({ x, y, scale = 1, rot = 0 }) => {
  const { w, off, lod } = useInk(scale);
  return (
    <g transform={`translate(${x},${y}) rotate(${fmt(rot)}) scale(${scale})`}>
      <Plate d="M-45,-60 L45,-60 L45,44 L31,60 L-45,60Z" fill={ink.paper} w={w} off={off} />
      <path d="M45,44 L31,44 L31,60" fill="none" stroke={ink.outline} strokeWidth={w * 0.6} strokeLinejoin="round" />
      <rect x={-32} y={-46} width={64} height={14} fill={ink.brick} />
      {!lod && (
        <g stroke={ink.outline} strokeWidth={4} strokeLinecap="round" opacity={0.7}>
          {[-18, -4, 10, 24].map((ly, i) => (
            <path key={ly} d={`M-32,${ly} L${i % 2 ? 22 : 32},${ly}`} />
          ))}
          <path d="M-32,38 L4,38" />
        </g>
      )}
    </g>
  );
};

// ===================================================================================== Hut

export type HutProps = {
  /** Centre of the hut's ground line. The hut is about 340 wide × 260 tall local; the fire sits out front at +x. */
  x: number;
  y: number;
  scale?: number;
  /** false hides the fire; true shows it still; a number is the flicker phase 0..1 (loop, e.g. (frame / 12) % 1). */
  fire?: boolean | number;
};

/** Flames on a ring of stones, base centre (0,0). `t` is flicker phase. */
const Fire: React.FC<{ t: number; w: number; off: number; lod: boolean }> = ({ t, w, off, lod }) => {
  const a = t * Math.PI * 2;
  const f1 = 1 + Math.sin(a) * 0.12;
  const f2 = 1 + Math.sin(a + 2.1) * 0.15;
  const flame = (h: number, wd: number, lean: number) =>
    `M${-wd},0 Q${fmt(-wd * 1.1)},${fmt(-h * 0.45)} ${fmt(lean)},${fmt(-h)} Q${fmt(wd * 1.1)},${fmt(-h * 0.45)} ${wd},0Z`;
  return (
    <g>
      <circle cx={0} cy={-30} r={64} fill={ink.mustard} opacity={0.18} />
      <Limb d="M-38,-6 L34,-16" width={10} color={ink.brick} w={w * 0.7} off={off * 0.4} ht="ht-brick" />
      <Limb d="M-30,-16 L38,-4" width={10} color={ink.brick} w={w * 0.7} off={off * 0.4} ht="ht-brick" />
      <Plate d={flame(78 * f1, 26, Math.sin(a) * 6)} fill={ink.brick} w={w * 0.8} off={off * 0.5} />
      <Plate d={flame(52 * f2, 16, Math.sin(a + 1) * 5)} fill={ink.mustard} w={w * 0.6} off={0} />
      {!lod && <path d={flame(24 * f1, 7, 0)} fill={ink.paper} />}
      {[-44, -22, 0, 22, 44].map((sx, i) => (
        <Plate key={sx} d={ell(sx, -2 + (i % 2) * 2, 13, 9)} fill={ink.navy2} w={w * 0.7} off={off * 0.4} ht="ht-navy" htOpacity={0.4} />
      ))}
    </g>
  );
};

export const Hut: React.FC<HutProps> = ({ x, y, scale = 1, fire = true }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  const t = typeof fire === "number" ? fire : 0;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* back wall of woven palm: khaki with a lattice */}
      <Plate d="M-150,0 L-150,-150 L90,-176 L90,0Z" fill={ink.khaki} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
      {!lod && (
        <g stroke={k} strokeWidth={w * 0.35} opacity={0.5}>
          {[-120, -80, -40, 0, 40].map((lx) => (
            <path key={lx} d={`M${lx},0 L${lx + 30},${fmt(-150 - (lx + 150) * 0.1)}`} />
          ))}
          {[-30, -70, -110].map((ly) => (
            <path key={ly} d={`M-150,${ly} L90,${ly - 18}`} />
          ))}
        </g>
      )}
      {/* dark doorway */}
      <Plate d="M-40,0 L-40,-104 L20,-110 L20,0Z" fill={ink.navy} w={w * 0.8} off={0} />
      {/* bamboo posts */}
      {[-156, 96].map((px) => (
        <Limb key={px} d={`M${px},4 L${px},${px < 0 ? -168 : -196}`} width={12} color={ink.khaki} w={w * 0.8} off={off * 0.4} />
      ))}
      {/* thatched lean-to roof */}
      <Plate d="M-196,-148 L132,-214 L150,-168 L-180,-112Z" fill={ink.mustard} w={w} off={off} ht="ht-khaki" htOpacity={0.7} />
      {!lod && (
        <g stroke={k} strokeWidth={w * 0.4} opacity={0.6} strokeLinecap="round">
          {Array.from({ length: 12 }, (_, i) => {
            const u = i / 11;
            const xa = -190 + u * 330;
            const ya = -144 - u * 64;
            return <path key={i} d={`M${fmt(xa)},${fmt(ya)} L${fmt(xa + 8)},${fmt(ya + 40)}`} />;
          })}
        </g>
      )}
      {/* fringe of straw along the eave */}
      <path d="M-180,-112 L-170,-100 L-160,-114 L-148,-102 L-136,-118 L-124,-104 L-112,-120" fill="none" stroke={k} strokeWidth={w * 0.5} strokeLinejoin="round" />
      {fire !== false && (
        <g transform="translate(186,0)">
          <Fire t={t} w={w} off={off} lod={lod} />
        </g>
      )}
    </g>
  );
};

// ===================================================================================== PhilippinesMap

/** Lubang Island on the map, map-local (centre of the card is 0,0). */
export const MAP_LUBANG: Pt = [-118, -38];
/** Card size, local units. */
export const MAP_SIZE: Pt = [520, 700];

export type PhilippinesMapProps = {
  /** Centre of the map card (520 × 700 local). */
  x: number;
  y: number;
  scale?: number;
  /** 0..1: draws a brick circle round Lubang (0 = none, 1 = closed ring + the LUBANG label). */
  highlight?: number;
};

// Simplified poster outlines, map-local (card spans x -260..260, y -350..350).
const ISLANDS: string[] = [
  // Luzon with the Bicol peninsula
  "M-60,-300 L-20,-312 L10,-296 L14,-250 L0,-214 L24,-180 L10,-150 L30,-120 L70,-110 L118,-86 L150,-54 L140,-34 L104,-50 L80,-70 L50,-60 L30,-80 L0,-60 L-30,-74 L-60,-60 L-78,-90 L-66,-130 L-86,-170 L-74,-220 L-80,-262Z",
  // Mindoro
  "M-96,-12 L-64,-24 L-40,-6 L-36,30 L-56,62 L-84,58 L-98,24Z",
  // Lubang (small)
  "M-128,-44 L-110,-46 L-106,-34 L-124,-30Z",
  // Palawan
  "M-108,58 L-94,72 L-136,150 L-184,224 L-218,270 L-240,258 L-214,206 L-166,134Z",
  // Panay
  "M-20,40 L22,34 L30,60 L2,90 L-24,76Z",
  // Negros
  "M36,70 L54,74 L58,120 L44,170 L26,160 L34,118Z",
  // Cebu
  "M70,64 L80,66 L84,120 L74,158 L66,150 L68,104Z",
  // Bohol
  "M92,148 L120,144 L124,166 L96,170Z",
  // Samar
  "M120,0 L168,-4 L176,40 L150,70 L120,60Z",
  // Leyte
  "M112,74 L136,72 L140,120 L120,138 L106,112Z",
  // Mindanao
  "M40,210 L90,190 L140,188 L170,170 L206,180 L220,230 L210,290 L180,320 L150,296 L120,316 L84,300 L60,270 L20,276 L4,246Z",
];

export const PhilippinesMap: React.FC<PhilippinesMapProps> = ({ x, y, scale = 1, highlight = 0 }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  const h = clamp01(highlight);
  const R = 34;
  const circ = 2 * Math.PI * R;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <Plate d="M-260,-350 L260,-350 L260,350 L-260,350Z" fill={ink.paper} w={w} off={off} ht="ht-navy" htOpacity={0.22} />
      <rect x={-244} y={-334} width={488} height={668} fill="none" stroke={ink.navy} strokeWidth={w * 0.6} />
      {/* faint graticule */}
      {!lod && (
        <g stroke={ink.navy} strokeWidth={w * 0.25} opacity={0.35}>
          {[-150, 0, 150].map((gx) => (
            <path key={gx} d={`M${gx},-334 L${gx},334`} />
          ))}
          {[-200, -50, 100, 250].map((gy) => (
            <path key={gy} d={`M-244,${gy} L244,${gy}`} />
          ))}
        </g>
      )}
      {ISLANDS.map((d, i) => (
        <Plate key={i} d={d} fill={ink.khaki} w={i === 2 ? w * 0.6 : w * 0.85} off={off * 0.6} ht="ht-khaki" htOpacity={0.5} />
      ))}
      {h > 0 && (
        <g>
          <circle
            cx={MAP_LUBANG[0]}
            cy={MAP_LUBANG[1]}
            r={R}
            fill="none"
            stroke={ink.brick}
            strokeWidth={Math.max(w * 1.2, 6)}
            strokeLinecap="round"
            strokeDasharray={`${fmt(circ * h)} ${fmt(circ)}`}
            transform={`rotate(-110 ${MAP_LUBANG[0]} ${MAP_LUBANG[1]})`}
          />
          {h > 0.6 && (
            <text
              x={MAP_LUBANG[0] - 42}
              y={MAP_LUBANG[1] - 44}
              fontFamily={bodyFont}
              fontWeight={700}
              fontSize={30}
              letterSpacing={2}
              fill={ink.brick}
              textAnchor="middle"
              opacity={clamp01((h - 0.6) / 0.3)}
            >
              LUBANG
            </text>
          )}
        </g>
      )}
      {/* compass tick */}
      <g transform="translate(200,-286)">
        <path d="M0,-26 L9,6 L0,0 L-9,6Z" fill={ink.navy} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
        <text x={0} y={30} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={22} fill={ink.navy}>
          N
        </text>
      </g>
    </g>
  );
};

// ===================================================================================== Newspaper

export type NewspaperProps = {
  /** Centre of the sheet (360 × 480 local). */
  x: number;
  y: number;
  scale?: number;
  headline?: string;
  /** degrees */
  rot?: number;
};

export const Newspaper: React.FC<NewspaperProps> = ({ x, y, scale = 1, headline = "WAR ENDS", rot = 0 }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  const size = headline.length > 10 ? 80 : 104;
  return (
    <g transform={`translate(${x},${y}) rotate(${fmt(rot)}) scale(${scale})`}>
      <Plate d="M-180,-240 L180,-240 L176,240 L-182,236Z" fill={ink.paper} w={w} off={off} />
      <text x={0} y={-190} textAnchor="middle" fontFamily={titleFont} fontSize={44} letterSpacing={3} fill={k}>
        THE DAILY NEWS
      </text>
      <path d="M-160,-176 L160,-176 M-160,-168 L160,-168" stroke={k} strokeWidth={w * 0.4} />
      <text x={0} y={-150} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={18} letterSpacing={2} fill={k}>
        AUGUST 1945 · EXTRA
      </text>
      <text x={0} y={-50} textAnchor="middle" fontFamily={titleFont} fontSize={size} fill={ink.brick}>
        {headline}
      </text>
      <rect x={-160} y={-20} width={150} height={120} fill="url(#ht-navy)" stroke={k} strokeWidth={w * 0.4} />
      {!lod && (
        <g stroke={k} strokeWidth={5} strokeLinecap="round" opacity={0.6}>
          {Array.from({ length: 6 }, (_, i) => (
            <path key={`r${i}`} d={`M10,${-12 + i * 22} L${i % 3 === 2 ? 120 : 160},${-12 + i * 22}`} />
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <g key={`b${i}`}>
              <path d={`M-160,${126 + i * 22} L${i % 2 ? -30 : -10},${126 + i * 22}`} />
              <path d={`M10,${126 + i * 22} L${i % 2 ? 130 : 160},${126 + i * 22}`} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

// ===================================================================================== OrdersCard

export type OrdersCardProps = {
  /** Centre of the card (300 × 200 local). */
  x: number;
  y: number;
  scale?: number;
  /** degrees */
  rot?: number;
  /** Wax seal on the card (default true). */
  sealed?: boolean;
};

export const OrdersCard: React.FC<OrdersCardProps> = ({ x, y, scale = 1, rot = 0, sealed = true }) => {
  const { w, off, lod } = useInk(scale);
  const k = ink.outline;
  return (
    <g transform={`translate(${x},${y}) rotate(${fmt(rot)}) scale(${scale})`}>
      <Plate d="M-150,-100 L150,-100 L150,100 L-150,100Z" fill={ink.paper} w={w} off={off} />
      <rect x={-136} y={-86} width={272} height={172} fill="none" stroke={ink.navy} strokeWidth={w * 0.5} />
      <text x={0} y={-44} textAnchor="middle" fontFamily={titleFont} fontSize={44} letterSpacing={6} fill={ink.navy}>
        ORDERS
      </text>
      {!lod && (
        <g stroke={k} strokeWidth={5} strokeLinecap="round" opacity={0.6}>
          <path d="M-110,-6 L110,-6" />
          <path d="M-110,18 L90,18" />
          <path d="M-110,42 L40,42" />
        </g>
      )}
      {sealed && (
        <g transform="translate(104,58)">
          <Plate d="M0,-30 Q14,-30 22,-20 Q34,-14 30,0 Q34,16 20,22 Q12,32 0,30 Q-14,32 -22,22 Q-32,14 -28,0 Q-32,-16 -20,-22 Q-12,-32 0,-30Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-brick" htOpacity={0.5} />
          <circle r={14} fill="none" stroke={ink.paper} strokeWidth={3} opacity={0.6} />
        </g>
      )}
    </g>
  );
};

// ===================================================================================== ShoreMemorial

export type ShoreMemorialProps = {
  /** Centre of the row's base line on the shore. */
  x: number;
  y: number;
  /** Row width in px. A candle or a bunch of flowers every ~56 px. */
  width: number;
  /** 0..1 loop for the candle flames, gentle. Use (frame / 40) % 1. */
  flicker?: number;
  scale?: number;
};

/**
 * Beat 7 only: a quiet row of small candles (paper, mustard flames with a soft glow) and flowers along the shore.
 * No figures, no weapons. Deliberately small and still.
 */
export const ShoreMemorial: React.FC<ShoreMemorialProps> = ({ x, y, width, flicker = 0, scale = 1 }) => {
  const { w, off, lod } = useInk(scale);
  const n = Math.max(3, Math.round(width / 56));
  const a = flicker * Math.PI * 2;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {Array.from({ length: n }, (_, i) => {
        const cx = -width / 2 + ((i + 0.5) * width) / n;
        const candle = i % 2 === 0;
        if (candle) {
          const fh = 22 * (1 + Math.sin(a + i * 1.9) * 0.1);
          const lean = Math.sin(a * 1 + i) * 1.6;
          const ch = 30 + rnd(i, 9) * 14;
          return (
            <g key={i} transform={`translate(${fmt(cx)},0)`}>
              <circle cx={0} cy={-ch - 10} r={26} fill={ink.mustard} opacity={0.22} />
              <Plate d={`M-8,0 L-8,${fmt(-ch)} L8,${fmt(-ch)} L8,0Z`} fill={ink.paper} w={w * 0.7} off={off * 0.4} />
              <path d={`M0,${fmt(-ch)} L0,${fmt(-ch - 5)}`} stroke={ink.outline} strokeWidth={2} />
              <Plate
                d={`M-6,${fmt(-ch - 4)} Q-7,${fmt(-ch - fh * 0.5)} ${fmt(lean)},${fmt(-ch - fh)} Q7,${fmt(-ch - fh * 0.5)} 6,${fmt(-ch - 4)}Z`}
                fill={ink.mustard}
                w={w * 0.5}
                off={0}
              />
            </g>
          );
        }
        const petals = [ink.brick, ink.paper, ink.mustard];
        return (
          <g key={i} transform={`translate(${fmt(cx)},0)`}>
            {[-8, 0, 9].map((sx, j) => {
              const top: Pt = [sx * 1.6, -38 - j * 6 - rnd(i, j) * 8];
              return (
                <g key={sx}>
                  <path d={`M${sx * 0.3},0 Q${sx},${fmt(top[1] * 0.5)} ${P(top)}`} stroke={ink.khaki} strokeWidth={4} fill="none" />
                  <path d={`M${sx * 0.3},0 Q${sx},${fmt(top[1] * 0.5)} ${P(top)}`} stroke={ink.outline} strokeWidth={1.4} fill="none" opacity={0.6} />
                  {[0, 72, 144, 216, 288].map((pa) => (
                    <circle
                      key={pa}
                      cx={fmt(top[0] + Math.cos((pa * Math.PI) / 180) * 5)}
                      cy={fmt(top[1] + Math.sin((pa * Math.PI) / 180) * 5)}
                      r={4.6}
                      fill={petals[(i + j) % 3]}
                      stroke={ink.outline}
                      strokeWidth={w * 0.3}
                    />
                  ))}
                  <circle cx={top[0]} cy={top[1]} r={2.6} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.25} />
                </g>
              );
            })}
            {!lod && <path d="M-12,0 Q0,-6 12,0" stroke={ink.outline} strokeWidth={w * 0.4} fill="none" />}
          </g>
        );
      })}
    </g>
  );
};

// ===================================================================================== Sword

/** Overall sword length, local units, hilt end at x = -150, scabbard tip at x = +150. */
export const SWORD_LEN = 300;

/**
 * An officer's sword in its scabbard, lying along +x, centred on (0,0) in the caller's units.
 * Used standalone by <Sword> and by Onoda's "handOver" pose (pass the caller's w/off).
 */
export const SwordShape: React.FC<{ w: number; off: number; lod: boolean }> = ({ w, off, lod }) => {
  const k = ink.outline;
  return (
    <g>
      {/* scabbard: gently curved, navy with a mustard chape and mouth */}
      <Plate d="M-82,-9 Q30,-15 150,-8 Q156,0 148,7 Q30,3 -82,9Z" fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
      <Plate d="M124,-9 Q150,-9 154,-1 Q150,7 124,6Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
      <Plate d="M-86,-11 L-70,-11 L-70,11 L-86,11Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
      {!lod && <path d="M-40,-9 L-40,8 M10,-11 L10,6" stroke={ink.mustard} strokeWidth={w * 0.6} />}
      {/* tsuba (guard) */}
      <Plate d={ell(-92, 0, 6, 18)} fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
      {/* wrapped hilt with a diamond pattern and a pommel cap */}
      <Plate d="M-150,-9 L-98,-9 L-98,9 L-150,9Z" fill={ink.khaki} w={w * 0.8} off={off * 0.4} ht="ht-brick" htOpacity={0.35} />
      {!lod && (
        <path d="M-146,-9 L-136,9 L-126,-9 L-116,9 L-106,-9 M-146,9 L-136,-9 L-126,9 L-116,-9 L-106,9" stroke={k} strokeWidth={w * 0.35} fill="none" />
      )}
      <Plate d="M-158,-8 L-148,-10 L-148,10 L-158,8Z" fill={ink.mustard} w={w * 0.6} off={0} />
    </g>
  );
};

export type SwordProps = { x: number; y: number; scale?: number; /** degrees */ rot?: number };

export const Sword: React.FC<SwordProps> = ({ x, y, scale = 1, rot = 0 }) => {
  const { w, off, lod } = useInk(scale);
  return (
    <g transform={`translate(${x},${y}) rotate(${fmt(rot)}) scale(${scale})`}>
      <SwordShape w={w} off={off} lod={lod} />
    </g>
  );
};
