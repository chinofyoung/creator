import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions, CaptionLine } from "../../kit/Captions";
import { EndCard } from "../../kit/EndCard";
import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Troffea } from "./scenes/Beat02Troffea";
import { Beat03Days } from "./scenes/Beat03Days";
import { Beat04Crowd } from "./scenes/Beat04Crowd";
import { Beat05Doctors } from "./scenes/Beat05Doctors";
import { Beat06Stage } from "./scenes/Beat06Stage";
import { Beat07DidNotHelp } from "./scenes/Beat07DidNotHelp";
import { Beat08Shrine } from "./scenes/Beat08Shrine";
import { Beat09September } from "./scenes/Beat09September";
import { Beat10Why } from "./scenes/Beat10Why";
import { Beat11Mystery } from "./scenes/Beat11Mystery";

const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Troffea,
  3: Beat03Days,
  4: Beat04Crowd,
  5: Beat05Doctors,
  6: Beat06Stage,
  7: Beat07DidNotHelp,
  8: Beat08Shrine,
  9: Beat09September,
  10: Beat10Why,
  11: Beat11Mystery,
};

const SFX_VOLUME = 0.6;
/** The 4 s jig loop sits quietly under George, and never runs past the end of its beat. */
const JIG_VOLUME = 0.25;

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
  const jig = s.file.includes("jig");
  return (
    <Sequence from={s.atFrame} durationInFrames={jig ? sectionEnd(s.atFrame) - s.atFrame : undefined} layout="none">
      <Audio src={staticFile(s.file)} volume={jig ? JIG_VOLUME : SFX_VOLUME} />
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

/** Weird History Ep 3, "The Dancing Plague of 1518": one scene per timeline beat, voice, sfx, captions. */
export const Ep03: React.FC = () => {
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
