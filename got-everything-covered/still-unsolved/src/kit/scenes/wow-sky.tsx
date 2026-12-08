import React from "react";
import { rng } from "../inks";
import { clamp01 } from "../anim";
import { Blur, D0, D1, D2, D3, D4, D5, D6, HalftoneBands, SceneProps, sceneSvg, useIds } from "./tones";

// SkySweep geometry in the 800 x 620 box.
const GROUND = 540;
const CX = 400;
const DOME = 410;
const PATH_R = 350;
const A0 = 160; // source path start angle (deg, from +x, counter-clockwise)
const A1 = 20;
const deg = (a: number) => (a * Math.PI) / 180;
const onArc = (r: number, a: number): [number, number] => [CX + r * Math.cos(deg(a)), GROUND - r * Math.sin(deg(a))];
const BEAM_HALF = 6; // half-width of the fixed beam, degrees
// intensity inset (top-left)
const INSET = { x: 44, y: 40, w: 250, h: 130 };

/** The source point in SkySweep for a given sweep 0..1 (fractions of the 800 x 620 box). 0.5 is mid-beam. */
export const skySweepSource = (sweep: number) => {
  const [x, y] = onArc(PATH_R, A0 + (A1 - A0) * clamp01(sweep));
  return { x: x / 800, y: y / 620 };
};

/** SkySweep anchors (fractions of the 800 x 620 viewBox; exact only in an 800:620 box): beamTop = where the fixed beam meets the sky dome; inset = the intensity graph box. */
export const SKY_SWEEP = {
  beamTop: { x: CX / 800, y: (GROUND - DOME) / 620 },
  inset: { x: INSET.x / 800, y: INSET.y / 620, w: INSET.w / 800, h: INSET.h / 620 },
};

/**
 * Beat 5: a small diagram print. Big Ear's beam points fixed up at the sky while a fixed source drifts
 * across with Earth's rotation; an inset trace rises and falls as the source crosses the beam (72 s).
 * sweep 0..1 moves the source along its path (0.5 = centre of the beam) and draws the trace that far.
 */
export const SkySweep: React.FC<SceneProps & { sweep?: number }> = ({ w, h, sweep = 0.5 }) => {
  const id = useIds("wowsweep");
  const s = clamp01(sweep);
  const [sx, sy] = onArc(PATH_R, A0 + (A1 - A0) * s);
  const inBeam = Math.abs(A0 + (A1 - A0) * s - 90) < BEAM_HALF + 2;
  const [l1x, l1y] = onArc(DOME, 90 + BEAM_HALF);
  const [r1x, r1y] = onArc(DOME, 90 - BEAM_HALF);
  const arcD = (r: number, a: number, b: number) => {
    const [x0, y0] = onArc(r, a);
    const [x1, y1] = onArc(r, b);
    return `M${x0},${y0} A${r},${r} 0 0 1 ${x1},${y1}`;
  };
  const [ex, ey] = onArc(PATH_R, A1);
  const [px, py] = onArc(PATH_R, A1 + 6);
  const head = Math.atan2(ey - py, ex - px);
  const gauss = (t: number) => Math.exp(-Math.pow((t - 0.5) / 0.13, 2));
  const trace = (upTo: number) => {
    const n = 60;
    let d = "";
    for (let i = 0; i <= n * upTo; i++) {
      const t = i / n;
      const x = INSET.x + 16 + t * (INSET.w - 32);
      const y = INSET.y + INSET.h - 18 - gauss(t) * (INSET.h - 36);
      d += `${i === 0 ? "M" : " L"}${x.toFixed(1)},${y.toFixed(1)}`;
    }
    return d;
  };
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <linearGradient id={id("paper")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={D6} />
          <stop offset="1" stopColor={D4} />
        </linearGradient>
        <linearGradient id={id("beam")} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={D2} stopOpacity={0.9} />
          <stop offset="1" stopColor={D3} stopOpacity={0.35} />
        </linearGradient>
        <Blur id={id("b")} sd={8} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("paper")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={5} maxR={1.8} minR={0.4} color={D3} opacity={0.3} dir="up" />
      {/* sky dome and the source's path across it */}
      <path d={arcD(DOME, 178, 2)} fill="none" stroke={D3} strokeWidth={2.5} strokeDasharray="10 8" />
      <path d={arcD(PATH_R, A0, A1)} fill="none" stroke={D2} strokeWidth={3} strokeDasharray="3 9" strokeLinecap="round" />
      <path d={`M${ex - 20 * Math.cos(head - 0.5)},${ey - 20 * Math.sin(head - 0.5)} L${ex},${ey} L${ex - 20 * Math.cos(head + 0.5)},${ey - 20 * Math.sin(head + 0.5)}`} stroke={D2} strokeWidth={3} fill="none" />
      {/* the fixed beam */}
      <path d={`M${CX - 8},${GROUND - 34} L${l1x},${l1y} L${r1x},${r1y} L${CX + 8},${GROUND - 34} Z`} fill={`url(#${id("beam")})`} />
      <path d={`M${CX - 8},${GROUND - 34} L${l1x},${l1y} M${CX + 8},${GROUND - 34} L${r1x},${r1y}`} stroke={D1} strokeWidth={2.5} />
      {/* the source: a fixed point in the sky, glowing when inside the beam */}
      {inBeam ? <circle cx={sx} cy={sy} r={30} fill={D6} opacity={0.9} filter={`url(#${id("b")})`} /> : null}
      <circle cx={sx} cy={sy} r={16} fill="none" stroke={D0} strokeWidth={3} />
      <circle cx={sx} cy={sy} r={7} fill={D0} />
      {/* ground and a tiny Big Ear */}
      <rect x={0} y={GROUND} width={800} height={620 - GROUND} fill={D2} />
      <HalftoneBands id={id("ght")} x={0} y={GROUND} w={800} h={620 - GROUND} bands={3} maxR={2.2} minR={1} color={D0} opacity={0.45} />
      <g fill={D0}>
        <path d={`M${CX - 90},${GROUND} L${CX - 60},${GROUND} L${CX - 78},${GROUND - 56} L${CX - 106},${GROUND - 52} Z`} />
        <rect x={CX - 60} y={GROUND - 6} width={150} height={6} />
        <path d={`M${CX + 90},${GROUND} Q${CX + 80},${GROUND - 20} ${CX + 92},${GROUND - 38} L${CX + 104},${GROUND - 36} Q${CX + 94},${GROUND - 18} ${CX + 104},${GROUND} Z`} />
        <rect x={CX - 12} y={GROUND - 34} width={24} height={28} />
      </g>
      {/* intensity inset: faint full trace, solid up to now */}
      <rect x={INSET.x} y={INSET.y} width={INSET.w} height={INSET.h} fill={D6} stroke={D2} strokeWidth={3} />
      <line x1={INSET.x + 12} y1={INSET.y + INSET.h - 18} x2={INSET.x + INSET.w - 12} y2={INSET.y + INSET.h - 18} stroke={D2} strokeWidth={2} />
      <g stroke={D2} strokeWidth={2}>
        {[0, 1].map((k) => {
          const x = INSET.x + 16 + (0.5 + (k ? 0.36 : -0.36)) * (INSET.w - 32);
          return <line key={k} x1={x} y1={INSET.y + INSET.h - 26} x2={x} y2={INSET.y + INSET.h - 10} />;
        })}
      </g>
      <path d={trace(1)} fill="none" stroke={D3} strokeWidth={2.5} strokeDasharray="5 5" />
      {s > 0 ? <path d={trace(s)} fill="none" stroke={D0} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" /> : null}
    </svg>
  );
};

// SagittariusChart: RA (hours) / Dec (deg) onto the 800 x 620 box, east (higher RA) to the left.
const RA0 = 18.8;
const DEC0 = -29.6;
const SC = 31;
const cosD = Math.cos(deg(-29.6));
const SX = (ra: number) => 400 - (ra - RA0) * 15 * cosD * SC;
const SY = (dec: number) => 310 - (dec - DEC0) * SC;
// The teapot asterism (approximate J2000 positions and magnitudes).
const STARS: Record<string, [number, number, number]> = {
  gam: [18.097, -30.42, 2.98],
  del: [18.35, -29.83, 2.7],
  eps: [18.403, -34.38, 1.85],
  lam: [18.466, -25.42, 2.81],
  phi: [18.761, -26.99, 3.17],
  sig: [18.921, -26.3, 2.05],
  tau: [19.116, -27.67, 3.32],
  zet: [19.044, -29.88, 2.6],
  eta: [18.294, -36.76, 3.11],
  mu: [18.229, -21.06, 3.86],
  xi: [18.962, -21.11, 3.51],
  omi: [19.078, -21.74, 3.77],
  pi: [19.163, -21.02, 2.89],
};
const LINES: [string, string][] = [
  ["gam", "del"], ["gam", "eps"], ["del", "eps"], ["del", "lam"], ["lam", "phi"], ["del", "phi"],
  ["phi", "sig"], ["sig", "tau"], ["tau", "zet"], ["zet", "phi"], ["zet", "eps"],
];
// Direction of the Wow! signal (one of the two candidate beams, about RA 19h25m, Dec -27.0).
const SOURCE = { x: SX(19.425), y: SY(-26.95) };

/** SagittariusChart anchors (fractions of the 800 x 620 viewBox; exact only in an 800:620 box): source = the signal's direction (red pin). */
export const SAGITTARIUS_POINTS = {
  source: { x: SOURCE.x / 800, y: SOURCE.y / 620 },
  teapot: { x: SX(18.6) / 800, y: SY(-29.5) / 620 },
};

/**
 * Beat 7: a star-chart print of Sagittarius, the "teapot" joined by lines, the Milky Way behind it, and a
 * dashed ring at the direction of the signal (a red Pin goes on top at SAGITTARIUS_POINTS.source).
 * lines 0..1 draws the constellation lines; ring toggles the dashed ring. drift 0..1 twinkles faint stars.
 */
export const SagittariusChart: React.FC<SceneProps & { lines?: number; ring?: boolean }> = ({ w, h, drift = 0, lines = 1, ring = true }) => {
  const id = useIds("wowsgr");
  const r = rng(631);
  const faint = Array.from({ length: 220 }).map(() => ({ x: r() * 800, y: r() * 620, s: Math.pow(r(), 4), p: r() }));
  const L = clamp01(lines);
  return (
    <svg viewBox="0 0 800 620" preserveAspectRatio="xMidYMid slice" style={sceneSvg(w, h)}>
      <defs>
        <radialGradient id={id("sky")} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0" stopColor={D1} />
          <stop offset="1" stopColor={D0} />
        </radialGradient>
        <Blur id={id("b")} sd={26} />
      </defs>
      <rect width={800} height={620} fill={`url(#${id("sky")})`} />
      {/* Milky Way, thickest toward the spout */}
      <path d="M840,520 Q620,420 520,300 Q420,170 240,-30 L520,-30 Q600,160 700,260 Q780,340 840,360 Z" fill={D3} opacity={0.45} filter={`url(#${id("b")})`} />
      <HalftoneBands id={id("ht")} x={0} y={0} w={800} h={620} bands={6} maxR={2.4} minR={0.6} color={D0} opacity={0.4} />
      {/* graticule: RA hours and 5-degree dec circles */}
      <g stroke={D2} strokeWidth={1.3} opacity={0.8} fill="none">
        {[18, 18.5, 19, 19.5].map((ra) => (
          <line key={ra} x1={SX(ra)} y1={0} x2={SX(ra)} y2={620} />
        ))}
        {[-20, -25, -30, -35].map((dec) => (
          <line key={dec} x1={0} y1={SY(dec)} x2={800} y2={SY(dec)} />
        ))}
      </g>
      <g fill={D5}>
        {faint.map((f, i) => (
          <circle key={i} cx={f.x} cy={f.y} r={0.7 + f.s * 1.8} opacity={0.3 + 0.4 * f.s + 0.15 * Math.sin((drift + f.p) * Math.PI * 2)} />
        ))}
      </g>
      {/* constellation lines */}
      {L > 0 ? (
        <g stroke={D4} strokeWidth={3} strokeLinecap="round" opacity={0.85}>
          {LINES.map(([a, b]) => (
            <line
              key={a + b}
              x1={SX(STARS[a][0])}
              y1={SY(STARS[a][1])}
              x2={SX(STARS[a][0]) + (SX(STARS[b][0]) - SX(STARS[a][0])) * L}
              y2={SY(STARS[a][1]) + (SY(STARS[b][1]) - SY(STARS[a][1])) * L}
            />
          ))}
        </g>
      ) : null}
      {/* named stars, size by magnitude */}
      {Object.entries(STARS).map(([k, [ra, dec, mag]]) => {
        const rad = 5 + (4 - mag) * 4;
        return (
          <g key={k}>
            <circle cx={SX(ra)} cy={SY(dec)} r={rad + 5} fill={D1} />
            <circle cx={SX(ra)} cy={SY(dec)} r={rad} fill={D6} />
          </g>
        );
      })}
      {ring ? <circle cx={SOURCE.x} cy={SOURCE.y} r={34} fill="none" stroke={D5} strokeWidth={3} strokeDasharray="8 7" /> : null}
    </svg>
  );
};
