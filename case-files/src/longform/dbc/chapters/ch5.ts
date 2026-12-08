import React from "react";
import { BeatProps } from "../timeline";
import { B51Drawer, B52McCoy, B53Record, B54RuledOut, B55Weber, B56Prints, B57Christiansen, B58Height, B59Heap } from "../scenes/Ch5Suspects";
import { B510Theory1, B511Into, B512Spend, B513Theory2 } from "../scenes/Ch5Fate";
import { B514Indictment, B515Box, B516Board, B517Record, B518Close } from "../scenes/Ch5Close";

/** Chapter 5 beats: The Suspects (and the close, 5.10-5.18). */
export const CH5_BEATS: Record<string, React.FC<BeatProps>> = {
  "5.1": B51Drawer,
  "5.2": B52McCoy,
  "5.3": B53Record,
  "5.4": B54RuledOut,
  "5.5": B55Weber,
  "5.6": B56Prints,
  "5.7": B57Christiansen,
  "5.8": B58Height,
  "5.9": B59Heap,
  "5.10": B510Theory1,
  "5.11": B511Into,
  "5.12": B512Spend,
  "5.13": B513Theory2,
  "5.14": B514Indictment,
  "5.15": B515Box,
  "5.16": B516Board,
  "5.17": B517Record,
  "5.18": B518Close,
};
