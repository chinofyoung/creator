import React from "react";
import { DeskStage, progressAt } from "../../../kit";
import { BeatProps, sfxLocalAll } from "../timeline";
import { K4Rest } from "./Beat08Clues";
import { DeskBase } from "./parts/DeskBase";
import { ClueBoard } from "./parts/ClueBoard";
import { CARDS, TheoryCard } from "./parts/TheoryCards";

/**
 * Beat 9, the theories, presented as theories: over the resting clue board, each card slides in as its
 * phrase starts (paper cues 0/108) and is stamped UNPROVEN just after that phrase ends ("location."
 * ends 90 -> stamp cue 92; "Berlin." ends 174 -> stamp cue 176; 10 f dwell to the cut). Same stamp on
 * both: neither is favoured. Caption keyword FINAL LOCATION. Courtyard bed.
 */
export const Beat09Theories: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const papers = sfxLocalAll(9, "paper"); // 0, 108
  const stamps = sfxLocalAll(9, "stamp"); // 92, 176
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={9.3}>
      <DeskBase />
      <K4Rest />
      <ClueBoard />
      {CARDS.map((_, i) => {
        const a = papers[i] ?? [0, 108][i];
        const s = stamps[i] ?? [92, 176][i];
        return <TheoryCard key={i} i={i} enter={progressAt(f, a - 2, 20)} type={progressAt(f, a + 4, 24)} stamp={progressAt(f, s - 7, 12)} />;
      })}
    </DeskStage>
  );
};
