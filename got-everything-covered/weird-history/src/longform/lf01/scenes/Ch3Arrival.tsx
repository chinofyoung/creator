import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { JungleLayer } from "../../../kit/figures/JungleProps";
import { BlackRiverJungle, StJosephFantasy } from "../../figures/Places";
import { Settler1820 } from "../../figures/Regency";
import { SailingShip } from "../../figures/Ships";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { Palm, Puff } from "../parts/ch1Land";
import { CallOut, Glint } from "../parts/ch2Props";
import { MangroveFront } from "../parts/ch2Land";
import { Bulwark, GreySea } from "../parts/ch3Parts";

/** 3.3 the first ship reaches the coast and looks for the capital; 3.4 St Joseph is taken away, word by word; 3.5 the real Black River. */

const SJ = { x: 960, y: 1084, s: 1.26 }; // St Joseph placement that fills the frame height

/** The low Mosquito Shore on the horizon: a khaki strip under a jungle line, from x0 off to the right. */
const Coastline: React.FC<{ x0: number }> = ({ x0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <JungleLayer x={x0 + 1100} y={478} width={2200} depth={1} sway={f / 90} scale={0.36} seed={6} />
      <path d={`M${x0 - 60},472 Q${x0 + 200},452 ${x0 + 600},458 L2600,456 L2600,482 L${x0 - 60},482Z`} fill={ink.khaki} stroke={ink.outline} strokeWidth={5} />
    </g>
  );
};

/** 3.3 "When the first settlers reached the coast of Poyais, they looked for the capital." */
export const B33Landfall: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const reached = wordAt("3.3", "reached");
  const coast = wordAt("3.3", "coast");
  const they = wordAt("3.3", "they");
  const capital = wordAt("3.3", "capital");
  const cut = ramp(f, they - 8, 10);
  const wide = camAt(
    [
      [0, { x: 900, y: 560, scale: 1.0 }],
      [they, { x: 1080, y: 520, scale: 1.16 }],
    ],
    f,
  );
  const close = camAt(
    [
      [they - 8, { x: 900, y: 600, scale: 1.08 }],
      [145, { x: 960, y: 540, scale: 1.0 }],
    ],
    f,
  );
  // telescope iris on the horizon: pops open on "capital", then widens to fill the frame for 3.4
  const iris = f < capital ? 0 : lerpF(f, [capital, capital + 10], [0, 330], Easing.out(Easing.back(1.4))) + lerpF(f, [capital + 18, 145], [0, 1500], Easing.in(Easing.cubic));
  const zoom = lerpF(f, [capital + 16, 145], [0, 1], Easing.in(Easing.cubic));
  const IX = 1360;
  const IY = 430;
  return (
    <AbsoluteFill>
      {cut < 1 && (
        <Stage cam={wide}>
          <GreySea w={1920} h={1080} horizon={470} t={f} sun={false} />
          <Coastline x0={900} />
          <SailingShip x={700} y={860} scale={1.0} name="HONDURAS PACKET" sails={f > reached + 10 ? "furled" : "set"} pitch={(f / 80) % 1} crowd={8} sea={false} />
          <rect x={-400} y={860} width={2800} height={600} fill={ink.navy} />
          <rect x={-400} y={860} width={2800} height={600} fill={ink.paper} opacity={0.22} />
          <rect x={-400} y={860} width={2800} height={600} fill="url(#ht-navy)" opacity={0.5} />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${200 + i * 380 + ((f * 0.6) % 120)},${900 + i * 40} l90,0`} stroke={ink.paper} strokeWidth={4} opacity={0.4} />
          ))}
          <CallOut x={1450} y={300} text="THE COAST OF POYAIS" p={pop(f, coast - 2, 12)} size={38} to={[1450, 470]} />
        </Stage>
      )}
      {cut > 0 && (
        <AbsoluteFill style={{ opacity: cut }}>
          <Stage cam={close}>
            <GreySea w={1920} h={1080} horizon={470} t={f} sun={false} />
            <Coastline x0={500} />
            {/* rigging and a mast in the foreground */}
            <path d="M120,-200 L120,1100 M120,0 L700,880 M120,120 L380,880" stroke={ink.outline} strokeWidth={10} />
            <path d="M120,-200 L120,1100" stroke={ink.khaki} strokeWidth={30} />
            <Settler1820 x={400} y={1240} scale={1.85} variant="woman" facing="right" pose="look" />
            <Settler1820 x={590} y={1090} scale={1.85} variant="child" facing="right" pose="look" />
            <Settler1820 x={860} y={1250} scale={1.9} variant="man" facing="right" pose="telescope" />
            <Bulwark x0={-200} x1={2200} y={880} />
            {iris > 0 && (
              <g>
                <defs>
                  <clipPath id="lf01-iris">
                    <circle cx={IX} cy={IY} r={iris} />
                  </clipPath>
                </defs>
                <g clipPath="url(#lf01-iris)">
                  <rect x={-400} y={-400} width={2800} height={1900} fill={ink.mustard} />
                  <StJosephFantasy x={IX + (SJ.x - IX) * zoom} y={IY + 190 + (SJ.y - IY - 190) * zoom} scale={0.44 + (SJ.s - 0.44) * zoom} shimmer={(f / 90) % 1} />
                </g>
                <circle cx={IX} cy={IY} r={iris} fill="none" stroke={ink.outline} strokeWidth={22} />
                <circle cx={IX} cy={IY} r={iris + 16} fill="none" stroke={ink.mustard} strokeWidth={8} />
              </g>
            )}
          </Stage>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** A label struck through in brick as `strike` goes 0..1. */
const Struck: React.FC<{ x: number; y: number; text: string; p: number; strike: number; size?: number }> = ({ x, y, text, p, strike, size = 44 }) => {
  const w = text.length * size * 0.56 + 40;
  return (
    <g>
      <CallOut x={x} y={y} text={text} p={p} size={size} />
      {strike > 0 && (
        <path d={`M${x - w / 2 - 14},${y + 6} L${x - w / 2 - 14 + (w + 28) * strike},${y - 4}`} stroke={ink.brick} strokeWidth={16} strokeLinecap="round" />
      )}
    </g>
  );
};

/** 3.4 "There was no St Joseph. No cathedral. No opera house. No harbour." */
export const B34NoCity: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const no = [wordAt("3.4", "no"), wordAt("3.4", "No", 2), wordAt("3.4", "No", 3), wordAt("3.4", "No", 4)];
  const LEN = 8;
  // each "No" strikes its label and sinks its piece on the same frames: the town, the cathedral, the opera house, the harbour
  const hit = (at: number) => lerpF(f, [at - 2, at - 2 + LEN], [0, 1], Easing.out(Easing.quad));
  const gone = no.reduce((acc, at) => acc + hit(at), 0);
  // once the last piece is gone, the promised sun and rays fade out before the tear
  const skyOut = lerpF(f, [no[3] + 6, no[3] + 18], [0, 1], Easing.inOut(Easing.quad));
  const buildings = 4 - gone;
  const tear = lerpF(f, [no[3] + 16, 176], [0, 1], Easing.inOut(Easing.cubic));
  const last = no.filter((at) => f >= at - 2).pop();
  const shake = last !== undefined && f - last < LEN + 4 ? Math.sin(f * 2.1) * 5 * (1 - (f - last) / (LEN + 4)) : 0;
  const cam = camAt(
    [
      [0, { x: 960, y: 540, scale: 1.0 }],
      [no[0] + 6, { x: 960, y: 560, scale: 1.03 }],
      [no[1] + 4, { x: 1020, y: 500, scale: 1.07 }],
      [no[2] + 4, { x: 820, y: 560, scale: 1.05 }],
      [no[3] + 4, { x: 1150, y: 540, scale: 1.02 }],
      [180, { x: 960, y: 540, scale: 1.0 }],
    ],
    f,
  );
  const labels: [string, number, number][] = [
    ["ST JOSEPH", 960, 110],
    ["CATHEDRAL", 1010, 250],
    ["OPERA HOUSE", 300, 520],
    ["HARBOUR", 1600, 330],
  ];
  const edge = -200 + tear * 2600;
  const zig = Array.from({ length: 23 }, (_, i) => `L${edge + (i % 2 ? 46 : -10) + Math.sin(i * 7.3) * 18},${-200 + i * 70}`).join(" ");
  return (
    <Stage cam={{ ...cam, x: cam.x + shake }}>
      <BlackRiverJungle width={1920} height={1080} t={(f / 90) % 1} pan={0} />
      <Palm x={845} y={600} h={330} lean={-50} sway={f / 70} s={0.9} />
      <defs>
        <clipPath id="lf01-tear">
          <path d={`M${edge},-200 ${zig} L2600,1400 L2600,-200Z`} />
        </clipPath>
      </defs>
      <g clipPath="url(#lf01-tear)">
        <rect x={-400} y={-300} width={2800} height={1800} fill={ink.mustard} />
        <StJosephFantasy x={SJ.x} y={SJ.y} scale={SJ.s} buildings={buildings} shimmer={(f / 90) % 1} />
        {skyOut > 0 && (
          <g opacity={skyOut}>
            <rect x={-400} y={-300} width={2800} height={1066} fill={ink.mustard} />
            <rect x={-400} y={-300} width={2800} height={1066} fill="url(#ht-mustard)" opacity={0.25} />
          </g>
        )}
        {/* dust where each piece goes down */}
        <Puff x={1500} y={900} p={lerpF(f, [no[0] + 4, no[0] + 34], [0, 1])} r={120} />
        <Puff x={500} y={720} p={lerpF(f, [no[0] + 6, no[0] + 36], [0, 1])} r={90} />
        <Puff x={1010} y={760} p={lerpF(f, [no[1] + 4, no[1] + 34], [0, 1])} r={130} />
        <Puff x={260} y={900} p={lerpF(f, [no[2] + 4, no[2] + 34], [0, 1])} r={130} />
        <Puff x={1760} y={720} p={lerpF(f, [no[3] + 4, no[3] + 34], [0, 1])} r={110} />
        {labels.map(([t, x, y], i) => (
          <Struck key={t} x={x} y={y} text={t} size={i === 0 ? 56 : 44} p={pop(f, i * 3, 10)} strike={hit(no[i])} />
        ))}
      </g>
      {/* the torn paper edge */}
      {tear > 0 && tear < 1 && <path d={`M${edge},-200 ${zig}`} fill="none" stroke={ink.paper} strokeWidth={26} strokeLinejoin="round" />}
      {tear > 0 && tear < 1 && <path d={`M${edge},-200 ${zig}`} fill="none" stroke={ink.outline} strokeWidth={6} strokeLinejoin="round" transform="translate(-14,0)" />}
    </Stage>
  );
};

/** 3.5 "Just jungle, a few ruined huts, and the Black River." */
export const B35Real: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const jungle = wordAt("3.5", "jungle");
  const huts = wordAt("3.5", "huts");
  const ruined = wordAt("3.5", "ruined");
  const black = wordAt("3.5", "Black");
  const pan = f * 0.4;
  const cam = camAt(
    [
      [0, { x: 960, y: 540, scale: 1.0 }],
      [jungle + 8, { x: 700, y: 470, scale: 1.22 }],
      [huts + 4, { x: 760, y: 600, scale: 1.3 }],
      [black + 8, { x: 1000, y: 560, scale: 1.02 }],
      [133, { x: 1040, y: 560, scale: 1.0 }],
    ],
    f,
  );
  const rise = lerpF(f, [huts + 6, black + 6], [0, 1], Easing.out(Easing.cubic));
  return (
    <Stage
      cam={cam}
      overlay={
        rise > 0 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <g transform={`translate(0,${(1 - rise) * 700})`}>
              <Settler1820 x={250} y={1560} scale={3.6} variant="man" facing="right" pose="holdNote" />
            </g>
          </svg>
        ) : null
      }
    >
      <BlackRiverJungle width={1920} height={1080} t={(f / 90) % 1} pan={pan} />
      <Palm x={845 - pan * 0.5} y={600} h={330} lean={-50} sway={f / 70} s={0.9} />
      <Glint x={518 - pan * 0.5} y={600} f={f} at={ruined} r={36} />
      <Glint x={154 - pan * 0.5} y={690} f={f} at={huts} r={30} />
      <MangroveFront x0={-300} x1={760} y={1130} sway={f} seed={8} />
      <MangroveFront x0={1500} x1={2300} y={1130} sway={f} seed={3} />
    </Stage>
  );
};
