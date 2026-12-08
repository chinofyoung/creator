import React from "react";
import { rng } from "../inks";
import { D0, D5, D6 } from "./tones";

/**
 * Flannan-style lighthouse station, base at y=0: a short stone tower with gallery and lantern,
 * the keepers' single-storey block and a low compound wall beside it.
 * Tower from y=0 to -190, gallery at -190, lantern -190..-232, dome to -248, vent ball at -256.
 * The lamp centre is (0,-212). `glass` is the lantern colour (D0 = dark, D6 = lit).
 */
export const LighthouseStation: React.FC<{ fill?: string; glass?: string; house?: boolean }> = ({ fill = D0, glass = D0, house = true }) => (
  <g>
    {house ? (
      <g fill={fill}>
        {/* compound wall */}
        <rect x={-150} y={-30} width={300} height={30} />
        {/* keepers' block, pitched roof and chimneys */}
        <path d="M-136,-30 L-136,-74 L-80,-104 L-24,-74 L-24,-30 Z" />
        <rect x={-120} y={-112} width={12} height={26} />
        <path d="M24,-30 L24,-70 L72,-94 L120,-70 L120,-30 Z" />
        <rect x={92} y={-104} width={11} height={22} />
      </g>
    ) : null}
    {/* tower */}
    <path d="M-27,0 L-20,-190 L20,-190 L27,0 Z" fill={fill} />
    {/* gallery */}
    <rect x={-32} y={-194} width={64} height={8} fill={fill} />
    <path d="M-30,-194 L-30,-206 M30,-194 L30,-206 M-30,-206 L30,-206 M-15,-194 L-15,-206 M15,-194 L15,-206 M0,-194 L0,-206" stroke={fill} strokeWidth={2.4} />
    {/* lantern glass, astragals, dome, vent */}
    <rect x={-16} y={-230} width={32} height={36} fill={glass} />
    <path d="M-16,-230 L-16,-194 M-5,-230 L-5,-194 M5,-230 L5,-194 M16,-230 L16,-194" stroke={fill} strokeWidth={2.6} />
    <path d="M-20,-230 Q0,-256 20,-230 Z" fill={fill} />
    <circle cx={0} cy={-256} r={4} fill={fill} />
    <rect x={-1.5} y={-268} width={3} height={12} fill={fill} />
  </g>
);

/**
 * Small coastal steamer around 1900, waterline at y=0, bow to the right (x ~ 240), stern x ~ -220.
 * One raked funnel (top about (-6,-170)), two masts, a deckhouse. `ports` lights the portholes.
 */
export const Steamer: React.FC<{ fill?: string; ports?: boolean; smoke?: string }> = ({ fill = D0, ports = false, smoke }) => (
  <g>
    {smoke ? (
      <g fill={smoke}>
        <ellipse cx={-60} cy={-196} rx={60} ry={22} />
        <ellipse cx={-140} cy={-206} rx={70} ry={20} opacity={0.8} />
        <ellipse cx={-230} cy={-212} rx={80} ry={18} opacity={0.6} />
      </g>
    ) : null}
    <g stroke={fill} strokeWidth={2.4} fill="none">
      <path d="M118,-210 L238,-44 M118,-210 L40,-58 M-128,-176 L-214,-48 M-128,-176 L-40,-62 M118,-200 L-128,-168" />
    </g>
    <g fill={fill}>
      {/* masts */}
      <rect x={114} y={-212} width={7} height={170} />
      <rect x={-131} y={-178} width={6} height={140} />
      {/* funnel, raked aft */}
      <path d="M-24,-64 L-14,-168 L14,-170 L16,-64 Z" />
      <rect x={-18} y={-176} width={36} height={10} />
      {/* deckhouse and bridge */}
      <rect x={-80} y={-76} width={150} height={30} />
      <rect x={30} y={-104} width={46} height={30} />
      <rect x={24} y={-110} width={58} height={8} />
      {/* hull: raised fo'c'sle, straight stem, counter stern */}
      <path d="M-222,-52 L-150,-50 L60,-46 L150,-52 L248,-66 L236,0 L-196,0 Q-214,-20 -222,-52 Z" />
    </g>
    {ports ? (
      <g fill={D6}>
        {[-150, -110, -70, -30, 10, 50, 90].map((x) => (
          <circle key={x} cx={x} cy={-26} r={4.5} />
        ))}
        <rect x={38} y={-98} width={10} height={9} />
        <rect x={56} y={-98} width={10} height={9} />
      </g>
    ) : null}
  </g>
);

/** Rain streaks over the whole 800 x 620 box. */
export const Rain: React.FC<{ seed: number; n?: number; opacity?: number; slant?: number }> = ({ seed, n = 90, opacity = 0.35, slant = 0.35 }) => {
  const r = rng(seed);
  const drops = Array.from({ length: n }).map(() => ({ x: r() * 900 - 50, y: r() * 600, l: 30 + r() * 50 }));
  return (
    <g stroke={D5} strokeWidth={1.6} opacity={opacity}>
      {drops.map((d, i) => (
        <line key={i} x1={d.x} y1={d.y} x2={d.x - d.l * slant} y2={d.y + d.l} />
      ))}
    </g>
  );
};

/** Short pale wave dashes on a sea band hz..bottom, larger and brighter toward the viewer. */
export const WaveDashes: React.FC<{ seed: number; hz: number; depth: number; n?: number; dx?: number; color?: string }> = ({
  seed,
  hz,
  depth,
  n = 60,
  dx = 0,
  color = D5,
}) => {
  const r = rng(seed);
  const waves = Array.from({ length: n }).map(() => {
    const y = hz + 6 + Math.pow(r(), 1.5) * depth;
    const k = (y - hz) / depth;
    return { x: r() * 860 - 30, y, w: 10 + k * 70 + r() * 24, o: 0.1 + k * 0.3 };
  });
  return (
    <g>
      {waves.map((v, i) => (
        <rect key={i} x={v.x + dx * (0.4 + (i % 3) * 0.3)} y={v.y} width={v.w} height={2.2} rx={1} fill={color} opacity={v.o} />
      ))}
    </g>
  );
};

/** Jagged cliff-top island mass: a rock with a flat top for the station. */
export const ISLAND_PATH = (x0: number, x1: number, top: number, base: number) =>
  `M${x0},${base} L${x0 + 20},${top + 70} L${x0 + 60},${top + 30} L${x0 + 110},${top + 8} L${x1 - 120},${top} L${x1 - 60},${top + 14} L${x1 - 30},${top + 50} L${x1 - 10},${top + 96} L${x1},${base} Z`;

