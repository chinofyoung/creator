// Extra paper SFX placed by the Ep04 scenes (piece landings), on top of the word-synced ones in timeline.json
// (episode.json "sfx": rain, door, wind, wings, coo, pops). Each cue is relative to a segment start, so it follows
// the timeline if lines are re-timed. Dialog-first: these stay soft (0.08-0.12) and never sit on a stressed word.
// Channel library sounds only. Beats 0-6 (Task 4) and 7-E (Task 5) both add their cues to EXTRA_SFX_SPEC (each in
// its own block below).
import { buildSegmentSfx, CHANNEL_SFX, SfxSpec as Spec } from "../episode/sfxCues";
import { Sfx, segById } from "./timeline";

type Kind = "paper-pop" | "paper-rustle" | "page-settle";
const LEN: Record<Kind, number> = { "paper-pop": 24, "paper-rustle": 36, "page-settle": 45 };

/** [segment id, frame within that segment, sound, volume] */
export type SfxSpec = Spec<Kind>;

export const EXTRA_SFX_SPEC: SfxSpec[] = [
  // ---- beats 0-6 (Task 4)
  // beat 0: the ark pops up beside Pip on "Noah's"
  ["0.1", 60, "paper-pop", 0.1],
  // title: the little ark and the animal pairs pop up along the field
  ["T", 44, "paper-pop", 0.08],
  ["T", 62, "paper-pop", 0.07],
  // 4.3: into the lamplit hold (a soft page turn)
  ["4.3", 0, "paper-rustle", 0.07],
  // 4.4: a basket and the hay pop in
  ["4.4", 82, "paper-pop", 0.07],
  ["4.4", 140, "paper-pop", 0.07],
  // ---- beats 7-E (Task 5)
];

export function buildExtraSfx(spec: SfxSpec[]): Sfx[] {
  return buildSegmentSfx(spec, segById, CHANNEL_SFX, LEN);
}
