import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions, CaptionLine } from "../../kit/Captions";
import { EndCard } from "../../kit/EndCard";
import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Sewage } from "./scenes/Beat02Sewage";
import { Beat03Heat } from "./scenes/Beat03Heat";
import { Beat04Stink } from "./scenes/Beat04Stink";
import { Beat05Parliament } from "./scenes/Beat05Parliament";
import { Beat06Curtains } from "./scenes/Beat06Curtains";
import { Beat07Move } from "./scenes/Beat07Move";
import { Beat08Disease } from "./scenes/Beat08Disease";
import { Beat09Approved } from "./scenes/Beat09Approved";
import { Beat10Bazalgette } from "./scenes/Beat10Bazalgette";
import { Beat11StillWork } from "./scenes/Beat11StillWork";

const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Sewage,
  3: Beat03Heat,
  4: Beat04Stink,
  5: Beat05Parliament,
  6: Beat06Curtains,
  7: Beat07Move,
  8: Beat08Disease,
  9: Beat09Approved,
  10: Beat10Bazalgette,
  11: Beat11StillWork,
};

const SFX_VOLUME = 0.6;
/** Ep10 has no ambient beds; the map stays so a per-episode bed can be added the Ep09 way. A per-entry `volume` always wins. */
const AMBIENT_VOLUME: Record<string, number> = {};
/**
 * One-shots that would run past their beat: capped at the beat's end with a FADE-frame fade.
 * Measured (ffprobe): pour.wav 2.0 s from 250 → 310 (beat 2 ends 303, +7 f); bubble.wav 2.48 s from 408 → 482
 * (beat 3 ends 447, +35 f); cough.wav 2.0 s from 657 → 717 (beat 5 ends 694, +23 f). Every other clip ends inside
 * its beat: slam 1.0 s → 32, stamp 0.6 s (175 → 193, 497 → 515, 808 → 826, 1215 → 1233), drip 1.48 s → 747,
 * gavel 1.0 s → 1236, dig 2.48 s → 1413 (< 1440), pop 0.48 s from 1563 → 1578 (moved from 1549 onto "smell" in Task 4 fix round 1), end-card ding 1.0 s → 1656.
 * Beats 7 and 8 have no sfx at all.
 */
const CAPPED = ["pour", "bubble", "cough"];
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
  if (keyOf(s.file, CAPPED)) {
    const len = sectionEnd(s.atFrame) - s.atFrame;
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

/** Weird History Ep 10, "The Great Stink" (London, 1858), Season 1 finale: one scene per timeline beat, voice, sfx, captions. */
export const Ep10: React.FC = () => {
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
