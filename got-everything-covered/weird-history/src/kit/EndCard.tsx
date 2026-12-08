import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Paper } from "./Paper";
import { HalftoneDefs } from "./Halftone";
import { Sunburst } from "./Sunburst";
import { bodyFont, titleFont } from "./fonts";
import { ink } from "./palette";

const CX = 475; // centred in the safe area (right 12% is Shorts UI)

/**
 * End card: navy sunburst, "WEIRD HISTORY" in Anton (mustard, brick extruded shadow),
 * "Follow Got Everything Covered" in Oswald, cream. `enterFrame` is in the caller's frame space.
 */
export const EndCard: React.FC<{ enterFrame?: number }> = ({ enterFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - enterFrame;
  const p1 = spring({ frame: t - 2, fps, config: { damping: 10, stiffness: 170, mass: 0.8 } });
  const p2 = spring({ frame: t - 8, fps, config: { damping: 10, stiffness: 170, mass: 0.8 } });
  const p3 = spring({ frame: t - 16, fps, config: { damping: 12, stiffness: 150 } });
  const word = (text: string, y: number, p: number, size: number, len: number) => {
    const s = interpolate(p, [0, 1], [2.2, 1]);
    const layer = (fill: string, dx: number, dy: number, stroke: string, sw: number) => (
      <text
        x={CX}
        y={y}
        textAnchor="middle"
        fontFamily={titleFont}
        fontSize={size}
        textLength={len}
        lengthAdjust="spacingAndGlyphs"
        fill={fill}
        stroke={stroke}
        strokeWidth={sw}
        strokeLinejoin="round"
        paintOrder="stroke"
        transform={`translate(${dx},${dy})`}
      >
        {text}
      </text>
    );
    return (
      <g opacity={p > 0.02 ? 1 : 0} transform={`translate(${CX} ${y - size * 0.35}) scale(${s}) translate(${-CX} ${-(y - size * 0.35)})`}>
        {layer(ink.brick, 16, 17, ink.brick, 12)}
        {layer(ink.outline, 8, 9, ink.outline, 24)}
        {layer(ink.mustard, 0, 0, ink.outline, 9)}
      </g>
    );
  };
  const tagY = interpolate(p3, [0, 1], [180, 0]);
  return (
    <Paper>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
        <HalftoneDefs />
        <Sunburst cx={CX} cy={820} rays={28} color={ink.navy} altColor={ink.navy2} rotateDeg={(t / fps) * 6} />
        {/* halftone vignette toward the bottom */}
        <rect x={0} y={1180} width={1080} height={740} fill="url(#ht-navy)" opacity={0.9} />
        <circle cx={CX} cy={820} r={380} fill={ink.navy} opacity={0.35} />
        <g transform={`rotate(-3 ${CX} 760)`}>
          {word("WEIRD", 760, p1, 300, 640)}
          {word("HISTORY", 1050, p2, 300, 800)}
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          left: CX - 400,
          width: 800,
          top: 1180,
          display: "flex",
          justifyContent: "center",
          transform: `translateY(${tagY}px)`,
          opacity: p3 > 0.02 ? 1 : 0,
        }}
      >
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, transform: "translate(9px,10px)", background: ink.outline, borderRadius: 18 }} />
          <div
            style={{
              position: "relative",
              background: ink.brick,
              border: `6px solid ${ink.outline}`,
              borderRadius: 18,
              padding: "14px 40px 18px",
              fontFamily: bodyFont,
              fontWeight: 700,
              fontSize: 56,
              lineHeight: 1.1,
              letterSpacing: 2,
              color: ink.paper,
              textAlign: "center",
            }}
          >
            Follow
            <br />
            Got Everything Covered
          </div>
        </div>
      </div>
    </Paper>
  );
};
