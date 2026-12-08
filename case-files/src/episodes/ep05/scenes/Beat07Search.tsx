import React from "react";
import { DeskStage, MarkerCircle, PHOTO, Print, progressAt, Sheet, slideIn, Stamp, Typed, WashingtonSearchMap } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { BIG_PRINT, DeskBase } from "./parts/DeskBase";
import { Bright } from "./parts/Bright";
import { searchRing } from "./parts/Rings";

const MAP_PRINT = { ...BIG_PRINT, rot: 1.2 }; // image area 880 x 682 (800:620): WA_MAP_POINTS map exactly
// Slip under the print label; NO TRACE lands on its right half (paper, so the multiply ink reads).
const SLIP = { x: 110, y: 1160, w: 780, h: 200, rot: -1.4 };

/**
 * Beat 7: the southwest Washington map print slides in (paper cue). On "a huge search" the search area
 * is ringed in red marker and a slip types SEARCH AREA (typewriter cue). Just after "no trace" NO TRACE thuds
 * onto the slip (stamp cue). The rain bed carries over from beat 6 and fades out under this beat.
 * General search-area language only. Caption keyword NO TRACE.
 */
export const Beat07Search: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(7, "paper"); // 0
  const tw = sfxLocal(7, "typewriter"); // 18
  const stamp = sfxLocal(7, "stamp"); // 80, just after "no trace"
  const enter = progressAt(f, paper, 24);
  const ring = progressAt(f, tw + 6, 18);
  const slipIn = progressAt(f, tw - 10, 12);
  const type = progressAt(f, tw, 24);
  const stampP = progressAt(f, stamp - 7, 12); // impact (progress 0.6) on the cue
  const r = searchRing(MAP_PRINT);
  const sl = slideIn(slipIn, "left");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={6.1}>
      <DeskBase />
      <Print {...MAP_PRINT} enter={enter} from="right" pin={{ x: 466, y: 18 }} label="EXHIBIT F · SEARCH MAP" scene={<WashingtonSearchMap />} />
      {enter >= 1 ? (
        <Bright>
          <MarkerCircle x={r.x} y={r.y} rx={r.rx} ry={r.ry} rot={-4} progress={ring} strokeWidth={9} seed={2} />
        </Bright>
      ) : null}
      {slipIn > 0 ? (
        <Sheet {...SLIP} color={PHOTO} shadow={sl.lift} transform={sl.transform} opacity={sl.opacity}>
          <Typed text="SEARCH AREA" x={34} y={22} size={48} progress={type} />
          <Stamp x={470} y={128} text="NO TRACE" size={84} rot={-7} dropScale={1.3} progress={stampP} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
