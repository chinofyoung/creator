import React from "react";
import { BeatProps } from "../timeline";
import { B21aNotice, B21First, B22Source, B23Nobody } from "../scenes/Ch2Source";
import { B24aWords, B24Telescope, B25Sweep } from "../scenes/Ch2Telescope";
import { B26Day2, B27Landscape, B28Herd } from "../scenes/Ch2Moon";
import { B210Fire, B29Beavers } from "../scenes/Ch2Beavers";
import { B211Day4, B212Reveal, B213Talk, B214Latin } from "../scenes/Ch2ManBats";
import { B215Temple, B216Orchard } from "../scenes/Ch2Temple";
import { B217Detail, B218Burn, B219Stopped } from "../scenes/Ch2Fire";

/** Chapter 2 beats: Six Articles. (The ch2 chapter card is drawn by LF02.tsx from the timeline.) */
export const CH2_BEATS: Record<string, React.FC<BeatProps>> = {
  "2.1": B21First,
  "2.1a": B21aNotice,
  "2.2": B22Source,
  "2.3": B23Nobody,
  "2.4": B24Telescope,
  "2.4a": B24aWords,
  "2.5": B25Sweep,
  "2.6": B26Day2,
  "2.7": B27Landscape,
  "2.8": B28Herd,
  "2.9": B29Beavers,
  "2.10": B210Fire,
  "2.11": B211Day4,
  "2.12": B212Reveal,
  "2.13": B213Talk,
  "2.14": B214Latin,
  "2.15": B215Temple,
  "2.16": B216Orchard,
  "2.17": B217Detail,
  "2.18": B218Burn,
  "2.19": B219Stopped,
};
