// Extra paper SFX placed by the Ep02 scenes (piece landings), on top of the word-synced ones in timeline.json
// (episode.json "sfx"). Each cue is relative to a segment start, so it follows the timeline if lines are re-timed.
// Dialog-first: these stay soft (0.1-0.16) and never sit on a stressed word. Channel library sounds only.
// Beats 0-6 (Task 4) and 7-E (Task 5) both add their cues to EXTRA_SFX_SPEC.
import { buildSegmentSfx, CHANNEL_SFX, SfxSpec as Spec } from "../episode/sfxCues";
import { Sfx, segById } from "./timeline";

type Kind = "paper-pop" | "paper-rustle" | "page-settle";
const LEN: Record<Kind, number> = { "paper-pop": 24, "paper-rustle": 36, "page-settle": 45 };

/** [segment id, frame within that segment, sound, volume] */
export type SfxSpec = Spec<Kind>;

export const EXTRA_SFX_SPEC: SfxSpec[] = [
  // beat 0: Pip lands among the plants; the plants pop up on "all the good things"
  ["0.1", 30, "paper-pop", 0.12],
  ["0.2", 20, "paper-pop", 0.1],
  // title: channel and title lettering settle onto the plate
  ["T", 26, "paper-pop", 0.14],
  ["T", 40, "paper-pop", 0.12],
  // beat 2: the garden trees spring up (2.1 "planted a garden")
  ["2.1", 30, "paper-pop", 0.12],
  ["2.1", 52, "paper-pop", 0.1],
  // beat 4: the animals arrive (4.2)
  ["4.2", 40, "paper-rustle", 0.1],
  // beat 6: the serpent slides along the branch
  ["6.1", 80, "paper-rustle", 0.08],
];

export function buildExtraSfx(spec: SfxSpec[]): Sfx[] {
  return buildSegmentSfx(spec, segById, CHANNEL_SFX, LEN);
}
