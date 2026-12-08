import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { MosquitoKing } from "../../figures/MosquitoKing";
import { BlackRiverJungle } from "../../figures/Places";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { AtlanticMap, geo, MAP_H, MAP_W } from "../parts/AtlanticMap";
import { Wallpaper } from "../parts/ch1Props";
import { MangroveFront, RuinWall } from "../parts/ch2Land";
import { Palm } from "../parts/ch1Land";
import { Glint } from "../parts/ch2Props";

/** 2.1 the map closes in on the Mosquito Coast, then a formal portrait of the Mosquito King; 2.4 the real Black River. */

const COAST: [number, number][] = [geo(-85.6, 16.1), geo(-84.5, 15.95), geo(-83.25, 15.05), geo(-83.45, 13.4), geo(-83.6, 12), geo(-83.75, 11.1)];

const MapLabel: React.FC<{ at: [number, number]; text: string; p: number; size: number; rot?: number; color?: string }> = ({ at, text, p, size, rot = 0, color = ink.outline }) =>
  p > 0 ? (
    <g transform={`translate(${at[0]},${at[1]}) rotate(${rot}) scale(${p})`} opacity={Math.min(1, p)}>
      <text textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={size} letterSpacing={size * 0.18} fill={color} stroke={color === ink.paper ? ink.outline : ink.paper} strokeWidth={size * 0.16} paintOrder="stroke">
        {text}
      </text>
    </g>
  ) : null;

/** The Mosquito Coast inked over in mustard, drawn on as p goes 0..1. */
const CoastLine: React.FC<{ p: number }> = ({ p }) => {
  const d = COAST.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(0)},${y.toFixed(0)}`).join(" ");
  return (
    <g>
      <path d={d} stroke={ink.outline} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
      <path d={d} stroke={ink.mustard} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />
    </g>
  );
};

/** A gilt rectangular portrait frame centred (x,y); children are clipped to the canvas. */
const GiltFrame: React.FC<{ x: number; y: number; w: number; h: number; id: string; children?: React.ReactNode }> = ({ x, y, w, h, id, children }) => (
  <g transform={`translate(${x},${y})`}>
    <defs>
      <clipPath id={id}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} />
      </clipPath>
    </defs>
    <rect x={-w / 2 - 44} y={-h / 2 - 40} width={w + 88} height={h + 88} fill={ink.outline} opacity={0.5} />
    <Plate d={`M${-w / 2 - 56},${-h / 2 - 56} L${w / 2 + 56},${-h / 2 - 56} L${w / 2 + 56},${h / 2 + 56} L${-w / 2 - 56},${h / 2 + 56}Z`} fill={ink.mustard} w={7} off={3.5} ht="ht-khaki" htOpacity={0.5} />
    <rect x={-w / 2 - 30} y={-h / 2 - 30} width={w + 60} height={h + 60} fill="none" stroke={ink.outline} strokeWidth={4} strokeDasharray="4 10" />
    {[-1, 1].map((sx) => [-1, 1].map((sy) => <circle key={`${sx}${sy}`} cx={sx * (w / 2 + 28)} cy={sy * (h / 2 + 28)} r={16} fill={ink.mustard} stroke={ink.outline} strokeWidth={5} />))}
    <g clipPath={`url(#${id})`}>{children}</g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" stroke={ink.outline} strokeWidth={7} />
  </g>
);

/** 2.1 "On the Mosquito Coast of Central America, in what is now Honduras and Nicaragua, lived a ruler the British called the Mosquito King." */
export const B21MosquitoKing: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const coast = wordAt("2.1", "Coast");
  const central = wordAt("2.1", "Central");
  const hond = wordAt("2.1", "Honduras");
  const nica = wordAt("2.1", "Nicaragua");
  const lived = wordAt("2.1", "lived");
  const king = wordAt("2.1", "Mosquito", 2);
  const [cx, cy] = geo(-84.6, 14.1);
  const mapCam = camAt(
    [
      [0, { x: geo(-79, 17)[0], y: geo(-79, 17)[1], scale: 0.95 }],
      [coast + 34, { x: cx, y: cy, scale: 2.0 }],
      [lived + 16, { x: cx - 20, y: cy + 10, scale: 2.35 }],
    ],
    f,
  );
  const fade = lerpF(f, [lived - 2, lived + 14], [0, 1], Easing.inOut(Easing.quad));
  const pcam = camAt(
    [
      [lived, { x: 960, y: 560, scale: 1.12 }],
      [266, { x: 960, y: 520, scale: 1.0 }],
    ],
    f,
  );
  const plaque = lerpF(f, [king - 4, king + 22], [0, 1]);
  return (
    <AbsoluteFill>
      {fade < 1 && (
        <Stage cam={mapCam} world={[MAP_W, MAP_H]} overlay={<Tag text="CENTRAL AMERICA" x={520} y={930} enterFrame={central} />}>
          <AtlanticMap t={f} labels={[{ text: "CARIBBEAN SEA", lon: -73.5, lat: 19.6, size: 30, color: ink.paper, spacing: 8 }]} />
          <CoastLine p={lerpF(f, [4, coast + 24], [0, 1], Easing.inOut(Easing.quad))} />
          <MapLabel at={geo(-81.95, 13.6)} text="MOSQUITO COAST" p={pop(f, coast - 6, 12)} size={26} rot={-84} color={ink.paper} />
          <MapLabel at={geo(-86.6, 14.75)} text="HONDURAS" p={pop(f, hond, 10)} size={24} />
          <MapLabel at={geo(-86.4, 12.5)} text="NICARAGUA" p={pop(f, nica, 10)} size={24} />
        </Stage>
      )}
      {fade > 0 && (
        <AbsoluteFill style={{ opacity: fade }}>
          <Stage cam={pcam}>
            <Wallpaper w={1920} h={1080} base={ink.navy2} />
            <rect x={-60} y={930} width={2040} height={200} fill={ink.navy} stroke={ink.outline} strokeWidth={7} />
            {/* drapes framing the wall */}
            {[-1, 1].map((sd) => (
              <g key={sd} transform={`translate(${960 + sd * 900},0) scale(${sd},1)`}>
                <Plate d="M-140,-60 L120,-60 Q60,300 90,600 Q100,800 60,980 L-140,980Z" fill={ink.brick} w={7} off={3.5} ht="ht-brick" htOpacity={0.5} />
                {[-80, -20, 40].map((fx) => (
                  <path key={fx} d={`M${fx},-40 Q${fx + 30},500 ${fx + 10},960`} stroke={ink.outline} strokeWidth={4} fill="none" opacity={0.4} />
                ))}
                <path d="M-140,-60 L140,-60 Q60,90 -140,80Z" fill={ink.mustard} stroke={ink.outline} strokeWidth={7} />
              </g>
            ))}
            {[460, 1460].map((sx, i) => (
              <g key={sx}>
                <path d={`M${sx},520 l0,-110 M${sx - 40},410 l80,0`} stroke={ink.outline} strokeWidth={10} strokeLinecap="round" />
                {[-40, 0, 40].map((dx) => (
                  <path key={dx} d={`M${sx + dx},400 q-12,-26 0,-${46 + Math.sin(f / 4 + dx + i) * 6} q12,20 0,${46}`} fill={ink.mustard} stroke={ink.outline} strokeWidth={4} />
                ))}
              </g>
            ))}
            <GiltFrame x={960} y={470} w={560} h={700} id="lf01-mkframe">
              <rect x={-300} y={-360} width={600} height={720} fill={ink.navy} />
              <rect x={-300} y={-360} width={600} height={720} fill="url(#ht-navy)" opacity={0.5} />
              <circle cx={0} cy={-120} r={230} fill={ink.navy2} />
              <circle cx={0} cy={-120} r={230} fill="url(#ht-mustard)" opacity={0.7} />
              <path d="M-300,200 Q-120,170 0,200 Q140,230 300,190 L300,360 L-300,360Z" fill={ink.khaki} stroke={ink.outline} strokeWidth={6} />
              <MosquitoKing x={10} y={330} scale={1.62} pose="stand" />
            </GiltFrame>
            <Glint x={1010} y={150} f={f} at={king + 6} r={46} />
            {/* brass plaque */}
            <g transform="translate(960,935)">
              <Plate d="M-300,-46 L300,-46 L300,46 L-300,46Z" fill={ink.mustard} w={6} off={3} ht="ht-khaki" htOpacity={0.4} />
              <defs>
                <clipPath id="lf01-mkplaque">
                  <rect x={-290} y={-44} width={580 * plaque} height={88} />
                </clipPath>
              </defs>
              <text x={0} y={18} textAnchor="middle" fontFamily={titleFont} fontSize={50} letterSpacing={8} fill={ink.outline} clipPath="url(#lf01-mkplaque)">
                THE MOSQUITO KING
              </text>
            </g>
          </Stage>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** A mosquito at (x,y), wings beating with t. */
const Mosquito: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const wing = Math.sin(t * 2.2) * 30;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <ellipse cx={-10} cy={-14} rx={16} ry={7} fill={ink.paper} stroke={ink.outline} strokeWidth={3} transform={`rotate(${-30 + wing} 0 0)`} opacity={0.85} />
      <ellipse cx={10} cy={-14} rx={16} ry={7} fill={ink.paper} stroke={ink.outline} strokeWidth={3} transform={`rotate(${30 - wing} 0 0)`} opacity={0.85} />
      <path d="M-22,4 L22,-2" stroke={ink.outline} strokeWidth={9} strokeLinecap="round" />
      <path d="M22,-2 L44,6" stroke={ink.outline} strokeWidth={3} />
      <path d="M-10,4 l-10,22 M0,3 l-4,24 M10,1 l6,22" stroke={ink.outline} strokeWidth={2.5} />
    </g>
  );
};

/** 2.4 "The land was real. But it was swamp and jungle, with a few huts and the ruins of an abandoned settlement." */
export const B24Jungle: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const real = wordAt("2.4", "real");
  const swamp = wordAt("2.4", "swamp");
  const huts = wordAt("2.4", "huts");
  const ruins = wordAt("2.4", "ruins");
  const cam = camAt(
    [
      [0, { x: 1220, y: 560, scale: 1.08 }],
      [swamp, { x: 1080, y: 600, scale: 1.12 }],
      [huts + 4, { x: 640, y: 660, scale: 1.3 }],
      [ruins + 22, { x: 420, y: 700, scale: 1.38 }],
      [218, { x: 400, y: 700, scale: 1.44 }],
    ],
    f,
  );
  const ruinUp = ramp(f, ruins - 6, 18, Easing.out(Easing.cubic));
  const swarm = lerpF(f, [swamp - 6, swamp + 20], [0, 1]);
  return (
    <Stage cam={cam} overlay={<Tag text="THE BLACK RIVER" x={1400} y={140} enterFrame={real} />}>
      <BlackRiverJungle width={1920} height={1080} pan={f * 0.5} t={(f / 90) % 1} />
      <Palm x={985} y={545} h={300} lean={-60} sway={f / 70} s={0.9} />
      {/* the abandoned settlement on the empty beach */}
      <g opacity={ruinUp} transform={`translate(0,${(1 - ruinUp) * 30})`}>
        <RuinWall x={300} y={860} s={0.9} />
        <RuinWall x={600} y={930} s={0.6} />
        <path d="M150,880 l0,-150 M110,770 l80,0" stroke={ink.outline} strokeWidth={14} strokeLinecap="round" />
        <path d="M150,880 l0,-150 M110,770 l80,0" stroke={ink.khaki} strokeWidth={6} strokeLinecap="round" />
      </g>
      <Glint x={590} y={640} f={f} at={huts} r={34} />
      {/* foreground mangrove on both sides */}
      <MangroveFront x0={-160} x1={520} y={1100} sway={f} seed={2} />
      <MangroveFront x0={1520} x1={2100} y={1100} sway={f} seed={5} />
      {swarm > 0 &&
        Array.from({ length: 7 }, (_, i) => {
          const a = f / 14 + i * 0.9;
          return <Mosquito key={i} x={760 + i * 120 + Math.sin(a) * 60} y={560 + Math.cos(a * 1.3) * 50 + (i % 3) * 40} s={(0.7 + (i % 3) * 0.25) * swarm} t={f + i} />;
        })}
    </Stage>
  );
};
