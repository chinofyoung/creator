import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Plate } from "../../../kit/figures/shared";
import { ManBat } from "../../figures/MoonCreatures";
import { MoonLandscape } from "../../figures/MoonPlaces";
import { SpecimenLabel, SunPage } from "../../figures/NewsProps";
import { DocStamp } from "../../kit/DocStamp";
import { BeatProps, wordAt } from "../timeline";
import { CamKey, camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { Callout, Desk, HeightRod, Iris, irisR, IRIS_MAX, SpeechPuff } from "../parts/article";

/** Day four: 2.11 the big page; 2.12 the man-bat; 2.13 two of them talking; 2.14 "Vespertilio-homo". */

// The 2.12 man-bat stands at (MX, MY) × MS; scale 1 ≈ 270 px to the crown.
const MX = 960;
const MY = 940;
const MS = 1.6;
const MB_OPEN = { x: 960, y: 720, scale: 1.45 };

const ManBatWorld: React.FC<{ cam: CamKey[]; f: number; t: number; wing: number; rod?: number }> = ({ cam, f, t, wing, rod = 0 }) => (
  <Stage cam={camAt(cam, f)} bg={ink.navy}>
    <MoonLandscape width={1920} height={1080} layers={["cliffs", "flowers"]} pan={t * 0.3} waveT={(t / 75) % 1} />
    {rod > 0 && (
      <g opacity={rod}>
        <HeightRod x={MX + 230} y={MY} h={270 * MS} p={Math.min(1, rod * 1.4)} />
        <Callout x={MX + 330} y={MY - 270 * MS + 30} size={62} text="4 FT" anchor="start" />
      </g>
    )}
    <ManBat x={MX} y={MY} scale={MS} pose={wing > 0.5 ? "wings" : "stand"} wing={wing} phase={(t / 50) % 1} />
  </Stage>
);

/** 2.11 "And then, on the fourth day, came the big one." The page's type darkens and its headline grows; iris to 2.12. */
export const B211Day4: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const fourth = wordAt("2.11", "fourth");
  const big = wordAt("2.11", "big");
  const dark = ramp(f, big - 6, 8);
  const thump = lerpF(f, [big - 6, big, big + 10], [1, 1.07, 1], Easing.out(Easing.quad));
  const openAt = big + 12;
  const r = irisR(f, openAt, 22);
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [fourth + 20, { x: 960, y: 440, scale: 1.3 }],
      [111, { x: 960, y: 400, scale: 1.55 }],
    ],
    f,
  );
  return (
    <AbsoluteFill>
      {r < IRIS_MAX && (
        <Stage cam={cam}>
          <Desk w={1920} h={1080} />
          <g transform={`translate(960,560) scale(${thump}) translate(-960,-560)`}>
            {dark < 1 && <SunPage x={960} y={560} scale={1.15} rot={-1} day={3} date="FRIDAY, AUGUST 28, 1835" />}
            {dark > 0 && (
              <g opacity={dark}>
                <SunPage x={960} y={560} scale={1.15} rot={-1} day={4} />
              </g>
            )}
          </g>
        </Stage>
      )}
      <Iris r={r}>
        <ManBatWorld cam={[[0, MB_OPEN]]} f={0} t={f - openAt} wing={0} />
      </Iris>
    </AbsoluteFill>
  );
};

/** 2.12 "Creatures about four feet tall, covered in short copper-coloured hair, with wings like a bat's." */
export const B212Reveal: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const four = wordAt("2.12", "four");
  const short = wordAt("2.12", "short");
  const hair = wordAt("2.12", "hair");
  const wings = wordAt("2.12", "wings");
  const t = f + 111 - (wordAt("2.11", "big") + 12);
  const rod = Math.min(ramp(f, four - 4, 16), 1 - ramp(f, short - 16, 12));
  const wing = lerpF(f, [wings - 4, wings + 26], [0, 1], Easing.inOut(Easing.cubic));
  const cam: CamKey[] = [
    [0, MB_OPEN],
    [four + 14, { x: 1060, y: 680, scale: 1.2 }],
    [short - 10, { x: 1050, y: 690, scale: 1.22 }],
    [hair + 6, { x: 960, y: 590, scale: 2.0 }],
    [wings - 6, { x: 960, y: 580, scale: 2.05 }],
    [wings + 30, { x: 960, y: 640, scale: 1.12 }],
    [197, { x: 960, y: 630, scale: 1.16 }],
  ];
  return <ManBatWorld cam={cam} f={f} t={t} wing={wing} rod={rod} />;
};

/** 2.13 "They walked upright, they seemed to talk to each other, and they waved their hands as they spoke." */
export const B213Talk: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const talk = wordAt("2.13", "talk");
  const other = wordAt("2.13", "other");
  const waved = wordAt("2.13", "waved");
  const arrive = talk - 8;
  const walk = lerpF(f, [0, arrive], [0, 1], Easing.out(Easing.quad));
  const ax = 260 + walk * 520;
  const bx = 1660 - walk * 520;
  const bob = (o: number) => (f < arrive ? -Math.abs(Math.sin(f / 5 + o)) * 12 : 0);
  const talking = f >= talk - 6;
  const fast = f >= waved - 4 ? 2.2 : 1;
  const cam = camAt(
    [
      [0, { x: 960, y: 600, scale: 1.0 }],
      [arrive + 10, { x: 960, y: 630, scale: 1.14 }],
      [188, { x: 960, y: 620, scale: 1.24 }],
    ],
    f,
  );
  return (
    <Stage cam={cam} bg={ink.navy}>
      <MoonLandscape width={1920} height={1080} layers={["cliffs", "forest", "flowers"]} pan={f * 0.3} waveT={(f / 75) % 1} />
      <ManBat x={ax} y={960 + bob(0)} scale={1.35} facing="right" pose={talking ? "talk" : "stand"} wing={0.22} phase={((f * fast) / 24) % 1} />
      <ManBat x={bx} y={950 + bob(1.6)} scale={1.3} facing="left" pose={talking ? "talk" : "stand"} wing={0.22} phase={((f * fast) / 24 + 0.5) % 1} />
      <SpeechPuff x={ax + 70} y={510} p={pop(f, talk - 2, 10) * (f < other + 20 ? 1 : 1 - ramp(f, other + 20, 6))} t={f / 3} />
      <SpeechPuff x={bx - 70} y={500} p={pop(f, other - 4, 10) * (f < waved + 10 ? 1 : 1 - ramp(f, waved + 10, 6))} dir={-1} t={f / 3} />
      <SpeechPuff x={ax + 80} y={505} p={pop(f, waved + 12, 10)} t={f / 2} />
      <SpeechPuff x={bx - 80} y={495} p={pop(f, waved + 30, 10)} dir={-1} t={f / 2} />
    </Stage>
  );
};

/** 2.14 "The scientists, the paper said, gave them a Latin name: Vespertilio-homo. The man-bat." A naturalist's plate. */
export const B214Latin: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const latin = wordAt("2.14", "Latin");
  const vesp = wordAt("2.14", "Vespertilio-homo");
  const manbat = wordAt("2.14", "man-bat");
  const label = pop(f, latin - 4, 12);
  const cam = camAt(
    [
      [0, { x: 960, y: 470, scale: 1.3 }],
      [latin - 6, { x: 960, y: 500, scale: 1.22 }],
      [vesp + 10, { x: 960, y: 640, scale: 1.12 }],
      [226, { x: 960, y: 620, scale: 1.04 }],
    ],
    f,
  );
  // DocStamp in frame pixels lands at the end of the camera move
  return (
    <Stage cam={cam} overlay={<DocStamp text="MAN-BAT" x={1490} y={280} rotate={-10} enterFrame={manbat - 6} fontSize={80} />}>
      <Desk w={1920} h={1080} />
      {/* the plate: a mounted specimen drawing */}
      <Plate d="M480,90 L1440,90 L1440,820 L480,820Z" fill={ink.paper} w={7} off={5} ht="ht-khaki" htOpacity={0.15} />
      <rect x={510} y={120} width={900} height={670} fill="none" stroke={ink.outline} strokeWidth={3} />
      <ManBat x={960} y={740} scale={1.75} pose="wings" wing={1} phase={0.25} />
      {[[960 - 262 * 1.75, 740 - 280 * 1.75], [960 + 262 * 1.75, 740 - 280 * 1.75]].map(([px, py], i) => (
        <g key={i}>
          <circle cx={px} cy={py} r={11} fill={ink.brick} stroke={ink.outline} strokeWidth={4} />
        </g>
      ))}
      {label > 0 && <SpecimenLabel x={960} y={900} scale={1.35 * label} rot={-1.5} />}
    </Stage>
  );
};
