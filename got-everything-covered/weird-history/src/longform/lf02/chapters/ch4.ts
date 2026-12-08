import React from "react";
import { BeatProps } from "../timeline";
import { B41Locke, B42Astronomy } from "../scenes/Ch4Locke";
import { B43Hoax, B43aLetter, B43bSatire } from "../scenes/Ch4Hoax";
import { B44Never, B45Popular } from "../scenes/Ch4Sun";
import { B46Poe, B47Phaall, B48Balloon, B48aCorrection } from "../scenes/Ch4Poe";
import { B49Cape, B410Letters, B410aObit } from "../scenes/Ch4Herschel";
import { B411Spread, B412Rooftops } from "../scenes/Ch4Finale";

/** Chapter 4 beats: The Man Behind It. (The ch4 chapter card and the end card are drawn by LF02.tsx from the timeline.) */
export const CH4_BEATS: Record<string, React.FC<BeatProps>> = {
  "4.1": B41Locke,
  "4.2": B42Astronomy,
  "4.3": B43Hoax,
  "4.3a": B43aLetter,
  "4.3b": B43bSatire,
  "4.4": B44Never,
  "4.5": B45Popular,
  "4.6": B46Poe,
  "4.7": B47Phaall,
  "4.8": B48Balloon,
  "4.8a": B48aCorrection,
  "4.9": B49Cape,
  "4.10": B410Letters,
  "4.10a": B410aObit,
  "4.11": B411Spread,
  "4.12": B412Rooftops,
};
