import React from "react";
import { BeatProps } from "../timeline";
import { C1Jet, C2Tail, C3Stairs } from "../scenes/ColdFlight";
import { C4Riverbank, C5Unsolved } from "../scenes/ColdMoney";

/** Cold open beats. */
export const COLD_BEATS: Record<string, React.FC<BeatProps>> = {
  "C.1": C1Jet,
  "C.2": C2Tail,
  "C.3": C3Stairs,
  "C.4": C4Riverbank,
  "C.5": C5Unsolved,
};
