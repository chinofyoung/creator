import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { rng } from "../../../kit/inks";
import { TYPE } from "../../../kit/fonts";
import { clamp01 } from "../../../kit/anim";
import { RED } from "../../../kit/inks";
import { Blur, D0, D1, D2, D3, D4, D5, D6, FH, FigSvg, FigureScene, FW, HalftoneBands, LampBg, NightSky, RainW, useIds } from "../../figures/common";
import { Silhouette, Skeleton } from "../../figures/common";
import { LH, LW } from "../../kit/frame";

// LF01 episode-only duotone prints that the figures library does not have: the Portland terminal at
// dusk (1.1), the 727 seat plan with row 18 (1.4), the cockpit from behind (1.9), plus the screen-space
// rain-on-the-window light for the desk (C.1). Same conventions as src/longform/figures: 1100 x 620
// viewBox that slices to fill its box, slate tones only, red only as marker marks.

/** Cold window light with rain running down it, thrown across the desk (screen space, over the desk). */
export const WindowRain: React.FC<{ opacity?: number; x?: number; y?: number; w?: number; h?: number }> = ({ opacity = 1, x = 1060, y = 40, w = 760, h = 560 }) => {
  const f = useCurrentFrame();
  const r = rng(905);
  const drops = Array.from({ length: 46 }).map(() => ({ x: r() * w, y0: r() * h, v: 1.2 + r() * 3.5, l: 18 + r() * 60, wd: 1 + r() * 2.2 }));
  const id = "dbcwinrain";
  return (
    <AbsoluteFill style={{ opacity, pointerEvents: "none", mixBlendMode: "screen" }}>
      <svg width={LW} height={LH} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id={`${id}b`}>
            <feGaussianBlur stdDeviation={22} />
          </filter>
          <filter id={`${id}s`}>
            <feGaussianBlur stdDeviation={1.2} />
          </filter>
          <clipPath id={`${id}c`}>
            <path d={`M${x},${y} L${x + w},${y + 40} L${x + w - 90},${y + h} L${x - 140},${y + h - 50} Z`} />
          </clipPath>
        </defs>
        {/* the pale skewed window shape (four panes) */}
        <g filter={`url(#${id}b)`} opacity={0.16}>
          <path d={`M${x},${y} L${x + w},${y + 40} L${x + w - 90},${y + h} L${x - 140},${y + h - 50} Z`} fill="#8e9ba6" />
        </g>
        <g clipPath={`url(#${id}c)`}>
          <g stroke="#0a0c0f" strokeWidth={26} opacity={0.5} filter={`url(#${id}b)`}>
            <line x1={x + w * 0.46} y1={y} x2={x + w * 0.38} y2={y + h} />
            <line x1={x - 60} y1={y + h * 0.5} x2={x + w} y2={y + h * 0.55} />
          </g>
          <g stroke="#c4c6c0" strokeLinecap="round" opacity={0.32} filter={`url(#${id}s)`}>
            {drops.map((d, i) => {
              const yy = ((d.y0 + f * d.v) % (h + 80)) + y - 40;
              return <line key={i} x1={x + d.x - (yy - y) * 0.16} y1={yy} x2={x + d.x - (yy - y) * 0.16 + 2} y2={yy + d.l} strokeWidth={d.wd} />;
            })}
          </g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** 1.1: a low 1960s/70s terminal at dusk in the rain, glass wall lit, control tower, a parked jet's tail. */
export const TerminalDusk: React.FC<FigureScene> = ({ w, h, drift = 0 }) => {
  const id = useIds("dbcterm");
  const hz = 380;
  const r = rng(911);
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={10} />
        <Blur id={id("b3")} sd={3} />
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D1} />
          <stop offset="0.65" stopColor={D3} />
          <stop offset="1" stopColor={D4} />
        </linearGradient>
        <linearGradient id={id("wet")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={D2} />
          <stop offset="1" stopColor={D0} />
        </linearGradient>
      </defs>
      <rect width={FW} height={hz} fill={`url(#${id("sky")})`} />
      <HalftoneBands id={id("skyht")} x={0} y={0} w={FW} h={hz} bands={6} maxR={2.8} minR={0.6} color={D0} opacity={0.4} />
      {/* low dusk cloud bands */}
      <g filter={`url(#${id("b")})`} opacity={0.6}>
        {[0, 1, 2].map((i) => (
          <ellipse key={i} cx={200 + i * 380 - drift * 60} cy={120 + i * 40} rx={300} ry={26} fill={D2} />
        ))}
      </g>
      {/* control tower */}
      <g fill={D0}>
        <rect x={860} y={150} width={36} height={hz - 150} />
        <path d={`M836,150 L920,150 L912,112 L844,112 Z`} />
        <rect x={846} y={96} width={64} height={16} />
        <rect x={874} y={70} width={4} height={26} />
      </g>
      <rect x={848} y={118} width={60} height={22} fill={D5} opacity={0.75} />
      {/* the terminal: a long low box, glass curtain wall lit from inside */}
      <rect x={60} y={250} width={720} height={hz - 250} fill={D0} />
      <rect x={40} y={236} width={760} height={18} fill={D1} />
      <rect x={80} y={270} width={680} height={hz - 290} fill={D5} opacity={0.7} />
      <rect x={80} y={270} width={680} height={hz - 290} fill={D6} opacity={0.25} filter={`url(#${id("b3")})`} />
      <g fill={D0}>
        {Array.from({ length: 18 }).map((_, i) => (
          <rect key={i} x={80 + i * 40} y={270} width={5} height={hz - 290} />
        ))}
        <rect x={80} y={312} width={680} height={4} />
        {/* people inside the glass, tiny dark figures */}
        {Array.from({ length: 9 }).map((_, i) => {
          const px = 110 + r() * 620;
          return (
            <g key={`p${i}`}>
              <circle cx={px} cy={hz - 46} r={5} />
              <rect x={px - 6} y={hz - 41} width={12} height={22} rx={3} />
            </g>
          );
        })}
      </g>
      {/* a parked jet's tail fin behind the far end */}
      <path d={`M960,${hz} L986,250 L1032,246 L1018,${hz} Z`} fill={D1} />
      <rect x={978} y={300} width={40} height={10} fill={D3} opacity={0.6} />
      {/* wet apron and reflections */}
      <rect y={hz} width={FW} height={FH - hz} fill={`url(#${id("wet")})`} />
      <g opacity={0.45} filter={`url(#${id("b3")})`}>
        <rect x={80} y={hz + 8} width={680} height={70 + drift * 6} fill={D5} opacity={0.5} />
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={80 + i * 80} y={hz + 6} width={6} height={110} fill={D0} />
        ))}
        <rect x={850} y={hz + 6} width={60} height={60} fill={D5} opacity={0.4} />
      </g>
      <HalftoneBands id={id("wht")} x={0} y={hz} w={FW} h={FH - hz} bands={4} maxR={2.6} minR={0.8} color={D0} opacity={0.4} dir="up" />
      {/* apron lamp posts */}
      {[300, 640].map((lx) => (
        <g key={lx}>
          <rect x={lx - 2} y={hz + 30} width={4} height={140} fill={D0} />
          <circle cx={lx} cy={hz + 30} r={22} fill={D6} opacity={0.45} filter={`url(#${id("b3")})`} />
        </g>
      ))}
      <RainW seed={912} n={150} opacity={0.3} slant={0.12} drift={drift} />
    </FigSvg>
  );
};

/** Row x-centre (viewBox units) in the seat plan, rows 1..18. Row 18 is the last row (FACTS: 18-E, last row). */
export const PLAN_ROWS = 18;
export const planRowX = (row: number) => 200 + (row - 1) * 40;
export const PLAN_CY = 310;

/**
 * 1.4: a schematic 727 seat plan seen from above: nose left, tail and aft airstair right, 3+3 seats per row,
 * rows numbered along the aisle. mark 0..1 draws a red marker ring around row 18 (`markRow`).
 */
export const CabinPlan: React.FC<FigureScene & { mark?: number; markRow?: number }> = ({ w, h, mark = 0, markRow = 18 }) => {
  const id = useIds("dbcplan");
  const cy = PLAN_CY;
  const half = 112;
  const seats = [-96, -66, -36, 36, 66, 96];
  const mx = planRowX(markRow);
  const m = clamp01(mark);
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={8} />
      </defs>
      <LampBg id={id} cx={0.5} cy={0.45} r={0.8} hi={D3} lo={D1} />
      {/* faint drafting grid */}
      <g stroke={D4} strokeWidth={1} opacity={0.18}>
        {Array.from({ length: 23 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 50} y1={0} x2={i * 50} y2={FH} />
        ))}
        {Array.from({ length: 13 }).map((_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 50} x2={FW} y2={i * 50} />
        ))}
      </g>
      {/* wings and tailplane */}
      <g fill={D2} stroke={D5} strokeWidth={2} opacity={0.85}>
        <path d={`M440,${cy - half} L560,${cy - half - 210} L640,${cy - half - 210} L620,${cy - half} Z`} />
        <path d={`M440,${cy + half} L560,${cy + half + 210} L640,${cy + half + 210} L620,${cy + half} Z`} />
        <path d={`M1000,${cy - 30} L1050,${cy - 150} L1080,${cy - 150} L1070,${cy - 30} Z`} />
        <path d={`M1000,${cy + 30} L1050,${cy + 150} L1080,${cy + 150} L1070,${cy + 30} Z`} />
      </g>
      {/* fuselage outline */}
      <path
        d={`M150,${cy - half} L960,${cy - half} Q1040,${cy - half + 10} 1090,${cy - 22} L1090,${cy + 22} Q1040,${cy + half - 10} 960,${cy + half} L150,${cy + half} Q40,${cy + half - 10} 18,${cy} Q40,${cy - half + 10} 150,${cy - half} Z`}
        fill={D1}
        stroke={D5}
        strokeWidth={3}
      />
      {/* side engines at the tail */}
      <g fill={D2} stroke={D5} strokeWidth={2}>
        <rect x={930} y={cy - half - 38} width={110} height={30} rx={12} />
        <rect x={930} y={cy + half + 8} width={110} height={30} rx={12} />
      </g>
      {/* cockpit and galley block */}
      <path d={`M60,${cy - 40} L140,${cy - 70} L140,${cy + 70} L60,${cy + 40} Z`} fill={D2} opacity={0.8} />
      {/* seats */}
      {Array.from({ length: PLAN_ROWS }).map((_, i) => {
        const x = planRowX(i + 1);
        return (
          <g key={i}>
            {seats.map((dy, k) => (
              <rect key={k} x={x - 13} y={cy + dy - 12} width={26} height={24} rx={5} fill={D4} stroke={D0} strokeWidth={1.5} />
            ))}
            <text x={x} y={cy + 6} textAnchor="middle" fontFamily={TYPE} fontSize={14} fill={D6} opacity={0.9}>
              {i + 1}
            </text>
          </g>
        );
      })}
      {/* aft airstair, hatched, under the tail */}
      <g stroke={D6} strokeWidth={2} opacity={0.8}>
        <rect x={960} y={cy - 18} width={92} height={36} fill="none" strokeDasharray="6 4" />
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={968 + i * 11} y1={cy - 14} x2={968 + i * 11} y2={cy + 14} />
        ))}
      </g>
      <text x={1006} y={cy + 44} textAnchor="middle" fontFamily={TYPE} fontSize={13} fill={D6} opacity={0.85}>
        AFT STAIR
      </text>
      {/* red marker ring on the marked row */}
      {m > 0 ? (
        <ellipse
          cx={mx}
          cy={cy}
          rx={38}
          ry={142}
          transform={`rotate(-4 ${mx} ${cy})`}
          fill="none"
          stroke={RED}
          strokeWidth={7}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={`${m * 1.08} 2`}
          opacity={0.92}
        />
      ) : null}
    </FigSvg>
  );
};

/** A crew member seen from behind in the cockpit seat: head with headset, shoulders, seat back. */
const PilotBack: React.FC<{ x: number; y: number; s?: number; turn?: number }> = ({ x, y, s = 1, turn = 0 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {/* seat back */}
    <rect x={-92} y={-40} width={184} height={260} rx={30} fill={D1} />
    <rect x={-80} y={-30} width={160} height={30} rx={12} fill={D2} opacity={0.6} />
    {/* shoulders and head */}
    <path d={`M-110,180 Q-104,40 -40,22 L40,22 Q104,40 110,180 Z`} fill={D0} />
    <g transform={`rotate(${turn} 0 -20)`}>
      <ellipse cx={0} cy={-40} rx={42} ry={50} fill={D0} />
      {/* headset band and cup */}
      <path d="M-44,-46 Q0,-104 44,-46" stroke={D3} strokeWidth={6} fill="none" />
      <rect x={-52} y={-56} width={16} height={30} rx={6} fill={D2} />
      <rect x={36} y={-56} width={16} height={30} rx={6} fill={D2} />
    </g>
    {/* rim light from the panel */}
    <path d={`M-40,22 L40,22 Q100,38 108,120`} stroke={D4} strokeWidth={3} fill="none" opacity={0.6} />
  </g>
);

/**
 * 1.9: the 727 cockpit from behind at night: rain on the windscreen, a glow of instruments, two crew
 * silhouettes in headsets, and the radio on the centre pedestal. radio 0..1 = the radio's glow.
 */
export const CockpitBack: React.FC<FigureScene & { radio?: number }> = ({ w, h, drift = 0, radio = 0.4 }) => {
  const id = useIds("dbccock");
  const rd = clamp01(radio);
  const r = rng(921);
  const lights = Array.from({ length: 26 }).map(() => ({ x: 160 + r() * 780, y: 228 + r() * 26, s: 1 + r() * 2.2 }));
  return (
    <FigSvg w={w} h={h}>
      <defs>
        <Blur id={id("b")} sd={14} />
        <Blur id={id("b3")} sd={3} />
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={D6} stopOpacity={0.9} />
          <stop offset="1" stopColor={D6} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={FW} height={FH} fill={D0} />
      {/* windscreen: night sky, distant ground lights, rain */}
      <g>
        <NightSky id={id} top={D0} mid={D1} bottom={D2} h={260} />
        <g filter={`url(#${id("b3")})`}>
          {lights.map((l, i) => (
            <circle key={i} cx={l.x - drift * 40} cy={l.y} r={l.s} fill={D6} opacity={0.5 + 0.5 * Math.sin(i * 1.7 + drift * 20) ** 2} />
          ))}
        </g>
        <RainW seed={922} n={90} opacity={0.32} slant={-0.6} drift={drift * 1.6} len={0.7} />
      </g>
      {/* window frames (cockpit glazing) */}
      <path d={`M0,0 L${FW},0 L${FW},120 L960,90 L820,270 L560,282 L540,282 L280,270 L140,90 L0,120 Z`} fill={D0} />
      <path d={`M140,90 L280,270 M960,90 L820,270 M540,282 L548,80`} stroke={D0} strokeWidth={22} />
      <path d={`M0,260 L${FW},260 L${FW},${FH} L0,${FH} Z`} fill={D0} />
      {/* glare shield and instrument panel */}
      <path d={`M60,300 Q550,250 1040,300 L1040,340 Q550,300 60,340 Z`} fill={D1} />
      <g>
        {Array.from({ length: 14 }).map((_, i) => {
          const x = 150 + i * 60;
          const y = 356 + (i % 2) * 34;
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={15} fill={D2} />
              <circle cx={x} cy={y} r={11} fill={D3} opacity={0.75} />
              <line x1={x} y1={y} x2={x + 7 * Math.cos(i + drift * 3)} y2={y - 7 * Math.sin(i + drift * 3)} stroke={D6} strokeWidth={2} />
            </g>
          );
        })}
      </g>
      {/* panel spill light */}
      <ellipse cx={550} cy={380} rx={520} ry={90} fill={D4} opacity={0.18} filter={`url(#${id("b")})`} />
      {/* the two crew, backs to us */}
      <PilotBack x={300} y={470} s={1.08} turn={-4} />
      <PilotBack x={800} y={470} s={1.08} turn={5} />
      {/* centre pedestal and the radio */}
      <path d={`M480,${FH} L500,420 L600,420 L620,${FH} Z`} fill={D1} />
      <rect x={508} y={436} width={84} height={44} rx={4} fill={D2} />
      <rect x={516} y={446} width={68} height={14} fill={D6} opacity={0.35 + 0.6 * rd} />
      <circle cx={530} cy={470} r={4} fill={D5} />
      <circle cx={570} cy={470} r={4} fill={D5} />
      <ellipse cx={550} cy={452} rx={150} ry={80} fill={`url(#${id("glow")})`} opacity={0.15 + 0.55 * rd} />
      {/* rim on the crew's near shoulders from the radio */}
      <g opacity={0.25 + 0.5 * rd}>
        <path d="M404,610 Q412,540 344,510" stroke={D5} strokeWidth={3} fill="none" />
        <path d="M696,610 Q688,540 756,510" stroke={D5} strokeWidth={3} fill="none" />
      </g>
      <HalftoneBands id={id("ht")} x={0} y={260} w={FW} h={FH - 260} bands={5} maxR={2.4} minR={0.6} color={D0} opacity={0.4} dir="up" />
    </FigSvg>
  );
};

/** Side-view skeleton lerp (same view and facing), for small pose changes such as an arm lowering. */
export const lerpSkeleton = (a: Skeleton, b: Skeleton, t: number): Skeleton => {
  const k = clamp01(t);
  const P = (p: [number, number], q: [number, number]): [number, number] => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  const L = (p: [[number, number], [number, number]], q: [[number, number], [number, number]]): [[number, number], [number, number]] => [P(p[0], q[0]), P(p[1], q[1])];
  return { ...a, head: P(a.head, b.head), neck: P(a.neck, b.neck), hip: P(a.hip, b.hip), armFar: L(a.armFar, b.armFar), armNear: L(a.armNear, b.armNear), legFar: L(a.legFar, b.legFar), legNear: L(a.legNear, b.legNear) };
};

export { Silhouette };
