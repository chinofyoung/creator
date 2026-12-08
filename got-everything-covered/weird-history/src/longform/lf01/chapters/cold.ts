import React from "react";
import { BeatProps } from "../timeline";
import { C1Note, C2Engraving, C4Hold, C5Stamp } from "../scenes/ColdNote";
import { C3Savings } from "../scenes/ColdSavings";
import { C6Story } from "../scenes/ColdStory";

/** Cold open beats. */
export const COLD_BEATS: Record<string, React.FC<BeatProps>> = {
  "C.1": C1Note,
  "C.2": C2Engraving,
  "C.3": C3Savings,
  "C.4": C4Hold,
  "C.5": C5Stamp,
  "C.6": C6Story,
};
