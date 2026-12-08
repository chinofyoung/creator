import React from "react";
import { BeatProps } from "../timeline";
import { B21Seattle, B22Serials, B23Passengers, B24NoInjuries } from "../scenes/Ch2Seattle";
import { B25Route, B26Instructions } from "../scenes/Ch2Route";
import { B27Takeoff, B28LastSeen, B29Intercom, B210Jolt, B211Jumped, B212Below } from "../scenes/Ch2Jump";
import { B213Reno, B214Tie } from "../scenes/Ch2Reno";

/** Chapter 2 beats: The Jump. */
export const CH2_BEATS: Record<string, React.FC<BeatProps>> = {
  "2.1": B21Seattle,
  "2.2": B22Serials,
  "2.3": B23Passengers,
  "2.4": B24NoInjuries,
  "2.5": B25Route,
  "2.6": B26Instructions,
  "2.7": B27Takeoff,
  "2.8": B28LastSeen,
  "2.9": B29Intercom,
  "2.10": B210Jolt,
  "2.11": B211Jumped,
  "2.12": B212Below,
  "2.13": B213Reno,
  "2.14": B214Tie,
};
