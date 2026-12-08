import React from "react";
import { PHOTO } from "../../../kit/inks";
import { seg, slideIn, SlideFrom } from "../../../kit/anim";
import { IndexCard, Pin, Print } from "../../../kit/paper";
import { RedString as KitRedString } from "../../../kit/marks";
import { Typed } from "../../../kit/type";
import { CompositeSketch, CooperSilhouette } from "../../figures/people";
import { Note, Ticket } from "../../figures/papers";
import { BoardSurface } from "../../kit/Board";
import { LH, LW } from "../../kit/frame";

/**
 * The LF01 evidence board (one board for the whole episode, 1920 x 1080 board px = one camera world).
 * Chapter 1 fills the top row and the bottom-left; the bottom-right (x 850..1800, y 560..1000) is left
 * free for the tie, the money, the map and the sketch in later chapters.
 *
 * Exhibits are positioned at rest in board px. Each takes `enter` 0..1 (slide in and settle, pin pressed
 * at the end) plus its own content state. Strings tie pin to pin (EX_PIN) and draw with a 0..1 progress.
 * Scenes put <CaseBoard> inside a DeskStage/Camera world and add exhibits + strings as children.
 */

type Pt = [number, number];

export const BOARD_TITLE = "FLIGHT 305 · EVIDENCE";

/** Rest layout (board px). Paper props are centred; prints/cards are top-left. */
export const EX = {
  ticket: { cx: 620, cy: 330, scale: 0.8, rot: -2 },
  note: { cx: 1150, cy: 300, scale: 0.76, rot: 2.5 },
  demands: { x: 1398, y: 180, w: 412, h: 300, rot: -1.5 },
  // row 18 hangs straight under the ticket stub pin, so their string runs clear of the ticket text
  row18: { x: 116, y: 580, w: 520, h: 410, rot: 1.5 },
} as const;

/** Pin head of each exhibit at rest (board px). */
export const EX_PIN: Record<"ticket" | "note" | "demands" | "row18", Pt> = {
  // on the ticket's blank stub (left), clear of the printed header band
  ticket: [EX.ticket.cx + (75 - 380) * EX.ticket.scale, EX.ticket.cy + (44 - 165) * EX.ticket.scale],
  note: [EX.note.cx, EX.note.cy - (320 * EX.note.scale) / 2 + 16],
  demands: [EX.demands.x + EX.demands.w / 2, EX.demands.y + 16],
  row18: [EX.row18.x + EX.row18.w / 2, EX.row18.y + 16],
};

/** The bare board with its typed title slip. */
export const CaseBoard: React.FC<{ title?: string; titleTyped?: number; titleOpacity?: number; children?: React.ReactNode }> = ({ title = BOARD_TITLE, titleTyped = 1, titleOpacity = 1, children }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH }}>
    <BoardSurface w={LW} h={LH} />
    <div style={{ position: "absolute", left: 120, top: 70, padding: "10px 22px", background: PHOTO, transform: "rotate(-1.5deg)", boxShadow: "0 8px 14px rgba(0,0,0,0.55)", opacity: titleOpacity }}>
      <Typed text={title} size={34} lh={1.2} progress={titleTyped} />
    </div>
    {children}
  </div>
);

/** Slide-in wrapper for a centred paper prop (Ticket, Note) at (cx, cy). */
const SlideCentred: React.FC<{ cx: number; cy: number; enter: number; from?: SlideFrom; children: React.ReactNode }> = ({ cx, cy, enter, from = "left", children }) => {
  if (enter <= 0) return null;
  const s = slideIn(enter, from);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, transformOrigin: `${cx}px ${cy}px`, transform: s.transform, opacity: s.opacity }}>{children}</div>
  );
};

/** The ticket coupon. `typed` 0..1 over its three lines; `pin` 0..1 presses the pin. */
export const TICKET_LINES = ["NORTHWEST ORIENT · FLT 305", "PDX → SEA · $20 CASH", "PASSENGER: DAN COOPER"];
export const TicketExhibit: React.FC<{ enter?: number; typed?: number; pin?: number }> = ({ enter = 1, typed = 1, pin }) => (
  <SlideCentred cx={EX.ticket.cx} cy={EX.ticket.cy} enter={enter} from="left">
    <Ticket x={EX.ticket.cx} y={EX.ticket.cy} text={TICKET_LINES} scale={EX.ticket.scale} rot={EX.ticket.rot} typed={typed} size={30} />
    <Pin x={EX_PIN.ticket[0]} y={EX_PIN.ticket[1]} progress={pin ?? seg(enter, 0.86, 1)} />
  </SlideCentred>
);

/** The note. folded 1 -> 0 unfolds it; text is a paraphrase (FACTS: wording varies by source). */
export const NOTE_LINES = ["…BOMB IN MY", "  BRIEFCASE…"];
export const NoteExhibit: React.FC<{ enter?: number; folded?: number; pin?: number; cx?: number; cy?: number; scale?: number; rot?: number }> = ({
  enter = 1,
  folded = 0,
  pin = 1,
  cx = EX.note.cx,
  cy = EX.note.cy,
  scale = EX.note.scale,
  rot = EX.note.rot,
}) => (
  <SlideCentred cx={cx} cy={cy} enter={enter} from="bottom">
    <Note x={cx} y={cy} text={NOTE_LINES} folded={folded} scale={scale} rot={rot} size={54} />
    <Pin x={cx} y={cy - (320 * scale) / 2 + 16} progress={pin} />
  </SlideCentred>
);

/** The demands, typed on an index card. */
export const DEMAND_LINES = ["$200,000 · IN $20s", "4 PARACHUTES", "FUEL TRUCK · SEATTLE"];
export const DemandsExhibit: React.FC<{ enter?: number; typed?: number; x?: number; y?: number; w?: number; h?: number; rot?: number; size?: number }> = ({
  enter = 1,
  typed = 1,
  x = EX.demands.x,
  y = EX.demands.y,
  w = EX.demands.w,
  h = EX.demands.h,
  rot = EX.demands.rot,
  size = 30,
}) => (
  <IndexCard x={x} y={y} w={w} h={h} rot={rot} title="DEMANDS" lines={DEMAND_LINES} size={size} titleSize={34} typeProgress={typed} enter={enter} from="right" pin={{ x: w / 2, y: 16 }} />
);

/** Row 18: Cooper seated, as a pinned print. */
export const Row18Exhibit: React.FC<{ enter?: number; drift?: number; label?: number }> = ({ enter = 1, drift = 0, label }) => (
  <Print
    x={EX.row18.x}
    y={EX.row18.y}
    w={EX.row18.w}
    h={EX.row18.h}
    rot={EX.row18.rot}
    enter={enter}
    from="left"
    label="EXHIBIT · ROW 18"
    labelSize={32}
    labelProgress={label ?? seg(enter, 0.85, 1)}
    pin={{ x: EX.row18.w / 2, y: 16 }}
  >
    <CooperSilhouette pose="seated" drift={drift} />
  </Print>
);

/** A red string between two board points, drawn with progress p 0..1 (sags like the kit's). */
export const BoardString: React.FC<{ from: Pt; to: Pt; p: number; sag?: number }> = ({ from, to, p, sag = 34 }) =>
  p > 0 ? <KitRedString from={from} to={to} sag={sag} progress={Math.min(1, p)} w={LW} h={LH} /> : null;

/** Pin heads drawn above strings so each string runs into its pin. */
export const PinHeads: React.FC<{ at: Pt[] }> = ({ at }) => (
  <>
    {at.map(([x, y], i) => (
      <Pin key={i} x={x} y={y} />
    ))}
  </>
);

// ---- Chapters 2-3 (additive): the tie and the composite sketch, in the free bottom-right area --------
// Rest layout keeps x 1560..1800 (and y 560..640 right of the sketch) free for Chapter 4's exhibits.

/** Rest layout of the Ch2/Ch3 exhibits (board px). The tie print is top-left; the sketch is centred. */
export const EX2 = {
  tie: { x: 880, y: 610, w: 360, h: 300, rot: -2 },
  sketch: { cx: 1400, cy: 800, scale: 0.6, rot: 2 },
} as const;

/** Pin heads of the Ch2/Ch3 exhibits at rest (board px). */
export const EX2_PIN: Record<"tie" | "sketch", Pt> = {
  tie: [EX2.tie.x + EX2.tie.w / 2, EX2.tie.y + 16],
  sketch: [EX2.sketch.cx, EX2.sketch.cy - (520 * EX2.sketch.scale) / 2 + 18],
};

/** 2.14: the clip-on tie, as a pinned print. `pin` 0..1 presses the pin (defaults to the end of the slide). */
export const TieExhibit: React.FC<{ enter?: number; pin?: number; label?: number; children?: React.ReactNode }> = ({ enter = 1, pin, label, children }) => (
  <>
  <Print
    x={EX2.tie.x}
    y={EX2.tie.y}
    w={EX2.tie.w}
    h={EX2.tie.h}
    rot={EX2.tie.rot}
    enter={enter}
    from="bottom"
    label="EXHIBIT · THE TIE"
    labelSize={28}
    labelProgress={label ?? seg(enter, 0.85, 1)}
    pin={pin === undefined ? { x: EX2.tie.w / 2, y: 16 } : false}
  >
    {children}
  </Print>
  {pin !== undefined && pin > 0 && enter > 0 ? <Pin x={EX2_PIN.tie[0]} y={EX2_PIN.tie[1]} progress={pin} /> : null}
  </>
);

/** 3.7: the composite sketch (an illustration, never a likeness), sliding onto the board. draw 0..1 sketches it on. */
export const SketchExhibit: React.FC<{ enter?: number; draw?: number; pin?: number }> = ({ enter = 1, draw = 1, pin }) => {
  if (enter <= 0) return null;
  const s = slideIn(enter, "right");
  const S = EX2.sketch;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: LW, height: LH, transformOrigin: `${S.cx}px ${S.cy}px`, transform: s.transform, opacity: s.opacity }}>
      <CompositeSketch x={S.cx} y={S.cy} scale={S.scale} rot={S.rot} draw={draw} label="COMPOSITE · ILLUSTRATION" />
      <Pin x={EX2_PIN.sketch[0]} y={EX2_PIN.sketch[1]} progress={pin ?? seg(enter, 0.86, 1)} />
    </div>
  );
};

// ---- Chapter 4 (additive): the Tena Bar money and the aerospace theory card -------------------------
// The money hangs in the free lower-right corner (x 1560..1800); the theory card sits in the gap between
// row 18 and the tie (x 640..880), pinned next to the tie.

export const EX4 = {
  money: { x: 1562, y: 596, w: 236, h: 230, rot: 2.5 },
  theory: { x: 644, y: 742, w: 230, h: 150, rot: -3 },
} as const;

export const EX4_PIN: Record<"money" | "theory", Pt> = {
  money: [EX4.money.x + EX4.money.w / 2, EX4.money.y + 16],
  theory: [EX4.theory.x + EX4.theory.w / 2, EX4.theory.y + 16],
};

/** 4.x: the Tena Bar bundles, as a small pinned print. */
export const MoneyExhibit: React.FC<{ enter?: number; children?: React.ReactNode }> = ({ enter = 1, children }) => (
  <Print
    x={EX4.money.x}
    y={EX4.money.y}
    w={EX4.money.w}
    h={EX4.money.h}
    rot={EX4.money.rot}
    enter={enter}
    from="right"
    border={16}
    label="TENA BAR 1980"
    labelSize={32}
    labelProgress={seg(enter, 0.85, 1)}
    pin={{ x: EX4.money.w / 2, y: 16 }}
  >
    {children}
  </Print>
);

/** 4.11: the theory card, THEORY / AEROSPACE? (typed 0..1). */
export const TheoryExhibit: React.FC<{ enter?: number; typed?: number }> = ({ enter = 1, typed = 1 }) => (
  <IndexCard
    x={EX4.theory.x}
    y={EX4.theory.y}
    w={EX4.theory.w}
    h={EX4.theory.h}
    rot={EX4.theory.rot}
    title="THEORY"
    lines={["AEROSPACE?"]}
    size={30}
    titleSize={26}
    typeProgress={typed}
    enter={enter}
    from="bottom"
    pin={{ x: EX4.theory.w / 2, y: 16 }}
  />
);
