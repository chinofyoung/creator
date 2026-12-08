import React from "react";
import { Easing, interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Emu } from "../../../kit/figures/Emu";
import { Soldier } from "../../../kit/figures/Soldier";
import { BeatProps, sfxLocal } from "../timeline";
import { Dust, enter, Layer, PushIn, rng, SkyDefs, SpeedLines } from "./parts/Backdrop";

const C: [number, number] = [475, 820]; // flock centre on the map

/** Map-like field: paddock patches, fence lines, contour rings. */
const MapField: React.FC = () => {
  const r = rng(55);
  const patches = [];
  const cols = [ink.mustard, ink.khaki, ink.mustard, ink.paper];
  for (let gy = 0; gy < 6; gy++) {
    for (let gx = 0; gx < 4; gx++) {
      const x = -40 + gx * 290 + (r() - 0.5) * 40;
      const y = 120 + gy * 300 + (r() - 0.5) * 40;
      const fill = cols[Math.floor(r() * cols.length)];
      const d = `M${x},${y} L${x + 280 + r() * 20},${y + (r() - 0.5) * 30} L${x + 290},${y + 290} L${x - 10 + r() * 20},${y + 280}Z`;
      patches.push(
        <g key={`${gx}-${gy}`}>
          <path d={d} fill={fill} opacity={fill === ink.paper ? 0.6 : 0.75} />
          {fill !== ink.paper && <path d={d} fill={r() > 0.5 ? "url(#ht-brick)" : "url(#ht-navy)"} opacity={0.22} />}
          {/* crop rows */}
          {fill === ink.mustard && (
            <path
              d={Array.from({ length: 7 }, (_, k) => `M${x + 20},${y + 30 + k * 36} L${x + 260},${y + 24 + k * 36}`).join(" ")}
              stroke={ink.brick}
              strokeWidth={3}
              opacity={0.45}
            />
          )}
          <path d={d} fill="none" stroke={ink.outline} strokeWidth={3} strokeDasharray="14 9" opacity={0.6} />
        </g>,
      );
    }
  }
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={ink.paper} />
      {patches}
      {[160, 300, 460].map((rr, i) => (
        <circle key={i} cx={C[0]} cy={C[1]} r={rr} fill="none" stroke={ink.navy} strokeWidth={3} opacity={0.35} strokeDasharray={i === 2 ? "4 10" : undefined} />
      ))}
    </g>
  );
};

/** A small compass rose. */
const Compass: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={52} fill={ink.paper} stroke={ink.outline} strokeWidth={5} />
    <path d="M0,-46 L12,0 L0,46 L-12,0Z" fill={ink.navy} stroke={ink.outline} strokeWidth={3} />
    <path d="M0,-46 L12,0 L-12,0Z" fill={ink.brick} />
    <path d="M-46,0 L0,-9 L46,0 L0,9Z" fill={ink.outline} opacity={0.75} />
    <text y={-62} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={26} fill={ink.outline}>
      N
    </text>
  </g>
);

type Group = { ang: number; dist: number; n: number; seed: number };
/** Directions the flock splits into (deg, 0 = right, + = down on screen). */
const GROUPS: Group[] = [
  { ang: -150, dist: 400, n: 3, seed: 1 },
  { ang: -70, dist: 360, n: 2, seed: 2 },
  { ang: -35, dist: 380, n: 3, seed: 3 },
  { ang: 10, dist: 380, n: 2, seed: 4 },
  { ang: 60, dist: 420, n: 3, seed: 5 },
  { ang: 120, dist: 400, n: 2, seed: 6 },
  { ang: 175, dist: 400, n: 3, seed: 7 },
];
const GROUP_OFFSETS: [number, number][] = [
  [0, 0],
  [-46, -26],
  [-38, 30],
];

/**
 * Beat 5: a campaign-map field seen from above. The flock bursts into small groups
 * racing outward along dashed arrows, with speed lines; the soldier in the middle spins.
 */
export const Beat05Scatter: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const burst = sfxLocal(5, "whoosh", 15);
  const pTag = enter(f, 0, 12, 140);
  const DASH = 120;
  const prog = interpolate(f, [burst, burst + DASH], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const drift = Math.max(0, f - burst - DASH) * 0.4; // keep creeping outward after the dash
  const cycle = (f / 10) % 1;
  // pre-burst: the soldier tiptoes up from below toward the tight flock
  const soldierY = interpolate(f, [0, burst], [1180, 1040], { extrapolateRight: "clamp" });
  const spinning = f >= burst + 4;
  const spinFlip = Math.floor(f / 5) % 2 === 0 ? "right" : "left";
  const arrowsDraw = interpolate(f, [burst, burst + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const emus: { x: number; y: number; dir: number; ux: number; uy: number; moving: boolean; key: string }[] = [];
  GROUPS.forEach((g, gi) => {
    const a = (g.ang * Math.PI) / 180;
    const d = prog * g.dist + drift * (g.dist / 400);
    const gx = C[0] + Math.cos(a) * d;
    const gy = C[1] + Math.sin(a) * d * 0.95;
    const r = rng(g.seed);
    for (let k = 0; k < g.n; k++) {
      // before the burst everyone is huddled in one big flock
      const hx = C[0] + Math.cos(a) * 70 + (r() - 0.5) * 60;
      const hy = C[1] + Math.sin(a) * 50 + (r() - 0.5) * 30;
      const ox = GROUP_OFFSETS[k][0] * (Math.cos(a) >= 0 ? 1 : -1);
      const oy = GROUP_OFFSETS[k][1];
      const blend = Math.min(1, prog / 0.25);
      const x = hx + (gx + ox - hx) * blend;
      const y = hy + (gy + oy - hy) * blend;
      emus.push({ x, y, dir: Math.cos(a) >= 0 ? 1 : -1, ux: Math.cos(a), uy: Math.sin(a), moving: prog > 0, key: `${gi}-${k}` });
    }
  });
  emus.sort((p, q) => p.y - q.y);

  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[C[0], C[1]]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <MapField />
          {/* dashed campaign arrows */}
          {GROUPS.map((g, i) => {
            const a = (g.ang * Math.PI) / 180;
            const len = (g.dist + 40) * arrowsDraw;
            if (len < 10) return null;
            const x1 = C[0] + Math.cos(a) * 90;
            const y1 = C[1] + Math.sin(a) * 90 * 0.95;
            const x2 = C[0] + Math.cos(a) * (90 + len);
            const y2 = C[1] + Math.sin(a) * (90 + len) * 0.95;
            const hx = Math.cos(a);
            const hy = Math.sin(a);
            const head = `M${x2 + hx * 26},${y2 + hy * 26} L${x2 - hy * 18},${y2 + hx * 18} L${x2 + hy * 18},${y2 - hx * 18}Z`;
            return (
              <g key={i}>
                <path d={`M${x1},${y1} L${x2},${y2}`} stroke={ink.brick} strokeWidth={9} strokeDasharray="22 14" strokeLinecap="round" />
                <path d={head} fill={ink.brick} stroke={ink.outline} strokeWidth={4} strokeLinejoin="round" />
              </g>
            );
          })}
          {/* the soldier's starting X on the map */}
          <path d={`M${C[0] - 22},${C[1] - 22} l44,44 M${C[0] + 22},${C[1] - 22} l-44,44`} stroke={ink.navy} strokeWidth={10} strokeLinecap="round" opacity={0.7} />
          {emus.map((e) => (
            <g key={e.key}>
              {e.moving && prog < 0.98 && <SpeedLines x={e.x - e.ux * 40} y={e.y - 45 - e.uy * 30} dx={e.ux} dy={e.uy} len={70} spread={26} n={3} w={4} />}
              {e.moving && prog > 0.05 && prog < 0.9 && <Dust x={e.x - e.dir * 40} y={e.y} r={12} opacity={0.85} />}
              <Emu x={e.x} y={e.y} scale={0.3} facing={e.dir > 0 ? "right" : "left"} pose="run" expression="smug" cycle={(cycle + (e.key.length % 3) * 0.3) % 1} />
            </g>
          ))}
          <g transform={spinning ? `rotate(${Math.sin(f / 3) * 8} ${C[0]} ${soldierY - 120})` : undefined}>
            <Soldier
              x={C[0]}
              y={soldierY}
              scale={0.62}
              facing={spinning ? spinFlip : "right"}
              pose={spinning ? "spin" : "stand"}
              expression={spinning ? "shocked" : "gritted"}
              hat="slouch"
            />
          </g>
          <Compass x={850} y={290} />
        </Layer>
      </PushIn>
      {/* map legend plate */}
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 200,
          transform: `translateX(${interpolate(pTag, [0, 1], [-500, 0])}px) rotate(-2deg)`,
          background: ink.navy,
          border: `6px solid ${ink.outline}`,
          boxShadow: `9px 10px 0 ${ink.outline}`,
          padding: "10px 26px 12px",
          color: ink.paper,
          fontFamily: titleFont,
          fontSize: 58,
          letterSpacing: 2,
          lineHeight: 1,
        }}
      >
        EMU MOVEMENTS
      </div>
    </Paper>
  );
};
