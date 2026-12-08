import React from "react";
import { BeatProps } from "../timeline";
import { C1Drop, C2Dissolve, C6Hoax } from "../scenes/ColdPaper";
import { C3Cuts, C4Wings, C5Crowd } from "../scenes/ColdMoon";

/** Cold open beats. */
export const COLD_BEATS: Record<string, React.FC<BeatProps>> = {
  "C.1": C1Drop,
  "C.2": C2Dissolve,
  "C.3": C3Cuts,
  "C.4": C4Wings,
  "C.5": C5Crowd,
  "C.6": C6Hoax,
};
