import React from "react";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { rnd } from "../../figures/lfShared";

/**
 * Chapter 4 Paris pieces (world units), Restoration Paris c. 1824–26: NO Eiffel Tower (1889) and no Haussmann
 * boulevards (1850s+). Old tall houses with mansard roofs and shutters, Notre-Dame's two square towers and a dome on
 * the skyline, a globe, a fleur-de-lis courtroom drape, the dock rail and the Palais de Justice portico.
 */

const W = 7;
const OFF = 3.5;

/** Paris rooftops against the sky, baseline y: mansards with dormers, chimney pots, Notre-Dame's towers, a dome. */
export const ParisSkyline: React.FC<{ x0: number; x1: number; y: number; ndX: number; domeX: number; fill?: string }> = ({ x0, x1, y, ndX, domeX, fill = ink.navy2 }) => {
  const parts: string[] = [];
  let x = x0;
  let i = 0;
  while (x < x1) {
    const w = 110 + rnd(i, 3) * 90;
    const h = 120 + rnd(i, 4) * 110;
    const m = 34 + rnd(i, 5) * 20; // mansard slope
    parts.push(`M${x},${y} L${x},${y - h} L${x + m * 0.5},${y - h - m} L${x + w - m * 0.5},${y - h - m} L${x + w},${y - h} L${x + w},${y}Z`);
    // chimney stacks with pots
    const cx = x + w * (0.25 + rnd(i, 6) * 0.5);
    parts.push(`M${cx - 14},${y - h - m + 2} L${cx - 14},${y - h - m - 40} L${cx + 14},${y - h - m - 40} L${cx + 14},${y - h - m + 2}Z`);
    parts.push(`M${cx - 10},${y - h - m - 40} L${cx - 8},${y - h - m - 54} L${cx - 2},${y - h - m - 54} L${cx},${y - h - m - 40}Z`);
    x += w - 4;
    i++;
  }
  // Notre-Dame: two square towers with a rose-window front between them
  const nd = `M${ndX - 170},${y} L${ndX - 170},${y - 420} L${ndX - 60},${y - 420} L${ndX - 60},${y - 300} L${ndX + 60},${y - 300} L${ndX + 60},${y - 420} L${ndX + 170},${y - 420} L${ndX + 170},${y}Z`;
  // a ribbed dome on a drum, lantern on top
  const dome = `M${domeX - 150},${y} L${domeX - 150},${y - 260} L${domeX - 110},${y - 260} L${domeX - 110},${y - 330} Q${domeX - 110},${y - 470} ${domeX},${y - 480} Q${domeX + 110},${y - 470} ${domeX + 110},${y - 330} L${domeX + 110},${y - 260} L${domeX + 150},${y - 260} L${domeX + 150},${y}Z M${domeX - 16},${y - 478} L${domeX - 16},${y - 540} L${domeX},${y - 566} L${domeX + 16},${y - 540} L${domeX + 16},${y - 478}Z`;
  return (
    <g>
      <path d={[...parts, nd, dome].join(" ")} fill={fill} stroke={ink.outline} strokeWidth={W} strokeLinejoin="round" />
      <path d={[...parts, nd, dome].join(" ")} fill="url(#ht-navy)" opacity={0.35} />
      {/* Notre-Dame details: rose window, tower louvres */}
      <circle cx={ndX} cy={y - 230} r={44} fill="none" stroke={ink.paper} strokeWidth={5} opacity={0.45} />
      {[-115, 115].map((dx) => (
        <path key={dx} d={`M${ndX + dx - 22},${y - 300} L${ndX + dx - 22},${y - 380} M${ndX + dx + 22},${y - 300} L${ndX + dx + 22},${y - 380}`} stroke={ink.paper} strokeWidth={8} opacity={0.35} />
      ))}
      {/* dome ribs */}
      {[-60, 0, 60].map((dx) => (
        <path key={dx} d={`M${domeX + dx},${y - 330} Q${domeX + dx * 0.6},${y - 450} ${domeX},${y - 478}`} stroke={ink.paper} strokeWidth={4} fill="none" opacity={0.35} />
      ))}
    </g>
  );
};

/** One old Paris house: stone front, tall shuttered windows, a slate mansard with dormers. Base centre (x,y). */
const House: React.FC<{ x: number; y: number; s: number; seed: number; floors?: number; lit?: number }> = ({ x, y, s, seed, floors = 4, lit = 0 }) => {
  const w = 230 + rnd(seed, 1) * 60;
  const fh = 128;
  const h = floors * fh + 40;
  const stone = [ink.paper, ink.khaki, ink.paper][seed % 3];
  const shutter = [ink.navy, ink.navy2, ink.brick][seed % 3];
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <Plate d={`M${-w / 2},0 L${-w / 2},${-h} L${w / 2},${-h} L${w / 2},0Z`} fill={stone} w={W} off={OFF} ht="ht-khaki" htOpacity={0.35} />
      {/* mansard and dormers */}
      <Plate d={`M${-w / 2 - 8},${-h} L${-w / 2 + 34},${-h - 120} L${w / 2 - 34},${-h - 120} L${w / 2 + 8},${-h}Z`} fill={ink.navy} w={W} off={OFF} ht="ht-navy" htOpacity={0.5} />
      {[-w / 4, w / 4].map((dx) => (
        <g key={dx}>
          <Plate d={`M${dx - 22},${-h - 10} L${dx - 22},${-h - 70} L${dx},${-h - 92} L${dx + 22},${-h - 70} L${dx + 22},${-h - 10}Z`} fill={ink.paper} w={W * 0.7} off={0} />
          <rect x={dx - 12} y={-h - 62} width={24} height={46} fill={lit > 0 ? ink.mustard : ink.navy2} stroke={ink.outline} strokeWidth={3} />
        </g>
      ))}
      <path d={`M${w * 0.3 - 16},${-h - 112} l0,-50 l32,0 l0,50`} fill={stone} stroke={ink.outline} strokeWidth={W * 0.8} />
      {/* cornice + floor bands */}
      <path d={`M${-w / 2 - 6},${-h + 4} L${w / 2 + 6},${-h + 4}`} stroke={ink.outline} strokeWidth={W * 1.4} />
      {Array.from({ length: floors }, (_, fl) => {
        const top = -h + 40 + fl * fh;
        return (
          <g key={fl}>
            {[-w / 3, 0, w / 3].map((dx, k) => {
              const glow = lit > 0 && rnd(fl * 3 + k, seed + 9) > 0.55;
              return (
                <g key={k}>
                  <rect x={dx - 22} y={top + 16} width={44} height={84} fill={glow ? ink.mustard : ink.navy2} stroke={ink.outline} strokeWidth={4} />
                  <path d={`M${dx},${top + 16} L${dx},${top + 100}`} stroke={ink.outline} strokeWidth={3} />
                  <rect x={dx - 40} y={top + 16} width={16} height={84} fill={shutter} stroke={ink.outline} strokeWidth={3} />
                  <rect x={dx + 24} y={top + 16} width={16} height={84} fill={shutter} stroke={ink.outline} strokeWidth={3} />
                  {fl === 1 && <path d={`M${dx - 30},${top + 100} L${dx + 30},${top + 100} M${dx - 30},${top + 86} L${dx + 30},${top + 86}`} stroke={ink.outline} strokeWidth={4} />}
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

/** A row of old Paris houses from x0 to x1, base y. `skip` leaves a gap (for a shopfront) at that x. */
export const ParisRow: React.FC<{ x0: number; x1: number; y: number; s?: number; seed?: number; skip?: [number, number]; lit?: number }> = ({ x0, x1, y, s = 1, seed = 0, skip, lit = 0 }) => {
  const out: React.ReactNode[] = [];
  let x = x0;
  let i = 0;
  while (x < x1) {
    const w = (240 + rnd(i, seed + 1) * 60) * s;
    const cx = x + w / 2;
    if (!skip || cx < skip[0] || cx > skip[1]) out.push(<House key={i} x={cx} y={y} s={s} seed={i + seed} floors={3 + (rnd(i, seed + 2) > 0.5 ? 1 : 0)} lit={lit} />);
    x += w;
    i++;
  }
  return <g>{out}</g>;
};

/** A library globe on a wooden stand, centre (x,y) of the sphere; `spin` shifts the continents. */
export const Globe: React.FC<{ x: number; y: number; s?: number; spin: number; id: string }> = ({ x, y, s = 1, spin, id }) => {
  const R = 120;
  const off = ((spin % 1) + 1) % 1;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <path d="M-70,240 L70,240 L40,200 L-40,200Z M-12,200 L-12,150 L12,150 L12,200Z" fill={ink.brick} stroke={ink.outline} strokeWidth={W} strokeLinejoin="round" />
      <defs>
        <clipPath id={id}>
          <circle r={R} />
        </clipPath>
      </defs>
      <circle r={R} fill={ink.navy} />
      <g clipPath={`url(#${id})`}>
        <circle r={R} fill="url(#ht-navy)" opacity={0.5} />
        {[-1, 0, 1].map((k) => (
          <g key={k} transform={`translate(${(k + off) * 2 * R * 1.3 - R * 0.6},0)`}>
            <path d="M-80,-70 Q-40,-100 -10,-70 Q10,-40 -20,-10 Q-30,30 -10,70 Q-30,90 -50,60 Q-70,20 -60,-20Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={4} />
            <path d="M60,-90 Q110,-80 120,-40 Q100,0 70,-10 Q50,-40 60,-90Z M70,20 Q100,30 100,70 Q80,90 70,60Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={4} />
          </g>
        ))}
        <path d={`M${-R},0 L${R},0 M0,${-R} Q${R * 0.5},0 0,${R} M0,${-R} Q${-R * 0.5},0 0,${R}`} stroke={ink.paper} strokeWidth={2.5} fill="none" opacity={0.35} />
      </g>
      <circle r={R} fill="none" stroke={ink.outline} strokeWidth={W} />
      <path d={`M${-R - 14},20 A${R + 14},${R + 14} 0 1 1 ${R * 0.5},${R + 4}`} stroke={ink.mustard} strokeWidth={10} fill="none" />
      <path d={`M${-R - 14},20 A${R + 14},${R + 14} 0 1 1 ${R * 0.5},${R + 4}`} stroke={ink.outline} strokeWidth={3} fill="none" />
    </g>
  );
};

/** A fleur-de-lis (Restoration France), centred, ~60 tall at s=1. */
export const fleurD =
  "M0,-30 Q12,-16 6,0 Q18,-8 26,-2 Q30,10 18,10 Q10,8 6,4 L6,10 L14,10 L14,16 L-14,16 L-14,10 L-6,10 L-6,4 Q-10,8 -18,10 Q-30,10 -26,-2 Q-18,-8 -6,0 Q-12,-16 0,-30Z M-4,16 L-8,30 L8,30 L4,16Z";

/** Courtroom wall: navy hangings with a mustard fleur-de-lis powdering, panelled dado below, filling x0..x1, y0..y1. */
export const FleurWall: React.FC<{ x0: number; x1: number; y0: number; y1: number }> = ({ x0, x1, y0, y1 }) => {
  const cols = Math.ceil((x1 - x0) / 130) + 1;
  const rows = Math.ceil((y1 - y0) / 140) + 1;
  return (
    <g>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={ink.navy} />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="url(#ht-navy)" opacity={0.5} />
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => (
          <path key={`${r}-${c}`} d={fleurD} transform={`translate(${x0 + c * 130 + (r % 2) * 65},${y0 + 70 + r * 140})`} fill={ink.mustard} opacity={0.55} />
        )),
      )}
    </g>
  );
};

/** The front rail of the prisoner's dock: wooden panel with balusters, top rail at y, from x0..x1, down to y+h. */
export const DockRail: React.FC<{ x0: number; x1: number; y: number; h?: number }> = ({ x0, x1, y, h = 220 }) => (
  <g>
    <Plate d={`M${x0},${y + 40} L${x1},${y + 40} L${x1},${y + h} L${x0},${y + h}Z`} fill={ink.brick} w={W} off={OFF} ht="ht-brick" htOpacity={0.45} />
    {Array.from({ length: Math.floor((x1 - x0) / 60) }, (_, i) => (
      <rect key={i} x={x0 + 22 + i * 60} y={y + 4} width={16} height={40} fill={ink.khaki} stroke={ink.outline} strokeWidth={4} />
    ))}
    <Plate d={`M${x0 - 12},${y} L${x1 + 12},${y} L${x1 + 12},${y + 16} L${x0 - 12},${y + 16}Z`} fill={ink.khaki} w={W} off={OFF} />
    {[0.25, 0.75].map((u) => (
      <rect key={u} x={x0 + (x1 - x0) * u - 70} y={y + 80} width={140} height={100} fill="none" stroke={ink.outline} strokeWidth={4} opacity={0.6} />
    ))}
  </g>
);

/** The Palais de Justice portico: pediment, six columns, a flight of steps. Base centre (x,y) = foot of the steps. */
export const Portico: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const top = -720;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* back wall + doors */}
      <Plate d={`M-600,-190 L600,-190 L600,${top + 90} L-600,${top + 90}Z`} fill={ink.khaki} w={W} off={OFF} ht="ht-khaki" htOpacity={0.5} />
      <Plate d="M-80,-190 L80,-190 L80,-470 Q0,-540 -80,-470Z" fill={ink.navy} w={W} off={OFF} ht="ht-navy" htOpacity={0.5} />
      {/* columns */}
      {[-500, -300, -100, 100, 300, 500].map((cx) => (
        <g key={cx}>
          <Plate d={`M${cx - 38},-190 L${cx + 38},-190 L${cx + 32},${top + 110} L${cx - 32},${top + 110}Z`} fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.25} />
          {[-16, 0, 16].map((fx) => (
            <path key={fx} d={`M${cx + fx},-200 L${cx + fx * 0.85},${top + 120}`} stroke={ink.khaki} strokeWidth={4} />
          ))}
          <Plate d={`M${cx - 50},${top + 110} L${cx + 50},${top + 110} L${cx + 50},${top + 86} L${cx - 50},${top + 86}Z`} fill={ink.paper} w={W * 0.8} off={0} />
        </g>
      ))}
      {/* entablature + pediment */}
      <Plate d={`M-640,${top + 90} L640,${top + 90} L640,${top} L-640,${top}Z`} fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.25} />
      <text x={0} y={top + 62} textAnchor="middle" fontFamily={titleFont} fontSize={50} letterSpacing={14} fill={ink.navy}>
        PALAIS DE JUSTICE
      </text>
      <Plate d={`M-660,${top} L660,${top} L0,${top - 200}Z`} fill={ink.paper} w={W} off={OFF} ht="ht-khaki" htOpacity={0.3} />
      <path d={`M-560,${top - 14} L560,${top - 14} L0,${top - 172}Z`} fill="none" stroke={ink.outline} strokeWidth={4} />
      <circle cx={0} cy={top - 70} r={40} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
      <path d={fleurD} transform={`translate(0,${top - 72}) scale(0.9)`} fill={ink.navy} />
      {/* steps */}
      {Array.from({ length: 6 }, (_, i) => (
        <Plate key={i} d={`M${-700 - i * 30},${-190 + i * 32 + 32} L${700 + i * 30},${-190 + i * 32 + 32} L${700 + i * 30},${-190 + i * 32} L${-700 - i * 30},${-190 + i * 32}Z`} fill={i % 2 ? ink.paper : ink.khaki} w={W * 0.8} off={0} ht="ht-khaki" htOpacity={0.3} />
      ))}
    </g>
  );
};

/** A small brass plate with Oswald text (office plaques, portrait plates), centre (x,y). */
export const BrassPlate: React.FC<{ x: number; y: number; text: string; size?: number; p?: number; fill?: string; color?: string }> = ({ x, y, text, size = 30, p = 1, fill = ink.mustard, color = ink.outline }) => {
  if (p <= 0.01) return null;
  const w = text.length * size * 0.62 + 50;
  return (
    <g transform={`translate(${x},${y}) scale(${p})`}>
      <Plate d={`M${-w / 2},${-size * 0.9} L${w / 2},${-size * 0.9} L${w / 2},${size * 0.9} L${-w / 2},${size * 0.9}Z`} fill={fill} w={W * 0.8} off={OFF} ht="ht-khaki" htOpacity={0.35} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={4} fill={color}>
        {text}
      </text>
    </g>
  );
};

/** A verdict label slapped on in world space: paper slip, double border and Anton text in `color`; thumps in at `at`. */
export const VerdictStamp: React.FC<{ x: number; y: number; text: string; f: number; at: number; size?: number; rot?: number; color?: string }> = ({
  x,
  y,
  text,
  f,
  at,
  size = 80,
  rot = -8,
  color = ink.brick,
}) => {
  const t = f - at;
  if (t < 0) return null;
  const s = 1 + 0.6 * Math.max(0, 1 - t / 6) ** 2;
  const w = text.length * size * 0.5 + 90;
  const h = size + 56;
  return (
    <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={Math.min(1, t / 3)}>
      <rect x={-w / 2 + 12} y={-h / 2 + 14} width={w} height={h} fill={ink.outline} opacity={0.45} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={ink.paper} stroke={color} strokeWidth={10} />
      <rect x={-w / 2 + 14} y={-h / 2 + 14} width={w - 28} height={h - 28} fill="none" stroke={color} strokeWidth={3} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={titleFont} fontSize={size} letterSpacing={6} fill={color}>
        {text}
      </text>
    </g>
  );
};
