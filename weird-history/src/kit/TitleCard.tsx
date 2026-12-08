import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { titleFont } from "./fonts";
import { ink } from "./palette";

/** Brick ribbon over a giant mustard word with an extruded brick+outline shadow. Slams in from enterFrame. */
export const TitleCard: React.FC<{
  ribbon: string;
  big: string;
  enterFrame?: number;
  /** Vertical position of the ribbon centre. */
  y?: number;
}> = ({ ribbon, big, enterFrame = 0, y = 380 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - enterFrame;
  const pr = spring({ frame: t, fps, config: { damping: 11, stiffness: 190, mass: 0.7 } });
  const pb = spring({ frame: t - 6, fps, config: { damping: 9, stiffness: 160, mass: 0.9 } });
  const ribbonX = interpolate(pr, [0, 1], [-1100, 0]);
  const bigScale = interpolate(pb, [0, 1], [2.4, 1]);
  const bigOpacity = t < 6 ? 0 : 1;
  if (t < 0) return null;

  const bigY = y + 336;
  const bigSize = 320;
  const bigLen = 880;
  const bigText = (fill: string, dx: number, dy: number, stroke: string, sw: number) => (
    <text
      x={510}
      y={bigY}
      textAnchor="middle"
      fontFamily={titleFont}
      fontSize={bigSize}
      fill={fill}
      textLength={bigLen}
      lengthAdjust="spacingAndGlyphs"
      transform={`translate(${dx},${dy})`}
      stroke={stroke}
      strokeWidth={sw}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {big}
    </text>
  );
  const ribbonPath = "M44,318 L976,300 L958,376 L976,452 L44,470 L62,394Z";

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
    >
      <g transform={`translate(0,${y - 380}) rotate(-2.2 510 380)`}>
        <g transform={`translate(${ribbonX},0)`}>
          <path d={ribbonPath} fill={ink.outline} transform="translate(8,9)" />
          <path d={ribbonPath} fill={ink.brick} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
          <path d="M96,330 L930,316 M96,442 L930,456" stroke={ink.paper} strokeWidth={3} opacity={0.8} />
          <text
            x={510}
            y={420}
            textAnchor="middle"
            fontFamily={titleFont}
            fontSize={82}
            fill={ink.paper}
            textLength={800}
            lengthAdjust="spacingAndGlyphs"
          >
            {ribbon}
          </text>
        </g>
      </g>
      <g
        opacity={bigOpacity}
        transform={`rotate(-2.2 510 ${y + 260}) translate(510 ${bigY - 120}) scale(${bigScale}) translate(-510 ${-(bigY - 120)})`}
      >
        {bigText(ink.brick, 14, 15, ink.brick, 10)}
        {bigText(ink.outline, 7, 8, ink.outline, 22)}
        {bigText(ink.mustard, 0, 0, ink.outline, 8)}
      </g>
    </svg>
  );
};
