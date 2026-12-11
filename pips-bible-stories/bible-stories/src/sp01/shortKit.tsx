// Sp01's bindings of the shared Shorts kit (src/episode/shortKit.tsx) for its three Shorts, planned in
// episodes/sp01-the-very-first-christmas/shorts-timeline.json (scripts/build_timeline.py sp01 shorts): S1 (Short.tsx),
// S2 (ShortPipAsks.tsx), S3 (ShortMemoryVerse.tsx).
//   * ReframedSp01: an Sp01 scene at an Sp01 absolute frame (shared Reframed bound to Sp01's timeline + scenes);
//   * sp01Src: Sp01 source frames derived from timeline.json segments, range-checked;
//   * CoverWorld: the Short 1 cover's world (D/channel-art -> public/short/sp01-short1-card-bg.png).
// No modesty probe: sp01's people are the fully clothed Person kit (as the Sp01 composition itself).
import React from "react";
import plansRaw from "../../episodes/sp01-the-very-first-christmas/shorts-timeline.json";
import { CoverWorld as SharedCoverWorld, episodeSrc, Reframed, ShortPlan } from "../episode/shortKit";
import { SCENES } from "./scenes/registry";
import { SP01_TIMELINE } from "./timeline";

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

/** Draws the Sp01 scene at Sp01 absolute frame `abs` (see Reframed in src/episode/shortKit.tsx for fx / zoom / fy /
 * mouth). fx is in the episode's FRAME x (after the scene's own camera). Re-framing only crops the episode frame, so
 * the halo rule is checked on the crop itself (Pip and lights can land in new places relative to the frame). */
export const ReframedSp01: React.FC<{ abs: number; fx: number; mouth?: number; zoom?: number; fy?: number }> = (props) => (
  <Reframed timeline={SP01_TIMELINE} scenes={SCENES} label="Sp01" {...props} />
);

/** An Sp01 source frame `offset` frames into segment `id`, checked to stay inside
 * [segById(fromId).startFrame, segById(untilId) end + untilPad) for the `span` frames the block reads. */
export const sp01Src = episodeSrc(SP01_TIMELINE, "Sp01");

/** The Short 1 cover's world (the shepherds' hillside at night under ordinary stars, little Bethlehem's lights on the
 * far hill; no Pip, no lettering, no star of Bethlehem, no light source near Pip), with a slow push. */
export const CoverWorld: React.FC<{ f: number; span: number }> = ({ f, span }) => (
  <SharedCoverWorld f={f} span={span} src="short/sp01-short1-card-bg.png" />
);

/** The channel's end-card lettering ("Pip's / Bible Stories" + tagline), shared with Ep01-Ep03's Shorts. */
export const BRAND = "short/ep01-short1-brand.png";
