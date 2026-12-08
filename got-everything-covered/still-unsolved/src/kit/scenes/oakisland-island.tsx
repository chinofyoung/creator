import React from "react";
import { rng } from "../inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { TreeLine } from "./wow-shapes";

/** IslandFog: the island's crest (fractions of the 800 x 620 box). */
export const ISLAND_FOG = { x: 400 / 800, y: 300 / 620 };

/**
 * Beat 1: a low wooded island across flat grey water, half swallowed by fog banks, its reflection
 * broken in the swell. drift 0..1 slides the fog banks and the swell.
 */
export const IslandFog: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("oakfog");
  const hz = 390;
  const isl = `M110,${hz} Q170,${hz - 30} 250,${hz - 34} Q360,${hz - 44} 470,${hz - 38} Q590,${hz - 32} 690,${hz} Z`;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D5} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D4} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <clipPath id={id("isl")}>
          <rect x={100} y={hz - 140} width={600} height={140} />
        </clipPath>
        <Blur id={id("b")} sd={14} />
        <Blur id={id("b2")} sd={5} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
      {/* far shore */}
      <path d={`M0,${hz} L0,${hz - 14} Q120,${hz - 22} 220,${hz - 10} L220,${hz} Z`} fill={D3} opacity={0.6} />
      {/* the island: a hump of trees */}
      <g clipPath={`url(#${id("isl")})`}>
        <TreeLine seed={10021} x0={150} x1={660} y={hz - 18} hMin={50} hMax={120} fill={D1} />
      </g>
      <path d={isl} fill={D1} />
      <g fill={D0}>
        <path d={`M300,${hz - 40} L312,${hz - 150} L324,${hz - 40} Z`} />
        <path d={`M520,${hz - 34} L530,${hz - 128} L540,${hz - 34} Z`} />
      </g>
      {/* reflection */}
      <g opacity={0.45} filter={`url(#${id("b2")})`}>
        <path d={`M120,${hz + 4} L680,${hz + 4} L620,${hz + 60} L180,${hz + 60} Z`} fill={D1} />
      </g>
      <g stroke={D5} strokeWidth={2.5} opacity={0.55}>
        {Array.from({ length: 12 }).map((_, i) => {
          const y = hz + 12 + i * 18 + i * i * 0.8;
          const x = ((i * 173 + drift * 90) % 760) - 20;
          return <line key={i} x1={x} y1={y} x2={x + 60 + i * 6} y2={y} />;
        })}
      </g>
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={2.4} minR={0.4} color={D0} opacity={0.35} dir="up" />
      {/* fog banks */}
      <g fill={D5} filter={`url(#${id("b")})`}>
        <rect x={-120 + drift * 120} y={hz - 70} width={420} height={44} rx={22} opacity={0.75} />
        <rect x={380 - drift * 80} y={hz - 30} width={520} height={50} rx={25} opacity={0.8} />
        <rect x={-60 + drift * 60} y={hz + 10} width={600} height={36} rx={18} opacity={0.55} />
        <rect x={240 + drift * 40} y={hz - 150} width={360} height={30} rx={15} opacity={0.4} />
      </g>
      <rect width={800} height={620} fill={D6} opacity={0.08} />
    </svg>
  );
};

/** OakHollow: centre of the shallow depression, and the oak's lowest branch tip (fractions). */
export const OAK_HOLLOW = { x: 440 / 800, y: 478 / 620, rx: 120 / 800, ry: 34 / 620 };
export const OAK_BRANCH = { x: 396 / 800, y: 274 / 620 };

/** A broad oak at (0,0), crown spreading wide, one long low limb reaching right. */
const Oak: React.FC<{ h: number; seed: number }> = ({ h, seed }) => {
  const r = rng(seed);
  const blobs = Array.from({ length: 14 }).map(() => ({
    x: (r() - 0.5) * h * 1.1,
    y: -h * 0.62 - r() * h * 0.28,
    r: h * (0.12 + r() * 0.1),
  }));
  return (
    <g fill={D0}>
      <path d={`M${-h * 0.05},0 Q${-h * 0.03},${-h * 0.3} ${-h * 0.02},${-h * 0.55} L${h * 0.04},${-h * 0.55} Q${h * 0.05},${-h * 0.3} ${h * 0.09},0 Z`} />
      <path d={`M0,${-h * 0.42} Q${h * 0.2},${-h * 0.5} ${h * 0.42},${-h * 0.5}`} stroke={D0} strokeWidth={h * 0.03} fill="none" />
      <path d={`M0,${-h * 0.5} Q${-h * 0.2},${-h * 0.6} ${-h * 0.36},${-h * 0.62}`} stroke={D0} strokeWidth={h * 0.025} fill="none" />
      {blobs.map((b, i) => (
        <circle key={i} cx={b.x} cy={b.y} r={b.r} />
      ))}
      <ellipse cx={h * 0.44} cy={-h * 0.54} rx={h * 0.12} ry={h * 0.07} />
    </g>
  );
};

/**
 * Beat 3: a lone oak in a clearing at dusk, a long low limb reaching out over a shallow, saucer-shaped
 * hollow in the ground; woods far behind. drift 0..1 slides the low clouds.
 */
export const OakHollow: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("oakhol");
  const hz = 360;
  const hx = OAK_HOLLOW.x * 800;
  const hy = OAK_HOLLOW.y * 620;
  const r = rng(10031);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D5} />
        </linearGradient>
        <linearGradient id={id("gr")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <radialGradient id={id("dip")} cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor={D0} stopOpacity={0.95} />
          <stop offset="1" stopColor={D1} stopOpacity={0.3} />
        </radialGradient>
        <Blur id={id("b")} sd={10} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <g fill={D3} opacity={0.5} filter={`url(#${id("b")})`}>
        <rect x={-40 + drift * 60} y={110} width={360} height={18} rx={9} />
        <rect x={460 - drift * 40} y={170} width={380} height={14} rx={7} />
      </g>
      <TreeLine seed={10032} x0={-20} x1={820} y={hz} hMin={30} hMax={80} fill={D2} />
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("gr")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={2.4} minR={0.4} color={D0} opacity={0.35} dir="up" />
      {/* grass tufts */}
      <g stroke={D0} strokeWidth={2} opacity={0.5}>
        {Array.from({ length: 70 }).map((_, i) => {
          const x = r() * 800;
          const y = hz + 20 + r() * 240;
          return <line key={i} x1={x} y1={y} x2={x + (r() - 0.5) * 6} y2={y - 6 - r() * 7} />;
        })}
      </g>
      {/* the hollow: a lit rim, a dark saucer */}
      <ellipse cx={hx} cy={hy + 4} rx={OAK_HOLLOW.rx * 800 + 16} ry={OAK_HOLLOW.ry * 620 + 8} fill={D4} opacity={0.6} />
      <ellipse cx={hx} cy={hy} rx={OAK_HOLLOW.rx * 800} ry={OAK_HOLLOW.ry * 620} fill={`url(#${id("dip")})`} />
      <path d={`M${hx - 110},${hy - 4} Q${hx},${hy - 30} ${hx + 110},${hy - 4}`} stroke={D1} strokeWidth={4} fill="none" opacity={0.6} />
      <ellipse cx={250} cy={hz + 132} rx={150} ry={14} fill={D0} opacity={0.4} filter={`url(#${id("b")})`} />
      <g transform={`translate(220,${hz + 130})`}>
        <Oak h={400} seed={10033} />
      </g>
    </svg>
  );
};
