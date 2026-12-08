import React from "react";
import { interpolate } from "remotion";
import { Paper } from "../../../kit/Paper";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { titleFont } from "../../../kit/fonts";
import { Gentleman } from "../../../kit/figures/Gentleman";
import { Lady } from "../../../kit/figures/Lady";
import { EiffelTower } from "../../../kit/figures/EiffelTower";
import { BeatProps, segLocal } from "../timeline";
import { enter, Layer, PushIn, SkyDefs } from "../../ep01/scenes/parts/Backdrop";
import { HotelWall } from "./parts/Hotel";
import { NamePlate } from "./parts/Props";

const FOOT_Y = 1310;
const POISSON_X = 300;
const WIFE_X = 735;
const BUBBLE = { x: 640, y: 480, r: 150 };

/** Thought bubble with the tower in it; pops in at `p` (0..1). */
const TowerDream: React.FC<{ p: number; bob: number }> = ({ p, bob }) => {
  if (p <= 0.01) return null;
  const { x, y, r } = BUBBLE;
  const s = interpolate(p, [0, 1], [0.2, 1]);
  const puffs = 12;
  const outline: string[] = [];
  for (let i = 0; i < puffs; i++) {
    const a = (i / puffs) * Math.PI * 2;
    outline.push(`M${(Math.cos(a) * r * 0.86).toFixed(1)},${(Math.sin(a) * r * 0.8).toFixed(1)} m-44,0 a44,44 0 1,0 88,0 a44,44 0 1,0 -88,0`);
  }
  const body = (fill: string, dx = 0, dy = 0, stroke?: number) => (
    <g transform={`translate(${dx},${dy})`}>
      {outline.map((d, i) => (
        <path key={i} d={d} fill={fill} stroke={stroke ? ink.outline : "none"} strokeWidth={stroke ?? 0} />
      ))}
      <ellipse rx={r * 0.9} ry={r * 0.82} fill={fill} />
    </g>
  );
  return (
    <g transform={`translate(${x},${y + bob}) scale(${s})`}>
      {/* trailing puffs down toward Poisson's head */}
      {[
        [-180, 190, 26],
        [-246, 268, 17],
      ].map(([cx, cy, rr], i) => (
        <g key={i}>
          <circle cx={cx + 5} cy={cy + 6} r={rr} fill={ink.outline} />
          <circle cx={cx} cy={cy} r={rr} fill={ink.paper} stroke={ink.outline} strokeWidth={6} />
        </g>
      ))}
      {body(ink.outline, 9, 10)}
      {body(ink.outline, 0, 0, 12)}
      {body(ink.paper)}
      <ellipse rx={r * 0.78} ry={r * 0.7} fill={ink.mustard} opacity={0.35} />
      <EiffelTower x={0} y={r * 0.72} scale={0.25} />
    </g>
  );
};

/**
 * Beat 6: André Poisson, round and eager, grins (name plate, then a dream of the tower and a
 * happy hop on "wanted it badly"); on "But his wife was suspicious" Madame Poisson slides in
 * beside him, arms crossed, one eyebrow up, and a brick question mark pops over her.
 */
export const Beat06Poisson: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames }) => {
  const pIn = enter(f, 0, 13, 130);
  const px = interpolate(pIn, [0, 1], [-240, POISSON_X]);
  const nameAt = segLocal(6, 1); // "André Poisson,"
  const badly = segLocal(6, 2); // "wanted it badly."
  const wifeAt = segLocal(6, 3); // "But his wife was suspicious."
  const hop = f >= badly && f < badly + 30 ? -Math.abs(Math.sin(((f - badly) / 15) * Math.PI)) * 40 : 0;
  const pDream = enter(f, badly - 4, 11, 180);
  const pWife = enter(f, wifeAt - 6, 13, 140);
  const wx = interpolate(pWife, [0, 1], [1300, WIFE_X]);
  const pQ = enter(f, wifeAt + 16, 9, 220);
  return (
    <Paper>
      <PushIn frame={f} duration={durationInFrames} origin={[475, 1000]}>
        <Layer>
          <HalftoneDefs />
          <SkyDefs />
          <HotelWall dado={1040} floor={1230} windowX={475} towerInWindow={false} />
          <TowerDream p={pDream} bob={Math.sin(f / 9) * 6} />
          <g transform={`translate(0,${hop})`}>
            <Gentleman x={px} y={FOOT_Y} scale={1.75} variant="poisson" pose="stand" expression="eager" />
          </g>
          {f >= wifeAt - 6 && <Lady x={wx} y={FOOT_Y} scale={1.65} facing="left" pose="armsCrossed" expression="suspicious" />}
          {f >= wifeAt + 16 && (
            <g transform={`translate(${WIFE_X + 115},${700}) rotate(12) scale(${interpolate(pQ, [0, 1], [0.2, 1])})`}>
              <text x={6} y={8} textAnchor="middle" fontFamily={titleFont} fontSize={170} fill={ink.outline}>
                ?
              </text>
              <text x={0} y={0} textAnchor="middle" fontFamily={titleFont} fontSize={170} fill={ink.brick} stroke={ink.outline} strokeWidth={6} paintOrder="stroke">
                ?
              </text>
            </g>
          )}
          <NamePlate f={f} at={nameAt} x={250} y={590} text="ANDRÉ POISSON" size={46} />
        </Layer>
      </PushIn>
    </Paper>
  );
};
