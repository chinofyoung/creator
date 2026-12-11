// sp01's timeline: its timeline.json and music.json (built by scripts/build_timeline.py sp01) through the shared
// loader in src/episode/timeline.ts, re-exported under the names the sp01 scenes use.
import timelineRaw from "../../episodes/sp01-the-very-first-christmas/timeline.json";
import musicRaw from "../../episodes/sp01-the-very-first-christmas/music.json";
import { loadTimeline } from "../episode/timeline";

export { FPS, mouthAt } from "../episode/timeline";
export type { MusicCue, Segment, Sfx } from "../episode/timeline";

export const SP01_TIMELINE = loadTimeline(timelineRaw, musicRaw, "Sp01");

export const { SEGMENTS, MUSIC, TOTAL_FRAMES, VO_SPANS, segById, beatSpan, beatFrame, sinceSeg } = SP01_TIMELINE;
