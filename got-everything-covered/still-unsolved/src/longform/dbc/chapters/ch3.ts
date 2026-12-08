import React from "react";
import { BeatProps } from "../timeline";
import { B31Norjak, B32Search, B33Searchers, B34NoTrace } from "../scenes/Ch3Hunt";
import { B35Name, B36Wire, B37Sketch } from "../scenes/Ch3Name";
import { B38Copycats, B39Vane } from "../scenes/Ch3Vane";

/** Chapter 3 beats: The Manhunt. */
export const CH3_BEATS: Record<string, React.FC<BeatProps>> = {
  "3.1": B31Norjak,
  "3.2": B32Search,
  "3.3": B33Searchers,
  "3.4": B34NoTrace,
  "3.5": B35Name,
  "3.6": B36Wire,
  "3.7": B37Sketch,
  "3.8": B38Copycats,
  "3.9": B39Vane,
};
