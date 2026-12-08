import React from "react";
import { BeatProps } from "../timeline";
import { B41TenaBar, B42Boy, B43Bundles, B44Match } from "../scenes/Ch4Find";
import { B45Puzzle, B46Lewis, B47Theories, B48Unproven } from "../scenes/Ch4Puzzle";
import { B49Dna, B410Particles, B411Aerospace } from "../scenes/Ch4Tie";

/** Chapter 4 beats: The Money. */
export const CH4_BEATS: Record<string, React.FC<BeatProps>> = {
  "4.1": B41TenaBar,
  "4.2": B42Boy,
  "4.3": B43Bundles,
  "4.4": B44Match,
  "4.5": B45Puzzle,
  "4.6": B46Lewis,
  "4.7": B47Theories,
  "4.8": B48Unproven,
  "4.9": B49Dna,
  "4.10": B410Particles,
  "4.11": B411Aerospace,
};
