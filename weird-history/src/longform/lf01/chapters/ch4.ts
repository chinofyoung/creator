import React from "react";
import { BeatProps } from "../timeline";
import { B41Paris, B42Same, B43Passports } from "../scenes/Ch4Paris";
import { B44Arrest, B45aCrash, B45Acquitted } from "../scenes/Ch4Trial";
import { B46aLate, B46Smaller } from "../scenes/Ch4Decline";
import { B47aJosefa, B47Caracas, B48Funeral } from "../scenes/Ch4Caracas";
import { B49aNations, B49Note } from "../scenes/Ch4Legacy";
import { B410Poster, B411Coast } from "../scenes/Ch4Finale";

/** Chapter 4, Again. (The ch4 chapter card and the end card E are rendered by LF01.tsx.) */
export const CH4_BEATS: Record<string, React.FC<BeatProps>> = {
  "4.1": B41Paris,
  "4.2": B42Same,
  "4.3": B43Passports,
  "4.4": B44Arrest,
  "4.5": B45Acquitted,
  "4.5a": B45aCrash,
  "4.6": B46Smaller,
  "4.6a": B46aLate,
  "4.7": B47Caracas,
  "4.7a": B47aJosefa,
  "4.8": B48Funeral,
  "4.9": B49Note,
  "4.9a": B49aNations,
  "4.10": B410Poster,
  "4.11": B411Coast,
};
