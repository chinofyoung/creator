import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { bodyFont } from "../../kit/fonts";
import { ink } from "../../kit/palette";

/**
 * Place/date tag ("EDINBURGH, 1822"): Oswald on a brick ribbon with notched ends, an off-black
 * drop and paper rules. Centred on (x, y) in frame pixels; unfurls from the left on enterFrame.
 * Render as an absolutely-positioned overlay above a scene.
 */
export const Tag: React.FC<{ text: string; x: number; y: number; enterFrame?: number; fontSize?: number }> = ({
  text,
  x,
  y,
  enterFrame = 0,
  fontSize = 58,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - enterFrame;
  if (t < 0) return null;
  const p = spring({ frame: t, fps, config: { damping: 13, stiffness: 200, mass: 0.6 } });
  const reveal = interpolate(p, [0, 1], [0, 100], { extrapolateRight: "clamp" });
  const notch = `polygon(0 0, 100% 0, calc(100% - 26px) 50%, 100% 100%, 0 100%, 26px 50%)`;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(-50%, -50%) rotate(-2deg)`,
        clipPath: `inset(-40px ${100 - reveal}% -40px -40px)`,
      }}
    >
      <div style={{ position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, transform: "translate(8px,9px)", background: ink.outline, clipPath: notch }} />
        <div
          style={{
            position: "relative",
            background: ink.outline,
            clipPath: notch,
            padding: 6,
          }}
        >
          <div
            style={{
              position: "relative",
              background: ink.brick,
              clipPath: `polygon(0 0, 100% 0, calc(100% - 22px) 50%, 100% 100%, 0 100%, 22px 50%)`,
              padding: `${fontSize * 0.16}px ${fontSize * 1.0}px ${fontSize * 0.22}px`,
              fontFamily: bodyFont,
              fontWeight: 700,
              fontSize,
              lineHeight: 1.15,
              letterSpacing: 4,
              color: ink.paper,
              whiteSpace: "nowrap",
            }}
          >
            <div style={{ position: "absolute", left: 40, right: 40, top: 8, height: 3, background: ink.paper, opacity: 0.8 }} />
            <div style={{ position: "absolute", left: 40, right: 40, bottom: 8, height: 3, background: ink.paper, opacity: 0.8 }} />
            {text}
          </div>
        </div>
      </div>
    </div>
  );
};
