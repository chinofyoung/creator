import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { MacGregor } from "../../figures/MacGregor";
import { SailingShip } from "../../figures/Ships";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, Stage } from "../parts/stage";
import { AtlanticMap, geo, MAP_H, MAP_W, MapPin } from "../parts/AtlanticMap";
import { Disc, Fort, FORT_WIN, Puff, Water } from "../parts/ch1Land";

/**
 * 1.7 "Then he led raids on Spanish ports in Panama and Colombia. They ended in disaster. At Porto Bello, the story
 * goes, he escaped by jumping out of a window and paddling out to his ship on a log."
 * A: raid arrows on the Caribbean map, crossed out on "disaster". B (cross-fade on "Porto"): the fort at night,
 * a tiny leap from a lit window, a splash, and a very small man paddling a log toward his brig.
 */

const RaidArrow: React.FC<{ from: [number, number]; to: [number, number]; p: number }> = ({ from, to, p }) => {
  if (p <= 0) return null;
  const x = from[0] + (to[0] - from[0]) * p;
  const y = from[1] + (to[1] - from[1]) * p;
  const a = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
  return (
    <g>
      <path d={`M${from[0]},${from[1]} L${x},${y}`} stroke={ink.outline} strokeWidth={30} strokeLinecap="round" />
      <path d={`M${from[0]},${from[1]} L${x},${y}`} stroke={ink.brick} strokeWidth={16} strokeLinecap="round" />
      <path d="M0,-34 L46,0 L0,34Z" transform={`translate(${x},${y}) rotate(${a})`} fill={ink.brick} stroke={ink.outline} strokeWidth={6} />
    </g>
  );
};

const MapPart: React.FC<{ f: number }> = ({ f }) => {
  const raids = wordAt("1.7", "raids");
  const panama = wordAt("1.7", "Panama");
  const colombia = wordAt("1.7", "Colombia");
  const disaster = wordAt("1.7", "disaster");
  const pb = geo(-79.67, 9.55);
  const rh = geo(-72.9, 11.55);
  const cam = camAt(
    [
      [0, { x: geo(-76, 13)[0], y: geo(-76, 13)[1], scale: 1.1 }],
      [disaster, { x: geo(-76, 11.5)[0], y: geo(-76, 11.5)[1], scale: 1.5 }],
      [215, { x: pb[0], y: pb[1], scale: 2.4 }],
    ],
    f,
  );
  const xs = [pb, rh].map((_, i) => pop(f, disaster + i * 6, 9));
  return (
    <Stage cam={cam} world={[MAP_W, MAP_H]}>
      <AtlanticMap t={f} labels={[{ text: "CARIBBEAN SEA", lon: -74, lat: 17.2, size: 34, color: ink.paper, spacing: 8 }]} />
      <MapPin x={pb[0]} y={pb[1]} t={f} label="PORTO BELLO" dy={70} />
      <MapPin x={rh[0]} y={rh[1]} t={f + 20} label="RIO HACHA" dx={40} dy={76} />
      <RaidArrow from={geo(-80, 16)} to={[pb[0], pb[1] - 40]} p={lerpF(f, [raids, panama + 10], [0, 1], Easing.out(Easing.cubic))} />
      <RaidArrow from={geo(-74, 16)} to={[rh[0], rh[1] - 40]} p={lerpF(f, [panama + 10, colombia + 14], [0, 1], Easing.out(Easing.cubic))} />
      {[pb, rh].map(([x, y], i) => (
        <g key={i}>
          <Puff x={x - 10} y={y - 20} p={(f - disaster - i * 6) / 40} r={60} />
          {xs[i] > 0 && (
            <g transform={`translate(${x},${y}) scale(${xs[i]})`}>
              <path d="M-50,-50 L50,50 M50,-50 L-50,50" stroke={ink.outline} strokeWidth={30} strokeLinecap="round" />
              <path d="M-50,-50 L50,50 M50,-50 L-50,50" stroke={ink.brick} strokeWidth={16} strokeLinecap="round" />
            </g>
          )}
        </g>
      ))}
    </Stage>
  );
};

const NightPart: React.FC<{ f: number }> = ({ f }) => {
  const story = wordAt("1.7", "story");
  const jump = wordAt("1.7", "jumping");
  const paddling = wordAt("1.7", "paddling");
  const log = wordAt("1.7", "log");
  const FX = 620;
  const FY = 860;
  const win: [number, number] = [FX + FORT_WIN[0], FY + FORT_WIN[1]];
  const splash: [number, number] = [860, 900];
  const leap = lerpF(f, [jump - 8, jump + 4], [0, 1], Easing.in(Easing.quad));
  const lx = win[0] + (splash[0] - win[0]) * leap;
  const ly = win[1] + (splash[1] - win[1]) * leap - Math.sin(leap * Math.PI) * 120;
  const swim = lerpF(f, [jump + 14, log + 24], [0, 1], Easing.inOut(Easing.sin));
  const cam = camAt(
    [
      [195, { x: 700, y: 560, scale: 1.05 }],
      [jump - 12, { x: 640, y: 560, scale: 1.22 }],
      [paddling + 10, { x: 1000, y: 640, scale: 1.12 }],
      [416, { x: 1260, y: 640, scale: 1.08 }],
    ],
    f,
  );
  return (
    <Stage cam={cam} bg={ink.navy} overlay={<Tag text="THE STORY GOES" x={1420} y={150} enterFrame={story} />}>
      <rect x={-100} y={-100} width={2700} height={900} fill={ink.navy} />
      <rect x={-100} y={-100} width={2700} height={900} fill="url(#ht-navy)" opacity={0.5} />
      {Array.from({ length: 24 }, (_, i) => (
        <circle key={i} cx={(i * 337) % 2000} cy={60 + ((i * 151) % 420)} r={3 + (i % 3)} fill={ink.paper} opacity={0.5 + 0.4 * Math.sin(f / 9 + i)} />
      ))}
      <Disc x={1100} y={200} r={80} />
      <Water x0={-100} x1={2600} y0={780} y1={1180} t={f} fill={ink.navy2} />
      <SailingShip x={1640} y={860} scale={0.58} facing="left" pitch={(f / 70) % 1} sea={false} />
      <Plate d="M-200,1180 L-200,820 Q200,780 560,800 Q900,810 1020,900 Q1060,1000 1000,1180Z" fill={ink.navy} w={7} off={3.5} ht="ht-navy" htOpacity={0.8} />
      <Fort x={FX} y={FY} lit={1} />
      {leap > 0 && leap < 1 && (
        <g transform={`translate(${lx},${ly}) rotate(${leap * 160})`}>
          <MacGregor x={0} y={60} scale={0.32} outfit="general" pose="stand" expression="alarm" />
        </g>
      )}
      {[0, 1, 2].map((i) => (
        <Puff key={i} x={splash[0] - 40 + i * 40} y={splash[1] - 10} p={(f - jump - 4 - i * 2) / 22} r={46} />
      ))}
      {f >= jump + 8 && (
        <MacGregor x={splash[0] + swim * 620} y={splash[1] + 6} scale={0.68} outfit="general" pose="swim" phase={(f / 24) % 1} facing="right" />
      )}
    </Stage>
  );
};

export const B17PortoBello: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const porto = wordAt("1.7", "Porto");
  const fade = lerpF(f, [porto - 10, porto + 4], [0, 1]);
  return (
    <AbsoluteFill>
      {fade < 1 && <MapPart f={f} />}
      {fade > 0 && (
        <AbsoluteFill style={{ opacity: fade }}>
          <NightPart f={f} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
