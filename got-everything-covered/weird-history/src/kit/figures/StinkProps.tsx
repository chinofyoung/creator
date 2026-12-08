import React from "react";
import { ink } from "../palette";
import { ell, fmt, offFor, ParentScale, Plate, Pt, strokeFor, useFigureId, useScreenScale } from "./shared";
import { Worker } from "./Victorian";

/**
 * Ep 10 (The Great Stink, 1858) props: the stink ribbon, the Thames (clean → murky), the sewer outfall, floating
 * debris, the thermometer, the soaked curtain, the glass of water, the grand sewer cross-section, the skyline (1858 and
 * modern) and a stone bridge. Built on shared.tsx; nothing here is used by Ep 1–9.
 *
 * Content rule: pollution is murky khaki water with a dense outline-halftone overprint, mustard scum, bubbles and
 * floating junk. Smell is the outlined khaki/mustard ribbon. No excrement anywhere.
 */

const K = ink.outline;

const useInk = (scale: number) => {
  const screen = useScreenScale(scale);
  return { screen, w: strokeFor(screen, Math.abs(scale)), off: offFor(screen, Math.abs(scale)), lod: screen < 0.3 };
};
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** Deterministic pseudo-random in 0..1. */
const rnd = (i: number, salt = 0) => {
  const s = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const asAmount = (v: boolean | number | undefined) => (v === true ? 1 : v === false || v === undefined ? 0 : clamp01(v));

/** A dense outline halftone (the "murk" overprint). Registers its own pattern; returns the fill url. */
const MurkPattern: React.FC<{ id: string; sp?: number; r?: number }> = ({ id, sp = 9, r = 2.7 }) => (
  <defs>
    <pattern id={id} width={sp} height={sp} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <circle cx={sp / 2} cy={sp / 2} r={r} fill={K} />
    </pattern>
  </defs>
);

// ===================================================================================== StinkRibbon

export type StinkRibbonProps = {
  /** Base point the ribbon rises from. */
  x: number;
  y: number;
  /** 1 = a ribbon about 36 px wide. */
  scale?: number;
  /** 0..1 loop phase: the waves travel up the ribbon. Use (frame / 30) % 1 (offset per ribbon so they don't march in step). */
  phase?: number;
  /** Rise height in local units (default 300). Animate 0 → full to make a ribbon grow out of the ground. */
  length?: number;
};

/** The poster "stink line": a wavy, tapering khaki ribbon with a mustard core and a heavy outline, rising and curling at the tip. */
export const StinkRibbon: React.FC<StinkRibbonProps> = ({ x, y, scale = 1, phase = 0, length = 300 }) => {
  const { w, off, lod } = useInk(scale);
  if (length < 4) return null;
  const N = 36;
  const W = 48;
  const waves = Math.max(0.7, length / 150);
  const pt = (t: number) => {
    const amp = 7 + 10 * t;
    const cx = amp * Math.sin(Math.PI * 2 * (waves * t - phase));
    return [cx, -t * length] as Pt;
  };
  // full width low down, thinning steadily to a soft wisp at the top
  const half = (t: number) => (W / 2) * Math.min(1, t / 0.08) * Math.pow(1 - t, 0.9) * 0.95 + 1.5 * (1 - t);
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const [cx, cy] = pt(t);
    const h = half(t);
    left.push(`${fmt(cx - h)},${fmt(cy)}`);
    right.unshift(`${fmt(cx + h)},${fmt(cy)}`);
  }
  const d = `M${left.join(" L")} L${right.join(" L")} Z`;
  const core: string[] = [];
  for (let i = 3; i <= N - 9; i++) {
    const [cx, cy] = pt(i / N);
    core.push(`${fmt(cx)},${fmt(cy)}`);
  }
  const lw = w * 0.62;
  const tip = pt(1);
  const wob = Math.sin(phase * Math.PI * 2) * 3;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <Plate d={d} fill={ink.khaki} w={lw} off={off} ht="ht-khaki" htOpacity={0.35} />
      {core.length > 1 && <path d={`M${core.join(" L")}`} stroke={ink.mustard} strokeWidth={W * 0.26} fill="none" strokeLinecap="round" strokeLinejoin="round" transform={`translate(${fmt(off)},${fmt(off * 0.7)})`} />}
      {/* the classic cartoon tip: little puffs drifting off the wisp, and stink ticks either side */}
      <circle cx={fmt(tip[0] + 6 + wob)} cy={fmt(tip[1] - 16)} r={7} fill={ink.khaki} stroke={K} strokeWidth={lw * 0.8} />
      <circle cx={fmt(tip[0] - 4 - wob)} cy={fmt(tip[1] - 36)} r={4.5} fill={ink.mustard} stroke={K} strokeWidth={lw * 0.7} />
      {!lod && (
        <path
          d={`M${fmt(tip[0] - 26)},${fmt(tip[1] + 6)} l-12,-8 M${fmt(tip[0] + 26)},${fmt(tip[1] + 2)} l12,-10 M${fmt(tip[0] + 22)},${fmt(tip[1] - 26)} l12,-4`}
          stroke={K}
          strokeWidth={lw * 0.9}
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

// ===================================================================================== Thames

export type ThamesProps = {
  /** Centre of the water surface line. The water fills from y down to y + height. */
  x: number;
  y: number;
  width: number;
  height: number;
  /** 0 = a clean navy river with paper wave lines; 1 = murky khaki with a dense outline-halftone overprint and mustard scum. */
  murk?: number;
  /** Bubbles rising and popping at the surface. true = full; a number 0..1 = how hard it's "cooking". */
  bubble?: boolean | number;
  /** Animation time in loops (use frame / 30): drifts the waves, scum and bubbles. */
  phase?: number;
};

export const Thames: React.FC<ThamesProps> = ({ x, y, width, height, murk = 0, bubble, phase = 0 }) => {
  const { w } = useInk(1);
  const id = useFigureId("thames");
  const m = clamp01(murk);
  const b = asAmount(bubble);
  const x0 = -width / 2;
  const x1 = width / 2;
  const wl = 70;
  let surf = `M${x0},${height} L${x0},0`;
  for (let sx = x0; sx < x1; sx += wl) {
    const dy = 5 * Math.sin(phase * Math.PI * 2 + sx * 0.05);
    surf += ` Q${fmt(sx + wl / 4)},${fmt(-7 + dy)} ${fmt(sx + wl / 2)},0 T${fmt(Math.min(sx + wl, x1))},0`;
  }
  surf += ` L${x1},${height} Z`;
  const waves = Array.from({ length: Math.ceil(height / 46) }, (_, r) => r);
  const nb = Math.round(16 * b);
  return (
    <g transform={`translate(${x},${y})`}>
      <MurkPattern id={id} />
      <defs>
        <clipPath id={`${id}-c`}>
          <path d={surf} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-c)`}>
        <rect x={x0} y={-20} width={width} height={height + 20} fill={ink.navy2} />
        <rect x={x0} y={-20} width={width} height={height + 20} fill="url(#ht-navy)" opacity={0.5 * (1 - m)} />
        {m > 0 && <rect x={x0} y={-20} width={width} height={height + 20} fill={ink.khaki} opacity={m} />}
        {m > 0 && <rect x={x0} y={-20} width={width} height={height + 20} fill={`url(#${id})`} opacity={0.6 * m} />}
        {/* wave dashes: paper when clean, outline when murky */}
        {waves.map((r) =>
          Array.from({ length: Math.ceil(width / 150) + 1 }, (_, c) => {
            const cx = x0 + c * 150 + (r % 2) * 75 + ((phase * 40 * (r % 2 ? 1 : -1)) % 150);
            const cy = 26 + r * 46;
            return (
              <path
                key={`${r}-${c}`}
                d={`M${fmt(cx - 28)},${cy} q14,-9 28,0 t28,0`}
                stroke={m > 0.5 ? K : ink.paper}
                strokeWidth={w * 0.5}
                fill="none"
                opacity={m > 0.5 ? 0.55 * m : 0.8 * (1 - m)}
                strokeLinecap="round"
              />
            );
          }),
        )}
        {/* mustard scum drifting on the surface */}
        {m > 0.05 &&
          Array.from({ length: Math.ceil(width / 110) }, (_, i) => {
            const sx = x0 + ((i * 110 + rnd(i, 1) * 60 + phase * 22) % (width + 60)) - 30;
            const sy = 10 + rnd(i, 2) * Math.min(70, height * 0.4);
            const rx = 18 + rnd(i, 3) * 26;
            return (
              <g key={i} opacity={m}>
                <path d={`M${fmt(sx - rx)},${fmt(sy)} Q${fmt(sx - rx * 0.6)},${fmt(sy - 9)} ${fmt(sx)},${fmt(sy - 7)} Q${fmt(sx + rx * 0.7)},${fmt(sy - 10)} ${fmt(sx + rx)},${fmt(sy)} Q${fmt(sx + rx * 0.3)},${fmt(sy + 8)} ${fmt(sx - rx)},${fmt(sy)} Z`} fill={ink.mustard} stroke={K} strokeWidth={w * 0.4} />
              </g>
            );
          })}
        {/* bubbles rising and popping */}
        {Array.from({ length: nb }, (_, i) => {
          const bx = x0 + rnd(i, 4) * width;
          const t = (phase * (0.5 + rnd(i, 5) * 0.6) + rnd(i, 6)) % 1;
          const by = height * 0.9 * (1 - t) + 8;
          const r = 6 + rnd(i, 7) * 10;
          if (by < 14) {
            return <path key={i} d={`M${fmt(bx - 18)},${-10} l-8,-8 M${fmt(bx)},${-16} l0,-12 M${fmt(bx + 18)},${-10} l8,-8`} stroke={K} strokeWidth={w * 0.55} strokeLinecap="round" />;
          }
          return (
            <g key={i}>
              <circle cx={fmt(bx)} cy={fmt(by)} r={fmt(r)} fill={ink.khaki} stroke={K} strokeWidth={w * 0.45} />
              <circle cx={fmt(bx - r * 0.35)} cy={fmt(by - r * 0.35)} r={fmt(r * 0.25)} fill={ink.paper} />
            </g>
          );
        })}
      </g>
      {/* big domes blooping at the surface while it cooks */}
      {b > 0 &&
        Array.from({ length: Math.round(5 * b) }, (_, i) => {
          const bx = x0 + (i + 0.5 + (rnd(i, 8) - 0.5) * 0.6) * (width / Math.round(5 * b));
          const grow = (phase * 0.8 + rnd(i, 9)) % 1;
          const r = 8 + grow * 22;
          return <path key={i} d={`M${fmt(bx - r)},2 A${fmt(r)},${fmt(r * 0.9)} 0 0,1 ${fmt(bx + r)},2 Z`} fill={ink.khaki} stroke={K} strokeWidth={w * 0.55} />;
        })}
      <path d={surf} fill="none" stroke={K} strokeWidth={w * 0.8} strokeLinejoin="round" />
    </g>
  );
};

// ===================================================================================== SewerOutflow

/** How far below the pipe mouth the pour lands (local units): put the river's surface there. */
export const OUTFLOW_DROP = 200;

export type SewerOutflowProps = {
  /** Centre of the pipe mouth in the embankment wall. */
  x: number;
  y: number;
  /** 1 ≈ 200 px wide wall section, pour landing OUTFLOW_DROP below the mouth. */
  scale?: number;
  /** 0..1: how hard it pours (0 = dry, 1 = a full gush). */
  flow?: number;
  /** Animation time in loops (frame / 30): runs the streaks and splash. */
  phase?: number;
};

/** A brick embankment wall with a round outfall pipe gushing murky khaki water down into the river. */
export const SewerOutflow: React.FC<SewerOutflowProps> = ({ x, y, scale = 1, flow = 1, phase = 0 }) => {
  const { w, off, lod } = useInk(scale);
  const id = useFigureId("outflow");
  const f = clamp01(flow);
  const R = 46;
  const half = 8 + 30 * f;
  const pour = `M${-half},${R * 0.3} Q${-half - 4},${OUTFLOW_DROP * 0.5} ${-half - 16 * f},${OUTFLOW_DROP} L${half + 16 * f},${OUTFLOW_DROP} Q${half + 4},${OUTFLOW_DROP * 0.5} ${half},${R * 0.3} Z`;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <MurkPattern id={id} sp={8} r={2.4} />
      {/* wall */}
      <Plate d={`M-110,-110 L110,-110 L110,${OUTFLOW_DROP + 10} L-110,${OUTFLOW_DROP + 10} Z`} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.4} />
      {!lod &&
        Array.from({ length: 11 }, (_, r) => (
          <g key={r}>
            <path d={`M-110,${-110 + r * 30} L110,${-110 + r * 30}`} stroke={K} strokeWidth={w * 0.3} opacity={0.5} />
            {Array.from({ length: 5 }, (_, c) => (
              <path key={c} d={`M${-110 + c * 50 + (r % 2) * 25},${-110 + r * 30} l0,30`} stroke={K} strokeWidth={w * 0.3} opacity={0.5} />
            ))}
          </g>
        ))}
      {/* coping stone */}
      <Plate d="M-120,-110 L120,-110 L120,-134 L-120,-134 Z" fill={ink.khaki} w={w} off={off * 0.6} ht="ht-khaki" htOpacity={0.5} />
      {/* pipe mouth with a brick arch ring */}
      <circle cx={0} cy={0} r={R + 16} fill={ink.brick} stroke={K} strokeWidth={w} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <path key={i} d={`M${fmt(Math.cos(a) * R)},${fmt(Math.sin(a) * R)} L${fmt(Math.cos(a) * (R + 16))},${fmt(Math.sin(a) * (R + 16))}`} stroke={K} strokeWidth={w * 0.4} />;
      })}
      <circle cx={0} cy={0} r={R} fill={K} />
      {f > 0 && (
        <g>
          {/* water filling the bottom of the pipe */}
          <path d={`M${-R + 4},${R * 0.3} A${R - 2},${R - 2} 0 0,0 ${R - 4},${R * 0.3} Z`} fill={ink.khaki} />
          {/* the pour */}
          <Plate d={pour} fill={ink.khaki} w={w} off={off} />
          <path d={pour} fill={`url(#${id})`} opacity={0.5} />
          {!lod &&
            [-0.5, 0, 0.5].map((k, i) => {
              const s = (phase * 2 + i * 0.33) % 1;
              const y0 = R * 0.3 + s * (OUTFLOW_DROP - 60);
              return <path key={k} d={`M${fmt(k * half)},${fmt(y0)} l${fmt(k * 4)},40`} stroke={ink.mustard} strokeWidth={w * 0.8} strokeLinecap="round" />;
            })}
          {/* splash */}
          {Array.from({ length: 7 }, (_, i) => {
            const t = (phase * 1.6 + i / 7) % 1;
            const sx = (i - 3) * (12 + 10 * f) * (0.6 + t);
            const sy = OUTFLOW_DROP - 10 - Math.sin(t * Math.PI) * 40 * f;
            return <circle key={i} cx={fmt(sx)} cy={fmt(sy)} r={fmt(4 + 5 * f * (1 - t))} fill={ink.khaki} stroke={K} strokeWidth={w * 0.4} />;
          })}
        </g>
      )}
    </g>
  );
};

// ===================================================================================== Debris

export type DebrisProps = {
  /** Waterline centre: the object floats here, its lower part sunk in the murk. */
  x: number;
  y: number;
  kind?: "boot" | "bottle";
  /** 0..1 loop phase: bobbing up and down and rocking. */
  bob?: number;
  /** 1 ≈ 130 px long. */
  scale?: number;
};

/** A floating old boot or a corked bottle, half sunk, with ripple lines at the waterline. */
export const Debris: React.FC<DebrisProps> = ({ x, y, kind = "boot", bob = 0, scale = 1 }) => {
  const { w, off, lod } = useInk(scale);
  const id = useFigureId("debris");
  const a = bob * Math.PI * 2;
  const dy = Math.sin(a) * 6;
  const deg = Math.sin(a + 0.8) * 9;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <defs>
        <clipPath id={id}>
          <rect x={-200} y={-300} width={400} height={302} />
        </clipPath>
      </defs>
      {/* everything below the waterline is hidden in the murk */}
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(0,${fmt(dy)}) rotate(${fmt(deg)})`}>
          {kind === "boot" ? (
            <g transform="translate(-8,-8) rotate(-18)">
              {/* an old lace-up boot afloat on its side: navy2 leather, black sole and heel, paper eyelets and laces */}
              <Plate d="M-36,-98 L-2,-98 L0,-46 Q30,-48 52,-34 Q66,-24 64,-10 L-38,-10 Q-44,-54 -36,-98 Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
              {/* toe cap */}
              <path d="M30,-40 Q50,-36 60,-24 Q64,-16 62,-10 L34,-10 Q36,-26 30,-40 Z" fill={ink.navy} stroke={K} strokeWidth={w * 0.5} strokeLinejoin="round" />
              {/* pull loop and collar */}
              <path d="M-34,-98 L-4,-98 L-4,-88 L-34,-88 Z" fill={ink.khaki} stroke={K} strokeWidth={w * 0.45} />
              <path d="M-24,-98 Q-20,-114 -12,-98" stroke={K} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" />
              {/* tongue, eyelets and criss-cross laces */}
              <path d="M-4,-90 L4,-90 L6,-44 L-4,-46 Z" fill={ink.khaki} stroke={K} strokeWidth={w * 0.45} />
              {[-80, -68, -56].map((ey) => (
                <g key={ey}>
                  <circle cx={-6} cy={ey} r={2.8} fill={ink.paper} stroke={K} strokeWidth={w * 0.25} />
                  <circle cx={8} cy={ey + 2} r={2.8} fill={ink.paper} stroke={K} strokeWidth={w * 0.25} />
                </g>
              ))}
              <path d="M-6,-80 L8,-66 M8,-78 L-6,-68 M-6,-68 L8,-54 M8,-66 L-6,-56" stroke={ink.paper} strokeWidth={w * 0.45} strokeLinecap="round" />
              {/* sole with a heel block, and a sad flapping toe */}
              <path d="M-40,-10 L64,-10 L64,0 L-40,0 Z" fill={K} />
              <path d="M-40,0 L-40,12 L-12,12 L-12,0 Z" fill={K} />
              {!lod && <path d="M-34,-5 L58,-5" stroke={ink.khaki} strokeWidth={w * 0.4} strokeDasharray="4 5" />}
              <path d="M64,-4 Q84,4 88,-14" stroke={K} strokeWidth={w * 1.1} fill="none" strokeLinecap="round" />
            </g>
          ) : (
            <g transform={`translate(0,-4) rotate(${fmt(-58 + Math.sin(a) * 10)})`}>
              {/* a corked glass bottle: round body, sloping shoulders, long neck, lip ring */}
              <Plate d="M-20,48 Q-22,56 -12,56 L12,56 Q22,56 20,48 L20,-2 Q20,-18 7,-26 L7,-52 L-7,-52 L-7,-26 Q-20,-18 -20,-2 Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
              <path d="M-9,-52 L9,-52 L9,-46 L-9,-46 Z" fill={ink.navy} stroke={K} strokeWidth={w * 0.45} />
              <Plate d="M-6,-52 L6,-52 L5,-68 L-5,-68 Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />
              <Plate d="M-20,8 L20,8 L20,32 L-20,32 Z" fill={ink.paper} w={w * 0.55} off={0} />
              {!lod && <path d="M-12,16 L12,16 M-12,24 L6,24" stroke={ink.brick} strokeWidth={w * 0.45} />}
              {/* glass highlight stripe down the body and neck */}
              <path d="M-12,-10 L-12,46 M-3,-46 L-3,-30" stroke={ink.paper} strokeWidth={w * 0.8} opacity={0.85} strokeLinecap="round" />
            </g>
          )}
        </g>
      </g>
      {/* ripple rings at the waterline */}
      <path d={`M-90,4 Q-70,-6 -50,4 M50,4 Q70,-6 90,4 M-34,${fmt(10 + dy * 0.2)} Q0,${fmt(2 + dy * 0.2)} 34,${fmt(10 + dy * 0.2)}`} stroke={K} strokeWidth={w * 0.6} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ===================================================================================== Thermometer

export type ThermometerProps = {
  /** Bottom centre (under the bulb). */
  x: number;
  y: number;
  /** 1 ≈ 340 px tall, 110 wide. */
  scale?: number;
  /** 0..1 mercury height. Above 0.8 heat ticks flare out of the top. */
  level?: number;
};

/** A big wall thermometer on a mustard board: brick mercury climbing, heat ticks when it's nearly maxed. */
export const Thermometer: React.FC<ThermometerProps> = ({ x, y, scale = 1, level = 0.5 }) => {
  const { w, off, lod } = useInk(scale);
  const lv = clamp01(level);
  const top = -300;
  const bulbY = -44;
  const tubeBot = bulbY - 20;
  const merc = tubeBot - (tubeBot - (top + 16)) * lv;
  const hot = clamp01((lv - 0.8) / 0.2);
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <Plate d={`M-52,${top - 36} L52,${top - 36} L52,-4 Q52,6 42,6 L-42,6 Q-52,6 -52,-4 Z`} fill={ink.mustard} w={w} off={off} ht="ht-khaki" htOpacity={0.35} />
      {!lod &&
        Array.from({ length: 11 }, (_, i) => {
          const ty = tubeBot - ((tubeBot - (top + 16)) * i) / 10;
          return <path key={i} d={`M${i % 5 === 0 ? -40 : -32},${fmt(ty)} L-20,${fmt(ty)} M20,${fmt(ty)} L${i % 5 === 0 ? 40 : 32},${fmt(ty)}`} stroke={K} strokeWidth={w * (i % 5 === 0 ? 0.6 : 0.35)} />;
        })}
      {/* glass tube */}
      <Plate d={`M-14,${tubeBot} L-14,${top + 10} Q-14,${top - 4} 0,${top - 4} Q14,${top - 4} 14,${top + 10} L14,${tubeBot} Z`} fill={ink.paper} w={w} off={off * 0.4} />
      <path d={`M-7,${tubeBot + 4} L-7,${fmt(merc)} L7,${fmt(merc)} L7,${tubeBot + 4} Z`} fill={ink.brick} />
      <circle cx={0} cy={bulbY} r={30} fill={ink.brick} stroke={K} strokeWidth={w} />
      <circle cx={-9} cy={bulbY - 9} r={7} fill={ink.paper} opacity={0.7} />
      {hot > 0 && (
        <g opacity={hot}>
          {[-60, -30, 0, 30, 60].map((deg) => {
            const r0 = 36;
            const r1 = 36 + 34 * hot;
            const a = ((deg - 90) * Math.PI) / 180;
            return <path key={deg} d={`M${fmt(Math.cos(a) * r0)},${fmt(top - 4 + Math.sin(a) * r0)} L${fmt(Math.cos(a) * r1)},${fmt(top - 4 + Math.sin(a) * r1)}`} stroke={ink.brick} strokeWidth={w * 1.1} strokeLinecap="round" />;
          })}
        </g>
      )}
    </g>
  );
};

// ===================================================================================== Curtain

export type CurtainProps = {
  /** Centre of the curtain rod. */
  x: number;
  y: number;
  /** 1 ≈ 300 px wide, 380 tall. */
  scale?: number;
  /** Soaked in chloride of lime: darker, sagging, dripping. true = fully; 0..1 blends in. */
  wet?: boolean | number;
  /** Animation time in loops (frame / 30): drips fall. */
  phase?: number;
};

/** A pair of heavy brick drapes on a brass rod. Wet: a dark soaked tint, a sagging hem and drips falling from it. */
export const Curtain: React.FC<CurtainProps> = ({ x, y, scale = 1, wet, phase = 0 }) => {
  const { w, off, lod } = useInk(scale);
  const wv = asAmount(wet);
  const H = 360 + 18 * wv;
  const panelD = (side: 1 | -1) => {
    const xi = side * 8;
    const xo = side * 150;
    let d = `M${xi},6 L${xo},6 L${xo + side * 6},${H}`;
    for (let i = 4; i >= 0; i--) {
      const t0 = (i + 1) / 5;
      const t1 = i / 5;
      const ax = xi + (xo + side * 6 - xi) * t0;
      const bx = xi + (xo + side * 6 - xi) * t1;
      d += ` L${fmt(ax)},${H} Q${fmt((ax + bx) / 2)},${fmt(H + 12 + 14 * wv)} ${fmt(bx)},${H}`;
    }
    return `${d} Z`;
  };
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {([-1, 1] as const).map((side) => {
        const d = panelD(side);
        return (
          <g key={side}>
            <Plate d={d} fill={ink.brick} w={w} off={off} ht="ht-brick" htOpacity={0.45} />
            {wv > 0 && <path d={d} fill="url(#ht-navy)" opacity={0.75 * wv} />}
            {/* pleats */}
            {!lod &&
              [0.2, 0.4, 0.6, 0.8].map((t) => {
                const px = side * (8 + 142 * t);
                return <path key={t} d={`M${fmt(px)},12 Q${fmt(px + side * 6)},${H * 0.5} ${fmt(px)},${H - 4}`} stroke={K} strokeWidth={w * 0.45} fill="none" opacity={0.6} />;
              })}
            {/* wet sheen streaks */}
            {wv > 0 && !lod && [0.3, 0.7].map((t) => <path key={t} d={`M${fmt(side * (20 + 120 * t))},40 L${fmt(side * (24 + 120 * t))},${H * 0.6}`} stroke={ink.paper} strokeWidth={w * 0.7} opacity={0.6 * wv} strokeLinecap="round" />)}
          </g>
        );
      })}
      {/* rod with finials */}
      <path d="M-176,4 L176,4" stroke={K} strokeWidth={w * 2.6} strokeLinecap="round" />
      <path d="M-176,4 L176,4" stroke={ink.mustard} strokeWidth={w * 1.2} strokeLinecap="round" />
      <circle cx={-182} cy={4} r={12} fill={ink.mustard} stroke={K} strokeWidth={w * 0.7} />
      <circle cx={182} cy={4} r={12} fill={ink.mustard} stroke={K} strokeWidth={w * 0.7} />
      {/* drips */}
      {wv > 0 &&
        Array.from({ length: 6 }, (_, i) => {
          const dx = -130 + i * 52 + (i % 2) * 8;
          const t = (phase * 1.3 + rnd(i, 11)) % 1;
          const dy = H + 16 + t * 90;
          const r = 6;
          return (
            <path
              key={i}
              opacity={wv * (1 - t * 0.6)}
              d={`M${fmt(dx)},${fmt(dy - r * 2.2)} Q${fmt(dx + r * 1.1)},${fmt(dy - r * 0.3)} ${fmt(dx + r)},${fmt(dy + r * 0.2)} A${r},${r} 0 1,1 ${fmt(dx - r)},${fmt(dy + r * 0.2)} Q${fmt(dx - r * 1.1)},${fmt(dy - r * 0.3)} ${fmt(dx)},${fmt(dy - r * 2.2)}Z`}
              fill={ink.paper}
              stroke={K}
              strokeWidth={w * 0.5}
            />
          );
        })}
    </g>
  );
};

// ===================================================================================== WaterGlass

export type WaterGlassProps = {
  /** Bottom centre of the glass. */
  x: number;
  y: number;
  /** 1 ≈ 160 px wide, 220 tall. */
  scale?: number;
  /** 0 = clear navy2 water; 1 = murky khaki with the outline overprint, specks and tiny comma-shaped germs. */
  murk?: number;
};

/** A tumbler of Thames water: clear at murk 0, alarming at murk 1 (specks and little comma "germs", nothing worse). */
export const WaterGlass: React.FC<WaterGlassProps> = ({ x, y, scale = 1, murk = 1 }) => {
  const { w, off, lod } = useInk(scale);
  const id = useFigureId("glass");
  const m = clamp01(murk);
  const glass = "M-78,-220 L78,-220 L64,0 L-64,0 Z";
  const water = "M-73,-170 Q-36,-178 0,-170 Q36,-162 73,-170 L64,-4 L-64,-4 Z";
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <MurkPattern id={id} sp={8} r={2.2} />
      <Plate d={glass} fill={ink.paper} w={w} off={off * 0.5} />
      <path d={water} fill={ink.navy2} opacity={0.55 * (1 - m) + 0.2} />
      {m > 0 && <path d={water} fill={ink.khaki} opacity={m} />}
      {m > 0 && <path d={water} fill={`url(#${id})`} opacity={0.5 * m} />}
      {m > 0.3 &&
        !lod &&
        Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={fmt(-50 + rnd(i, 21) * 100)} cy={fmt(-150 + rnd(i, 22) * 130)} r={fmt(2.5 + rnd(i, 23) * 3)} fill={K} opacity={m} />
        ))}
      {m > 0.6 &&
        !lod &&
        [
          [-30, -110, 20],
          [26, -70, -30],
          [-6, -40, 60],
        ].map(([gx, gy, gd], i) => (
          <g key={i} transform={`translate(${gx},${gy}) rotate(${gd})`} opacity={(m - 0.6) / 0.4}>
            <path d="M-8,0 Q-2,-9 6,-4 Q10,0 4,4" stroke={K} strokeWidth={w * 0.7} fill="none" strokeLinecap="round" />
            <path d="M6,-4 q6,-3 10,2" stroke={K} strokeWidth={w * 0.35} fill="none" />
          </g>
        ))}
      {/* surface line and glass highlights */}
      <path d="M-73,-170 Q-36,-178 0,-170 Q36,-162 73,-170" stroke={K} strokeWidth={w * 0.5} fill="none" />
      <path d="M-56,-200 L-48,-20" stroke={ink.paper} strokeWidth={w * 1.4} opacity={0.8} strokeLinecap="round" />
      <path d="M-62,-12 L62,-12" stroke={K} strokeWidth={w * 0.35} opacity={0.5} />
      <path d={glass} fill="none" stroke={K} strokeWidth={w} strokeLinejoin="round" />
    </g>
  );
};

// ===================================================================================== SewerCrossSection

export type SewerCrossSectionProps = {
  /** Centre of the street surface (top of the road strip). Houses rise above y; the ground and tunnels fill below. */
  x: number;
  y: number;
  /** Width in px; the section is about 0.18 × width above the street and 0.95 × width below it. */
  width: number;
  /** 0..1: the tunnels are uncovered outward from the great central sewer (0 = solid ground, 1 = the whole network). */
  reveal?: number;
};

/** Depth (fraction of width) of the great central sewer's centre below the street. */
export const SEWER_MAIN_DEPTH = 0.56;

/**
 * Bazalgette's network in section: a terrace street on top, then the ground cut away to show brick tunnels — street
 * drains dropping down shafts into laterals, laterals branching into big intercepting sewers, all feeding a giant
 * egg-shaped brick main in the centre (two tiny workers inside it for scale). Clean navy water flows along the bottoms.
 */
export const SewerCrossSection: React.FC<SewerCrossSectionProps> = ({ x, y, width, reveal = 1 }) => {
  const s = width / 1000;
  const { screen, w, off, lod } = useInk(s);
  const id = useFigureId("sewer");
  const rv = clamp01(reveal);
  const D = 950;
  const mainY = SEWER_MAIN_DEPTH * 1000;
  // network as polylines with a tunnel diameter
  type Tube = { d: string; r: number; arrows?: [Pt, number][] };
  const tubes: Tube[] = [
    // intercepting sewers into the main, both sides
    { d: `M-520,${mainY - 20} L-130,${mainY + 10}`, r: 74 },
    { d: `M520,${mainY - 20} L130,${mainY + 10}`, r: 74 },
    // laterals under the street
    { d: `M-500,250 L-330,262 Q-260,268 -230,330 L-170,${mainY - 40}`, r: 46 },
    { d: `M500,250 L330,262 Q260,268 230,330 L170,${mainY - 40}`, r: 46 },
    // lower branches
    { d: `M-500,${mainY + 210} L-350,${mainY + 200} Q-280,${mainY + 190} -260,${mainY + 40}`, r: 40 },
    { d: `M500,${mainY + 210} L350,${mainY + 200} Q280,${mainY + 190} 260,${mainY + 40}`, r: 40 },
    // street drains: shafts from the road down to the laterals
    { d: `M-420,48 L-420,250`, r: 26 },
    { d: `M-300,48 L-300,258`, r: 26 },
    { d: `M300,48 L300,258`, r: 26 },
    { d: `M420,48 L420,250`, r: 26 },
    { d: `M-76,48 L-76,${mainY - 180}`, r: 26 },
    { d: `M76,48 L76,${mainY - 180}`, r: 26 },
  ];
  const arrows: [number, number, number][] = [
    [-400, mainY - 14, 4],
    [-260, mainY - 4, 4],
    [400, mainY - 14, 176],
    [260, mainY - 4, 176],
    [-430, 255, 3],
    [430, 255, 177],
  ];
  const egg = (rx: number, ry: number) => `M0,${-ry} C${rx * 1.05},${-ry} ${rx * 1.0},${ry * 0.2} ${rx * 0.55},${ry * 0.75} Q0,${ry * 1.15} ${-rx * 0.55},${ry * 0.75} C${-rx},${ry * 0.2} ${-rx * 1.05},${-ry} 0,${-ry} Z`;
  const brickW = 22;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <defs>
        <pattern id={`${id}-brick`} width={40} height={20} patternUnits="userSpaceOnUse">
          <rect width={40} height={20} fill={ink.brick} />
          <path d="M0,0 L40,0 M0,10 L40,10 M10,0 L10,10 M30,10 L30,20" stroke={K} strokeWidth={2.6} opacity={0.7} />
        </pattern>
        <clipPath id={`${id}-ground`}>
          <rect x={-500} y={40} width={1000} height={D - 40} />
        </clipPath>
        <clipPath id={`${id}-rev`}>
          <circle cx={0} cy={mainY} r={rv * 1050} />
        </clipPath>
      </defs>

      {/* terrace houses above the street */}
      {Array.from({ length: 6 }, (_, i) => {
        const hx = -500 + i * 166.7;
        const hh = 120 + (i % 3) * 22;
        return (
          <g key={i}>
            <Plate d={`M${hx},0 L${hx},${-hh} L${hx + 83},${-hh - 40} L${hx + 166.7},${-hh} L${hx + 166.7},0 Z`} fill={i % 2 ? ink.navy2 : ink.navy} w={w} off={off} ht="ht-navy" htOpacity={0.4} />
            <Plate d={`M${hx + 120},${-hh - 14} L${hx + 120},${-hh - 50} L${hx + 140},${-hh - 50} L${hx + 140},${-hh - 4} Z`} fill={ink.brick} w={w * 0.7} off={off * 0.5} />
            {!lod && [hx + 30, hx + 110].map((wx) => <rect key={wx} x={wx} y={-hh + 30} width={30} height={40} fill={ink.mustard} stroke={K} strokeWidth={w * 0.4} />)}
            {!lod && <rect x={hx + 70} y={-60} width={30} height={60} fill={K} />}
          </g>
        );
      })}
      {/* lamp post */}
      <path d="M-30,0 L-30,-150" stroke={K} strokeWidth={w * 1.1} />
      <Plate d="M-44,-150 L-16,-150 L-22,-178 L-38,-178 Z" fill={ink.mustard} w={w * 0.7} off={off * 0.4} />

      {/* ground */}
      <Plate d={`M-500,40 L500,40 L500,${D} L-500,${D} Z`} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.7} />
      {!lod && [180, 420, 700, 860].map((sy, i) => <path key={sy} d={`M-500,${sy} Q-250,${sy + (i % 2 ? 14 : -14)} 0,${sy} T500,${sy}`} stroke={K} strokeWidth={w * 0.4} fill="none" opacity={0.35} />)}
      {!lod && Array.from({ length: 26 }, (_, i) => <path key={i} d={ell(-480 + rnd(i, 31) * 960, 80 + rnd(i, 32) * 840, 7 + rnd(i, 33) * 6, 5)} fill={ink.paper} stroke={K} strokeWidth={w * 0.3} opacity={0.6} />)}

      {/* the uncovered network */}
      <g clipPath={`url(#${id}-ground)`}>
        <g clipPath={`url(#${id}-rev)`}>
          {/* dark cut-away halo, so the tunnels read as dug out */}
          {tubes.map((t, i) => (
            <path key={`o${i}`} d={t.d} stroke={K} strokeWidth={t.r + brickW * 2 + w * 2} fill="none" strokeLinejoin="round" strokeLinecap="butt" />
          ))}
          {tubes.map((t, i) => (
            <path key={`b${i}`} d={t.d} stroke={`url(#${id}-brick)`} strokeWidth={t.r + brickW * 2} fill="none" strokeLinejoin="round" strokeLinecap="butt" />
          ))}
          {tubes.map((t, i) => (
            <path key={`i${i}`} d={t.d} stroke={K} strokeWidth={t.r + w * 0.6} fill="none" strokeLinejoin="round" strokeLinecap="butt" />
          ))}
          {tubes.map((t, i) => (
            <path key={`n${i}`} d={t.d} stroke={ink.navy} strokeWidth={t.r} fill="none" strokeLinejoin="round" strokeLinecap="butt" />
          ))}
          {tubes.map((t, i) => (
            <path key={`w${i}`} d={t.d} stroke={ink.navy2} strokeWidth={t.r * 0.32} fill="none" strokeLinejoin="round" transform={`translate(0,${fmt(t.r * 0.3)})`} />
          ))}
          {/* flow chevrons */}
          {!lod &&
            arrows.map(([ax, ay, deg], i) => (
              <path key={i} d="M-10,-9 L4,0 L-10,9" transform={`translate(${ax},${ay}) rotate(${deg})`} stroke={ink.paper} strokeWidth={w * 0.7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            ))}

          {/* the great main, end-on: a giant egg of brick */}
          <g transform={`translate(0,${mainY})`}>
            <path d={egg(204, 230)} fill={K} />
            <path d={egg(196, 222)} fill={`url(#${id}-brick)`} />
            {Array.from({ length: 32 }, (_, i) => {
              const a = (i / 32) * Math.PI * 2;
              return <path key={i} d={`M${fmt(Math.cos(a) * 150)},${fmt(Math.sin(a) * 170 - 4)} L${fmt(Math.cos(a) * 202)},${fmt(Math.sin(a) * 228 - 4)}`} stroke={K} strokeWidth={w * 0.45} opacity={0.7} />;
            })}
            <path d={egg(154, 176)} fill={K} />
            <path d={egg(146, 168)} fill={ink.navy} />
            <path d={egg(146, 168)} fill="url(#ht-navy)" opacity={0.6} />
            {/* the arch ring keystone */}
            <Plate d="M-16,-226 L16,-226 L11,-172 L-11,-172 Z" fill={ink.khaki} w={w * 0.7} off={off * 0.4} />
            {/* water channel and the walkway ledges */}
            <path d="M-108,112 Q0,178 108,112 Z" fill={ink.navy2} stroke={K} strokeWidth={w * 0.5} />
            {!lod && <path d="M-60,134 q12,-6 24,0 t24,0 M12,140 q12,-6 24,0 t24,0" stroke={ink.paper} strokeWidth={w * 0.5} fill="none" />}
            <path d="M-140,74 L-70,74 M140,74 L70,74" stroke={ink.khaki} strokeWidth={w * 1.8} />
            {/* two tiny workers for scale */}
            <ParentScale.Provider value={screen}>
              <Worker x={-98} y={70} scale={0.3} pose="dig" />
              <Worker x={100} y={70} scale={0.3} facing="left" pose="hang" />
            </ParentScale.Provider>
          </g>
        </g>
      </g>

      {/* street strip */}
      <Plate d="M-500,0 L500,0 L500,40 L-500,40 Z" fill={ink.navy} w={w} off={off * 0.6} ht="ht-navy" htOpacity={0.5} />
      {!lod && Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${-470 + i * 62},20 l30,0`} stroke={ink.paper} strokeWidth={w * 0.6} opacity={0.7} />)}
      <path d="M-500,0 L500,0" stroke={ink.paper} strokeWidth={w * 0.5} transform="translate(0,4)" />
      {/* drain grates where the shafts meet the road */}
      {[-420, -300, -76, 76, 300, 420].map((gx) => (
        <rect key={gx} x={gx - 16} y={30} width={32} height={10} fill={K} />
      ))}
      <rect x={-500} y={-230} width={1000} height={D + 230} fill="none" stroke={K} strokeWidth={w} />
    </g>
  );
};

// ===================================================================================== VictorianSkyline

export type VictorianSkylineProps = {
  /** Centre of the ground line. The skyline rises above y. */
  x: number;
  y: number;
  /** Width in px (heights scale with it: 1000 wide ≈ 380 tall, or ≈ 560 with modern towers). */
  width: number;
  /** false: 1858, chimneys, spires, St Paul's and the clock tower. true: the same old landmarks among glass towers, the Shard, the Gherkin and the Eye. */
  modern?: boolean;
};

export const VictorianSkyline: React.FC<VictorianSkylineProps> = ({ x, y, width, modern = false }) => {
  const s = width / 1000;
  const { w, off, lod } = useInk(s);
  const back = ink.navy2;
  const front = ink.navy;
  const roofs = (base: number, seed: number, color: string, hMin: number, hVar: number) =>
    Array.from({ length: 12 }, (_, i) => {
      const hx = -500 + i * 84;
      const hh = hMin + rnd(i, seed) * hVar;
      const pitch = rnd(i, seed + 1) > 0.5;
      const d = pitch ? `M${hx},${base} L${hx},${base - hh} L${hx + 42},${base - hh - 30} L${hx + 84},${base - hh} L${hx + 84},${base} Z` : `M${hx},${base} L${hx},${base - hh} L${hx + 84},${base - hh} L${hx + 84},${base} Z`;
      return (
        <g key={`${seed}-${i}`}>
          <Plate d={d} fill={color} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
          {!modern && <Plate d={`M${hx + 56},${base - hh + 2} L${hx + 56},${base - hh - 30} L${hx + 70},${base - hh - 30} L${hx + 70},${base - hh + 2} Z`} fill={color} w={w * 0.7} off={off * 0.5} />}
          {!lod && <rect x={hx + 18} y={base - hh + 22} width={14} height={20} fill={ink.mustard} opacity={0.9} />}
        </g>
      );
    });
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {modern && (
        <g>
          {/* London Eye */}
          <circle cx={360} cy={-210} r={150} fill="none" stroke={K} strokeWidth={w * 1.1} />
          {!lod && Array.from({ length: 12 }, (_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return (
              <g key={i}>
                <path d={`M360,-210 L${fmt(360 + Math.cos(a) * 150)},${fmt(-210 + Math.sin(a) * 150)}`} stroke={K} strokeWidth={w * 0.3} />
                <circle cx={fmt(360 + Math.cos(a) * 150)} cy={fmt(-210 + Math.sin(a) * 150)} r={8} fill={ink.mustard} stroke={K} strokeWidth={w * 0.4} />
              </g>
            );
          })}
          <path d="M300,0 L360,-210 L420,0" stroke={K} strokeWidth={w * 0.9} fill="none" />
          {/* glass towers */}
          {[
            [-470, 260, 70],
            [-380, 330, 80],
            [-150, 300, 70],
            [200, 280, 80],
          ].map(([tx, th, tw]) => (
            <g key={tx}>
              <Plate d={`M${tx},0 L${tx},${-th} L${tx + tw},${-th} L${tx + tw},0 Z`} fill={back} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
              {!lod && Array.from({ length: Math.floor(th / 30) }, (_, r) => <path key={r} d={`M${tx + 8},${-th + 16 + r * 30} L${tx + tw - 8},${-th + 16 + r * 30}`} stroke={ink.mustard} strokeWidth={w * 0.45} opacity={0.8} />)}
            </g>
          ))}
          {/* the Shard */}
          <Plate d="M40,0 L92,-560 L150,0 Z" fill={ink.navy2} w={w} off={off} ht="ht-navy" htOpacity={0.25} />
          {!lod && <path d="M80,-400 L70,0 M100,-460 L110,0 M118,-260 L132,0" stroke={ink.paper} strokeWidth={w * 0.4} opacity={0.7} />}
          {/* the Gherkin */}
          <Plate d="M-80,0 Q-120,-180 -40,-300 Q40,-180 0,0 Z" fill={ink.navy2} w={w} off={off} />
          {!lod && <path d="M-92,-60 L-10,-170 M-100,-130 L-30,-240 M-80,-20 L0,-100" stroke={ink.mustard} strokeWidth={w * 0.6} />}
        </g>
      )}
      {/* St Paul's: drum, dome, lantern */}
      <g transform="translate(-250,0)">
        <Plate d="M-90,0 L-90,-140 L90,-140 L90,0 Z" fill={back} w={w} off={off} ht="ht-navy" htOpacity={0.35} />
        <Plate d="M-62,-140 L-62,-196 L62,-196 L62,-140 Z" fill={back} w={w} off={off} />
        {!lod && [-46, -24, 0, 24, 46].map((cx) => <path key={cx} d={`M${cx},-146 L${cx},-190`} stroke={K} strokeWidth={w * 0.4} />)}
        <Plate d="M-66,-196 Q-66,-300 0,-306 Q66,-300 66,-196 Z" fill={back} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
        <Plate d="M-12,-304 L12,-304 L10,-346 L-10,-346 Z" fill={back} w={w * 0.8} off={off * 0.5} />
        <path d="M0,-346 L0,-374 M-8,-364 L8,-364" stroke={K} strokeWidth={w * 0.7} />
        {/* its two west towers */}
        {[-80, 80].map((tx) => (
          <Plate key={tx} d={`M${tx - 14},-140 L${tx - 14},-210 L${tx},-238 L${tx + 14},-210 L${tx + 14},-140 Z`} fill={back} w={w * 0.8} off={off * 0.5} />
        ))}
      </g>
      {/* church spires */}
      {[-430, 20, 250].map((sx) => (
        <Plate key={sx} d={`M${sx - 16},0 L${sx - 16},-180 L${sx},-290 L${sx + 16},-180 L${sx + 16},0 Z`} fill={back} w={w} off={off} ht="ht-navy" htOpacity={0.3} />
      ))}
      {/* the clock tower, small and far */}
      <g transform="translate(470,0)">
        <Plate d="M-16,0 L-16,-260 L16,-260 L16,0 Z" fill={back} w={w} off={off} />
        <Plate d="M-21,-260 L21,-260 L21,-300 L-21,-300 Z" fill={back} w={w} off={off} />
        <circle cx={0} cy={-280} r={13} fill={ink.mustard} stroke={K} strokeWidth={w * 0.5} />
        <Plate d="M-21,-300 L21,-300 L0,-350 Z" fill={front} w={w} off={off} />
      </g>
      {/* rooftops, back then front */}
      {roofs(-40, 41, back, 90, 60)}
      {roofs(0, 51, front, 50, 50)}
      {/* 1858 coal smoke from the chimneys (soft paper puffs, not stink) */}
      {!modern &&
        !lod &&
        [-380, -130, 150, 330].map((cx, i) => (
          <g key={cx} opacity={0.85}>
            {[0, 1, 2].map((k) => (
              <circle key={k} cx={cx + k * 14} cy={-150 - i * 6 - k * 26} r={12 + k * 5} fill={ink.paper} stroke={K} strokeWidth={w * 0.4} />
            ))}
          </g>
        ))}
    </g>
  );
};

// ===================================================================================== Bridge

/** Height of the deck surface above the water line, px. Stand people at y - BRIDGE_DECK. */
export const BRIDGE_DECK = 110;

export type BridgeProps = {
  /** Centre of the bridge at the water line. */
  x: number;
  y: number;
  /** Total width in px; arches are added to fit (about one per 190 px). */
  width: number;
};

/** A stone river bridge: khaki piers and arches, a balustraded parapet and lamp posts. Not scaled: width only. */
export const Bridge: React.FC<BridgeProps> = ({ x, y, width }) => {
  const { w, off, lod } = useInk(1);
  const n = Math.max(2, Math.round(width / 190));
  const span = width / n;
  const x0 = -width / 2;
  const deck = -BRIDGE_DECK;
  let body = `M${x0},${deck} L${-x0},${deck} L${-x0},0`;
  for (let i = n - 1; i >= 0; i--) {
    const ax = x0 + i * span;
    const pier = span * 0.14;
    body += ` L${fmt(ax + span - pier / 2)},0 Q${fmt(ax + span - pier / 2)},${fmt(deck + 26)} ${fmt(ax + span / 2)},${fmt(deck + 24)} Q${fmt(ax + pier / 2)},${fmt(deck + 26)} ${fmt(ax + pier / 2)},0`;
  }
  body += ` L${x0},0 Z`;
  return (
    <g transform={`translate(${x},${y})`}>
      <Plate d={body} fill={ink.khaki} w={w} off={off} ht="ht-khaki" htOpacity={0.55} />
      {/* deck edge */}
      <Plate d={`M${x0 - 6},${deck} L${-x0 + 6},${deck} L${-x0 + 6},${deck + 14} L${x0 - 6},${deck + 14} Z`} fill={ink.navy2} w={w * 0.8} off={off * 0.5} />
      {/* balustrade */}
      <path d={`M${x0},${deck - 40} L${-x0},${deck - 40}`} stroke={K} strokeWidth={w * 1.6} strokeLinecap="round" />
      <path d={`M${x0},${deck - 40} L${-x0},${deck - 40}`} stroke={ink.khaki} strokeWidth={w * 0.7} strokeLinecap="round" />
      {!lod &&
        Array.from({ length: Math.floor(width / 22) }, (_, i) => {
          const bx = x0 + 11 + i * 22;
          return <path key={i} d={`M${bx},${deck - 36} L${bx},${deck - 2}`} stroke={K} strokeWidth={w * 0.6} />;
        })}
      {/* lamp posts over the piers */}
      {Array.from({ length: n + 1 }, (_, i) => {
        const lx = x0 + i * span;
        return (
          <g key={i}>
            <path d={`M${fmt(lx)},${deck} L${fmt(lx)},${deck - 110}`} stroke={K} strokeWidth={w * 0.9} />
            <Plate d={`M${fmt(lx - 12)},${deck - 110} L${fmt(lx + 12)},${deck - 110} L${fmt(lx + 8)},${deck - 136} L${fmt(lx - 8)},${deck - 136} Z`} fill={ink.mustard} w={w * 0.6} off={off * 0.3} />
          </g>
        );
      })}
    </g>
  );
};
