import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Folder, IndexCard, TabLabel } from "../../../kit/paper";
import { FBIMemo } from "../../figures/papers";
import { SearchTeam } from "../../figures/people";
import { ForestNight, mapPoint, MapSWWashington } from "../../figures/places";
import { EvidencePrint, Stamp, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { camAt, DeskStage, driftAt, lerpF, PrintStage, ramp, typedLines } from "../parts/stage";
import { WindowRain } from "../parts/places";

/**
 * Chapter 3, the hunt: 3.1 an FBI memo on the desk, then the case folder drops on it and NORJAK is
 * stamped after the word; 3.2 the map narrows from the region to the search area around Lake Merwin
 * and the Lewis River, the zone ringed in red (SEARCH AREA APPROXIMATE up for the whole beat); 3.3 a line
 * of searchers in the wet forest, a helicopter overhead, SPRING 1972; 3.4 the results card, NO BODY /
 * NO PARACHUTE / NO MONEY, and NO TRACE stamped after "money".
 */

/** 3.1 "By morning, the hunt was on. The FBI called it NORJAK. Northwest hijacking." */
export const B31Norjak: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const hunt = wordAt("3.1", "hunt");
  const drop = 96; // the folder lands on the folder sfx (115)
  const land = wordEnd("3.1", "nor-jack.") + 2;
  const nw = wordAt("3.1", "Northwest");
  const memoLines = ["HIJACKING · NW FLT 305", "24 NOV 1971", "SEARCH UNDER WAY"];
  const fy = lerpF(f, [drop, drop + 19], [-760, 0], Easing.in(Easing.quad));
  const fo = lerpF(f, [drop, drop + 6], [0, 1]);
  const cam = camAt(
    [
      [0, { x: 960, y: 520, scale: 1.2 }],
      [drop, { x: 960, y: 560, scale: 1.1 }],
      [land - 10, { x: 960, y: 560, scale: 1.0 }],
      [207, { x: 960, y: 580, scale: 1.05 }],
    ],
    f,
  );
  return (
    <DeskStage
      cam={cam}
      overlay={
        <>
          <WindowRain opacity={0.6} />
          <TypedTag text="BY MORNING" x={270} y={130} size={42} rot={-2} dot enterFrame={2} typeFrames={8} />
          <TypedTag text="NORTHWEST HIJACKING" x={960} y={950} size={48} rot={-1} dot enterFrame={nw - 2} typeFrames={14} />
        </>
      }
    >
      <FBIMemo x={980} y={560} scale={1.05} rot={-2} subject="NW FLT 305" text={memoLines} typed={typedLines(f, memoLines, [hunt, hunt + 16, hunt + 26], 0.5)} />
      {f >= drop ? (
        <AbsoluteFill style={{ transform: `translateY(${fy}px)`, opacity: fo }}>
          <Folder x={430} y={170} w={1060} h={620} rot={1.5} tabX={50} tabW={420} open={0} label={<TabLabel text="FBI · CASE FILE" size={30} />} />
          <Stamp text="NORJAK" x={975} y={540} rot={-8} size={190} landFrame={land} />
        </AbsoluteFill>
      ) : null}
    </DeskStage>
  );
};

const MAP = { x: 170, y: 80, w: 1580, h: 920 };
const mapImg = { x: MAP.x + 26, y: MAP.y + 26, w: MAP.w - 52, h: MAP.h - 52 };
const mapS = Math.max(mapImg.w / 1100, mapImg.h / 620);
const mapPx = (p: { x: number; y: number }) => ({
  x: mapImg.x - (1100 * mapS - mapImg.w) / 2 + p.x * 1100 * mapS,
  y: mapImg.y - (620 * mapS - mapImg.h) / 2 + p.y * 620 * mapS,
});

/** 3.2 "Investigators settled on steep, wooded country north of Portland, around Lake Merwin and the Lewis River." */
export const B32Search: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const country = wordAt("3.2", "country");
  const lake = wordAt("3.2", "Lake");
  const swap = country - 6;
  const regionMerwin = mapPx(mapPoint("lakeMerwin"));
  const searchMerwin = mapPx(mapPoint("lakeMerwin", "search"));
  const camR = camAt(
    [
      [0, { x: 960, y: 540, scale: 1.0 }],
      [swap + 12, { x: regionMerwin.x, y: regionMerwin.y, scale: 2.2 }],
    ],
    f,
  );
  const camS = camAt(
    [
      [swap, { x: 960, y: 560, scale: 0.98 }],
      [lake, { x: searchMerwin.x - 120, y: searchMerwin.y + 40, scale: 1.12 }],
      [205, { x: searchMerwin.x - 100, y: searchMerwin.y + 60, scale: 1.2 }],
    ],
    f,
  );
  const o = lerpF(f, [swap, swap + 12], [0, 1]);
  const tags = (
    <>
      <TypedTag text="SEARCH AREA APPROXIMATE" x={1500} y={975} size={36} rot={-1.5} dot enterFrame={-20} />
      <TypedTag text="LAKE MERWIN · LEWIS RIVER" x={470} y={110} size={38} rot={-1.5} dot enterFrame={wordAt("3.2", "Merwin") + 8} typeFrames={14} />
    </>
  );
  return (
    <AbsoluteFill>
      {o < 1 ? (
        <DeskStage cam={camR}>
          <EvidencePrint {...MAP} rot={0} enterFrame={-40}>
            <MapSWWashington focus="region" marks={1} />
          </EvidencePrint>
        </DeskStage>
      ) : null}
      {o > 0 ? (
        <AbsoluteFill style={{ opacity: o }}>
          <DeskStage cam={camS}>
            <EvidencePrint {...MAP} rot={0} enterFrame={-40}>
              <MapSWWashington focus="search" marks={1} search={ramp(f, lake, 36, Easing.inOut(Easing.sin))} tenaBar={false} />
            </EvidencePrint>
          </DeskStage>
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill>{tags}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** 3.3 "In the spring of 1972, FBI agents and hundreds of soldiers searched it on foot, for weeks." */
export const B33Searchers: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const spring = wordAt("3.3", "spring");
  const cam = camAt(
    [
      [0, { x: 840, y: 600, scale: 1.12 }],
      [228, { x: 1080, y: 560, scale: 1.2 }],
    ],
    f,
  );
  return (
    <PrintStage cam={cam} overlay={<TypedTag text="SPRING 1972" x={420} y={150} size={48} rot={-2} dot enterFrame={spring - 4} typeFrames={8} />}>
      <SearchTeam progress={lerpF(f, [0, 228], [0, 1])} drift={driftAt(f, 0.4)} n={11} helicopter rain />
    </PrintStage>
  );
};

/** 3.4 "They found nothing. No body. No parachute. No money." */
export const B34NoTrace: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const lines = ["SEARCH RESULTS · 1972", "NO BODY", "NO PARACHUTE", "NO MONEY"];
  const starts = [wordAt("3.4", "found"), wordAt("3.4", "No"), wordAt("3.4", "No", 2), wordAt("3.4", "No", 3)];
  const typed = typedLines(f, lines, starts, 0.5);
  const land = wordEnd("3.4", "money.") + 2;
  const cam = camAt(
    [
      [0, { x: 990, y: 520, scale: 1.08 }],
      [land - 14, { x: 970, y: 540, scale: 1.02 }],
      [147, { x: 960, y: 545, scale: 1.0 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam}>
      <EvidencePrint x={120} y={180} w={820} h={600} rot={-2} enterFrame={-40} label="SEARCH AREA · SPRING 1972" labelSize={30}>
        <ForestNight descend={1} dark={0.25} drift={driftAt(f, 0.5)} parallax={driftAt(f, 0.3)} />
      </EvidencePrint>
      <IndexCard x={1000} y={240} w={780} h={540} rot={1.5} title={lines[0]} lines={lines.slice(1)} size={60} titleSize={36} typeProgress={typed} enter={1} pin={{ x: 390, y: 18 }} />
      <Stamp text="NO TRACE" x={1400} y={620} rot={-9} size={150} landFrame={land} />
    </DeskStage>
  );
};
