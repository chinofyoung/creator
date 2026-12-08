import React from "react";
import { AbsoluteFill } from "remotion";
import { MANILA } from "../kit/inks";
import { TITLE, TYPE } from "../kit/fonts";
import { AirstairForest, JetNightStairs, MoneyParachutes, RiverbankBills, TicketStub, WashingtonSearchMap } from "../kit/scenes";
import { Board, BoardPin, BoardString, boardAnchor } from "./kit/Board";
import { Camera } from "./kit/Camera";
import { ChapterCard } from "./kit/ChapterCard";
import { DeskSurface, DeskWide } from "./kit/DeskWide";
import { EvidencePrint, MarkerNote, RedString, Stamp, TypedTag } from "./kit/evidence";
import { LH, LW, SAFE } from "./kit/frame";
import { LongformEndCard } from "./kit/LongformEndCard";
import { LongformTitle } from "./kit/LongformTitle";
import { PlainCard } from "./kit/PlainCard";

const SETTLED = -240; // enterFrame far enough back that every entrance has finished at frame 0

/** Sample board: one exhibit per chapter stage (sample labels only, not episode copy). */
export const DEMO_PINS: BoardPin[] = [
  { id: "a", stage: 0, x: 150, y: 140, w: 440, h: 390, rot: -3, label: "EXHIBIT A · TICKET", labelSize: 32, content: <TicketStub /> },
  { id: "b", stage: 1, kind: "card", x: 720, y: 120, w: 500, h: 300, rot: 2, title: "EXHIBIT B · THE NOTE", lines: ["SAMPLE TYPED LINE", "ON THE BLUE RULES"], cardSize: 36 },
  { id: "c", stage: 2, x: 1330, y: 150, w: 450, h: 390, rot: 3, label: "EXHIBIT C · MONEY", labelSize: 32, content: <MoneyParachutes /> },
  { id: "d", stage: 3, x: 170, y: 600, w: 520, h: 400, rot: 2, label: "EXHIBIT D · THE MAP", labelSize: 32, content: <WashingtonSearchMap /> },
  { id: "e", stage: 4, kind: "card", x: 820, y: 600, w: 440, h: 280, rot: -2, title: "EXHIBIT E · THE TIE", lines: ["SAMPLE CARD"], cardSize: 36 },
  { id: "f", stage: 5, x: 1350, y: 610, w: 440, h: 380, rot: -2, label: "EXHIBIT F · JET", labelSize: 32, content: <JetNightStairs /> },
];
export const DEMO_STRINGS: BoardString[] = [
  { from: "a", to: "b", stage: 1 },
  { from: "b", to: "c", stage: 2 },
  { from: "a", to: "d", stage: 3 },
  { from: "d", to: "e", stage: 4 },
  { from: "e", to: "f", stage: 5 },
  { from: "c", to: "f", stage: 5 },
];

const BoardScene: React.FC<{ stage: number; reveal?: number; children?: React.ReactNode }> = ({ stage, reveal = 1, children }) => (
  <DeskWide surface={false} lamp={0.9}>
    <Board pins={DEMO_PINS} strings={DEMO_STRINGS} stage={stage} reveal={reveal} title="CASE 1971-11 · EVIDENCE">
      {children}
    </Board>
  </DeskWide>
);

const P1 = { x: 230, y: 190, w: 760, h: 600, rot: -2 };
const P2 = { x: 1130, y: 380, w: 560, h: 450, rot: 3 };

/** Desk pieces: EvidencePrint (pin + clip), RedString, TypedTag, Stamp, MarkerNote. */
const DeskPieces: React.FC = () => (
  <DeskWide>
    <EvidencePrint {...P1} enterFrame={SETTLED} from="left" label="EXHIBIT · THE AFT STAIRS">
      <AirstairForest />
    </EvidencePrint>
    <EvidencePrint {...P2} enterFrame={SETTLED} label="EXHIBIT · TENA BAR" clip>
      <RiverbankBills />
    </EvidencePrint>
    <RedString from={boardAnchor(P1)} to={[P2.x + 90, P2.y + 60]} drawStart={SETTLED} drawEnd={SETTLED + 18} />
    <TypedTag text="PORTLAND, OREGON · 1971" x={1400} y={190} dot enterFrame={SETTLED} />
    <Stamp text="UNPROVEN" x={1420} y={640} rot={-9} landFrame={SETTLED} />
    <MarkerNote text="why here?" x={300} y={860} size={84} rot={-6} enterFrame={SETTLED} onDark />
  </DeskWide>
);

const camFrom = { x: 960, y: 540, scale: 1 };
const camTo = { x: 440, y: 800, scale: 1.9 };
/** Camera demo over the full board. `done` shifts the move into the past so frame 0 shows the end pose. */
const CameraDemo: React.FC<{ done: boolean }> = ({ done }) => (
  <DeskWide surface={false} lamp={0.9}>
    <Camera from={camFrom} to={camTo} start={done ? -90 : 0} end={done ? 0 : 90}>
      <DeskSurface />
      <Board pins={DEMO_PINS} strings={DEMO_STRINGS} stage={5} title="CASE 1971-11 · EVIDENCE" />
    </Camera>
  </DeskWide>
);

/** Title-safe guide (x 96-1824, y 54-1026) drawn as a dashed box. */
const SafeBox: React.FC = () => (
  <svg width={LW} height={LH} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
    <rect x={SAFE.x0} y={SAFE.y0} width={SAFE.x1 - SAFE.x0} height={SAFE.y1 - SAFE.y0} fill="none" stroke="#00b3ff" strokeWidth={3} strokeDasharray="18 12" />
  </svg>
);

export type KitPiece =
  | "title"
  | "chapter"
  | "chapterLong"
  | "end"
  | "plain"
  | "desk"
  | "board2"
  | "board5"
  | "camFrom"
  | "camTo"
  | "titleMid"
  | "chapterMid";

const piece = (p: KitPiece, at?: number): React.ReactNode => {
  const ef = at !== undefined ? -at : SETTLED;
  switch (p) {
    case "title":
    case "titleMid":
      return (
        <LongformTitle
          title="The Man Who Jumped"
          subtitle="D.B. Cooper · Northwest Flight 305"
          tab="Case No. 1971-11 · D.B. Cooper"
          enterFrame={p === "titleMid" && at === undefined ? -40 : ef}
        />
      );
    case "chapter":
    case "chapterMid":
      return <ChapterCard number="Chapter 2" title="The Ransom" enterFrame={p === "chapterMid" && at === undefined ? -20 : ef} />;
    case "chapterLong":
      return <ChapterCard number="Chapter 4" title="The Search in the Rain" enterFrame={ef} />;
    case "end":
      return <LongformEndCard enterFrame={ef} />;
    case "plain":
      return <PlainCard lines={["A plain typed card for the sober beats.", "Sample text only."]} enterFrame={ef} />;
    case "desk":
      return <DeskPieces />;
    case "board2":
      return <BoardScene stage={2} />;
    case "board5":
      return <BoardScene stage={5} />;
    case "camFrom":
      return <CameraDemo done={false} />;
    case "camTo":
      return <CameraDemo done />;
  }
};

const LABELS: Record<KitPiece, string> = {
  title: "LongformTitle",
  chapter: "ChapterCard",
  chapterLong: "ChapterCard (2-line)",
  end: "LongformEndCard",
  plain: "PlainCard",
  desk: "Print · Tag · Stamp · Note",
  board2: "Board (stage 2)",
  board5: "Board (stage 5)",
  camFrom: "Camera: from (f0)",
  camTo: "Camera: to (f90, 1.9x)",
  titleMid: "LongformTitle @ f40",
  chapterMid: "ChapterCard @ f20",
};

const ORDER: KitPiece[] = ["title", "chapter", "chapterLong", "end", "plain", "desk", "board2", "board5", "camFrom", "camTo", "titleMid", "chapterMid"];
const S = 0.2;
const CW = LW * S;
const CH = LH * S;
const GAP = 36;
const X0 = (LW - (4 * CW + 3 * GAP)) / 2;

/**
 * Contact sheet of the widescreen noir kit. With `solo`, renders that one piece full size
 * (`at` = local frame since its entrance, default settled; `guides` adds the title-safe box).
 */
export const KitSheetWide: React.FC<{ solo?: KitPiece; at?: number; guides?: boolean }> = ({ solo, at, guides }) => {
  if (solo) {
    return (
      <AbsoluteFill>
        {piece(solo, at)}
        {guides && <SafeBox />}
      </AbsoluteFill>
    );
  }
  return (
    <DeskWide lamp={0.7} grain={0.12}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 46,
          width: LW,
          textAlign: "center",
          fontFamily: TITLE,
          fontWeight: 800,
          fontSize: 78,
          letterSpacing: 4,
          color: MANILA,
          textShadow: "0 6px 24px rgba(0,0,0,0.7)",
        }}
      >
        STILL UNSOLVED · LONGFORM KIT 16:9
      </div>
      {ORDER.map((p, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const x = X0 + col * (CW + GAP);
        const y = 170 + row * (CH + 70);
        return (
          <div key={p} style={{ position: "absolute", left: x, top: y }}>
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: CW,
                height: CH,
                overflow: "hidden",
                outline: `3px solid ${MANILA}`,
                boxShadow: "0 14px 24px rgba(0,0,0,0.7)",
              }}
            >
              <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, transform: `scale(${S})`, transformOrigin: "0 0" }}>{piece(p)}</div>
            </div>
            <div style={{ position: "absolute", top: CH + 14, left: 0, width: CW, textAlign: "center", fontFamily: TYPE, fontSize: 22, color: MANILA, opacity: 0.85 }}>
              {LABELS[p]}
            </div>
          </div>
        );
      })}
    </DeskWide>
  );
};
