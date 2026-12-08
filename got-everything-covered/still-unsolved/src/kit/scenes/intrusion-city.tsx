import React from "react";
import { INK, PHOTO, RED, rng } from "../inks";
import { TYPE } from "../fonts";
import { clamp01 } from "../anim";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { CityBlocks, LatticeTower, MicrowaveDrum } from "./intrusion-shapes";

const Stars: React.FC<{ seed: number; n: number; yMax: number }> = ({ seed, n, yMax }) => {
  const r = rng(seed);
  return (
    <g fill={D5}>
      {Array.from({ length: n }).map((_, i) => (
        <circle key={i} cx={r() * 800} cy={r() * yMax} r={0.6 + r() * 1.2} opacity={0.3 + r() * 0.5} />
      ))}
    </g>
  );
};

/** Antenna tips on ChicagoTowers' two tallest towers (fractions of the 800 x 620 box). */
export const CHICAGO_ANTENNAS = { left: { x: 382 / 800, y: 64 / 620 }, right: { x: 606 / 800, y: 92 / 620 } };

/**
 * Beat 2: the Chicago skyline at night under a city-glow sky, the two tallest towers carrying broadcast
 * antennas (a stepped tube tower and a tapered, cross-braced tower). labels shows one built-in typed
 * tag "TV ANTENNAS" (42 px in the box, top left) with leaders to both antenna tips. drift 0..1 slides the haze.
 */
export const ChicagoTowers: React.FC<SceneProps & { labels?: boolean }> = ({ w, h, drift = 0, labels = true }) => {
  const id = useIds("intchi");
  const hz = 500;
  const L = { x: CHICAGO_ANTENNAS.left.x * 800, y: CHICAGO_ANTENNAS.left.y * 620 };
  const R = { x: CHICAGO_ANTENNAS.right.x * 800, y: CHICAGO_ANTENNAS.right.y * 620 };
  const tag = "TV ANTENNAS";
  const ts = 42;
  const tw = tag.length * ts * 0.62 + 20;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D1} />
          <stop offset="0.55" stopColor={D2} />
          <stop offset="1" stopColor={D4} />
        </linearGradient>
        <Blur id={id("b")} sd={14} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={7} maxR={2.6} minR={0.4} color={D0} opacity={0.4} />
      <Stars seed={811} n={50} yMax={240} />
      <ellipse cx={360 + drift * 50} cy={hz - 30} rx={480} ry={70} fill={D5} opacity={0.35} filter={`url(#${id("b")})`} />
      <CityBlocks seed={812} x0={-20} x1={820} y={hz} hMin={50} hMax={150} fill={D1} lit={D3} />
      {/* stepped tube tower, twin antennas */}
      <g fill={D0}>
        <rect x={340} y={200} width={90} height={hz - 198} />
        <rect x={350} y={150} width={66} height={60} />
        <rect x={356} y={120} width={40} height={40} />
      </g>
      <g stroke={D0} strokeWidth={5} strokeLinecap="round">
        <line x1={L.x} y1={120} x2={L.x} y2={L.y} />
        <line x1={370} y1={120} x2={370} y2={76} />
      </g>
      {/* tapered, cross-braced tower, twin antennas */}
      <path d={`M556,${hz} L656,${hz} L630,170 L582,170 Z`} fill={D0} />
      <g stroke={D2} strokeWidth={3} opacity={0.8}>
        {[[hz, 380], [380, 270], [270, 170]].map(([y0, y1]) => {
          const xl0 = 556 + ((hz - y0) / (hz - 170)) * 26;
          const xr0 = 656 - ((hz - y0) / (hz - 170)) * 26;
          const xl1 = 556 + ((hz - y1) / (hz - 170)) * 26;
          const xr1 = 656 - ((hz - y1) / (hz - 170)) * 26;
          return <path key={y0} d={`M${xl0},${y0} L${xr1},${y1} M${xr0},${y0} L${xl1},${y1} M${xl1},${y1} L${xr1},${y1}`} fill="none" />;
        })}
      </g>
      <g stroke={D0} strokeWidth={5} strokeLinecap="round">
        <line x1={592} y1={172} x2={592} y2={104} />
        <line x1={R.x} y1={172} x2={R.x} y2={R.y} />
      </g>
      <CityBlocks seed={813} x0={-20} x1={820} y={hz + 10} hMin={20} hMax={70} fill={D0} lit={D4} />
      {/* lakefront drive and water at the bottom */}
      <rect y={hz + 8} width={800} height={620 - hz - 8} fill={D0} />
      <g stroke={D3} strokeWidth={2} opacity={0.45}>
        {[530, 556, 586].map((y, i) => (
          <line key={y} x1={40 + i * 30 + drift * 20} y1={y} x2={360 + i * 60 + drift * 20} y2={y} />
        ))}
      </g>
      {labels ? (
        <g>
          <g stroke={PHOTO} strokeWidth={2.5} opacity={0.85}>
            <line x1={30 + tw} y1={172} x2={L.x - 8} y2={L.y + 24} />
            <line x1={30 + tw} y1={184} x2={R.x - 8} y2={R.y + 20} />
          </g>
          <rect x={30} y={150} width={tw} height={ts * 1.35} fill={PHOTO} />
          <text x={40} y={150 + ts * 1.02} fontFamily={TYPE} fontSize={ts} fill={INK} letterSpacing={1}>
            {tag}
          </text>
        </g>
      ) : null}
    </svg>
  );
};

/** BroadcastTower's beacon (fractions of the 800 x 620 box). */
export const TOWER_BEACON = { x: 400 / 800, y: 96 / 620 };

/**
 * Beat 7: a lone guyed lattice transmitter tower at night over a dark field, a small transmitter hut
 * at its foot, the red aircraft beacon at the top. beacon 0..1 is the beacon's brightness (blink it
 * in the beat); drift 0..1 slides the clouds.
 */
export const BroadcastTower: React.FC<SceneProps & { beacon?: number }> = ({ w, h, drift = 0, beacon = 1 }) => {
  const id = useIds("inttower");
  const hz = 540;
  const bx = TOWER_BEACON.x * 800;
  const by = TOWER_BEACON.y * 620;
  const k = clamp01(beacon);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D0} />
          <stop offset="0.6" stopColor={D2} />
          <stop offset="1" stopColor={D4} />
        </linearGradient>
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={RED} stopOpacity={0.8} />
          <stop offset="1" stopColor={RED} stopOpacity={0} />
        </radialGradient>
        <Blur id={id("b")} sd={12} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={7} maxR={2.6} minR={0.4} color={D0} opacity={0.4} />
      <Stars seed={821} n={70} yMax={300} />
      <g fill={D3} opacity={0.4} filter={`url(#${id("b")})`}>
        <rect x={-80 + drift * 50} y={200} width={420} height={20} rx={10} />
        <rect x={460 + drift * 30} y={260} width={420} height={16} rx={8} />
      </g>
      {/* guy wires */}
      <g stroke={D1} strokeWidth={2}>
        {[150, 300].map((y) => (
          <g key={y}>
            <line x1={bx} y1={y} x2={70} y2={hz} />
            <line x1={bx} y1={y} x2={730} y2={hz} />
          </g>
        ))}
      </g>
      <g transform={`translate(${bx},${hz})`}>
        <LatticeTower h={hz - by - 10} base={110} whip={0} stroke={4} />
      </g>
      <rect y={hz} width={800} height={620 - hz} fill={D0} />
      <g transform={`translate(${bx + 70},${hz})`} fill={D0}>
        <rect x={0} y={-34} width={90} height={36} />
        <path d="M-6,-34 L45,-52 L96,-34 Z" />
      </g>
      <circle cx={bx} cy={by} r={60} fill={`url(#${id("glow")})`} opacity={k} />
      <circle cx={bx} cy={by} r={9} fill={RED} opacity={0.35 + 0.65 * k} />
    </svg>
  );
};

/** MicrowaveDish anchors: the dish face and the receiving tower top (fractions of the 800 x 620 box). */
export const MICROWAVE_DISH = { dish: { x: 262 / 800, y: 300 / 620 }, tower: { x: 670 / 800, y: 250 / 620 } };

/**
 * Beat 8: a drum microwave dish on a rooftop mast, aimed across the night city at a distant tower.
 * beam 0..1 sends pale beam arcs out from the dish until they reach the tower. drift 0..1 slides the haze.
 */
export const MicrowaveDish: React.FC<SceneProps & { beam?: number }> = ({ w, h, drift = 0, beam = 1 }) => {
  const id = useIds("intdish");
  const roof = 470;
  const dx = MICROWAVE_DISH.dish.x * 800;
  const dy = MICROWAVE_DISH.dish.y * 620;
  const tx = MICROWAVE_DISH.tower.x * 800;
  const ty = MICROWAVE_DISH.tower.y * 620;
  const ang = (Math.atan2(ty - dy, tx - dx) * 180) / Math.PI;
  const reach = Math.hypot(tx - dx, ty - dy);
  const arcs = 7;
  const b = clamp01(beam);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D1} />
          <stop offset="1" stopColor={D3} />
        </linearGradient>
        <Blur id={id("b")} sd={12} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={roof} bands={6} maxR={2.6} minR={0.5} color={D0} opacity={0.4} />
      <ellipse cx={500 + drift * 40} cy={420} rx={420} ry={50} fill={D4} opacity={0.35} filter={`url(#${id("b")})`} />
      <CityBlocks seed={831} x0={-20} x1={820} y={430} hMin={20} hMax={90} fill={D2} lit={D4} />
      <g transform={`translate(${tx},${ty + 180})`}>
        <LatticeTower h={176} base={40} whip={0} stroke={2.6} fill={D1} />
      </g>
      {/* beam arcs */}
      <g transform={`translate(${dx + 20},${dy}) rotate(${ang})`} fill="none" stroke={D6} strokeLinecap="round">
        {Array.from({ length: arcs }).map((_, i) => {
          const t = (i + 1) / arcs;
          if (t > b + 1e-6) return null;
          const r = 30 + (reach - 40) * t;
          const half = 0.42 - 0.2 * t;
          return (
            <path
              key={i}
              d={`M${r * Math.cos(-half)},${r * Math.sin(-half)} A${r},${r} 0 0 1 ${r * Math.cos(half)},${r * Math.sin(half)}`}
              strokeWidth={6 - 3 * t}
              opacity={0.9 - 0.45 * t}
            />
          );
        })}
      </g>
      {/* rooftop: parapet, mast and dish, a vent stack */}
      <rect y={roof} width={800} height={620 - roof} fill={D0} />
      <rect y={roof - 8} width={800} height={10} fill={D1} />
      <g fill={D0}>
        <rect x={dx - 38} y={dy + 60} width={14} height={roof - dy - 60} />
        <path d={`M${dx - 76},${roof} L${dx - 31},${dy + 120} L${dx + 14},${roof}`} fill="none" stroke={D0} strokeWidth={6} />
        <rect x={560} y={roof - 50} width={36} height={52} />
        <rect x={552} y={roof - 58} width={52} height={10} />
      </g>
      <g transform={`translate(${dx},${dy}) rotate(${ang})`}>
        <MicrowaveDrum fill={D0} face={D3} />
      </g>
    </svg>
  );
};
