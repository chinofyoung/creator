import React from "react";
import { INK, PHOTO, rng } from "../inks";
import { TYPE } from "../fonts";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

// Window: lon -64.75..-63.45, lat 44.88..44.16, onto 800 x 620 (cos-lat corrected, ~0.71).
const X = (lon: number) => (lon + 64.75) * 615;
const Y = (lat: number) => (44.88 - lat) * 862;
const pts = (p: [number, number][]) => p.map(([lo, la]) => `${X(lo).toFixed(1)},${Y(la).toFixed(1)}`).join(" L");

// Simplified south shore of Nova Scotia, Lunenburg to Halifax; land is everything north of this line.
const COAST: [number, number][] = [
  [-64.8, 44.2], [-64.62, 44.22], [-64.5, 44.25], [-64.4, 44.28], [-64.33, 44.31], [-64.26, 44.33], [-64.2, 44.36],
  [-64.27, 44.39], [-64.33, 44.42], [-64.38, 44.46], [-64.36, 44.5], [-64.33, 44.53], [-64.28, 44.55], [-64.22, 44.56],
  [-64.15, 44.555], [-64.1, 44.52], [-64.05, 44.47], [-64.01, 44.52], [-63.98, 44.6], [-63.94, 44.66], [-63.88, 44.61],
  [-63.9, 44.54], [-63.92, 44.49], [-63.84, 44.46], [-63.72, 44.46], [-63.62, 44.47], [-63.55, 44.5], [-63.57, 44.58],
  [-63.62, 44.66], [-63.66, 44.71], [-63.62, 44.72], [-63.57, 44.66], [-63.53, 44.61], [-63.48, 44.6], [-63.4, 44.61],
];
const LAND = `M${pts(COAST)} L850,-30 L-30,-30 Z`;

const OAK = { x: X(-64.29), y: Y(44.513) };
const HALIFAX = { x: X(-63.58), y: Y(44.65) };
const BAY = { x: X(-64.2), y: Y(44.47) };
const RING = { rx: 82, ry: 60 };

// A scatter of the small islands in Mahone Bay (positions only roughly placed).
const ISLES: [number, number, number][] = [
  [-64.25, 44.5, 6], [-64.22, 44.52, 5], [-64.27, 44.48, 4], [-64.2, 44.49, 5], [-64.24, 44.535, 4], [-64.17, 44.51, 4],
  [-64.31, 44.47, 4], [-64.14, 44.53, 3], [-64.18, 44.46, 3],
];

/** NovaScotiaMap anchors as fractions of the 800 x 620 box (for MarkerCircle / string / tags). */
export const NS_MAP_POINTS = {
  oakIsland: { x: OAK.x / 800, y: OAK.y / 620, rx: RING.rx / 800, ry: RING.ry / 620 },
  mahoneBay: { x: BAY.x / 800, y: BAY.y / 620 },
  halifax: { x: HALIFAX.x / 800, y: HALIFAX.y / 620 },
};

const Tag: React.FC<{ x: number; y: number; text: string; size?: number }> = ({ x, y, text, size = 42 }) => {
  const wpx = text.length * size * 0.62 + 20;
  return (
    <g>
      <rect x={x} y={y} width={wpx} height={size * 1.35} fill={PHOTO} />
      <text x={x + 10} y={y + size * 1.02} fontFamily={TYPE} fontSize={size} fill={INK} letterSpacing={1}>
        {text}
      </text>
    </g>
  );
};

/**
 * Beat 2: Nova Scotia's south shore from Lunenburg to Halifax, the Atlantic below, the island-studded
 * notch of Mahone Bay. Oak Island is drawn a little larger than true and pale. highlight shows the built-in
 * dashed PHOTO ring on the island (turn it off before overlaying a red MarkerCircle at
 * NS_MAP_POINTS.oakIsland). labels shows the HALIFAX and ATLANTIC tags (42 px in the box).
 */
export const NovaScotiaMap: React.FC<SceneProps & { highlight?: boolean; labels?: boolean }> = ({
  w,
  h,
  drift = 0,
  highlight = true,
  labels = true,
}) => {
  const id = useIds("nsmap");
  const r = rng(10011);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D1} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <linearGradient id={id("land")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={D5} />
          <stop offset="1" stopColor={D4} />
        </linearGradient>
        <Blur id={id("b")} sd={3} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sea")})`} />
      {/* swell lines offshore */}
      <g stroke={D3} strokeWidth={2} fill="none" opacity={0.6}>
        {Array.from({ length: 9 }).map((_, i) => {
          const y = 420 + i * 22;
          const x = ((i * 137 + drift * 60) % 700) - 40;
          return <path key={i} d={`M${x},${y} q20,-6 40,0 t40,0`} />;
        })}
      </g>
      <path d={LAND} fill={D0} opacity={0.5} transform="translate(4,6)" filter={`url(#${id("b")})`} />
      <path d={LAND} fill={`url(#${id("land")})`} stroke={D6} strokeWidth={3} strokeLinejoin="round" />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.7} color={D0} opacity={0.5} />
      {/* graticule every quarter degree */}
      <g stroke={D3} strokeWidth={1.2} opacity={0.45}>
        {[-64.5, -64.25, -64, -63.75, -63.5].map((lo) => (
          <line key={lo} x1={X(lo)} y1={0} x2={X(lo)} y2={620} />
        ))}
        {[44.75, 44.5, 44.25].map((la) => (
          <line key={la} x1={0} y1={Y(la)} x2={800} y2={Y(la)} />
        ))}
      </g>
      {/* forest stipple inland */}
      <g fill={D2} opacity={0.45}>
        {Array.from({ length: 70 }).map((_, i) => (
          <circle key={i} cx={r() * 800} cy={10 + r() * 150} r={2 + r() * 3} />
        ))}
      </g>
      <g fill={D5} stroke={D6} strokeWidth={1.5}>
        {ISLES.map(([lo, la, s], i) => (
          <ellipse key={i} cx={X(lo)} cy={Y(la)} rx={s} ry={s * 0.6} transform={`rotate(${-20 + i * 9} ${X(lo)} ${Y(la)})`} />
        ))}
      </g>
      {/* Oak Island, palest land on the map */}
            <path
        d={`M${OAK.x - 15},${OAK.y + 2} Q${OAK.x - 10},${OAK.y - 9} ${OAK.x + 2},${OAK.y - 7} Q${OAK.x + 15},${OAK.y - 6} ${OAK.x + 14},${OAK.y + 3} Q${OAK.x + 4},${OAK.y + 9} ${OAK.x - 15},${OAK.y + 2} Z`}
        fill={D6}
        stroke={D0}
        strokeWidth={2.5}
      />
      {/* Halifax */}
      <circle cx={HALIFAX.x} cy={HALIFAX.y} r={10} fill={D0} stroke={D6} strokeWidth={3} />
      {highlight ? (
        <ellipse cx={OAK.x} cy={OAK.y} rx={RING.rx} ry={RING.ry} fill="none" stroke={PHOTO} strokeWidth={5} strokeDasharray="16 10" />
      ) : null}
      {labels ? (
        <>
          <Tag x={HALIFAX.x - 232} y={HALIFAX.y - 96} text="HALIFAX" />
          <Tag x={430} y={420} text="ATLANTIC" />
        </>
      ) : null}
    </svg>
  );
};
