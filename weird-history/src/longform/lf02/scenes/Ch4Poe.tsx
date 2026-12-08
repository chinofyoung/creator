import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { Tag } from "../../kit/Tag";
import { Poe } from "../../figures/MoonHoaxPeople";
import { Balloon, MessengerMag, SunPage } from "../../figures/NewsProps";
import { Moon } from "../../figures/MoonPlaces";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { NightSky } from "../parts/nightParts";
import { CorrectionNotice, Study } from "../parts/ch4Parts";
import { QuestionPlate } from "../parts/ch3Parts";
import { DottedRoute } from "../parts/route";

/** 4.6 Poe glowers; 4.7 Hans Phaall's balloon, Poe's later claim; 4.8 the 1844 Balloon Hoax in The Sun; 4.8a the correction. */

const GY = 900;

/** 4.6 "One person who did mind was a young writer named Edgar Allan Poe." */
export const B46Poe: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const mind = wordAt("4.6", "mind");
  const edgar = wordAt("4.6", "Edgar");
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [147, { x: 1060, y: 500, scale: 1.22 }],
    ],
    f,
  );
  const cloud = pop(f, mind - 4, 12);
  return (
    <Stage cam={cam} bg={ink.navy2} overlay={<Tag text="EDGAR ALLAN POE" x={500} y={104} enterFrame={edgar - 8} fontSize={50} />}>
      <Study w={1920} gy={GY} wx={1560} f={f} />
      <Poe x={1060} y={GY + 110} scale={2.0} pose="glower" facing="right" />
      {/* a little brick storm cloud of a scowl */}
      {cloud > 0 && (
        <g transform={`translate(1070,${300 + Math.sin(f / 5) * 4}) scale(${cloud})`}>
          <path d="M-90,0 Q-110,-50 -60,-60 Q-40,-100 10,-84 Q60,-110 84,-60 Q130,-50 100,0Z" fill={ink.brick} stroke={ink.outline} strokeWidth={6} />
          {[-50, 0, 50].map((zx, i) => (
            <path key={zx} d={`M${zx},10 l-14,26 l16,0 l-12,26`} stroke={ink.mustard} strokeWidth={6} fill="none" opacity={Math.sin(f / 3 + i) > 0 ? 1 : 0.3} />
          ))}
        </g>
      )}
    </Stage>
  );
};

/** 4.7 "That summer, Poe had published his own story about a trip to the Moon. He later claimed Locke had stolen his idea." */
export const B47Phaall: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const story = wordAt("4.7", "story");
  const moon = wordAt("4.7", "Moon");
  const he = wordAt("4.7", "He");
  const later = wordAt("4.7", "later");
  const stolen = wordAt("4.7", "stolen");
  const cam = camAt(
    [
      [0, { x: 760, y: 560, scale: 1.12 }],
      [story, { x: 860, y: 540, scale: 1.0 }],
      [moon + 6, { x: 1100, y: 500, scale: 1.0 }],
      [he + 14, { x: 1780, y: 560, scale: 1.0 }],
      [236, { x: 1800, y: 560, scale: 1.08 }],
    ],
    f,
  );
  // the balloon lifts out of the magazine and drifts up to the Moon
  const route: [number, number][] = [
    [520, 520],
    [640, 330],
    [900, 270],
    [1070, 250],
  ];
  const bp = lerpF(f, [story - 4, moon + 10], [0, 1], Easing.inOut(Easing.sin));
  const seg = bp * (route.length - 1);
  const i0 = Math.min(route.length - 2, Math.floor(seg));
  const u = seg - i0;
  const bx = route[i0][0] + (route[i0 + 1][0] - route[i0][0]) * u;
  const by = route[i0][1] + (route[i0 + 1][1] - route[i0][1]) * u;
  const bal = pop(f, story - 6, 10);
  const arrow = lerpF(f, [stolen - 10, stolen + 14], [0, 1]);
  return (
    <Stage
      cam={cam}
      world={[2700, 1080]}
      bg={ink.navy}
      overlay={<Tag text="POE LATER CLAIMED" x={1500} y={104} enterFrame={later - 10} fontSize={50} />}
    >
      <NightSky w={2700} h={1080} f={f} />
      <Moon x={1150} y={210} r={110} glow={0.7} />
      <rect x={-300} y={900} width={3300} height={500} fill={ink.navy2} stroke={ink.outline} strokeWidth={6} />
      <MessengerMag x={520} y={680} scale={0.95} rot={-4} />
      <DottedRoute pts={route} progress={bp} color={ink.mustard} />
      {bal > 0 && <Balloon x={bx} y={by} scale={0.55 * bal} kind="round" phase={(f / 50) % 1} />}
      {/* Poe, later, glaring at The Sun */}
      <Poe x={1640} y={1010} scale={1.8} pose="glower" facing="right" />
      <SunPage x={2180} y={540} scale={0.72} rot={4} day={1} />
      <DottedRoute
        pts={[
          [1200, 320],
          [1450, 200],
          [1780, 230],
          [1930, 380],
        ]}
        progress={arrow}
        color={ink.brick}
        width={10}
      />
      <QuestionPlate x={1660} y={360} p={pop(f, stolen + 4, 10)} />
    </Stage>
  );
};

const PAGE_1844 = { date: "SATURDAY, APRIL 13, 1844", headline: "THE ATLANTIC\nCROSSED IN\nTHREE DAYS!", sub: "MR. MONCK MASON'S BALLOON, “VICTORIA.”" };

/** 4.8 "Nine years later, Poe got his own hoax printed in the very same newspaper: a fake story about a balloon crossing the Atlantic in three days." */
export const B48Balloon: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const printed = wordAt("4.8", "printed");
  const newspaper = wordAt("4.8", "newspaper");
  const balloon = wordAt("4.8", "balloon");
  const cam = camAt(
    [
      [0, { x: 560, y: 560, scale: 1.18 }],
      [printed - 16, { x: 680, y: 560, scale: 1.1 }],
      [printed + 14, { x: 2150, y: 540, scale: 1.0 }],
      [balloon - 12, { x: 2160, y: 520, scale: 1.05 }],
      [balloon + 20, { x: 1720, y: 540, scale: 0.92 }],
      [290, { x: 1700, y: 540, scale: 0.96 }],
    ],
    f,
  );
  const slam = lerpF(f, [printed - 10, printed], [0, 1], Easing.in(Easing.quad));
  const fly = lerpF(f, [balloon - 10, 290], [0, 1]);
  return (
    <Stage cam={cam} world={[2900, 1080]} bg={ink.navy} overlay={<Tag text="1844" x={260} y={104} enterFrame={4} fontSize={58} />}>
      <NightSky w={2900} h={1080} f={f} />
      {/* a writing room on the left, the open Atlantic between */}
      <rect x={-300} y={-300} width={1300} height={1700} fill={ink.navy2} />
      <rect x={-300} y={-300} width={1300} height={1700} fill="url(#ht-navy)" opacity={0.45} />
      <rect x={-300} y={900} width={1300} height={500} fill={ink.khaki} stroke={ink.outline} strokeWidth={6} />
      <Poe x={540} y={1010} scale={1.9} pose="write" moustache facing="right" />
      <rect x={1000} y={830} width={2000} height={600} fill={ink.navy2} stroke={ink.outline} strokeWidth={6} />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M${1040 + ((i * 310 + f * 2) % 1900)},${880 + (i % 3) * 50} q30,-16 60,0 t60,0`} stroke={ink.paper} strokeWidth={5} fill="none" opacity={0.5} />
      ))}
      {fly > 0 && <Balloon x={900 + fly * 900} y={420 - fly * 60} scale={0.62} kind="airship" phase={(f / 20) % 1} />}
      {slam > 0 && <SunPage x={2280} y={540} scale={0.95 * (1.25 - 0.25 * slam)} rot={-2} day={1} furniture={false} {...PAGE_1844} />}
    </Stage>
  );
};

/** 4.8a "The Sun printed a correction two days later. It said it was inclined to think the report was wrong." */
export const B48aCorrection: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const correction = wordAt("4.8a", "correction");
  const two = wordAt("4.8a", "two");
  const inclined = wordAt("4.8a", "inclined");
  const wrong = wordAt("4.8a", "wrong");
  const cam = camAt(
    [
      [0, { x: 960, y: 420, scale: 1.1 }],
      [correction + 10, { x: 960, y: 560, scale: 1.0 }],
      [inclined, { x: 960, y: 700, scale: 1.12 }],
      [206, { x: 960, y: 640, scale: 1.04 }],
    ],
    f,
  );
  const slide = lerpF(f, [correction - 4, correction + 12], [500, 0], Easing.out(Easing.cubic));
  const sink = ramp(f, wrong - 6, 40, Easing.in(Easing.quad));
  return (
    <Stage cam={cam} overlay={<Tag text="TWO DAYS LATER" x={420} y={104} enterFrame={two - 10} fontSize={50} />}>
      <NightSky w={1920} h={1080} f={f} />
      <g transform={`translate(${1120 + Math.sin(f / 30) * 20},${320 + sink * 140}) rotate(${sink * 14})`}>
        <Balloon x={0} y={0} scale={0.8} kind="airship" phase={(f / 20) % 1} />
      </g>
      <g opacity={lerpF(f, [correction - 4, correction + 4], [0, 1])}>
        <CorrectionNotice x={960} y={740 + slide} scale={1.15} rot={-1.5} mark={ramp(f, inclined - 4, 30)} />
      </g>
    </Stage>
  );
};
