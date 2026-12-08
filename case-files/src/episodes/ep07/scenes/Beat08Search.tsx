import React from "react";
import { DeskStage, PHOTO, Print, progressAt, RadioSet, RED, SearchPlaneSea, Sheet, slideIn, Stamp, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { LastSlip } from "./parts/LastSlip";
import { RADIO_LABEL, RADIO_PRINT, SEARCH_LABEL, SEARCH_PRINT } from "./parts/Prints";
import { MessageSlip } from "./Beat06Message";

// Search tag panel below the print's exhibit label: with the print it covers both log slips once in
// (they stop rendering then). The slips draw under the print, so the label stays on top.
const PANEL = { x: 80, y: 1088, w: 860, h: 290, rot: -0.6 };
// NO TRACE on the empty sea of the print. Drop at 1.3x stays well clear of x 950 (checked on stills).
const STAMP = { x: 520, y: 860 };

/**
 * Beat 8: the search seaplane print (a floatplane over empty ocean) slides in over the dimmed radio
 * print (paper cue). A tag panel slides up over the log slips and types "SEARCH ENDS / 19 JUL 1937"
 * (typewriter cue) under "searched for over two weeks". Just after "They found nothing." NO TRACE
 * lands on the empty sea (stamp cue, local 136; impact on the cue, ~12 f of dwell). Ocean bed.
 */
export const Beat08Search: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(8, "paper"); // 0
  const tw = sfxLocal(8, "typewriter", 0, 15); // 15
  const stamp = sfxLocal(8, "stamp", 0, 136); // 136 = "nothing." end + 2
  const enter = progressAt(f, paper, 22);
  const panelIn = progressAt(f, tw - 8, 12);
  const p = slideIn(panelIn, "bottom", 460);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={8.7}>
      <DeskBase />
      {enter < 1 ? <Print {...RADIO_PRINT} pin={{ x: 426, y: 18 }} label={RADIO_LABEL} scene={<RadioSet drift={1} dim={1} />} /> : null}
      {panelIn < 1 ? (
        <>
          <MessageSlip />
          <LastSlip />
        </>
      ) : null}
      <Print {...SEARCH_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={SEARCH_LABEL} scene={<SearchPlaneSea drift={f / d} />} />
      {panelIn > 0 ? (
        <Sheet {...PANEL} color={PHOTO} shadow={p.lift} transform={p.transform} opacity={p.opacity}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 12, background: RED, opacity: 0.8 }} />
          <Typed lines={["SEARCH ENDS", "19 JUL 1937"]} x={48} y={44} size={74} lh={1.25} progress={progressAt(f, tw + 3, 40)} caret={f < tw + 46} />
        </Sheet>
      ) : null}
      <Stamp {...STAMP} text="NO TRACE" size={100} rot={-8} dropScale={1.3} progress={progressAt(f, stamp - 7, 12)} />
    </DeskStage>
  );
};
