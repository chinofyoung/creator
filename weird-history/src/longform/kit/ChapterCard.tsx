import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { HalftoneDefs } from "../../kit/Halftone";
import { Sunburst } from "../../kit/Sunburst";
import { bodyFont, titleFont } from "../../kit/fonts";
import { ink } from "../../kit/palette";
import { ExtrudedText, Ribbon, antonLen, wrapTitle } from "./Extruded";
import { LH, LW } from "./frame";
import { PaperWide } from "./PaperWide";

/**
 * Poster chapter card. Left: a mustard seal medallion carrying `word` (a short numeral such as
 * "I" or "1"; omit it to drop the seal and centre the type). Right: a brick ribbon with `number`
 * ("CHAPTER ONE") over the chapter `title` ("THE SOLDIER") in extruded mustard Anton.
 * Background: paper with a brick sunburst behind the seal and a navy halftone foot.
 */
export const ChapterCard: React.FC<{ number: string; word?: string; title: string; enterFrame?: number }> = ({
  number,
  word,
  title,
  enterFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - enterFrame;
  const hasSeal = !!word;
  const sealX = 400;
  const sealY = 500;
  const textCX = hasSeal ? 1200 : LW / 2;
  const maxW = hasSeal ? 1060 : 1560;
  const lines = wrapTitle(title.toUpperCase(), hasSeal ? 11 : 16);
  const size = lines.length === 1 ? (hasSeal ? 250 : 300) : hasSeal ? 190 : 230;
  const pitch = size * 1.02;
  const ribbonY = lines.length === 1 ? 340 : 250;
  const firstBase = ribbonY + 120 + size * 0.86;

  const ps = spring({ frame: t, fps, config: { damping: 10, stiffness: 150, mass: 0.9 } });
  const pr = spring({ frame: t - 4, fps, config: { damping: 11, stiffness: 190, mass: 0.7 } });
  const sealScale = interpolate(ps, [0, 1], [0.2, 1]);
  const sealRot = interpolate(ps, [0, 1], [-90, -6]);
  const ribbonX = interpolate(pr, [0, 1], [1500, 0]);

  return (
    <PaperWide>
      <svg width={LW} height={LH} viewBox={`0 0 ${LW} ${LH}`} style={{ position: "absolute", left: 0, top: 0 }}>
        <HalftoneDefs />
        <Sunburst
          cx={hasSeal ? sealX : LW / 2}
          cy={sealY}
          rays={32}
          color={ink.brick}
          altColor={ink.paper}
          rotateDeg={(t / fps) * 5}
        />
        <rect x={0} y={0} width={LW} height={LH} fill={ink.paper} opacity={0.18} />
        <path d={`M0,${LH - 130} L${LW},${LH - 175} L${LW},${LH} L0,${LH}Z`} fill={ink.navy} />
        <path d={`M0,${LH - 130} L${LW},${LH - 175}`} stroke={ink.outline} strokeWidth={8} />
        <path d={`M0,${LH - 200} L${LW},${LH - 245} L${LW},${LH - 175} L0,${LH - 130}Z`} fill="url(#ht-navy)" opacity={0.7} />
        {hasSeal && t >= 0 && (
          <g transform={`translate(${sealX} ${sealY}) rotate(${sealRot}) scale(${sealScale})`}>
            <circle r={215} fill={ink.outline} transform="translate(12,13)" />
            <circle r={215} fill={ink.mustard} stroke={ink.outline} strokeWidth={9} />
            <circle r={182} fill="none" stroke={ink.outline} strokeWidth={4} />
            <circle r={168} fill="url(#ht-brick)" opacity={0.25} />
            {Array.from({ length: 36 }).map((_, i) => {
              const a = (i / 36) * Math.PI * 2;
              return <circle key={i} cx={Math.cos(a) * 198} cy={Math.sin(a) * 198} r={5} fill={ink.outline} />;
            })}
            <text
              x={0}
              y={word && word.length > 2 ? 62 : 84}
              textAnchor="middle"
              fontFamily={titleFont}
              fontSize={word && word.length > 2 ? 160 : 220}
              fill={ink.brick}
              stroke={ink.outline}
              strokeWidth={8}
              paintOrder="stroke"
            >
              {word}
            </text>
            <text x={0} y={-112} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={30} letterSpacing={10} fill={ink.outline}>
              ★ ★ ★
            </text>
          </g>
        )}
        <g transform={`rotate(-2 ${textCX} 540)`}>
          <g transform={`translate(${ribbonX},0)`} opacity={t >= 0 ? 1 : 0}>
            <Ribbon text={number.toUpperCase()} cx={textCX} cy={ribbonY} w={Math.min(maxW - 120, 760)} h={118} size={70} />
          </g>
          {lines.map((line, i) => {
            const p = spring({ frame: t - 10 - i * 5, fps, config: { damping: 9, stiffness: 160, mass: 0.9 } });
            const s = interpolate(p, [0, 1], [2.2, 1]);
            const y = firstBase + i * pitch;
            const cy = y - size * 0.4;
            return (
              <g key={i} opacity={p > 0.02 ? 1 : 0} transform={`translate(${textCX} ${cy}) scale(${s}) translate(${-textCX} ${-cy})`}>
                <ExtrudedText text={line} x={textCX} y={y} size={size} len={antonLen(line, size, maxW)} />
              </g>
            );
          })}
        </g>
      </svg>
    </PaperWide>
  );
};
