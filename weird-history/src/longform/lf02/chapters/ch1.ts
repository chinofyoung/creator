import React from "react";
import { BeatProps } from "../timeline";
import { B11Street, B12Press } from "../scenes/Ch1Street";
import { B13Collage, B14aSlogan, B14Newsboys, B15Climb } from "../scenes/Ch1Sun";
import { B16Globe, B17Cape, B18aMail, B18FarAway, B19Pencil } from "../scenes/Ch1Herschel";

/** Chapter 1 beats: The Penny Paper. */
export const CH1_BEATS: Record<string, React.FC<BeatProps>> = {
  "1.1": B11Street,
  "1.2": B12Press,
  "1.3": B13Collage,
  "1.4": B14Newsboys,
  "1.4a": B14aSlogan,
  "1.5": B15Climb,
  "1.6": B16Globe,
  "1.7": B17Cape,
  "1.8": B18FarAway,
  "1.8a": B18aMail,
  "1.9": B19Pencil,
};
