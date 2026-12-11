// Ep04's bindings of the shared Shorts kit (src/episode/shortKit.tsx) for its three Shorts, planned in
// episodes/ep04-safe-in-the-ark/shorts-timeline.json (scripts/build_timeline.py ep04 shorts): S1 (Short.tsx),
// S2 (ShortPipAsks.tsx), S3 (ShortMemoryVerse.tsx).
//   * ReframedEp04: an Ep04 scene at an Ep04 absolute frame (shared Reframed bound to Ep04's timeline + scenes);
//   * ep04Src: Ep04 source frames derived from timeline.json segments, range-checked;
//   * CoverWorld: the Short 1 cover's world (D/channel-art -> public/short/ep04-short1-card-bg.png).
// No modesty probe: Ep04's people are the fully clothed Person kit (as the Ep04 composition itself).
import React from "react";
import plansRaw from "../../episodes/ep04-safe-in-the-ark/shorts-timeline.json";
import { CoverWorld as SharedCoverWorld, episodeSrc, Reframed, ShortPlan } from "../episode/shortKit";
import { SCENES } from "./scenes/registry";
import { EP04_TIMELINE } from "./timeline";

export {
  FadeIn,
  FILL,
  Overlay,
  PlanAudio,
  planMouth,
  planDuck,
  planMusicVolume,
  planSeg,
  SH,
  SW,
  VO_GAIN,
  voDistance,
  voSpans,
  wordAt,
} from "../episode/shortKit";
export type { PlanMusic, PlanSeg, PlanSfx, PlanWord, ShortPlan, ShortProps } from "../episode/shortKit";

const PLANS = plansRaw as unknown as Record<"S1" | "S2" | "S3", ShortPlan>;
export const SHORT1 = PLANS.S1;
export const SHORT2 = PLANS.S2;
export const SHORT3 = PLANS.S3;

/** Draws the Ep04 scene at Ep04 absolute frame `abs` (see Reframed in src/episode/shortKit.tsx for fx / zoom / fy /
 * mouth). fx is in the episode's FRAME x (after the scene's own camera). Re-framing only crops the episode frame, so
 * the halo rule is checked on the crop itself (Pip and lights can land in new places relative to the frame). */
export const ReframedEp04: React.FC<{ abs: number; fx: number; mouth?: number; zoom?: number; fy?: number }> = (props) => (
  <Reframed timeline={EP04_TIMELINE} scenes={SCENES} label="Ep04" {...props} />
);

/** An Ep04 source frame `offset` frames into segment `id`, checked to stay inside
 * [segById(fromId).startFrame, segById(untilId) end + untilPad) for the `span` frames the block reads. */
export const ep04Src = episodeSrc(EP04_TIMELINE, "Ep04");

/** The Short 1 cover's world (the ark afloat on a calm sea under a clear sky with the dove and her olive leaf; no Pip, no lettering), with a slow push. */
export const CoverWorld: React.FC<{ f: number; span: number }> = ({ f, span }) => (
  <SharedCoverWorld f={f} span={span} src="short/ep04-short1-card-bg.png" />
);

/** The channel's end-card lettering ("Pip's / Bible Stories" + tagline), shared with Ep01-Ep03's Shorts. */
export const BRAND = "short/ep01-short1-brand.png";
