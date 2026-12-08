import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { JungleLayer } from "../../../kit/figures/JungleProps";
import { PlainCard } from "../../kit/PlainCard";
import { Tag } from "../../kit/Tag";
import { Plate } from "../../../kit/figures/shared";
import { SailingShip } from "../../figures/Ships";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { alongRoute, AtlanticMap, DottedRoute, geo, MAP_H, MAP_W, MapPin } from "../parts/AtlanticMap";
import { GreySea, RowBoat, SeaPatch, Shelter } from "../parts/ch3Parts";
import { bodyFont, titleFont } from "../../../kit/fonts";

/**
 * 3.9 help from Belize; 3.9a the warning and the turned-back ships; 3.10 the toll card; 3.11 one ship home.
 * SOBER: grey light, distant figures only, slow cameras, no comic SFX.
 */

/** 3.9 "Help finally came from Belize, the British settlement up the coast. Ships carried the survivors there, but many were already too sick to recover." */
export const B39Belize: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const belize = wordAt("3.9", "Belize");
  const ships = wordAt("3.9", "Ships");
  const many = wordAt("3.9", "many");
  const arrive = lerpF(f, [0, belize + 20], [0, 1], Easing.out(Easing.cubic));
  const second = lerpF(f, [ships - 20, 299], [0, 1], Easing.out(Easing.quad));
  const dim = ramp(f, many, 60);
  const cam = camAt(
    [
      [0, { x: 900, y: 520, scale: 1.12 }],
      [299, { x: 1000, y: 540, scale: 1.0 }],
    ],
    f,
    (t) => t,
  );
  // three boats rowing out from the beach to the schooner, one after another
  const boat = (start: number, i: number) => {
    const p = lerpF(f, [start, start + 150], [0, 1], Easing.inOut(Easing.quad));
    return p > 0 ? <RowBoat key={i} x={1480 - p * 640} y={720 + i * 26 - p * 30} s={0.42} row={f / 22 + i * 0.3} people={4} facing={-1} /> : null;
  };
  return (
    <Stage cam={cam} overlay={<Tag text="FROM BELIZE" x={460} y={140} enterFrame={belize} fontSize={48} />}>
      <GreySea w={1920} h={1080} horizon={440} t={f} sunX={0.6} />
      {/* the shore at the right, far off: sand, jungle, the shelters */}
      <JungleLayer x={2000} y={640} width={1400} depth={1} sway={f / 90} scale={0.42} seed={5} />
      <Plate d="M1340,760 Q1600,650 2000,640 L2600,640 L2600,1400 L1300,1400 Q1260,900 1340,760Z" fill={ink.khaki} w={6} off={0} ht="ht-navy" htOpacity={0.4} />
      {[1640, 1800, 1960].map((x, i) => (
        <Shelter key={x} x={x} y={700 + i * 8} s={0.32} flip={i % 2 === 1} t={f} />
      ))}
      {/* distant figures at the water's edge */}
      {[1430, 1470, 1520, 1560].map((x, i) => (
        <g key={x} transform={`translate(${x},${770 + (i % 2) * 10})`}>
          <rect x={-7} y={-34} width={14} height={26} rx={5} fill={i % 2 ? ink.navy2 : ink.khaki} stroke={ink.outline} strokeWidth={3} />
          <circle cx={0} cy={-42} r={8} fill={ink.skin} stroke={ink.outline} strokeWidth={3} />
        </g>
      ))}
      {second > 0 && <SailingShip x={-300 + second * 560} y={520} scale={0.26} pitch={(f / 80 + 0.4) % 1} sea={false} />}
      {second > 0 && <SeaPatch x={-300 + second * 560} y={520} w={200} h={14} />}
      <SailingShip x={-400 + arrive * 1020} y={680} scale={0.55} sails={arrive < 1 ? "set" : "furled"} pitch={(f / 80) % 1} sea={false} />
      <SeaPatch x={-400 + arrive * 1020} y={680} w={420} h={22} />
      {boat(ships - 40, 0)}
      {boat(ships + 20, 1)}
      {boat(ships + 80, 2)}
      <rect x={-400} y={-400} width={2800} height={1900} fill={ink.navy} opacity={dim * 0.16} />
    </Stage>
  );
};

/** A small ship marker on the map (the brig at map scale) heading `deg`, flipping when it turns back. */
const MapShip: React.FC<{ x: number; y: number; back: boolean; s?: number }> = ({ x, y, back, s = 0.16 }) => (
  <SailingShip x={x} y={y} scale={s} facing={back ? "right" : "left"} sea={false} />
);

const APPROACH: [number, number][][] = [
  [geo(-55, 17), geo(-70, 16.5)],
  [geo(-56, 21), geo(-73, 19)],
  [geo(-58, 13), geo(-75, 14.5)],
  [geo(-62, 24), geo(-77, 20.5)],
  [geo(-52, 10.2), geo(-67, 11.6)],
];

/** 3.9a "In Belize, the British superintendent warned London, and the Royal Navy stopped five more emigrant ships before they could land." */
export const B39aWarning: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const superintendent = wordAt("3.9a", "superintendent");
  const warned = wordAt("3.9a", "warned");
  const london = wordAt("3.9a", "London");
  const royal = wordAt("3.9a", "Royal");
  const stopped = wordAt("3.9a", "stopped");
  const five = wordAt("3.9a", "five");
  const [bx, by] = geo(-88.2, 17.5);
  const [lx, ly] = geo(-0.1, 51.5);
  const [cx, cy] = geo(-74, 16.5);
  const letterRoute: [number, number][] = [[bx, by], geo(-80, 24), geo(-60, 38), geo(-30, 48), [lx, ly]];
  const letter = lerpF(f, [warned - 4, london + 22], [0, 1], Easing.inOut(Easing.quad));
  const cam = camAt(
    [
      [0, { x: bx + 160, y: by + 40, scale: 1.9 }],
      [superintendent, { x: bx + 120, y: by + 20, scale: 2.0 }],
      [warned + 6, { x: geo(-46, 34)[0], y: geo(-46, 34)[1], scale: 0.62 }],
      [london + 26, { x: geo(-44, 33)[0], y: geo(-44, 33)[1], scale: 0.64 }],
      [royal + 14, { x: cx, y: cy, scale: 1.15 }],
      [249, { x: cx - 40, y: cy, scale: 1.2 }],
    ],
    f,
  );
  const lp = alongRoute(letterRoute, letter);
  return (
    <Stage cam={cam} world={[MAP_W, MAP_H]}>
      <AtlanticMap t={f} />
      <MapPin x={bx} y={by} label="BELIZE" t={f} size={30} dx={-70} dy={-30} />
      {letter > 0 && <DottedRoute pts={letterRoute} progress={letter} color={ink.paper} width={12} />}
      {letter > 0 && letter < 1 && (
        <g transform={`translate(${lp.x},${lp.y}) rotate(-6)`}>
          <Plate d="M-46,-30 L46,-30 L46,30 L-46,30Z" fill={ink.paper} w={6} off={3} />
          <path d="M-46,-30 L0,6 L46,-30" stroke={ink.outline} strokeWidth={5} fill="none" />
          <circle cx={0} cy={8} r={9} fill={ink.brick} />
        </g>
      )}
      {letter >= 1 && <MapPin x={lx} y={ly} label="LONDON" t={f} size={34} dx={0} dy={-40} />}
      {/* five emigrant ships on their way; each is stopped and turned back */}
      {APPROACH.map((route, i) => {
        const turn = stopped + i * 9;
        const inbound = lerpF(f, [royal - 30, turn], [0.45, 0.82], Easing.out(Easing.quad));
        const outbound = lerpF(f, [turn + 6, 249], [0, 0.5], Easing.in(Easing.quad));
        const p = f < turn + 6 ? inbound : 0.82 - outbound;
        const at = alongRoute(route, p);
        const show = ramp(f, royal - 30 + i * 4, 12);
        return (
          <g key={i} opacity={show}>
            <DottedRoute pts={route} progress={p} color={f > turn ? ink.brick : ink.mustard} width={9} />
            <MapShip x={at.x} y={at.y} back={f > turn + 3} />
            {f > turn - 2 && <circle cx={at.x} cy={at.y - 20} r={10 + 30 * lerpF(f, [turn - 2, turn + 16], [0, 1])} fill="none" stroke={ink.paper} strokeWidth={5} opacity={1 - lerpF(f, [turn - 2, turn + 16], [0, 1])} />}
          </g>
        );
      })}
      <g opacity={pop(f, royal, 12)}>
        <SailingShip x={geo(-81, 17.6)[0]} y={geo(-81, 17.6)[1]} scale={0.2} facing="right" sea={false} />
        <text x={geo(-81, 17.6)[0]} y={geo(-81, 17.6)[1] + 52} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={24} letterSpacing={4} fill={ink.paper} stroke={ink.outline} strokeWidth={7} paintOrder="stroke">
          ROYAL NAVY
        </text>
      </g>
      <g opacity={pop(f, five, 12)}>
        <text x={cx + 160} y={cy - 300} textAnchor="middle" fontFamily={titleFont} fontSize={64} letterSpacing={6} fill={ink.paper} stroke={ink.outline} strokeWidth={10} paintOrder="stroke">
          5 MORE SHIPS STOPPED
        </text>
      </g>
    </Stage>
  );
};

/** 3.10 "Of roughly two hundred and fifty people who sailed for Poyais, historians estimate that around one hundred and eighty died." Still. */
export const B310Toll: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const o = lerpF(f, [0, 45], [0, 1], Easing.inOut(Easing.quad)) * (1 - lerpF(f, [252, 277], [0, 1]));
  return (
    <AbsoluteFill style={{ background: ink.paper }}>
      <AbsoluteFill style={{ opacity: o }}>
        <PlainCard lines={["ABOUT 180 OF 250", "DID NOT SURVIVE"]} fontSize={84} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** 3.11 "Fewer than fifty ever made it home." Quiet: one ship on a grey sea. */
export const B311Home: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const p = lerpF(f, [0, 123], [0, 1]);
  const cam = camAt(
    [
      [0, { x: 960, y: 540, scale: 1.04 }],
      [123, { x: 990, y: 530, scale: 1.0 }],
    ],
    f,
    (t) => t,
  );
  return (
    <Stage cam={cam}>
      <GreySea w={1920} h={1080} horizon={500} t={f} sun={false} />
      <SailingShip x={760 + p * 420} y={640 - p * 40} scale={0.5 - p * 0.14} facing="right" pitch={(f / 90) % 1} sea={false} />
      <SeaPatch x={760 + p * 420} y={640 - p * 40} w={900 * (0.5 - p * 0.14)} h={20} />
    </Stage>
  );
};
