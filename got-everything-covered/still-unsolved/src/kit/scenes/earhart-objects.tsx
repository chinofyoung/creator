import React from "react";
import { rng } from "../inks";
import { clamp01 } from "../anim";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";
import { Cutter, Headphones, Receiver, SwellLines } from "./earhart-shapes";

/**
 * Beat 5: the cutter Itasca lying offshore at dawn, masts and radio aerials dark against a pale
 * band of first light, calm sea. drift 0..1 slides the swell and the cloud bands.
 */
export const ItascaCutter: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("eaitasca");
  const hz = 400;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D1} />
          <stop offset="0.6" stopColor={D3} />
          <stop offset="1" stopColor={D6} />
        </linearGradient>
        <linearGradient id={id("sea")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
        <Blur id={id("b")} sd={10} />
      </defs>
      <rect width={800} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={hz} bands={7} maxR={2.8} minR={0.4} color={D0} opacity={0.4} />
      <g fill={D2} opacity={0.6} filter={`url(#${id("b")})`}>
        <rect x={-60 + drift * 40} y={250} width={520} height={18} rx={9} />
        <rect x={380 + drift * 30} y={300} width={500} height={14} rx={7} />
      </g>
      <ellipse cx={560} cy={hz} rx={300} ry={40} fill={D6} opacity={0.7} filter={`url(#${id("b")})`} />
      <rect y={hz} width={800} height={620 - hz} fill={`url(#${id("sea")})`} />
      <HalftoneBands id={id("sht")} x={0} y={hz} w={800} h={620 - hz} bands={5} maxR={2.6} minR={0.6} color={D0} opacity={0.45} dir="up" />
      <path d={`M470,${hz} L650,${hz} L720,620 L400,620 Z`} fill={D5} opacity={0.2} />
      <SwellLines seed={731} y0={hz + 4} y1={620} n={80} dx={drift * 30} color={D5} />
      <g transform={`translate(390,${hz + 6}) scale(1.05)`}>
        <ellipse cx={0} cy={4} rx={250} ry={6} fill={D0} opacity={0.5} />
        <Cutter fill={D0} />
      </g>
    </svg>
  );
};

/**
 * Beats 6-7: a 1930s receiver on the radio-room desk under a lamp, its dial lit, headphones lying in
 * front. dim 0..1 darkens the room and kills the dial glow (beat 7, "heard nothing").
 * drift 0..1 breathes the lamp light.
 */
export const RadioSet: React.FC<SceneProps & { dim?: number }> = ({ w, h, drift = 0, dim = 0 }) => {
  const id = useIds("earadio");
  const d = clamp01(dim);
  const desk = 470;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("lamp")} cx={0.5 + drift * 0.02} cy="0.4" r="0.65">
          <stop offset="0" stopColor={D4} />
          <stop offset="1" stopColor={D0} />
        </radialGradient>
        <linearGradient id={id("desk")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D3} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.6} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={800} height={desk} fill={`url(#${id("lamp")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={desk} bands={6} maxR={2.6} minR={0.6} color={D0} opacity={0.4} />
      {/* wall panel seams */}
      <g stroke={D1} strokeWidth={3} opacity={0.5}>
        <line x1={120} y1={0} x2={120} y2={desk} />
        <line x1={680} y1={0} x2={680} y2={desk} />
      </g>
      <rect y={desk} width={800} height={620 - desk} fill={`url(#${id("desk")})`} />
      <rect y={desk} width={800} height={5} fill={D4} opacity={0.6} />
      <HalftoneBands id={id("dht")} x={0} y={desk} w={800} h={620 - desk} bands={3} maxR={2.4} minR={0.8} color={D0} opacity={0.4} dir="up" />
      {/* glow of the dial on the wall behind */}
      <circle cx={330} cy={280} r={150} fill={`url(#${id("halo")})`} opacity={1 - d} />
      <g transform={`translate(380,${desk + 2}) scale(0.84)`}>
        <Receiver id={id("rx")} fill={D0} face={D2} glow={1 - d} />
      </g>
      {/* headphones lying on the desk, cord back to the set */}
      <g transform={`translate(662,${desk + 66}) scale(0.78)`}>
        <Headphones fill={D0} cord={[-80, -70]} />
      </g>
      <rect width={800} height={620} fill={D0} opacity={0.62 * d} />
    </svg>
  );
};

/** The plane-shaped return in SonarStrip (fractions of the 800 x 620 box): centre and half-size. */
export const SONAR_BLOB = { x: 470 / 800, y: 420 / 620, rx: 90 / 800, ry: 60 / 620 };

/**
 * Beat 10: a strip of side-scan sonar printout. Dark water column along the track, speckled seabed
 * either side, and one bright plane-shaped return with its acoustic shadow (it proved to be rock).
 * Paper margins carry range ticks only, no type. drift 0..1 scrolls the speckle a little.
 */
export const SonarStrip: React.FC<SceneProps> = ({ w, h, drift = 0 }) => {
  const id = useIds("easonar");
  const top = 80;
  const bot = 540;
  const nadir = 300;
  const bx = SONAR_BLOB.x * 800;
  const by = SONAR_BLOB.y * 620;
  const r = rng(741);
  const speck = Array.from({ length: 900 }).map(() => {
    const y = top + r() * (bot - top);
    const near = 1 - Math.min(1, Math.abs(y - nadir) / 240);
    return { x: r() * 820 - 10, y, rr: 0.8 + r() * 2.2, o: 0.15 + near * 0.45 * r(), c: r() > 0.5 ? D5 : D3 };
  });
  const sx = drift * 30;
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("bed")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D1} />
          <stop offset="0.45" stopColor={D3} />
          <stop offset="0.5" stopColor={D0} />
          <stop offset="0.55" stopColor={D3} />
          <stop offset="1" stopColor={D1} />
        </linearGradient>
        <Blur id={id("b3")} sd={4.5} />
        <Blur id={id("b6")} sd={6} />
        <clipPath id={id("clip")}>
          <rect x={0} y={top} width={800} height={bot - top} />
        </clipPath>
      </defs>
      {/* the paper strip */}
      <rect width={800} height={620} fill={D5} />
      <g stroke={D1} strokeWidth={2}>
        {Array.from({ length: 21 }).map((_, i) => (
          <g key={i}>
            <line x1={i * 40} y1={top - (i % 5 === 0 ? 30 : 14)} x2={i * 40} y2={top} />
            <line x1={i * 40} y1={bot} x2={i * 40} y2={bot + (i % 5 === 0 ? 30 : 14)} />
          </g>
        ))}
      </g>
      <g fill={D2}>
        {Array.from({ length: 27 }).map((_, i) => (
          <g key={i}>
            <circle cx={15 + i * 30} cy={22} r={6} />
            <circle cx={15 + i * 30} cy={598} r={6} />
          </g>
        ))}
      </g>
      <g clipPath={`url(#${id("clip")})`}>
        <rect x={0} y={top} width={800} height={bot - top} fill={`url(#${id("bed")})`} />
        <g>
          {speck.map((s, i) => (
            <circle key={i} cx={((s.x + sx) % 820) - 10} cy={s.y} r={s.rr} fill={s.c} opacity={s.o} />
          ))}
        </g>
        {/* water column along the track */}
        <rect x={0} y={nadir - 22} width={800} height={44} fill={D0} />
        <g stroke={D4} strokeWidth={1.4} strokeDasharray="10 8" opacity={0.45}>
          {[nadir - 120, nadir - 220, nadir + 120, nadir + 220].map((y) => (
            <line key={y} x1={0} y1={y} x2={800} y2={y} />
          ))}
        </g>
        {/* acoustic shadow behind the target, away from the track */}
        <path d={`M${bx - 92},${by + 14} L${bx + 92},${by + 14} L${bx + 120},${bot} L${bx - 120},${bot} Z`} fill={D0} opacity={0.75} filter={`url(#${id("b6")})`} />
        {/* the bright, plane-shaped return */}
        <g fill={D6} filter={`url(#${id("b3")})`}>
          <path d={`M${bx - 90},${by - 2} L${bx + 90},${by - 8} L${bx + 86},${by + 10} L${bx - 86},${by + 14} Z`} />
          <path d={`M${bx - 12},${by - 54} L${bx + 12},${by - 54} L${bx + 8},${by + 58} L${bx - 8},${by + 58} Z`} />
          <path d={`M${bx - 36},${by + 44} L${bx + 34},${by + 42} L${bx + 32},${by + 54} L${bx - 34},${by + 56} Z`} />
          {/* lumpy edges: a natural return, not a clean outline */}
          <ellipse cx={bx - 60} cy={by + 10} rx={20} ry={11} opacity={0.8} />
          <ellipse cx={bx + 52} cy={by - 10} rx={18} ry={10} opacity={0.8} />
          <ellipse cx={bx + 6} cy={by - 30} rx={14} ry={18} opacity={0.7} />
        </g>
        <g fill={D2}>
          {Array.from({ length: 40 }).map((_, i) => (
            <circle key={i} cx={bx - 80 + ((i * 37) % 160)} cy={by - 40 + ((i * 53) % 96)} r={1.6} opacity={0.6} />
          ))}
        </g>
      </g>
      <rect x={0} y={top} width={800} height={2} fill={D0} />
      <rect x={0} y={bot - 2} width={800} height={2} fill={D0} />
    </svg>
  );
};
