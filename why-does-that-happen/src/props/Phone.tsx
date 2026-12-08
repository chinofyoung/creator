import React from "react";
import { colors } from "../theme";

const INK = colors.ink;

/**
 * Smartphone glyph centred on (0, 0).
 * side="front": dark bezel + screen; `screen` children are drawn in screen-local
 * coords with (0, 0) at the screen's top-left (screen size = w - 2*bezel, h - 2*bezel).
 * side="back": coloured case with camera bump and a little star sticker.
 */
export const PhoneGlyph: React.FC<{
  w?: number;
  h?: number;
  side?: "front" | "back";
  caseColor?: string;
  screenColor?: string;
  screen?: React.ReactNode;
  stroke?: number;
  clipId?: string;
}> = ({ w = 70, h = 130, side = "front", caseColor = colors.coral, screenColor = colors.skyPale, screen, stroke = 5, clipId }) => {
  const r = Math.min(w, h) * 0.18;
  if (side === "back") {
    return (
      <g>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={caseColor} stroke={INK} strokeWidth={stroke} />
        <rect x={-w / 2 + w * 0.1} y={-h / 2 + w * 0.1} width={w * 0.42} height={w * 0.42} rx={w * 0.1} fill={INK} />
        <circle cx={-w / 2 + w * 0.22} cy={-h / 2 + w * 0.22} r={w * 0.07} fill={colors.skyLight} />
        <circle cx={-w / 2 + w * 0.4} cy={-h / 2 + w * 0.4} r={w * 0.07} fill={colors.skyLight} />
        <path d={`M 0 ${h * 0.06} l ${w * 0.06} ${w * 0.13} l ${w * 0.14} ${w * 0.01} l -${w * 0.11} ${w * 0.09} l ${w * 0.04} ${w * 0.14} l -${w * 0.13} -${w * 0.08} l -${w * 0.13} ${w * 0.08} l ${w * 0.04} -${w * 0.14} l -${w * 0.11} -${w * 0.09} l ${w * 0.14} -${w * 0.01} Z`}
          fill={colors.sun} stroke={INK} strokeWidth={Math.max(2, stroke * 0.5)} strokeLinejoin="round" />
      </g>
    );
  }
  const bz = Math.max(4, w * 0.06);
  const sw = w - bz * 2;
  const sh = h - bz * 2;
  const id = clipId ?? `phone-screen-${Math.round(w)}x${Math.round(h)}`;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={-w / 2 + bz} y={-h / 2 + bz} width={sw} height={sh} rx={r * 0.7} />
        </clipPath>
      </defs>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={INK} stroke={INK} strokeWidth={stroke} />
      <rect x={-w / 2 + bz} y={-h / 2 + bz} width={sw} height={sh} rx={r * 0.7} fill={screenColor} />
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${-w / 2 + bz} ${-h / 2 + bz})`}>{screen}</g>
      </g>
      {/* notch */}
      <rect x={-w * 0.16} y={-h / 2 + bz} width={w * 0.32} height={Math.max(4, h * 0.03)} rx={h * 0.015} fill={INK} />
    </g>
  );
};

/** A scrolling social feed (for a phone screen of size w x h); `scroll` in px. */
export const FeedScreen: React.FC<{ w: number; h: number; scroll: number }> = ({ w, h, scroll }) => {
  const card = h * 0.42;
  const cols = [colors.sunLight, colors.coralLight, colors.leafLight, colors.skyLight];
  const first = Math.floor(scroll / card) - 1;
  return (
    <g>
      <rect width={w} height={h} fill={colors.white} />
      {Array.from({ length: 5 }).map((_, k) => {
        const i = first + k;
        const y = i * card - scroll + h * 0.08;
        return (
          <g key={i} transform={`translate(${w * 0.08} ${y})`}>
            <rect width={w * 0.84} height={card * 0.62} rx={w * 0.06} fill={cols[((i % 4) + 4) % 4]} />
            <circle cx={w * 0.1} cy={card * 0.72} r={w * 0.07} fill={colors.skyDeep} />
            <rect x={w * 0.22} y={card * 0.68} width={w * 0.5} height={w * 0.07} rx={w * 0.035} fill={colors.inkSoft} opacity={0.5} />
          </g>
        );
      })}
    </g>
  );
};
