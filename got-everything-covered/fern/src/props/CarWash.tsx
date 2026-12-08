import React from "react";
import { colors, displayFont } from "../theme";
import { TearDrop } from "./Tears";

const INK = colors.ink;

/**
 * Mini car-wash gag (SVG <g>) built around an eye centred at (0, 0).
 * `progress` 0..1: arch drops in, brushes spin up, spray + bubbles, then a
 * clean sparkle. `splash` 0..1 is a one-shot big splash burst.
 */
export const CarWashGlyph: React.FC<{ progress: number; frame: number; splash?: number; size?: number }> = ({
  progress,
  frame,
  splash = 0,
  size = 220,
}) => {
  const arch = Math.min(1, progress / 0.15);
  const archY = -size * 1.1 - (1 - arch) * 300;
  const spin = frame * 18;
  const brushOn = Math.min(1, Math.max(0, (progress - 0.1) / 0.15));
  const S = size;
  return (
    <g>
      {/* arch sign */}
      <g transform={`translate(0 ${archY})`}>
        <path d={`M ${-S * 1.25} ${S * 1.3} L ${-S * 1.25} 0 Q 0 ${-S * 0.55} ${S * 1.25} 0 L ${S * 1.25} ${S * 1.3}`} fill="none" stroke={INK} strokeWidth={38} strokeLinecap="round" />
        <path d={`M ${-S * 1.25} ${S * 1.3} L ${-S * 1.25} 0 Q 0 ${-S * 0.55} ${S * 1.25} 0 L ${S * 1.25} ${S * 1.3}`} fill="none" stroke={colors.sun} strokeWidth={24} strokeLinecap="round" />
        <rect x={-S * 0.85} y={-S * 0.6} width={S * 1.7} height={S * 0.42} rx={S * 0.12} fill={colors.coral} stroke={INK} strokeWidth={8} />
        <text x={0} y={-S * 0.3} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={S * 0.28} fill={colors.white}
          stroke={INK} strokeWidth={6} paintOrder="stroke">CAR WASH</text>
        {/* bulbs */}
        {[-0.7, -0.35, 0, 0.35, 0.7].map((k, i) => (
          <circle key={i} cx={k * S * 1.15} cy={-S * 0.68} r={9} fill={(Math.floor(frame / 4) + i) % 2 ? colors.sunLight : colors.white} stroke={INK} strokeWidth={4} />
        ))}
      </g>
      {/* spinning brushes on both sides */}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * S * (0.95 - brushOn * 0.12)} 0)`} opacity={brushOn}>
          <rect x={-10} y={-S * 1.0} width={20} height={S * 2} rx={10} fill={colors.white} stroke={INK} strokeWidth={6} />
          {Array.from({ length: 9 }).map((_, i) => {
            const yy = -S * 0.85 + (i / 8) * S * 1.7;
            const ph = (spin * sd + i * 40) * (Math.PI / 180);
            const len = 46 + Math.sin(ph) * 22;
            return (
              <g key={i}>
                <path d={`M 0 ${yy} L ${sd * -len} ${yy + Math.cos(ph) * 10}`} stroke={INK} strokeWidth={20} strokeLinecap="round" />
                <path d={`M 0 ${yy} L ${sd * -len} ${yy + Math.cos(ph) * 10}`} stroke={i % 2 ? colors.sky : colors.coralLight} strokeWidth={11} strokeLinecap="round" />
                <path d={`M 0 ${yy} L ${sd * len * 0.6} ${yy - Math.cos(ph) * 8}`} stroke={INK} strokeWidth={18} strokeLinecap="round" />
                <path d={`M 0 ${yy} L ${sd * len * 0.6} ${yy - Math.cos(ph) * 8}`} stroke={i % 2 ? colors.coralLight : colors.sky} strokeWidth={9} strokeLinecap="round" />
              </g>
            );
          })}
        </g>
      ))}
      {/* water spray from the top */}
      {brushOn > 0 &&
        Array.from({ length: 12 }).map((_, i) => {
          const t = ((frame / 16 + i / 12) % 1 + 1) % 1;
          const x = (i / 11 - 0.5) * S * 1.4 + Math.sin(i * 7) * 12;
          const y = -S * 0.9 + t * S * 1.9;
          return <TearDrop key={i} x={x} y={y} r={9} opacity={brushOn * (1 - t * 0.6)} />;
        })}
      {/* bubbles */}
      {brushOn > 0 &&
        Array.from({ length: 8 }).map((_, i) => {
          const t = ((frame / 30 + i / 8) % 1 + 1) % 1;
          const x = Math.sin(i * 2.3 + frame * 0.05) * S * 0.8;
          const y = S * 0.7 - t * S * 1.6;
          const r = 10 + (i % 3) * 7;
          return (
            <g key={`b${i}`} opacity={brushOn * (1 - t)}>
              <circle cx={x} cy={y} r={r} fill="rgba(255,255,255,0.55)" stroke={INK} strokeWidth={3.5} />
              <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.25} fill={colors.white} />
            </g>
          );
        })}
      {/* big splash burst */}
      {splash > 0 &&
        Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * Math.PI * 2;
          const d = S * (0.4 + splash * 0.9);
          return <TearDrop key={`s${i}`} x={Math.cos(a) * d} y={Math.sin(a) * d * 0.75} r={14 * (1 - splash * 0.4)} opacity={1 - splash * 0.8} />;
        })}
    </g>
  );
};
