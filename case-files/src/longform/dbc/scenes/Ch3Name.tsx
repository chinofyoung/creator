import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { IndexCard } from "../../../kit/paper";
import { MarkerArrow, MarkerCircle } from "../../../kit/marks";
import { Ticket } from "../../figures/papers";
import { TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt } from "../timeline";
import { BoardString, CaseBoard, DemandsExhibit, EX2, EX_PIN, EX2_PIN, NoteExhibit, PinHeads, Row18Exhibit, SketchExhibit, TICKET_LINES, TicketExhibit, TieExhibit } from "../parts/board";
import { SerialSheet, TeletypeBody, WireCopy } from "../parts/places2";
import { ClipOnTie } from "../../figures/objects";
import { Dissolve, OnDark } from "../parts/shots";
import { camAt, DeskStage, driftAt, lerpF, ramp, typedLines } from "../parts/stage";

/**
 * Chapter 3, the name: 3.5 the ticket (DAN COOPER), then the police-check card for an unrelated man,
 * COOPER, D.B. · CLEARED, and a red arrow for the mix-up as the wire picks it up; 3.6 wire copy chatters
 * out of a teletype (illustrative), the correction follows, and the wrong name is ringed in red;
 * 3.7 the composite sketch (an illustration) goes up on the board, then the serial lists fan out and
 * settle: NONE TURNED UP.
 */

const POLICE = { x: 230, y: 190, w: 760, h: 430 };
const TK = { cx: 1400, cy: 700, scale: 0.78, rot: 3 };

/** 3.5 "Meanwhile, he got a new name. Police had briefly checked out an unrelated man named D.B. Cooper, and cleared him. A reporter on deadline mixed up the names, and the wire services ran with it." */
export const B35Name: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const police = wordAt("3.5", "Police");
  const named = wordAt("3.5", "D.");
  const cleared = wordAt("3.5", "cleared");
  const reporter = wordAt("3.5", "reporter");
  const mixed = wordAt("3.5", "mixed");
  const lines = ["POLICE CHECK", "NAME: COOPER, D.B.", "UNRELATED · CLEARED"];
  const typed = typedLines(f, lines, [police + 8, named, cleared], 0.6);
  const cam = camAt(
    [
      [0, { x: TK.cx - 40, y: TK.cy - 10, scale: 1.45 }],
      [police - 4, { x: TK.cx - 120, y: TK.cy - 40, scale: 1.35 }],
      [police + 30, { x: 720, y: 440, scale: 1.25 }],
      [cleared + 10, { x: 680, y: 430, scale: 1.3 }],
      [reporter + 10, { x: 960, y: 540, scale: 1.0 }],
      [371, { x: 980, y: 550, scale: 1.03 }],
    ],
    f,
  );
  // the arrow: from the police card's name line to the ticket's passenger line
  const from: [number, number] = [POLICE.x + 560, POLICE.y + 230];
  const to: [number, number] = [TK.cx - 120, TK.cy + 40];
  return (
    <DeskStage cam={cam} overlay={<TypedTag text="ON THE WIRE: “D.B. COOPER”" x={1380} y={140} size={40} rot={1.5} dot enterFrame={wordAt("3.5", "wire") - 14} typeFrames={8} />}>
      <Ticket x={TK.cx} y={TK.cy} text={TICKET_LINES} scale={TK.scale} rot={TK.rot} size={30} />
      <IndexCard {...POLICE} rot={-1.5} title={lines[0]} lines={lines.slice(1)} size={44} titleSize={36} typeProgress={typed} enter={ramp(f, police - 4, 18)} from="left" pin={{ x: 380, y: 18 }} />
      <OnDark>
        <MarkerArrow from={from} to={to} bend={-0.2} progress={ramp(f, mixed - 2, 20)} strokeWidth={7} w={1920} h={1080} />
      </OnDark>
    </DeskStage>
  );
};

const WIRE = ["BULLETIN", "PORTLAND, ORE. --", "FBI HUNTS SKYJACKER", "NAMED AS 'D.B. COOPER'", "", "CORRECTION --", "TICKET NAME: 'DAN COOPER'"];
const WX = { x: 600, y: 60, w: 820, h: 560 };

/** 3.6 "Who made the mistake is still argued about. It was corrected the next day, but he has been D.B. Cooper ever since." */
export const B36Wire: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const corrected = wordAt("3.6", "corrected");
  const db = wordAt("3.6", "D.");
  const first = WIRE.slice(0, 4).join("").length;
  const second = WIRE.slice(4).join("").length;
  // first block chatters out at the head of the beat, the correction on "corrected" (typewriter sfx)
  const total = first + second;
  const p1 = lerpF(f, [3, 28], [0, first]);
  const p2 = lerpF(f, [corrected, corrected + 16], [0, second]);
  const typed = (p1 + p2) / total;
  const size = 40;
  const lh = size * 1.4;
  // 'D.B. COOPER' on line 4 (paper px, before the feed): x after "NAMED AS '", baseline row 3
  const cx = 56 + (10 + 5) * size * 0.6;
  const cy = 30 + 3 * lh + lh / 2;
  const cam = camAt(
    [
      [0, { x: 1000, y: 380, scale: 1.25 }],
      [corrected, { x: 1010, y: 420, scale: 1.18 }],
      [db - 4, { x: 900, y: 330, scale: 1.3 }],
      [226, { x: 900, y: 320, scale: 1.36 }],
    ],
    f,
  );
  return (
    <DeskStage
      cam={cam}
      overlay={
        <>
          <TypedTag text="WHO ERRED? STILL ARGUED" x={340} y={86} size={30} rot={-2} dot enterFrame={0} typeFrames={14} />
          <TypedTag text="ILLUSTRATIVE" x={1640} y={960} size={30} rot={2} enterFrame={-20} />
        </>
      }
    >
      <WireCopy {...WX} lines={WIRE} typed={typed} size={size}>
        <MarkerCircle x={cx} y={cy} rx={(11 * size * 0.6) / 2 + 42} ry={34} rot={-3} progress={ramp(f, db, 16)} strokeWidth={6} />
      </WireCopy>
      <TeletypeBody x={WX.x} y={WX.y + WX.h - 4} w={WX.w} />
    </DeskStage>
  );
};

/** 3.7 "Artists sketched him from the crew's memories, and the FBI sent the serial numbers to banks. Not one bill turned up." */
export const B37Sketch: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const sketched = wordAt("3.7", "sketched");
  const and = wordAt("3.7", "and");
  const serial = wordAt("3.7", "serial");
  const not = wordAt("3.7", "Not");
  const S = EX2.sketch;
  const camA = camAt(
    [
      [0, { x: S.cx - 60, y: S.cy - 70, scale: 1.75 }],
      [and + 10, { x: S.cx - 220, y: S.cy - 140, scale: 1.3 }],
    ],
    f,
  );
  const a = (
    <DeskStage cam={camA} lamp={0.95}>
      <CaseBoard>
        <TicketExhibit />
        <NoteExhibit />
        <DemandsExhibit />
        <Row18Exhibit drift={driftAt(f, 0.25, 1)} />
        <TieExhibit>
          <ClipOnTie drift={driftAt(f, 0.3)} />
        </TieExhibit>
        <BoardString from={EX_PIN.ticket} to={EX_PIN.note} p={1} />
        <BoardString from={EX_PIN.note} to={EX_PIN.demands} p={1} />
        <BoardString from={EX_PIN.ticket} to={EX_PIN.row18} p={1} sag={20} />
        <BoardString from={EX_PIN.note} to={EX2_PIN.tie} p={1} sag={40} />
        <SketchExhibit enter={ramp(f, 0, 22)} draw={ramp(f, sketched - 4, 60, Easing.inOut(Easing.sin))} />
        <PinHeads at={[EX_PIN.ticket, EX_PIN.note, EX_PIN.demands, EX_PIN.row18, EX2_PIN.tie]} />
      </CaseBoard>
    </DeskStage>
  );
  // the serial lists: stacked, fanned out on "serial", gathered again before "Not one bill"
  const fan = ramp(f, serial - 4, 18, Easing.out(Easing.cubic)) * (1 - ramp(f, not - 26, 22));
  const sheets = [
    { dx: -380, a: -11 },
    { dx: 0, a: 1 },
    { dx: 380, a: 10 },
  ];
  const camB = camAt(
    [
      [and - 8, { x: 960, y: 560, scale: 1.12 }],
      [232, { x: 960, y: 520, scale: 1.0 }],
    ],
    f,
  );
  const b = (
    <DeskStage cam={camB} overlay={<TypedTag text="NONE TURNED UP" x={960} y={140} size={50} rot={-1.5} dot enterFrame={not} typeFrames={10} />}>
      {sheets.map((s, i) => (
        <SerialSheet key={i} x={700 + s.dx * fan + (i - 1) * 14} y={250 + Math.abs(i - 1) * 30 * fan} rot={s.a * fan + (i - 1) * 2} seed={i + 1} title={`SERIAL LIST · $20 · ${i + 1}/3`} />
      ))}
    </DeskStage>
  );
  return <Dissolve f={f} at={and - 8} len={12} a={a} b={b} />;
};
