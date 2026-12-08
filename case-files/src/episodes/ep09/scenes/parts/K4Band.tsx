import React from "react";
import { clamp01, easeOutCubic, KRYPTOS_BANDS, LetterTexture, MARKER, PHOTO, RED } from "../../../../kit";

/**
 * Hand-drawn marker loop (overshoots its start like a real marker) as an SVG path in the caller's
 * coords. Same shape idea as the kit MarkerCircle, but drawn inside a scene's viewBox and without
 * multiply, so the red reads on the dark plate.
 */
export const loopPath = (cx: number, cy: number, rx: number, ry: number, seed = 1) => {
  const n = 44;
  const a0 = -Math.PI * 1.08;
  const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = a0 + t * Math.PI * 2.2;
    const k = 1 + 0.035 * Math.sin(3 * a + seed) - 0.05 * t;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k * (1 + 0.05 * t)]);
  }
  return pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
};

/** A red marker word on a pale paper scrap (scene coords; 1:1 at the 800-wide image area, so >= 32 px). */
export const Scrap: React.FC<{ x: number; y: number; text: string; rot: number; p: number; w?: number }> = ({ x, y, text, rot, p, w = 72 }) =>
  p > 0 ? (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.6 + 0.4 * easeOutCubic(p)})`} opacity={Math.min(1, p * 2)}>
      <rect x={-w / 2} y={-27} width={w} height={54} fill={PHOTO} opacity={0.96} />
      <text x={0} y={15} textAnchor="middle" fontFamily={MARKER} fontSize={42} fill={RED}>
        {text}
      </text>
    </g>
  ) : null;

const K4 = KRYPTOS_BANDS[3];
// K4 band in the 0 0 800 620 box: rows ~504..581, text x 120..780. The band sits low in the print, so
// the loop is flat (ry 40: 502..590 at most, inside the 620 image) and wide (x ~114..790).
const CY = K4.cy * 620;
const CX = 452;

/**
 * Beat 7-8 K4 print scene: the kit LetterTexture (built-in brackets and tags off) with `focus` lifting
 * the short fourth band; then a red marker "K4" scrap beside it (`tag`), a flat red loop drawn round
 * the band (`ring`), and a "97" scrap on the loop's upper right (`num`). Never the real ciphertext.
 */
export const K4Band: React.FC<{ focus: number; tag: number; ring: number; num: number; drift?: number }> = ({ focus, tag, ring, num, drift = 0 }) => (
  <>
    <LetterTexture bands={0} focus={focus} labels={false} drift={drift} />
    <svg viewBox="0 0 800 620" style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", overflow: "visible" }}>
      <Scrap x={50} y={CY} text="K4" rot={-5} p={tag} />
      {ring > 0 ? (
        <path
          d={loopPath(CX, CY, 340, 40, 2)}
          pathLength={1}
          fill="none"
          stroke={RED}
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={`${clamp01(ring)} 2`}
          opacity={0.95}
        />
      ) : null}
      <Scrap x={724} y={462} text="97" rot={6} p={num} w={76} />
    </svg>
  </>
);
