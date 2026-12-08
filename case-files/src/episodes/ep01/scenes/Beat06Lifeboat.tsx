import React from "react";
import { DeskStage, EMPTY_DECK_GAP, EmptyDeck, MarkerCircle, Pin, Print, progressAt, Sheet, Typed } from "../../../kit";
import { BeatProps, chunkLocal, sfxLocal } from "../timeline";
import { DeskBase, printPoint } from "./parts/DeskBase";

// image area 908 x 704 (= 800:620, so EMPTY_DECK_GAP maps exactly); label margin 72
const PRINT = { x: 46, y: 370, w: 960, h: 802, rot: -1.2, border: 26, bottom: 72 };

/**
 * Beat 6: the empty-deck print slides in (paper cue) with the davits and the rail gap. On "lifeboat"
 * the red marker circles the gap. On "And so were all ten people" a slip, "ALL 10 · GONE", is pinned
 * below the print (pin cue). Sea bed under this beat.
 */
export const Beat06Lifeboat: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(6, "paper"); // 0
  const pin = sfxLocal(6, "pin"); // 63
  const enter = progressAt(f, paper, 24);
  const circle = progressAt(f, Math.max(26, chunkLocal(6, 0) + 14), 18);
  const slip = progressAt(f, pin - 10, 10);
  const [gx, gy] = printPoint(PRINT, EMPTY_DECK_GAP.x, EMPTY_DECK_GAP.y);
  const gw = EMPTY_DECK_GAP.rx * (PRINT.w - 2 * PRINT.border);
  const gh = EMPTY_DECK_GAP.ry * (PRINT.h - PRINT.border - PRINT.bottom);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.0}>
      <DeskBase />
      <Print {...PRINT} enter={enter} from="right" label="EXHIBIT B · THE DAVITS" scene={<EmptyDeck drift={f / d} />} />
      <MarkerCircle x={gx} y={gy} rx={gw * 1.15} ry={gh * 1.5} rot={-5} progress={circle} strokeWidth={9} />
      {slip > 0 ? (
        <Sheet
          x={120}
          y={1196}
          w={470}
          h={116}
          rot={-3.5}
          transform={`translateY(${(1 - slip) * -50}px)`}
          opacity={Math.min(1, slip * 4)}
          shadow={1 + (1 - slip)}
        >
          <Typed text="ALL 10 · GONE" x={40} y={34} size={44} style={{ letterSpacing: 3 }} />
          <Pin x={430} y={18} size={30} progress={progressAt(f, pin - 3, 4)} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
