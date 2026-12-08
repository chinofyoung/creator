import React from "react";
import { ink } from "../../../../kit/palette";
import { EiffelTower } from "../../../../kit/figures/EiffelTower";
import { rng, W } from "../../../ep01/scenes/parts/Backdrop";

type Bld = { x: number; w: number; h: number; roof: number; body: string; roofFill: string; chimneys: number[]; dome?: boolean };

const BODIES = [ink.paper, ink.mustard, ink.paper, ink.khaki];

/** Lay out a row of Haussmann blocks (mansard roofs, chimneys) from x0 to x1. */
const layout = (seed: number, x0: number, x1: number, hMin: number, hMax: number, domeAt?: number, gap?: [number, number]): Bld[] => {
  const r = rng(seed);
  const out: Bld[] = [];
  let x = x0;
  let i = 0;
  while (x < x1) {
    if (gap && x + 60 > gap[0] && x < gap[1]) {
      x = gap[1];
      continue;
    }
    const dome = domeAt !== undefined && x <= domeAt && x + 200 > domeAt && !out.some((b) => b.dome);
    let w = dome ? 190 : 100 + r() * 90;
    if (gap && x < gap[0] && x + w > gap[0]) w = Math.max(60, gap[0] - x);
    const h = dome ? hMin * 0.9 : hMin + r() * (hMax - hMin);
    const n = Math.floor(r() * 3);
    out.push({
      x,
      w,
      h,
      roof: dome ? 0 : 34 + r() * 22,
      body: BODIES[(i + seed) % BODIES.length],
      roofFill: r() > 0.5 ? ink.navy2 : ink.navy,
      chimneys: Array.from({ length: n }, () => 0.15 + r() * 0.7),
      dome,
    });
    x += w - 2;
    i++;
  }
  return out;
};

/** A low hedge of round park trees along the street line between x0 and x1. */
const Trees: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => {
  const n = Math.max(1, Math.round((x1 - x0) / 46));
  const step = (x1 - x0) / n;
  const blobs = Array.from({ length: n }, (_, i) => [x0 + step * (i + 0.5), y - 22 - (i % 2) * 10, 26 + (i % 3) * 4]);
  return (
    <g>
      {blobs.map(([cx, cy, r], i) => (
        <circle key={`s${i}`} cx={cx} cy={cy} r={r + 5} fill={ink.outline} />
      ))}
      {blobs.map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill={ink.khaki} />
          <circle cx={cx + 4} cy={cy + 5} r={r * 0.8} fill="url(#ht-navy)" opacity={0.6} />
        </g>
      ))}
    </g>
  );
};

const Building: React.FC<{ b: Bld; y: number; detail: boolean }> = ({ b, y, detail }) => {
  const top = y - b.h;
  const rt = top - b.roof;
  const inset = Math.min(16, b.w * 0.12);
  const roofD = `M${b.x},${top} L${b.x + inset},${rt} L${b.x + b.w - inset},${rt} L${b.x + b.w},${top}Z`;
  const cols = Math.max(2, Math.floor(b.w / 34));
  const rows = Math.max(2, Math.floor((b.h - 30) / 46));
  const cw = b.w / cols;
  const windows: React.ReactNode[] = [];
  if (detail) {
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wx = b.x + c * cw + cw * 0.28;
        const wy = top + 18 + r * 46;
        windows.push(<rect key={`${r}-${c}`} x={wx} y={wy} width={cw * 0.44} height={26} fill={ink.navy} />);
      }
      // wrought-iron balcony rail under each floor
      windows.push(<path key={`b${r}`} d={`M${b.x + 6},${top + 46 + r * 46} L${b.x + b.w - 6},${top + 46 + r * 46}`} stroke={ink.outline} strokeWidth={3} />);
    }
  }
  return (
    <g>
      {b.chimneys.map((c, i) => {
        const cx = b.x + b.w * c;
        return <rect key={i} x={cx - 9} y={rt - 26} width={18} height={30} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />;
      })}
      {b.dome ? (
        <g>
          {/* a gilded dome on a drum, in the manner of Les Invalides */}
          <rect x={b.x + 50} y={top - 70} width={b.w - 100} height={72} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={b.x + 60 + k * 19} y={top - 58} width={8} height={44} fill={ink.navy} />
          ))}
          <path d={`M${b.x + 40},${top - 68} Q${b.x + b.w / 2},${top - 220} ${b.x + b.w - 40},${top - 68}Z`} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />
          <path d={`M${b.x + 40},${top - 68} Q${b.x + b.w / 2},${top - 220} ${b.x + b.w - 40},${top - 68}Z`} fill="url(#ht-brick)" opacity={0.35} />
          <path d={`M${b.x + b.w / 2},${top - 144} L${b.x + b.w / 2},${top - 196}`} stroke={ink.outline} strokeWidth={6} strokeLinecap="round" />
          <circle cx={b.x + b.w / 2} cy={top - 200} r={7} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
        </g>
      ) : (
        <g>
          <path d={roofD} fill={b.roofFill} />
          <path d={roofD} fill="url(#ht-ink)" opacity={0.2} />
          {detail &&
            Array.from({ length: Math.max(1, Math.floor(b.w / 60)) }).map((_, k, arr) => {
              const dx = b.x + (b.w / (arr.length + 1)) * (k + 1);
              return <path key={k} d={`M${dx - 9},${top - 4} L${dx - 9},${rt + 14} Q${dx},${rt + 4} ${dx + 9},${rt + 14} L${dx + 9},${top - 4}Z`} fill={ink.paper} stroke={ink.outline} strokeWidth={3} />;
            })}
          <path d={roofD} fill="none" stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />
        </g>
      )}
      <rect x={b.x} y={top} width={b.w} height={b.h + 4} fill={b.body} />
      <rect x={b.x} y={top} width={b.w} height={b.h + 4} fill="url(#ht-khaki)" opacity={0.35} />
      {windows}
      <path d={`M${b.x - 3},${top} L${b.x + b.w + 3},${top}`} stroke={ink.outline} strokeWidth={7} />
      <rect x={b.x} y={top} width={b.w} height={b.h + 4} fill="none" stroke={ink.outline} strokeWidth={5} />
    </g>
  );
};

/**
 * A poster-style Paris skyline: a faded far row of rooftops, the Eiffel Tower small among
 * them, and a near row of Haussmann blocks with mansard roofs, chimneys and one gilded dome.
 * `y` is the street line; everything sits above it. Needs HalftoneDefs and SkyDefs (ht-ink).
 */
export const ParisSkyline: React.FC<{
  y: number;
  seed?: number;
  tower?: { x: number; scale: number; rust?: number; flakePhase?: number };
  /** Height range of the near row. */
  near?: [number, number];
  domeAt?: number;
  /** Leave the near row open around the tower (a park), so its arches show. */
  open?: boolean;
  /** An explicit open span [x0, x1] in both rows (e.g. for a tower drawn outside the skyline). */
  clear?: [number, number];
  /** Draw the faded far row of rooftops. Default true. */
  farRow?: boolean;
}> = ({ y, seed = 11, tower, near = [130, 230], domeAt, open = false, clear, farRow = true }) => {
  const gap: [number, number] | undefined = open && tower ? [tower.x - 270 * tower.scale - 20, tower.x + 270 * tower.scale + 20] : undefined;
  const rowGap = clear ?? gap;
  const far = React.useMemo(() => layout(seed + 7, -30, W + 40, near[0] + 50, near[1] + 70, undefined, clear), [seed, near[0], near[1], clear?.[0], clear?.[1]]);
  const row = React.useMemo(() => layout(seed, -40, W + 40, near[0], near[1], domeAt, rowGap), [seed, near[0], near[1], domeAt, rowGap?.[0], rowGap?.[1]]);
  return (
    <g>
      {/* far rooftops: one flat khaki silhouette with navy dots */}
      {farRow && far.map((b, i) => {
        const d = `M${b.x},${y} L${b.x},${y - b.h} L${b.x + 12},${y - b.h - b.roof} L${b.x + b.w - 12},${y - b.h - b.roof} L${b.x + b.w},${y - b.h} L${b.x + b.w},${y}Z`;
        return (
          <g key={i}>
            <path d={d} fill={ink.khaki} stroke={ink.khaki} strokeWidth={2} />
            <path d={d} fill="url(#ht-navy)" opacity={0.35} />
          </g>
        );
      })}
      {tower && <EiffelTower x={tower.x} y={gap ? y - 6 : y - 40} scale={tower.scale} rust={tower.rust ?? 0} flakePhase={tower.flakePhase ?? 0} />}
      {gap && tower && (
        <>
          {/* park trees beside the feet, leaving the great arch clear */}
          <Trees x0={gap[0] - 10} x1={tower.x - 236 * tower.scale} y={y} />
          <Trees x0={tower.x + 236 * tower.scale} x1={gap[1] + 10} y={y} />
        </>
      )}
      {row.map((b, i) => (
        <Building key={i} b={b} y={y} detail />
      ))}
      <path d={`M0,${y} L${W},${y}`} stroke={ink.outline} strokeWidth={7} />
    </g>
  );
};
