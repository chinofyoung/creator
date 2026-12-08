import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { HalftoneDefs } from "../../../kit/Halftone";
import { ink } from "../../../kit/palette";
import { titleFont } from "../../../kit/fonts";
import { Tag } from "../../kit/Tag";
import { LH, LW } from "../../kit/frame";
import { MacGregor } from "../../figures/MacGregor";
import { SailingShip } from "../../figures/Ships";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, Stage } from "../parts/stage";
import { alongRoute, AtlanticMap, DEFAULT_LABELS, DottedRoute, geo, MAP_H, MAP_W, MapPin } from "../parts/AtlanticMap";
import { Disc, Palm, Water } from "../parts/ch1Land";

/** 1.3 the Atlantic crossing on the map; 1.8 alone on a beach, pulling back to the Caribbean coastline. */

const ROUTE: [number, number][] = [geo(-4, 50), geo(-14, 44), geo(-30, 32), geo(-48, 20), geo(-60, 13.5), geo(-66.9, 11.2)];

/** 1.3 "In 1812 he sailed to South America, where Spain's colonies were fighting for their independence." */
export const B13Voyage: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const sailed = wordAt("1.3", "sailed");
  const where = wordAt("1.3", "where");
  const fight = wordAt("1.3", "fighting");
  const p = lerpF(f, [sailed - 6, where + 40], [0, 1], Easing.inOut(Easing.sin));
  const ship = alongRoute(ROUTE, p);
  const [bx, by] = geo(-8, 48);
  const [vx, vy] = geo(-64, 14);
  const cam = camAt(
    [
      [0, { x: bx, y: by, scale: 1.1 }],
      [sailed + 70, { x: geo(-34, 32)[0], y: geo(-34, 32)[1], scale: 0.8 }],
      [where + 60, { x: vx, y: vy, scale: 1.05 }],
      [197, { x: vx - 30, y: vy + 20, scale: 1.12 }],
    ],
    f,
  );
  const revolts: [number, number][] = [geo(-66.9, 10.5), geo(-74, 5), geo(-75.5, 10.4)];
  return (
    <Stage cam={cam} world={[MAP_W, MAP_H]} overlay={<Tag text="1812" x={260} y={140} enterFrame={0} />}>
      <AtlanticMap t={f} labels={[...DEFAULT_LABELS, { text: "VENEZUELA", lon: -66, lat: 7.5, size: 30 }]} />
      <DottedRoute pts={ROUTE} progress={p} />
      {revolts.map(([x, y], i) => {
        const s = pop(f, fight + i * 6, 10);
        return s > 0 ? (
          <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
            <MapPin x={0} y={0} t={f + i * 13} />
            <path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke={ink.outline} strokeWidth={14} strokeLinecap="round" />
            <path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke={ink.paper} strokeWidth={6} strokeLinecap="round" />
          </g>
        ) : null;
      })}
      <SailingShip x={ship.x} y={ship.y + 30} scale={0.42} facing="left" sea={false} pitch={(f / 40) % 1} />
    </Stage>
  );
};

/** The beach "postcard" for 1.8, drawn in frame pixels. */
const BeachCard: React.FC<{ f: number }> = ({ f }) => (
  <svg width={LW} height={LH} viewBox={`0 0 ${LW} ${LH}`} style={{ position: "absolute", left: 0, top: 0 }}>
    <HalftoneDefs />
    <g transform={`translate(960,540) scale(${1 + f * 0.0004}) translate(-960,-540)`}>
      <rect x={-50} y={-50} width={2020} height={620} fill={ink.paper} />
      <Disc x={1450} y={330} r={120} fill={ink.mustard} />
      <Water x0={-50} x1={1970} y0={520} y1={720} t={f} />
      <path d="M-50,720 Q500,690 960,730 T1970,715 L1970,1130 L-50,1130Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={7} />
      <path d="M-50,720 Q500,690 960,730 T1970,715 L1970,1130 L-50,1130Z" fill="url(#ht-mustard)" opacity={0.35} />
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx={1500 - i * 110} cy={980 - i * 30} rx={16} ry={8} fill={ink.outline} opacity={0.35} />
      ))}
      <Palm x={260} y={900} h={560} lean={90} sway={f / 80} />
      <Palm x={1760} y={960} h={480} lean={-80} sway={f / 70 + 0.3} s={0.9} />
      <MacGregor x={960} y={960} scale={1.75} outfit="general" pose="stand" facing="right" expression="neutral" />
    </g>
    <rect x={20} y={20} width={LW - 40} height={LH - 40} fill="none" stroke={ink.paper} strokeWidth={40} />
    <rect x={40} y={40} width={LW - 80} height={LH - 80} fill="none" stroke={ink.outline} strokeWidth={10} />
  </svg>
);

/** 1.8 "By 1820, his reputation in South America was in ruins. So he went looking for somewhere new." */
export const B18Beach: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const ruins = wordAt("1.8", "ruins");
  const so = wordAt("1.8", "So");
  const newW = wordAt("1.8", "somewhere");
  const Z = 6.5; // camera scale at which the postcard exactly fills the frame
  const [px, py] = geo(-73.5, 11.2);
  const cam = camAt(
    [
      [0, { x: px, y: py, scale: Z }],
      [ruins, { x: px, y: py, scale: Z }],
      [so + 20, { x: geo(-78, 14)[0], y: geo(-78, 14)[1], scale: 1.35 }],
      [231, { x: geo(-79.5, 14.5)[0], y: geo(-79.5, 14.5)[1], scale: 1.18 }],
    ],
    f,
    Easing.inOut(Easing.cubic),
  );
  // the postcard is glued to the map point and scales with the camera
  const s = cam.scale / Z;
  const sx = LW / 2 + (px - cam.x) * cam.scale;
  const sy = LH / 2 + (py - cam.y) * cam.scale;
  const cardOpacity = lerpF(f, [newW - 14, newW + 4], [1, 0]);
  const route: [number, number][] = [geo(-73.5, 11.2), geo(-77, 13.6), geo(-80.5, 15), geo(-82.9, 15.1)];
  const probe = lerpF(f, [newW - 10, newW + 30], [0, 1]);
  const [qx, qy] = geo(-83.6, 15.1);
  const q = pop(f, newW + 26, 10);
  return (
    <Stage
      cam={cam}
      world={[MAP_W, MAP_H]}
      overlay={
        cardOpacity > 0 ? (
          <div
            style={{
              position: "absolute",
              left: sx - LW / 2,
              top: sy - LH / 2,
              width: LW,
              height: LH,
              transform: `scale(${s})`,
              transformOrigin: "50% 50%",
              opacity: cardOpacity,
              overflow: "hidden",
            }}
          >
            <BeachCard f={f} />
          </div>
        ) : null
      }
    >
      <AtlanticMap t={f} />
      {cardOpacity < 1 && <MapPin x={px} y={py} t={f} />}
      <DottedRoute pts={route} progress={probe} width={9} />
      {q > 0 && (
        <g transform={`translate(${qx},${qy - 10}) scale(${q})`}>
          <circle r={40} fill={ink.mustard} stroke={ink.outline} strokeWidth={6} />
          <text y={22} textAnchor="middle" fontFamily={titleFont} fontSize={60} fill={ink.outline}>
            ?
          </text>
        </g>
      )}
    </Stage>
  );
};
