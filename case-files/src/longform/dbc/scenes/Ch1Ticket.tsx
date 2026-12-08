import React from "react";
import { useCurrentFrame } from "remotion";
import { IndexCard } from "../../../kit/paper";
import { CooperSilhouette } from "../../figures/people";
import { EvidencePrint } from "../../kit/evidence";
import { BeatProps, wordAt } from "../timeline";
import { CaseBoard, EX, TICKET_LINES, TicketExhibit } from "../parts/board";
import { TerminalDusk } from "../parts/places";
import { camAt, DeskStage, driftAt, ramp, typedLines } from "../parts/stage";

/**
 * Chapter 1, Portland: 1.1 the terminal at dusk and the departure card; 1.2 the ticket goes up on the
 * evidence board and types its lines on their words; 1.3 the crew's description types beside a faceless
 * silhouette under an airport light.
 */

/** 1.1 "November 24th, 1971. Portland, Oregon." */
export const B11Portland: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const port = wordAt("1.1", "Portland");
  const lines = ["DEPARTURE", "WED 24 NOV 1971", "PORTLAND, OR"];
  const cam = camAt(
    [
      [0, { x: 930, y: 560, scale: 0.96 }],
      [145, { x: 1010, y: 540, scale: 1.08 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam}>
      <EvidencePrint x={200} y={180} w={960} h={660} rot={-2} enterFrame={-14} dur={22} from="left" label="EXHIBIT · PORTLAND TERMINAL" labelSize={32}>
        <TerminalDusk drift={driftAt(f, 0.4)} />
      </EvidencePrint>
      <IndexCard
        x={1150}
        y={360}
        w={600}
        h={330}
        rot={2.5}
        title={lines[0]}
        lines={lines.slice(1)}
        size={46}
        titleSize={34}
        enter={ramp(f, -12, 16)}
        from="right"
        typeProgress={typedLines(f, lines, [0, 6, port + 2])}
        pin
      />
    </DeskStage>
  );
};

/** 1.2 "A man paid cash for a one-way ticket on Northwest Orient Flight 305, a short hop to Seattle. Twenty dollars. He gave his name as Dan Cooper." */
export const B12Ticket: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const ticket = wordAt("1.2", "ticket");
  const nw = wordAt("1.2", "Northwest");
  const twenty = wordAt("1.2", "Twenty");
  const name = wordAt("1.2", "name");
  const pinAt = ticket; // pin sfx sits on "ticket"
  const enter = ramp(f, pinAt - 24, 22);
  const pin = ramp(f, pinAt - 6, 6);
  const typed = typedLines(f, TICKET_LINES, [nw, twenty - 12, name - 5], 0.5);
  const T = EX.ticket;
  const cam = camAt(
    [
      [0, { x: 760, y: 420, scale: 1.0 }],
      [pinAt + 4, { x: T.cx + 60, y: T.cy + 20, scale: 1.2 }],
      [nw + 10, { x: T.cx + 10, y: T.cy, scale: 1.62 }],
      [320, { x: T.cx + 40, y: T.cy + 30, scale: 1.72 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} lamp={0.95}>
      <CaseBoard titleTyped={ramp(f, 0, 14)}>
        <TicketExhibit enter={enter} typed={typed} pin={pin} />
      </CaseBoard>
    </DeskStage>
  );
};

/** 1.3 "The crew described a man in his mid-forties, about six feet tall, with dark hair and brown eyes. A dark suit, a thin black tie, a black briefcase." */
export const DESCRIPTION = ["MALE · MID-40s", "ABOUT 6 FT", "DARK HAIR · BROWN EYES", "DARK SUIT · THIN BLACK TIE", "BLACK BRIEFCASE"];
export const B13Description: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const title = "DESCRIPTION · CREW ACCOUNTS";
  const starts = [
    4,
    wordAt("1.3", "man"),
    wordAt("1.3", "about"),
    wordAt("1.3", "dark"),
    wordAt("1.3", "dark", 2),
    wordAt("1.3", "black", 2),
  ];
  const typed = typedLines(f, [title, ...DESCRIPTION], starts, 0.7);
  const cam = camAt(
    [
      [0, { x: 940, y: 545, scale: 0.98 }],
      [318, { x: 1000, y: 530, scale: 1.08 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam}>
      <EvidencePrint x={170} y={130} w={800} h={800} rot={-1.5} enterFrame={0} dur={20} from="left" label="AS THE CREW DESCRIBED HIM" labelSize={32}>
        <CooperSilhouette pose="standing" drift={driftAt(f, 0.4)} />
      </EvidencePrint>
      <IndexCard
        x={1050}
        y={230}
        w={740}
        h={560}
        rot={1.5}
        title={title}
        lines={DESCRIPTION}
        size={40}
        titleSize={32}
        enter={ramp(f, 0, 14)}
        from="right"
        typeProgress={typed}
        pin
      />
    </DeskStage>
  );
};
