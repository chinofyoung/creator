// Ep04's timeline: its timeline.json and music.json (built by scripts/build_timeline.py ep04) through the shared
// loader in src/episode/timeline.ts, re-exported under the names the Ep04 scenes use.
import timelineRaw from "../../episodes/ep04-safe-in-the-ark/timeline.json";
import musicRaw from "../../episodes/ep04-safe-in-the-ark/music.json";
import { loadTimeline } from "../episode/timeline";

export { FPS, mouthAt } from "../episode/timeline";
export type { MusicCue, Segment, Sfx } from "../episode/timeline";

export const EP04_TIMELINE = loadTimeline(timelineRaw, musicRaw, "Ep04");

export const { SEGMENTS, MUSIC, TOTAL_FRAMES, VO_SPANS, segById, beatSpan, beatFrame, sinceSeg } = EP04_TIMELINE;
