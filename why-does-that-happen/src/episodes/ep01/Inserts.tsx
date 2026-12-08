import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { KnifeGlyph } from "../../props/Knife";
import { OnionCellGlyph } from "../../props/OnionCell";
import { CarWashGlyph } from "../../props/CarWash";
import { colors, displayFont } from "../../theme";

const clampI = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const outline = (px: number) => ({ WebkitTextStroke: `${px}px ${colors.ink}`, paintOrder: "stroke fill" as const });

/** Beat-1 hook: the episode question in the caption zone. */
export const HookTitle: React.FC<{ until: number }> = ({ until }) => {
  const frame = useCurrentFrame();
  if (frame >= until) return null;
  const pop = interpolate(frame, [0, 4, 8], [0.6, 1.08, 1], clampI);
  const cry = interpolate(frame % 12, [0, 6, 12], [1, 1.12, 1]);
  return (
    <div style={{ position: "absolute", left: 60, width: 880, top: 1480, transform: `translateY(-50%) scale(${pop})`, textAlign: "center", fontFamily: displayFont, fontWeight: 800, lineHeight: 0.98 }}>
      <div style={{ fontSize: 92, color: colors.white, ...outline(14), textShadow: `0 7px 0 ${colors.ink}` }}>Why do onions</div>
      <div style={{ fontSize: 112, color: colors.white, ...outline(16), textShadow: `0 8px 0 ${colors.ink}` }}>
        make you <span style={{ display: "inline-block", color: colors.sky, transform: `scale(${cry})` }}>CRY?</span>
      </div>
    </div>
  );
};

/** Beat 9: car-wash gag drawn in screen space over Jess's eye. */
export const CarWashOverlay: React.FC<{ x: number; y: number; start: number; end: number; splashAt: number; size: number }> = ({ x, y, start, end, splashAt, size }) => {
  const frame = useCurrentFrame();
  if (frame < start || frame >= end) return null;
  const p = (frame - start) / (end - start);
  const splash = interpolate(frame, [splashAt, splashAt + 14], [0, 1], clampI);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g transform={`translate(${x} ${y})`}>
        <CarWashGlyph progress={p} frame={frame} splash={splash > 0 && splash < 1 ? splash : 0} size={size} />
      </g>
      {frame >= splashAt + 8 && (
        <g transform={`translate(${x + size * 0.75} ${y - size * 0.75}) scale(${interpolate(frame, [splashAt + 8, splashAt + 14], [0, 1], clampI)})`}>
          <path d="M 0 -40 L 10 -10 L 40 0 L 10 10 L 0 40 L -10 10 L -40 0 L -10 -10 Z" fill={colors.white} stroke={colors.ink} strokeWidth={5} strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
};

/** Beat 13: the shiny sharp knife hero badge (ting!). */
export const KnifeInsert: React.FC<{ start: number; end: number; tingAt: number }> = ({ start, end, tingAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < start || frame >= end) return null;
  const inS = spring({ frame: frame - start, fps, config: { damping: 12, mass: 0.6 } });
  const outS = interpolate(frame, [end - 6, end], [1, 0], clampI);
  const s = inS * outS;
  const shine = interpolate(frame, [tingAt - 4, tingAt + 8], [0, 1], clampI);
  const sparkle = interpolate(frame, [tingAt, tingAt + 3, tingAt + 16], [0, 1, 0], clampI);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <rect width={1080} height={1920} fill={colors.ink} opacity={0.35 * s} />
      <g transform={`translate(500 860) scale(${s})`}>
        <circle r={330} fill={colors.ink} />
        <circle r={316} fill={colors.skyPale} />
        {Array.from({ length: 12 }).map((_, i) => (
          <path key={i} d="M 0 0 L -40 -300 L 40 -300 Z" fill={colors.white} transform={`rotate(${i * 30 + frame})`} opacity={0.7} />
        ))}
        <g transform="rotate(-20) scale(2.6) translate(-55 0)">
          <KnifeGlyph shine={shine} sparkle={sparkle} />
        </g>
        <text x={0} y={250} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={74} fill={colors.sun} style={outline(12)}>SHARP!</text>
      </g>
    </svg>
  );
};

const Badge: React.FC<{ x: number; y: number; s: number; children: React.ReactNode; label: string }> = ({ x, y, s, children, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={128} fill={colors.ink} />
    <circle r={116} fill={colors.white} />
    {children}
    <g transform="translate(0 132)">
      <rect x={-118} y={-30} width={236} height={60} rx={30} fill={colors.sun} stroke={colors.ink} strokeWidth={6} />
      <text x={0} y={14} textAnchor="middle" fontFamily={displayFont} fontWeight={800} fontSize={38} fill={colors.ink}>{label}</text>
    </g>
  </g>
);

const Snowflake: React.FC = () => (
  <g stroke={colors.skyDeep} strokeWidth={12} strokeLinecap="round">
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <path d="M 0 -78 L 0 78" />
        <path d="M 0 -50 L -20 -70 M 0 -50 L 20 -70 M 0 50 L -20 70 M 0 50 L 20 70" />
      </g>
    ))}
  </g>
);

/** Beat 13 tips: "cold = slower" and "clean cut = fewer broken cells". */
export const TipBadges: React.FC<{ coldAt: number; cutAt: number; end: number }> = ({ coldAt, cutAt, end }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < coldAt || frame >= end) return null;
  const out = interpolate(frame, [end - 6, end], [1, 0], clampI);
  const s1 = spring({ frame: frame - coldAt, fps, config: { damping: 11 } }) * out;
  const s2 = frame >= cutAt ? spring({ frame: frame - cutAt, fps, config: { damping: 11 } }) * out : 0;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
      <Badge x={260} y={1130} s={s1 * 0.9} label="COLD = SLOW">
        <g transform={`rotate(${frame * 1.5})`}><Snowflake /></g>
      </Badge>
      {s2 > 0 && (
        <Badge x={720} y={1130} s={s2 * 0.9} label="CLEAN CUT">
          <g transform="translate(0 20) scale(0.95)">
            <OnionCellGlyph w={130} h={96} faces={false} frame={frame} />
          </g>
          <g transform="translate(-70 -60) rotate(25) scale(0.9)">
            <KnifeGlyph />
          </g>
        </Badge>
      )}
    </svg>
  );
};
