import React from "react";
import { ink } from "../../../../kit/palette";
import { Cathedral, TimberHouse } from "../../../../kit/figures/MedievalTown";
import { rng, W, H } from "../../../ep01/scenes/parts/Backdrop";

/** Solid-colour silhouette filters (navy, navy2, brick). Render once per svg, next to SkyDefs (which has #silhouette in ink). */
export const SilDefs: React.FC = () => (
  <defs>
    {(
      [
        ["sil-navy", ink.navy],
        ["sil-navy2", ink.navy2],
        ["sil-brick", ink.brick],
      ] as const
    ).map(([id, c]) => (
      <filter key={id} id={id} x="-20%" y="-20%" width="140%" height="140%">
        <feFlood floodColor={c} result="f" />
        <feComposite in="f" in2="SourceAlpha" operator="in" />
      </filter>
    ))}
  </defs>
);

/**
 * A cobbled street from the horizon `y` down: khaki ground with rows of rounded paper
 * setts that grow toward the viewer, and a hard ink edge on the horizon.
 */
export const Cobbles: React.FC<{ y: number; seed?: number; fill?: string; stones?: string }> = ({
  y,
  seed = 5,
  fill = ink.khaki,
  stones = ink.paper,
}) => {
  const r = rng(seed);
  const rows: React.ReactNode[] = [];
  let yy = y + 10;
  let k = 0;
  for (let row = 0; yy < H; row++) {
    const h = 12 + row * 7; // setts grow toward the camera
    const w = h * 1.7;
    const shift = row % 2 ? w / 2 : 0;
    for (let x = -w + shift; x < W + w; x += w + 6) {
      const jx = (r() - 0.5) * 6;
      rows.push(
        <rect
          key={k++}
          x={x + jx}
          y={yy}
          width={w}
          height={h}
          rx={h * 0.45}
          fill={stones}
          opacity={0.55}
          stroke={ink.outline}
          strokeWidth={Math.min(4, 1.4 + row * 0.35)}
        />,
      );
    }
    yy += h + 5;
  }
  return (
    <g>
      <rect x={0} y={y} width={W} height={H - y} fill={fill} />
      <rect x={0} y={y} width={W} height={H - y} fill="url(#ht-navy)" opacity={0.18} />
      {rows}
      <path d={`M0,${y} L${W},${y}`} stroke={ink.outline} strokeWidth={6} />
    </g>
  );
};

export type HouseSpec = { x: number; scale: number; variant: 0 | 1 | 2; flip?: boolean };

/** A row of half-timbered houses with the cathedral's single north spire rising behind them. */
export const Skyline: React.FC<{
  y: number;
  houses: HouseSpec[];
  cathedral?: { x: number; scale: number };
}> = ({ y, houses, cathedral }) => (
  <g>
    {cathedral && <Cathedral x={cathedral.x} y={y} scale={cathedral.scale} />}
    {houses.map((h, i) => (
      <TimberHouse key={i} x={h.x} y={y} scale={h.scale} variant={h.variant} flip={h.flip} />
    ))}
  </g>
);

/** Soft day sky: paper with a faint khaki sunburst and halftone bands toward the horizon. */
export const DaySky: React.FC<{ horizon: number; children?: React.ReactNode }> = ({ horizon, children }) => (
  <g>
    <rect x={0} y={0} width={W} height={horizon} fill={ink.paper} />
    {children}
    <rect x={0} y={horizon - 260} width={W} height={260} fill="url(#ht-mustard)" opacity={0.35} />
  </g>
);
