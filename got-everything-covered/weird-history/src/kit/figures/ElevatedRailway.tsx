import React from "react";
import { ink } from "../palette";
import { fmt, offFor, Plate, Pt, strokeFor, useScreenScale } from "./shared";

export type ElevatedRailwayProps = {
  /** Ground point under the middle of the span, in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = deck top about 375 px above the ground. */
  scale?: number;
  /** Length of the trestle in local units (default 900, i.e. 900 px at scale 1). Columns every 220. */
  span?: number;
  /** 0..1: the middle column buckles and the girder above it sags into a kink. */
  bend?: number;
  /** Draw a stopped elevated-railway car on the track (left of the kink). */
  train?: boolean;
  /** Local x of the car's centre. Default -span * 0.28. */
  trainX?: number;
};

/** Local heights: bottom chord, top chord and rail top of the deck girder. */
export const EL_DECK = { bottom: -300, top: -356, rail: -374 };
const COL_SP = 220;
const PANEL = 44;

/**
 * The Atlantic Avenue elevated railway: a riveted steel lattice girder on steel columns with knee
 * braces. Everything is drawn through one deformation so `bend` buckles it as a single structure.
 */
export const ElevatedRailway: React.FC<ElevatedRailwayProps> = ({ x, y, scale = 1, span = 900, bend = 0, train = false, trainX }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.45;
  const b = Math.max(0, Math.min(1, bend));
  const half = span / 2;
  const sag = (xx: number) => b * 110 * Math.max(0, 1 - Math.abs(xx) / COL_SP);
  // The deck droops; the far side of the kink also twists down a touch more for a torn look.
  const def = (p: Pt): Pt => [p[0] + (p[1] < -200 ? b * 6 * Math.sign(p[0]) * Math.max(0, 1 - Math.abs(p[0]) / COL_SP) : 0), p[1] + (p[1] < -200 ? sag(p[0]) * (p[0] > 0 ? 1.08 : 1) : 0)];
  const P = (p: Pt) => {
    const q = def(p);
    return `${fmt(q[0])},${fmt(q[1])}`;
  };
  const line = (list: Pt[]) => list.map((p, i) => `${i ? "L" : "M"}${P(p)}`).join(" ");
  const lw = Math.max(1.6, 2.4 * Math.sqrt(screen)) / Math.abs(scale);

  // Panel points along the deck (always include x = 0, the kink).
  const xs: number[] = [];
  for (let xx = 0; xx <= half; xx += PANEL) xs.push(xx);
  for (let xx = -PANEL; xx >= -half; xx -= PANEL) xs.unshift(xx);
  if (xs[0] > -half) xs.unshift(-half);
  if (xs[xs.length - 1] < half) xs.push(half);
  const { bottom: yb, top: yt, rail: yr } = EL_DECK;

  const girder = `${line(xs.map((xx) => [xx, yt] as Pt))} ${xs
    .slice()
    .reverse()
    .map((xx) => `L${P([xx, yb])}`)
    .join(" ")} Z`;
  const web: string[] = [];
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i];
    const c = xs[i + 1];
    web.push(line([[a, yb + 6], [c, yt - 6]]));
    web.push(line([[a, yt - 6], [c, yb + 6]]));
  }
  const ties: string[] = [];
  for (let xx = -half + 10; xx < half; xx += lod ? 30 : 20) ties.push(line([[xx, yt - 2], [xx, yt - 12]]));

  // Columns
  const cols: number[] = [];
  for (let xx = 0; xx <= half - 30; xx += COL_SP) cols.push(xx);
  for (let xx = -COL_SP; xx >= -half + 30; xx -= COL_SP) cols.unshift(xx);

  const column = (cx: number) => {
    const topY = yb + sag(cx) + 2;
    const buckled = cx === 0 && b > 0;
    const kink: Pt = [cx + b * 52, -130 + b * 30];
    const pathPts: Pt[] = buckled ? [[cx, 0], kink, [cx + b * 8, topY]] : [[cx, 0], [cx, topY]];
    const d = pathPts.map((p, i) => `${i ? "L" : "M"}${fmt(p[0])},${fmt(p[1])}`).join(" ");
    return (
      <g key={cx}>
        <path d={d} stroke={ink.outline} strokeWidth={30 + 2 * w} fill="none" strokeLinejoin="miter" />
        <path d={d} stroke={ink.navy2} strokeWidth={30} fill="none" strokeLinejoin="miter" transform={`translate(${off * 0.6},${off * 0.4})`} />
        <path d={d} stroke="url(#ht-navy)" strokeWidth={14} fill="none" strokeLinejoin="miter" transform={`translate(${off * 0.6 + 6},${off * 0.4})`} opacity={0.8} />
        {/* flange line down the web */}
        <path d={d} stroke={ink.outline} strokeWidth={lw} fill="none" transform="translate(-6,0)" />
        {!lod &&
          pathPts.slice(0, -1).map((p, i) => {
            const q = pathPts[i + 1];
            const n = 6;
            return Array.from({ length: n }).map((_, j) => {
              const t = (j + 0.5) / n;
              return <circle key={`${i}-${j}`} cx={fmt(p[0] + (q[0] - p[0]) * t + 8)} cy={fmt(p[1] + (q[1] - p[1]) * t)} r={3} fill={ink.paper} stroke={ink.outline} strokeWidth={lw * 0.6} />;
            });
          })}
        {/* base plate */}
        <Plate d={`M${cx - 28},2 L${cx + 28},2 L${cx + 22},-12 L${cx - 22},-12 Z`} fill={ink.paper} w={w * 0.7} off={off * 0.4} />
        {/* knee braces */}
        {(!buckled || b < 0.5) && (
          <path d={`${line([[cx - 56, yb], [cx - 6, yb + 64]])} ${line([[cx + 56, yb], [cx + 6, yb + 64]])}`} stroke={ink.outline} strokeWidth={w * 1.4} fill="none" strokeLinecap="round" />
        )}
        {buckled && b >= 0.5 && (
          <path d={`M${P([cx - 56, yb])} L${fmt(cx - 10)},${fmt(yb + 64 + sag(cx) * 0.6)} M${P([cx + 56, yb])} L${fmt(cx + 40)},${fmt(yb + 96 + sag(cx) * 0.7)}`} stroke={ink.outline} strokeWidth={w * 1.4} fill="none" strokeLinecap="round" />
        )}
      </g>
    );
  };

  // Train car, sitting on the rail, tilted with the local slope of the deck.
  const tx = trainX ?? -span * 0.28;
  const carW = 300;
  const a0 = def([tx - carW / 2, yr]);
  const a1 = def([tx + carW / 2, yr]);
  const tilt = (Math.atan2(a1[1] - a0[1], a1[0] - a0[0]) * 180) / Math.PI;
  const mid: Pt = [(a0[0] + a1[0]) / 2, (a0[1] + a1[1]) / 2];

  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {cols.map(column)}
      {/* deck girder */}
      <path d={girder} fill={ink.navy2} transform={`translate(${off},${off * 0.7})`} />
      <path d={girder} fill="url(#ht-navy)" opacity={0.5} transform={`translate(${off},${off * 0.7})`} />
      <g stroke={ink.outline} strokeWidth={lw * 1.2} fill="none">
        {web.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      {/* chords */}
      <path d={line(xs.map((xx) => [xx, yt + 8] as Pt))} stroke={ink.outline} strokeWidth={lw * 1.4} fill="none" />
      <path d={line(xs.map((xx) => [xx, yb - 8] as Pt))} stroke={ink.outline} strokeWidth={lw * 1.4} fill="none" />
      {!lod && (
        <g fill={ink.paper} stroke={ink.outline} strokeWidth={lw * 0.5}>
          {xs.map((xx) => {
            const q1 = def([xx, yt + 4]);
            const q2 = def([xx, yb - 4]);
            return (
              <g key={xx}>
                <circle cx={fmt(q1[0])} cy={fmt(q1[1])} r={3.2} />
                <circle cx={fmt(q2[0])} cy={fmt(q2[1])} r={3.2} />
              </g>
            );
          })}
        </g>
      )}
      <path d={girder} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" />
      {/* ties and rail */}
      <g stroke={ink.outline} strokeWidth={lw * 2.2} strokeLinecap="butt">
        {ties.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <path d={line(xs.map((xx) => [xx, yr + 4] as Pt))} stroke={ink.outline} strokeWidth={w * 1.6} fill="none" strokeLinejoin="round" />
      <path d={line(xs.map((xx) => [xx, yr + 2] as Pt))} stroke={ink.paper} strokeWidth={w * 0.4} fill="none" opacity={0.6} />
      {/* torn rivet pop at the kink */}
      {b > 0.3 && (
        <path
          d={`M${P([0, yt - 30])} l6,-22 l5,18 l18,-8 l-10,16 l20,8 l-22,4`}
          fill="none"
          stroke={ink.outline}
          strokeWidth={w * 0.6}
          strokeLinejoin="round"
          strokeLinecap="round"
          opacity={Math.min(1, (b - 0.3) * 3)}
        />
      )}

      {train && (
        <g transform={`translate(${fmt(mid[0])},${fmt(mid[1])}) rotate(${fmt(tilt)})`}>
          {/* trucks */}
          {[-carW * 0.32, carW * 0.32].map((wx) => (
            <g key={wx}>
              <Plate d={`M${wx - 36},-22 L${wx + 36},-22 L${wx + 30},-6 L${wx - 30},-6 Z`} fill={ink.outline} w={w * 0.6} off={0} />
              <circle cx={wx - 20} cy={-8} r={11} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.7} />
              <circle cx={wx + 20} cy={-8} r={11} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.7} />
            </g>
          ))}
          {/* body */}
          <Plate d={`M${-carW / 2},-24 L${carW / 2},-24 L${carW / 2},-128 L${-carW / 2},-128 Z`} fill={ink.mustard} w={w} off={off} />
          <path d={`M${carW * 0.15},-26 L${carW / 2 - 2},-26 L${carW / 2 - 2},-126 L${carW * 0.15},-126 Z`} fill="url(#ht-brick)" opacity={0.5} />
          <Plate d={`M${-carW / 2 - 8},-128 Q0,-150 ${carW / 2 + 8},-128 L${carW / 2 + 8},-138 Q0,-162 ${-carW / 2 - 8},-138 Z`} fill={ink.navy} w={w * 0.9} off={off * 0.5} />
          <path d={`M${-carW / 2},-44 L${carW / 2},-44`} stroke={ink.outline} strokeWidth={w * 0.6} />
          {/* windows */}
          {Array.from({ length: 6 }).map((_, i) => {
            const wx = -carW / 2 + 22 + i * ((carW - 44) / 6);
            return <Plate key={i} d={`M${fmt(wx)},-112 L${fmt(wx + 30)},-112 L${fmt(wx + 30)},-70 L${fmt(wx)},-70 Z`} fill={ink.navy2} w={w * 0.6} off={off * 0.3} />;
          })}
          {/* end doors */}
          <path d={`M${-carW / 2 + 4},-30 L${-carW / 2 + 4},-120 M${carW / 2 - 4},-30 L${carW / 2 - 4},-120`} stroke={ink.outline} strokeWidth={w * 0.6} />
        </g>
      )}
    </g>
  );
};
