import React from "react";
import { BeatProps } from "../timeline";
import { B31Wild, B32Office } from "../scenes/Ch3Crowds";
import { B33Boast, B34Pamphlet } from "../scenes/Ch3Claims";
import { B35Science, B36Dick } from "../scenes/Ch3Science";
import { B37Yale, B38Herald } from "../scenes/Ch3Doubts";

/** Chapter 3 beats: Everyone Believed It. (The ch3 chapter card is drawn by LF02.tsx from the timeline.) */
export const CH3_BEATS: Record<string, React.FC<BeatProps>> = {
  "3.1": B31Wild,
  "3.2": B32Office,
  "3.3": B33Boast,
  "3.4": B34Pamphlet,
  "3.5": B35Science,
  "3.6": B36Dick,
  "3.7": B37Yale,
  "3.8": B38Herald,
};
