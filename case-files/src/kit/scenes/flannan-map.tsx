import React from "react";
import { INK, PHOTO } from "../inks";
import { TYPE } from "../fonts";
import { Blur, D0, D1, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

// Window: lon -8.2..-5.0, lat 58.7..57.4, onto 800 x 620 (cos-lat corrected, ~0.53).
const X = (lon: number) => (lon + 8.2) * 250;
const Y = (lat: number) => (58.7 - lat) * 472;
const poly = (pts: [number, number][]) => "M" + pts.map(([lo, la]) => `${X(lo).toFixed(1)},${Y(la).toFixed(1)}`).join(" L") + " Z";

// Simplified Lewis and Harris (one island), North Uist, Skye and the mainland coast.
const LEWIS: [number, number][] = [
  [-6.26, 58.52], [-6.17, 58.42], [-6.21, 58.33], [-6.13, 58.26], [-6.36, 58.21], [-6.34, 58.12], [-6.45, 58.0],
  [-6.62, 57.92], [-6.74, 57.84], [-6.92, 57.76], [-7.06, 57.73], [-7.12, 57.8], [-6.96, 57.9], [-7.08, 57.98],
  [-7.12, 58.1], [-6.98, 58.2], [-6.82, 58.28], [-6.58, 58.38], [-6.4, 58.47],
];
const NUIST: [number, number][] = [
  [-7.56, 57.66], [-7.3, 57.71], [-7.1, 57.68], [-7.04, 57.56], [-7.2, 57.47], [-7.46, 57.5], [-7.55, 57.4], [-7.4, 57.3], [-7.6, 57.3],
];
const SKYE: [number, number][] = [
  [-6.3, 57.7], [-6.16, 57.62], [-6.05, 57.48], [-5.82, 57.38], [-5.7, 57.27], [-6.3, 57.27], [-6.55, 57.36],
  [-6.7, 57.45], [-6.62, 57.5], [-6.42, 57.47], [-6.38, 57.6],
];
const MAINLAND: [number, number][] = [
  [-5.0, 58.8], [-5.02, 58.63], [-5.12, 58.5], [-5.24, 58.38], [-5.36, 58.24], [-5.26, 58.12], [-5.44, 57.98],
  [-5.62, 57.9], [-5.82, 57.84], [-5.66, 57.74], [-5.82, 57.6], [-5.62, 57.52], [-5.66, 57.42], [-5.5, 57.3],
  [-4.8, 57.3], [-4.8, 58.8],
];
// Flannan Isles: Eilean Mòr plus a scatter of skerries.
const FLANNAN = { x: X(-7.59), y: Y(58.29) };
const LEWIS_C = { x: X(-6.6), y: Y(58.2) };

/** Island centres in HebridesMap as fractions of the 800 x 620 box (for a MarkerCircle). */
export const HEBRIDES_POINTS = {
  flannan: { x: FLANNAN.x / 800, y: FLANNAN.y / 620 },
  lewis: { x: LEWIS_C.x / 800, y: LEWIS_C.y / 620 },
};

const Tag: React.FC<{ x: number; y: number; text: string; size?: number; dim?: boolean }> = ({ x, y, text, size = 40, dim }) => {
  const wpx = text.length * size * 0.62 + 24;
  return (
    <g opacity={dim ? 0.7 : 1}>
      <rect x={x} y={y} width={wpx} height={size * 1.35} fill={PHOTO} />
      <text x={x + 12} y={y + size * 1.02} fontFamily={TYPE} fontSize={size} fill={INK} letterSpacing={1}>
        {text}
      </text>
    </g>
  );
};

/**
 * Beat 2: the Outer Hebrides. The Flannan Isles sit alone in the Atlantic, west of Lewis.
 * highlight: which gets the lit halo, ring and full-strength tag ("flannan" default, "lewis", or "none").
 * labels: show the EILEAN MÒR and LEWIS tags.
 */
export const HebridesMap: React.FC<SceneProps & { highlight?: "flannan" | "lewis" | "none"; labels?: boolean }> = ({
  w,
  h,
  highlight = "flannan",
  labels = true,
}) => {
  const id = useIds("hebmap");
  const hi = highlight === "lewis" ? LEWIS_C : highlight === "flannan" ? FLANNAN : null;
  const ringR = highlight === "lewis" ? 120 : 44;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={D5} />
          <stop offset="1" stopColor={D4} />
        </linearGradient>
        <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={1} />
          <stop offset="0.6" stopColor={D6} stopOpacity={0.6} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
        <Blur id={id("b")} sd={6} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.5} color={D3} opacity={0.5} />
      {/* graticule every half degree */}
      <g stroke={D3} strokeWidth={1.2} opacity={0.55}>
        {[-8, -7.5, -7, -6.5, -6, -5.5].map((lo) => (
          <line key={lo} x1={X(lo)} y1={0} x2={X(lo)} y2={620} />
        ))}
        {[58.5, 58, 57.5].map((la) => (
          <line key={la} x1={0} y1={Y(la)} x2={800} y2={Y(la)} />
        ))}
      </g>
      {hi ? <ellipse cx={hi.x} cy={hi.y} rx={ringR + 60} ry={ringR + 60} fill={`url(#${id("halo")})`} /> : null}
      {/* land */}
      <g fill={D0} stroke={D1} strokeWidth={2} strokeLinejoin="round">
        <path d={poly(MAINLAND)} />
        <path d={poly(SKYE)} />
        <path d={poly(NUIST)} />
        <path d={poly(LEWIS)} />
      </g>
      {/* the Flannan Isles: Eilean Mòr and skerries */}
      <g fill={D0}>
        <ellipse cx={FLANNAN.x} cy={FLANNAN.y} rx={9} ry={6} />
        <circle cx={FLANNAN.x - 16} cy={FLANNAN.y - 8} r={3.5} />
        <circle cx={FLANNAN.x + 14} cy={FLANNAN.y + 9} r={3} />
        <circle cx={FLANNAN.x - 8} cy={FLANNAN.y + 14} r={3} />
        <circle cx={FLANNAN.x + 6} cy={FLANNAN.y - 14} r={2.5} />
      </g>
      {hi ? <circle cx={hi.x} cy={hi.y} r={ringR} fill="none" stroke={D0} strokeWidth={3} strokeDasharray="10 8" opacity={0.8} /> : null}
      {labels ? (
        <>
          <Tag x={FLANNAN.x - 120} y={FLANNAN.y + 62} text="EILEAN MÒR" dim={highlight !== "flannan"} />
          <Tag x={LEWIS_C.x - 66} y={LEWIS_C.y - 28} text="LEWIS" dim={highlight !== "lewis"} />
        </>
      ) : null}
    </svg>
  );
};
