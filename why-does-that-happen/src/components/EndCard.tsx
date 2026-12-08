import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Character } from "../characters/Character";
import { Fern } from "../characters/Fern";
import { colors, displayFont } from "../theme";

/**
 * Series end card: sky backdrop, "Why Does That Happen?" title, cast lineup and
 * a call to action. Use inside a <Sequence>; frame 0 = card starts sliding in.
 */
export const EndCard: React.FC<{ cta?: string; question?: string; /** Optional extra cast member (e.g. a pet) drawn in front of the lineup. */ extra?: React.ReactNode }> = ({ cta = "Drop your question in the comments!", question, extra }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inP = spring({ frame, fps, config: { damping: 14, mass: 0.6 } });
  const titleP = spring({ frame: frame - 4, fps, config: { damping: 10, mass: 0.5 } });
  const castP = spring({ frame: frame - 8, fps, config: { damping: 13 } });
  const wipe = interpolate(inP, [0, 1], [1920, 0]);
  return (
    <AbsoluteFill style={{ transform: `translateY(${wipe}px)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <linearGradient id="endcard-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={colors.sky} />
            <stop offset="1" stopColor={colors.skyLight} />
          </linearGradient>
          <radialGradient id="endcard-rays" cx="0.5" cy="0.36" r="0.7">
            <stop offset="0" stopColor={colors.sunLight} stopOpacity={0.9} />
            <stop offset="0.5" stopColor={colors.sunLight} stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#endcard-sky)" />
        <g transform={`translate(540 700) rotate(${frame * 0.6})`} opacity={0.35}>
          {Array.from({ length: 16 }).map((_, i) => (
            <path key={i} d="M 0 0 L -70 -1200 L 70 -1200 Z" fill={colors.white} transform={`rotate(${i * 22.5})`} />
          ))}
        </g>
        <rect width={1080} height={1920} fill="url(#endcard-rays)" />
        <rect x={0} y={1500} width={1080} height={420} fill={colors.skyPale} />
        <rect x={0} y={1500} width={1080} height={10} fill={colors.ink} opacity={0.18} />
      </svg>
      <div style={{ position: "absolute", top: 330, left: 0, right: 0, textAlign: "center", lineHeight: 0.95, fontFamily: displayFont, fontWeight: 800, transform: `scale(${titleP})` }}>
        <div style={{ fontSize: 120, color: colors.white, WebkitTextStroke: `14px ${colors.ink}`, paintOrder: "stroke fill" }}>Why Does</div>
        <div style={{ fontSize: 150, color: colors.sun, WebkitTextStroke: `16px ${colors.ink}`, paintOrder: "stroke fill" }}>That Happen?</div>
        {question && (
          <div style={{ marginTop: 30, fontSize: 54, color: colors.ink, fontWeight: 700 }}>{question}</div>
        )}
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${(1 - castP) * 500}px)` }}>
        <Fern x={540} y={1540} scale={0.95} expression="happy" pose="idle" autoYawn={false} />
        <Character id="jess" pose="wave" expression="happy" facing="right" x={250} y={1560} scale={1.35} />
        <Character id="max" pose="celebrate" expression="laughing" facing="left" x={840} y={1560} scale={1.25} />
        {extra}
      </div>
      <div style={{ position: "absolute", top: 690, left: 70, width: 800, textAlign: "center", fontFamily: displayFont, fontWeight: 800, fontSize: 58, lineHeight: 1.05, color: colors.white, WebkitTextStroke: `10px ${colors.ink}`, paintOrder: "stroke fill", opacity: interpolate(frame, [10, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        {cta}
      </div>
    </AbsoluteFill>
  );
};
