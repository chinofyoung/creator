import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions, CaptionLine } from "../../kit/Captions";
import { EndCard } from "../../kit/EndCard";
import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Island } from "./scenes/Beat02Island";
import { Beat03Potatoes } from "./scenes/Beat03Potatoes";
import { Beat04Bang } from "./scenes/Beat04Bang";
import { Beat05Offer } from "./scenes/Beat05Offer";
import { Beat06Landing } from "./scenes/Beat06Landing";
import { Beat07Escalate } from "./scenes/Beat07Escalate";
import { Beat08Admiral } from "./scenes/Beat08Admiral";
import { Beat09TwelveYears } from "./scenes/Beat09TwelveYears";
import { Beat10Kaiser } from "./scenes/Beat10Kaiser";
import { Beat11OnePig } from "./scenes/Beat11OnePig";

const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Island,
  3: Beat03Potatoes,
  4: Beat04Bang,
  5: Beat05Offer,
  6: Beat06Landing,
  7: Beat07Escalate,
  8: Beat08Admiral,
  9: Beat09TwelveYears,
  10: Beat10Kaiser,
  11: Beat11OnePig,
};

const SFX_VOLUME = 0.6;
/**
 * Ambient beds play at their own lowered level: the beat 6 drum roll and bugle (0.7) and the creaking
 * warships (0.4). A per-entry `volume` in timeline.json wins: the beat 6 `ships` entry carries 0.3 and
 * the beat 11 `ding` 0.5, so those play at their own levels.
 */
const AMBIENT_VOLUME: Record<string, number> = { drums: 0.7, ships: 0.4 };
/**
 * One-shots that would run past their beat: capped at the beat's end with a FADE-frame fade.
 * Measured (ffprobe): ships.wav is 3.0 s from 811, so it would run +60 f into beat 7 (ends 901, beat 6
 * ends 841). Every other clip ends inside its beat (oink 1.48 s, bang/coins/slam/ding 1.0 s,
 * stamp 0.6 s, toast 2.48 s, drums 3.0 s from 727 → 817).
 */
const CAPPED = ["ships"];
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

/** Weird History Ep 8, "The Pig War": one scene per timeline beat, voice, sfx, captions. */
export const Ep08: React.FC = () => {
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
