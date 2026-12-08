import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HalftoneDefs } from "../../kit/Halftone";
import { Sunburst } from "../../kit/Sunburst";
import { bodyFont } from "../../kit/fonts";
import { ink } from "../../kit/palette";
import { ExtrudedText } from "./Extruded";
import { LH, LW } from "./frame";
import { PaperWide } from "./PaperWide";

const CX = LW / 2;

/**
 * Widescreen end card (twin of kit/EndCard): navy sunburst, "WEIRD HISTORY" on one line in
 * extruded mustard Anton, and a brick "Subscribe to Got Everything Covered" plate below.
 */
export const LongformEndCard: React.FC<{ enterFrame?: number }> = ({ enterFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - enterFrame;
  const p1 = spring({ frame: t - 2, fps, config: { damping: 10, stiffness: 170, mass: 0.8 } });
  const p2 = spring({ frame: t - 8, fps, config: { damping: 10, stiffness: 170, mass: 0.8 } });
  const p3 = spring({ frame: t - 16, fps, config: { damping: 12, stiffness: 150 } });
  const word = (text: string, x: number, p: number, len: number) => {
    const s = interpolate(p, [0, 1], [2.2, 1]);
    const y = 560;
    const cy = y - 110;
    return (
      <g opacity={p > 0.02 ? 1 : 0} transform={`translate(${x} ${cy}) scale(${s}) translate(${-x} ${-cy})`}>
        <ExtrudedText text={text} x={x} y={y} size={320} len={len} />
      </g>
    );
  };
  const tagY = interpolate(p3, [0, 1], [260, 0]);
  return (
    <PaperWide>
      <svg width={LW} height={LH} viewBox={`0 0 ${LW} ${LH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <HalftoneDefs />
        <Sunburst cx={CX} cy={460} rays={36} color={ink.navy} altColor={ink.navy2} rotateDeg={(t / fps) * 6} />
        <rect x={0} y={760} width={LW} height={320} fill="url(#ht-navy)" opacity={0.9} />
        <ellipse cx={CX} cy={440} rx={820} ry={330} fill={ink.navy} opacity={0.35} />
        <g transform={`rotate(-2.5 ${CX} 460)`}>
          {word("WEIRD", 520, p1, 560)}
          {word("HISTORY", 1290, p2, 800)}
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          left: 0,
          width: LW,
          top: 720,
          display: "flex",
          justifyContent: "center",
          transform: `translateY(${tagY}px)`,
          opacity: p3 > 0.02 ? 1 : 0,
        }}
      >
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, transform: "translate(10px,11px)", background: ink.outline, borderRadius: 20 }} />
          <div
            style={{
              position: "relative",
              background: ink.brick,
              border: `7px solid ${ink.outline}`,
              borderRadius: 20,
              padding: "18px 60px 24px",
              fontFamily: bodyFont,
              fontWeight: 700,
              fontSize: 72,
              lineHeight: 1.1,
              letterSpacing: 2,
              color: ink.paper,
              textAlign: "center",
              whiteSpace: "nowrap",
            }}
          >
            Subscribe to Got Everything Covered
          </div>
        </div>
      </div>
    </PaperWide>
  );
};
