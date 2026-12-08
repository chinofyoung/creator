import React from "react";
import { AtlanticRoute, BarrelGlyph, DeskStage, easeOutCubic, Print, progressAt, Sheet, Stamp, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";

// Route print: image area 828 x 642 (~1.29:1, >= 580 wide so the map tags read >= 32 px).
const ROUTE = { x: 80, y: 410, w: 880, h: 694, rot: -1.5 };

/**
 * Beat 2: the folder tab types "CASE NO. 1872-12 · MARY CELESTE" (typewriter cue), the route card
 * slides in (paper cue) and the dotted route draws New York -> Genoa; the cargo card (on the folder from
 * the start, under nothing) is stamped "1,701 BARRELS" on "cargo of alcohol" (stamp cue).
 */
export const Beat02Voyage: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const tw = sfxLocal(2, "typewriter"); // 3
  const paper = sfxLocal(2, "paper"); // 57
  const stampAt = sfxLocal(2, "stamp"); // 123
  const tab = progressAt(f, tw, 40);
  const route = progressAt(f, paper - 4, 28);
  const draw = easeOutCubic(progressAt(f, paper + 20, 44));
  const stamp = progressAt(f, stampAt - 7, 12);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 900 }} seed={1.3}>
      <DeskBase tab={tab} />
      <Print {...ROUTE} enter={route} from="right" pin={{ x: 440, y: 18 }} scene={<AtlanticRoute progress={draw} />} />
      {/* cargo card: barrel glyph, typed CARGO line, stamped count */}
      {/* already resting on the folder when the beat opens, so the folder never reads empty */}
      <Sheet x={500} y={1070} w={400} h={250} rot={3}>
          <div style={{ position: "absolute", left: 34, top: 40 }}>
            <BarrelGlyph w={110} h={134} />
          </div>
          <Typed lines={["CARGO:", "ALCOHOL"]} x={170} y={50} size={36} lh={1.3} />
          <Stamp x={230} y={190} rot={-7} text="1,701 BARRELS" size={52} progress={stamp} />
      </Sheet>
    </DeskStage>
  );
};
