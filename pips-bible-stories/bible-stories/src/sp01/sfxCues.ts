// Extra paper SFX placed by the sp01 scenes (piece landings), on top of the word-synced ones in timeline.json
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
  // beat 0: Pip lands on his rock
  ["0.1", 36, "paper-pop", 0.08],
  // title: the houses and palms pop up along the street (the title sting's own pop is in timeline.json)
  ["T", 48, "paper-pop", 0.08],
  ["T", 64, "paper-pop", 0.07],
  // memory cards pop up: the garden (1.1), the full inn (3.3 "because"), the baby in the manger (5.5 "you will find")
  ["1.1", 50, "paper-pop", 0.08],
  ["3.3", 134, "paper-pop", 0.07],
  ["5.5", 87, "paper-pop", 0.07],
  // ---- beats 7-E (Task 5)
];

export function buildExtraSfx(spec: SfxSpec[]): Sfx[] {
  return buildSegmentSfx(spec, segById, CHANNEL_SFX, LEN);
}
