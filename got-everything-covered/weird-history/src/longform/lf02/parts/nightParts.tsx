import React from "react";
import { titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { rnd } from "../../figures/lfShared";
import { CamPose } from "../../kit/Camera";
import { LH, LW } from "../../kit/frame";

/** Shared night / street dressing for LF02 (parts: any scene may import these). */

/** Top-down wet cobbles under a lamp: navy setts, khaki highlights, a mustard pool of light at (lx, ly). */
export const Cobbles: React.FC<{ w: number; h: number; lx: number; ly: number; glow?: number }> = ({ w, h, lx, ly, glow = 1 }) => {
  const S = 74;
  const rows = Math.ceil(h / (S * 0.62)) + 2;
  const cols = Math.ceil(w / S) + 2;
  return (
    <g>
      <rect x={-200} y={-200} width={w + 400} height={h + 400} fill={ink.outline} />
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const x = c * S + (r % 2) * S * 0.5 - S + (rnd(r * 97 + c, 3) - 0.5) * 10;
          const y = r * S * 0.62 - S * 0.5;
          const rx = S * 0.44 + rnd(r * 31 + c, 5) * 6;
          const ry = S * 0.26 + rnd(r * 17 + c, 7) * 4;
          return (
            <g key={`${r}-${c}`}>
              <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={ink.navy} />
              <path d={`M${x - rx * 0.6},${y - ry * 0.35} Q${x},${y - ry * 0.9} ${x + rx * 0.5},${y - ry * 0.45}`} stroke={ink.navy2} strokeWidth={6} fill="none" strokeLinecap="round" />
            </g>
          );
        }),
      )}
      <rect x={-200} y={-200} width={w + 400} height={h + 400} fill="url(#ht-navy)" opacity={0.5} />
      <defs>
        <radialGradient id="lf02-lamp-pool">
          <stop offset="0%" stopColor={ink.mustard} stopOpacity={0.62} />
          <stop offset="55%" stopColor={ink.mustard} stopOpacity={0.22} />
          <stop offset="100%" stopColor={ink.mustard} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={lx} cy={ly} rx={900} ry={700} fill="url(#lf02-lamp-pool)" opacity={glow} />
    </g>
  );
};

/** Star field over a rect; twinkle by frame. */
export const Stars: React.FC<{ w: number; h: number; f: number; n?: number; seed?: number }> = ({ w, h, f, n = 90, seed = 41 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const r = 1.6 + rnd(i, seed + 2) * 3.2;
      return <circle key={i} cx={rnd(i, seed) * w} cy={rnd(i, seed + 1) * h} r={r} fill={ink.paper} opacity={0.45 + 0.4 * Math.sin(f / 9 + i * 1.7)} />;
    })}
  </g>
);

/** Night sky plate (navy + halftone) of size w × h with stars. */
export const NightSky: React.FC<{ w: number; h: number; f: number; x?: number; y?: number }> = ({ w, h, f, x = 0, y = 0 }) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-300} y={-300} width={w + 600} height={h + 600} fill={ink.navy} />
    <rect x={-300} y={-300} width={w + 600} height={h + 600} fill="url(#ht-navy)" opacity={0.55} />
    <Stars w={w} h={h} f={f} />
  </g>
);

/** Frame-pixel vignette (HTML overlay). */
export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.6 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: `radial-gradient(ellipse at center, rgba(25,21,26,0) 45%, rgba(25,21,26,${strength}) 100%)`,
    }}
  />
);

/** An HTML overlay layer that moves with the camera: children are placed in WORLD pixels (for kit DocStamp etc.). */
export const WorldOverlay: React.FC<{ cam: CamPose; children: React.ReactNode }> = ({ cam, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, overflow: "hidden" }}>
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: LW,
        height: LH,
        transformOrigin: "0 0",
        transform: `translate(${LW / 2 - cam.x * cam.scale}px, ${LH / 2 - cam.y * cam.scale}px) scale(${cam.scale})`,
      }}
    >
      {children}
    </div>
  </div>
);

/**
 * A stiff six-cent broadsheet held open (the 1.1 merchant's paper, NOT The Sun). Centred on (x, y), ≈ 300 × 220
 * at scale 1. Drawn over Reader1835's own held Sun so the 1833 paper doesn't read "THE SUN".
 */
export const SixCentPaper: React.FC<{ x: number; y: number; scale?: number; rot?: number; name?: string }> = ({ x, y, scale = 1, rot = -3, name = "MERCANTILE ADVERTISER" }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${scale})`}>
    <Plate d="M-150,-110 L0,-116 L150,-110 L146,104 L0,110 L-146,104Z" fill={ink.paper} w={5} off={3} ht="ht-khaki" htOpacity={0.15} />
    <path d="M0,-116 L0,110" stroke={ink.outline} strokeWidth={2.5} opacity={0.5} />
    <text x={-74} y={-80} textAnchor="middle" fontFamily={titleFont} fontSize={21} fill={ink.outline} textLength={128} lengthAdjust="spacingAndGlyphs">
      {name}
    </text>
    <path d="M-136,-68 L-12,-68 M12,-82 L136,-82" stroke={ink.outline} strokeWidth={3} />
    {Array.from({ length: 13 }, (_, i) => (
      <path key={i} d={`M-136,${-54 + i * 11} L-78,${-54 + i * 11} M-72,${-54 + i * 11} L-14,${-54 + i * 11} M14,${-68 + i * 11} L72,${-68 + i * 11} M78,${-68 + i * 11} L136,${-68 + i * 11}`} stroke={ink.outline} strokeWidth={3} opacity={0.42} />
    ))}
  </g>
);

/** Flying loose sheet (for "papers flying"): a small paper rectangle spinning along a path. */
export const FlyingSheet: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => (
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <Plate d="M-40,-28 L40,-30 L42,28 L-38,30Z" fill={ink.paper} w={4} off={2} />
    {[-14, -4, 6, 16].map((ly) => (
      <path key={ly} d={`M-30,${ly} L30,${ly}`} stroke={ink.outline} strokeWidth={3} opacity={0.4} />
    ))}
    <text x={0} y={-12} textAnchor="middle" fontFamily={titleFont} fontSize={13} fill={ink.outline}>
      THE SUN
    </text>
  </g>
);
