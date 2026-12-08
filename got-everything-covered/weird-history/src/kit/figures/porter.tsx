import React from "react";
import { ink } from "../palette";
import { fmt } from "./shared";
import { Gloss, MolassesDefs, MolassesPlate } from "./molasses";

/**
 * Porter ink for Ep 7. Porter is printed with Ep 4's molasses treatment (a brick plate under a dense
 * outline-ink halftone, mustard highlights), re-exported here under porter names. What makes it read
 * as *beer* rather than molasses is the paper-coloured foam: crests, flecks and a scum line, drawn with
 * the helpers below. Nothing here touches molasses.tsx or the shared HalftoneDefs.
 */
export { MolassesDefs as PorterDefs, MolassesPlate as PorterPlate, Gloss as PorterGloss };

/** One foam bubble: [cx, cy, r] in the caller's local units. */
export type Bubble = [number, number, number];

/** Deterministic 0..1 noise from an integer seed. */
export const rnd = (i: number, s = 1) => {
  const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/**
 * A clump of foam: overlapping paper bubbles that merge into one blob with a single inked outline
 * (outline discs underneath, paper discs on top, nudged off register). A few bubbles get a small
 * inner ring so the foam reads as froth rather than cloud.
 */
export const Foam: React.FC<{ bubbles: Bubble[]; w: number; off?: number; rings?: boolean; opacity?: number }> = ({
  bubbles,
  w,
  off = 0,
  rings = true,
  opacity = 1,
}) => {
  if (!bubbles.length) return null;
  return (
    <g opacity={opacity}>
      {bubbles.map(([cx, cy, r], i) => (
        <circle key={`o${i}`} cx={fmt(cx)} cy={fmt(cy)} r={fmt(r + w * 0.5)} fill={ink.outline} />
      ))}
      <g transform={`translate(${fmt(off * 0.5)},${fmt(off * 0.35)})`}>
        {bubbles.map(([cx, cy, r], i) => (
          <circle key={`p${i}`} cx={fmt(cx)} cy={fmt(cy)} r={fmt(Math.max(0.5, r - w * 0.5))} fill={ink.paper} />
        ))}
      </g>
      {rings &&
        bubbles.map(([cx, cy, r], i) =>
          i % 3 === 1 && r > w * 2.2 ? (
            <circle key={`r${i}`} cx={fmt(cx - r * 0.2)} cy={fmt(cy - r * 0.15)} r={fmt(r * 0.32)} fill="none" stroke={ink.outline} strokeWidth={fmt(w * 0.32)} opacity={0.6} />
          ) : null,
        )}
    </g>
  );
};

/**
 * Bubbles laid along a polyline, `step` apart, radius `r` (±40% jitter) scaled by `size(t)` where t is
 * 0..1 along the line. `lift` moves each bubble perpendicular to the line (positive = to the left of
 * the direction of travel, i.e. "up" for a left-to-right crest).
 */
export const foamAlong = (
  line: [number, number][],
  step: number,
  r: number,
  seed = 1,
  size: (t: number) => number = () => 1,
  lift = 0,
): Bubble[] => {
  const segs: number[] = [];
  let total = 0;
  for (let i = 1; i < line.length; i++) {
    const L = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
    segs.push(L);
    total += L;
  }
  const out: Bubble[] = [];
  if (total <= 0) return out;
  const n = Math.max(1, Math.round(total / step));
  for (let k = 0; k <= n; k++) {
    let d = (k / n) * total;
    let i = 0;
    while (i < segs.length - 1 && d > segs[i]) {
      d -= segs[i];
      i++;
    }
    const a = line[i];
    const b = line[i + 1];
    const f = segs[i] ? Math.min(1, d / segs[i]) : 0;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    const nx = dy / len;
    const ny = -dx / len;
    const j = rnd(k, seed);
    const rr = r * size(k / n) * (0.7 + 0.6 * j);
    const lf = lift * (0.6 + 0.8 * rnd(k, seed + 7)) * size(k / n);
    out.push([a[0] + dx * f + nx * lf, a[1] + dy * f + ny * lf, rr]);
  }
  return out;
};

/** Sample a quadratic Bezier into n+1 points. */
export const sampleQ = (a: [number, number], c: [number, number], b: [number, number], n = 8): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const u = 1 - t;
    return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
  });

/** Sample a cubic Bezier into n+1 points. */
export const sampleC = (a: [number, number], c1: [number, number], c2: [number, number], b: [number, number], n = 10): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const u = 1 - t;
    return [
      u * u * u * a[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * b[0],
      u * u * u * a[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * b[1],
    ];
  });

/** A splash droplet of porter: a small dark teardrop pointing along (dx, dy), with a paper glint. */
export const Droplet: React.FC<{ x: number; y: number; r: number; dx: number; dy: number; id: string; w: number }> = ({ x, y, r, dx, dy, id, w }) => {
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  // tail trails behind the direction of travel
  const tx = x - ux * r * 2.4;
  const ty = y - uy * r * 2.4;
  const px = -uy * r;
  const py = ux * r;
  const d = `M${fmt(tx)},${fmt(ty)} L${fmt(x + px)},${fmt(y + py)} A${fmt(r)},${fmt(r)} 0 1,0 ${fmt(x - px)},${fmt(y - py)} Z`;
  return (
    <g>
      <MolassesPlate d={d} id={id} w={w} off={0} />
      <circle cx={fmt(x - r * 0.3)} cy={fmt(y - r * 0.3)} r={fmt(r * 0.28)} fill={ink.mustard} />
    </g>
  );
};
