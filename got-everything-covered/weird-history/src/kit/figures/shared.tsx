import React from "react";
import { ink, OUTLINE_W } from "../palette";

/**
 * Shared drawing helpers for the poster figures.
 *
 * Every figure is drawn in its own local units and placed with
 * `translate(x,y) scale(±scale, scale)`. Outline width and the misregistration
 * offset are computed in *screen pixels* and converted back to local units, so a
 * figure at 25% scale keeps a readable (thinner, never hairline) ink line.
 */

/** Scale of an enclosing figure (e.g. a Soldier drawn inside a Truck). */
export const ParentScale = React.createContext(1);

/** Screen scale of a figure, including any enclosing figure's scale. */
export const useScreenScale = (scale: number) => Math.abs(scale) * React.useContext(ParentScale);

/** Outline width in local units: OUTLINE_W px at scale 1, shrinking with sqrt, never under 2.4 px. */
export const strokeFor = (screen: number, local: number) =>
  Math.max(2.4, OUTLINE_W * Math.sqrt(screen)) / local;

/** Misregistration offset of the fill plate, in local units (3.5 px at hero scale, 1.5 px at minimum). */
export const offFor = (screen: number, local: number) =>
  Math.min(4, Math.max(1.5, 3.5 * Math.sqrt(screen))) / local;

/** Unique, CSS-safe id for clip paths inside one figure instance. */
export const useFigureId = (prefix: string) => {
  const raw = React.useId();
  return `${prefix}-${raw.replace(/[^a-zA-Z0-9_-]/g, "")}`;
};

export const ell = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx},${cy} a${rx},${ry} 0 1,0 ${2 * rx},0 a${rx},${ry} 0 1,0 ${-2 * rx},0Z`;

/**
 * A flat ink plate printed slightly out of register with its outline.
 * `ht` lays a halftone pattern (e.g. "ht-navy") over the fill, on the same offset.
 */
export const Plate: React.FC<{
  d: string;
  fill: string;
  w: number;
  off: number;
  ht?: string;
  htOpacity?: number;
  stroke?: string;
}> = ({ d, fill, w, off, ht, htOpacity = 0.8, stroke = ink.outline }) => (
  <g>
    <g transform={`translate(${off},${off * 0.7})`}>
      <path d={d} fill={fill} />
      {ht && <path d={d} fill={`url(#${ht})`} opacity={htOpacity} />}
    </g>
    <path d={d} fill="none" stroke={stroke} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" />
  </g>
);

/** A thick inked stroke (limb, strap): outline underneath, colour on top, the colour slightly off-register. */
export const Limb: React.FC<{
  d: string;
  width: number;
  color: string;
  w: number;
  off: number;
  ht?: string;
  htOpacity?: number;
}> = ({ d, width, color, w, off, ht, htOpacity = 0.8 }) => (
  <g>
    <path d={d} stroke={ink.outline} strokeWidth={width + 2 * w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <g transform={`translate(${off * 0.6},${off * 0.4})`}>
      <path d={d} stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {ht && (
        <path d={d} stroke={`url(#${ht})`} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={htOpacity} />
      )}
    </g>
  </g>
);

export type Pt = [number, number];

/** Rotate point p about origin o by deg (SVG sense: positive = clockwise on screen). */
export const rot = (p: Pt, deg: number, o: Pt = [0, 0]): Pt => {
  const a = (deg * Math.PI) / 180;
  const dx = p[0] - o[0];
  const dy = p[1] - o[1];
  return [o[0] + dx * Math.cos(a) - dy * Math.sin(a), o[1] + dx * Math.sin(a) + dy * Math.cos(a)];
};

export const fmt = (n: number) => Math.round(n * 10) / 10;
export const pts = (list: Pt[]) => list.map(([a, b]) => `${fmt(a)},${fmt(b)}`).join(" L");
