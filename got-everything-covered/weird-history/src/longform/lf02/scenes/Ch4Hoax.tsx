import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { ink } from "../../../kit/palette";
import { bodyFont, titleFont } from "../../../kit/fonts";
import { Plate } from "../../../kit/figures/shared";
import { Tag } from "../../kit/Tag";
import { DocStamp } from "../../kit/DocStamp";
import { Locke } from "../../figures/MoonHoaxPeople";
import { Reporter } from "../../figures/Regency";
import { HeraldMasthead } from "../../figures/NewsProps";
import { Tavern } from "../../figures/NYC1835";
import { BeatProps, wordAt } from "../timeline";
import { camAt, lerpF, pop, ramp, Stage } from "../parts/stage";
import { NavyBoard, RivalPage } from "../parts/ch3Parts";
import { Desk, SpeechPuff } from "../parts/article";
import { Letter, Manicule, MarginCartoon, Study } from "../parts/ch4Parts";

/** 4.3 rivals cry hoax, the Herald names Locke, then the tavern legend; 4.3a the 1840 letter; 4.3b "satire". */

/** 4.3 "Within days, rival papers were calling it a hoax, and the Herald pointed the finger at Locke. The story goes that he later admitted it over drinks to a reporter from another paper." */
export const B43Hoax: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const rival = wordAt("4.3", "rival");
  const papers = wordAt("4.3", "papers");
  const hoax = wordAt("4.3", "hoax");
  const herald = wordAt("4.3", "Herald");
  const finger = wordAt("4.3", "finger");
  const locke = wordAt("4.3", "Locke");
  const story = wordAt("4.3", "story");
  const admitted = wordAt("4.3", "admitted");
  const X = story - 6; // cross-fade to the tavern
  const boardCam = camAt(
    [
      [0, { x: 960, y: 540, scale: 1.08 }],
      [herald - 4, { x: 960, y: 540, scale: 1.0 }],
      [X + 10, { x: 1080, y: 540, scale: 1.1 }],
    ],
    f,
  );
  const tavCam = camAt(
    [
      [X, { x: 960, y: 560, scale: 1.0 }],
      [admitted, { x: 960, y: 600, scale: 1.12 }],
      [364, { x: 1000, y: 620, scale: 1.2 }],
    ],
    f,
  );
  const drop = (at: number) => lerpF(f, [at - 6, at + 4], [-700, 0], Easing.out(Easing.back(1.4)));
  const dim = lerpF(f, [herald - 8, herald + 6], [1, 0], Easing.in(Easing.quad));
  const hs = pop(f, herald - 4, 10);
  const man = lerpF(f, [finger - 6, finger + 6], [0, 1], Easing.out(Easing.back(2)));
  const por = pop(f, locke - 10, 10);
  const stampOut = lerpF(f, [herald - 8, herald], [1, 0]);
  const tav = lerpF(f, [X, X + 14], [0, 1]);
  return (
    <AbsoluteFill>
      <Stage
        cam={boardCam}
        overlay={
          <div style={{ opacity: stampOut }}>
            <DocStamp text="HOAX!" x={960} y={560} rotate={-9} enterFrame={hoax - 2} fontSize={150} />
          </div>
        }
      >
        <NavyBoard w={1920} h={1080} />
        <g>
          <RivalPage x={500 - (1 - dim) * 900} y={560 + drop(rival)} scale={0.95} rot={-5} name="TRANSCRIPT" head={["A HOAX!"]} seed={3} />
          <RivalPage x={1420 + (1 - dim) * 900} y={560 + drop(papers)} scale={0.95} rot={4} name="EVENING STAR" head={["HUMBUG!"]} seed={5} />
        </g>
        {hs > 0 && <HeraldMasthead x={640} y={540} scale={1.0 * hs} rot={-2} />}
        <Manicule x={1040} y={560} scale={0.9} p={man} />
        {por > 0 && (
          <g transform={`translate(1500,520) scale(${por})`}>
            <ellipse rx={190} ry={240} fill={ink.navy} stroke={ink.outline} strokeWidth={10} />
            <ellipse rx={168} ry={218} fill="none" stroke={ink.mustard} strokeWidth={4} />
            <clipPath id="lf02-43-oval">
              <ellipse rx={168} ry={218} />
            </clipPath>
            <g clipPath="url(#lf02-43-oval)">
              <Locke x={0} y={330} scale={1.35} pose="stand" facing="left" expression="dazed" />
            </g>
            <Plate d="M-130,250 L130,250 L130,306 L-130,306Z" fill={ink.paper} w={5} off={3} />
            <text x={0} y={290} textAnchor="middle" fontFamily={bodyFont} fontWeight={700} fontSize={34} letterSpacing={3} fill={ink.outline}>
              R. A. LOCKE
            </text>
          </g>
        )}
      </Stage>
      {tav > 0 && (
        <AbsoluteFill style={{ opacity: tav }}>
          <Stage cam={tavCam} bg={ink.paper} overlay={<Tag text="THE STORY GOES" x={420} y={104} enterFrame={story - 2} fontSize={50} />}>
            <Tavern x={960} y={1080} scale={1.72} t={(f / 40) % 1} notebook={false} />
            <Locke x={600} y={1080} scale={1.75} pose="drink" facing="right" />
            <Reporter x={1330} y={1080} scale={1.75} pose={f > admitted ? "note" : "listen"} facing="left" />
            <SpeechPuff x={700} y={470} p={pop(f, admitted - 6, 10)} t={f / 3} />
          </Stage>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/** 4.3a "Locke himself only admitted it in public in eighteen forty, in a letter to a weekly paper." */
export const B43aLetter: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const pub = wordAt("4.3a", "public");
  const eighteen = wordAt("4.3a", "eighteen");
  const slide = lerpF(f, [2, 26], [-900, 0], Easing.out(Easing.cubic));
  const open = ramp(f, pub - 6, 20);
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [pub, { x: 960, y: 540, scale: 1.02 }],
      [185, { x: 1000, y: 560, scale: 1.14 }],
    ],
    f,
  );
  return (
    <Stage cam={cam} overlay={<Tag text="1840" x={300} y={104} enterFrame={eighteen - 6} fontSize={58} />}>
      <Desk w={1920} h={1080} lx={980} ly={520} />
      <Letter x={980 + slide} y={560} scale={0.92} rot={-3 + open * 2} open={open} />
    </Stage>
  );
};

/** 4.3b "He said it was meant as satire, aimed at the astronomers who loved to speculate about life on other worlds." */
export const B43bSatire: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const satire = wordAt("4.3b", "satire");
  const astronomers = wordAt("4.3b", "astronomers");
  const life = wordAt("4.3b", "life");
  const cam = camAt(
    [
      [0, { x: 760, y: 540, scale: 1.1 }],
      [satire + 10, { x: 900, y: 540, scale: 1.0 }],
      [astronomers, { x: 1080, y: 540, scale: 1.04 }],
      [203, { x: 1120, y: 540, scale: 1.1 }],
    ],
    f,
  );
  const sp = pop(f, satire - 4, 12);
  return (
    <Stage cam={cam} world={[1920, 1080]} bg={ink.navy2}>
      <Study w={1920} gy={900} wx={-200} f={f} moon={false} />
      <Locke x={560} y={1010} scale={1.9} pose="write" flicker={0.5 + 0.5 * Math.sin(f / 3)} facing="right" />
      <Letter x={1340} y={600} scale={0.78} rot={2} open={1}>
        <MarginCartoon x={60} y={130} scale={0.95} p={lerpF(f, [astronomers - 6, life + 10], [0, 1])} />
      </Letter>
      {sp > 0 && (
        <g transform={`translate(1340,200) rotate(-4) scale(${sp})`}>
          <Plate d="M-170,-46 L170,-46 L170,46 L-170,46Z" fill={ink.mustard} w={7} off={5} />
          <text x={0} y={26} textAnchor="middle" fontFamily={titleFont} fontSize={72} letterSpacing={6} fill={ink.outline}>
            SATIRE
          </text>
        </g>
      )}
    </Stage>
  );
};
