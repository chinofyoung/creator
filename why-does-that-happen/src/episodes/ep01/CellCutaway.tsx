import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { OnionCellGlyph, ENZYME_COLOR, SULFUR_COLOR } from "../../props/OnionCell";
import { KnifeGlyph } from "../../props/Knife";
import { Fern } from "../../characters/Fern";
import { Burst } from "../../components/Burst";
import { colors, displayFont } from "../../theme";

const clampI = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Beat 6 cutaway (frame 0 = beat start): a magnified view of onion cells.
 * Cells appear, the knife slices across and cracks them, the enzyme and sulfur
 * blobs meet with a POP (at `popAt`), and reaction puffs start rising.
 * `mouth` drives the narrator Fern picture-in-picture.
 */
export const CellCutaway: React.FC<{ popAt: number; mouth: number; inAt?: number; labelsAt?: number }> = ({ popAt, mouth, inAt = 14, labelsAt = 60 }) => {
  const frame = useCurrentFrame();
  const t = frame - inAt;
  if (t < 0) return null;
  const irisR = interpolate(t, [0, 10], [0, 1500], clampI);
  const LX = 520;
  const LY = 800;
  const LR = 430;
  // knife sweep (diagonal, top-left to bottom-right)
  const sweep = interpolate(frame, [popAt - 52, popAt - 14], [0, 1], clampI);
  const kx = LX - 560 + sweep * 1120;
  const ky = LY - 300 + sweep * 600;
  const cells: { x: number; y: number }[] = [];
  for (let r = -1; r <= 1; r++) for (let c = -1; c <= 1; c++) cells.push({ x: LX + c * 215 + (r % 2 ? 50 : 0), y: LY + r * 168 });
  return (
    <AbsoluteFill style={{ clipPath: `circle(${irisR}px at 540px 820px)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <radialGradient id="cut-bg" cx="0.5" cy="0.42" r="0.75">
            <stop offset="0" stopColor={colors.sunLight} />
            <stop offset="1" stopColor={colors.sun} />
          </radialGradient>
          <clipPath id="lens-clip"><circle cx={LX} cy={LY} r={LR} /></clipPath>
        </defs>
        <rect width={1080} height={1920} fill="url(#cut-bg)" />
        {Array.from({ length: 14 }).map((_, i) => (
          <circle key={i} cx={(i * 211) % 1080} cy={(i * 347) % 1920} r={18 + (i % 4) * 8} fill={colors.white} opacity={0.25} />
        ))}
        {/* lens */}
        <circle cx={LX} cy={LY} r={LR + 26} fill={colors.ink} />
        <circle cx={LX} cy={LY} r={LR + 16} fill={colors.skyDeep} />
        <circle cx={LX} cy={LY} r={LR} fill={colors.cream} />
        <path d={`M ${LX + LR * 0.7} ${LY + LR * 0.7} L ${LX + LR * 1.15} ${LY + LR * 1.15}`} stroke={colors.ink} strokeWidth={70} strokeLinecap="round" />
        <path d={`M ${LX + LR * 0.74} ${LY + LR * 0.74} L ${LX + LR * 1.12} ${LY + LR * 1.12}`} stroke={colors.coral} strokeWidth={46} strokeLinecap="round" />
        <g clipPath="url(#lens-clip)">
          {/* onion ring stripes behind the cells */}
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={LX} cy={LY + 900} r={600 + i * 120} fill="none" stroke={colors.sunLight} strokeWidth={30} />
          ))}
          {cells.map((c, i) => {
            const appear = interpolate(t, [4 + i * 2, 12 + i * 2], [0, 1], clampI);
            // crack when the knife edge passes this cell
            const along = ((c.x - (LX - 560)) / 1120 + (c.y - (LY - 300)) / 600) / 2;
            const crackT = interpolate(sweep, [along - 0.05, along + 0.08], [0, 1], clampI);
            const isHero = i === 4;
            const mix = isHero
              ? interpolate(frame, [popAt - 10, popAt], [0, 1], clampI)
              : interpolate(frame, [popAt + 8 + i * 4, popAt + 26 + i * 4], [0, 1], clampI);
            return (
              <g key={i} transform={`translate(${c.x} ${c.y}) scale(${appear * (isHero ? 1.32 : 1.2)})`}>
                <OnionCellGlyph crack={crackT} mix={mix} frame={frame + i * 7} />
              </g>
            );
          })}
          {/* rising reaction puffs after the pop */}
          {frame > popAt + 10 &&
            Array.from({ length: 7 }).map((_, i) => {
              const tt = (((frame - popAt - 10) / 50 + i / 7) % 1 + 1) % 1;
              return (
                <circle key={i} cx={LX - 240 + i * 80 + Math.sin(frame * 0.1 + i) * 14} cy={LY + 200 - tt * 420} r={16 + tt * 18}
                  fill="rgba(108,196,119,0.55)" stroke="rgba(43,125,55,0.7)" strokeWidth={4} strokeDasharray="9 7" opacity={1 - tt} />
              );
            })}
          {/* knife slicing across */}
          {sweep > 0 && sweep < 1 && (
            <g transform={`translate(${kx} ${ky}) rotate(28) scale(2.2)`}>
              <KnifeGlyph />
            </g>
          )}
        </g>
        {/* labels */}
        {frame >= labelsAt && (
          <g opacity={interpolate(frame, [labelsAt, labelsAt + 6, popAt + 30, popAt + 40], [0, 1, 1, 0], clampI)}>
            <Label x={250} y={300} color={ENZYME_COLOR} text="enzyme" />
            <Label x={790} y={300} color={SULFUR_COLOR} text="sulfur stuff" />
          </g>
        )}
      </svg>
      <div style={{ position: "absolute", top: 1226, left: 140, width: 760, textAlign: "center", fontFamily: displayFont, fontWeight: 800, fontSize: 54, color: colors.white, WebkitTextStroke: `10px ${colors.ink}`, paintOrder: "stroke fill",
        opacity: interpolate(t, [6, 12], [0, 1], clampI) }}>
        INSIDE AN ONION
      </div>
      <Burst text="POP!" t={frame - popAt} dur={18} x={LX + 30} y={LY - 120} size={96} color={colors.coral} rotate={-6} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
        <Fern x={135} y={1200} scale={0.55} facing="right" expression="happy" pose="explain" mouthOpen={mouth} autoYawn={false} shadow={false} />
      </div>
    </AbsoluteFill>
  );
};

const Label: React.FC<{ x: number; y: number; color: string; text: string }> = ({ x, y, color, text }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-140} y={-38} width={280} height={76} rx={38} fill={color} stroke={colors.ink} strokeWidth={7} />
    <text x={0} y={16} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={44} fill={colors.ink}>{text}</text>
  </g>
);
