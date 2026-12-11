// Ep03's timeline: its timeline.json and music.json (built by scripts/build_timeline.py ep03) through the shared
// loader in src/episode/timeline.ts, re-exported under the names the Ep03 scenes use.
import timelineRaw from "../../episodes/ep03-noah-builds-a-boat/timeline.json";
import musicRaw from "../../episodes/ep03-noah-builds-a-boat/music.json";
import { loadTimeline } from "../episode/timeline";

export { FPS, mouthAt } from "../episode/timeline";
export type { MusicCue, Segment, Sfx } from "../episode/timeline";

export const EP03_TIMELINE = loadTimeline(timelineRaw, musicRaw, "Ep03");

export const { SEGMENTS, MUSIC, TOTAL_FRAMES, VO_SPANS, segById, beatSpan, beatFrame, sinceSeg } = EP03_TIMELINE;
