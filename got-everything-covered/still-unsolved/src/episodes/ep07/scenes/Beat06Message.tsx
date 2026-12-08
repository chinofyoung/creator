import React from "react";
import { DeskStage, easeInOutCubic, ItascaCutter, MarkerNote, PHOTO, Pin, Print, progressAt, RadioSet, Sheet, slideIn, Typed } from "../../../kit";
import { BeatProps, sfxLocal } from "../timeline";
import { DeskBase } from "./parts/DeskBase";
import { ITASCA_LABEL, ITASCA_PRINT, RADIO_LABEL, RADIO_PRINT } from "./parts/Prints";
import { MarkerUnderline } from "./parts/Underline";

// The Itasca radio log slip, below the radio print's exhibit label.
const SLIP = { x: 96, y: 1070, w: 830, h: 232, rot: -1.2 };
const SIZE = 52;
const L1 = "7:42 AM · WE MUST BE ON YOU";
const L2 = "BUT CANNOT SEE YOU";
// Special Elite advance ~0.56 em (measured on the f150 still): "BUT " is 4 chars, "CANNOT SEE YOU" 14
// (slip-local coords). Line 1 is ~717 px wide at 52 px, so its right edge sits near frame x 853.
const ADV = SIZE * 0.56;
const TX = 40;
const L2_TOP = 34 + SIZE * 1.4;

/** The 7:42 log slip (frame coords). Also rests, fully marked, under the 8:43 slip in beat 7. */
export const MessageSlip: React.FC<{
  type?: number;
  pin?: number;
  under?: number;
  query?: number;
  lift?: number;
  transform?: string;
  opacity?: number;
}> = ({ type = 1, pin = 1, under = 1, query = 1, lift, transform, opacity }) => (
  <Sheet {...SLIP} color={PHOTO} shadow={lift} transform={transform} opacity={opacity}>
    <Typed lines={[L1, L2]} x={TX} y={34} size={SIZE} lh={1.4} progress={type} caret={under <= 0} />
    <Pin x={790} y={18} size={30} progress={pin} />
    <MarkerUnderline x={TX + 4 * ADV} y={L2_TOP + SIZE * 1.12} w={14 * ADV} progress={under} />
    <MarkerNote text="?" x={TX + 18 * ADV + 26} y={L2_TOP - 34} size={104} rot={8} progress={query} />
  </Sheet>
);

/**
 * Beat 6, the clue. The 1930s radio set print (headphones on the desk) slides in over the resting
 * Itasca print (paper cue); the shortwave static burst plays under "Her voice came through". The
 * Itasca log slip slides up and types "7:42 AM · WE MUST BE ON YOU / BUT CANNOT SEE YOU" (typewriter
 * cue) as the message is spoken, finishing before "cannot see you" ends. Only after it has typed, on
 * the pin cue (pen tap, just after "cannot see you."), the red marker underlines CANNOT SEE YOU and
 * writes a "?" beside it, held through "Gas is running low." Caption keyword CANNOT SEE.
 */
export const Beat06Message: React.FC<BeatProps> = ({ beatFrame: f, durationInFrames: d }) => {
  const paper = sfxLocal(6, "paper"); // 0
  const tw = sfxLocal(6, "typewriter"); // 51, on "We must be on you"
  const pen = sfxLocal(6, "pin"); // 127, just after "cannot see you."
  const enter = progressAt(f, paper, 24);
  const slipIn = progressAt(f, tw - 14, 13);
  const slipType = progressAt(f, tw, 44); // done by 95, before "cannot see you" (95-127)
  const under = easeInOutCubic(progressAt(f, pen - 1, 14));
  const query = progressAt(f, pen + 12, 12);
  const s = slideIn(slipIn, "bottom", 420);
  return (
    <DeskStage frame={f} duration={d} lamp={{ cx: 540, cy: 840 }} seed={5.2}>
      <DeskBase />
      {enter < 1 ? <Print {...ITASCA_PRINT} label={ITASCA_LABEL} scene={<ItascaCutter drift={1} />} /> : null}
      <Print {...RADIO_PRINT} enter={enter} from="right" pin={{ x: 426, y: 18 }} label={RADIO_LABEL} scene={<RadioSet drift={f / d} />} />
      {slipIn > 0 ? (
        <MessageSlip type={slipType} pin={progressAt(f, tw - 3, 4)} under={under} query={query} lift={s.lift} transform={s.transform} opacity={s.opacity} />
      ) : null}
    </DeskStage>
  );
};
