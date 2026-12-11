// Extra paper SFX placed by the Ep03 scenes (piece landings), on top of the word-synced ones in timeline.json
// (episode.json "sfx"). Each cue is relative to a segment start, so it follows the timeline if lines are re-timed.
// Dialog-first: these stay soft (0.08-0.14) and never sit on a stressed word. Channel library sounds only.
// Beats 0-6 (Task 4) and 7-E (Task 5) both add their cues to EXTRA_SFX_SPEC (each in its own block below).
import { buildSegmentSfx, CHANNEL_SFX, SfxSpec as Spec } from "../episode/sfxCues";
import { Sfx, segById } from "./timeline";

type Kind = "paper-pop" | "paper-rustle" | "page-settle";
const LEN: Record<Kind, number> = { "paper-pop": 24, "paper-rustle": 36, "page-settle": 45 };

/** [segment id, frame within that segment, sound, volume] */
export type SfxSpec = Spec<Kind>;

export const EXTRA_SFX_SPEC: SfxSpec[] = [
  // ---- beats 0-6 (Task 4)
  // beat 0: Pip lands; the plank stack settles after "A giant one!"
  ["0.1", 32, "paper-pop", 0.1],
  ["0.2", 166, "paper-pop", 0.1],
  // title: the planks and trees pop up along the field
  ["T", 44, "paper-pop", 0.1],
  ["T", 62, "paper-pop", 0.08],
  // beat 5.7: the cut-away ark pops up
  ["5.7", 2, "paper-pop", 0.1],
  // beat 6.2: the animal pairs walk in
  ["6.2", 80, "paper-rustle", 0.08],
  // ---- beats 7-E (Task 5)
];

export function buildExtraSfx(spec: SfxSpec[]): Sfx[] {
  return buildSegmentSfx(spec, segById, CHANNEL_SFX, LEN);
}
