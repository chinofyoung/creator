import React from "react";
import { ink } from "../palette";
import { fmt, offFor, Plate, strokeFor, useFigureId, useScreenScale } from "./shared";

export type CathedralProps = {
  /** Base centre of the west façade, in the parent SVG's units. */
  x: number;
  y: number;
  /** 1 = about 1180 px tall to the spire tip and 440 px wide. */
  scale?: number;
};

/** Pointed (Gothic) arch from x0..x1, standing on yb, springing at ys, apex at ya. */
export const gothicArch = (x0: number, x1: number, yb: number, ys: number, ya: number) => {
  const m = (x0 + x1) / 2;
  const h = ys - ya;
  return `M${x0},${yb} L${x0},${ys} Q${x0},${fmt(ys - h * 0.75)} ${m},${ya} Q${x1},${fmt(ys - h * 0.75)} ${x1},${ys} L${x1},${yb}Z`;
};

const FACADE = "M-220,0 L-220,-560 L220,-560 L220,0Z";
const NORTH_TOWER = "M-220,-560 L-220,-640 L-60,-640 L-60,-560Z";
// octagon stage of the north tower, then the stepped openwork spire
const OCTAGON = "M-196,-640 L-196,-790 L-84,-790 L-84,-640Z";
const SPIRE_STEPS = (() => {
  // stepped tiers narrowing to a needle, Strasbourg's tiered openwork spire
  const cx = -140;
  const base = -790;
  const needle = -1060;
  const tip = -1150;
  const n = 6;
  const halves = Array.from({ length: n + 1 }, (_, i) => 54 - (i * 44) / n);
  const ys = Array.from({ length: n + 1 }, (_, i) => base + ((needle - base) * i) / n);
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i < n; i++) {
    // each tier: a slightly tapering wall, then a small ledge in to the next tier
    left.push(`L${fmt(cx - halves[i] + 2)},${fmt(ys[i + 1] + 10)} L${fmt(cx - halves[i] + 9)},${fmt(ys[i + 1] + 10)} L${fmt(cx - halves[i + 1])},${fmt(ys[i + 1])}`);
    right.unshift(`L${fmt(cx + halves[i + 1])},${fmt(ys[i + 1])} L${fmt(cx + halves[i] - 9)},${fmt(ys[i + 1] + 10)} L${fmt(cx + halves[i] - 2)},${fmt(ys[i + 1] + 10)} L${fmt(cx + halves[i])},${fmt(ys[i])}`);
  }
  return `M${cx - halves[0]},${base} ${left.join(" ")} L${cx},${tip} ${right.join(" ")}Z`;
})();

/** Strasbourg Cathedral's west front: three portals, the great rose window, and its single, asymmetric north spire. */
export const Cathedral: React.FC<CathedralProps> = ({ x, y, scale = 1 }) => {
  const screen = useScreenScale(scale);
  const w = strokeFor(screen, Math.abs(scale));
  const off = offFor(screen, Math.abs(scale));
  const lod = screen < 0.3;
  const id = useFigureId("cath");
  const stone = ink.brick; // Vosges red sandstone
  const pinnacle = (px: number, py: number, h: number, k = 10) => (
    <Plate key={`${px},${py}`} d={`M${px - k},${py} L${px},${py - h} L${px + k},${py}Z`} fill={stone} w={w * 0.7} off={off * 0.4} />
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale},${scale})`}>
      {/* spire and octagon behind the façade line */}
      <Plate d={SPIRE_STEPS} fill={stone} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
      {!lod && (
        <g stroke={ink.outline} strokeWidth={w * 0.4} opacity={0.7}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const yy = -820 - i * 48;
            const hw = 40 - i * 6.5;
            return <path key={i} d={`M${-140 - hw},${yy} L${-140 + hw},${yy - 30} M${-140 + hw},${yy} L${-140 - hw},${yy - 30}`} />;
          })}
        </g>
      )}
      {/* little turrets on every ledge of the stepped spire */}
      {Array.from({ length: 6 }).map((_, i) => {
        const ty = -790 + ((-1060 + 790) * (i + 1)) / 6 + 10;
        const th = 54 - (i * 44) / 6 - 4;
        return (
          <g key={i}>
            {[-1, 1].map((sd) => (
              <Plate key={sd} d={`M${fmt(-140 + sd * th - 5)},${fmt(ty)} L${fmt(-140 + sd * th)},${fmt(ty - 22)} L${fmt(-140 + sd * th + 5)},${fmt(ty)}Z`} fill={stone} w={w * 0.55} off={off * 0.3} />
            ))}
          </g>
        );
      })}
      {/* finial */}
      <path d="M-140,-1150 L-140,-1182 M-149,-1170 L-131,-1170" stroke={ink.outline} strokeWidth={w * 0.9} strokeLinecap="round" />
      <circle cx={-140} cy={-1150} r={7} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />

      <Plate d={OCTAGON} fill={stone} w={w} off={off} ht="ht-brick" htOpacity={0.3} />
      {[-176, -152, -128, -104].map((lx) => (
        <path key={lx} d={gothicArch(lx - 7, lx + 7, -654, -740, -770)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.5} />
      ))}
      {/* corner stair turrets of the octagon */}
      {[-206, -74].map((tx) => (
        <g key={tx}>
          <Plate d={`M${tx - 10},-640 L${tx - 10},-800 L${tx},-850 L${tx + 10},-800 L${tx + 10},-640Z`} fill={stone} w={w * 0.8} off={off * 0.5} />
        </g>
      ))}

      {/* façade */}
      <defs>
        <clipPath id={`${id}-f`}>
          <path d={FACADE} />
        </clipPath>
      </defs>
      <Plate d={NORTH_TOWER} fill={stone} w={w} off={off} />
      <Plate d={FACADE} fill={stone} w={w} off={off} />
      <g clipPath={`url(#${id}-f)`}>
        <rect x={110} y={-600} width={120} height={600} fill="url(#ht-navy)" opacity={0.35} />
      </g>
      {/* south tower platform: flat top with a little balustrade, no spire */}
      <Plate d="M60,-560 L220,-560 L220,-590 L60,-590Z" fill={stone} w={w} off={off * 0.5} />
      {!lod && [72, 96, 120, 144, 168, 192].map((bx) => <path key={bx} d={`M${bx},-590 L${bx},-604 L${bx + 12},-604 L${bx + 12},-590`} stroke={ink.outline} strokeWidth={w * 0.5} fill="none" />)}
      {[66, 214].map((px) => pinnacle(px, -590, 44))}
      {/* north tower top pinnacles */}
      {[-214, -66].map((px) => pinnacle(px, -640, 30, 8))}
      {/* buttresses */}
      {[-220, -70, 70, 220].map((bx) => (
        <g key={bx}>
          <Plate d={`M${bx - 14},0 L${bx - 14},-520 L${bx + 14},-520 L${bx + 14},0Z`} fill={stone} w={w * 0.8} off={off * 0.5} />
          {pinnacle(bx, -520, 56, 14)}
        </g>
      ))}
      {/* gallery of lancets under the platform */}
      {!lod &&
        Array.from({ length: 11 }).map((_, i) => {
          const gx = -190 + i * 38;
          return <path key={i} d={gothicArch(gx - 8, gx + 8, -472, -508, -530)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.4} />;
        })}
      {/* rose window */}
      <circle cx={0} cy={-366} r={86} fill={ink.outline} />
      <circle cx={0} cy={-366} r={78} fill={ink.navy2} stroke={ink.outline} strokeWidth={w * 0.6} />
      <circle cx={0} cy={-366} r={78} fill="url(#ht-navy)" opacity={0.4} />
      <g stroke={ink.paper} strokeWidth={lod ? 5 : 3.2} fill="none" opacity={0.9}>
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return <path key={i} d={`M${fmt(Math.cos(a) * 22)},${fmt(-366 + Math.sin(a) * 22)} L${fmt(Math.cos(a) * 74)},${fmt(-366 + Math.sin(a) * 74)}`} />;
        })}
        <circle cx={0} cy={-366} r={52} />
      </g>
      {!lod &&
        Array.from({ length: 16 }).map((_, i) => {
          const a = ((i + 0.5) / 16) * Math.PI * 2;
          return <circle key={i} cx={fmt(Math.cos(a) * 64)} cy={fmt(-366 + Math.sin(a) * 64)} r={5} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.3} />;
        })}
      <circle cx={0} cy={-366} r={20} fill={ink.mustard} stroke={ink.outline} strokeWidth={w * 0.6} />
      {/* side lancet windows */}
      {[-145, 145].map((sx) => (
        <path key={sx} d={gothicArch(sx - 26, sx + 26, -290, -420, -470)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.6} />
      ))}
      {/* portals with their sharp gables */}
      {(
        [
          [0, 64, 230, 330],
          [-145, 40, 160, 236],
          [145, 40, 160, 236],
        ] as [number, number, number, number][]
      ).map(([px, hw, ah, gh]) => (
        <g key={px}>
          <Plate d={`M${px - hw - 18},${-ah + 40} L${px},${-gh} L${px + hw + 18},${-ah + 40}Z`} fill={stone} w={w * 0.8} off={off * 0.5} />
          {pinnacle(px, -gh, 30, 7)}
          <path d={gothicArch(px - hw - 10, px + hw + 10, 0, -ah + 70, -ah - 14)} fill={ink.outline} />
          <path d={gothicArch(px - hw, px + hw, 0, -ah + 70, -ah)} fill={ink.navy} stroke={ink.outline} strokeWidth={w * 0.5} />
          {!lod && <path d={gothicArch(px - hw * 0.62, px + hw * 0.62, 0, -ah + 70, -ah + 26)} fill="none" stroke={ink.navy2} strokeWidth={w * 0.9} />}
          <path d={`M${px},0 L${px},${-ah + 70}`} stroke={ink.outline} strokeWidth={w * 0.6} />
        </g>
      ))}
      <path d="M-240,0 L240,0" stroke={ink.outline} strokeWidth={w} />
    </g>
  );
};
