import { useAudioData, visualizeAudio } from "@remotion/media-utils";
import { useCurrentFrame, useVideoConfig } from "remotion";

// Defaults calibrated against the "Why Does That Happen?" ep01 voices
// (mean of the lowest 12 of 32 FFT bins): pauses sit at ~0.000-0.009, quiet
// speech ~0.015-0.04 (Jess, Max), Fern peaks ~0.095. See render-report.md.
const SAMPLES = 32;
const BINS = 12;
export const MOUTH_THRESHOLD = 0.012;
export const MOUTH_FULL_OPEN = 0.07;

export type MouthOptions = {
  /** Level below which the mouth is closed. */
  threshold?: number;
  /** Level at which the mouth is fully open. */
  fullOpen?: number;
  /** Average with the previous frame's level (less flicker). Default true. */
  smooth?: boolean;
};

const levelAt = (audioData: Parameters<typeof visualizeAudio>[0]["audioData"], f: number, fps: number) => {
  const bins = visualizeAudio({ audioData, frame: f, fps, numberOfSamples: SAMPLES });
  let sum = 0;
  for (let i = 0; i < BINS; i++) sum += bins[i] ?? 0;
  return sum / BINS;
};

/**
 * Mouth openness 0..1 for the current frame, from the volume of `audioSrc`.
 * Returns 0 while the audio is still loading, before/after the audio, and
 * whenever the volume is below the silence threshold.
 *
 * `frameOffset` is the frame (in the current Sequence) at which the audio starts.
 */
export const useMouth = (audioSrc: string, frameOffset = 0, opts: MouthOptions = {}): number => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioData = useAudioData(audioSrc);
  if (!audioData) return 0;
  const threshold = opts.threshold ?? MOUTH_THRESHOLD;
  const fullOpen = opts.fullOpen ?? MOUTH_FULL_OPEN;

  const f = frame - frameOffset;
  // Stop one frame early so the last frame of speech never lingers.
  if (f < 0 || (f + 1) / fps >= audioData.durationInSeconds) return 0;

  let level = levelAt(audioData, f, fps);
  if (opts.smooth !== false && f > 0) level = level * 0.65 + levelAt(audioData, f - 1, fps) * 0.35;
  if (level < threshold) return 0;
  return Math.min(1, (level - threshold) / (fullOpen - threshold));
};
