import React from "react";
import { INK, PHOTO } from "../inks";
import { TYPE } from "../fonts";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

// Window: lon -123.3..-121.9, lat 46.2..45.45, onto 800 x 620 (cos-lat corrected, ~0.69).
const X = (lon: number) => (lon + 123.3) * 571;
const Y = (lat: number) => (46.2 - lat) * 822;
const line = (pts: [number, number][]) => "M" + pts.map(([lo, la]) => `${X(lo).toFixed(1)},${Y(la).toFixed(1)}`).join(" L");

// Simplified rivers of southwest Washington / northwest Oregon.
const COLUMBIA: [number, number][] = [
  [-121.88, 45.66], [-122.1, 45.58], [-122.35, 45.57], [-122.55, 45.6], [-122.68, 45.61], [-122.76, 45.66],
  [-122.78, 45.74], [-122.8, 45.84], [-122.86, 45.94], [-122.88, 46.04], [-122.95, 46.1], [-123.1, 46.17], [-123.32, 46.19],
];
const WILLAMETTE: [number, number][] = [
  [-122.62, 45.44], [-122.66, 45.5], [-122.68, 45.55], [-122.74, 45.6], [-122.77, 45.65],
];
const LEWIS: [number, number][] = [
  [-121.92, 46.08], [-122.1, 46.03], [-122.28, 45.99], [-122.4, 45.97], [-122.52, 45.95], [-122.64, 45.9], [-122.78, 45.86],
];
const COWLITZ: [number, number][] = [
  [-122.86, 46.22], [-122.9, 46.14], [-122.93, 46.1],
];
// Flight path southbound (approximate line, Seattle toward Reno), and the main search area.
const ROUTE: [number, number][] = [[-122.42, 46.26], [-122.66, 45.42]];
const SEARCH = { x: X(-122.5), y: Y(45.93), rx: 120, ry: 92 };
const TENA = { x: X(-122.77), y: Y(45.72) };
const PORTLAND = { x: X(-122.68), y: Y(45.52) };
const VANCOUVER = { x: X(-122.66), y: Y(45.63) };

/** Map anchors in WashingtonSearchMap as fractions of the 800 x 620 box (for MarkerCircle / string). */
export const WA_MAP_POINTS = {
  search: { x: SEARCH.x / 800, y: SEARCH.y / 620, rx: SEARCH.rx / 800, ry: SEARCH.ry / 620 },
  tenaBar: { x: TENA.x / 800, y: TENA.y / 620 },
  portland: { x: PORTLAND.x / 800, y: PORTLAND.y / 620 },
};

const Tag: React.FC<{ x: number; y: number; text: string; size?: number }> = ({ x, y, text, size = 34 }) => {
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
 * Beat 7: southwest Washington. The Columbia and Lewis rivers through dark forest, the southbound flight
 * line, and the search area ringed (dashed slate; a red MarkerCircle goes on top at WA_MAP_POINTS.search).
 * tena marks Tena Bar on the Columbia (beat 8/9 string target). labels shows the PORTLAND and COLUMBIA R. tags.
 */
export const WashingtonSearchMap: React.FC<SceneProps & { ring?: boolean; tena?: boolean; labels?: boolean }> = ({
  w,
  h,
  ring = true,
  tena = false,
  labels = true,
}) => {
  const id = useIds("wamap");
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("land")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D5} stopOpacity={0.85} />
          <stop offset="0.65" stopColor={D4} stopOpacity={0.5} />
          <stop offset="1" stopColor={D4} stopOpacity={0} />
        </radialGradient>
        <Blur id={id("b")} sd={4} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("land")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.8} color={D0} opacity={0.55} />
      {/* graticule every quarter degree */}
      <g stroke={D3} strokeWidth={1.2} opacity={0.5}>
        {[-123.25, -123, -122.75, -122.5, -122.25, -122].map((lo) => (
          <line key={lo} x1={X(lo)} y1={0} x2={X(lo)} y2={620} />
        ))}
        {[46, 45.75, 45.5].map((la) => (
          <line key={la} x1={0} y1={Y(la)} x2={800} y2={Y(la)} />
        ))}
      </g>
      {/* search area glow under everything else */}
      {ring ? <ellipse cx={SEARCH.x} cy={SEARCH.y} rx={SEARCH.rx + 50} ry={SEARCH.ry + 40} fill={`url(#${id("halo")})`} /> : null}
      {/* rivers */}
      <g fill="none" stroke={D6} strokeLinecap="round" strokeLinejoin="round">
        <path d={line(COLUMBIA)} strokeWidth={14} />
        <path d={line(WILLAMETTE)} strokeWidth={7} />
        <path d={line(LEWIS)} strokeWidth={5} />
        <path d={line(COWLITZ)} strokeWidth={5} />
      </g>
      <ellipse cx={X(-122.42)} cy={Y(45.97)} rx={30} ry={8} fill={D6} transform={`rotate(-8 ${X(-122.42)} ${Y(45.97)})`} />
      {/* cities */}
      <g fill={D0} stroke={D5} strokeWidth={2}>
        <rect x={PORTLAND.x - 9} y={PORTLAND.y - 9} width={18} height={18} />
        <rect x={VANCOUVER.x - 6} y={VANCOUVER.y - 6} width={12} height={12} />
      </g>
      {/* the southbound flight line */}
      <path d={line(ROUTE)} stroke={D0} strokeWidth={4} strokeDasharray="18 10" fill="none" />
      <path d={`M${X(-122.62) - 12},${Y(45.6) - 20} L${X(-122.62)},${Y(45.6)} L${X(-122.62) + 12},${Y(45.6) - 18}`} stroke={D0} strokeWidth={4} fill="none" />
      {ring ? <ellipse cx={SEARCH.x} cy={SEARCH.y} rx={SEARCH.rx} ry={SEARCH.ry} fill="none" stroke={D0} strokeWidth={3.5} strokeDasharray="12 9" /> : null}
      {tena ? (
        <g>
          <circle cx={TENA.x} cy={TENA.y} r={14} fill="none" stroke={D0} strokeWidth={4} />
          <circle cx={TENA.x} cy={TENA.y} r={5} fill={D0} />
        </g>
      ) : null}
      {labels ? (
        <>
          <Tag x={PORTLAND.x + 22} y={PORTLAND.y - 20} text="PORTLAND" />
          <Tag x={X(-123.25)} y={Y(46.1) + 20} text="COLUMBIA R." />
        </>
      ) : null}
    </svg>
  );
};
