// Ep01's timeline: its timeline.json and music.json (built by scripts/build_timeline.py ep01) through the shared
// loader in src/episode/timeline.ts, re-exported under the names the Ep01 scenes use.
import timelineRaw from "../../episodes/ep01-in-the-beginning/timeline.json";
import musicRaw from "../../episodes/ep01-in-the-beginning/music.json";
import { loadTimeline } from "../episode/timeline";

export { FPS, mouthAt } from "../episode/timeline";
export type { MusicCue, Segment, Sfx } from "../episode/timeline";

export const EP01_TIMELINE = loadTimeline(timelineRaw, musicRaw, "Ep01");

export const { SEGMENTS, MUSIC, TOTAL_FRAMES, VO_SPANS, segById, beatSpan, beatFrame, sinceSeg } = EP01_TIMELINE;
