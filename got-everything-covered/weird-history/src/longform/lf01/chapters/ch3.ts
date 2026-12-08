import React from "react";
import { BeatProps } from "../timeline";
import { B31Packet, B32aPacked, B32Leith } from "../scenes/Ch3Sail";
import { B33Landfall, B34NoCity, B35Real } from "../scenes/Ch3Arrival";
import { B36aShelters, B36bSecond, B36Camp } from "../scenes/Ch3Camp";
import { B37Rains, B38aKing, B38Mud } from "../scenes/Ch3Rain";
import { B310Toll, B311Home, B39aWarning, B39Belize } from "../scenes/Ch3Rescue";
import { B312Papers, B313Paris } from "../scenes/Ch3Return";

/** Chapter 3, The Voyage. */
export const CH3_BEATS: Record<string, React.FC<BeatProps>> = {
  "3.1": B31Packet,
  "3.2": B32Leith,
  "3.2a": B32aPacked,
  "3.3": B33Landfall,
  "3.4": B34NoCity,
  "3.5": B35Real,
  "3.6": B36Camp,
  "3.6a": B36aShelters,
  "3.6b": B36bSecond,
  "3.7": B37Rains,
  "3.8": B38Mud,
  "3.8a": B38aKing,
  "3.9": B39Belize,
  "3.9a": B39aWarning,
  "3.10": B310Toll,
  "3.11": B311Home,
  "3.12": B312Papers,
  "3.13": B313Paris,
};
