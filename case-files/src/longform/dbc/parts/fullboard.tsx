import React from "react";
import { ClipOnTie, CashBundle } from "../../figures/objects";
import {
  BoardString,
  CaseBoard,
  DemandsExhibit,
  EX_PIN,
  EX2_PIN,
  EX4_PIN,
  MoneyExhibit,
  NoteExhibit,
  PinHeads,
  Row18Exhibit,
  SketchExhibit,
  TheoryExhibit,
  TicketExhibit,
  TieExhibit,
} from "./board";

/**
 * The whole Flight 305 board as it stands from Chapter 4 on: the Ch1 row, the tie and the sketch, plus the
 * Tena Bar money and the aerospace theory card. `money` / `theory` 0..1 bring those in; `theoryTyped` types
 * the card; `tieString` draws tie -> theory card; `finalStrings` draws the closing strings (sketch -> money,
 * tie -> sketch) for 5.16. `drift` keeps the prints alive.
 */
export const FullBoard: React.FC<{
  drift?: number;
  money?: number;
  theory?: number;
  theoryTyped?: number;
  tieString?: number;
  finalStrings?: number;
  children?: React.ReactNode;
}> = ({ drift = 0, money = 1, theory = 1, theoryTyped = 1, tieString = 1, finalStrings = 0, children }) => (
  <CaseBoard>
    <TicketExhibit />
    <NoteExhibit />
    <DemandsExhibit />
    <Row18Exhibit drift={drift} />
    <TieExhibit>
      <ClipOnTie drift={drift} />
    </TieExhibit>
    <SketchExhibit />
    <MoneyExhibit enter={money}>
      <CashBundle rotted={1} count={3} ground="sand" scale={0.8} drift={drift} />
    </MoneyExhibit>
    <TheoryExhibit enter={theory} typed={theoryTyped} />
    <BoardString from={EX_PIN.ticket} to={EX_PIN.note} p={1} />
    <BoardString from={EX_PIN.note} to={EX_PIN.demands} p={1} />
    <BoardString from={EX_PIN.ticket} to={EX_PIN.row18} p={1} sag={20} />
    <BoardString from={EX_PIN.note} to={EX2_PIN.tie} p={1} sag={40} />
    {theory > 0 ? <BoardString from={EX2_PIN.tie} to={EX4_PIN.theory} p={tieString} sag={30} /> : null}
    <BoardString from={EX2_PIN.tie} to={EX2_PIN.sketch} p={finalStrings} sag={36} />
    {money > 0 ? <BoardString from={EX2_PIN.sketch} to={EX4_PIN.money} p={finalStrings * 1.4 - 0.4} sag={30} /> : null}
    <BoardString from={EX_PIN.demands} to={EX4_PIN.money} p={finalStrings * 1.6 - 0.6} sag={50} />
    <PinHeads at={[EX_PIN.ticket, EX_PIN.note, EX_PIN.demands, EX_PIN.row18, EX2_PIN.tie, EX2_PIN.sketch, ...(money > 0.99 ? [EX4_PIN.money] : []), ...(theory > 0.99 ? [EX4_PIN.theory] : [])]} />
    {children}
  </CaseBoard>
);
