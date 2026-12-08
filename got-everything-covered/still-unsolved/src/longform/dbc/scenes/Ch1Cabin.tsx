import React from "react";
import { Easing, useCurrentFrame } from "remotion";
import { MarkerCircle } from "../../../kit/marks";
import { Briefcase } from "../../figures/objects";
import { Blur, D0, D2, D5, FigSvg, useIds } from "../../figures/common";
import { ATTENDANT_POSES, CabinAisle, CooperSilhouette } from "../../figures/people";
import { EvidencePrint, MarkerNote } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { BoardString, CaseBoard, EX, EX_PIN, NoteExhibit, PinHeads, TicketExhibit } from "../parts/board";
import { CabinPlan, lerpSkeleton, planRowX, PLAN_CY, Silhouette } from "../parts/places";
import { camAt, DeskStage, driftAt, PrintStage, ramp } from "../parts/stage";

/**
 * Chapter 1, the cabin: 1.4 the seat plan and the red ring on row 18, then the detail print (glass,
 * smoke); 1.5 the folded note passes across the aisle and drops unread into her handbag; 1.6 the note
 * comes back out, unfolds and is pinned on the board beside the ticket after "bomb"; 1.7 the briefcase
 * opens a crack: wires and cylinders, and a marker "REAL?".
 */

/** 1.4's plan print (world px) and where row 18 lands on it. */
const PLAN = { x: 100, y: 120, w: 1100, h: 640 };
const planScale = Math.max((PLAN.w - 52) / 1100, (PLAN.h - 26 - 68) / 620);
const planCropY = (620 * planScale - (PLAN.h - 26 - 68)) / 2;
const ROW18 = { x: PLAN.x + 26 + planRowX(18) * planScale, y: PLAN.y + 26 - planCropY + PLAN_CY * planScale };
const SEAT = { x: 1110, y: 330, w: 700, h: 600 };

/** 1.4 "He sat near the back, in row 18, lit a cigarette, and ordered a bourbon and soda." */
export const B14Row18: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const row = wordAt("1.4", "row");
  const ringAt = wordEnd("1.4", "eighteen") + 2;
  const lit = wordAt("1.4", "lit");
  const cam = camAt(
    [
      [0, { x: 760, y: 470, scale: 1.0 }],
      [row - 6, { x: ROW18.x - 80, y: ROW18.y, scale: 1.28 }],
      [ringAt + 6, { x: ROW18.x, y: ROW18.y + 10, scale: 1.45 }],
      [lit + 30, { x: SEAT.x + SEAT.w / 2 - 60, y: SEAT.y + SEAT.h / 2 - 20, scale: 1.22 }],
      [176, { x: SEAT.x + SEAT.w / 2 - 40, y: SEAT.y + SEAT.h / 2 - 30, scale: 1.3 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam}>
      <EvidencePrint {...PLAN} rot={0} enterFrame={-30} label="SEAT PLAN · SCHEMATIC" labelSize={32}>
        <CabinPlan mark={ramp(f, ringAt, 16, Easing.out(Easing.quad))} />
      </EvidencePrint>
      <EvidencePrint {...SEAT} rot={3} enterFrame={lit - 8} dur={22} from="right" label="EXHIBIT · ROW 18" labelSize={32}>
        <CooperSilhouette pose="seated" drift={driftAt(f, 0.6)} />
      </EvidencePrint>
    </DeskStage>
  );
};

/** Her arm at rest by the bag (side view, facing left like "reaching"). */
const REST = { ...ATTENDANT_POSES.reaching, armNear: [[-30, -222], [-22, -174]] as [[number, number], [number, number]] };

/** 1.5 "Soon after takeoff, he handed a flight attendant a note. She assumed it was his phone number, and slipped it into her bag unread." */
export const B15Handbag: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const id = useIds("dbc15");
  const handed = wordAt("1.5", "handed");
  const note = wordAt("1.5", "note");
  const slipped = wordAt("1.5", "slipped");
  const bagW = wordEnd("1.5", "bag");
  // her pose: rest -> reaching (takes it) -> rest (drops it in the bag)
  const reach = ramp(f, handed - 4, 22) * (1 - ramp(f, slipped - 2, 24));
  const sk = lerpSkeleton(REST, ATTENDANT_POSES.reaching, reach);
  const AX = 650;
  const AY = 580;
  const S = 1.35;
  const herHand: [number, number] = [AX + sk.armNear[1][0] * S, AY + sk.armNear[1][1] * S];
  const bag: [number, number] = [AX + sk.armFar[1][0] * S, AY + sk.armFar[1][1] * S];
  // his arm: out from behind the seat back, to her hand, then back
  const out = ramp(f, handed - 10, 26) * (1 - ramp(f, note + 14, 26));
  const meet: [number, number] = [AX + ATTENDANT_POSES.reaching.armNear[1][0] * S - 34, AY + ATTENDANT_POSES.reaching.armNear[1][1] * S + 8];
  const his: [number, number] = [150 + (meet[0] - 150) * out, 440 + (meet[1] - 440) * out];
  const handoff = note + 4;
  const inBag = ramp(f, bagW - 14, 12);
  const slip: [number, number] = f < handoff ? [his[0] + 22, his[1] - 6] : f < slipped ? [herHand[0] - 6, herHand[1] - 6] : [herHand[0] - 6 + (bag[0] - herHand[0] + 6) * inBag, herHand[1] - 6 + (bag[1] - 4 - herHand[1] + 6) * inBag];
  const cam = camAt(
    [
      [0, { x: 900, y: 520, scale: 1.0 }],
      [note + 10, { x: 880, y: 500, scale: 1.1 }],
      [246, { x: 1040, y: 600, scale: 1.2 }],
    ],
    f,
  );
  return (
    <PrintStage cam={cam}>
      <FigSvg>
        <defs>
          <Blur id={id("b")} sd={10} />
        </defs>
        <CabinAisle id={id} drift={driftAt(f, 0.3)} />
        <ellipse cx={AX} cy={AY + 4} rx={120} ry={12} fill={D0} opacity={0.6} filter={`url(#${id("b")})`} />
        {/* her handbag on the far arm, then her */}
        <g transform={`translate(${bag[0]},${bag[1]}) scale(${S})`}>
          <path d="M-12,0 Q0,-18 12,0" stroke={D0} strokeWidth={3} fill="none" />
          <path d="M-22,0 L22,0 L26,40 L-26,40 Z" fill={D0} />
        </g>
        <g transform={`translate(${AX},${AY}) scale(${S})`}>
          <Silhouette s={sk} dress={{ kind: "skirt", hat: "cap" }} />
        </g>
        {/* the slip (hidden once it is in the bag) */}
        {inBag < 1 ? (
          <g transform={`translate(${slip[0]},${slip[1]}) rotate(${-12 + 20 * inBag}) scale(${1 - 0.4 * inBag})`}>
            <rect x={-20} y={-12} width={40} height={24} fill={D5} />
            <line x1={-20} y1={0} x2={20} y2={0} stroke={D2} strokeWidth={1.5} />
          </g>
        ) : null}
        {/* his seat back, foreground left, and his sleeve reaching out from behind it */}
        {out > 0.02 ? (
          <g>
            {/* dark suit sleeve from behind the seat back, a pale shirt cuff, the hand holding the slip */}
            <line x1={110} y1={440} x2={his[0] - 14} y2={his[1] + 6} stroke={D0} strokeWidth={36} strokeLinecap="round" />
            <line x1={his[0] - 22} y1={his[1] + 8} x2={his[0] - 8} y2={his[1] + 4} stroke={D5} strokeWidth={22} opacity={0.85} />
            <ellipse cx={his[0] + 6} cy={his[1]} rx={17} ry={12} fill={D0} />
          </g>
        ) : null}
        <rect x={-60} y={250} width={250} height={420} rx={40} fill={D0} />
        <rect x={-40} y={250} width={210} height={70} rx={20} fill={D2} />
      </FigSvg>
    </PrintStage>
  );
};

/** 1.6 "He leaned over and told her to read it. It said he had a bomb in his briefcase." */
export const B16Note: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const read = wordAt("1.6", "read");
  const bombEnd = wordEnd("1.6", "bomb");
  const pinAt = bombEnd + 2;
  const enter = ramp(f, 0, 22);
  const folded = 1 - ramp(f, read - 6, 16, Easing.inOut(Easing.cubic));
  const N = EX.note;
  // "BOMB" on the note: line 1 "…BOMB IN MY" at size 54 in a 560 x 320 slip, scaled and rotated with it
  const bx = N.cx + (44 + 54 * 0.6 * 3 - 280) * N.scale;
  const by = N.cy + (160 - 75.6 + 54 * 0.7 - 160) * N.scale;
  const cam = camAt(
    [
      [0, { x: 853, y: 524, scale: 1.45 }],
      [read, { x: N.cx - 120, y: N.cy + 24, scale: 1.5 }],
      [pinAt + 6, { x: N.cx - 110, y: N.cy + 20, scale: 1.56 }],
      [pinAt + 18, { x: (EX.ticket.cx + N.cx) / 2, y: N.cy + 60, scale: 1.12 }],
      [156, { x: (EX.ticket.cx + N.cx) / 2 + 10, y: N.cy + 50, scale: 1.16 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} lamp={0.95}>
      {/* the title slip would sit cut at the frame edge during the push; it fades up as the board pulls back */}
      <CaseBoard titleOpacity={ramp(f, pinAt + 8, 10)}>
        <TicketExhibit />
        <NoteExhibit enter={enter} folded={folded} pin={ramp(f, pinAt - 6, 6)} />
        <MarkerCircle x={bx + 62} y={by + 2} rx={82} ry={40} rot={-4} progress={ramp(f, pinAt + 2, 12)} strokeWidth={6} />
        <BoardString from={EX_PIN.ticket} to={EX_PIN.note} p={ramp(f, pinAt + 10, 24)} />
        {f >= pinAt + 34 ? <PinHeads at={[EX_PIN.ticket, EX_PIN.note]} /> : null}
      </CaseBoard>
    </DeskStage>
  );
};

/** 1.7's print. */
const CASE = { x: 250, y: 110, w: 1420, h: 860 };

/** 1.7 "He opened the case just enough for her to see inside: wires, and what looked like sticks of dynamite. No one ever learned if it was real." */
export const B17Briefcase: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const opened = wordAt("1.7", "opened");
  const inside = wordAt("1.7", "inside");
  const dyn = wordAt("1.7", "dynamite");
  const noteAt = Math.floor(275 * 0.85) + 3;
  const open = 0.3 * ramp(f, opened, 40, Easing.out(Easing.cubic));
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 0.97 }],
      [inside, { x: 960, y: 520, scale: 1.22 }],
      [dyn + 10, { x: 975, y: 500, scale: 1.38 }],
      [noteAt - 6, { x: 1040, y: 440, scale: 1.26 }],
      [275, { x: 1050, y: 430, scale: 1.28 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam}>
      <EvidencePrint {...CASE} rot={-1} enterFrame={-40} label="EXHIBIT · THE BRIEFCASE" labelSize={34}>
        <Briefcase open={open} wires drift={driftAt(f, 0.3)} />
      </EvidencePrint>
      <MarkerNote text="REAL?" x={1180} y={170} size={130} rot={-7} enterFrame={noteAt} dur={14} onDark />
    </DeskStage>
  );
};
