import React from "react";
import { colors } from "../theme";

// Small things that live on a coffee table (and end up on the floor):
// a plastic cup with a bendy straw, a pen, a TV remote, a ball of yarn.
// Each is a <g> in local px with the origin at the bottom centre (its resting
// point); `rot` spins it about its centre (deg).

const INK = colors.ink;
const OW = 6;

/** Plastic tumbler with a bendy straw (~70 wide, 110 tall). */
export const PlasticCup: React.FC<{ rot?: number; color?: string; straw?: boolean }> = ({ rot = 0, color = colors.sky, straw = true }) => (
  <g transform={`rotate(${rot} 0 -55)`}>
    {/* straw */}
    {straw && (<>
    <path d="M 12 -100 L 16 -132 Q 18 -146 32 -150 L 46 -152" fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 12 -100 L 16 -132 Q 18 -146 32 -150 L 46 -152" fill="none" stroke={colors.coral} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 14 -110 L 15 -118 M 14 -124 L 16 -130" stroke={colors.white} strokeWidth={4} strokeLinecap="round" />
    </>)}
    {/* cup */}
    <path d="M -38 -108 L 38 -108 L 28 0 L -28 0 Z" fill={color} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    <path d="M -40 -110 L 40 -110" stroke={INK} strokeWidth={OW + 4} strokeLinecap="round" />
    <path d="M -34 -74 L 34 -74" stroke={colors.white} strokeWidth={6} opacity={0.7} />
    <path d="M -24 -96 L -18 -14" stroke={colors.white} strokeWidth={7} strokeLinecap="round" opacity={0.75} />
    <circle cx={8} cy={-44} r={9} fill={colors.sunLight} stroke={INK} strokeWidth={3} />
  </g>
);

/** Click pen lying on its side (~120 long, ~20 tall). */
export const Pen: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot} 0 -11)`}>
    <rect x={-60} y={-22} width={104} height={22} rx={10} fill={colors.coral} stroke={INK} strokeWidth={5} />
    <path d="M 44 -21 L 64 -11 L 44 -1 Z" fill={colors.cream} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 60 -13 L 68 -11 L 60 -9 Z" fill={INK} />
    <rect x={-74} y={-18} width={16} height={14} rx={4} fill={colors.sun} stroke={INK} strokeWidth={4} />
    <path d="M -50 -22 L -50 -30 L -18 -30" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -40 -15 L 30 -15" stroke={colors.white} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
  </g>
);

/** TV remote lying flat-ish (~150 long, ~34 tall, seen from the front at a slant). */
export const TvRemote: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot} 0 -17)`}>
    <rect x={-76} y={-34} width={152} height={34} rx={14} fill={colors.inkSoft} stroke={INK} strokeWidth={OW} />
    <rect x={-70} y={-30} width={140} height={10} rx={5} fill="#3d6488" />
    <circle cx={52} cy={-17} r={8} fill={colors.coral} stroke={INK} strokeWidth={3} />
    {[-40, -24, -8, 8, 24].map((x, i) => (
      <rect key={x} x={x - 5} y={-21} width={10} height={8} rx={3} fill={i % 2 ? colors.skyLight : colors.sunLight} />
    ))}
  </g>
);

/** Ball of yarn (radius r) with a loose strand trailing `strand` px to the left. */
export const YarnBall: React.FC<{ rot?: number; r?: number; strand?: number; color?: string; shade?: string }> = ({
  rot = 0, r = 46, strand = 120, color = colors.coralLight, shade = colors.coral,
}) => (
  <g>
    <path d={`M ${-r * 0.6} ${-r * 0.3} C ${-r - 30} ${-r * 0.1} ${-r - strand * 0.4} -4 ${-r - strand} -2`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <path d={`M ${-r * 0.6} ${-r * 0.3} C ${-r - 30} ${-r * 0.1} ${-r - strand * 0.4} -4 ${-r - strand} -2`} fill="none" stroke={shade} strokeWidth={4} strokeLinecap="round" />
    <g transform={`translate(0 ${-r}) rotate(${rot})`}>
      <circle r={r} fill={color} stroke={INK} strokeWidth={OW} />
      <g fill="none" stroke={shade} strokeWidth={5} strokeLinecap="round">
        <path d={`M ${-r * 0.8} ${-r * 0.4} Q 0 ${-r * 0.9} ${r * 0.8} ${-r * 0.3}`} />
        <path d={`M ${-r * 0.9} 0 Q 0 ${-r * 0.4} ${r * 0.9} ${r * 0.1}`} />
        <path d={`M ${-r * 0.75} ${r * 0.45} Q 0 ${r * 0.05} ${r * 0.7} ${r * 0.5}`} />
        <path d={`M ${-r * 0.3} ${-r * 0.92} Q ${r * 0.3} 0 ${-r * 0.1} ${r * 0.95}`} />
        <path d={`M ${r * 0.3} ${-r * 0.9} Q ${r * 0.75} 0 ${r * 0.35} ${r * 0.88}`} />
      </g>
    </g>
  </g>
);
