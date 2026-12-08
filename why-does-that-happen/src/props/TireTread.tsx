import React from "react";
import { colors } from "../theme";

const INK = colors.ink;

/**
 * A tyre rolling toward the viewer on a wet road in the rain (front view, tread
 * facing us). Centre of the contact patch at (0, 0); ~260 x 380 px. `roll`
 * scrolls the tread, `spray` 0..1 shows water squirting out of the grooves.
 */
export const TireTread: React.FC<{ frame: number; roll?: number; spray?: number; rain?: number; id?: string }> = ({ frame, roll = 0, spray = 1, rain = 1, id = "tire" }) => {
  const W = 220;
  const H = 360;
  const off = ((roll % 60) + 60) % 60;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-clip`}>
          <rect x={-W / 2} y={-H} width={W} height={H} rx={46} />
        </clipPath>
      </defs>
      {/* wet road + reflection */}
      <ellipse cx={0} cy={6} rx={230} ry={36} fill={colors.skyLight} stroke={INK} strokeWidth={5} />
      <ellipse cx={0} cy={6} rx={150} ry={18} fill={colors.skyPale} opacity={0.8} />
      {/* tyre */}
      <rect x={-W / 2} y={-H} width={W} height={H} rx={46} fill={INK} />
      <g clipPath={`url(#${id}-clip)`}>
        {Array.from({ length: 9 }).map((_, i) => {
          const y = -H - 60 + i * 60 + off;
          return (
            <g key={i}>
              {/* chevron tread blocks with grooves between */}
              <path d={`M ${-W / 2 + 14} ${y} L -16 ${y + 26} L ${-W / 2 + 14} ${y + 52}`} fill="none" stroke={colors.inkSoft} strokeWidth={16} strokeLinejoin="round" />
              <path d={`M ${W / 2 - 14} ${y} L 16 ${y + 26} L ${W / 2 - 14} ${y + 52}`} fill="none" stroke={colors.inkSoft} strokeWidth={16} strokeLinejoin="round" />
            </g>
          );
        })}
        {/* centre groove */}
        <rect x={-7} y={-H} width={14} height={H} fill={colors.skyDeep} opacity={0.8} />
        {/* side shine */}
        <rect x={-W / 2 + 8} y={-H} width={12} height={H} fill={colors.white} opacity={0.12} />
      </g>
      <rect x={-W / 2} y={-H} width={W} height={H} rx={46} fill="none" stroke={INK} strokeWidth={8} />
      {/* water squirting sideways out of the grooves */}
      {spray > 0.02 &&
        [-1, 1].map((sd) =>
          [0, 1, 2, 3].map((i) => {
            const t = (((frame * 1.4 + i * 7) % 26) + 26) % 26 / 26;
            const x = sd * (W / 2 + 10 + t * 90);
            const y = -24 - i * 8 - Math.sin(t * Math.PI) * 50;
            return <circle key={`${sd}${i}`} cx={x} cy={y} r={(10 - i) * spray} fill={colors.skyLight} stroke={INK} strokeWidth={4} opacity={1 - t * 0.7} />;
          }),
        )}
      {/* rain */}
      {rain > 0 &&
        Array.from({ length: 16 }).map((_, i) => {
          const t = (((frame / 18 + i / 16) % 1) + 1) % 1;
          const x = -200 + ((i * 53) % 400);
          const y = -480 + t * 470;
          return <path key={`r${i}`} d={`M ${x} ${y} l -8 26`} stroke={colors.skyDeep} strokeWidth={6} strokeLinecap="round" opacity={rain * 0.9} />;
        })}
    </g>
  );
};
