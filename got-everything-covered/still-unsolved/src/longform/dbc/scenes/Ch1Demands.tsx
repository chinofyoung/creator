import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { Parachute } from "../../figures/aircraft";
import { CashBundle } from "../../figures/objects";
import { mapPoint, MapSWWashington } from "../../figures/places";
import { EvidencePrint, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { BoardString, CaseBoard, DEMAND_LINES, DemandsExhibit, EX, EX_PIN, NoteExhibit, PinHeads, Row18Exhibit, TicketExhibit } from "../parts/board";
import { CockpitBack } from "../parts/places";
import { camAt, DeskStage, driftAt, lerpF, PrintStage, ramp, typedLines } from "../parts/stage";

/**
 * Chapter 1, the demands: 1.8 the demand card types one line per demand, with prints of the twenties and
 * the parachutes; 1.9 the cockpit from behind, the radio glowing, ORDER: COMPLY; 1.10 the map, the loop
 * over Puget Sound in red marker (approximate); 1.11 Cooper in row 18, then the board pulls back: ticket,
 * note, demands and row 18 strung together.
 */

const CARD = { x: 200, y: 260, w: 900, h: 440 };

/** 1.8 "Then he told her what he wanted. 200,000 dollars, in twenty-dollar bills. Four parachutes. And a fuel truck waiting in Seattle." */
export const B18Demands: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const two = wordAt("1.8", "Two");
  const four = wordAt("1.8", "Four");
  // typewriter sfx sit on "dollars", "parachutes" and "fuel"
  const starts = [6, wordAt("1.8", "dollars"), wordAt("1.8", "parachutes"), wordAt("1.8", "fuel")];
  const typed = typedLines(f, ["DEMANDS", ...DEMAND_LINES], starts, 0.6);
  const cam = camAt(
    [
      [0, { x: 680, y: 500, scale: 1.18 }],
      [two, { x: 760, y: 500, scale: 1.12 }],
      [four + 20, { x: 990, y: 540, scale: 0.98 }],
      [282, { x: 940, y: 530, scale: 1.03 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam}>
      <EvidencePrint x={1190} y={130} w={600} h={410} rot={3} enterFrame={two - 4} dur={22} from="right" label="IN $20 BILLS" labelSize={32}>
        <CashBundle rotted={0} count={3} drift={driftAt(f, 0.3)} />
      </EvidencePrint>
      <EvidencePrint x={1220} y={560} w={580} h={400} rot={-2.5} enterFrame={four - 4} dur={22} from="right" label="4 PARACHUTES" labelSize={32}>
        <Parachute packed count={4} />
      </EvidencePrint>
      <DemandsExhibit enter={ramp(f, 0, 16)} typed={typed} {...CARD} rot={-1.2} size={56} />
    </DeskStage>
  );
};

/** 1.9 "The captain radioed the ground, and word came back: cooperate." */
export const B19Cockpit: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const radioed = wordAt("1.9", "radioed");
  const word = wordAt("1.9", "word");
  const coop = wordAt("1.9", "cooperate");
  const pulse = (a: number, len: number) => lerpF(f, [a, a + 4, a + len, a + len + 10], [0, 1, 1, 0]);
  const flick = 0.85 + 0.15 * Math.sin(f / 2.3);
  const radio = Math.max(0.15, pulse(radioed - 2, 20), pulse(word, 44)) * flick;
  const cam = camAt(
    [
      [0, { x: 960, y: 540, scale: 1.0 }],
      [140, { x: 960, y: 610, scale: 1.13 }],
    ],
    f,
  );
  return (
    <PrintStage cam={cam} overlay={<TypedTag text="ORDER: COMPLY" x={960} y={150} size={50} rot={-1.5} dot enterFrame={coop} typeFrames={8} />}>
      <CockpitBack radio={radio} drift={driftAt(f, 0.5)} />
    </PrintStage>
  );
};

const MAP = { x: 170, y: 80, w: 1580, h: 920 };
const mapImg = { x: MAP.x + 26, y: MAP.y + 26, w: MAP.w - 52, h: MAP.h - 52 };
const mapS = Math.max(mapImg.w / 1100, mapImg.h / 620);
const mapPx = (p: { x: number; y: number }) => ({
  x: mapImg.x - (1100 * mapS - mapImg.w) / 2 + p.x * 1100 * mapS,
  y: mapImg.y - (620 * mapS - mapImg.h) / 2 + p.y * 620 * mapS,
});

/** 1.10 "Most of the passengers had no idea. The plane just circled, while the money and parachutes were gathered." */
export const B110Circling: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const circled = wordAt("1.10", "circled");
  const pdx = mapPx(mapPoint("portland"));
  const sea = mapPx(mapPoint("seattle"));
  const cam = camAt(
    [
      [0, { x: pdx.x + 60, y: pdx.y - 150, scale: 1.3 }],
      [circled - 14, { x: sea.x + 10, y: sea.y + 150, scale: 1.4 }],
      [197, { x: sea.x + 20, y: sea.y + 140, scale: 1.55 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} overlay={<TypedTag text="ROUTE APPROXIMATE" x={1480} y={130} size={40} rot={2} dot enterFrame={-20} />}>
      <EvidencePrint {...MAP} rot={0} enterFrame={-40}>
        <MapSWWashington focus="region" loop={ramp(f, circled - 4, 70, Easing.inOut(Easing.sin))} />
      </EvidencePrint>
    </DeskStage>
  );
};

/** 1.11 "And the man in row 18, by the crew's accounts, stayed calm. Polite, even." */
export const B111Board: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const calm = wordAt("1.11", "stayed");
  const polite = wordEnd("1.11", "Polite,");
  const R = EX.row18;
  const cam = camAt(
    [
      [0, { x: R.x + R.w / 2, y: R.y + R.h / 2 - 20, scale: 1.95 }],
      [calm - 6, { x: R.x + R.w / 2 + 10, y: R.y + R.h / 2 - 10, scale: 2.05 }],
      [150, { x: 960, y: 540, scale: 1.0 }],
      [180, { x: 960, y: 540, scale: 1.02 }],
    ],
    f,
    Easing.inOut(Easing.cubic),
  );
  return (
    <DeskStage cam={cam} lamp={0.95}>
      <CaseBoard>
        <TicketExhibit />
        <NoteExhibit />
        <DemandsExhibit />
        <Row18Exhibit drift={driftAt(f, 0.25, 1)} />
        <BoardString from={EX_PIN.ticket} to={EX_PIN.note} p={1} />
        <BoardString from={EX_PIN.note} to={EX_PIN.demands} p={ramp(f, calm + 10, 22)} />
        <BoardString from={EX_PIN.ticket} to={EX_PIN.row18} p={ramp(f, polite - 6, 22)} sag={20} />
        <PinHeads at={[EX_PIN.ticket, EX_PIN.note, EX_PIN.demands, EX_PIN.row18]} />
      </CaseBoard>
    </DeskStage>
  );
};
