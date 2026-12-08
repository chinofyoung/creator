import timeline from "../../../episodes/ep02-recorded-voice/timeline.json";
import voicedJson from "./voiced.json";
import { CaptionLine, chunkLine, Speaker, timeWords } from "../../components/Captions";

export type Sfx = { file: string; atSec: number; volume: number };
export type Beat = {
  n: number;
  who: Speaker | null;
  line: string | null;
  vo: string | null;
  voDurationSec: number | null;
  sfx: Sfx[];
  startFrame: number;
  durationInFrames: number;
  visual: string;
};

export const TL = timeline as { fps: number; width: number; height: number; beats: Beat[]; totalFrames: number };
export const FPS = TL.fps;
export const BEATS = TL.beats;
const voiced = voicedJson as Record<string, string>;

/** Beat by number (1-based, as in SCRIPT.md). */
export const B = (n: number): Beat => {
  const b = BEATS.find((x) => x.n === n);
  if (!b) throw new Error(`No beat ${n}`);
  return b;
};
export const beatStart = (n: number) => B(n).startFrame;
export const beatEnd = (n: number) => B(n).startFrame + B(n).durationInFrames;

/** Which beat the global frame is in. */
export const beatAt = (frame: number): Beat => {
  let cur = BEATS[0];
  for (const b of BEATS) if (b.startFrame <= frame) cur = b;
  return cur;
};

/** Beat whose VO is the phone-speaker playback (captioned in its own phone style, no mouth sync). */
export const PHONE_BEAT = 2;
const cleanLine = (t: string) => t.replace(/\s*\(.*\)\s*$/, "");

export const allCaptionLines: CaptionLine[] = BEATS.filter((b) => b.who && b.line && b.vo).map((b) => ({
  who: b.who as Speaker,
  text: cleanLine(b.line as string),
  startFrame: b.startFrame,
  durationFrames: Math.round((b.voDurationSec ?? 0) * FPS),
  voiced: voiced[b.vo as string],
}));

export const captionLines = allCaptionLines.filter((l) => l.startFrame !== beatStart(PHONE_BEAT));
export const captionChunks = captionLines.flatMap((l) => chunkLine(l));
export const phoneChunks = chunkLine(allCaptionLines.find((l) => l.startFrame === beatStart(PHONE_BEAT))!);

/** Estimated global start frame of word `i` (0-based) of beat `n`'s line. */
export const wordFrame = (n: number, i: number): number => {
  const line = allCaptionLines.find((l) => l.startFrame === beatStart(n));
  if (!line) return beatStart(n);
  const w = timeWords(line);
  return w[Math.max(0, Math.min(w.length - 1, i))].start;
};

/** VO beats per speaker (for mouth sync). The phone playback is not a live speaker. */
export const voBeats = BEATS.filter((b) => b.vo && b.who && b.n !== PHONE_BEAT);
