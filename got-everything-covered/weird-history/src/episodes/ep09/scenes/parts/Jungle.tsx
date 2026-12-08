import React from "react";
import { ink } from "../../../../kit/palette";
import { JungleLayer, Leaflet } from "../../../../kit/figures/JungleProps";
import { SkyBands, W } from "../../../ep01/scenes/parts/Backdrop";

/** Slow wind phase for the jungle leaves (one rock every 4 s): calm, never busy. */
export const swayOf = (f: number, off = 0) => (f / 120 + off) % 1;

/** One band of the jungle: a JungleLayer plus a solid fill under its base down to `to`. */
const Band: React.FC<{ f: number; y: number; to: number; depth: number; scale: number; seed: number; fill: string; ht: number; dx?: number; off?: number }> = ({
  f,
  y,
  to,
  depth,
  scale,
  seed,
  fill,
  ht,
  dx = 0,
  off = 0,
}) => {
  const wide = W + 900;
  const x = W / 2 + dx;
  return (
    <g>
      <JungleLayer x={x} y={y} width={wide / scale} depth={depth} scale={scale} seed={seed} sway={swayOf(f, off)} />
      <rect x={x - wide / 2 - 10} y={y} width={wide + 20} height={to - y + 10} fill={fill} />
      <rect x={x - wide / 2 - 10} y={y} width={wide + 20} height={to - y + 10} fill="url(#ht-navy)" opacity={ht} />
    </g>
  );
};

/**
 * The jungle set, far to near, in screen coordinates (needs HalftoneDefs + SkyDefs in the same svg):
 * paper sky with halftone bands, two far khaki tree lines, two navy2 middle layers, and a khaki clearing floor
 * from `ground` down. Depths are spaced well apart vertically so the far khaki layers read (Task 1 note).
 * `camX` shifts the layers with parallax (far moves least).
 */
export const JungleBackdrop: React.FC<{ f: number; ground: number; camX?: number; sky?: string }> = ({ f, ground, camX = 0, sky = ink.paper }) => (
  <g>
    <rect x={-400} y={-200} width={W + 800} height={ground + 200} fill={sky} />
    <SkyBands y0={340} y1={ground - 560} opacity={0.3} />
    <g transform={`translate(${camX * 0.15},0)`}>
      <Band f={f} y={ground - 560} to={ground - 400} depth={1} scale={0.62} seed={11} fill={ink.khaki} ht={0.25} off={0.5} />
    </g>
    <g transform={`translate(${camX * 0.3},0)`}>
      <Band f={f} y={ground - 410} to={ground - 250} depth={0.9} scale={0.74} seed={23} fill={ink.khaki} ht={0.55} dx={50} off={0.2} />
    </g>
    <g transform={`translate(${camX * 0.5},0)`}>
      <Band f={f} y={ground - 250} to={ground - 110} depth={0.55} scale={0.82} seed={37} fill={ink.navy2} ht={0.5} dx={-40} />
    </g>
    <g transform={`translate(${camX * 0.7},0)`}>
      <Band f={f} y={ground - 100} to={ground} depth={0.5} scale={0.9} seed={41} fill={ink.navy2} ht={0.85} dx={30} off={0.7} />
    </g>
    <g transform={`translate(${camX},0)`}>
      <JungleFloor y={ground} />
    </g>
  </g>
);

/** The clearing floor: khaki with a navy halftone, an inked top edge and a few grass tufts. */
export const JungleFloor: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <rect x={-600} y={y} width={W + 1200} height={2000 - y} fill={ink.khaki} />
    <rect x={-600} y={y} width={W + 1200} height={2000 - y} fill="url(#ht-navy)" opacity={0.35} />
    <path d={`M-600,${y} L${W + 600},${y}`} stroke={ink.outline} strokeWidth={6} />
    {[60, 210, 420, 640, 860, 1010].map((x, i) => (
      <path
        key={x}
        d={`M${x - 16},${y + 34 + (i % 2) * 40} l8,-24 l6,20 l6,-30 l6,28 l8,-18 l4,24`}
        fill="none"
        stroke={ink.outline}
        strokeWidth={5}
        strokeLinejoin="round"
        opacity={0.55}
      />
    ))}
  </g>
);

/**
 * The halftone canopy hanging from the top of the frame: a navy mass with leaves hanging down (two flipped
 * JungleLayers, navy2 behind navy). The hanging leaf tips reach roughly `y`.
 */
export const Canopy: React.FC<{ f: number; y?: number; camX?: number }> = ({ f, y = 380, camX = 0 }) => {
  const base = y - 190;
  return (
    <g transform={`translate(${camX * 0.8},0)`}>
      <g transform={`translate(0,${base + 70}) scale(1,-1)`}>
        <JungleLayer x={W / 2 + 40} y={0} width={(W + 800) / 0.62} depth={0.5} scale={0.62} seed={9} sway={swayOf(f, 0.6)} />
      </g>
      <rect x={-400} y={-200} width={W + 800} height={base + 200} fill={ink.navy} />
      <rect x={-400} y={-200} width={W + 800} height={base + 200} fill="url(#ht-navy)" />
      <g transform={`translate(0,${base}) scale(1,-1)`}>
        <JungleLayer x={W / 2} y={0} width={(W + 800) / 0.66} depth={0.1} scale={0.66} seed={5} sway={swayOf(f, 0.3)} />
      </g>
    </g>
  );
};

/** Near navy fronds framing the bottom corners, drawn in front of the figures. */
export const Fronds: React.FC<{ f: number; y?: number; camX?: number; left?: boolean; right?: boolean; scale?: number }> = ({
  f,
  y = 1560,
  camX = 0,
  left = true,
  right = true,
  scale = 0.9,
}) => (
  <g transform={`translate(${camX * 1.2},0)`}>
    {left && <JungleLayer x={30} y={y} width={300 / scale} depth={0} scale={scale} seed={61} sway={swayOf(f, 0.1)} />}
    {right && <JungleLayer x={W - 10} y={y + 20} width={280 / scale} depth={0} scale={scale} seed={73} sway={swayOf(f, 0.65)} />}
  </g>
);

/** One falling leaflet's path: start x, fall speed, sway amplitude/period, spin, start delay, scale. */
type Drop = { x: number; v: number; amp: number; per: number; spin: number; d: number; s: number };

/**
 * Paper leaflets drifting down through the canopy, deterministic per index. `f` is the beat-local frame;
 * each leaflet enters above the frame at its delay and drifts down past the bottom.
 */
export const FallingLeaflets: React.FC<{ f: number; drops: Drop[]; top?: number; bottom?: number }> = ({ f, drops, top = 80, bottom = 2000 }) => (
  <g>
    {drops.map((p, i) => {
      const t = f - p.d;
      if (t < 0) return null;
      const y = top + t * p.v;
      if (y > bottom) return null;
      const x = p.x + Math.sin((t / p.per) * Math.PI * 2 + i) * p.amp;
      const rot = Math.sin((t / p.per) * Math.PI * 2 + i + 0.8) * p.spin;
      return <Leaflet key={i} x={x} y={y} scale={p.s} rot={rot} />;
    })}
  </g>
);
