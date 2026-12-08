import React from "react";
import { ink } from "../../../../kit/palette";
import { bodyFont } from "../../../../kit/fonts";

/**
 * A tower blueprint lying on the table (tower drawn at the left fifth, leaving the right for a stamp), centred at (cx, cy), w x h. `unroll` 0..1 reveals it
 * from the left behind a rolling paper cylinder. Paper-line drawing on navy2 with a grid.
 */
export const Blueprint: React.FC<{ cx: number; cy: number; w: number; h: number; unroll: number }> = ({ cx, cy, w, h, unroll }) => {
  const id = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  const u = Math.max(0, Math.min(1, unroll));
  const edge = x0 + w * u;
  const grid: string[] = [];
  for (let x = x0 + 30; x < x0 + w; x += 30) grid.push(`M${x},${y0} L${x},${y0 + h}`);
  for (let y = y0 + 30; y < y0 + h; y += 30) grid.push(`M${x0},${y} L${x0 + w},${y}`);
  // tower outline, tower-local (base centre 0,0, ~470 tall), scaled to fit the sheet
  const k = (h - 60) / 470;
  const tower = [
    "M-120,0 Q-74,-48 -58,-104 L58,-104 Q74,-48 120,0",
    "M-48,0 Q-48,-62 0,-66 Q48,-62 48,0",
    "M-64,-104 L64,-104 M-64,-114 L64,-114",
    "M-56,-114 Q-40,-160 -34,-200 L34,-200 Q40,-160 56,-114",
    "M-38,-200 L38,-200 M-38,-208 L38,-208",
    "M-32,-208 Q-14,-330 -8,-440 L8,-440 Q14,-330 32,-208",
    "M-10,-440 L10,-440 L6,-462 L-6,-462 Z M0,-462 L0,-480",
  ];
  const lattice: string[] = [];
  for (let y = -10; y > -430; y -= 26) {
    const half = y > -104 ? 120 + y * 0.6 : y > -200 ? 58 + (y + 104) * 0.24 : 32 + (y + 208) * 0.105;
    const hw = Math.max(8, half * 0.9);
    lattice.push(`M${-hw},${y} L${hw},${y - 22} M${hw},${y} L${-hw},${y - 22}`);
  }
  return (
    <g>
      <defs>
        <clipPath id={`bp-${id}`}>
          <rect x={x0 - 4} y={y0 - 20} width={w * u + 4} height={h + 40} />
        </clipPath>
      </defs>
      <g clipPath={`url(#bp-${id})`}>
        <rect x={x0 + 10} y={y0 + 12} width={w} height={h} fill={ink.outline} />
        <rect x={x0} y={y0} width={w} height={h} fill={ink.navy2} />
        <g stroke={ink.paper} strokeWidth={1.5} opacity={0.25}>
          {grid.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <rect x={x0 + 14} y={y0 + 14} width={w - 28} height={h - 28} fill="none" stroke={ink.paper} strokeWidth={3} />
        <g transform={`translate(${x0 + w * 0.2},${y0 + h - 26}) scale(${k})`} stroke={ink.paper} fill="none" strokeLinejoin="round">
          {tower.map((d, i) => (
            <path key={i} d={d} strokeWidth={4.5 / k} />
          ))}
          {lattice.map((d, i) => (
            <path key={`l${i}`} d={d} strokeWidth={2 / k} opacity={0.75} />
          ))}
        </g>
        <text x={x0 + w - 28} y={y0 + h - 28} textAnchor="end" fontFamily={bodyFont} fontWeight={500} fontSize={18} letterSpacing={2} fill={ink.paper} opacity={0.8}>
          TOUR · PLAN 1
        </text>
        <path d={`M${x0},${y0} L${x0 + w},${y0} L${x0 + w},${y0 + h} L${x0},${y0 + h} Z`} fill="none" stroke={ink.outline} strokeWidth={6} />
      </g>
      {/* the paper roll at the unrolling edge */}
      {u < 0.999 && (
        <g>
          <rect x={edge - 22} y={y0 - 16} width={44} height={h + 32} rx={22} fill={ink.navy2} stroke={ink.outline} strokeWidth={6} />
          <path d={`M${edge - 6},${y0 - 8} L${edge - 6},${y0 + h + 8}`} stroke={ink.paper} strokeWidth={3} opacity={0.5} />
        </g>
      )}
    </g>
  );
};
