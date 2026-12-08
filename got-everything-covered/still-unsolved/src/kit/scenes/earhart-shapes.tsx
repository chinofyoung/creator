import React from "react";
import { rng } from "../inks";
import { D0, D2, D5, D6 } from "./tones";

/**
 * Lockheed Electra 10E in plan view (seen from below or above), centred on (0,0), nose up (-y).
 * Span about 440 (x -220..220), nose y=-152, tail y=150. Twin engines on the wing at x=+-78,
 * twin fins on the tailplane tips. `prop` (default true) draws faint spinning-prop discs.
 */
export const ElectraPlan: React.FC<{ fill?: string; prop?: string }> = ({ fill = D0, prop }) => (
  <g>
    <g fill={fill}>
      {/* wing, straight taper with rounded tips */}
      <path d="M-18,-50 L-200,-40 Q-222,-37 -222,-22 L-216,-4 L-18,30 Z" />
      <path d="M18,-50 L200,-40 Q222,-37 222,-22 L216,-4 L18,30 Z" />
      {/* fuselage */}
      <path d="M0,-152 C14,-150 20,-122 20,-82 L17,40 L6,150 L-6,150 L-17,40 L-20,-82 C-20,-122 -14,-150 0,-152 Z" />
      {/* engine nacelles, ahead of and behind the wing */}
      <path d="M-78,-104 C-66,-104 -64,-88 -64,-70 L-66,36 Q-78,48 -90,36 L-92,-70 C-92,-88 -90,-104 -78,-104 Z" />
      <path d="M78,-104 C90,-104 92,-88 92,-70 L90,36 Q78,48 66,36 L64,-70 C64,-88 66,-104 78,-104 Z" />
      {/* tailplane and the two fins at its tips */}
      <path d="M-6,118 L-80,122 Q-88,126 -84,138 L-6,142 Z" />
      <path d="M6,118 L80,122 Q88,126 84,138 L6,142 Z" />
      <rect x={-86} y={106} width={9} height={48} rx={4} />
      <rect x={77} y={106} width={9} height={48} rx={4} />
    </g>
    {prop ? (
      <g fill={prop} opacity={0.4}>
        <ellipse cx={-78} cy={-108} rx={40} ry={4} />
        <ellipse cx={78} cy={-108} rx={40} ry={4} />
      </g>
    ) : null}
  </g>
);

/**
 * 1930s Navy scout biplane on a single main float (O3U-style), side view, flying right.
 * Centred about (0,0): nose x~110, tail x~-120; float bottom y~62, upper wing y~-44.
 */
export const Floatplane: React.FC<{ fill?: string }> = ({ fill = D0 }) => (
  <g fill={fill}>
    {/* fuselage, radial cowl at the nose, tapering to the tail */}
    <path d="M112,-14 L112,12 L84,16 L-96,4 L-122,0 L-122,-6 L-90,-12 L60,-20 L84,-18 Z" />
    {/* cockpits and tail fin/rudder */}
    <path d="M-104,-6 L-126,-44 L-110,-46 L-86,-10 Z" />
    <rect x={-128} y={-4} width={40} height={6} />
    {/* wings: upper and lower, struts between */}
    <rect x={-6} y={-48} width={92} height={9} rx={4} />
    <rect x={-2} y={10} width={84} height={8} rx={4} />
    <g stroke={fill} strokeWidth={4}>
      <line x1={10} y1={-40} x2={14} y2={12} />
      <line x1={70} y1={-40} x2={72} y2={12} />
      <line x1={36} y1={-40} x2={30} y2={-18} />
      {/* float struts */}
      <line x1={20} y1={16} x2={14} y2={48} />
      <line x1={70} y1={16} x2={72} y2={48} />
    </g>
    {/* the main float */}
    <path d="M-30,50 L96,48 Q114,50 116,56 L100,62 L-20,62 Z" />
    {/* propeller blur */}
    <ellipse cx={116} cy={0} rx={4} ry={34} opacity={0.5} />
  </g>
);

/**
 * Lake-class Coast Guard cutter in profile, waterline at y=0, bow to the right (x~250), stern x~-230.
 * Two tall masts (tops at (-120,-238) and (120,-252)) with radio aerials slung between them,
 * one funnel amidships. `aerial` colours the aerial wires.
 */
export const Cutter: React.FC<{ fill?: string; aerial?: string }> = ({ fill = D0, aerial }) => (
  <g>
    <g stroke={aerial ?? fill} strokeWidth={2} fill="none">
      {/* aerials between the mastheads, with lead-in down to the radio room */}
      <path d="M-120,-232 L120,-246" />
      <path d="M-120,-220 L120,-234" />
      <path d="M-40,-226 L-30,-118 M-20,-228 L-10,-118" />
      {/* stays */}
      <path d="M120,-250 L246,-60 M-120,-236 L-226,-50" />
    </g>
    <g fill={fill}>
      <rect x={117} y={-252} width={7} height={190} />
      <rect x={-123} y={-238} width={6} height={170} />
      <rect x={110} y={-200} width={22} height={4} />
      <rect x={-130} y={-190} width={20} height={4} />
      {/* funnel */}
      <path d="M-14,-90 L-8,-160 L24,-160 L28,-90 Z" />
      <rect x={-12} y={-166} width={38} height={8} />
      {/* bridge, deckhouse, radio room */}
      <rect x={40} y={-122} width={70} height={36} />
      <rect x={34} y={-130} width={84} height={10} />
      <rect x={-90} y={-90} width={190} height={30} />
      <rect x={-60} y={-118} width={44} height={30} />
      {/* deck gun forward */}
      <rect x={160} y={-80} width={20} height={14} />
      <rect x={176} y={-76} width={34} height={4} />
      {/* hull: raised fo'c'sle, flared bow, cruiser stern */}
      <path d="M-230,-44 L-120,-50 L120,-54 L140,-66 L256,-74 L240,0 L-206,0 Q-226,-16 -230,-44 Z" />
    </g>
  </g>
);

/**
 * 1930s communications receiver, front view, base centre at (0,0): cabinet x -220..220, y -280..0.
 * A big tuning dial window (centre (-60,-170), r 62) lit by `glow` 0..1, knobs, a meter and switches.
 */
export const Receiver: React.FC<{ fill?: string; face?: string; glow?: number; id: string }> = ({ fill = D0, face = D2, glow = 1, id }) => (
  <g>
    <defs>
      <radialGradient id={`${id}dial`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor={D6} />
        <stop offset="1" stopColor={D5} />
      </radialGradient>
    </defs>
    {/* cabinet and front panel */}
    <rect x={-226} y={-288} width={452} height={288} rx={10} fill={fill} />
    <rect x={-206} y={-268} width={412} height={250} rx={6} fill={face} />
    {/* dial window, lit */}
    <circle cx={-60} cy={-170} r={70} fill={fill} />
    <circle cx={-60} cy={-170} r={62} fill={`url(#${id}dial)`} opacity={0.15 + 0.85 * glow} />
    <g stroke={fill} strokeWidth={3} opacity={0.75}>
      {Array.from({ length: 13 }).map((_, i) => {
        const a = Math.PI * (0.85 + (i / 12) * 1.3);
        return <line key={i} x1={-60 + Math.cos(a) * 46} y1={-170 + Math.sin(a) * 46} x2={-60 + Math.cos(a) * 58} y2={-170 + Math.sin(a) * 58} />;
      })}
    </g>
    <line x1={-60} y1={-170} x2={-26} y2={-216} stroke={fill} strokeWidth={4} />
    <circle cx={-60} cy={-170} r={8} fill={fill} />
    {/* signal meter */}
    <rect x={70} y={-236} width={104} height={64} rx={4} fill={fill} />
    <rect x={78} y={-228} width={88} height={48} rx={3} fill={D5} opacity={0.15 + 0.7 * glow} />
    <line x1={122} y1={-182} x2={146} y2={-220} stroke={fill} strokeWidth={3} />
    {/* knobs and switches */}
    <g fill={fill}>
      {[-170, -60, 50, 160].map((x) => (
        <g key={x}>
          <circle cx={x} cy={-58} r={x === -60 ? 30 : 22} />
          <rect x={x - 3} y={-58 - (x === -60 ? 26 : 18)} width={6} height={12} fill={face} />
        </g>
      ))}
      {[80, 112, 144].map((x) => (
        <rect key={x} x={x - 6} y={-142} width={12} height={26} rx={3} />
      ))}
    </g>
    {/* phone jack */}
    <circle cx={186} cy={-130} r={8} fill={fill} />
    {/* cabinet feet */}
    <rect x={-210} y={0} width={30} height={10} fill={fill} />
    <rect x={180} y={0} width={30} height={10} fill={fill} />
  </g>
);

/** Old over-ear headphones lying flat, band centre at (0,0); cups at x=+-80. cord runs off to `cord`. */
export const Headphones: React.FC<{ fill?: string; cord: [number, number] }> = ({ fill = D0, cord }) => (
  <g>
    <path d="M-80,0 Q-90,-80 0,-92 Q90,-80 80,0" fill="none" stroke={fill} strokeWidth={12} strokeLinecap="round" />
    <path d={`M-80,26 Q-140,70 ${(cord[0] - 80) / 2},${cord[1] + 30} T${cord[0]},${cord[1]}`} fill="none" stroke={fill} strokeWidth={5} />
    <g fill={fill}>
      <ellipse cx={-82} cy={12} rx={40} ry={26} />
      <ellipse cx={82} cy={12} rx={40} ry={26} />
    </g>
    <g fill={D2}>
      <ellipse cx={-82} cy={8} rx={22} ry={13} />
      <ellipse cx={82} cy={8} rx={22} ry={13} />
    </g>
  </g>
);

/** Broken swell lines over a sea band (aerial or oblique), drifting by dx. */
export const SwellLines: React.FC<{ seed: number; y0: number; y1: number; n?: number; dx?: number; color?: string; persp?: boolean }> = ({
  seed,
  y0,
  y1,
  n = 70,
  dx = 0,
  color = D5,
  persp = true,
}) => {
  const r = rng(seed);
  const lines = Array.from({ length: n }).map(() => {
    const t = persp ? Math.pow(r(), 1.4) : r();
    const y = y0 + t * (y1 - y0);
    const k = persp ? t : 0.6;
    return { x: r() * 860 - 30, y, w: 14 + k * 80 + r() * 30, c: 6 + k * 10, o: 0.12 + k * 0.28 };
  });
  return (
    <g fill="none" stroke={color} strokeLinecap="round">
      {lines.map((v, i) => {
        const x = v.x + dx * (0.4 + (i % 3) * 0.3);
        return <path key={i} d={`M${x},${v.y} Q${x + v.w / 2},${v.y - v.c * 0.4} ${x + v.w},${v.y}`} strokeWidth={1.4 + v.o * 3} opacity={v.o} />;
      })}
    </g>
  );
};
