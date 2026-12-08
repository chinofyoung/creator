import React from "react";
import { rng } from "../inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { TreeLine } from "./wow-shapes";
import { Strata } from "./oakisland-section";

/** Headframe anchors: the pulley at the apex and the shaft mouth (fractions of the 800 x 620 box). */
export const HEADFRAME = { top: { x: 400 / 800, y: 122 / 620 }, shaft: { x: 400 / 800, y: 446 / 620 } };

/** A spoil heap centred at (0,0) on the ground line, width wd, height ht. */
const Heap: React.FC<{ wd: number; ht: number; seed: number }> = ({ wd, ht, seed }) => {
  const r = rng(seed);
  return (
    <g>
      <path d={`M${-wd / 2},0 Q${-wd * 0.2},${-ht * 1.1} ${wd * 0.05},${-ht} Q${wd * 0.3},${-ht * 0.9} ${wd / 2},0 Z`} fill={D1} />
      <g fill={D2}>
        {Array.from({ length: 16 }).map((_, i) => (
          <circle key={i} cx={(r() - 0.5) * wd * 0.7} cy={-r() * ht * 0.7} r={2 + r() * 4} />
        ))}
      </g>
    </g>
  );
};

/**
 * Beat 6 / 8: a timber headframe (A-frame with braces and a pulley wheel) over a planked shaft mouth,
 * spoil heaps either side, woods behind. drift 0..1 swings the bucket on its rope a little.
 */
export const Headframe: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("oakhead");
  const g = 440;
  const ax = HEADFRAME.top.x * 800;
  const ay = HEADFRAME.top.y * 620;
  const sw = 6 * Math.sin(drift * Math.PI * 2);
  const leg = (x: number) => `M${x - 8},${g} L${ax - 6},${ay} L${ax + 6},${ay} L${x + 8},${g} Z`;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D5} />
        </linearGradient>
        <linearGradient id={id("gr")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <Blur id={id("b")} sd={8} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <TreeLine seed={10061} x0={-20} x1={820} y={g - 20} hMin={60} hMax={140} fill={D2} />
      <rect y={g - 20} width={800} height={640 - g} fill={`url(#${id("gr")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={7} maxR={2.4} minR={0.4} color={D0} opacity={0.35} dir="up" />
      {/* spoil heaps */}
      <g transform={`translate(150,${g + 10})`}>
        <Heap wd={260} ht={90} seed={10062} />
      </g>
      <g transform={`translate(660,${g + 14})`}>
        <Heap wd={220} ht={70} seed={10063} />
      </g>
      <ellipse cx={ax} cy={g + 10} rx={170} ry={16} fill={D0} opacity={0.4} filter={`url(#${id("b")})`} />
      {/* back legs (darker, behind) */}
      <g fill={D1}>
        <path d={leg(ax - 70)} />
        <path d={leg(ax + 70)} />
      </g>
      {/* front legs and braces */}
      <g fill={D0}>
        <path d={leg(ax - 120)} />
        <path d={leg(ax + 120)} />
      </g>
      <g stroke={D0} strokeWidth={9} strokeLinecap="square">
        <line x1={ax - 98} y1={g - 70} x2={ax + 98} y2={g - 70} />
        <line x1={ax - 62} y1={g - 190} x2={ax + 62} y2={g - 190} />
        <line x1={ax - 98} y1={g - 70} x2={ax + 62} y2={g - 190} />
        <line x1={ax + 98} y1={g - 70} x2={ax - 62} y2={g - 190} />
      </g>
      {/* pulley wheel */}
      <circle cx={ax} cy={ay} r={26} fill={D2} stroke={D0} strokeWidth={6} />
      <g stroke={D0} strokeWidth={3}>
        {[0, 60, 120].map((a) => (
          <line key={a} x1={ax} y1={ay - 22} x2={ax} y2={ay + 22} transform={`rotate(${a} ${ax} ${ay})`} />
        ))}
      </g>
      <circle cx={ax} cy={ay} r={6} fill={D5} />
      {/* rope and bucket */}
      <line x1={ax + 24} y1={ay} x2={ax + 24 + sw} y2={g - 120} stroke={D0} strokeWidth={3} />
      <path d={`M${ax + 8 + sw},${g - 120} L${ax + 40 + sw},${g - 120} L${ax + 36 + sw},${g - 86} L${ax + 12 + sw},${g - 86} Z`} fill={D1} stroke={D0} strokeWidth={2} />
      <line x1={ax - 24} y1={ay} x2={ax - 24} y2={g + 2} stroke={D0} strokeWidth={3} />
      {/* shaft mouth with planks */}
      <path d={`M${ax - 70},${g} L${ax + 70},${g} L${ax + 56},${g + 22} L${ax - 56},${g + 22} Z`} fill={D0} />
      <rect x={ax - 86} y={g - 6} width={172} height={10} fill={D2} stroke={D0} strokeWidth={2} />
      <rect x={ax - 70} y={g + 20} width={140} height={8} fill={D1} />
    </svg>
  );
};

/** CarvedStone: the marked face (centre and half-size, fractions of the 800 x 620 box). */
export const CARVED_STONE = { x: 400 / 800, y: 316 / 620, rx: 200 / 800, ry: 104 / 620 };

/**
 * Beat 4: a rough stone slab lying on dark ground, its face pecked and scratched with worn, abstract
 * marks - pits, gouges and nicks, half eroded and deliberately unreadable (not an alphabet, no "text").
 */
export const CarvedStone: React.FC<SceneProps> = ({ w, h }) => {
  const id = useIds("oakstone");
  const r = rng(10071);
  const cx = CARVED_STONE.x * 800;
  const cy = CARVED_STONE.y * 620;
  const face = `M${cx - 250},${cy - 120} L${cx - 90},${cy - 148} L${cx + 140},${cy - 136} L${cx + 262},${cy - 104} L${cx + 252},${cy + 118} L${cx + 60},${cy + 146} L${cx - 170},${cy + 132} L${cx - 262},${cy + 96} Z`;
  const marks: React.ReactNode[] = [];
  for (let row = 0; row < 5; row++) {
    for (let c = 0; c < 12; c++) {
      if (r() < 0.22) continue;
      const x = cx - 180 + c * 33 + (r() - 0.5) * 12;
      const y = cy - 80 + row * 40 + (r() - 0.5) * 10;
      const o = 0.45 + r() * 0.5;
      const kind = r();
      const a = r() * 180;
      const k = `${row}-${c}`;
      if (kind < 0.4) {
        const len = 10 + r() * 14;
        marks.push(<line key={k} x1={x} y1={y} x2={x + len} y2={y} transform={`rotate(${a} ${x} ${y})`} strokeWidth={4.5 + r() * 2.5} opacity={o} />);
      } else if (kind < 0.7) {
        marks.push(<ellipse key={k} cx={x} cy={y} rx={4 + r() * 4} ry={3 + r() * 3} fill={D1} stroke="none" opacity={o} />);
      } else {
        const n = 2 + Math.floor(r() * 3);
        marks.push(
          <g key={k} opacity={o} transform={`rotate(${a} ${x} ${y})`}>
            {Array.from({ length: n }).map((_, j) => (
              <line key={j} x1={x + j * 7} y1={y - 5 - r() * 4} x2={x + j * 7 + r() * 3} y2={y + 5 + r() * 4} strokeWidth={4} />
            ))}
          </g>,
        );
      }
    }
  }
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("lit")} cx="0.45" cy="0.4" r="0.6">
          <stop offset="0" stopColor={D5} />
          <stop offset="1" stopColor={D3} />
        </radialGradient>
        <clipPath id={id("face")}>
          <path d={face} />
        </clipPath>
        <Blur id={id("b")} sd={12} />
      </defs>
      <rect width={800} height={620} fill={D1} />
      <g fill={D2} opacity={0.6}>
        {Array.from({ length: 90 }).map((_, i) => (
          <circle key={i} cx={r() * 800} cy={r() * 620} r={2 + r() * 5} />
        ))}
      </g>
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.45} />
      {/* shadow and thickness */}
      <path d={face} fill={D0} opacity={0.6} transform="translate(14,26)" filter={`url(#${id("b")})`} />
      <path d={face} fill={D2} transform="translate(0,18)" />
      <path d={face} fill={`url(#${id("lit")})`} stroke={D0} strokeWidth={3} />
      <g clipPath={`url(#${id("face")})`}>
        {/* pitted texture */}
        <g fill={D3} opacity={0.55}>
          {Array.from({ length: 160 }).map((_, i) => (
            <circle key={i} cx={cx - 260 + r() * 520} cy={cy - 150 + r() * 300} r={0.8 + r() * 2.4} />
          ))}
        </g>
        {/* the marks, each with a pale lower lip so they read as cut */}
        <g stroke={D6} strokeLinecap="round" transform="translate(1.5,2)" opacity={0.6}>
          {marks}
        </g>
        <g stroke={D0} strokeLinecap="round">
          {marks}
        </g>
        {/* weathered patches wipe parts of the face */}
        <g fill={D4} filter={`url(#${id("b")})`} opacity={0.6}>
          <ellipse cx={cx + 120} cy={cy - 50} rx={70} ry={34} />
          <ellipse cx={cx - 130} cy={cy + 60} rx={80} ry={30} />
          <ellipse cx={cx + 30} cy={cy + 90} rx={60} ry={22} />
        </g>
        <path d={`M${cx - 40},${cy - 150} L${cx - 20},${cy - 60} L${cx - 50},${cy + 10} L${cx - 30},${cy + 150}`} stroke={D0} strokeWidth={3} fill="none" opacity={0.7} />
      </g>
    </svg>
  );
};

/** SinkholeSection: the cavity (centre and half-size, fractions of the 800 x 620 box). */
export const SINKHOLE_CAVITY = { x: 380 / 800, y: 400 / 620, rx: 110 / 800, ry: 70 / 620 };

/**
 * Beat 9 (theory card): cross-section of layered bedrock under a slight dip in the ground, with a small
 * natural cavity part-filled with water, a fissure running from it out to the sea on the right.
 * drift 0..1 moves the ripples.
 */
export const SinkholeSection: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("oaksink");
  const g = 150;
  const sea = 200;
  const cx = SINKHOLE_CAVITY.x * 800;
  const cy = SINKHOLE_CAVITY.y * 620;
  const ground = `M0,${g} L${cx - 90},${g} Q${cx},${g + 26} ${cx + 90},${g} L620,${g} Q660,${g + 8} 690,${sea} Q740,${sea + 70} 800,${sea + 90} L800,620 L0,620 Z`;
  const cav = `M${cx - 110},${cy + 6} Q${cx - 100},${cy - 52} ${cx - 30},${cy - 66} Q${cx + 40},${cy - 76} ${cx + 92},${cy - 34} Q${cx + 118},${cy + 6} ${cx + 96},${cy + 46} Q${cx + 30},${cy + 76} ${cx - 50},${cy + 64} Q${cx - 104},${cy + 50} ${cx - 110},${cy + 6} Z`;
  const wl = cy + 18;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <clipPath id={id("earth")}>
          <path d={ground} />
        </clipPath>
        <clipPath id={id("cav")}>
          <path d={cav} />
        </clipPath>
      </defs>
      <rect width={800} height={620} fill={D4} />
      <rect y={sea} width={800} height={620 - sea} fill={D3} />
      <g clipPath={`url(#${id("earth")})`}>
        <Strata y0={g} seed={10081} bands={7} />
      </g>
      <path d={ground} fill="none" stroke={D1} strokeWidth={6} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.4} />
      {/* fissures: up toward the dip, out toward the sea */}
      <g stroke={D0} fill="none" strokeLinecap="round">
        <path d={`M${cx - 20},${cy - 64} L${cx - 6},${cy - 120} L${cx - 22},${cy - 170} L${cx - 4},${g + 20}`} strokeWidth={4} />
        <path d={`M${cx + 104},${cy + 20} L${cx + 170},${cy + 4} L${cx + 220},${cy + 30} L${cx + 300},${cy + 10} L${cx + 380},${cy + 26}`} strokeWidth={6} />
      </g>
      <path d={`M${cx + 104},${cy + 22} L${cx + 170},${cy + 6} L${cx + 220},${cy + 32} L${cx + 300},${cy + 12} L${cx + 380},${cy + 28}`} stroke={D4} strokeWidth={2} fill="none" opacity={0.6} />
      {/* the cavity, part flooded */}
      <path d={cav} fill={D0} />
      <g clipPath={`url(#${id("cav")})`}>
        <rect x={cx - 120} y={wl} width={240} height={90} fill={D3} />
        <rect x={cx - 120} y={wl - 2} width={240} height={4} fill={D6} />
        <path d={`M${cx - 60 + drift * 30},${wl + 14} q8,-4 16,0 t16,0`} stroke={D5} strokeWidth={2} fill="none" />
        <g fill={D2}>
          <path d={`M${cx - 40},${cy - 70} l6,22 l6,-22 Z`} />
          <path d={`M${cx + 30},${cy - 74} l5,18 l5,-18 Z`} />
        </g>
      </g>
      <path d={cav} fill="none" stroke={D5} strokeWidth={2.5} opacity={0.6} />
    </svg>
  );
};
