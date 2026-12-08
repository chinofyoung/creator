import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { bodyFont } from "./fonts";
import { ink } from "./palette";

/** Rubber stamp thump: scales 1.6 -> 1 with a small shake. Positioned by centre (x, y). */
export const Stamp: React.FC<{
  text: string;
  color?: string;
  x: number;
  y: number;
  rotateDeg?: number;
  enterFrame?: number;
  fontSize?: number;
}> = ({ text, color = ink.brick, x, y, rotateDeg = -8, enterFrame = 0, fontSize = 96 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - enterFrame;
  if (t < 0) return null;
  const p = spring({ frame: t, fps, config: { damping: 12, stiffness: 260, mass: 0.6 } });
  const scale = interpolate(p, [0, 1], [1.6, 1]);
  const opacity = interpolate(t, [0, 3], [0, 0.92], { extrapolateRight: "clamp" });
  const shake = t < 8 ? Math.sin(t * 3.1) * (8 - t) * 0.5 : 0;
  const w = text.length * fontSize * 0.62 + 56;
  const h = fontSize + 44;
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        opacity,
        transform: `translate(${shake}px, ${-shake * 0.6}px) rotate(${rotateDeg}deg) scale(${scale})`,
        border: `8px solid ${color}`,
        outline: `3px solid ${color}`,
        outlineOffset: -20,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color,
        fontFamily: bodyFont,
        fontWeight: 700,
        fontSize,
        letterSpacing: 8,
        lineHeight: 1,
      }}
    >
      {text}
    </div>
  );
};
