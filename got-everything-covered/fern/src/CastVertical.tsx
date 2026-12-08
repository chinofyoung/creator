import React from "react";
import { AbsoluteFill } from "remotion";
import { Character } from "./characters/Character";
import { Fern } from "./characters/Fern";
import { colors, displayFont } from "./theme";

const FLOOR_Y = 1660;
const TABLE_TOP = 1300;

const Table: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
    {/* legs */}
    {[-110, 110].map((dx) => (
      <path key={dx} d={`M ${540 + dx} ${TABLE_TOP + 30} L ${540 + dx * 1.25} ${FLOOR_Y - 6}`} stroke={colors.ink} strokeWidth={34} strokeLinecap="round" />
    ))}
    {[-110, 110].map((dx) => (
      <path key={`f${dx}`} d={`M ${540 + dx} ${TABLE_TOP + 30} L ${540 + dx * 1.25} ${FLOOR_Y - 6}`} stroke={colors.sunDeep} strokeWidth={20} strokeLinecap="round" />
    ))}
    <ellipse cx={540} cy={FLOOR_Y} rx={170} ry={14} fill="rgba(13,42,68,0.14)" />
    {/* top */}
    <rect x={370} y={TABLE_TOP} width={340} height={40} rx={20} fill={colors.sun} stroke={colors.ink} strokeWidth={8} />
    <path d={`M 394 ${TABLE_TOP + 12} L 600 ${TABLE_TOP + 12}`} stroke={colors.sunLight} strokeWidth={6} strokeLinecap="round" />
  </svg>
);

const Backdrop: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={colors.sky} />
        <stop offset="1" stopColor={colors.skyLight} />
      </linearGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#sky)" />
    {/* soft sun + clouds */}
    <circle cx={910} cy={470} r={96} fill={colors.sunLight} />
    {[[150, 520, 1], [760, 640, 0.8], [260, 860, 0.7]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill={colors.white} opacity={0.75}>
        <circle cx={0} cy={0} r={46} />
        <circle cx={50} cy={-18} r={58} />
        <circle cx={108} cy={2} r={42} />
        <rect x={0} y={0} width={110} height={44} />
      </g>
    ))}
    {/* floor */}
    <rect x={0} y={FLOOR_Y} width={1080} height={1920 - FLOOR_Y} fill={colors.skyPale} />
    <rect x={0} y={FLOOR_Y} width={1080} height={10} fill={colors.ink} opacity={0.18} />
  </svg>
);

export const CastVertical: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: displayFont }}>
    <Backdrop />
    {/* channel title */}
    <div style={{ position: "absolute", top: 150, left: 0, right: 0, textAlign: "center", lineHeight: 0.95 }}>
      <div style={{ fontSize: 84, fontWeight: 800, color: colors.white, WebkitTextStroke: `10px ${colors.ink}`, paintOrder: "stroke fill" }}>
        Why Does
      </div>
      <div style={{ fontSize: 112, fontWeight: 800, color: colors.sun, WebkitTextStroke: `12px ${colors.ink}`, paintOrder: "stroke fill" }}>
        That Happen?
      </div>
    </div>
    <Table />
    <Fern x={540} y={TABLE_TOP + 4} scale={1.12} expression="sleepy" pose="idle" autoYawn />
    <Character id="jess" pose="idle" expression="curious" facing="right" x={240} y={FLOOR_Y + 40} scale={1.42} />
    <Character id="max" pose="idle" expression="smug" facing="left" x={858} y={FLOOR_Y + 40} scale={1.42} />
  </AbsoluteFill>
);
