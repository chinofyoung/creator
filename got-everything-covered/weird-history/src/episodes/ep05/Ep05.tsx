import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions, CaptionLine } from "../../kit/Captions";
import { EndCard } from "../../kit/EndCard";
import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Rivals } from "./scenes/Beat02Rivals";
import { Beat03Steal } from "./scenes/Beat03Steal";
import { Beat04Demand } from "./scenes/Beat04Demand";
import { Beat05Army } from "./scenes/Beat05Army";
import { Beat06Few } from "./scenes/Beat06Few";
import { Beat07Zappolino } from "./scenes/Beat07Zappolino";
import { Beat08Politics } from "./scenes/Beat08Politics";
import { Beat09Epic } from "./scenes/Beat09Epic";
import { Beat10Museum } from "./scenes/Beat10Museum";
import { Beat11Waiting } from "./scenes/Beat11Waiting";

const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Rivals,
  3: Beat03Steal,
  4: Beat04Demand,
  5: Beat05Army,
  6: Beat06Few,
  7: Beat07Zappolino,
  8: Beat08Politics,
  9: Beat09Epic,
  10: Beat10Museum,
  11: Beat11Waiting,
};

const SFX_VOLUME = 0.6;
/**
 * Ambient beds play quieter than the one-shots and never run past the end of their beat:
 * the army march sits under George in beat 5, the distant battle under beat 7.
 */
const AMBIENT_VOLUME: Record<string, number> = { army: 0.35, clash: 0.35 };
/**
 * One-shots that would run past their beat: capped at the beat's end and faded out over the
 * last FADE frames (the beat 7 cheer starts 14 frames before beat 8 and is 2.5 s long).
 */
const CAPPED_ONESHOTS = ["cheer"];
const FADE = 10;
const keyOf = (file: string, keys: string[]) => keys.find((k) => file.includes(`/${k}.`));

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
  const capped = keyOf(s.file, CAPPED_ONESHOTS);
  const len = sectionEnd(s.atFrame) - s.atFrame;
  if (capped) {
    const fade = Math.min(FADE, len);
    return (
      <Sequence from={s.atFrame} durationInFrames={len} layout="none">
        <Audio
          src={staticFile(s.file)}
          volume={(f) => SFX_VOLUME * Math.max(0, Math.min(1, (len - f) / fade))}
        />
      </Sequence>
    );
  }
  return (
    <Sequence from={s.atFrame} durationInFrames={amb ? len : undefined} layout="none">
      <Audio src={staticFile(s.file)} volume={amb ? AMBIENT_VOLUME[amb] : SFX_VOLUME} />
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

/** Weird History Ep 5, "The War of the Bucket": one scene per timeline beat, voice, sfx, captions. */
export const Ep05: React.FC = () => {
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
