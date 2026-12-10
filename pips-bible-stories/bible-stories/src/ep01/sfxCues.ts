// Extra paper SFX placed by the scenes (piece landings), on top of the word-synced ones in timeline.json.
// Each cue is given relative to a segment start, so it follows the timeline if lines are re-timed.
// Dialog-first: these stay soft (0.1-0.2) and never sit on a stressed word.
// Beats 0-5 (Task 7) and 6-E (Task 8) both add their cues to EXTRA_SFX_SPEC.
// Resolved by the shared buildSegmentSfx (src/episode/sfxCues.ts).
import { buildSegmentSfx, CHANNEL_SFX, SfxSpec as Spec } from "../episode/sfxCues";
import { Sfx, segById } from "./timeline";

type Kind = "paper-pop" | "paper-rustle" | "page-settle" | "light-shimmer";
const LEN: Record<Kind, number> = { "paper-pop": 24, "paper-rustle": 36, "page-settle": 45, "light-shimmer": 75 };
/** the paper sounds come from the channel library (public/channel/sfx); light-shimmer is Ep01's own */
const DIR: Record<Kind, string> = {
  "paper-pop": CHANNEL_SFX,
  "paper-rustle": CHANNEL_SFX,
  "page-settle": CHANNEL_SFX,
  "light-shimmer": "ep01/sfx",
};

/** [segment id, frame within that segment, sound, volume] */
export type SfxSpec = Spec<Kind>;

export const EXTRA_SFX_SPEC: SfxSpec[] = [
  // beat 0: Pip lands in the spotlight
  ["0.1", 30, "paper-pop", 0.14],
  // title: channel and title lettering settle onto the plate
  ["T", 26, "paper-pop", 0.14],
  ["T", 40, "paper-pop", 0.12],
  // Day 1: the day card lands
  ["2.1", 22, "paper-pop", 0.16],
  // Day 2: day card; the clouds (waters above) pop in
  ["3.1", 22, "paper-pop", 0.16],
  ["3.1", 200, "paper-pop", 0.12],
  // Day 3: day card; land layers settle; plants pop; Pip lands on the branch
  ["4.1", 22, "paper-pop", 0.16],
  ["4.1", 150, "page-settle", 0.16],
  ["4.3", 40, "paper-pop", 0.12],
  ["4.3", 114, "paper-pop", 0.12],
  ["4.3", 186, "paper-pop", 0.14],
  // Day 4: day card
  ["5.1", 22, "paper-pop", 0.16],
  // Day 5: day card; the first fish; the flock arrives
  ["6.1", 22, "paper-pop", 0.16],
  ["6.2", 26, "paper-pop", 0.1],
  ["6.3", 30, "paper-rustle", 0.12],
  // Day 6 animals: day card; giraffe, lion and lamb pop in
  ["7.1", 22, "paper-pop", 0.16],
  ["7.1", 48, "paper-pop", 0.1],
  ["7.1", 78, "paper-pop", 0.1],
  ["7.1", 148, "paper-pop", 0.1],
  // Day 6 people: a soft shimmer as the light gathers
  ["8.1", 30, "light-shimmer", 0.1],
  // recap: the memory-verse card lands (before "In the beginning")
  ["11.3", 48, "paper-pop", 0.12],
  // end card: the plate lands
  ["E.1", 12, "paper-pop", 0.12],
];

export function buildExtraSfx(spec: SfxSpec[]): Sfx[] {
  return buildSegmentSfx(spec, segById, DIR, LEN);
}
