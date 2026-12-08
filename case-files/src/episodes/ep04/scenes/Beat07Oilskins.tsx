import React from "react";
import { coatCentre, CoatHooks, DeskStage, MarkerCircle, MarkerNote, PHOTO, Print, printPoint, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { BIG_PRINT, DeskBase } from "./parts/DeskBase";

const PR = { ...BIG_PRINT, rot: -1.2 };
// Image area of BIG_PRINT is exactly 800:620, so the scene's fractional anchors map 1:1.
const IMG_W = BIG_PRINT.w - 2 * BIG_PRINT.border;
const IMG_H = BIG_PRINT.h - BIG_PRINT.border - BIG_PRINT.bottom;
const COAT = coatCentre(2); // the left-behind oilskin (coats fill from the right)
const SLIP = { x: 110, y: 1152, w: 600, h: 160, rot: -1.5 };
const LINES = ["OILSKINS GONE: 2", "LEFT ON HOOK: 1"];

/**
 * Beat 7, the clue that doesn't add up. The coat-hook print slides in (paper cue): two bare hooks, one
 * oilskin still hanging on hook 2. A slip types "OILSKINS GONE: 2 / LEFT ON HOOK: 1" (typewriter cue,
 * on "two sets of oilskins were gone"). On "hanging" (pin cue) red marker circles the remaining coat
 * and a "?" is scrawled in the gap under the empty hooks. Caption keyword HANGING.
 */
export const Beat07Oilskins: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(7, "paper"); // 0
  const tw = sfxLocal(7, "typewriter", 0, 15); // 15
  const mark = sfxLocal(7, "pin", 0, 99); // 99, on "hanging"
  const enter = progressAt(f, paper, 24);
  const slipIn = progressAt(f, tw - 9, 10);
  const s = slideIn(slipIn, "left");
  const [cx, cy] = printPoint(PR, COAT.x, COAT.y);
  // the "?" sits between the two bare hooks, below their tips
  const [qx, qy] = printPoint(PR, 0.39, 0.5);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={7.4}>
      <DeskBase />
      <Print {...PR} enter={enter} from="right" pin={{ x: 466, y: 18 }} label="EXHIBIT E · OILSKINS, 26 DEC" scene={<CoatHooks coats={1} />} />
      {enter >= 1 ? (
        <>
          <MarkerCircle x={cx} y={cy} rx={COAT.rx * IMG_W + 30} ry={COAT.ry * IMG_H + 10} progress={progressAt(f, mark - 2, 14)} seed={3} />
          <MarkerNote text="?" x={qx - 40} y={qy - 80} size={130} rot={-8} progress={progressAt(f, mark + 10, 8)} />
        </>
      ) : null}
      {slipIn > 0 ? (
        <Sheet {...SLIP} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
          <Typed lines={LINES} x={36} y={18} size={44} lh={1.3} progress={progressAt(f, tw, 30)} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
