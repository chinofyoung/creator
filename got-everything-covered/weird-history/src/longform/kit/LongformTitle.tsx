import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HalftoneDefs } from "../../kit/Halftone";
import { Sunburst } from "../../kit/Sunburst";
import { ink } from "../../kit/palette";
import { ExtrudedText, Ribbon, antonLen, wrapTitle } from "./Extruded";
import { LH, LW } from "./frame";
import { PaperWide } from "./PaperWide";

const CX = LW / 2;

/**
 * Widescreen title card: navy sunburst, brick ribbon (e.g. "WEIRD HISTORY") sliding in on top,
 * then the title slammed in line by line as extruded mustard Anton. Long titles wrap into
 * balanced lines (or split on "\n"). `enterFrame` is in the caller's frame space.
 */
export const LongformTitle: React.FC<{ title: string; ribbon: string; enterFrame?: number }> = ({
  title,
  ribbon,
  enterFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - enterFrame;
  const lines = wrapTitle(title.toUpperCase(), 16);
  const n = lines.length;
  const size = n <= 1 ? 330 : n === 2 ? 270 : 206;
  const top = 300;
  const avail = 1000 - top;
  const pitch = n <= 1 ? 0 : Math.min(size * 1.03, (avail - size * 0.86) / (n - 1));
  const block = size * 0.86 + pitch * (n - 1);
  const firstBase = top + (avail - block) / 2 + size * 0.86;

  const pr = spring({ frame: t, fps, config: { damping: 11, stiffness: 190, mass: 0.7 } });
  const ribbonX = interpolate(pr, [0, 1], [-1700, 0]);

  return (
    <PaperWide>
      <svg width={LW} height={LH} viewBox={`0 0 ${LW} ${LH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <HalftoneDefs />
        <Sunburst cx={CX} cy={640} rays={36} color={ink.navy} altColor={ink.navy2} rotateDeg={(t / fps) * 4} />
        <circle cx={CX} cy={640} r={520} fill={ink.navy} opacity={0.35} />
        <rect x={0} y={860} width={LW} height={220} fill="url(#ht-navy)" opacity={0.9} />
        <rect x={0} y={0} width={LW} height={120} fill="url(#ht-navy)" opacity={0.6} />
        <g transform={`rotate(-1.6 ${CX} 540)`}>
          <g transform={`translate(${ribbonX},0)`} opacity={t >= 0 ? 1 : 0}>
            <Ribbon text={ribbon.toUpperCase()} cx={CX} cy={170} w={820} />
          </g>
          {lines.map((line, i) => {
            const p = spring({ frame: t - 6 - i * 5, fps, config: { damping: 9, stiffness: 160, mass: 0.9 } });
            const s = interpolate(p, [0, 1], [2.3, 1]);
            const y = firstBase + i * pitch;
            const cy = y - size * 0.4;
            return (
              <g key={i} opacity={p > 0.02 ? 1 : 0} transform={`translate(${CX} ${cy}) scale(${s}) translate(${-CX} ${-cy})`}>
                <ExtrudedText text={line} x={CX} y={y} size={size} len={antonLen(line, size, 1560)} />
              </g>
            );
          })}
        </g>
      </svg>
    </PaperWide>
  );
};
