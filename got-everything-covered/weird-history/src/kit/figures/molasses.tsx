import React from "react";
import { ink } from "../palette";

/**
 * Molasses ink for Ep 4. There is no brown ink in the palette, so molasses is printed the way a
 * risograph would fake it: a brick plate with a dense outline-ink halftone overprinted on top, which
 * reads as a dark red-brown. Mustard is the glossy amber highlight; paper is the hard specular glint.
 *
 * The dot pattern is registered per figure (ids from useFigureId), sized in *screen pixels* so the
 * screen texture stays the same at any figure scale. Nothing here touches the shared HalftoneDefs.
 */

/** Dot spacing on screen, in px. Two dots per cell (centre + corner) for a dense overprint. */
const SP_PX = 7;

/**
 * Registers `${id}-mol` (the dense outline overprint) and `${id}-molLite` (a lighter overprint
 * for the glossy face nearer the highlight). `screen` is the figure's screen scale.
 */
export const MolassesDefs: React.FC<{ id: string; screen: number }> = ({ id, screen }) => {
  const sp = SP_PX / Math.max(0.05, screen);
  const cell = (pid: string, r: number) => (
    <pattern id={pid} width={sp} height={sp} patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
      <circle cx={sp / 2} cy={sp / 2} r={r * sp} fill={ink.outline} />
      <circle cx={0} cy={0} r={r * sp} fill={ink.outline} />
      <circle cx={sp} cy={0} r={r * sp} fill={ink.outline} />
      <circle cx={0} cy={sp} r={r * sp} fill={ink.outline} />
      <circle cx={sp} cy={sp} r={r * sp} fill={ink.outline} />
    </pattern>
  );
  return (
    <defs>
      {cell(`${id}-mol`, 0.36)}
      {cell(`${id}-molLite`, 0.24)}
    </defs>
  );
};

/** A molasses plate: brick + dense outline overprint, slightly off register, with an inked edge. */
export const MolassesPlate: React.FC<{
  d: string;
  id: string;
  w: number;
  off: number;
  lite?: boolean;
  stroke?: boolean;
  fillRule?: "evenodd" | "nonzero";
}> = ({ d, id, w, off, lite, stroke = true, fillRule = "nonzero" }) => (
  <g>
    <g transform={`translate(${off},${off * 0.7})`}>
      <path d={d} fill={ink.brick} fillRule={fillRule} />
      <path d={d} fill={`url(#${id}-${lite ? "molLite" : "mol"})`} fillRule={fillRule} />
    </g>
    {stroke && <path d={d} fill="none" stroke={ink.outline} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" fillRule={fillRule} />}
  </g>
);

/** A glossy highlight stroke: mustard band with a thin paper glint riding on it. */
export const Gloss: React.FC<{ d: string; width: number; glint?: boolean; opacity?: number }> = ({ d, width, glint = true, opacity = 1 }) => (
  <g opacity={opacity}>
    <path d={d} stroke={ink.mustard} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {glint && <path d={d} stroke={ink.paper} strokeWidth={width * 0.32} fill="none" strokeLinecap="round" strokeDasharray={`${width * 3} ${width * 5}`} />}
  </g>
);

/** A hanging drip: a thin stem with a fat round bead at the bottom. Top at (x, y), length len. */
export const dripPath = (x: number, y: number, len: number, r: number) => {
  const stem = r * 0.45;
  const by = y + len;
  return `M${x - stem * 1.6},${y} Q${x - stem},${y + len * 0.5} ${x - stem * 0.9},${by - r * 0.9} A${r},${r} 0 1,0 ${x + stem * 0.9},${by - r * 0.9} Q${x + stem},${y + len * 0.5} ${x + stem * 1.6},${y} Z`;
};
