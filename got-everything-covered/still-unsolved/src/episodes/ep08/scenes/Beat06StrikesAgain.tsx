import React from "react";
import { BlankFigureTv, DeskStage, LivingRoomTv, PHOTO, Pin, Print, printPoint, progressAt, RedString, Sheet, slideIn, SwitchRack, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { FIGURE_SMALL, FIGURE_PIN, LIVING_LABEL, LIVING_PRINT, LIVING_TV, RACK_LABEL, RACK_PRINT } from "./parts/Prints";

// "WTTW · ABOUT 11 PM" slip left of the small print (18 chars ~ 423 px at 42 px). Right edge 620,
// clear of the small print (its rotated left edge is at ~643).
const TAG = { x: 128, y: 1170, w: 492, h: 100, rot: -2 };

/**
 * Beat 6: the living-room print (an armchair from behind facing a set glowing with snow) slides in
 * over the resting rack print (paper cue), and the beat 4 blank-figure print slides in small at lower
 * right: the first hijacked TV. From "it struck again" red string runs from the small print's top border up
 * to the living-room set and is pinned (pin cue, 51). On "W T T W" the tag slip types "WTTW · ABOUT 11 PM"
 * (typewriter cue, 87). No programme imagery on the set: snow only. TV static bed under this beat.
 */
export const Beat06StrikesAgain: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(6, "paper"); // 0
  const pin = sfxLocal(6, "pin", 0, 51); // 51, "it struck again"
  const tw = sfxLocal(6, "typewriter", 0, 87); // 87, on "W T T W"
  const enter = progressAt(f, paper, 24);
  const smallIn = progressAt(f, paper + 6, 18);
  const tagIn = progressAt(f, tw - 8, 10);
  const tagType = progressAt(f, tw, 32);
  const t = slideIn(tagIn, "left");
  const from = printPoint(FIGURE_SMALL, FIGURE_PIN.x, FIGURE_PIN.y);
  const to = printPoint(LIVING_PRINT, LIVING_TV.x, LIVING_TV.y);
  const stringStart = pin - 22;
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 840 }} seed={5.5}>
      <DeskBase />
      {enter < 1 ? <Print {...RACK_PRINT} label={RACK_LABEL} scene={<SwitchRack drift={1} flip={1} />} /> : null}
      <Print {...LIVING_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={LIVING_LABEL} scene={<LivingRoomTv drift={f / d} />} />
      <Print {...FIGURE_SMALL} enter={smallIn} from="right" scene={<BlankFigureTv drift={0.25} />} />
      {tagIn > 0 ? (
        <Sheet {...TAG} color={PHOTO} shadow={t.lift} transform={t.transform} opacity={t.opacity}>
          <Typed text="WTTW · ABOUT 11 PM" x={32} y={24} size={42} progress={tagType} />
        </Sheet>
      ) : null}
      <Pin x={from[0]} y={from[1]} size={28} progress={progressAt(f, stringStart - 3, 4)} />
      <RedString from={from} to={to} sag={40} progress={progressAt(f, stringStart, pin - 2 - stringStart)} />
      <Pin x={to[0]} y={to[1]} size={32} progress={progressAt(f, pin - 3, 5)} />
    </DeskStage>
  );
};
