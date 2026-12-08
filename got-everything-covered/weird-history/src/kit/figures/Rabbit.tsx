import React from "react";
import { ink } from "../palette";
import { ell, fmt, offFor, Plate, strokeFor, useScreenScale } from "./shared";
import { dirOf, Facing } from "./napoleonic";

/**
 * Ep 6: a rabbit, side view, facing +x. Long ears, a round paper cotton tail, a long hind foot.
 * Scale 1 = about 110 px tall sitting (ear tips), about 100 px nose-to-tail. Built to read down to 0.2.
 * Rabbits are never harmed: no pose here falls, flinches or gets hit.
 */

export type RabbitPose = "sit" | "hop" | "run" | "climb" | "smug";
export type RabbitTint = "khaki" | "paper";

export type RabbitProps = {
  /** Ground point under the rabbit's middle (for "climb": the hind feet, on whatever it climbs). */
  x: number;
  y: number;
  scale?: number;
  facing?: Facing;
  pose?: RabbitPose;
  /** 0..1 loop phase. hop/run: one full hop (take-off → air → landing), e.g. hop (f/14)%1, run (f/10)%1. sit/smug: ear twitch. climb: paw reach. */
  phase?: number;
  tint?: RabbitTint;
  /** Swarm mode: single-path shapes (no off-register plate), no whiskers. Used by RabbitSwarm. */
  lite?: boolean;
};

const ear = (len: number, wid: number) => `M${-wid},0 Q${-wid * 1.5},${-len * 0.6} 0,${-len} Q${wid * 1.5},${-len * 0.6} ${wid},0Z`;

type Geo = {
  /** whole-body rotation (deg, about the body centre) */
  rot: number;
  lift: number;
  bodyRx: number;
  bodyRy: number;
  headX: number;
  headY: number;
  earDeg: number;
  earLen: number;
  hindFoot: [number, number, number]; // x, y, rotation
  frontPaw: [number, number];
  shadow: boolean;
};

/** Pose → geometry, all in rabbit-local units (facing right, ground at y = 0, body centre near (0,-30)). */
const geometry = (pose: RabbitPose, phase: number): Geo => {
  const p = ((phase % 1) + 1) % 1;
  if (pose === "hop" || pose === "run") {
    const run = pose === "run";
    const s = Math.sin(Math.PI * p); // 0 on the ground, 1 at the top of the hop
    const k = run ? 0.6 : 1;
    return {
      rot: (run ? -12 : -20) * (1 - 2 * p),
      lift: s * (run ? 22 : 38),
      bodyRx: 34 + (run ? 16 : 10) * s,
      bodyRy: 27 - (run ? 7 : 5) * s,
      headX: 30 + (run ? 12 : 8) * s,
      headY: -48 + (run ? 8 : 4) * s,
      earDeg: run ? -62 : -18 - 20 * s * k,
      earLen: 44,
      hindFoot: [-20 - (run ? 26 : 20) * s, -4 - 8 * s, (run ? 34 : 28) * s],
      frontPaw: [24 + (run ? 26 : 16) * s, -4 - 10 * s],
      shadow: true,
    };
  }
  if (pose === "climb") {
    const r = Math.sin(Math.PI * 2 * p);
    return {
      rot: 0,
      lift: 0,
      bodyRx: 40,
      bodyRy: 24,
      headX: 38,
      headY: -40,
      earDeg: 40 + r * 6,
      earLen: 44,
      hindFoot: [-18, -4, 60],
      frontPaw: [48 + r * 6, -22 - r * 4],
      shadow: false,
    };
  }
  // sit / smug: a loaf with the head up
  const tw = Math.sin(Math.PI * 2 * p) * (pose === "smug" ? 2 : 5);
  return {
    rot: 0,
    lift: 0,
    bodyRx: pose === "smug" ? 34 : 33,
    bodyRy: pose === "smug" ? 30 : 28,
    headX: pose === "smug" ? 24 : 26,
    headY: pose === "smug" ? -64 : -58,
    earDeg: (pose === "smug" ? -26 : -10) + tw,
    earLen: pose === "smug" ? 40 : 46,
    hindFoot: [-6, -4, 0],
    frontPaw: [22, -5],
    shadow: true,
  };
};

export const Rabbit: React.FC<RabbitProps> = ({ x, y, scale = 1, facing = "right", pose = "sit", phase = 0, tint = "khaki", lite }) => {
  const screen = useScreenScale(scale);
  const w = lite ? Math.max(1.5, 3.8 * Math.sqrt(screen)) / Math.abs(scale) : strokeFor(screen, Math.abs(scale));
  const off = lite ? 0 : offFor(screen, Math.abs(scale));
  const lod = lite || screen < 0.4;
  const dir = dirOf(facing);
  const g = geometry(pose, phase);
  const fur = tint === "khaki" ? ink.khaki : ink.paper;
  const furHt = tint === "khaki" ? "ht-khaki" : undefined;
  const k = ink.outline;

  // one shape: a plate (hero) or a single filled+stroked path (swarm)
  const sh = (d: string, fill: string, ww = 1, ht?: string, htO = 0.5) =>
    lite ? (
      <path d={d} fill={fill} stroke={k} strokeWidth={w * ww} strokeLinejoin="round" />
    ) : (
      <Plate d={d} fill={fill} w={w * ww} off={off} ht={ht} htOpacity={htO} />
    );

  const cx = 0;
  const cy = -30;
  const earBase: [number, number] = [g.headX - 6, g.headY - 10];
  const smug = pose === "smug";
  const climb = pose === "climb";

  const body = (
    <g>
      {/* far ear (darker), hind foot, body + haunch, tail, head, near ear */}
      <g transform={`translate(${fmt(earBase[0] - 7)},${fmt(earBase[1] + 2)}) rotate(${fmt(g.earDeg - 14)})`}>
        {sh(ear(g.earLen * 0.94, lite ? 9 : 7), fur, 0.9)}
        <path d={ear(g.earLen * 0.94, lite ? 9 : 7)} fill={k} opacity={0.28} />
      </g>
      <g transform={`translate(${fmt(g.hindFoot[0])},${fmt(g.hindFoot[1])}) rotate(${fmt(g.hindFoot[2])})`}>{sh(ell(0, 0, 21, 6), fur, 0.85)}</g>
      {sh(ell(cx, cy, g.bodyRx, g.bodyRy), fur, 1, furHt, 0.35)}
      {/* haunch line */}
      {!lod && <path d={`M${fmt(-g.bodyRx * 0.55)},${fmt(cy + g.bodyRy * 0.6)} Q${fmt(-g.bodyRx * 0.1)},${fmt(cy - g.bodyRy * 0.4)} ${fmt(g.bodyRx * 0.15)},${fmt(cy + g.bodyRy * 0.85)}`} stroke={k} strokeWidth={w * 0.45} fill="none" strokeLinecap="round" />}
      {/* cotton tail: always paper */}
      {sh(ell(-g.bodyRx - 2, cy - 4, 11, 11), ink.paper, 0.9)}
      {/* front paw */}
      {sh(ell(g.frontPaw[0], g.frontPaw[1], 8, 5.5), fur, 0.8)}
      {/* head */}
      {sh(ell(g.headX, g.headY, 19, 16.5), fur, 1, furHt, 0.3)}
      {/* near ear with a pink (brick, low opacity) inside */}
      <g transform={`translate(${fmt(earBase[0])},${fmt(earBase[1])}) rotate(${fmt(g.earDeg)})`}>
        {sh(ear(g.earLen, lite ? 10 : 8), fur, 1)}
        <path d={ear(g.earLen * 0.72, 4)} transform={`translate(0,${fmt(-g.earLen * 0.1)})`} fill={ink.brick} opacity={0.38} />
      </g>
      {/* face: eye, nose, mouth, whiskers */}
      {smug ? (
        <>
          <path d={`M${fmt(g.headX + 1)},${fmt(g.headY - 2)} Q${fmt(g.headX + 7)},${fmt(g.headY - 6)} ${fmt(g.headX + 12)},${fmt(g.headY - 2)}`} stroke={k} strokeWidth={w * 0.8} fill="none" strokeLinecap="round" />
          <path d={`M${fmt(g.headX + 1)},${fmt(g.headY - 1)} L${fmt(g.headX + 12)},${fmt(g.headY - 1)}`} stroke={k} strokeWidth={w * 0.5} strokeLinecap="round" />
          <path d={`M${fmt(g.headX + 8)},${fmt(g.headY + 9)} Q${fmt(g.headX + 13)},${fmt(g.headY + 12)} ${fmt(g.headX + 17)},${fmt(g.headY + 6)}`} stroke={k} strokeWidth={w * 0.55} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx={fmt(g.headX + 7)} cy={fmt(g.headY - 3)} r={lod ? 4 : 3.6} fill={k} />
          {!lod && <circle cx={fmt(g.headX + 8.2)} cy={fmt(g.headY - 4.4)} r={1.2} fill={ink.paper} />}
        </>
      )}
      <circle cx={fmt(g.headX + 18)} cy={fmt(g.headY + 2)} r={lod ? 3.4 : 3} fill={ink.brick} stroke={k} strokeWidth={w * 0.3} />
      {!lod && (
        <path
          d={`M${fmt(g.headX + 14)},${fmt(g.headY + 5)} L${fmt(g.headX + 32)},${fmt(g.headY + 1)} M${fmt(g.headX + 14)},${fmt(g.headY + 7)} L${fmt(g.headX + 31)},${fmt(g.headY + 9)}`}
          stroke={k}
          strokeWidth={w * 0.3}
          strokeLinecap="round"
          opacity={0.75}
        />
      )}
    </g>
  );

  return (
    <g transform={`translate(${x},${y}) scale(${scale * dir},${scale})`}>
      {g.shadow && !lite && <path d={ell(0, 0, Math.max(14, 36 - g.lift * 0.5), 5)} fill={k} opacity={0.18} />}
      {pose === "run" && !lod && (
        <path d={`M-62,${fmt(-38 - g.lift)} L-84,${fmt(-38 - g.lift)} M-60,${fmt(-24 - g.lift)} L-90,${fmt(-24 - g.lift)}`} stroke={k} strokeWidth={w * 0.6} strokeLinecap="round" />
      )}
      {climb ? (
        // nose to the sky, hind feet planted: the whole body tipped up about the feet
        <g transform="translate(0,-18) rotate(-72 -18 -4)">{body}</g>
      ) : (
        <g transform={`translate(0,${fmt(-g.lift)}) rotate(${fmt(g.rot)} ${cx} ${cy})`}>{body}</g>
      )}
    </g>
  );
};

/** Deterministic PRNG (mulberry32). */
const rng = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

export type RabbitSwarmProps = {
  /** Centre of the swarm band's front (nearest) edge, on the ground. */
  x: number;
  y: number;
  /** Band width in px; rabbits wrap around inside it as they flow. */
  width: number;
  /** Band depth in px: back-row rabbits sit up to `depth` px higher and smaller. */
  depth: number;
  count: number;
  /** Travel, in band widths (free-running; e.g. frame / 30 * 0.25). Also drives each rabbit's hop cycle. */
  progress: number;
  seed: number;
  /** Which way the tide flows. Default "right". */
  facing?: Facing;
  /** Front-row rabbit scale. Default 0.5. */
  rabbitScale?: number;
  /** Hops per band width travelled. Default 7. */
  hopRate?: number;
  /** Wrap rabbits around inside the band (an endless tide). false: they travel on past the band edge. Default true. */
  wrap?: boolean;
};

/**
 * A deterministic crowd of hopping rabbits flowing one way. Each rabbit has its own seeded lane, speed, hop phase offset,
 * tint (mostly khaki, some paper) and gait (hop or run), so the swarm never hops in unison. Cheap "lite" shapes per rabbit.
 */
export const RabbitSwarm: React.FC<RabbitSwarmProps> = ({
  x,
  y,
  width,
  depth,
  count,
  progress,
  seed,
  facing = "right",
  rabbitScale = 0.5,
  hopRate = 7,
  wrap = true,
}) => {
  const dir = dirOf(facing);
  const rabbits = React.useMemo(() => {
    const r = rng(seed * 9973 + 17);
    return Array.from({ length: count }, (_, i) => ({
      i,
      u: (i + 0.15 + r() * 0.7) / count,
      v: Math.pow(r(), 0.85),
      speed: 0.8 + r() * 0.4,
      off: r(),
      khaki: r() < 0.72,
      run: r() < 0.25,
      jitter: r(),
    })).sort((a, b) => b.v - a.v);
  }, [count, seed]);
  return (
    <g>
      {rabbits.map((b) => {
        const travel = progress * b.speed;
        let u = b.u + travel;
        if (wrap) u = ((u % 1) + 1) % 1;
        const px = x + dir * (u - 0.5) * width;
        const py = y - b.v * depth;
        const s = rabbitScale * (1 - 0.45 * b.v) * (0.9 + b.jitter * 0.2);
        const phase = (((progress * hopRate * b.speed + b.off) % 1) + 1) % 1;
        return (
          <Rabbit key={b.i} x={px} y={py} scale={s} facing={facing} pose={b.run ? "run" : "hop"} phase={phase} tint={b.khaki ? "khaki" : "paper"} lite />
        );
      })}
    </g>
  );
};
