import React from "react";
import { titleFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";
import { rng } from "../../../ep01/scenes/parts/Backdrop";

/** A jagged comic cloud outline (bumpy circle) centred at (cx, cy). */
const cloudPath = (cx: number, cy: number, rx: number, ry: number, bumps: number, wob: number, seed: number) => {
  const r = rng(seed);
  const pts: [number, number][] = [];
  for (let i = 0; i < bumps; i++) {
    const a = (i / bumps) * Math.PI * 2;
    const k = 1 + (r() - 0.5) * 0.12 + Math.sin(wob + i * 1.9) * 0.03;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < bumps; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % bumps];
    const mx = (p[0] + q[0]) / 2;
    const my = (p[1] + q[1]) / 2;
    // push the control point outward so each segment bulges like a puff
    const ox = mx + (mx - cx) * 0.22;
    const oy = my + (my - cy) * 0.22;
    d += ` Q${ox.toFixed(1)},${oy.toFixed(1)} ${q[0].toFixed(1)},${q[1].toFixed(1)}`;
  }
  return d + "Z";
};

/** A spear poking out of the brawl cloud at `deg`, with an optional city pennant. Drawn from the cloud centre. */
const PokeSpear: React.FC<{ cx: number; cy: number; deg: number; len: number; reach: number; flag?: "modena" | "bologna" }> = ({ cx, cy, deg, len, reach, flag }) => {
  const a = (deg * Math.PI) / 180;
  const x0 = cx + Math.cos(a) * reach * 0.4;
  const y0 = cy + Math.sin(a) * reach * 0.4;
  const x1 = cx + Math.cos(a) * (reach + len);
  const y1 = cy + Math.sin(a) * (reach + len);
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const nx = -uy;
  const ny = ux;
  const tip = `M${x1 + ux * 46},${y1 + uy * 46} L${x1 + nx * 12},${y1 + ny * 12} L${x1 - nx * 12},${y1 - ny * 12}Z`;
  // pennant hangs off the shaft a little behind the tip, always drooping "down-ish"
  const fx = x1 - ux * 30;
  const fy = y1 - uy * 30;
  const side = ny > 0 ? 1 : -1;
  const fw = 74;
  const fh = 52;
  return (
    <g>
      <path d={`M${x0},${y0} L${x1},${y1}`} stroke={ink.outline} strokeWidth={18} strokeLinecap="round" />
      <path d={`M${x0},${y0} L${x1},${y1}`} stroke={ink.khaki} strokeWidth={9} strokeLinecap="round" />
      <path d={tip} fill={ink.paper} stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" />
      {flag && (
        <g transform={`translate(${fx},${fy}) rotate(${deg + (side > 0 ? 0 : 180)})`}>
          <g transform={`scale(${side > 0 ? -1 : 1},${side})`}>
            <rect x={0} y={0} width={fw} height={fh} fill={flag === "modena" ? ink.mustard : ink.paper} stroke={ink.outline} strokeWidth={6} />
            {flag === "modena" ? (
              <rect x={0} y={fh / 2} width={fw} height={fh / 2} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
            ) : (
              <path d={`M${fw / 2},3 L${fw / 2},${fh - 3} M3,${fh / 2} L${fw - 3},${fh / 2}`} stroke={ink.brick} strokeWidth={11} />
            )}
          </g>
        </g>
      )}
    </g>
  );
};

/**
 * The cartoon brawl: a rumbling dust cloud with spears and city pennants jabbing out of it and
 * little impact stars. Bloodless by construction — nobody is ever seen, only the poster props.
 * `pop` 0..1 grows it in; `f` drives the rumble; `poof` 0..1 bursts it away.
 */
export const BrawlCloud: React.FC<{ cx: number; cy: number; r: number; pop: number; f: number; poof?: number; bolognaShare?: number }> = ({
  cx,
  cy,
  r,
  pop,
  f,
  poof = 0,
  bolognaShare = 1,
}) => {
  if (pop <= 0 || poof >= 1) return null;
  const s = pop * (1 + poof * 0.5);
  const jx = Math.sin(f * 1.9) * 10;
  const jy = Math.cos(f * 2.3) * 8;
  const wob = f * 0.6;
  // spears: [angle, length, flag]. The Bologna ones (right side) thin out as they flee.
  const spears: [number, number, "modena" | "bologna" | undefined, boolean][] = [
    [-160, 150, "modena", false],
    [-128, 120, undefined, false],
    [-96, 170, "modena", false],
    [178, 130, undefined, false],
    [150, 110, "modena", false],
    [-20, 150, "bologna", true],
    [-52, 120, undefined, true],
    [-78, 160, "bologna", true],
    [4, 130, undefined, true],
    [32, 110, "bologna", true],
  ];
  const big = cloudPath(cx + jx, cy + jy, r, r * 0.78, 13, wob, 41);
  const mid = cloudPath(cx - jx * 0.6, cy - jy * 0.5, r * 0.7, r * 0.55, 11, wob + 2, 43);
  const stars = [
    [-0.55, -0.62, 0],
    [0.62, -0.5, 1.3],
    [0.75, 0.35, 2.6],
    [-0.7, 0.3, 3.9],
    [0.05, -0.85, 5.2],
  ];
  return (
    <g opacity={1 - poof} transform={`translate(${cx},${cy}) scale(${s}) translate(${-cx},${-cy})`}>
      {spears.map(([deg, len, flag, bol], i) => {
        const jab = Math.max(0, Math.sin(f * 0.55 + i * 2.1)) * 40;
        // Bologna spears are indices 5..9: the last ones drop out first as they flee
        if (bol && i - 5 >= Math.round(5 * bolognaShare)) return null;
        return <PokeSpear key={i} cx={cx} cy={cy} deg={deg + Math.sin(f * 0.4 + i) * 6} len={len + jab} reach={r * 0.82} flag={flag} />;
      })}
      <path d={big} fill={ink.outline} transform="translate(10,12)" />
      <path d={big} fill={ink.paper} stroke={ink.outline} strokeWidth={9} strokeLinejoin="round" />
      <path d={big} fill="url(#ht-khaki)" opacity={0.7} />
      <path d={mid} fill={ink.khaki} opacity={0.55} />
      <path d={mid} fill="none" stroke={ink.outline} strokeWidth={5} opacity={0.6} />
      {stars.map(([sx, sy, ph], i) => {
        const tw = 0.6 + 0.4 * Math.abs(Math.sin(f * 0.5 + ph));
        const rr = 34 * tw;
        const x = cx + sx * r * 0.62;
        const y = cy + sy * r * 0.5;
        const d =
          Array.from({ length: 10 })
            .map((_, k) => {
              const a = (k / 10) * Math.PI * 2 + f * 0.1;
              const rk = k % 2 ? rr * 0.42 : rr;
              return `${k ? "L" : "M"}${(x + Math.cos(a) * rk).toFixed(1)},${(y + Math.sin(a) * rk).toFixed(1)}`;
            })
            .join(" ") + "Z";
        return <path key={i} d={d} fill={i % 2 ? ink.mustard : ink.paper} stroke={ink.outline} strokeWidth={5} strokeLinejoin="round" />;
      })}
    </g>
  );
};

/**
 * A mustard ribbon banner with notched tails that unfurls from the centre (t 0..1), lettered in
 * Anton navy. Centre (x, y); `width` of the main band.
 */
export const VictoryBanner: React.FC<{ x: number; y: number; t: number; text: string; width?: number; size?: number; f?: number }> = ({
  x,
  y,
  t,
  text,
  width = 720,
  size = 150,
  f = 0,
}) => {
  if (t <= 0) return null;
  const h = size * 1.12;
  const half = (width / 2) * t;
  const tail = 90 * Math.max(0, (t - 0.6) / 0.4);
  const wave = Math.sin(f / 8) * 6;
  const band = `M${-half},${-h / 2} Q0,${-h / 2 - 18 + wave} ${half},${-h / 2} L${half},${h / 2} Q0,${h / 2 - 18 + wave} ${-half},${h / 2}Z`;
  const tails =
    tail > 0
      ? [
          `M${-half + 30},${-h / 2 + 34} L${-half - tail},${-h / 2 + 34} L${-half - tail + 40},${h / 2 / 2 + 34} L${-half - tail},${h / 2 + 34} L${-half + 30},${h / 2 + 34}Z`,
          `M${half - 30},${-h / 2 + 34} L${half + tail},${-h / 2 + 34} L${half + tail - 40},${h / 2 / 2 + 34} L${half + tail},${h / 2 + 34} L${half - 30},${h / 2 + 34}Z`,
        ]
      : [];
  return (
    <g transform={`translate(${x},${y})`}>
      {tails.map((d, i) => (
        <g key={i}>
          <path d={d} fill={ink.outline} transform="translate(8,10)" />
          <path d={d} fill={ink.navy2} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
        </g>
      ))}
      <path d={band} fill={ink.outline} transform="translate(10,12)" />
      <path d={band} fill={ink.mustard} stroke={ink.outline} strokeWidth={9} strokeLinejoin="round" />
      <path d={band} fill="url(#ht-brick)" opacity={0.15} />
      <clipPath id="ep05-victory-clip">
        <rect x={-half + 10} y={-h} width={Math.max(0, half * 2 - 20)} height={h * 2} />
      </clipPath>
      <g clipPath="url(#ep05-victory-clip)">
        <text
          x={0}
          y={size * 0.36}
          textAnchor="middle"
          fontFamily={titleFont}
          fontSize={size}
          letterSpacing={8}
          fill={ink.navy}
          stroke={ink.outline}
          strokeWidth={5}
          paintOrder="stroke"
        >
          {text}
        </text>
      </g>
    </g>
  );
};
