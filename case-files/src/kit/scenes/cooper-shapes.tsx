import React from "react";
import { rng } from "../inks";
import { D0, D1, D2, D5, D6 } from "./tones";

// Shared shapes for the Ep05 (D.B. Cooper) evidence prints. All objects, no faces.

/** Hinge of the ventral airstair on the Jet727 belly, in Jet727 local units. */
export const JET_STAIR_HINGE: [number, number] = [-196, 22];
export const JET_STAIR_LEN = 118;
/** Max swing of the airstair below the belly, in degrees. */
export const JET_STAIR_MAX = 34;

/** Foot of the lowered airstair in Jet727 local units, for stairs 0..1. */
export const jetStairFoot = (stairs: number): [number, number] => {
  const a = (JET_STAIR_MAX * Math.max(0, Math.min(1, stairs)) * Math.PI) / 180;
  return [JET_STAIR_HINGE[0] - JET_STAIR_LEN * Math.cos(a), JET_STAIR_HINGE[1] + JET_STAIR_LEN * Math.sin(a)];
};

/**
 * Boeing 727 in side view, nose to the right. Local units: fuselage centreline y=0, nose tip x~312,
 * tail cone x~-306, T-tail top y~-170, belly y=26. Three rear engines (two side pods, one in the tail),
 * low swept wing. stairs 0..1 swings the rear ventral airstair down from the belly (hinge JET_STAIR_HINGE)
 * and lights the opening. windows lights the cabin row; gear draws the undercarriage (wheels touch y=74).
 */
export const Jet727: React.FC<{ fill?: string; edge?: string; stairs?: number; windows?: boolean; gear?: boolean; glow?: string }> = ({
  fill = D0,
  edge = D2,
  stairs = 0,
  windows = false,
  gear = false,
  glow = D6,
}) => {
  const s = Math.max(0, Math.min(1, stairs));
  const ang = JET_STAIR_MAX * s;
  const [hx, hy] = JET_STAIR_HINGE;
  return (
    <g>
      {gear ? (
        <g fill={fill}>
          <rect x={244} y={20} width={6} height={44} />
          <circle cx={247} cy={64} r={10} />
          <rect x={-34} y={20} width={9} height={40} />
          <circle cx={-38} cy={60} r={14} />
          <circle cx={-20} cy={60} r={14} />
        </g>
      ) : null}
      {/* far wing, receding */}
      <path d="M70,18 L-40,20 L-150,46 L-138,50 L-30,30 L84,26 Z" fill={fill} opacity={0.85} />
      {/* fin and T-tail */}
      <path d="M-150,-24 L-252,-166 L-300,-168 L-302,-16 Z" fill={fill} />
      <path d="M-236,-164 L-346,-182 L-352,-174 L-290,-156 Z" fill={fill} />
      {/* centre engine S-duct intake at the fin root */}
      <path d="M-112,-24 Q-118,-46 -146,-46 L-176,-44 L-184,-24 Z" fill={fill} />
      <path d="M-116,-30 Q-120,-42 -136,-42" stroke={edge} strokeWidth={3} fill="none" />
      {/* fuselage */}
      <path d="M312,4 Q306,-22 256,-26 L-196,-26 L-296,-15 L-306,-5 L-298,4 L-200,22 L-180,26 L238,26 Q298,24 312,4 Z" fill={fill} />
      {/* side engine pod on the rear fuselage */}
      <path d="M-126,-32 L-214,-30 L-246,-23 L-246,-9 L-214,-2 L-126,-2 Q-118,-17 -126,-32 Z" fill={fill} stroke={edge} strokeWidth={2.5} />
      <path d="M-126,-30 Q-120,-17 -126,-4" stroke={edge} strokeWidth={4} fill="none" />
      {/* near wing root */}
      <path d="M96,22 L-30,24 L-120,40 L-108,44 L-20,34 L104,30 Z" fill={fill} stroke={edge} strokeWidth={2} />
      {windows ? (
        <g fill={glow} opacity={0.85}>
          {Array.from({ length: 26 }).map((_, i) => (
            <rect key={i} x={216 - i * 13} y={-10} width={6} height={7} rx={2} />
          ))}
          <path d="M268,-16 L292,-16 L298,-8 L268,-8 Z" />
        </g>
      ) : null}
      {s > 0 ? (
        <g>
          {/* lit opening in the belly */}
          <path d={`M${hx},${hy} L${hx - 104},${hy - 14} L${hx - 100},${hy - 4} L${hx - 4},${hy + 4} Z`} fill={glow} opacity={0.4 + 0.6 * s} />
          <g transform={`rotate(${-ang} ${hx} ${hy})`}>
            {/* the stair: stringer, treads and handrail */}
            <rect x={hx - JET_STAIR_LEN} y={hy - 2} width={JET_STAIR_LEN} height={9} fill={fill} />
            <g fill={fill}>
              {Array.from({ length: 7 }).map((_, i) => (
                <rect key={i} x={hx - 12 - i * 15} y={hy - 6} width={8} height={5} />
              ))}
            </g>
            <path d={`M${hx - 4},${hy - 26} L${hx - JET_STAIR_LEN + 4},${hy - 26}`} stroke={fill} strokeWidth={3.5} />
            {[0.05, 0.5, 0.95].map((k) => (
              <line key={k} x1={hx - 4 - k * (JET_STAIR_LEN - 8)} y1={hy - 26} x2={hx - 4 - k * (JET_STAIR_LEN - 8)} y2={hy} stroke={fill} strokeWidth={3} />
            ))}
          </g>
        </g>
      ) : null}
    </g>
  );
};

/** Tiny faceless standing figure in a coat, feet at (0,0), about 40 units tall. Never shown close. */
export const FacelessFigure: React.FC<{ fill?: string }> = ({ fill = D0 }) => (
  <g fill={fill}>
    <circle cx={0} cy={-36} r={5} />
    <path d="M-6,-30 L6,-30 L8,-12 L5,-12 L4,0 L1,0 L0,-12 L-1,0 L-4,0 L-5,-12 L-8,-12 Z" />
  </g>
);

/** Conifer silhouette, trunk foot at (0,0), height h. */
export const Pine: React.FC<{ h: number; fill?: string; seed?: number }> = ({ h, fill = D0, seed = 1 }) => {
  const r = rng(seed);
  const tiers = 6;
  const w = h * 0.34;
  let d = `M0,${-h}`;
  for (let i = 1; i <= tiers; i++) {
    const y = -h + (h * 0.9 * i) / tiers;
    const k = (i / tiers) * w * (0.85 + r() * 0.3);
    d += ` L${k.toFixed(1)},${y.toFixed(1)} L${(k * 0.45).toFixed(1)},${(y - h * 0.03).toFixed(1)}`;
  }
  for (let i = tiers; i >= 1; i--) {
    const y = -h + (h * 0.9 * i) / tiers;
    const k = (i / tiers) * w * (0.85 + r() * 0.3);
    d += ` L${(-k * 0.45).toFixed(1)},${(y - h * 0.03).toFixed(1)} L${(-k).toFixed(1)},${y.toFixed(1)}`;
  }
  d += " Z";
  return (
    <g fill={fill}>
      <path d={d} />
      <rect x={-2} y={-h * 0.12} width={4} height={h * 0.12} />
    </g>
  );
};

/** A ragged band of conifers from x0..x1 standing on y; heights between hMin..hMax. */
export const ForestLine: React.FC<{ seed: number; x0: number; x1: number; y: number; hMin: number; hMax: number; fill?: string; gap?: number }> = ({
  seed,
  x0,
  x1,
  y,
  hMin,
  hMax,
  fill = D0,
  gap = 22,
}) => {
  const r = rng(seed);
  const trees: { x: number; h: number; dy: number }[] = [];
  for (let x = x0; x < x1; x += gap * (0.6 + r() * 0.7)) trees.push({ x, h: hMin + r() * (hMax - hMin), dy: r() * 10 });
  return (
    <g>
      {trees.map((t, i) => (
        <g key={i} transform={`translate(${t.x.toFixed(1)},${(y + t.dy).toFixed(1)})`}>
          <Pine h={t.h} fill={fill} seed={seed * 31 + i} />
        </g>
      ))}
      <rect x={x0 - 20} y={y + 4} width={x1 - x0 + 40} height={400} fill={fill} />
    </g>
  );
};

/** Early-70s cab-over fuel bowser, facing right, wheels on y=0. About 300 units long, 110 tall. */
export const FuelTruck: React.FC<{ fill?: string; edge?: string; lamp?: string }> = ({ fill = D0, edge = D2, lamp = D5 }) => (
  <g>
    <g fill={fill}>
      {/* tank, chassis and cab */}
      <path d="M-150,-26 L-150,-86 Q-150,-100 -136,-100 L70,-100 Q84,-100 84,-86 L84,-26 Z" />
      <rect x={-156} y={-30} width={300} height={14} />
      <path d="M90,-18 L90,-112 L134,-112 Q150,-112 152,-96 L156,-40 L156,-18 Z" />
      {/* hose reel and ladder */}
      <rect x={-170} y={-70} width={22} height={40} />
    </g>
    <g stroke={edge} strokeWidth={3} fill="none">
      <path d="M-150,-60 L84,-60" />
      <path d="M-40,-100 L-40,-26 M40,-100 L40,-26" />
      <path d="M100,-104 L140,-104 L146,-68 L100,-68 Z" />
    </g>
    <g fill={fill} stroke={edge} strokeWidth={3}>
      <circle cx={-110} cy={-14} r={15} />
      <circle cx={-74} cy={-14} r={15} />
      <circle cx={120} cy={-14} r={15} />
    </g>
    <circle cx={152} cy={-34} r={5} fill={lamp} />
  </g>
);

/** Hard-sided briefcase standing on its edge, foot at (0,0), 220 x 150. */
export const Briefcase: React.FC<{ fill?: string; edge?: string; shine?: string }> = ({ fill = D0, edge = D2, shine = D5 }) => (
  <g>
    <path d="M-34,-150 L-34,-172 Q-34,-180 -26,-180 L26,-180 Q34,-180 34,-172 L34,-150 L22,-150 L22,-168 L-22,-168 L-22,-150 Z" fill={fill} />
    <rect x={-110} y={-152} width={220} height={152} rx={12} fill={fill} />
    <path d="M-110,-118 L110,-118" stroke={edge} strokeWidth={3} />
    <rect x={-80} y={-128} width={22} height={18} rx={2} fill={edge} />
    <rect x={58} y={-128} width={22} height={18} rx={2} fill={edge} />
    <path d="M-100,-146 L100,-146" stroke={shine} strokeWidth={2.5} opacity={0.5} />
    <rect x={-104} y={-4} width={16} height={6} fill={fill} />
    <rect x={88} y={-4} width={16} height={6} fill={fill} />
  </g>
);

/** Cinched canvas money sack, foot at (0,0), about 200 wide and 230 tall. */
export const MoneySack: React.FC<{ fill?: string; edge?: string }> = ({ fill = D0, edge = D2 }) => (
  <g>
    <path d="M-24,-180 Q-60,-214 -46,-232 Q-20,-222 0,-236 Q20,-222 46,-232 Q60,-214 24,-180 Z" fill={fill} />
    <path d="M-26,-178 Q-100,-140 -104,-70 Q-108,-8 -60,0 L60,0 Q108,-8 104,-70 Q100,-140 26,-178 Z" fill={fill} />
    <rect x={-30} y={-186} width={60} height={12} rx={5} fill={edge} />
    <path d="M30,-180 Q70,-160 64,-130" stroke={edge} strokeWidth={4} fill="none" />
    <path d="M-60,-120 Q-80,-70 -70,-24 M20,-150 Q40,-90 30,-20" stroke={edge} strokeWidth={3} fill="none" opacity={0.7} />
  </g>
);

/** Back-pack parachute container, foot at (0,0), 120 x 176: rounded pack, closing flap, two harness bands and a D-ring ripcord on the side. */
export const ParachutePack: React.FC<{ fill?: string; edge?: string; ring?: string }> = ({ fill = D0, edge = D2, ring = D5 }) => (
  <g>
    <rect x={-60} y={-176} width={120} height={176} rx={22} fill={fill} />
    <path d="M-60,-130 Q0,-112 60,-130" stroke={edge} strokeWidth={3.5} fill="none" />
    <path d="M-60,-84 L60,-84 M-60,-48 L60,-48" stroke={edge} strokeWidth={6} />
    <rect x={-36} y={-178} width={14} height={10} rx={3} fill={edge} />
    <rect x={22} y={-178} width={14} height={10} rx={3} fill={edge} />
    <path d="M44,-108 a10,10 0 1,1 0.1,0" stroke={ring} strokeWidth={4} fill="none" />
  </g>
);

/** One rotted banknote, centred at (0,0), roughly 150 x 64, ragged at the ends. */
export const RottedBill: React.FC<{ seed: number; fill?: string; ink?: string }> = ({ seed, fill = D5, ink = D1 }) => {
  const r = rng(seed);
  const top: string[] = [];
  const bot: string[] = [];
  for (let i = 0; i <= 10; i++) {
    const x = -75 + i * 15;
    const ragged = i <= 1 || i >= 9;
    top.push(`${x},${(-32 + (ragged ? r() * 14 : r() * 3)).toFixed(1)}`);
    bot.push(`${x},${(32 - (ragged ? r() * 14 : r() * 3)).toFixed(1)}`);
  }
  const left = -75 + r() * 10;
  const d = `M${left},0 L${top.join(" L")} L${(72 + r() * 6).toFixed(1)},${(r() * 8 - 4).toFixed(1)} L${bot.reverse().join(" L")} Z`;
  return (
    <g>
      <path d={d} fill={fill} />
      <rect x={-58} y={-22} width={116} height={44} fill="none" stroke={ink} strokeWidth={2} opacity={0.6} />
      <ellipse cx={0} cy={0} rx={16} ry={18} fill="none" stroke={ink} strokeWidth={2} opacity={0.5} />
      <rect x={-52} y={-16} width={14} height={9} fill={ink} opacity={0.45} />
      <rect x={38} y={7} width={14} height={9} fill={ink} opacity={0.45} />
      <path d={`M${-30 + r() * 20},-28 L${-20 + r() * 20},28`} stroke={D2} strokeWidth={3} opacity={0.4} />
    </g>
  );
};
