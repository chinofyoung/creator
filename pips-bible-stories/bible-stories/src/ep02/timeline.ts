// Ep02's timeline: its timeline.json and music.json (built by scripts/build_timeline.py ep02) through the shared
// loader in src/episode/timeline.ts, re-exported under the names the Ep02 scenes use.
import timelineRaw from "../../episodes/ep02-the-very-first-garden/timeline.json";
import musicRaw from "../../episodes/ep02-the-very-first-garden/music.json";
import { loadTimeline } from "../episode/timeline";

export { FPS, mouthAt } from "../episode/timeline";
export type { MusicCue, Segment, Sfx } from "../episode/timeline";

export const EP02_TIMELINE = loadTimeline(timelineRaw, musicRaw, "Ep02");

export const { SEGMENTS, MUSIC, TOTAL_FRAMES, VO_SPANS, segById, beatSpan, beatFrame, sinceSeg } = EP02_TIMELINE;
