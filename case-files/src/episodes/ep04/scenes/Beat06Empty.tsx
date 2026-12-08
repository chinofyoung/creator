import React from "react";
import { DeskStage, KeepersKitchen, PHOTO, Print, progressAt, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal, sfxLocalAll } from "../timeline";
import { BIG_PRINT, DeskBase } from "./parts/DeskBase";

const PR = { ...BIG_PRINT, rot: 1 };
const LIST = { x: 110, y: 1140, w: 640, h: 170, rot: -1.8 };
const L1 = "KEEPERS: NONE";
const L2 = "CLOCK: STOPPED";

/**
 * Beat 6: the keepers' kitchen print (bare table, one upright chair, cold range, stopped wall clock;
 * the hand position is decoration, never captioned) slides in (paper cue). A checklist slip types
 * "KEEPERS: NONE" on "empty" (first typewriter cue) and "CLOCK: STOPPED" on "the clock had stopped"
 * (second cue); the clock sfx ticks in the pause and its last tick lands on "stopped". Caption keyword EMPTY.
 */
export const Beat06Empty: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(6, "paper"); // 0
  const [tw = 9, tw2 = tw + 48] = sfxLocalAll(6, "typewriter"); // 9, 57 (on "the clock had stopped")
  const enter = progressAt(f, paper, 24);
  const listIn = progressAt(f, tw - 9, 10);
  // line 1 types over 9-29 (first typewriter cue); line 2 over 57-75 on its own cue, finishing on "stopped"
  const n1 = Math.round(progressAt(f, tw, 20) * L1.length);
  const n2 = Math.round(progressAt(f, tw2, 18) * L2.length);
  const type = (n1 + n2) / (L1.length + L2.length);
  const s = slideIn(listIn, "left");
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 860 }} seed={5.2}>
      <DeskBase />
      <Print {...PR} enter={enter} from="left" pin={{ x: 466, y: 18 }} label="EXHIBIT D · KITCHEN, 26 DEC" scene={<KeepersKitchen drift={f / d} />} />
      {listIn > 0 ? (
        <Sheet {...LIST} color={PHOTO} shadow={s.lift} transform={s.transform} opacity={s.opacity}>
          <Typed lines={[L1, L2]} x={36} y={20} size={48} lh={1.35} progress={type} />
        </Sheet>
      ) : null}
    </DeskStage>
  );
};
