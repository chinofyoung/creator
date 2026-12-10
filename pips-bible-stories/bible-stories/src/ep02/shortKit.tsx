// Ep02's bindings of the shared Shorts kit (src/episode/shortKit.tsx) for its three Shorts, planned in
// episodes/ep02-the-very-first-garden/shorts-timeline.json (scripts/build_timeline.py ep02 shorts): S1 (Short.tsx),
// S2 (ShortPipAsks.tsx), S3 (ShortMemoryVerse.tsx).
//   * ReframedEp02: an Ep02 scene at an Ep02 absolute frame (shared Reframed bound to Ep02's timeline + scenes);
//   * ep02Src: Ep02 source frames derived from timeline.json segments, range-checked;
//   * CoverWorld: the Short 1 cover's world (D/channel-art -> public/short/ep02-short1-card-bg.png);
//   * ShortProbe: review-only modesty probe for the re-framed episode scenes (see Ep02's `probe` prop).
import React from "react";
import plansRaw from "../../episodes/ep02-the-very-first-garden/shorts-timeline.json";
import { CoverWorld as SharedCoverWorld, episodeSrc, Reframed, ShortPlan } from "../episode/shortKit";
import { ProbeContext } from "./scenes/common";
import { SCENES } from "./scenes/registry";
import { EP02_TIMELINE } from "./timeline";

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
export type { PlanMusic, PlanSeg, PlanSfx, PlanWord, ShortPlan } from "../episode/shortKit";

/** Ep02 Shorts' props: the shared ones plus `probe` (REVIEW ONLY: magenta collarbone bars in the re-framed
 * episode scenes, as Ep02's own `probe`; never in deliverables). */
export type ShortProps = { muteVo?: boolean; cover?: boolean; probe?: boolean };

const PLANS = plansRaw as unknown as Record<"S1" | "S2" | "S3", ShortPlan>;
export const SHORT1 = PLANS.S1;
export const SHORT2 = PLANS.S2;
export const SHORT3 = PLANS.S3;

/** Draws the Ep02 scene at Ep02 absolute frame `abs` (see Reframed in src/episode/shortKit.tsx for fx / zoom / fy /
 * mouth). Vertical re-framing only crops the episode frame (zoom 1), so modesty and the halo rule are checked on
 * the crop itself (Pip and lights can land in new places relative to the frame). */
export const ReframedEp02: React.FC<{ abs: number; fx: number; mouth?: number; zoom?: number; fy?: number }> = (props) => (
  <Reframed timeline={EP02_TIMELINE} scenes={SCENES} label="Ep02" {...props} />
);

/** An Ep02 source frame `offset` frames into segment `id`, checked to stay inside
 * [segById(fromId).startFrame, segById(untilId) end + untilPad) for the `span` frames the block reads. */
export const ep02Src = episodeSrc(EP02_TIMELINE, "Ep02");

/** The Short 1 cover's world (the garden by day; no Pip, no lettering), with a slow push. */
export const CoverWorld: React.FC<{ f: number; span: number }> = ({ f, span }) => (
  <SharedCoverWorld f={f} span={span} src="short/ep02-short1-card-bg.png" />
);

/** The channel's end-card lettering ("Pip's / Bible Stories" + tagline), shared with Ep01's Shorts. */
export const BRAND = "short/ep01-short1-brand.png";

export const ShortProbe: React.FC<{ on?: boolean; children: React.ReactNode }> = ({ on = false, children }) => (
  <ProbeContext.Provider value={on}>{children}</ProbeContext.Provider>
);
