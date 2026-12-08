import React from "react";
import { INK, PHOTO, rng } from "../inks";
import { TYPE } from "../fonts";
import { D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

/** Banded earth / rock below y0 (a cross-section backdrop), with pebble stipple. */
export const Strata: React.FC<{ y0: number; seed: number; bands?: number }> = ({ y0, seed, bands = 6 }) => {
  const r = rng(seed);
  const bh = (620 - y0) / bands;
  const tones = [D2, D1, D2, D1, D0, D1, D0];
  return (
    <g>
      {Array.from({ length: bands }).map((_, i) => {
        const y = y0 + i * bh;
        const a = (r() - 0.5) * 16;
        return <path key={i} d={`M0,${y + a} Q400,${y - a} 800,${y + a * 0.5} L800,620 L0,620 Z`} fill={tones[i % tones.length]} />;
      })}
      <g fill={D3} opacity={0.5}>
        {Array.from({ length: 110 }).map((_, i) => (
          <ellipse key={i} cx={r() * 800} cy={y0 + 10 + r() * (610 - y0)} rx={2 + r() * 5} ry={1.5 + r() * 3} />
        ))}
      </g>
    </g>
  );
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

const GROUND = 80;
const FT = 5.0; // px per foot
const SX0 = 330;
const SX1 = 470;
const depthY = (ft: number) => GROUND + ft * FT;

/** LogShaftSection anchors (fractions of the 800 x 620 box). depth(ft) gives the y fraction at that depth. */
export const LOG_SHAFT = {
  x: (SX0 + SX1) / 1600,
  top: GROUND / 620,
  halfW: (SX1 - SX0) / 1600,
  depth: (ft: number) => depthY(ft) / 620,
  /** the pale slab at the bottom of the legend (90 ft) */
  stone: { x: (SX0 + SX1) / 1600, y: depthY(90) / 620 },
};
/** Depths (ft) of the built-in depth tags, for overlays that replace them. */
export const LOG_SHAFT_TAGS = [30, 60, 90];

/**
 * Beat 4: cross-section of the legendary shaft: a column of loose fill cut through banded earth, crossed
 * by a log platform every ten feet (10-80 ft) and a pale slab at 90 ft. layers 0..1 reveals the
 * platforms top-down (the slab last). labels shows depth tags 30 FT / 60 FT / 90 FT (42 px) on the left, each fading in with its layer.
 */
export const LogShaftSection: React.FC<SceneProps & { layers?: number; labels?: boolean }> = ({ w, h, layers = 1, labels = true }) => {
  const id = useIds("oaklog");
  const r = rng(10041);
  const n = 9;
  const shown = layers * n;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <rect width={800} height={GROUND} fill={D4} />
      <Strata y0={GROUND} seed={10042} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.4} />
      {/* grass line and a sapling for scale */}
      <rect y={GROUND - 6} width={800} height={10} fill={D1} />
      <g stroke={D1} strokeWidth={2}>
        {Array.from({ length: 50 }).map((_, i) => {
          const x = r() * 800;
          return <line key={i} x1={x} y1={GROUND - 4} x2={x + (r() - 0.5) * 6} y2={GROUND - 12 - r() * 8} />;
        })}
      </g>
      {/* the shaft of loose fill */}
      <rect x={SX0} y={GROUND - 4} width={SX1 - SX0} height={620 - GROUND} fill={D3} />
      <g fill={D2} opacity={0.7}>
        {Array.from({ length: 60 }).map((_, i) => (
          <circle key={i} cx={SX0 + 6 + r() * (SX1 - SX0 - 12)} cy={GROUND + r() * 530} r={1.5 + r() * 3} />
        ))}
      </g>
      <g stroke={D0} strokeWidth={4}>
        <line x1={SX0} y1={GROUND - 4} x2={SX0} y2={620} />
        <line x1={SX1} y1={GROUND - 4} x2={SX1} y2={620} />
      </g>
      {/* log platforms, 10-80 ft, then the slab at 90 */}
      {Array.from({ length: n }).map((_, i) => {
        const o = Math.max(0, Math.min(1, shown - i));
        if (o <= 0) return null;
        const y = depthY((i + 1) * 10);
        if (i === n - 1) {
          return (
            <g key={i} opacity={o}>
              <rect x={SX0 - 4} y={y - 12} width={SX1 - SX0 + 8} height={24} fill={D5} stroke={D0} strokeWidth={3} />
              <rect x={SX0 - 4} y={y + 6} width={SX1 - SX0 + 8} height={6} fill={D4} />
            </g>
          );
        }
        return (
          <g key={i} opacity={o}>
            <rect x={SX0 - 14} y={y - 12} width={SX1 - SX0 + 28} height={24} fill={D0} />
            {Array.from({ length: 6 }).map((_, k) => (
              <g key={k}>
                <circle cx={SX0 - 2 + k * 28.8} cy={y} r={12} fill={D4} stroke={D0} strokeWidth={2} />
                <circle cx={SX0 - 2 + k * 28.8} cy={y} r={5} fill="none" stroke={D2} strokeWidth={2} />
              </g>
            ))}
          </g>
        );
      })}
      {/* depth ruler on the right wall */}
      <g stroke={D5} strokeWidth={2} opacity={0.7}>
        <line x1={SX1 + 40} y1={GROUND} x2={SX1 + 40} y2={depthY(90)} />
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={i} x1={SX1 + 32} y1={depthY(i * 10)} x2={SX1 + 48} y2={depthY(i * 10)} />
        ))}
      </g>
      {labels
        ? LOG_SHAFT_TAGS.map((ft) => {
            const y = depthY(ft);
            const o = Math.max(0, Math.min(1, shown - (ft / 10 - 1)));
            if (o <= 0) return null;
            return (
              <g key={ft} opacity={o}>
                <line x1={250} y1={y} x2={SX0 - 16} y2={y} stroke={PHOTO} strokeWidth={2.5} opacity={0.9} />
                <Tag x={98} y={y - 28} text={`${ft} FT`} />
              </g>
            );
          })
        : null}
    </svg>
  );
};

const FS0 = 300;
const FS1 = 420;
const F_GROUND = 120;
const SEA = 220;
const F_BOTTOM = 590;

/** FloodedShaft anchors (fractions of the 800 x 620 box). */
export const FLOODED_SHAFT = { x: (FS0 + FS1) / 1600, top: F_GROUND / 620, bottom: F_BOTTOM / 620, seaLevel: SEA / 620 };
/** Water surface in FloodedShaft for water 0..1 (fraction of the box height); water 1 = sea level. */
export const floodedWaterY = (water: number) => (F_BOTTOM - Math.max(0, Math.min(1, water)) * (F_BOTTOM - SEA)) / 620;

/**
 * Beat 7: cross-section of an open, timbered shaft near the shore; the sea to the right, its level marked
 * by a dashed line across the section. water 0..1 fills the shaft from the bottom up to that sea level.
 * drift 0..1 moves the ripples.
 */
export const FloodedShaft: React.FC<SceneProps & { water?: number }> = ({ w, h, water = 0.5, drift = 0 }) => {
  const id = useIds("oakfld");
  const wy = floodedWaterY(water) * 620;
  const r = rng(10051);
  const shore = `M0,${F_GROUND} L560,${F_GROUND} Q620,${F_GROUND + 10} 660,${SEA} L700,${SEA + 60} Q760,${SEA + 110} 800,${SEA + 120} L800,620 L0,620 Z`;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <clipPath id={id("earth")}>
          <path d={shore} />
        </clipPath>
        <linearGradient id={id("wat")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="1" stopColor={D2} />
        </linearGradient>
      </defs>
      <rect width={800} height={620} fill={D4} />
      <rect y={SEA} width={800} height={620 - SEA} fill={`url(#${id("wat")})`} />
      <g clipPath={`url(#${id("earth")})`}>
        <Strata y0={F_GROUND} seed={10052} bands={7} />
      </g>
      <path d={shore} fill="none" stroke={D1} strokeWidth={6} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.4} />
      {/* sea level, dashed across the section */}
      <line x1={0} y1={SEA} x2={800} y2={SEA} stroke={D5} strokeWidth={2.5} strokeDasharray="14 10" opacity={0.75} />
      <g stroke={D6} strokeWidth={2.5} opacity={0.7}>
        {[0, 1, 2].map((i) => {
          const x = 680 + ((i * 47 + drift * 50) % 110);
          return <path key={i} d={`M${x},${SEA + 8 + i * 10} q8,-5 16,0 t16,0`} fill="none" />;
        })}
      </g>
      {/* the open shaft and its cribbing */}
      <rect x={FS0} y={F_GROUND} width={FS1 - FS0} height={F_BOTTOM - F_GROUND} fill={D0} />
      <rect x={FS0} y={F_BOTTOM} width={FS1 - FS0} height={620 - F_BOTTOM} fill={D1} />
      <rect x={FS0} y={wy} width={FS1 - FS0} height={F_BOTTOM - wy} fill={`url(#${id("wat")})`} />
      <rect x={FS0} y={wy - 2} width={FS1 - FS0} height={5} fill={D6} />
      <g stroke={D6} strokeWidth={2} opacity={0.6} fill="none">
        {[0, 1].map((i) => {
          const x = FS0 + 10 + ((i * 50 + drift * 60) % 80);
          return <path key={i} d={`M${x},${wy + 14 + i * 12} q7,-4 14,0 t14,0`} />;
        })}
      </g>
      <g fill={D2} stroke={D0} strokeWidth={2}>
        {Array.from({ length: 12 }).map((_, i) => {
          const y = F_GROUND + 10 + i * 40;
          return (
            <g key={i}>
              <rect x={FS0 - 14} y={y} width={14} height={30} />
              <rect x={FS1} y={y} width={14} height={30} />
            </g>
          );
        })}
      </g>
      {/* seepage in the wall below the sea line */}
      <g stroke={D5} strokeWidth={2} opacity={0.6}>
        {Array.from({ length: 10 }).map((_, i) => {
          const x = FS1 + 18 + r() * 120;
          const y = SEA + 40 + r() * 300;
          return <line key={i} x1={x} y1={y} x2={x - 14 - r() * 16} y2={y + 4 + r() * 6} />;
        })}
      </g>
      {/* collar planks at the surface */}
      <rect x={FS0 - 40} y={F_GROUND - 10} width={40} height={12} fill={D1} />
      <rect x={FS1} y={F_GROUND - 10} width={40} height={12} fill={D1} />
    </svg>
  );
};
