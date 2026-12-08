import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions, CaptionLine } from "../../kit/Captions";
import { EndCard } from "../../kit/EndCard";
import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Brewery } from "./scenes/Beat02Brewery";
import { Beat03Hoop } from "./scenes/Beat03Hoop";
import { Beat04Burst } from "./scenes/Beat04Burst";
import { Beat05Wave } from "./scenes/Beat05Wave";
import { Beat06Houses } from "./scenes/Beat06Houses";
import { Beat07Toll } from "./scenes/Beat07Toll";
import { Beat08Myth } from "./scenes/Beat08Myth";
import { Beat09Inquest } from "./scenes/Beat09Inquest";
import { Beat10Refund } from "./scenes/Beat10Refund";
import { Beat11Today } from "./scenes/Beat11Today";

const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Brewery,
  3: Beat03Hoop,
  4: Beat04Burst,
  5: Beat05Wave,
  6: Beat06Houses,
  7: Beat07Toll,
  8: Beat08Myth,
  9: Beat09Inquest,
  10: Beat10Refund,
  11: Beat11Today,
};

const SFX_VOLUME = 0.6;
/**
 * Ambient beds play at their own level: the flood's rush under beats 5–6 (as Ep04's wave, 0.8) and
 * the wind under beat 8 (timeline.json also carries `volume: 0.25` on that entry, which wins).
 */
const AMBIENT_VOLUME: Record<string, number> = { rush: 0.8, wind: 0.25 };
/** Beds that loop to fill the whole beat they start in, fading in and out (wind.wav is 4 s, beat 8 ~6.1 s). */
const LOOPED = ["wind"];
const LOOP_FADE_IN = 6;
const LOOP_FADE_OUT = 20;
/**
 * Clips that deliberately run on into the next beat: full level to the end of their own beat, then
 * dropped to `under` × level over DUCK frames and faded linearly to silence at the clip's end.
 * Measured: beat 5 rush (4.0 s = 120 f from 718) runs +44 f under beat 6, where `wall` lands on it.
 */
// len = clip length in frames: public/ep07/sfx/rush.wav is 4.000 s (ffprobe); update it if rush.wav is regenerated.
const SPILL: Record<string, { under: number; len: number }> = { rush: { under: 0.5, len: 120 } };
const DUCK = 8;
/**
 * One-shots that would run past their beat: capped at the beat's end with a FADE-frame fade.
 * None overrun in the Ep07 timeline as built (see audio-report.md); kept for Task 4 retimes.
 */
const CAPPED: string[] = [];
const FADE = 10;
const keyOf = (file: string, keys: string[]) => keys.find((k) => file.includes(`/${k}.`));
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
const SceneHost: React.FC<{ Scene: React.FC<BeatProps>; durationInFrames: number }> = ({ Scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  return <Scene beatFrame={frame} durationInFrames={durationInFrames} />;
};

/** End (exclusive, absolute) of the beat or end card that contains frame `at`. */
const sectionEnd = (at: number) => {
  const b = timeline.beats.find((x) => at >= x.startFrame && at < x.startFrame + x.durationInFrames);
  return b ? b.startFrame + b.durationInFrames : timeline.totalFrames;
};

const SfxClip: React.FC<{ s: Sfx }> = ({ s }) => {
  const amb = keyOf(s.file, Object.keys(AMBIENT_VOLUME));
  // a per-entry `volume` in timeline.json wins over the defaults
  const base = s.volume ?? (amb ? AMBIENT_VOLUME[amb] : SFX_VOLUME);
  const len = sectionEnd(s.atFrame) - s.atFrame;
  const looped = keyOf(s.file, LOOPED);
  if (looped) {
    return (
      <Sequence from={s.atFrame} durationInFrames={len} layout="none">
        <Audio
          src={staticFile(s.file)}
          loop
          volume={(f) => base * clamp01((f + 1) / LOOP_FADE_IN) * clamp01((len - f) / LOOP_FADE_OUT)}
        />
      </Sequence>
    );
  }
  const spill = keyOf(s.file, Object.keys(SPILL));
  if (spill) {
    const { under, len: clip } = SPILL[spill];
    const vol = (f: number) => {
      if (f < len) return base;
      const duck = 1 - (1 - under) * clamp01((f - len) / DUCK);
      return base * duck * clamp01((clip - f) / Math.max(1, clip - len));
    };
    return (
      <Sequence from={s.atFrame} durationInFrames={clip} layout="none">
        <Audio src={staticFile(s.file)} volume={vol} />
      </Sequence>
    );
  }
  if (keyOf(s.file, CAPPED)) {
    const fade = Math.min(FADE, len);
    return (
      <Sequence from={s.atFrame} durationInFrames={len} layout="none">
        <Audio src={staticFile(s.file)} volume={(f) => base * clamp01((len - f) / fade)} />
      </Sequence>
    );
  }
  return (
    <Sequence from={s.atFrame} layout="none">
      <Audio src={staticFile(s.file)} volume={base} />
    </Sequence>
  );
};

const CAPTION_LINES: CaptionLine[] = timeline.beats.map((b) => ({
  text: b.caption,
  startFrame: b.voStartFrame,
  endFrame: voEndFrame(b),
  segments: VO_SEGMENTS[b.n]?.map(([a, z]) => [
    b.voStartFrame + Math.round(a * timeline.fps),
    Math.min(voEndFrame(b), b.voStartFrame + Math.round(z * timeline.fps)),
  ]),
}));

/** Weird History Ep 7, "The London Beer Flood": one scene per timeline beat, voice, sfx, captions. */
export const Ep07: React.FC = () => {
  const { beats, endCard } = timeline;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {beats.map((b) => {
        const Scene = SCENES[b.n];
        return (
          <Sequence key={b.n} from={b.startFrame} durationInFrames={b.durationInFrames} name={`Beat ${b.n}`}>
            <SceneHost Scene={Scene} durationInFrames={b.durationInFrames} />
          </Sequence>
        );
      })}
      <Sequence from={endCard.startFrame} durationInFrames={endCard.durationInFrames} name="End card">
        <EndCard enterFrame={0} />
      </Sequence>
      {beats.map((b) => (
        <Sequence key={`vo${b.n}`} from={b.voStartFrame} layout="none" name={`VO ${b.n}`}>
          <Audio src={staticFile(b.vo)} />
        </Sequence>
      ))}
      {[...beats.flatMap((b) => b.sfx), ...endCard.sfx].map((s, i) => (
        <SfxClip key={`sfx${i}`} s={s} />
      ))}
      <Captions lines={CAPTION_LINES} />
      <SafeAreaGuide />
    </AbsoluteFill>
  );
};
