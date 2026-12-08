import React from "react";
import { useCurrentFrame } from "remotion";
import { INK } from "../../../kit/inks";
import { Folder, TabLabel } from "../../../kit/paper";
import { MarkerCircle } from "../../../kit/marks";
import { StencilTitle } from "../../../kit/type";
import { ClipOnTie } from "../../figures/objects";
import { Note } from "../../figures/papers";
import { EvidencePrint, Stamp, TypedTag } from "../../kit/evidence";
import { BeatProps, wordAt, wordEnd } from "../timeline";
import { camAt, DeskStage, driftAt, lerpF, ramp, typedLines } from "../parts/stage";
import { EvidenceBox, IndictmentPage } from "../parts/places3";
import { NOTE_LINES } from "../parts/board";
import { FullBoard } from "../parts/fullboard";
import { OnDark } from "../parts/shots";

/**
 * Chapter 5, the close: 5.14 the 1976 indictment (illustrative page), UNITED STATES v. JOHN DOE, A.K.A. DAN
 * COOPER typed as it is read; 5.15 FBI · NORJAK · JULY 2016, the tie print sinks into an evidence box and the
 * lid comes down on "ended"; 5.16 the whole board, every exhibit strung in red, pulling back; 5.17 the note,
 * plainly: the bomb ringed, TOOK $200,000; 5.18 the case folder closes over the board, CASE OPEN after "alive".
 */

/** 5.14 "In 1976, before the time limit on the crime ran out, a federal grand jury indicted him anyway, as John Doe, also known as Dan Cooper." */
export const B514Indictment: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const before = wordAt("5.14", "before");
  const indicted = wordAt("5.14", "indicted");
  const john = wordAt("5.14", "John");
  const also = wordAt("5.14", "also");
  const lines = ["UNITED STATES", "      v.", "JOHN DOE,", "A.K.A. DAN COOPER"];
  const typed = typedLines(f, lines, [indicted, indicted + 12, john, also], 0.6);
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [indicted - 10, { x: 960, y: 520, scale: 1.12 }],
      [also, { x: 930, y: 440, scale: 1.32 }],
      [324, { x: 930, y: 430, scale: 1.38 }],
    ],
    f,
  );
  return (
    <DeskStage
      cam={cam}
      overlay={
        <>
          <TypedTag text="1976" x={300} y={150} size={52} rot={-2} dot enterFrame={wordAt("5.14", "nineteen")} typeFrames={8} />
          <TypedTag text="BEFORE THE TIME LIMIT RAN OUT" x={1430} y={960} size={38} rot={1.5} dot enterFrame={before} typeFrames={18} />
          <TypedTag text="ILLUSTRATIVE" x={1680} y={120} size={28} rot={2} enterFrame={-20} />
        </>
      }
    >
      <IndictmentPage x={530} y={60} rot={-1.5} lines={lines} typed={typed} />
    </DeskStage>
  );
};

/** 5.15 "Then, in July 2016, after 45 years, the FBI ended its active investigation, one of the longest and most exhaustive in its history." */
export const B515Box: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const july = wordAt("5.15", "July");
  const forty = wordAt("5.15", "forty-five");
  const fbi = wordAt("5.15", "F.B.I.");
  const ended = wordAt("5.15", "ended");
  const inv = wordAt("5.15", "investigation,");
  const sink = ramp(f, fbi - 6, ended - fbi + 10);
  const lid = ramp(f, ended + 4, 22);
  const cam = camAt(
    [
      [0, { x: 960, y: 480, scale: 1.08 }],
      [ended, { x: 960, y: 560, scale: 1.0 }],
      [330, { x: 960, y: 640, scale: 1.12 }],
    ],
    f,
  );
  return (
    <DeskStage
      cam={cam}
      overlay={
        <>
          <TypedTag text="FBI · NORJAK · JULY 2016" x={960} y={110} size={52} rot={-1.5} dot enterFrame={july} typeFrames={14} />
          <TypedTag text="AFTER 45 YEARS" x={330} y={420} size={42} rot={-2} dot enterFrame={forty} typeFrames={10} />
          <TypedTag text="ACTIVE INVESTIGATION ENDED" x={1520} y={420} size={38} rot={2} dot enterFrame={inv} typeFrames={16} />
        </>
      }
    >
      <EvidenceBox x={580} y={600} lid={lid}>
        <div style={{ position: "absolute", left: 0, top: lerpF(sink, [0, 1], [-560, 50]), width: 760, height: 480 }}>
          <EvidencePrint x={90} y={0} w={580} h={440} rot={-1.5} enterFrame={-60} label="EXHIBIT · THE TIE" labelSize={32} pin={false}>
            <ClipOnTie drift={driftAt(f, 0.3)} />
          </EvidencePrint>
        </div>
      </EvidenceBox>
    </DeskStage>
  );
};

/** 5.16 "It is still the only unsolved airline hijacking in American history." */
export const B516Board: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const cam = camAt(
    [
      [0, { x: 1100, y: 640, scale: 1.55 }],
      [149, { x: 960, y: 540, scale: 1.0 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam} lamp={0.95}>
      <FullBoard drift={driftAt(f, 0.25, 1.5)} finalStrings={ramp(f, 6, 70)} />
    </DeskStage>
  );
};

const NOTE = { cx: 960, cy: 560, scale: 1.75, rot: -2 };
/** 5.17 "Some have turned him into a folk hero. The record is plainer. He threatened a plane full of people with a bomb, and took the money." */
export const B517Record: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const record = wordAt("5.17", "record");
  const bomb = wordEnd("5.17", "bomb,") + 2;
  const took = wordAt("5.17", "took");
  // "BOMB" on line 1 ("…BOMB IN MY", size 54), as in 1.6
  const bx = NOTE.cx + (44 + 54 * 0.6 * 3 - 280) * NOTE.scale;
  const by = NOTE.cy + (160 - 75.6 + 54 * 0.7 - 160) * NOTE.scale;
  const ns = NOTE.scale / 0.76; // 1.6's ring was sized for the board note at scale 0.76
  const cam = camAt(
    [
      [0, { x: 960, y: 560, scale: 1.0 }],
      [record, { x: 940, y: 540, scale: 1.1 }],
      [bomb, { x: bx + 80, y: by + 20, scale: 1.5 }],
      [248, { x: bx + 100, y: by + 30, scale: 1.55 }],
    ],
    f,
  );
  return (
    <DeskStage
      cam={cam}
      lamp={1.05}
      overlay={
        <>
          <TypedTag text="THE RECORD" x={360} y={150} size={48} rot={-2} dot enterFrame={record} typeFrames={10} />
          <TypedTag text="AND TOOK $200,000" x={1450} y={940} size={44} rot={1.5} dot enterFrame={took} typeFrames={12} />
        </>
      }
    >
      <Note x={NOTE.cx} y={NOTE.cy} text={NOTE_LINES} scale={NOTE.scale} rot={NOTE.rot} size={54} />
      <MarkerCircle x={bx + 62 * ns - 92} y={by + 2} rx={82 * ns} ry={40 * ns} rot={-4} progress={ramp(f, bomb, 14)} strokeWidth={9} />
    </DeskStage>
  );
};

/** 5.18 "To this day, no one knows who he really was. Or whether he ever reached the ground alive." */
export const B518Close: React.FC<BeatProps> = () => {
  const f = useCurrentFrame();
  const knows = wordAt("5.18", "knows");
  const land = wordEnd("5.18", "alive.") + 2;
  const open = 1 - ramp(f, knows, 44);
  const FOLD = { x: 160, y: 150, w: 1600, h: 840 };
  const k = 0.76;
  const cam = camAt(
    [
      [0, { x: 960, y: 520, scale: 1.12 }],
      [knows + 44, { x: 960, y: 535, scale: 1.02 }],
      [246, { x: 960, y: 540, scale: 1.06 }],
    ],
    f,
  );
  return (
    <DeskStage cam={cam}>
      <Folder
        x={FOLD.x}
        y={FOLD.y}
        w={FOLD.w}
        h={FOLD.h}
        rot={-0.6}
        tabX={60}
        tabW={560}
        open={open}
        label={<TabLabel text="CASE FILE · NORJAK" size={32} />}
        cover={
          <>
            <StencilTitle lines={["D.B. COOPER"]} x={110} y={140} size={190} color={INK} progress={1} />
            <div style={{ position: "absolute", left: 110, top: 360, width: FOLD.w - 220, height: 4, background: "#b0261c", opacity: 0.8 }} />
          </>
        }
      >
        <div style={{ position: "absolute", left: (FOLD.w - 1920 * k) / 2, top: (FOLD.h - 1080 * k) / 2, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: "0 0" }}>
          <FullBoard drift={driftAt(f, 0.25, 2)} finalStrings={1} />
        </div>
      </Folder>
      <OnDark>
        <Stamp text="CASE OPEN" x={1180} y={760} rot={-8} size={170} landFrame={land} />
      </OnDark>
    </DeskStage>
  );
};
