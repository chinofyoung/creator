// Scene-placed SFX (piece landings etc.), on top of the word-synced ones in timeline.json. Each cue is given
// relative to a segment start, so it follows the timeline if lines are re-timed. The cue list itself is episode
// data (src/<ep>/sfxCues.ts); this file only resolves it to absolute Sfx cues.
import type { Segment, Sfx } from "./timeline";

/** [segment id, frame within that segment, sound, volume] */
export type SfxSpec<K extends string = string> = [string, number, K, number];

/** Public-relative folder of the channel SFX library (shared by every episode; scripts/channel.json "audio"). */
export const CHANNEL_SFX = "channel/sfx";

/**
 * Resolve a cue list: file = `${dir}/${kind}.wav`, atFrame = segment start + offset, durationFrames = lengths[kind].
 * `dir` is public-relative: one folder for every sound (e.g. "ep01/sfx"), or a folder per sound
 * (e.g. CHANNEL_SFX for the channel library, "ep01/sfx" for the episode's own sounds).
 */
export function buildSegmentSfx<K extends string>(
  spec: SfxSpec<K>[],
  segById: (id: string) => Segment,
  dir: string | Record<K, string>,
  lengths: Record<K, number>,
): Sfx[] {
  return spec.map(([id, f, kind, volume]) => ({
    file: `${typeof dir === "string" ? dir : dir[kind]}/${kind}.wav`,
    atFrame: segById(id).startFrame + f,
    volume,
    durationFrames: lengths[kind],
  }));
}
