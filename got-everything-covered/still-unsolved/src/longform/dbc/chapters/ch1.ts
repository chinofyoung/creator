import React from "react";
import { BeatProps } from "../timeline";
import { B11Portland, B12Ticket, B13Description } from "../scenes/Ch1Ticket";
import { B14Row18, B15Handbag, B16Note, B17Briefcase } from "../scenes/Ch1Cabin";
import { B18Demands, B19Cockpit, B110Circling, B111Board } from "../scenes/Ch1Demands";

/** Chapter 1 beats: The Flight. */
export const CH1_BEATS: Record<string, React.FC<BeatProps>> = {
  "1.1": B11Portland,
  "1.2": B12Ticket,
  "1.3": B13Description,
  "1.4": B14Row18,
  "1.5": B15Handbag,
  "1.6": B16Note,
  "1.7": B17Briefcase,
  "1.8": B18Demands,
  "1.9": B19Cockpit,
  "1.10": B110Circling,
  "1.11": B111Board,
};
