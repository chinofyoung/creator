import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { TimedChunk } from "../../components/Captions";
import { colors, displayFont } from "../../theme";

const clampI = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const INK = colors.ink;
const outline = (px: number) => ({ WebkitTextStroke: `${px}px ${INK}`, paintOrder: "stroke fill" as const });

/** Beat-1 hook: the episode question at the top of the frame, "BRAIN FREEZE" frosty and shivering. */
export const HookTitle: React.FC<{ until: number }> = ({ until }) => {
  const frame = useCurrentFrame();
  if (frame >= until) return null;
  const pop = interpolate(frame, [0, 4, 8], [0.6, 1.08, 1], clampI);
  const out = interpolate(frame, [until - 6, until], [1, 0], clampI);
  const shiver = Math.sin(frame * 2.4) * 3;
  return (
    <div style={{ position: "absolute", left: 60, width: 880, top: 250, transform: `scale(${pop})`, transformOrigin: "50% 0", opacity: out, textAlign: "center", fontFamily: displayFont, fontWeight: 800, lineHeight: 0.98 }}>
      <div style={{ fontSize: 74, color: colors.white, ...outline(13), textShadow: `0 6px 0 ${INK}` }}>Why does ice cream</div>
      <div style={{ fontSize: 74, color: colors.white, ...outline(13), textShadow: `0 6px 0 ${INK}` }}>give you</div>
      <div style={{ fontSize: 124, color: colors.skyLight, ...outline(17), textShadow: `0 8px 0 ${INK}`, display: "inline-block", transform: `translateX(${shiver}px) rotate(${-3 + shiver * 0.3}deg)` }}>
        BRAIN FREEZE?
      </div>
    </div>
  );
};

/** Caption for Max's tongue-pressed, muffled line: wobbly italic text in a frosty bubble. */
export const MuffledCaption: React.FC<{ chunks: TimedChunk[] }> = ({ chunks }) => {
  const frame = useCurrentFrame();
  const chunk = chunks.find((c) => frame >= c.start && frame < c.end);
  if (!chunk) return null;
  const pop = interpolate(frame - chunk.start, [0, 3, 6], [0.85, 1.05, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 90, width: 820, top: 1480, transform: `translateY(-50%) scale(${pop})`, textAlign: "center", fontFamily: displayFont }}>
      <div style={{ marginBottom: 12 }}>
        <span style={{ display: "inline-block", fontSize: 36, fontWeight: 800, lineHeight: 1, padding: "8px 22px 4px", borderRadius: 999, background: colors.sky, color: INK, border: `5px solid ${INK}`, letterSpacing: 2 }}>
          MAX (MUFFLED)
        </span>
      </div>
      <div style={{ display: "inline-block", padding: "22px 54px 26px", borderRadius: 60, background: colors.skyPale, border: `10px solid ${INK}`, boxShadow: `0 10px 0 rgba(13,42,68,0.4)` }}>
        {chunk.words.map((w, i) => {
          const active = frame >= w.start && frame < w.end;
          const wob = Math.sin(frame * 0.7 + i * 2) * 4;
          return (
            <span key={i} style={{ display: "inline-block", margin: "0 10px", fontStyle: "italic", fontWeight: 800, fontSize: 92, lineHeight: 1.05, color: active ? colors.skyDeep : INK, transform: `translateY(${wob}px) skewX(-6deg) scale(${active ? 1.06 : 1})` }}>
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
