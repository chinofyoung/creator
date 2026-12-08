import React from "react";
import { BeatProps } from "./timeline";
import { COLD_BEATS } from "./chapters/cold";
import { CH1_BEATS } from "./chapters/ch1";
import { CH2_BEATS } from "./chapters/ch2";
import { CH3_BEATS } from "./chapters/ch3";
import { CH4_BEATS } from "./chapters/ch4";

/**
 * Beat registry: beat ID -> scene. LF02 renders BEATS[id] for every "vo" segment and falls back to
 * <Placeholder> for IDs not listed. Each chapter owns one map in chapters/<chapter>.ts; to add a chapter,
 * create chapters/chN.ts exporting CHN_BEATS and add ONE import + ONE spread line here.
 */
export const BEATS: Record<string, React.FC<BeatProps>> = {
  ...COLD_BEATS,
  ...CH1_BEATS,
  ...CH2_BEATS,
  ...CH3_BEATS,
  ...CH4_BEATS,
};
