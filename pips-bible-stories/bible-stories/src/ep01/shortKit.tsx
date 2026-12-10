// Ep01's bindings of the shared Shorts kit (src/episode/shortKit.tsx) for its three Shorts, planned in
// episodes/.../shorts-timeline.json (scripts/build_timeline.py ep01 shorts): S1 (Short.tsx), S2, S3.
//   * ReframedEp01: an Ep01 scene at an Ep01 absolute frame (shared Reframed bound to Ep01's timeline + scenes);
//   * ep01Src: Ep01 source frames derived from timeline.json segments, range-checked;
//   * VDayCard: the paper day number re-anchored for vertical; CoverWorld: the Short 1 cover's world.
import React from "react";
import plansRaw from "../../episodes/ep01-in-the-beginning/shorts-timeline.json";
import { CoverWorld as SharedCoverWorld, episodeSrc, Reframed, ShortPlan } from "../episode/shortKit";
import { DayCard, DAYCARD_POS } from "./scenes/common";
import { SCENES } from "./scenes/registry";
import { EP01_TIMELINE } from "./timeline";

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

/**
 * Draws the Ep01 scene at Ep01 absolute frame `abs` (see Reframed in src/episode/shortKit.tsx for fx / zoom / fy /
 * mouth).
 */
export const ReframedEp01: React.FC<{ abs: number; fx: number; mouth?: number; zoom?: number; fy?: number }> = (props) => (
  <Reframed timeline={EP01_TIMELINE} scenes={SCENES} label="Ep01" {...props} />
);

/**
 * An Ep01 source frame `offset` frames into segment `id`, checked to stay inside
 * [segById(fromId).startFrame, segById(untilId) end + untilPad) for the `span` frames the block reads.
 */
export const ep01Src = episodeSrc(EP01_TIMELINE, "Ep01");

/** The paper day number, re-anchored for vertical: its stage spot DAYCARD_POS (370, 205) moves to (540, 330), as in
 * Short 1's montage (or to `at`). */
const VDAY: [number, number] = [540, 330];
export const VDayCard: React.FC<{ n: number; f: number; inAt: number; outAt: number; at?: [number, number] }> = ({
  n,
  f,
  inAt,
  outAt,
  at = VDAY,
}) => (
  <div
    style={{
      position: "absolute",
      left: at[0] - DAYCARD_POS[0],
      top: at[1] - DAYCARD_POS[1],
      width: 1920,
      height: 1080,
      pointerEvents: "none",
    }}
  >
    <DayCard n={n} f={f} windows={[[inAt, outAt]]} scale={1.0} />
  </div>
);

/** The Short 1 cover's world (finished world, sun allowed), with a slow push. */
export const CoverWorld: React.FC<{ f: number; span: number }> = ({ f, span }) => (
  <SharedCoverWorld f={f} span={span} src="short/ep01-short1-card-bg.png" />
);
