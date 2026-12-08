import React from "react";
import { useCurrentFrame } from "remotion";
import { CashBundle } from "../../figures/objects";
import { ColumbiaRiverbank } from "../../figures/places";
import { EvidencePrint, Stamp, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { camAt, DeskStage, driftAt, lerpF, PrintStage, ramp } from "../parts/stage";
import { SerialSheet } from "../parts/places2";
import { RedTick } from "../parts/places3";
import { OnDark } from "../parts/shots";

/**
 * Chapter 4, the find: 4.1 Tena Bar under a grey February sky; 4.2 the boy (a small figure from behind,
 * no face) smoothing the sand until his hands hit the bundles; 4.3 the three rotted bundles, close;
 * 4.4 the serial list beside a recovered bill, a red tick, MATCH stamped after "matched".
 */

/** 4.1 "In February 1980, a family picnicked on the Columbia River, at a sandy beach called Tena Bar." */
export const B41TenaBar: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const columbia = wordAt("4.1", "Columbia");
  const cam = camAt(
    [
      [0, { x: 860, y: 500, scale: 1.06 }],
      [212, { x: 1080, y: 600, scale: 1.2 }],
    ],
    f,
  );
  return (
    <PrintStage
      cam={cam}
      overlay={
        <>
          <TypedTag text="FEB 1980" x={330} y={140} size={46} rot={-2} dot enterFrame={wordAt("4.1", "February")} typeFrames={10} />
          <TypedTag text="TENA BAR · COLUMBIA RIVER" x={1330} y={940} size={44} rot={1.5} dot enterFrame={columbia + 10} typeFrames={14} />
        </>
      }
    >
      <ColumbiaRiverbank drift={driftAt(f, 0.5)} />
    </PrintStage>
  );
};

/** 4.2 "Their eight-year-old son was smoothing out the sand, when his hands hit something." */
export const B42Boy: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const smooth = wordAt("4.2", "smoothing");
  const hit = wordAt("4.2", "hit");
  const dig = 0.08 + 0.42 * ramp(f, smooth, hit + 4 - smooth) + 0.3 * ramp(f, hit + 4, 26);
  const cam = camAt(
    [
      [0, { x: 1000, y: 560, scale: 1.05 }],
      [hit, { x: 1120, y: 760, scale: 1.32 }],
      [144, { x: 1110, y: 800, scale: 1.45 }],
    ],
    f,
  );
  return (
    <PrintStage cam={cam}>
      <ColumbiaRiverbank child dig={dig} drift={driftAt(f, 0.5, 0.5)} />
    </PrintStage>
  );
};

/** 4.3 "Three bundles of twenty-dollar bills, rotted and crumbling. About 5,800 dollars." */
export const B43Bundles: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const about = wordAt("4.3", "About");
  const rotted = wordAt("4.3", "rotted");
  const cam = camAt(
    [
      [0, { x: 900, y: 520, scale: 1.04 }],
      [199, { x: 1010, y: 580, scale: 1.2 }],
    ],
    f,
  );
  return (
    <PrintStage cam={cam} overlay={<TypedTag text="3 BUNDLES · ABOUT $5,800" x={1320} y={130} size={46} rot={1.5} dot enterFrame={about - 4} typeFrames={14} />}>
      <CashBundle rotted={0.72 + 0.28 * ramp(f, rotted, 50)} count={3} ground="sand" drift={driftAt(f, 0.4)} />
    </PrintStage>
  );
};

const SHEET = { x: 170, y: 150, w: 600, h: 780, rot: -2 };
/** 4.4 "The FBI checked the serial numbers against the list. They matched. It was the ransom." */
export const B44Match: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const list = wordEnd("4.4", "list.");
  const land = wordEnd("4.4", "matched.") + 2;
  const cam = camAt(
    [
      [0, { x: 960, y: 520, scale: 1.05 }],
      [list - 10, { x: 900, y: 540, scale: 1.1 }],
      [land - 12, { x: 960, y: 540, scale: 1.0 }],
      [181, { x: 980, y: 540, scale: 1.05 }],
    ],
    f,
  );
  // the tick sits on row 7 of the list, right of its redaction bar
  const row = 6;
  const tick: [number, number] = [SHEET.x + SHEET.w - 70, SHEET.y + 90 + row * 34 + 24];
  return (
    <DeskStage cam={cam}>
      <SerialSheet x={SHEET.x} y={SHEET.y} w={SHEET.w} h={SHEET.h} rot={SHEET.rot} title="SERIAL LIST · $20 · FBI" seed={4} />
      <EvidencePrint x={940} y={200} w={820} h={560} rot={2} enterFrame={-40} label="TENA BAR · 1980 · ONE $20 BILL" labelSize={32}>
        <CashBundle rotted={1} count={1} ground="desk" scale={1.3} drift={driftAt(f, 0.3)} />
      </EvidencePrint>
      <OnDark>
        <RedTick x={tick[0]} y={tick[1]} size={44} p={lerpF(f, [list, list + 10], [0, 1])} />
      </OnDark>
      <Stamp text="MATCH" x={500} y={800} rot={-9} size={150} landFrame={land} />
    </DeskStage>
  );
};
