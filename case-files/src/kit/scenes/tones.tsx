import React from "react";
import { SLATE, SLATE_MID, FOG } from "../inks";
import { useSvgId } from "../anim";

// Duotone photo tones (slate -> paper), used only inside evidence prints.
export const D0 = SLATE; // darkest: silhouettes
export const D1 = "#2a3542";
export const D2 = SLATE_MID;
export const D3 = "#66737f";
export const D4 = FOG;
export const D5 = "#c4c6c0"; // lit fog
export const D6 = "#dcd8cc"; // brightest (moon / porthole)

/**
 * Every scene: <XScene w h /> fills its box (100% x 100% when w/h are omitted, which is
 * what Print's image area wants). drift 0..1 (optional) slowly moves fog / water.
 */
export type SceneProps = { w?: number; h?: number; drift?: number };

export const sceneSvg = (w?: number, h?: number): React.CSSProperties => ({
  position: "absolute",
  left: 0,
  top: 0,
  width: w ?? "100%",
  height: h ?? "100%",
});

/** Unique-id factory for one scene instance: const id = useIds("ship"); id("sky"). */
export const useIds = (prefix: string) => {
  const base = useSvgId(prefix);
  return (name: string) => `${base}${name}`;
};

/** Banded halftone: dot size steps across `bands` horizontal strips. */
export const HalftoneBands: React.FC<{
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  bands: number;
  maxR: number;
  minR?: number;
  color: string;
  opacity: number;
  dir?: "down" | "up";
  step?: number;
}> = ({ id, x, y, w, h, bands, maxR, minR = 0.5, color, opacity, dir = "down", step = 9 }) => {
  const bh = h / bands;
  return (
    <g opacity={opacity}>
      <defs>
        {Array.from({ length: bands }).map((_, i) => {
          const t = i / (bands - 1);
          const r = dir === "down" ? maxR - (maxR - minR) * t : minR + (maxR - minR) * t;
          return (
            <pattern key={i} id={`${id}${i}`} width={step} height={step} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <circle cx={step / 2} cy={step / 2} r={r} fill={color} />
            </pattern>
          );
        })}
      </defs>
      {Array.from({ length: bands }).map((_, i) => (
        <rect key={i} x={x} y={y + i * bh} width={w} height={bh + 0.5} fill={`url(#${id}${i})`} />
      ))}
    </g>
  );
};

/** Soft blur filter defs helper. */
export const Blur: React.FC<{ id: string; sd: number }> = ({ id, sd }) => (
  <filter id={id} x="-30%" y="-60%" width="160%" height="220%">
    <feGaussianBlur stdDeviation={sd} />
  </filter>
);
