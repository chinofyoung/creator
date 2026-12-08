import React from "react";
import { colors, displayFont } from "../theme";

// Floating science doodles for channel art. Each is drawn centred on (0, 0)
// at roughly 100 units across, with the channel's ink outline.

const INK = colors.ink;
const OW = 6;

export type DoodleKind =
  | "atom"
  | "bulb"
  | "question"
  | "onion"
  | "popcorn"
  | "apple"
  | "sparkle"
  | "drop"
  | "magnet";

const Atom: React.FC = () => (
  <g>
    {[0, 60, 120].map((a) => (
      <ellipse key={a} cx={0} cy={0} rx={52} ry={19} transform={`rotate(${a})`} fill="none" stroke={INK} strokeWidth={OW + 5} />
    ))}
    {[0, 60, 120].map((a) => (
      <ellipse key={`c${a}`} cx={0} cy={0} rx={52} ry={19} transform={`rotate(${a})`} fill="none" stroke={colors.skyDeep} strokeWidth={5} />
    ))}
    <circle cx={0} cy={0} r={13} fill={colors.coral} stroke={INK} strokeWidth={OW} />
    <circle cx={-4} cy={-4} r={4} fill={colors.coralLight} />
    <circle cx={52} cy={0} r={6} fill={colors.sun} stroke={INK} strokeWidth={4} transform="rotate(60)" />
  </g>
);

const Bulb: React.FC = () => (
  <g>
    {[-60, -30, 0, 30, 60].map((a) => (
      <path key={a} d="M 0 -62 L 0 -76" transform={`rotate(${a} 0 -10)`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    ))}
    <path d="M -34 -10 A 38 38 0 1 1 34 -10 Q 26 6 20 22 L -20 22 Q -26 6 -34 -10 Z" fill={colors.sunLight} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    <path d="M -20 -26 A 22 22 0 0 1 -2 -40" fill="none" stroke={colors.white} strokeWidth={7} strokeLinecap="round" />
    <path d="M -10 22 L -10 6 L 0 14 L 10 6 L 10 22" fill="none" stroke={colors.sunDeep} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-20} y={22} width={40} height={24} rx={5} fill={colors.skyLight} stroke={INK} strokeWidth={OW} />
    <path d="M -20 34 L 20 34" stroke={INK} strokeWidth={4} />
    <path d="M -10 46 Q 0 56 10 46" fill={INK} stroke={INK} strokeWidth={4} />
  </g>
);

const Question: React.FC<{ color?: string }> = ({ color = colors.sun }) => (
  <text
    x={0}
    y={34}
    textAnchor="middle"
    fontFamily={displayFont}
    fontWeight={800}
    fontSize={110}
    fill={color}
    stroke={INK}
    strokeWidth={12}
    strokeLinejoin="round"
    paintOrder="stroke fill"
  >
    ?
  </text>
);

const Onion: React.FC = () => (
  <g>
    <path d="M -6 -40 Q -18 -66 -10 -84" fill="none" stroke={INK} strokeWidth={OW + 5} strokeLinecap="round" />
    <path d="M -6 -40 Q -18 -66 -10 -84" fill="none" stroke={colors.leaf} strokeWidth={6} strokeLinecap="round" />
    <path d="M 4 -40 Q 14 -62 26 -70" fill="none" stroke={INK} strokeWidth={OW + 5} strokeLinecap="round" />
    <path d="M 4 -40 Q 14 -62 26 -70" fill="none" stroke={colors.leafLight} strokeWidth={6} strokeLinecap="round" />
    <path d="M 0 -44 C 30 -30 50 -8 46 14 C 42 38 20 48 0 48 C -20 48 -42 38 -46 14 C -50 -8 -30 -30 0 -44 Z" fill={colors.cream} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    <path d="M 0 -40 C -18 -20 -26 14 -14 44" fill="none" stroke={colors.coralLight} strokeWidth={4} strokeLinecap="round" />
    <path d="M 0 -40 C 18 -20 26 14 14 44" fill="none" stroke={colors.coralLight} strokeWidth={4} strokeLinecap="round" />
    <path d="M 0 -40 L 0 46" stroke={colors.coralLight} strokeWidth={4} strokeLinecap="round" />
    <path d="M -10 48 L -12 58 M 0 48 L 0 60 M 10 48 L 12 58" stroke={INK} strokeWidth={4} strokeLinecap="round" />
  </g>
);

const Kernel: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 15 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d={`M ${-r} 0 A ${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.2} ${-r * 0.8} A ${r * 0.7} ${r * 0.7} 0 0 1 ${r * 0.9} ${-r * 0.3} A ${r * 0.6} ${r * 0.6} 0 0 1 ${r * 0.6} ${r * 0.7} A ${r * 0.7} ${r * 0.7} 0 0 1 ${-r * 0.7} ${r * 0.6} A ${r * 0.5} ${r * 0.5} 0 0 1 ${-r} 0 Z`}
      fill={colors.white}
      stroke={INK}
      strokeWidth={4.5}
      strokeLinejoin="round"
    />
    <circle cx={r * 0.1} cy={r * 0.1} r={r * 0.25} fill={colors.sunLight} />
  </g>
);

const Popcorn: React.FC = () => (
  <g>
    <Kernel x={-26} y={-26} />
    <Kernel x={4} y={-36} r={17} />
    <Kernel x={30} y={-24} />
    <Kernel x={-12} y={-14} r={14} />
    <Kernel x={18} y={-12} r={14} />
    <path d="M -40 -10 L 40 -10 L 30 56 L -30 56 Z" fill={colors.white} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    <path d="M -22 -10 L -16 56 L -4 56 L -8 -10 Z M 8 -10 L 4 56 L 16 56 L 22 -10 Z" fill={colors.coral} />
    <path d="M -40 -10 L 40 -10 L 30 56 L -30 56 Z" fill="none" stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    <Kernel x={-58} y={-46} r={11} />
  </g>
);

const Apple: React.FC = () => (
  <g>
    <path d="M 0 -30 Q -2 -46 6 -56" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d="M 4 -44 Q 24 -66 42 -52 Q 26 -32 4 -44 Z" fill={colors.leafLight} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 0 -28 C 18 -44 50 -36 48 -2 C 46 30 24 50 10 46 C 4 44 -4 44 -10 46 C -24 50 -46 30 -48 -2 C -50 -36 -18 -44 0 -28 Z" fill={colors.coral} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    <path d="M -30 -18 Q -36 -2 -30 14" fill="none" stroke={colors.coralLight} strokeWidth={8} strokeLinecap="round" />
  </g>
);

const Sparkle: React.FC<{ color?: string }> = ({ color = colors.white }) => (
  <path d="M 0 -30 Q 5 -5 30 0 Q 5 5 0 30 Q -5 5 -30 0 Q -5 -5 0 -30 Z" fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
);

const Drop: React.FC = () => (
  <g>
    <path d="M 0 -46 C 16 -20 34 0 34 18 C 34 38 18 50 0 50 C -18 50 -34 38 -34 18 C -34 0 -16 -20 0 -46 Z" fill={colors.skyLight} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    <path d="M -18 14 Q -18 30 -6 36" fill="none" stroke={colors.white} strokeWidth={7} strokeLinecap="round" />
  </g>
);

const Magnet: React.FC = () => (
  <g>
    <path d="M -40 -30 L -40 6 A 40 40 0 0 0 40 6 L 40 -30 L 16 -30 L 16 6 A 16 16 0 0 1 -16 6 L -16 -30 Z" fill={colors.coral} stroke={INK} strokeWidth={OW} strokeLinejoin="round" />
    <rect x={-40} y={-50} width={24} height={22} fill={colors.skyPale} stroke={INK} strokeWidth={OW} />
    <rect x={16} y={-50} width={24} height={22} fill={colors.skyPale} stroke={INK} strokeWidth={OW} />
  </g>
);

export const Doodle: React.FC<{
  kind: DoodleKind;
  x: number;
  y: number;
  size?: number; // multiplier on ~100 units
  rotate?: number;
  color?: string;
  opacity?: number;
}> = ({ kind, x, y, size = 1, rotate = 0, color, opacity = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size})`} opacity={opacity}>
    {kind === "atom" && <Atom />}
    {kind === "bulb" && <Bulb />}
    {kind === "question" && <Question color={color} />}
    {kind === "onion" && <Onion />}
    {kind === "popcorn" && <Popcorn />}
    {kind === "apple" && <Apple />}
    {kind === "sparkle" && <Sparkle color={color} />}
    {kind === "drop" && <Drop />}
    {kind === "magnet" && <Magnet />}
  </g>
);

export type DoodleSpec = {
  kind: DoodleKind;
  x: number;
  y: number;
  size?: number;
  rotate?: number;
  color?: string;
  opacity?: number;
};

export const DoodleLayer: React.FC<{ width: number; height: number; items: DoodleSpec[] }> = ({ width, height, items }) => (
  <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {items.map((d, i) => (
      <Doodle key={i} {...d} />
    ))}
  </svg>
);
