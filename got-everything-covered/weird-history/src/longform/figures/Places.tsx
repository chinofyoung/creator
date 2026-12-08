import React from "react";
import { ink } from "../../kit/palette";
import { titleFont } from "../../kit/fonts";
import { fmt, Limb, ParentScale, Plate, useFigureId } from "../../kit/figures/shared";
import { JungleLayer } from "../../kit/figures/JungleProps";
import { clamp01, rnd, starD, useInk } from "./lfShared";
import { RuinedHut } from "./PlacesProps";
import { SailingShip } from "./Ships";
import { PoyaisFlag } from "./Poyais";

export { RuinedHut, LandOffice, PrintingPress, BondBoard } from "./PlacesProps";
export type { RuinedHutProps, LandOfficeProps, PrintingPressProps, BondBoardProps } from "./PlacesProps";

/**
 * LF01 places. The two Poyais capitals, kept deliberately opposite:
 * - StJosephFantasy: the capital as promised. Warm mustard sky and sunburst, paper-and-brick grandeur, gold trim.
 * - BlackRiverJungle: what was really there. Khaki and navy jungle, swamp water, mangroves, ruined huts, mosquitoes.
 */

// ===================================================================================== StJosephFantasy

export type StJosephFantasyProps = {
  /** Centre of the plaza's front edge. The view is 1800 × 860 at scale 1 (fills 1920×1080 at ≈ 1.1). */
  x: number;
  y: number;
  scale?: number;
  /**
   * 0..4, how much of the city still stands (fractions sink the next piece into the ground). Pieces go in the
   * order of beat 3.4: "No St Joseph" = the town (terraces and the bank) below 4, "No cathedral" below 3,
   * "No opera house" below 2, "No harbour" below 1. The sky, sun and empty plaza stay.
   */
  buildings?: number;
  /** 0..1 loop: sun-ray shimmer, flag and ship sway. */
  shimmer?: number;
};

export const ST_JOSEPH_W = 1800;
export const ST_JOSEPH_H = 860;

const Column: React.FC<{ x: number; y0: number; y1: number; r: number; w: number }> = ({ x, y0, y1, r, w }) => (
  <g>
    <Plate d={`M${x - r},${y0} L${x + r},${y0} L${x + r},${y1} L${x - r},${y1}Z`} fill={ink.paper} w={w * 0.6} off={0} />
    <path d={`M${x - r * 0.3},${y0 - 4} L${x - r * 0.3},${y1 + 4}`} stroke={ink.outline} strokeWidth={w * 0.25} opacity={0.5} />
    <path d={`M${x - r - 4},${y1} L${x + r + 4},${y1} M${x - r - 4},${y0} L${x + r + 4},${y0}`} stroke={ink.outline} strokeWidth={w * 0.6} />
  </g>
);

/** Sinks a building into the ground as v goes 1 → 0. */
const Sink: React.FC<{ v: number; children: React.ReactNode }> = ({ v, children }) =>
  v <= 0 ? null : <g transform={`translate(0,${fmt((1 - v) * 40)}) scale(1,${fmt(v)})`} opacity={fmt(Math.min(1, v * 1.4))}>{children}</g>;

export const StJosephFantasy: React.FC<StJosephFantasyProps> = ({ x, y, scale = 1, buildings = 4, shimmer = 0 }) => {
  const { screen, w, off, lod } = useInk(scale, 0.3);
  const k = ink.outline;
  const hw = ST_JOSEPH_W / 2;
  const H = ST_JOSEPH_H;
  const clip = useFigureId("stj");
  const a = shimmer * Math.PI * 2;
  const vis = (r: number) => clamp01(buildings - (3 - r));
  const rays = Array.from({ length: 24 }, (_, i) => (i / 24) * Math.PI * 2 + a * 0.02);
  const sun = { x: 40, y: -470 };
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <clipPath id={clip}>
          <rect x={-hw} y={-H} width={ST_JOSEPH_W} height={H + 4} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {/* golden sky with a sunburst */}
        <rect x={-hw} y={-H} width={ST_JOSEPH_W} height={H} fill={ink.mustard} />
        {rays.map((r, i) =>
          i % 2 ? null : (
            <path key={i} d={`M${sun.x},${sun.y} L${fmt(sun.x + Math.cos(r) * 1600)},${fmt(sun.y + Math.sin(r) * 1600)} L${fmt(sun.x + Math.cos(r + 0.13) * 1600)},${fmt(sun.y + Math.sin(r + 0.13) * 1600)}Z`} fill={ink.paper} opacity={0.35} />
          ),
        )}
        <rect x={-hw} y={-H} width={ST_JOSEPH_W} height={H} fill="url(#ht-mustard)" opacity={0.35} />
        <circle cx={sun.x} cy={sun.y} r={110} fill={ink.paper} stroke={k} strokeWidth={w} />
        <circle cx={sun.x} cy={sun.y} r={110} fill="url(#ht-mustard)" opacity={0.5} />
        {/* harbour (right): a calm sea on the horizon, tall ships, a lighthouse */}
        <Sink v={vis(3)}>
          <g>
            <rect x={300} y={-300} width={hw - 300} height={52} fill={ink.navy2} stroke={k} strokeWidth={w * 0.7} />
            <rect x={300} y={-300} width={hw - 300} height={52} fill="url(#ht-mustard)" opacity={0.3} />
            <ParentScale.Provider value={screen}>
              <SailingShip x={700} y={-262} scale={0.3} pitch={shimmer} sea={false} />
              <SailingShip x={470} y={-266} scale={0.2} pitch={shimmer + 0.3} sea={false} facing="left" />
            </ParentScale.Provider>
            <Plate d="M800,-250 L816,-520 L856,-520 L872,-250Z" fill={ink.paper} w={w} off={off} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${804 + i * 4},${-310 - i * 76} L${868 - i * 4},${-310 - i * 76}`} stroke={ink.brick} strokeWidth={22} />
            ))}
            <Plate d="M806,-520 L866,-520 L854,-560 L818,-560Z" fill={ink.brick} w={w * 0.8} off={0} />
            <circle cx={836} cy={-540} r={13} fill={ink.paper} opacity={0.9} />
          </g>
        </Sink>
        {/* the town: terraces of fine houses along the horizon */}
        <Sink v={vis(0)}>
          <g>
            {Array.from({ length: 16 }, (_, i) => {
              const tx = -hw + 20 + i * 76;
              if (tx > 280) return null;
              const th = 90 + rnd(i, 41) * 70;
              return (
                <g key={i}>
                  <Plate d={`M${tx},-250 L${tx + 72},-250 L${tx + 72},${fmt(-250 - th)} L${tx},${fmt(-250 - th)}Z`} fill={ink.paper} w={w * 0.7} off={off * 0.5} ht="ht-mustard" htOpacity={0.4} />
                  <Plate d={`M${tx - 4},${fmt(-250 - th)} L${tx + 76},${fmt(-250 - th)} L${tx + 36},${fmt(-280 - th)}Z`} fill={ink.brick} w={w * 0.6} off={0} />
                  {!lod && [0, 1].map((r) => <rect key={r} x={tx + 16} y={fmt(-250 - th + 20 + r * 36)} width={40} height={18} fill={ink.navy2} />)}
                </g>
              );
            })}
          </g>
        </Sink>
        {/* cathedral (centre back): twin towers and a gilt dome */}
        <Sink v={vis(1)}>
          <g transform="translate(40,-250)">
            <Plate d="M-150,0 L150,0 L150,-200 L-150,-200Z" fill={ink.paper} w={w} off={off} ht="ht-mustard" htOpacity={0.3} />
            <Plate d="M-90,-200 Q-90,-330 0,-340 Q90,-330 90,-200Z" fill={ink.mustard} w={w} off={off} ht="ht-khaki" htOpacity={0.35} />
            <Plate d="M-14,-336 L14,-336 L8,-380 L-8,-380Z" fill={ink.paper} w={w * 0.6} off={0} />
            <path d="M0,-380 L0,-414 M-12,-402 L12,-402" stroke={k} strokeWidth={w * 0.8} />
            {[-1, 1].map((sd) => (
              <g key={sd}>
                <Plate d={`M${sd * 110 - 40},0 L${sd * 110 + 40},0 L${sd * 110 + 40},-320 L${sd * 110 - 40},-320Z`} fill={ink.paper} w={w} off={off} ht="ht-mustard" htOpacity={0.3} />
                <Plate d={`M${sd * 110 - 46},-320 L${sd * 110 + 46},-320 L${sd * 110},-400Z`} fill={ink.brick} w={w} off={off * 0.5} />
                <path d={`M${sd * 110 - 14},-240 Q${sd * 110},-270 ${sd * 110 + 14},-240 L${sd * 110 + 14},-200 L${sd * 110 - 14},-200Z`} fill={ink.navy2} stroke={k} strokeWidth={w * 0.4} />
              </g>
            ))}
            <path d="M-40,0 L-40,-90 Q0,-130 40,-90 L40,0Z" fill={ink.brick} stroke={k} strokeWidth={w * 0.6} />
            <circle cx={0} cy={-150} r={22} fill={ink.mustard} stroke={k} strokeWidth={w * 0.5} />
          </g>
        </Sink>
        {/* boulevard and plaza */}
        <Plate d={`M${-hw},-250 L${hw},-250 L${hw},0 L${-hw},0Z`} fill={ink.paper} w={w} off={0} ht="ht-mustard" htOpacity={0.45} />
        <path d="M-60,-250 L-360,0 M140,-250 L440,0" stroke={k} strokeWidth={w * 0.6} />
        {!lod && [-210, -150, -90].map((ly, i) => <path key={ly} d={`M${-60 - (ly + 250) * 1.2},${ly} L${140 + (ly + 250) * 1.2},${ly}`} stroke={k} strokeWidth={w * 0.3} opacity={0.3 + i * 0.05} />)}
        {/* avenue of round trees and lamps */}
        {[0, 1, 2, 3].map((i) => {
          const t = i / 3;
          const sx = 1 - t * 0.55;
          const lx = -60 - (1 - t) * 260 - 60;
          const rx = 140 + (1 - t) * 260 + 60;
          const by = -250 + (1 - t) * 230;
          return (
            <g key={i}>
              {[lx, rx].map((tx) => (
                <g key={tx} transform={`translate(${fmt(tx)},${fmt(by)}) scale(${fmt(sx)})`}>
                  <Limb d="M0,0 L0,-70" width={10} color={ink.khaki} w={w * 0.6} off={0} />
                  <Plate d="M-40,-70 Q-46,-130 0,-134 Q46,-130 40,-70 Q0,-56 -40,-70Z" fill={ink.khaki} w={w * 0.8} off={off * 0.4} ht="ht-mustard" htOpacity={0.5} />
                </g>
              ))}
            </g>
          );
        })}
        {/* opera house (left): arcade, statues, a dome */}
        <Sink v={vis(2)}>
          <g transform="translate(-560,-120)">
            <Plate d="M-230,0 L230,0 L230,-260 L-230,-260Z" fill={ink.paper} w={w} off={off} ht="ht-mustard" htOpacity={0.3} />
            <Plate d="M-120,-260 Q-120,-380 0,-388 Q120,-380 120,-260Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.35} />
            <path d="M-110,-300 Q0,-350 110,-300" stroke={ink.mustard} strokeWidth={6} fill="none" />
            {[-160, -80, 0, 80, 160].map((ax) => (
              <path key={ax} d={`M${ax - 28},0 L${ax - 28},-110 Q${ax},-150 ${ax + 28},-110 L${ax + 28},0Z`} fill={ink.navy2} stroke={k} strokeWidth={w * 0.5} />
            ))}
            <Plate d="M-240,-170 L240,-170 L240,-196 L-240,-196Z" fill={ink.mustard} w={w * 0.7} off={0} />
            <text x={0} y={-176} textAnchor="middle" fontFamily={titleFont} fontSize={22} letterSpacing={8} fill={ink.navy}>
              OPERA
            </text>
            {[-200, 200].map((sx) => (
              <g key={sx}>
                <path d={`M${sx - 10},-260 L${sx - 10},-296 Q${sx},-316 ${sx + 10},-296 L${sx + 10},-260Z`} fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} />
                <circle cx={sx} cy={-318} r={8} fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} />
              </g>
            ))}
          </g>
        </Sink>
        {/* bank (right front, part of the town): a colonnaded temple with a pediment and the Poyais flag */}
        <Sink v={vis(0)}>
          <g transform="translate(560,-90)">
            <Plate d="M-210,0 L210,0 L210,-30 L-210,-30Z" fill={ink.paper} w={w} off={0} ht="ht-mustard" htOpacity={0.4} />
            <Plate d="M-190,-30 L190,-30 L190,-220 L-190,-220Z" fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
            {[-150, -90, -30, 30, 90, 150].map((cx) => (
              <Column key={cx} x={cx} y0={-36} y1={-214} r={13} w={w} />
            ))}
            <Plate d="M-210,-220 L210,-220 L210,-250 L-210,-250Z" fill={ink.paper} w={w * 0.8} off={0} />
            <Plate d="M-220,-250 L220,-250 L0,-340Z" fill={ink.paper} w={w} off={off} ht="ht-mustard" htOpacity={0.35} />
            <g transform="translate(0,-285)">
              <path d={starD(18)} fill={ink.mustard} stroke={k} strokeWidth={w * 0.4} strokeLinejoin="round" />
            </g>
            <text x={0} y={-228} textAnchor="middle" fontFamily={titleFont} fontSize={22} letterSpacing={6} fill={ink.navy}>
              BANK OF POYAIS
            </text>
            <ParentScale.Provider value={screen}>
              <PoyaisFlag x={4} y={-336} scale={0.36} wave={shimmer} />
            </ParentScale.Provider>
          </g>
        </Sink>
        {/* bunting across the foreground */}
        {!lod && (
          <g>
            <path d={`M${-hw},-40 Q-450,${fmt(10 + Math.sin(a) * 4)} 0,-30 Q450,${fmt(10 + Math.sin(a + 1) * 4)} ${hw},-40`} stroke={k} strokeWidth={w * 0.4} fill="none" />
            {Array.from({ length: 18 }, (_, i) => {
              const u = (i + 0.5) / 18;
              const bx = -hw + u * ST_JOSEPH_W;
              const half = u < 0.5 ? u * 2 : (u - 0.5) * 2;
              const by = -40 + Math.sin(half * Math.PI) * 32;
              return <path key={i} d={`M${fmt(bx - 18)},${fmt(by)} L${fmt(bx + 18)},${fmt(by)} L${fmt(bx)},${fmt(by + 34)}Z`} fill={i % 2 ? ink.brick : ink.navy} stroke={k} strokeWidth={w * 0.35} />;
            })}
          </g>
        )}
      </g>
      <rect x={-hw} y={-H} width={ST_JOSEPH_W} height={H} fill="none" stroke={k} strokeWidth={w} />
    </g>
  );
};

// ===================================================================================== BlackRiverJungle

export type BlackRiverJungleProps = {
  /** The scene's size in px; drawn from (0,0) top-left. Typically 1920 × 1080. */
  width: number;
  height: number;
  /** Low sun over the sea, brick-and-mustard sky (beat 4.11). */
  sunset?: boolean;
  /** Rainy season: dark navy wash and rain sheets (beat 3.7). */
  rain?: boolean;
  /** Parallax pan in px: far layers move 0.25×, the river 0.5×, the near mangroves 1×. */
  pan?: number;
  /** 0..1 loop: leaves sway, mosquitoes buzz, rain falls, water ripples. Use (frame / 90) % 1. */
  t?: number;
  /** Ruined huts on the bank. Default true. */
  huts?: boolean;
  /** Mosquitoes in the air. Default true (hidden in rain). */
  mosquitoes?: boolean;
};

/**
 * The real Black River coast: the open sea on the horizon, the river mouth running back to it between a muddy beach
 * (with the ruined huts, in front of a jungle wall) and a jungle bank, swamp water and mangrove roots in front.
 */
export const BlackRiverJungle: React.FC<BlackRiverJungleProps> = ({ width, height, sunset = false, rain = false, pan = 0, t = 0, huts = true, mosquitoes = true }) => {
  const W = width;
  const H = height;
  const k = ink.outline;
  const a = t * Math.PI * 2;
  const hz = H * 0.4; // horizon
  const far = -pan * 0.25;
  const mid = -pan * 0.5;
  const near = -pan;
  const s = H / 1080; // layer scale for the jungle bands
  const beach = `M${-W * 0.4},${H * 0.55} Q${W * 0.15},${H * 0.53} ${W * 0.42},${H * 0.6} Q${W * 0.5},${H * 0.68} ${W * 0.4},${H * 0.82} Q${W * 0.34},${H * 0.94} ${W * 0.36},${H + 20} L${-W * 0.4},${H + 20}Z`;
  const bank = `M${W * 0.66},${H * 0.5} Q${W * 0.62},${H * 0.62} ${W * 0.7},${H * 0.74} Q${W * 0.78},${H * 0.88} ${W * 0.74},${H + 20} L${W * 1.5},${H + 20} L${W * 1.5},${H * 0.5}Z`;
  return (
    <g>
      {/* sky */}
      <rect x={0} y={0} width={W} height={hz} fill={sunset ? ink.brick : ink.paper} />
      <rect x={0} y={0} width={W} height={hz} fill={sunset ? "url(#ht-mustard)" : "url(#ht-khaki)"} opacity={sunset ? 0.6 : 0.3} />
      {sunset && <rect x={0} y={hz * 0.6} width={W} height={hz * 0.4} fill={ink.mustard} />}
      {sunset && <circle cx={W * 0.52 + far} cy={hz} r={H * 0.1} fill={ink.mustard} stroke={k} strokeWidth={6} />}
      {sunset && <circle cx={W * 0.52 + far} cy={hz} r={H * 0.1} fill="url(#ht-brick)" opacity={0.35} />}
      {/* the sea and all the water */}
      <rect x={0} y={hz} width={W} height={H - hz} fill={ink.navy} />
      <rect x={0} y={hz} width={W} height={H - hz} fill="url(#ht-navy)" opacity={0.55} />
      {sunset && (
        <g stroke={ink.mustard} strokeWidth={6} strokeLinecap="round">
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${fmt(W * 0.52 + far - 90 + i * 24)},${fmt(hz + 16 + i * 22)} l${fmt(180 - i * 48)},0`} />
          ))}
        </g>
      )}
      <path d={`M0,${hz} L${W},${hz}`} stroke={k} strokeWidth={6} />
      {/* far headland jungle (khaki) on the right */}
      <g transform={`translate(${fmt(far)},0)`}>
        <JungleLayer x={W * 0.92} y={hz + 26 * s} width={W * 0.9} depth={1} sway={t} scale={0.62 * s} seed={3} />
      </g>
      {/* mid: the jungle bank (right) and the muddy beach with its jungle wall and ruined huts (left) */}
      <g transform={`translate(${fmt(mid)},0)`}>
        <JungleLayer x={W * 1.02} y={H * 0.56} width={W * 0.8} depth={0.5} sway={t} scale={0.82 * s} seed={7} />
        <path d={bank} fill={ink.khaki} stroke={k} strokeWidth={6} />
        <path d={bank} fill="url(#ht-navy)" opacity={0.5} />
        <JungleLayer x={W * 0.08} y={H * 0.57} width={W * 0.72} depth={0.5} sway={t} scale={0.95 * s} seed={9} />
        <path d={beach} fill={ink.khaki} stroke={k} strokeWidth={6} />
        <path d={beach} fill="url(#ht-navy)" opacity={0.35} />
        {/* swamp pools in the mud */}
        {[
          [0.14, 0.86, 120, 22],
          [0.31, 0.79, 80, 14],
          [0.05, 0.64, 60, 10],
        ].map(([px, py, rx, ry], i) => (
          <g key={i}>
            <path d={`M${fmt(W * px - rx)},${fmt(H * py)} Q${fmt(W * px)},${fmt(H * py - ry)} ${fmt(W * px + rx)},${fmt(H * py)} Q${fmt(W * px)},${fmt(H * py + ry)} ${fmt(W * px - rx)},${fmt(H * py)}Z`} fill={ink.navy} stroke={k} strokeWidth={5} />
            <path d={`M${fmt(W * px - rx * 0.5)},${fmt(H * py)} l${fmt(rx * 0.6)},0`} stroke={ink.paper} strokeWidth={3} opacity={0.45} strokeLinecap="round" />
          </g>
        ))}
        {/* river ripples running back to the sea */}
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${fmt(W * (0.5 + (i % 2) * 0.06) + Math.sin(a + i) * 10)},${fmt(H * (0.58 + i * 0.08))} l${fmt(40 + i * 18)},0`} stroke={ink.paper} strokeWidth={4} opacity={0.45} strokeLinecap="round" />
        ))}
        {huts && (
          <ParentScale.Provider value={1}>
            <RuinedHut x={W * 0.27} y={H * 0.66} scale={0.62 * s} sway={t} />
            <RuinedHut x={W * 0.08} y={H * 0.72} scale={0.5 * s} sway={t + 0.3} />
          </ParentScale.Provider>
        )}
      </g>
      {/* near: mangrove roots arching into the swamp at the right, reeds at the left, foreground leaves */}
      <g transform={`translate(${fmt(near)},0)`}>
        {[0.8, 0.9, 1.0].map((mxu, i) => {
          const mx = W * mxu + rnd(i, 4) * 40;
          const top = H * (0.7 + rnd(i, 5) * 0.05);
          const roots = [-90, -50, -14, 26, 64, 100];
          return (
            <g key={i}>
              {roots.map((dx, j) => (
                <path key={dx} d={`M${fmt(mx + dx * 0.15)},${fmt(top)} Q${fmt(mx + dx * 0.7)},${fmt(top - 10 + j * 3)} ${fmt(mx + dx)},${fmt(H * 0.98)}`} stroke={k} strokeWidth={15 * s} fill="none" strokeLinecap="round" />
              ))}
              {roots.map((dx, j) => (
                <path key={`c${dx}`} d={`M${fmt(mx + dx * 0.15)},${fmt(top)} Q${fmt(mx + dx * 0.7)},${fmt(top - 10 + j * 3)} ${fmt(mx + dx)},${fmt(H * 0.98)}`} stroke={ink.khaki} strokeWidth={7 * s} fill="none" strokeLinecap="round" />
              ))}
            </g>
          );
        })}
        <JungleLayer x={W * 0.92} y={H * 0.76} width={W * 0.42} depth={0} sway={t} scale={0.7 * s} seed={13} />
        {Array.from({ length: 9 }, (_, i) => {
          const gx = W * (0.02 + i * 0.045);
          const gy = H * (0.97 - (i % 3) * 0.015);
          return <path key={i} d={`M${fmt(gx - 16)},${fmt(gy)} L${fmt(gx - 8)},${fmt(gy - 46 * s)} L${fmt(gx)},${fmt(gy)} L${fmt(gx + 8)},${fmt(gy - 58 * s)} L${fmt(gx + 12)},${fmt(gy)} L${fmt(gx + 22)},${fmt(gy - 36 * s)} L${fmt(gx + 24)},${fmt(gy)}Z`} fill={ink.navy} stroke={k} strokeWidth={4} strokeLinejoin="round" />;
        })}
      </g>
      {/* mosquitoes */}
      {mosquitoes && !rain &&
        Array.from({ length: 14 }, (_, i) => {
          const mx = W * (0.1 + rnd(i, 21) * 0.8) + Math.sin(a * 3 + i) * 14;
          const my = H * (0.25 + rnd(i, 22) * 0.4) + Math.cos(a * 4 + i * 2) * 10;
          return (
            <g key={i} transform={`translate(${fmt(mx)},${fmt(my)}) scale(${fmt(s * 2.2)})`}>
              <path d="M-3,-2 Q-10,-12 -2,-10Z M3,-2 Q10,-12 2,-10Z" fill={ink.paper} stroke={k} strokeWidth={1.4} />
              <path d="M-6,0 L6,0" stroke={k} strokeWidth={3} strokeLinecap="round" />
              <path d="M6,0 L11,2" stroke={k} strokeWidth={1.2} />
            </g>
          );
        })}
      {/* rainy season */}
      {rain && (
        <g>
          <rect x={0} y={0} width={W} height={H} fill={ink.navy} opacity={0.45} />
          <rect x={0} y={0} width={W} height={H} fill="url(#ht-navy)" opacity={0.35} />
          {Array.from({ length: 90 }, (_, i) => {
            const rx = rnd(i, 31) * W * 1.2 - W * 0.1;
            const ry = ((rnd(i, 32) + t * 3) % 1) * (H + 120) - 120;
            return <path key={i} d={`M${fmt(rx)},${fmt(ry)} l-18,70`} stroke={ink.paper} strokeWidth={3} opacity={0.55} strokeLinecap="round" />;
          })}
        </g>
      )}
    </g>
  );
};
