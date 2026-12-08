import React from "react";
import { AbsoluteFill, Easing, useCurrentFrame } from "remotion";
import { Pin } from "../../../kit/paper";
import { MarkerArrow, MarkerCircle } from "../../../kit/marks";
import { ColumbiaRiverbank, mapPoint, mapXY, MapSWWashington } from "../../figures/places";
import { EvidencePrint, MarkerNote, RedString, Stamp, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { camAt, DeskStage, driftAt, lerpF, PrintStage, ramp } from "../parts/stage";
import { SerialSheet } from "../parts/places2";
import { ScopeView } from "../parts/places3";
import { Dissolve, OnDark } from "../parts/shots";

/**
 * Chapter 4, the puzzle: 4.5 on the search map, a red pin at Tena Bar and red string to the FBI's search
 * zone, a marker "?" on it; 4.6 one theory's arrow (washed down into the Columbia), then the Lewis River
 * drawn in red to where it meets the Columbia, below Tena Bar; 4.7 the two other theories (dredging, a
 * burial), each tagged THEORY; 4.8 diatoms under the microscope, then the serial lists with every line
 * unticked, UNPROVEN after "surfaced".
 */

// the map print on the desk, as in 3.2
const MAP = { x: 170, y: 80, w: 1580, h: 920 };
const mapImg = { x: MAP.x + 26, y: MAP.y + 26, w: MAP.w - 52, h: MAP.h - 52 };
const mapS = Math.max(mapImg.w / 1100, mapImg.h / 620);
const toWorld = (fx: number, fy: number): [number, number] => [mapImg.x - (1100 * mapS - mapImg.w) / 2 + fx * mapS, mapImg.y - (620 * mapS - mapImg.h) / 2 + fy * mapS];
const placeW = (p: { x: number; y: number }) => toWorld(p.x * 1100, p.y * 620);

const TENA = placeW(mapPoint("tenaBar", "search"));
const MOUTH = placeW(mapPoint("lewisMouth", "search"));
const SC = mapXY(-122.5, 45.95, "search");
/** A point on the search-zone ring (down-left side), where the string ties on. */
const ZONE = toWorld(SC[0] + 230 * Math.cos((130 * Math.PI) / 180), SC[1] + 120 * Math.sin((130 * Math.PI) / 180));

const SearchMap: React.FC<{ lewis?: number }> = ({ lewis = 0 }) => (
  <EvidencePrint {...MAP} rot={0} enterFrame={-40}>
    <MapSWWashington focus="search" marks={1} search={1} lewisArrow={lewis} />
  </EvidencePrint>
);

const Approx = <TypedTag text="LOCATIONS APPROXIMATE" x={1580} y={985} size={34} rot={-1.5} dot enterFrame={-20} />;

/** 4.5 "That's where the puzzle starts. How did it get there, miles from where the FBI thought he came down?" */
export const B45Puzzle: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const pin = 23; // pin sfx, on "puzzle"
  const how = wordAt("4.5", "How");
  const miles = wordAt("4.5", "miles");
  const mid: [number, number] = [(TENA[0] + ZONE[0]) / 2, (TENA[1] + ZONE[1]) / 2];
  const cam = camAt(
    [
      [0, { x: TENA[0] + 40, y: TENA[1] - 20, scale: 1.9 }],
      [pin + 6, { x: TENA[0] + 30, y: TENA[1] - 50, scale: 1.75 }],
      [miles, { x: 900, y: 500, scale: 1.12 }],
      [193, { x: 920, y: 500, scale: 1.17 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} overlay={Approx}>
      <SearchMap />
      <Pin x={TENA[0]} y={TENA[1] - 4} progress={lerpF(f, [pin - 8, pin], [0, 1])} />
      <OnDark>
        <RedString from={[TENA[0], TENA[1] - 4]} to={ZONE} drawStart={pin + 8} drawEnd={how - 4} sag={30} />
        <MarkerNote text="?" x={mid[0] + 26} y={mid[1] - 70} size={120} rot={8} enterFrame={how} dur={10} />
      </OnDark>
      <Pin x={ZONE[0]} y={ZONE[1]} progress={lerpF(f, [how - 8, how - 2], [0, 1])} />
    </DeskStage>
  );
};

/** 4.6 "One theory says it washed down a stream into the Columbia. But the river that drains the FBI's first search area joins the Columbia downstream of Tena Bar." */
export const B46Lewis: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const washed = wordAt("4.6", "washed");
  const col = wordAt("4.6", "Columbia");
  const but = wordAt("4.6", "But");
  const river = wordAt("4.6", "river");
  const joins = wordAt("4.6", "joins");
  const down = wordAt("4.6", "downstream");
  const theoryFade = 1 - 0.65 * ramp(f, but, 14);
  const cam = camAt(
    [
      [0, { x: 920, y: 500, scale: 1.17 }],
      [but, { x: 900, y: 505, scale: 1.2 }],
      [down - 6, { x: (TENA[0] + MOUTH[0]) / 2 + 40, y: (TENA[1] + MOUTH[1]) / 2 + 12, scale: 1.34 }],
      [292, { x: (TENA[0] + MOUTH[0]) / 2 + 40, y: (TENA[1] + MOUTH[1]) / 2 + 18, scale: 1.38 }],
    ],
    f,
  );
  return (
    <DeskStage
      cam={cam}
      overlay={
        <>
          {Approx}
          <TypedTag text="ONE THEORY" x={400} y={250} size={44} rot={-2} dot enterFrame={wordAt("4.6", "theory") - 8} typeFrames={10} />
          <TypedTag text="JOINS BELOW TENA BAR" x={480} y={370} size={44} rot={1.5} dot enterFrame={down - 14} typeFrames={14} />
        </>
      }
    >
      <SearchMap lewis={ramp(f, river, joins + 8 - river, Easing.inOut(Easing.sin))} />
      <Pin x={TENA[0]} y={TENA[1] - 4} />
      <OnDark>
        <div style={{ position: "absolute", inset: 0, opacity: theoryFade }}>
          <MarkerArrow from={[ZONE[0] + 60, ZONE[1] + 10]} to={[TENA[0] + 30, TENA[1] - 26]} bend={-0.3} dashed progress={lerpF(f, [washed, col], [0, 1])} strokeWidth={7} w={1920} h={1080} />
        </div>
        <MarkerCircle x={MOUTH[0] - 6} y={MOUTH[1] + 4} rx={56} ry={44} rot={-8} progress={ramp(f, joins + 6, 16)} strokeWidth={7} />
      </OnDark>
    </DeskStage>
  );
};

/** 4.7 "Some researchers point to river dredging in the 1970s, which piled sand onto the bar. Others think someone buried the money there." */
export const B47Theories: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const others = wordAt("4.7", "Others");
  const buried = wordEnd("4.7", "buried");
  const camA = camAt(
    [
      [0, { x: 1080, y: 560, scale: 1.18 }],
      [others, { x: 900, y: 600, scale: 1.3 }],
    ],
    f,
  );
  const camB = camAt(
    [
      [others - 6, { x: 700, y: 600, scale: 1.3 }],
      [263, { x: 640, y: 680, scale: 1.45 }],
    ],
    f,
  );
  const a = (
    <PrintStage
      cam={camA}
      overlay={
        <>
          <TypedTag text="THEORY" x={300} y={140} size={48} rot={-2} dot enterFrame={-20} />
          <TypedTag text="RIVER DREDGING · 1970s" x={1360} y={930} size={44} rot={1.5} dot enterFrame={wordAt("4.7", "dredging")} typeFrames={16} />
        </>
      }
    >
      <ColumbiaRiverbank dredge drift={driftAt(f, 0.6)} />
    </PrintStage>
  );
  const b = (
    <PrintStage
      cam={camB}
      overlay={
        <>
          <TypedTag text="THEORY" x={1580} y={140} size={48} rot={2} dot enterFrame={others - 6} typeFrames={8} />
          <TypedTag text="SOMEONE BURIED IT?" x={1400} y={930} size={44} rot={-1.5} dot enterFrame={buried} typeFrames={14} />
        </>
      }
    >
      <ColumbiaRiverbank digger drift={driftAt(f, 0.4)} />
    </PrintStage>
  );
  return <Dissolve f={f} at={others - 6} len={12} a={a} b={b} />;
};

/** Serial list with an empty tick box on every line. */
const UntickedList: React.FC<{ x: number; y: number; rot: number; seed: number; title: string }> = ({ x, y, rot, seed, title }) => {
  const w = 560;
  const h = 760;
  const rows = Math.floor((h - 110) / 34);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `rotate(${rot}deg)` }}>
      <SerialSheet x={0} y={0} w={w} h={h} title={title} seed={seed} />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} style={{ position: "absolute", left: w - 62, top: 92 + i * 34, width: 22, height: 22, border: "2.5px solid #121417", opacity: 0.7 }} />
      ))}
    </div>
  );
};

/** 4.8 "Even studies of microscopic algae on the bills haven't settled it. And the rest of the money, more than 190,000 dollars, has never surfaced. Not one bill." */
export const B48Unproven: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const settled = wordAt("4.8", "settled");
  const and = wordAt("4.8", "And");
  const never = wordAt("4.8", "never");
  const land = wordEnd("4.8", "surfaced.") + 2;
  const a = (
    <AbsoluteFill style={{ background: "#07090b" }}>
      <AbsoluteFill style={{ transform: `scale(${lerpF(f, [0, and], [1.0, 1.08])})` }}>
        <ScopeView mode="diatoms" focus={ramp(f, 0, 30)} drift={driftAt(f, 0.4)} open={ramp(f, -10, 20)} />
      </AbsoluteFill>
      <TypedTag text="ALGAE (DIATOMS) ON THE BILLS" x={560} y={110} size={38} rot={-2} dot enterFrame={wordAt("4.8", "algae") - 2} typeFrames={18} />
      <TypedTag text="NOT SETTLED" x={1520} y={960} size={44} rot={1.5} dot enterFrame={settled + 6} typeFrames={10} />
      <TypedTag text="ILLUSTRATIVE" x={1650} y={110} size={28} rot={2} enterFrame={-20} />
    </AbsoluteFill>
  );
  const cam = camAt(
    [
      [and - 6, { x: 960, y: 520, scale: 1.18 }],
      [land - 14, { x: 960, y: 560, scale: 1.0 }],
      [351, { x: 970, y: 560, scale: 1.03 }],
    ],
    f,
  );
  const b = (
    <DeskStage cam={cam} overlay={<TypedTag text="$190,000+ · NEVER SURFACED" x={960} y={110} size={46} rot={-1.5} dot enterFrame={never} typeFrames={16} />}>
      <UntickedList x={240} y={200} rot={-4} seed={7} title="SERIAL LIST · $20 · 1/3" />
      <UntickedList x={680} y={180} rot={1} seed={8} title="SERIAL LIST · $20 · 2/3" />
      <UntickedList x={1120} y={210} rot={4} seed={9} title="SERIAL LIST · $20 · 3/3" />
      <Stamp text="UNPROVEN" x={960} y={720} rot={-8} size={170} landFrame={land} />
    </DeskStage>
  );
  return <Dissolve f={f} at={and - 6} len={12} a={a} b={b} />;
};
