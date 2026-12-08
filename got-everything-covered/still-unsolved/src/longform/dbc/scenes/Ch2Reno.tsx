import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { Boeing727, Parachute } from "../../figures/aircraft";
import { FigSvg, useIds } from "../../figures/common";
import { CabinAisle } from "../../figures/people";
import { ClipOnTie } from "../../figures/objects";
import { EvidencePrint, Stamp, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { BoardString, CaseBoard, DemandsExhibit, EX2, EX2_PIN, EX_PIN, NoteExhibit, PinHeads, Row18Exhibit, TicketExhibit, TieExhibit } from "../parts/board";
import { Ashtray, TorchCabin } from "../parts/places2";
import { Dissolve } from "../parts/shots";
import { camAt, DeskStage, driftAt, lerpF, PrintStage, ramp } from "../parts/stage";

/**
 * Chapter 2, Reno: 2.13 the jet rolls out on a lit runway with its aft stair down, then a torch sweeps an
 * empty cabin and GONE lands after "money"; 2.14 what he left: two of the four parachutes, the cigarette
 * butts, the clip-on tie; then the tie goes up on the board beside the note and red string ties them.
 */

/** 2.13 "Late that night, the jet landed in Reno, stairs still down. The cabin was empty. Cooper was gone, and so was the money." */
export const B213Reno: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const id = useIds("dbc213");
  const reno = wordAt("2.13", "Reno,");
  const the = wordAt("2.13", "The", 2);
  const land = wordEnd("2.13", "money.") + 2;
  const camA = camAt(
    [
      [0, { x: 1100, y: 560, scale: 1.12 }],
      [the, { x: 960, y: 600, scale: 1.2 }],
    ],
    f,
  );
  const jx = lerpF(f, [0, 110], [900, 560], Easing.out(Easing.cubic));
  const a = (
    <PrintStage cam={camA} overlay={<TypedTag text="RENO, NEVADA" x={460} y={150} size={46} rot={-2} dot enterFrame={reno} typeFrames={10} />}>
      <Boeing727 view="tarmac" lights rain stairs={1} drift={driftAt(f, 0.4)} x={jx} />
    </PrintStage>
  );
  const beam = 0.5 + 0.42 * Math.sin((f - the) / 26);
  const camB = camAt(
    [
      [the - 8, { x: 960, y: 520, scale: 1.08 }],
      [297, { x: 960, y: 470, scale: 1.24 }],
    ],
    f,
  );
  const b = (
    <PrintStage cam={camB} overlay={<Stamp text="GONE" x={1300} y={720} rot={-9} size={170} landFrame={land} />}>
      <FigSvg>
        <CabinAisle id={id} drift={driftAt(f, 0.15)} />
        <TorchCabin id={id} beam={beam} on={ramp(f, the - 4, 10)} />
      </FigSvg>
    </PrintStage>
  );
  return <Dissolve f={f} at={the - 8} len={12} a={a} b={b} />;
};

/** 2.14 "He left a few things behind. Two of the four parachutes. His cigarette butts. And a black clip-on tie, with a gold tie clip. That tie would turn out to matter." */
export const B214Tie: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const two = wordAt("2.14", "Two");
  const cig = wordAt("2.14", "cigarette");
  const black = wordAt("2.14", "black");
  const that = wordAt("2.14", "That");
  const matter = wordAt("2.14", "matter."); // pin sfx
  const toBoard = that - 14;
  const camA = camAt(
    [
      [0, { x: 640, y: 470, scale: 1.25 }],
      [two + 20, { x: 720, y: 500, scale: 1.12 }],
      [cig + 16, { x: 940, y: 560, scale: 1.0 }],
      [black + 24, { x: 1000, y: 540, scale: 1.02 }],
      [toBoard + 12, { x: 1060, y: 520, scale: 1.06 }],
    ],
    f,
  );
  const a = (
    <DeskStage cam={camA} overlay={<TypedTag text="LEFT ON BOARD · RENO" x={960} y={110} size={44} rot={-1} dot enterFrame={4} typeFrames={12} />}>
      <EvidencePrint x={190} y={150} w={600} h={420} rot={-2} enterFrame={-8} from="left" label="2 OF 4 PARACHUTES" labelSize={30}>
        <Parachute packed count={2} />
      </EvidencePrint>
      <EvidencePrint x={700} y={560} w={540} h={390} rot={2} enterFrame={cig - 6} from="bottom" label="CIGARETTE BUTTS" labelSize={30}>
        <Ashtray drift={driftAt(f, 0.3)} />
      </EvidencePrint>
      <EvidencePrint x={1190} y={170} w={540} h={460} rot={-1.5} enterFrame={black - 4} from="right" label="CLIP-ON TIE · TIE CLIP" labelSize={30}>
        <ClipOnTie drift={driftAt(f, 0.3)} />
      </EvidencePrint>
    </DeskStage>
  );
  const T = EX2.tie;
  const camB = camAt(
    [
      [toBoard, { x: T.x + T.w / 2 + 40, y: T.y + T.h / 2 - 80, scale: 1.5 }],
      [toBoard + 30, { x: 960, y: 540, scale: 1.0 }],
      [332, { x: 960, y: 545, scale: 1.02 }],
    ],
    f,
  );
  const b = (
    <DeskStage cam={camB} lamp={0.95}>
      <CaseBoard>
        <TicketExhibit />
        <NoteExhibit />
        <DemandsExhibit />
        <Row18Exhibit drift={driftAt(f, 0.25, 1)} />
        <BoardString from={EX_PIN.ticket} to={EX_PIN.note} p={1} />
        <BoardString from={EX_PIN.note} to={EX_PIN.demands} p={1} />
        <BoardString from={EX_PIN.ticket} to={EX_PIN.row18} p={1} sag={20} />
        <TieExhibit enter={ramp(f, toBoard, 20)} pin={ramp(f, matter - 6, 6)}>
          <ClipOnTie drift={driftAt(f, 0.3)} />
        </TieExhibit>
        <BoardString from={EX_PIN.note} to={EX2_PIN.tie} p={ramp(f, matter + 2, 18)} sag={40} />
        <PinHeads at={[EX_PIN.ticket, EX_PIN.note, EX_PIN.demands, EX_PIN.row18, ...(f >= matter ? [EX2_PIN.tie] : [])]} />
      </CaseBoard>
    </DeskStage>
  );
  return <Dissolve f={f} at={toBoard - 6} len={10} a={a} b={b} />;
};
