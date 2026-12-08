import React from "react";
import { ink } from "../palette";
import { fmt, offFor, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";

export { ElevatedRailway, EL_DECK } from "./ElevatedRailway";
export type { ElevatedRailwayProps } from "./ElevatedRailway";

/**
 * Ep 4 street props for the North End, January 1919: a row of brick tenements, a clapboard
 * wooden building that can be slammed flat, and a delivery wagon. The elevated railway lives in
 * ElevatedRailway.tsx and is re-exported here.
 */

// ---- Tenements ---------------------------------------------------------------------------------

export type TenementsProps = {
  /** Ground point under the middle of the row, in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 620 px wide and up to 560 px tall. */
  scale?: number;
  /** 0, 1 or 2: changes the rooflines, colours and which building has the fire escape. */
  variant?: 0 | 1 | 2;
};

type Bldg = { w: number; floors: number; fill: string; ht?: string; escape?: boolean; awning?: string };

const ROWS: Bldg[][] = [
  [
    { w: 200, floors: 4, fill: ink.brick, ht: "ht-brick", awning: ink.mustard },
    { w: 190, floors: 5, fill: ink.khaki, ht: "ht-khaki", escape: true },
    { w: 230, floors: 4, fill: ink.brick, ht: "ht-navy", awning: ink.navy2 },
  ],
  [
    { w: 220, floors: 5, fill: ink.brick, ht: "ht-navy", escape: true },
    { w: 180, floors: 4, fill: ink.mustard, ht: "ht-brick", awning: ink.brick },
    { w: 220, floors: 5, fill: ink.brick, ht: "ht-brick" },
  ],
  [
    { w: 210, floors: 4, fill: ink.khaki, ht: "ht-khaki", awning: ink.brick },
    { w: 210, floors: 5, fill: ink.brick, ht: "ht-brick", escape: true },
    { w: 200, floors: 3, fill: ink.brick, ht: "ht-navy", awning: ink.mustard },
  ],
];

const FLOOR = 96;
const GROUND = 110;

/** A row of three attached North End brick tenements with cornices, shopfronts and stoops. */
export const Tenements: React.FC<TenementsProps> = ({ x, y, scale = 1, variant = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const row = ROWS[variant] ?? ROWS[0];
  const total = row.reduce((s, b) => s + b.w, 0);
  let cursor = -total / 2;
  const sw = Math.max(1.4, 2 * Math.sqrt(screen)) / Math.abs(scale);

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {row.map((b, bi) => {
        const x0 = cursor;
        cursor += b.w;
        const x1 = x0 + b.w;
        const top = -(GROUND + b.floors * FLOOR);
        const facade = `M${x0},0 L${x0},${top} L${x1},${top} L${x1},0 Z`;
        const cols = b.w > 205 ? 4 : 3;
        const winW = (b.w - 30) / cols - 16;
        const windows: React.ReactNode[] = [];
        for (let f = 0; f < b.floors; f++) {
          const fy = -GROUND - f * FLOOR - FLOOR + 18;
          for (let c = 0; c < cols; c++) {
            const wx = x0 + 15 + 8 + c * ((b.w - 30) / cols);
            const lit = (f * 7 + c * 3 + bi + variant) % 5 === 0;
            windows.push(
              <g key={`${f}-${c}`}>
                <Plate d={`M${fmt(wx)},${fmt(fy)} L${fmt(wx + winW)},${fmt(fy)} L${fmt(wx + winW)},${fmt(fy + 58)} L${fmt(wx)},${fmt(fy + 58)} Z`} fill={lit ? ink.mustard : ink.navy} w={w * 0.6} off={off * 0.3} />
                {!lod && <path d={`M${fmt(wx + winW / 2)},${fmt(fy)} L${fmt(wx + winW / 2)},${fmt(fy + 58)} M${fmt(wx)},${fmt(fy + 29)} L${fmt(wx + winW)},${fmt(fy + 29)}`} stroke={ink.paper} strokeWidth={sw * 1.2} opacity={0.7} />}
                {/* stone lintel and sill */}
                <path d={`M${fmt(wx - 5)},${fmt(fy - 4)} L${fmt(wx + winW + 5)},${fmt(fy - 4)}`} stroke={ink.paper} strokeWidth={7} />
                <path d={`M${fmt(wx - 5)},${fmt(fy - 4)} L${fmt(wx + winW + 5)},${fmt(fy - 4)}`} stroke={ink.outline} strokeWidth={sw} transform="translate(0,4)" />
                <path d={`M${fmt(wx - 4)},${fmt(fy + 62)} L${fmt(wx + winW + 4)},${fmt(fy + 62)}`} stroke={ink.outline} strokeWidth={sw * 2.2} />
              </g>,
            );
          }
        }
        const doorX = x0 + b.w * (bi % 2 ? 0.7 : 0.3);
        return (
          <g key={bi}>
            <Plate d={facade} fill={b.fill} w={w} off={off} ht={b.ht} htOpacity={0.35} />
            {/* brick coursing */}
            {!lod && (
              <g stroke={ink.outline} strokeWidth={sw * 0.7} opacity={0.22}>
                {Array.from({ length: Math.floor((-top - GROUND) / 14) }).map((_, i) => (
                  <path key={i} d={`M${x0 + 2},${top + 14 * (i + 1)} L${x1 - 2},${top + 14 * (i + 1)}`} />
                ))}
              </g>
            )}
            {/* cornice */}
            <Plate d={`M${x0 - 10},${top} L${x1 + 10},${top} L${x1 + 10},${top - 22} L${x0 - 10},${top - 22} Z`} fill={ink.navy} w={w * 0.8} off={off * 0.5} />
            {!lod && (
              <g fill={ink.paper}>
                {Array.from({ length: Math.floor(b.w / 18) }).map((_, i) => (
                  <rect key={i} x={x0 + 4 + i * 18} y={top - 2} width={8} height={8} stroke={ink.outline} strokeWidth={sw * 0.6} />
                ))}
              </g>
            )}
            {windows}
            {/* shopfront band */}
            <path d={`M${x0},${-GROUND} L${x1},${-GROUND}`} stroke={ink.outline} strokeWidth={w * 0.8} />
            {b.awning ? (
              <g>
                <Plate d={`M${x0 + 8},${-GROUND + 6} L${x1 - 8},${-GROUND + 6} L${x1 + 4},${-GROUND + 40} L${x0 - 4},${-GROUND + 40} Z`} fill={b.awning} w={w * 0.8} off={off * 0.5} />
                {!lod &&
                  Array.from({ length: Math.floor(b.w / 28) }).map((_, i) => (
                    <path key={i} d={`M${x0 + 18 + i * 28},${-GROUND + 6} L${x0 + 14 + i * 28},${-GROUND + 40}`} stroke={ink.paper} strokeWidth={8} opacity={0.6} />
                  ))}
                <Plate d={`M${x0 + 14},${-GROUND + 48} L${x1 - 14},${-GROUND + 48} L${x1 - 14},-14 L${x0 + 14},-14 Z`} fill={ink.navy2} w={w * 0.7} off={off * 0.4} ht="ht-navy" htOpacity={0.5} />
              </g>
            ) : (
              <g>
                {[0.18, 0.82].map((f) => (
                  <Plate key={f} d={`M${fmt(x0 + b.w * f - 22)},${-GROUND + 24} L${fmt(x0 + b.w * f + 22)},${-GROUND + 24} L${fmt(x0 + b.w * f + 22)},-30 L${fmt(x0 + b.w * f - 22)},-30 Z`} fill={ink.navy} w={w * 0.6} off={off * 0.3} />
                ))}
              </g>
            )}
            {/* door and stoop */}
            <Plate d={`M${fmt(doorX - 20)},-14 L${fmt(doorX - 20)},${-GROUND + 30} Q${fmt(doorX)},${-GROUND + 14} ${fmt(doorX + 20)},${-GROUND + 30} L${fmt(doorX + 20)},-14 Z`} fill={ink.outline} w={w * 0.6} off={0} />
            <Plate d={`M${fmt(doorX - 30)},0 L${fmt(doorX + 30)},0 L${fmt(doorX + 30)},-7 L${fmt(doorX + 24)},-7 L${fmt(doorX + 24)},-14 L${fmt(doorX - 24)},-14 L${fmt(doorX - 24)},-7 L${fmt(doorX - 30)},-7 Z`} fill={ink.paper} w={w * 0.6} off={off * 0.3} />
            {/* fire escape */}
            {b.escape && (
              <g stroke={ink.outline} fill="none" strokeLinecap="round">
                {Array.from({ length: b.floors - 1 }).map((_, f) => {
                  const by = -GROUND - (f + 1) * FLOOR + 14;
                  const ex0 = x0 + 16;
                  const ex1 = x1 - 16;
                  return (
                    <g key={f}>
                      <path d={`M${ex0},${by} L${ex1},${by}`} strokeWidth={w * 0.9} />
                      <path d={`M${ex0},${by - 26} L${ex1},${by - 26}`} strokeWidth={sw * 1.3} />
                      {!lod &&
                        Array.from({ length: 8 }).map((_, i) => (
                          <path key={i} d={`M${fmt(ex0 + ((ex1 - ex0) * i) / 7)},${by} L${fmt(ex0 + ((ex1 - ex0) * i) / 7)},${by - 26}`} strokeWidth={sw} />
                        ))}
                      <path d={`M${f % 2 ? ex0 + 20 : ex1 - 20},${by} L${f % 2 ? ex1 - 40 : ex0 + 40},${by + FLOOR}`} strokeWidth={sw * 1.6} />
                    </g>
                  );
                })}
              </g>
            )}
          </g>
        );
      })}
      {/* party-wall lines between buildings */}
      <path d={`M${-total / 2},0 L${total / 2},0`} stroke={ink.outline} strokeWidth={w} />
    </g>
  );
};

// ---- Wooden building ---------------------------------------------------------------------------

export type WoodenBuildingProps = {
  /** Ground point under the middle, in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 340 px wide and 400 px tall to the gable peak. */
  scale?: number;
  /**
   * 0..1: the frame racks over to the right (away from a wave coming from the left), sags and,
   * past ~0.6, lies flat as a heap of planks.
   */
  collapse?: number;
};

// Loose planks for the collapsed heap: [x, y, length, angle].
const PLANKS: [number, number, number, number][] = [
  [-150, -18, 130, -8],
  [-40, -30, 160, 12],
  [90, -22, 140, -14],
  [160, -10, 110, 6],
  [-100, -46, 120, 28],
  [30, -54, 150, -22],
  [-190, -6, 90, 3],
  [120, -44, 100, 34],
];

/** A two-storey clapboard warehouse with a gable roof (the kind the wave flattened). */
export const WoodenBuilding: React.FC<WoodenBuildingProps> = ({ x, y, scale = 1, collapse = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const id = useFigureId("wood");
  const c = Math.max(0, Math.min(1, collapse));
  const rack = Math.min(1, c / 0.6); // racking phase
  const flat = Math.max(0, (c - 0.45) / 0.55); // falling flat
  const skew = -38 * rack - 14 * flat;
  const sy = 1 - 0.25 * rack - 0.68 * flat;
  const bodyOpacity = 1 - Math.max(0, (c - 0.8) / 0.2) * 0.85;
  const sw = Math.max(1.4, 2 * Math.sqrt(screen)) / Math.abs(scale);
  const W = 170;
  const wall = `M${-W},0 L${-W},-270 L${W},-270 L${W},0 Z`;
  const roof = `M${-W - 22},-262 L0,-400 L${W + 22},-262 Z`;

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <clipPath id={`${id}-wall`}>
          <path d={wall} />
        </clipPath>
      </defs>
      <g opacity={bodyOpacity} transform={`scale(1,${fmt(sy)}) skewX(${fmt(skew)})`}>
        <Plate d={roof} fill={ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.5} />
        <path d={wall} fill={ink.khaki} transform={`translate(${off},${off * 0.7})`} />
        <g clipPath={`url(#${id}-wall)`}>
          <g stroke={ink.outline} strokeWidth={sw} opacity={0.55}>
            {Array.from({ length: lod ? 9 : 18 }).map((_, i) => (
              <path key={i} d={`M${-W},${fmt(-((i + 1) * 270) / (lod ? 9 : 18))} L${W},${fmt(-((i + 1) * 270) / (lod ? 9 : 18))}`} />
            ))}
          </g>
          <rect x={W * 0.45} y={-280} width={W} height={290} fill="url(#ht-navy)" opacity={0.4} />
        </g>
        <path d={wall} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
        {/* corner boards */}
        <path d={`M${-W + 8},0 L${-W + 8},-270 M${W - 8},0 L${W - 8},-270`} stroke={ink.paper} strokeWidth={8} />
        {/* windows */}
        {[-100, 0, 100].map((wx) => (
          <g key={wx}>
            <Plate d={`M${wx - 26},-236 L${wx + 26},-236 L${wx + 26},-172 L${wx - 26},-172 Z`} fill={ink.navy2} w={w * 0.7} off={off * 0.4} />
            {!lod && <path d={`M${wx},-236 L${wx},-172 M${wx - 26},-204 L${wx + 26},-204`} stroke={ink.paper} strokeWidth={sw * 1.4} />}
          </g>
        ))}
        {/* big loading door and a small one */}
        <Plate d="M-130,0 L-130,-120 L-40,-120 L-40,0 Z" fill={ink.brick} w={w * 0.8} off={off * 0.5} ht="ht-brick" htOpacity={0.4} />
        {!lod && <path d="M-130,-120 L-40,0 M-40,-120 L-130,0" stroke={ink.outline} strokeWidth={sw * 1.6} />}
        <Plate d="M60,0 L60,-104 L110,-104 L110,0 Z" fill={ink.navy} w={w * 0.7} off={off * 0.4} />
        {/* sign board */}
        <Plate d="M-90,-150 L90,-150 L90,-130 L-90,-130 Z" fill={ink.paper} w={w * 0.6} off={off * 0.3} />
      </g>
      {/* the heap of planks once it is down */}
      {flat > 0 &&
        PLANKS.map(([px, py, len, a], i) => {
          const t = Math.max(0, Math.min(1, flat * 1.6 - i * 0.08));
          if (t <= 0) return null;
          return (
            <g key={i} transform={`translate(${fmt(px)},${fmt(py * t)}) rotate(${fmt(a * t)})`} opacity={Math.min(1, t * 1.5)}>
              <Plate d={`M${-len / 2},-8 L${len / 2},-8 L${len / 2},8 L${-len / 2},8 Z`} fill={i % 3 === 2 ? ink.navy : ink.khaki} w={w * 0.7} off={off * 0.4} />
              {!lod && <path d={`M${-len / 2 + 6},0 L${len / 2 - 6},0`} stroke={ink.outline} strokeWidth={sw * 0.8} opacity={0.5} />}
            </g>
          );
        })}
    </g>
  );
};

// ---- Wagon -------------------------------------------------------------------------------------

export type WagonProps = {
  /** Ground point under the middle, in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 330 px long. */
  scale?: number;
  /** Shafts point this way. Default "right". */
  facing?: "left" | "right";
  /** 0..1 tips the wagon over onto its side (pushed by the wave). Default 0. */
  tip?: number;
};

/** An empty horse-drawn delivery wagon (no horse) loaded with three barrels. */
export const Wagon: React.FC<WagonProps> = ({ x, y, scale = 1, facing = "right", tip = 0 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const dir = facing === "left" ? -1 : 1;
  const sw = Math.max(1.4, 2 * Math.sqrt(screen)) / Math.abs(scale);
  const t = Math.max(0, Math.min(1, tip));
  const wheel = (cx: number, r: number) => (
    <g>
      <circle cx={cx} cy={-r} r={r} fill={ink.brick} stroke={ink.outline} strokeWidth={w} />
      <circle cx={cx} cy={-r} r={r - 9} fill={ink.paper} stroke={ink.outline} strokeWidth={sw} />
      {Array.from({ length: lod ? 6 : 12 }).map((_, i) => {
        const a = (i * Math.PI * 2) / (lod ? 6 : 12);
        return <path key={i} d={`M${cx},${-r} L${fmt(cx + Math.cos(a) * (r - 9))},${fmt(-r + Math.sin(a) * (r - 9))}`} stroke={ink.outline} strokeWidth={sw * 1.4} />;
      })}
      <circle cx={cx} cy={-r} r={9} fill={ink.mustard} stroke={ink.outline} strokeWidth={sw} />
    </g>
  );
  const barrel = (bx: number, by: number) => (
    <g key={bx}>
      <Plate d={`M${bx - 30},${by} Q${bx - 38},${by - 40} ${bx - 30},${by - 80} L${bx + 30},${by - 80} Q${bx + 38},${by - 40} ${bx + 30},${by} Z`} fill={ink.khaki} w={w * 0.8} off={off * 0.5} ht="ht-khaki" htOpacity={0.5} />
      <path d={`M${bx - 34},${by - 18} L${bx + 34},${by - 18} M${bx - 34},${by - 62} L${bx + 34},${by - 62}`} stroke={ink.outline} strokeWidth={sw * 2.4} />
      {!lod && <path d={`M${bx - 10},${by - 4} L${bx - 12},${by - 76} M${bx + 12},${by - 4} L${bx + 12},${by - 76}`} stroke={ink.outline} strokeWidth={sw} opacity={0.5} />}
    </g>
  );
  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale}) rotate(${fmt(t * 72)} 150 0)`}>
      {/* shafts resting on the ground */}
      <path d="M110,-92 L230,-6" stroke={ink.outline} strokeWidth={14 + 2 * w} strokeLinecap="round" />
      <path d="M110,-92 L230,-6" stroke={ink.khaki} strokeWidth={10} strokeLinecap="round" />
      {wheel(-100, 64)}
      {/* bed */}
      <Plate d="M-150,-96 L130,-96 L130,-150 L-150,-150 Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
      {!lod && <path d="M-150,-123 L130,-123" stroke={ink.outline} strokeWidth={sw * 1.2} />}
      <Plate d="M-150,-150 L-150,-170 L-140,-170 L-140,-150 Z M120,-150 L120,-170 L130,-170 L130,-150 Z" fill={ink.navy2} w={w * 0.6} off={off * 0.3} />
      {[-90, -14, 62].map((bx) => barrel(bx, -150))}
      {wheel(80, 50)}
    </g>
  );
};
