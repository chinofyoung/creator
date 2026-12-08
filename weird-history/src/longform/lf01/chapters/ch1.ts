import React from "react";
import { BeatProps } from "../timeline";
import { B11Glen, B12Portugal } from "../scenes/Ch1Soldier";
import { B13Voyage, B18Beach } from "../scenes/Ch1Map";
import { B14General, B15Wedding } from "../scenes/Ch1General";
import { B16Amelia } from "../scenes/Ch1Amelia";
import { B17PortoBello } from "../scenes/Ch1PortoBello";

/** Chapter 1, The Soldier. */
export const CH1_BEATS: Record<string, React.FC<BeatProps>> = {
  "1.1": B11Glen,
  "1.2": B12Portugal,
  "1.3": B13Voyage,
  "1.4": B14General,
  "1.5": B15Wedding,
  "1.6": B16Amelia,
  "1.7": B17PortoBello,
  "1.8": B18Beach,
};
