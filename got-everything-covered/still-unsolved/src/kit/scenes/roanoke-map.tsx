import React from "react";
import { INK, PHOTO } from "../inks";
import { TYPE } from "../fonts";
import { clamp01 } from "../anim";
import { Blur, D0, D1, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

// Window: lon -77.0..-74.93, lat 36.3..35.0, onto 800 x 620 (cos-lat corrected).
const X = (lon: number) => (lon + 77) * 386.5;
const Y = (lat: number) => (36.3 - lat) * 477;
const P = (lon: number, lat: number) => `${X(lon).toFixed(1)},${Y(lat).toFixed(1)}`;
const poly = (pts: [number, number][]) => "M" + pts.map(([lo, la]) => P(lo, la)).join(" L") + " Z";

// Simplified mainland, with Albemarle Sound cut in from the east and Pamlico Sound to the south-east.
const MAINLAND: [number, number][] = [
  [-77.1, 36.4], [-75.97, 36.4], [-75.88, 36.2], [-75.94, 36.12], [-76.25, 36.13], [-76.6, 36.1], [-76.92, 36.14],
  [-77.02, 36.06], [-76.7, 35.98], [-76.3, 35.97], [-76.0, 35.95], [-75.79, 35.92], [-75.75, 35.82], [-75.8, 35.68],
  [-75.95, 35.55], [-76.15, 35.45], [-76.45, 35.38], [-76.55, 35.3], [-76.45, 35.2], [-76.55, 35.12], [-76.4, 35.02],
  [-76.3, 34.9], [-77.1, 34.9],
];
// Barrier islands (the Outer Banks), drawn as thick strokes.
const BANKS_N = `M${P(-75.9, 36.4)} Q${P(-75.66, 36.05)} ${P(-75.56, 35.8)}`;
const BANKS_S = `M${P(-75.52, 35.77)} Q${P(-75.44, 35.5)} ${P(-75.52, 35.25)} Q${P(-75.6, 35.21)} ${P(-75.76, 35.19)}`;

const ROANOKE = { x: X(-75.665), y: Y(35.88) };
const CROATOAN = { x: X(-75.52), y: Y(35.3) };
const ROUTE = `M${ROANOKE.x},${ROANOKE.y + 34} C${ROANOKE.x + 10},${ROANOKE.y + 150} ${CROATOAN.x - 70},${CROATOAN.y - 140} ${CROATOAN.x - 24},${CROATOAN.y - 22}`;

/** Island centres in the OuterBanksMap scene as fractions of the 800 x 620 box (for a MarkerCircle). */
export const OUTER_BANKS_POINTS = {
  roanoke: { x: ROANOKE.x / 800, y: ROANOKE.y / 620 },
  croatoan: { x: CROATOAN.x / 800, y: CROATOAN.y / 620 },
};

const Tag: React.FC<{ x: number; y: number; text: string; size?: number; dim?: boolean }> = ({ x, y, text, size = 44, dim }) => {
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
 * Beats 2 and 8: duotone Outer Banks of North Carolina. Roanoke Island sits in the sound behind
 * the barrier islands; Croatoan (today's Hatteras) is the cape to the south.
 * highlight: which island gets the lit halo and the full-strength tag.
 * route / progress: the dotted line from Roanoke south to Croatoan, drawn over progress 0..1.
 * routeColor: defaults to the dark map ink; pass RED for the beat 8 marker line.
 */
export const OuterBanksMap: React.FC<
  SceneProps & { highlight?: "roanoke" | "croatoan"; route?: boolean; progress?: number; routeColor?: string; labels?: boolean }
> = ({ w, h, highlight = "roanoke", route = false, progress = 1, routeColor = D0, labels = true }) => {
  const id = useIds("obx");
  const p = clamp01(progress);
  const hi = highlight === "roanoke" ? ROANOKE : CROATOAN;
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
        <mask id={id("m")} maskUnits="userSpaceOnUse" x={0} y={0} width={800} height={620}>
          <path d={ROUTE} pathLength={1} fill="none" stroke="#fff" strokeWidth={24} strokeDasharray={`${p} 2`} />
        </mask>
        <Blur id={id("b")} sd={6} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.2} minR={0.5} color={D3} opacity={0.5} />
      {/* graticule every half degree */}
      <g stroke={D3} strokeWidth={1.2} opacity={0.55}>
        {[-76.5, -76, -75.5, -75].map((lo) => (
          <line key={lo} x1={X(lo)} y1={0} x2={X(lo)} y2={620} />
        ))}
        {[36, 35.5].map((la) => (
          <line key={la} x1={0} y1={Y(la)} x2={800} y2={Y(la)} />
        ))}
      </g>
      {/* halo behind the highlighted island */}
      <ellipse cx={hi.x} cy={hi.y} rx={110} ry={110} fill={`url(#${id("halo")})`} />
      {/* land */}
      <path d={poly(MAINLAND)} fill={D0} stroke={D1} strokeWidth={2} strokeLinejoin="round" />
      <g stroke={D0} strokeWidth={11} strokeLinecap="round" fill="none">
        <path d={BANKS_N} />
        <path d={BANKS_S} />
      </g>
      <ellipse cx={ROANOKE.x} cy={ROANOKE.y} rx={15} ry={34} fill={D0} transform={`rotate(-12 ${ROANOKE.x} ${ROANOKE.y})`} />
      {/* ring on the highlighted island */}
      <circle cx={hi.x} cy={hi.y} r={48} fill="none" stroke={D0} strokeWidth={3} strokeDasharray="10 8" opacity={0.8} />
      {/* route */}
      {route ? (
        <path d={ROUTE} fill="none" stroke={routeColor} strokeWidth={7} strokeLinecap="round" strokeDasharray="2 16" mask={`url(#${id("m")})`} />
      ) : null}
      {route && p >= 1 ? <circle cx={CROATOAN.x - 24} cy={CROATOAN.y - 22} r={8} fill={routeColor} /> : null}
      {labels ? (
        <>
          <Tag x={ROANOKE.x - 290} y={ROANOKE.y - 30} text="ROANOKE" dim={highlight !== "roanoke"} />
          <Tag x={CROATOAN.x - 330} y={CROATOAN.y + 30} text="CROATOAN" dim={highlight !== "croatoan"} />
        </>
      ) : null}
    </svg>
  );
};
