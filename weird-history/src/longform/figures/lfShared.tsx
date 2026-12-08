import React from "react";
import { ink } from "../../kit/palette";
import { bodyFont } from "../../kit/fonts";
import { offFor, Plate, strokeFor, useScreenScale } from "../../kit/figures/shared";

/**
 * LF01 (Poyais) figure helpers. Built on src/kit/figures/shared.tsx; nothing in src/kit depends on this.
 * Every figure/prop is drawn in local units and placed with translate(x,y) scale(scale); ink widths go through
 * strokeFor / useScreenScale so nested figures stay correct (wrap children in ParentScale.Provider).
 */

export const useInk = (scale: number, lodAt = 0.4) => {
  const screen = useScreenScale(scale);
  return { screen, w: strokeFor(screen, Math.abs(scale)), off: offFor(screen, Math.abs(scale)), lod: screen < lodAt };
};

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/** Deterministic pseudo-random in 0..1 for index i (stable across frames). */
export const rnd = (i: number, salt = 0) => {
  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));

/** Overprint: `top` ink laid over `base` at opacity t (how two printed plates combine). Palette inks only. */
export const overprint = (base: string, top: string, t: number) => {
  const a = hex(base);
  const b = hex(top);
  return `#${a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
};

/**
 * Deep skin tone for the Mosquito King: the skin plate overprinted with brick (35%) then off-black (30%).
 * Derived from palette inks only (no new ink): ≈ #a16e58.
 */
export const SKIN_DEEP = overprint(overprint(ink.skin, ink.brick, 0.35), ink.outline, 0.3);

/** A small Oswald label, centred. */
export const Txt: React.FC<{
  x: number;
  y: number;
  size: number;
  children: React.ReactNode;
  fill?: string;
  weight?: 500 | 700;
  spacing?: number;
  anchor?: "start" | "middle" | "end";
  font?: string;
  rotate?: number;
}> = ({ x, y, size, children, fill = ink.outline, weight = 700, spacing = 1, anchor = "middle", font = bodyFont, rotate }) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    fontFamily={font}
    fontWeight={weight}
    fontSize={size}
    letterSpacing={spacing}
    fill={fill}
    transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
  >
    {children}
  </text>
);

/** Five-point star path centred on (0,0), outer radius r. */
export const starD = (r: number, inner = 0.45, points = 5) => {
  const out: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const rr = i % 2 ? r * inner : r;
    const a = (Math.PI * i) / points - Math.PI / 2;
    out.push(`${i ? "L" : "M"}${(Math.cos(a) * rr).toFixed(1)},${(Math.sin(a) * rr).toFixed(1)}`);
  }
  return out.join(" ") + "Z";
};

/**
 * The Poyais crest, centred on (0,0), about 2r wide: a mustard sunburst roundel with a navy shield, a mustard cross
 * and a brick canton (same device as the flag), under a little crown. Used on the note, bond and guidebook.
 */
export const PoyaisCrest: React.FC<{ r: number; w: number; off: number; lod?: boolean }> = ({ r, w, off, lod }) => {
  const k = ink.outline;
  const rays = Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2);
  const s = r * 0.52;
  const shield = `M${-s},${-s * 0.9} L${s},${-s * 0.9} L${s},${s * 0.2} Q${s},${s * 0.95} 0,${s * 1.25} Q${-s},${s * 0.95} ${-s},${s * 0.2}Z`;
  return (
    <g>
      {!lod &&
        rays.map((a) => (
          <path
            key={a}
            d={`M${(Math.cos(a) * r * 0.62).toFixed(1)},${(Math.sin(a) * r * 0.62).toFixed(1)} L${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`}
            stroke={k}
            strokeWidth={w * 0.35}
          />
        ))}
      <circle r={r * 0.72} fill={ink.mustard} stroke={k} strokeWidth={w * 0.6} />
      <circle r={r * 0.72} fill="url(#ht-khaki)" opacity={0.35} />
      <Plate d={shield} fill={ink.navy} w={w * 0.6} off={off * 0.4} />
      <path d={`M0,${-s * 0.9} L0,${s * 1.2} M${-s},${-s * 0.2} L${s},${-s * 0.2}`} stroke={ink.mustard} strokeWidth={s * 0.34} />
      <path d={`M${-s},${-s * 0.9} L${-s * 0.17},${-s * 0.9} L${-s * 0.17},${-s * 0.37} L${-s},${-s * 0.37}Z`} fill={ink.brick} />
      <path d={shield} fill="none" stroke={k} strokeWidth={w * 0.6} strokeLinejoin="round" />
      {/* crown */}
      <Plate
        d={`M${-s * 0.7},${-s * 1.05} L${-s * 0.8},${-s * 1.55} L${-s * 0.35},${-s * 1.3} L0,${-s * 1.7} L${s * 0.35},${-s * 1.3} L${s * 0.8},${-s * 1.55} L${s * 0.7},${-s * 1.05}Z`}
        fill={ink.mustard}
        w={w * 0.5}
        off={0}
      />
    </g>
  );
};
