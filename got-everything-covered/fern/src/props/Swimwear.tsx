import React from "react";
import { colors } from "../theme";

// Pool-day wardrobe pieces drawn by the character rig (rig px: feet on y = 0,
// character faces +x, shoulders at y = -282, waist ~ -170). All optional.

const INK = colors.ink;

export type TowelColors = { main: string; stripe: string; stripe2?: string };
export const DEFAULT_TOWEL: TowelColors = { main: colors.white, stripe: colors.sky, stripe2: colors.sun };

/** One hanging towel end over a shoulder (side +1 front, -1 back). */
const towelEnd = (sx: number) =>
  `M ${sx * 12} -310 Q ${sx * 44} -322 ${sx * 66} -296 Q ${sx * 70} -250 ${sx * 60} -202 Q ${sx * 42} -194 ${sx * 24} -200 Q ${sx * 20} -250 ${sx * 12} -292 Z`;

/**
 * Towel draped over both shoulders. `layer="under"` draws the hanging ends
 * (put it after the torso, before the arms); `layer="over"` draws the folds
 * sitting on top of the shoulders (after the arms). `drop` 0..1 animates it
 * flopping down onto the shoulders.
 */
export const TowelDrape: React.FC<{ layer: "under" | "over"; drop?: number; c?: TowelColors; build?: number }> = ({ layer, drop = 1, c = DEFAULT_TOWEL, build = 1 }) => {
  const d = Math.min(1, Math.max(0, drop));
  const dy = -(1 - d) * 90;
  const squash = 1 + Math.sin(d * Math.PI) * 0.06;
  const stroke = { stroke: INK, strokeWidth: 5.5, strokeLinejoin: "round" as const };
  return (
    <g transform={`translate(0 ${dy}) scale(${build} ${squash})`} opacity={d > 0.01 ? 1 : 0}>
      {layer === "under" ? (
        [1, -1].map((sx) => (
          <g key={sx}>
            <path d={towelEnd(sx)} fill={c.main} {...stroke} />
            <path d={`M ${sx * 20} -230 L ${sx * 66} -230`} stroke={c.stripe} strokeWidth={9} />
            <path d={`M ${sx * 21} -216 L ${sx * 64} -216`} stroke={c.stripe2 ?? c.stripe} strokeWidth={7} />
            <path d={towelEnd(sx)} fill="none" {...stroke} />
            {/* fringe */}
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M ${sx * (27 + i * 10)} -197 l ${sx * 1} 9`} stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
            ))}
            {/* fold line */}
            <path d={`M ${sx * 30} -290 Q ${sx * 34} -250 ${sx * 32} -232`} fill="none" stroke={c.stripe} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
          </g>
        ))
      ) : (
        [1, -1].map((sx) => (
          <path key={sx} d={`M ${sx * 22} -302 Q ${sx * 50} -326 ${sx * 76} -296 Q ${sx * 70} -282 ${sx * 60} -280 Q ${sx * 44} -298 ${sx * 22} -292 Z`}
            fill={c.main} {...stroke} />
        ))
      )}
    </g>
  );
};

/**
 * Inflatable ring float around the waist, in two layers: `half="back"` (behind
 * the torso) and `half="front"` (in front of it, behind the arms).
 */
export const RingFloat: React.FC<{ half: "back" | "front"; uid: string; build?: number; y?: number; main?: string; stripe?: string }> = ({
  half, uid, build = 1, y = -172, main = colors.coral, stripe = colors.white,
}) => {
  const Rx = 92 * build;
  const Ry = 30;
  const T = 36;
  const id = `ring-${half}-${uid}`;
  const circ = Math.PI * (3 * (Rx + Ry) - Math.sqrt((3 * Rx + Ry) * (Rx + 3 * Ry)));
  const seg = circ / 8;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          {half === "back" ? <rect x={-300} y={y - 200} width={600} height={200} /> : <rect x={-300} y={y} width={600} height={200} />}
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <ellipse cx={0} cy={y} rx={Rx} ry={Ry} fill="none" stroke={INK} strokeWidth={T + 11} />
        <ellipse cx={0} cy={y} rx={Rx} ry={Ry} fill="none" stroke={stripe} strokeWidth={T} />
        <ellipse cx={0} cy={y} rx={Rx} ry={Ry} fill="none" stroke={main} strokeWidth={T} strokeDasharray={`${seg} ${seg}`} />
        {/* shine on the tube */}
        {half === "front" && (
          <path d={`M ${-Rx * 0.62} ${y + Ry * 0.95} Q ${-Rx * 0.2} ${y + Ry * 1.45} ${Rx * 0.18} ${y + Ry * 1.32}`} fill="none" stroke={colors.white} strokeWidth={7} strokeLinecap="round" opacity={0.8} />
        )}
        {/* valve */}
        {half === "front" && <rect x={Rx * 0.55} y={y + Ry * 0.5} width={12} height={16} rx={4} fill={colors.white} stroke={INK} strokeWidth={4} />}
      </g>
    </g>
  );
};

/** Bare cartoon foot; (x, y) = sole line under the ankle, toes toward +x. */
export const BareFoot: React.FC<{ x: number; y: number; skin: string; shade: string }> = ({ x, y, skin, shade }) => (
  <g>
    <path d={`M ${x - 20} ${y} L ${x + 30} ${y} Q ${x + 42} ${y - 4} ${x + 36} ${y - 14} Q ${x + 18} ${y - 22} ${x + 2} ${y - 26} Q ${x - 22} ${y - 26} ${x - 20} ${y} Z`}
      fill={skin} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M ${x + 22} ${y - 13} q 5 3 2 8 M ${x + 30} ${y - 10} q 4 3 1 7`} fill="none" stroke={shade} strokeWidth={3.5} strokeLinecap="round" />
  </g>
);

/**
 * Falling water drips from a list of emitter points (rig px). `amount` 0..1
 * sets how many emitters are active; drops fall `fall` px and fade.
 */
export const WetDrips: React.FC<{ points: { x: number; y: number }[]; frame: number; amount: number; fall?: number; size?: number }> = ({ points, frame, amount, fall = 120, size = 1 }) => {
  if (amount <= 0.01) return null;
  const n = Math.max(1, Math.round(points.length * Math.min(1, amount)));
  return (
    <g>
      {points.slice(0, n).map((p, i) => {
        const P = 16 + (i % 4) * 4;
        const t = (((frame + i * 7) % P) + P) % P / P;
        const y = p.y + t * t * fall;
        const s = size * (1 - t * 0.35);
        const o = t > 0.75 ? (1 - t) / 0.25 : 1;
        return (
          <path key={i} transform={`translate(${p.x} ${y}) scale(${s})`} opacity={o}
            d="M 0 -12 Q 7 -2 7 3 A 7 7 0 1 1 -7 3 Q -7 -2 0 -12 Z" fill={colors.skyLight} stroke={INK} strokeWidth={3} />
        );
      })}
    </g>
  );
};
