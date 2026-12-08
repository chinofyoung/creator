import React from "react";
import { interpolate, spring } from "remotion";
import { titleFont } from "../../../../kit/fonts";
import { ink } from "../../../../kit/palette";
import { StinkRibbon } from "../../../../kit/figures/StinkProps";

const K = ink.outline;

/**
 * Three stink ribbons rising side by side from (x, y), each on its own phase so they never march in step (the Task 1
 * rule: groups of three, scale >= 0.8). `grow` 0..1 rises them out of the base; `rotate` tips the whole trio about its
 * base (e.g. 70 to send it sideways in through a window). `f` is the beat-local frame.
 *
 * `fade` (px) masks the bottom of the ribbons from transparent at the base to solid `fade` px up, so no pointed root
 * shows (fix round 1: rooted ribbons read as tentacles). `puffs` adds a bubbling khaki puff cluster with stink ticks at
 * the base, so the ribbons visibly come OFF a surface (water, a deck) rather than growing out of it.
 */
export const StinkTrio: React.FC<{
  x: number;
  y: number;
  f: number;
  scale?: number;
  length?: number;
  spread?: number;
  grow?: number;
  rotate?: number;
  seed?: number;
  speed?: number;
  fade?: number;
  puffs?: boolean;
}> = ({ x, y, f, scale = 0.9, length = 260, spread = 62, grow = 1, rotate = 0, seed = 0, speed = 1, fade = 0, puffs = false }) => {
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "");
  if (grow <= 0.01) return null;
  const lens = [0.86, 1, 0.78];
  const mid = `st-m-${uid}`;
  const gid = `st-g-${uid}`;
  const ribbons = lens.map((k, i) => {
    const ph = ((f / 30) * 0.8 * speed + i * 0.33 + seed * 0.17) % 1;
    const sway = Math.sin((f / 30) * 1.6 + i * 2.1 + seed) * 6;
    return (
      <StinkRibbon
        key={i}
        x={x + (i - 1) * spread * scale + sway}
        y={y + (i === 1 ? 0 : 10 * scale)}
        scale={scale}
        phase={ph}
        length={length * k * grow}
      />
    );
  });
  return (
    <g transform={`rotate(${rotate} ${x} ${y})`}>
      {fade > 0 && (
        <defs>
          <linearGradient id={gid} gradientUnits="userSpaceOnUse" x1={x} y1={y + 10 * scale} x2={x} y2={y - fade}>
            <stop offset={0} stopColor="#fff" stopOpacity={0} />
            <stop offset={1} stopColor="#fff" stopOpacity={1} />
          </linearGradient>
          <mask id={mid} maskUnits="userSpaceOnUse" x={x - 600} y={y - 2400} width={1200} height={2500}>
            <rect x={x - 600} y={y - 2400} width={1200} height={2500} fill={`url(#${gid})`} />
          </mask>
        </defs>
      )}
      <g mask={fade > 0 ? `url(#${mid})` : undefined}>{ribbons}</g>
      {puffs && <BasePuffs x={x} y={y} f={f} w={spread * scale * 2.6} grow={grow} seed={seed} />}
    </g>
  );
};

/** A low cluster of outlined khaki puffs bubbling and popping along a surface at (x, y), with stink ticks. */
const BasePuffs: React.FC<{ x: number; y: number; f: number; w: number; grow: number; seed: number }> = ({ x, y, f, w, grow, seed }) => (
  <g opacity={Math.min(1, grow * 1.6)}>
    {[0, 1, 2, 3, 4].map((i) => {
      const t = ((f / 30) * 0.9 + i * 0.23 + seed * 0.31) % 1;
      const px = x + (i / 4 - 0.5) * w + Math.sin(i * 3.1 + seed) * 8;
      const r = (10 + (i % 2) * 6) * (0.5 + 0.7 * Math.sin(t * Math.PI));
      const py = y - 6 - t * 30;
      return <circle key={i} cx={px} cy={py} r={r} fill={i % 2 ? ink.mustard : ink.khaki} stroke={K} strokeWidth={4} opacity={1 - t * t} />;
    })}
    <path
      d={`M${x - w * 0.62},${y - 18} l-16,-10 M${x + w * 0.62},${y - 18} l16,-10 M${x - w * 0.5},${y - 46} l-12,-14 M${x + w * 0.5},${y - 46} l12,-14`}
      stroke={K}
      strokeWidth={5}
      strokeLinecap="round"
    />
  </g>
);

/** Springy 0..1 entrance from a beat-local frame. */
const pop = (f: number, at: number, damping = 11, stiffness = 190) =>
  spring({ frame: f - at, fps: 30, config: { damping, stiffness, mass: 0.7 } });

/** Anton text with the kit TitleCard's brick + outline extrusion. */
const Extruded: React.FC<{ x: number; y: number; size: number; len: number; fill?: string; children: string }> = ({ x, y, size, len, fill = ink.mustard, children }) => {
  const t = (c: string, dx: number, dy: number, sw: number) => (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontFamily={titleFont}
      fontSize={size}
      fill={c}
      stroke={c === fill ? K : c}
      strokeWidth={sw}
      strokeLinejoin="round"
      paintOrder="stroke"
      textLength={len}
      lengthAdjust="spacingAndGlyphs"
      transform={`translate(${dx},${dy})`}
    >
      {children}
    </text>
  );
  return (
    <g>
      {t(ink.brick, size * 0.044, size * 0.047, 10)}
      {t(K, size * 0.022, size * 0.025, 20)}
      {t(fill, 0, 0, 8)}
    </g>
  );
};

/**
 * The hook title: a brick ribbon "LONDON, 1858" slams in from the left, then "THE GREAT" and a giant "STINK" punch in
 * (kit TitleCard look, but on two lines so 15 letters are not crushed into one). Kept inside x 60–930, top y >= 200.
 */
export const HookTitle: React.FC<{ f: number; at: number; y?: number }> = ({ f, at, y = 250 }) => {
  const t = f - at;
  if (t < 0) return null;
  const pr = pop(f, at);
  const p1 = pop(f, at + 6, 9, 160);
  const p2 = pop(f, at + 11, 8, 150);
  const rib = "M70,-46 L920,-60 L902,0 L920,60 L70,46 L88,0Z";
  const sc = (p: number) => interpolate(p, [0, 1], [2.3, 1]);
  return (
    <g transform={`rotate(-2.2 495 ${y + 200})`}>
      <g transform={`translate(${interpolate(pr, [0, 1], [-1100, 0])},${y})`}>
        <path d={rib} fill={K} transform="translate(8,9)" />
        <path d={rib} fill={ink.brick} stroke={K} strokeWidth={7} strokeLinejoin="round" />
        <path d="M120,-36 L870,-46 M120,36 L870,46" stroke={ink.paper} strokeWidth={3} opacity={0.8} />
        <text x={495} y={30} textAnchor="middle" fontFamily={titleFont} fontSize={80} fill={ink.paper} textLength={560} lengthAdjust="spacingAndGlyphs">
          LONDON, 1858
        </text>
      </g>
      {t >= 6 && (
        <g transform={`translate(495 ${y + 150}) scale(${sc(p1)}) translate(-495 ${-(y + 150)})`}>
          <Extruded x={495} y={y + 200} size={170} len={640}>
            THE GREAT
          </Extruded>
        </g>
      )}
      {t >= 11 && (
        <g transform={`translate(495 ${y + 380}) scale(${sc(p2)}) translate(-495 ${-(y + 380)})`}>
          <Extruded x={495} y={y + 480} size={300} len={760} fill={ink.mustard}>
            STINK
          </Extruded>
        </g>
      )}
    </g>
  );
};

/**
 * Beat 4's big card: a paper-edged brick plate reading "THE GREAT / STINK" in paper Anton, thumped on like a rubber
 * stamp (1.35 → 1 with a shake, so even the first frame keeps its type inside x 75–885) at `at`. Centre (x, y); about 760 x 420.
 */
export const StinkCard: React.FC<{ f: number; at: number; x: number; y: number }> = ({ f, at, x, y }) => {
  const t = f - at;
  if (t < 0) return null;
  const p = spring({ frame: t, fps: 30, config: { damping: 12, stiffness: 260, mass: 0.6 } });
  const sc = 1.35 - 0.35 * p;
  const shake = t < 8 ? Math.sin(t * 3.1) * (8 - t) * 0.7 : 0;
  const W = 740;
  const H = 400;
  return (
    <g opacity={Math.min(1, t / 2)} transform={`translate(${x + shake},${y - shake * 0.6}) rotate(-5) scale(${sc})`}>
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={18} fill={K} transform="translate(14,16)" />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={18} fill={ink.brick} stroke={K} strokeWidth={9} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={18} fill="url(#ht-navy)" opacity={0.18} />
      <rect x={-W / 2 + 22} y={-H / 2 + 22} width={W - 44} height={H - 44} rx={10} fill="none" stroke={ink.paper} strokeWidth={6} />
      <text x={0} y={-50} textAnchor="middle" fontFamily={titleFont} fontSize={120} fill={ink.paper} stroke={K} strokeWidth={8} paintOrder="stroke" textLength={520} lengthAdjust="spacingAndGlyphs">
        THE GREAT
      </text>
      <text x={0} y={150} textAnchor="middle" fontFamily={titleFont} fontSize={200} fill={ink.mustard} stroke={K} strokeWidth={10} paintOrder="stroke" textLength={600} lengthAdjust="spacingAndGlyphs">
        STINK
      </text>
    </g>
  );
};

/** Little puffs of cough leaving a mouth at (x, y), drifting `dir`-wards; `t` = frames since the cough. */
export const CoughPuffs: React.FC<{ x: number; y: number; t: number; dir?: 1 | -1; size?: number }> = ({ x, y, t, dir = 1, size = 1 }) => {
  if (t < 0 || t > 26) return null;
  const k = t / 26;
  return (
    <g opacity={1 - k * k}>
      {[0, 1, 2].map((i) => {
        const d = (20 + i * 26) * (0.4 + k) * size;
        return (
          <circle key={i} cx={x + dir * d} cy={y - i * 14 * size - k * 20 * size} r={(9 + i * 4) * size * (0.6 + 0.6 * k)} fill={ink.paper} stroke={K} strokeWidth={4} />
        );
      })}
      <path d={`M${x + dir * 18 * size},${y + 18 * size} l${dir * 22 * size},10 M${x + dir * 14 * size},${y - 26 * size} l${dir * 22 * size},-12`} stroke={K} strokeWidth={5} strokeLinecap="round" />
    </g>
  );
};
