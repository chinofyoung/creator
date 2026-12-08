import React from "react";
import { useCurrentFrame } from "remotion";
import { Folder, TabLabel } from "../../../kit/paper";
import { Boeing727 } from "../../figures/aircraft";
import { ColumbiaRiverbank } from "../../figures/places";
import { boardAnchor } from "../../kit/Board";
import { EvidencePrint, MarkerNote, RedString, Stamp, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { camAt, DeskStage, driftAt, ramp } from "../parts/stage";

/**
 * Cold open, the money: C.4 a second print (the riverbank, the rotted bills) joins the 727 print in the
 * open case folder; C.5 red string ties the money back to the flight, a marker "?" goes up, the folder
 * closes and the UNSOLVED stamp lands after "who was he?". Both beats share one folder layout.
 */

/** The open case folder (world px, body top-left) and the two prints inside it (folder-body px). */
const FOLD = { x: 170, y: 190, w: 1580, h: 800 };
const PA = { x: 50, y: 70, w: 700, h: 470, rot: -3 };
const PB = { x: 790, y: 150, w: 740, h: 560, rot: 2.5 };
const pinA = boardAnchor(PA);
const pinB = boardAnchor(PB);
const toWorld = (p: [number, number]) => ({ x: FOLD.x + p[0], y: FOLD.y + p[1] });
const B_C = toWorld([PB.x + PB.w / 2, PB.y + PB.h / 2]);

const PrintA: React.FC<{ f: number; enterFrame?: number }> = ({ f, enterFrame = -200 }) => (
  <EvidencePrint {...PA} enterFrame={enterFrame} label="EXHIBIT A · FLIGHT 305" labelSize={32}>
    <Boeing727 view="side" lights rain drift={driftAt(f, 0.3, 0.9)} x={620} />
  </EvidencePrint>
);

const PrintB: React.FC<{ f: number; enterFrame?: number; dig: number }> = ({ f, enterFrame = -200, dig }) => (
  <EvidencePrint {...PB} enterFrame={enterFrame} dur={24} from="right" label="EXHIBIT B · THE RIVERBANK" labelSize={32}>
    <ColumbiaRiverbank child dig={dig} drift={driftAt(f, 0.3)} />
  </EvidencePrint>
);

const CaseFolder: React.FC<{ open: number; children?: React.ReactNode }> = ({ open, children }) => (
  <Folder x={FOLD.x} y={FOLD.y} w={FOLD.w} h={FOLD.h} rot={0} tabX={60} tabW={620} open={open} label={<TabLabel text="CASE FILE · FLIGHT 305" size={32} />}>
    {children}
  </Folder>
);

/** C.4 "Nine years later, a boy found rotting twenty-dollar bills in the sand of a riverbank. The serial numbers matched." */
export const C4Riverbank: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const found = wordAt("C.4", "found");
  const matched = wordAt("C.4", "matched");
  const dig = 0.15 + 0.85 * ramp(f, found - 4, 70);
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 0.95 }],
      [64, { x: B_C.x, y: B_C.y, scale: 1.3 }],
      [222, { x: B_C.x + 20, y: B_C.y + 10, scale: 1.42 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} overlay={<TypedTag text="1980 · SERIALS MATCH" x={960} y={112} size={46} rot={-1.5} dot enterFrame={matched} />}>
      <CaseFolder open={1}>
        <PrintA f={f} />
        <PrintB f={f} enterFrame={-10} dig={dig} />
      </CaseFolder>
    </DeskStage>
  );
};

/** C.5 "It is the only piece of the money ever found. This is the case of the man called D.B. Cooper. And the question nobody has answered: who was he?" */
export const C5Unsolved: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const s0 = 16; // pin sfx
  const s1 = 58;
  const caseW = wordAt("C.5", "case");
  const q = wordAt("C.5", "question");
  const land = wordEnd("C.5", "he?") + 2;
  const mid = toWorld([(pinA[0] + pinB[0]) / 2, (pinA[1] + pinB[1]) / 2 + 60]);
  const cam = camAt(
    [
      [0, { x: B_C.x + 20, y: B_C.y + 10, scale: 1.42 }],
      [s0, { x: B_C.x, y: B_C.y - 40, scale: 1.34 }],
      [s1 + 20, { x: mid.x, y: mid.y + 80, scale: 1.12 }],
      [caseW, { x: mid.x - 10, y: mid.y + 100, scale: 1.08 }],
      [caseW + 70, { x: 960, y: 560, scale: 0.9 }],
      [land - 30, { x: 980, y: 580, scale: 0.96 }],
      [321, { x: 1020, y: 600, scale: 1.04 }],
    ],
    f,
  );
  const open = 1 - ramp(f, q - 2, 44);
  return (
    <DeskStage cam={cam}>
      <CaseFolder open={open}>
        <PrintA f={f} />
        <PrintB f={f} dig={1} />
        <RedString from={pinB} to={pinA} drawStart={s0} drawEnd={s1} sag={70} w={FOLD.w} h={FOLD.h} />
        <MarkerNote text="?" x={(pinA[0] + pinB[0]) / 2 - 30} y={(pinA[1] + pinB[1]) / 2 + 70} size={130} rot={8} enterFrame={s1 + 6} dur={12} />
      </CaseFolder>
      <Stamp text="UNSOLVED" x={1150} y={640} rot={-9} size={150} landFrame={land} />
    </DeskStage>
  );
};
