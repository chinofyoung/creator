import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { Sunburst } from "../../../kit/Sunburst";
import { titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Emu } from "../../../kit/figures/Emu";
import { BeatProps, voLocal } from "../timeline";
import { enter, jolt, Layer, PanelFrame, PushIn, raysDeg, SkyDefs } from "./parts/Backdrop";

const PANEL = { x: 84, y: 196, w: 790, h: 1040 };
const GROUND = 1080;

/**
 * A WWI "tank" silhouette with no guns: the rhomboid hull with its track running all the way
 * round, rivets and a hatch. Ground centre at (x, y), about 640 x 250 px at scale 1.
 * `trackPhase` 0..1 scrolls the track links.
 */
const Tank: React.FC<{ x: number; y: number; scale?: number; trackPhase: number }> = ({ x, y, scale = 1, trackPhase }) => {
  const hull = "M-320,-120 L-250,-250 L230,-250 L330,-40 L280,0 L-260,0 Z";
  const inner = "M-276,-118 L-224,-214 L206,-214 L284,-52 L252,-30 L-236,-30 Z";
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <path d={hull} fill={ink.outline} transform="translate(12,12)" />
      <path d={hull} fill={ink.navy2} stroke={ink.outline} strokeWidth={9} strokeLinejoin="round" />
      {/* the track links running round the hull */}
      <path
        d={hull}
        fill="none"
        stroke={ink.paper}
        strokeWidth={5}
        strokeDasharray="14 22"
        strokeDashoffset={-trackPhase * 36}
        opacity={0.75}
      />
      <path d={inner} fill={ink.khaki} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
      <path d={inner} fill="url(#ht-navy)" opacity={0.45} />
      {/* road wheels */}
      {[-180, -90, 0, 90, 180].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={-74} r={30} fill={ink.navy} stroke={ink.outline} strokeWidth={6} />
          <circle cx={wx} cy={-74} r={9} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
        </g>
      ))}
      {/* rivet rows */}
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={-200 + i * 36} cy={-190} r={5} fill={ink.outline} />
      ))}
      {/* hatch on the roof */}
      <path d="M-40,-250 L-30,-282 L50,-282 L60,-250Z" fill={ink.navy2} stroke={ink.outline} strokeWidth={7} strokeLinejoin="round" />
    </g>
  );
};

/** Laurel sprig made of leaf ellipses along an arc (mirror with dir = -1). */
const Laurel: React.FC<{ x: number; y: number; dir: 1 | -1 }> = ({ x, y, dir }) => (
  <g transform={`translate(${x},${y}) scale(${dir},1)`}>
    <path d="M0,0 Q-60,-60 -40,-170" stroke={ink.outline} strokeWidth={6} fill="none" strokeLinecap="round" />
    {Array.from({ length: 6 }, (_, i) => {
      const t = i / 5;
      const px = -60 * 2 * t * (1 - t) - 40 * t * t + 0;
      const py = -60 * 2 * t * (1 - t) - 170 * t * t;
      return (
        <g key={i} transform={`translate(${px},${py}) rotate(${-40 + t * 30})`}>
          <ellipse cx={-22} cy={0} rx={22} ry={9} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
          <ellipse cx={14} cy={-10} rx={18} ry={8} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} transform="rotate(-50 14 -10)" />
        </g>
      );
    })}
  </g>
);

/**
 * Beat 7: "The commander said the birds could face machine guns like tanks." A WWI
 * recruitment-style panel: a heroic emu standing proud in front of a gunless tank, sunburst
 * behind, and the caption plate "LIKE TANKS" slamming in on the words.
 */
export const Beat07Tanks: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const v = voLocal(7);
  // "like tanks." lands about 2.95 s into the clip (word-weight estimate over the single phrase)
  const plateAt = v + 86;
  const pPanel = enter(f, 0, 13, 120);
  const panelDy = interpolate(pPanel, [0, 1], [1300, 0]);
  const panelRot = interpolate(pPanel, [0, 1], [6, -1.5]);
  const pEmu = enter(f, 10, 11, 110);
  const pTank = enter(f, 4, 14, 90);
  const pPlate = enter(f, plateAt, 10, 220);
  const shake = jolt(f, plateAt + 3, 12, 12);
  // the hero puffs his chest a little on "like tanks"
  const puff = interpolate(f - plateAt, [0, 4, 14], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const emuS = 1.75 * interpolate(pEmu, [0, 1], [0.6, 1]) * (1 + puff * 0.05);
  const breath = Math.sin(f / 9) * 4;
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 700]} shake={shake}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          {/* the wall the poster is pasted on */}
          <rect x={0} y={0} width={1080} height={1920} fill={ink.khaki} />
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ht-navy)" opacity={0.35} />
        </Layer>
        <Layer style={{ transform: `translateY(${panelDy}px) rotate(${panelRot}deg)`, transformOrigin: "475px 716px" }}>
          <HalftoneDefs />
          <SkyDefs />
          <defs>
            <clipPath id="b7-panel">
              <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} />
            </clipPath>
          </defs>
          <PanelFrame x={PANEL.x} y={PANEL.y} w={PANEL.w} h={PANEL.h} fill={ink.paper} />
          <g clipPath="url(#b7-panel)">
            <Sunburst cx={475} cy={GROUND - 260} rays={28} color={ink.brick} altColor={ink.paper} rotateDeg={raysDeg(f)} radius={1200} />
            <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} fill="url(#ht-brick)" opacity={0.3} />
            {/* ground band */}
            <rect x={PANEL.x} y={GROUND} width={PANEL.w} height={PANEL.y + PANEL.h - GROUND} fill={ink.mustard} />
            <rect x={PANEL.x} y={GROUND} width={PANEL.w} height={PANEL.y + PANEL.h - GROUND} fill="url(#ht-brick)" opacity={0.4} />
            <path d={`M${PANEL.x},${GROUND} L${PANEL.x + PANEL.w},${GROUND}`} stroke={ink.outline} strokeWidth={7} />
            <g opacity={interpolate(pTank, [0, 1], [0, 1])} transform={`translate(${interpolate(pTank, [0, 1], [-500, 0])},0)`}>
              <Tank x={470} y={GROUND + 6} scale={0.86} trackPhase={(f / 14) % 1} />
            </g>
            <Laurel x={190} y={GROUND - 250} dir={1} />
            <Laurel x={760} y={GROUND - 250} dir={-1} />
            <g transform={`translate(0,${breath * 0.3})`}>
              <Emu x={500} y={GROUND + 18} scale={emuS} facing="right" pose="heroic" expression="smug" cycle={(f / 30) % 1} />
            </g>
          </g>
          {/* poster's inner double rule */}
          <rect x={PANEL.x + 22} y={PANEL.y + 22} width={PANEL.w - 44} height={PANEL.h - 44} fill="none" stroke={ink.outline} strokeWidth={4} />
          {/* the "LIKE TANKS" caption plate */}
          {f >= plateAt && (
            <g transform={`translate(475 ${PANEL.y + PANEL.h - 120}) scale(${interpolate(pPlate, [0, 1], [1.8, 1])}) rotate(-2)`} opacity={Math.min(1, (f - plateAt) / 3)}>
              <path d="M-360,-80 L360,-92 L344,-6 L360,78 L-360,90 L-344,4Z" fill={ink.outline} transform="translate(10,12)" />
              <path d="M-360,-80 L360,-92 L344,-6 L360,78 L-360,90 L-344,4Z" fill={ink.navy} stroke={ink.outline} strokeWidth={8} strokeLinejoin="round" />
              <path d="M-316,-62 L316,-72 M-316,64 L316,72" stroke={ink.paper} strokeWidth={3} opacity={0.7} />
              <text x={0} y={48} textAnchor="middle" fontFamily={titleFont} fontSize={136} fill={ink.mustard} textLength={600} lengthAdjust="spacingAndGlyphs" stroke={ink.outline} strokeWidth={6} paintOrder="stroke">
                LIKE TANKS
              </text>
            </g>
          )}
        </Layer>
      </PushIn>
    </Paper>
  );
};
