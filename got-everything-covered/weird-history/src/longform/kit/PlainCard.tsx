import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { bodyFont } from "../../kit/fonts";
import { ink } from "../../kit/palette";
import { PaperWide } from "./PaperWide";

/**
 * Sober still card for serious beats: plain paper, a thin double rule, centred Oswald lines in
 * off-black. No sunburst, no stamp, no bounce: a slow fade in only.
 */
export const PlainCard: React.FC<{ lines: string[]; enterFrame?: number; fontSize?: number }> = ({
  lines,
  enterFrame = 0,
  fontSize = 72,
}) => {
  const frame = useCurrentFrame();
  const t = frame - enterFrame;
  const o = interpolate(t, [0, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <PaperWide grain={0.22}>
      <div
        style={{
          position: "absolute",
          left: 200,
          top: 150,
          right: 200,
          bottom: 150,
          border: `4px solid ${ink.outline}`,
          outline: `2px solid ${ink.outline}`,
          outlineOffset: -18,
          opacity: o,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 260,
          right: 260,
          top: 210,
          bottom: 210,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: fontSize * 0.45,
          opacity: o,
        }}
      >
        {lines.map((l, i) => (
          <div
            key={i}
            style={{
              fontFamily: bodyFont,
              fontWeight: 500,
              fontSize,
              lineHeight: 1.2,
              letterSpacing: 2,
              color: ink.outline,
              textAlign: "center",
            }}
          >
            {l}
          </div>
        ))}
      </div>
    </PaperWide>
  );
};
