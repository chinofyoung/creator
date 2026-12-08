import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions, CaptionLine } from "../../kit/Captions";
import { EndCard } from "../../kit/EndCard";
import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Tank } from "./scenes/Beat02Tank";
import { Beat03Paint } from "./scenes/Beat03Paint";
import { Beat04Burst } from "./scenes/Beat04Burst";
import { Beat05Wave } from "./scenes/Beat05Wave";
import { Beat06Crush } from "./scenes/Beat06Crush";
import { Beat07Toll } from "./scenes/Beat07Toll";
import { Beat08Rescue } from "./scenes/Beat08Rescue";
import { Beat09Court } from "./scenes/Beat09Court";
import { Beat10Rules } from "./scenes/Beat10Rules";
import { Beat11Sweet } from "./scenes/Beat11Sweet";

const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Tank,
  3: Beat03Paint,
  4: Beat04Burst,
  5: Beat05Wave,
  6: Beat06Crush,
  7: Beat07Toll,
  8: Beat08Rescue,
  9: Beat09Court,
  10: Beat10Rules,
  11: Beat11Sweet,
};

const SFX_VOLUME = 0.6;
/**
 * Ambient beds play quieter than the one-shots and never run past the end of their beat:
 * the wave roar sits under George in beat 5; the winter wind is barely there.
 */
const AMBIENT_VOLUME: Record<string, number> = { wave: 0.8, wind: 0.2 };
const ambientKey = (file: string) => Object.keys(AMBIENT_VOLUME).find((k) => file.includes(`/${k}.`));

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
  const amb = ambientKey(s.file);
  return (
    <Sequence from={s.atFrame} durationInFrames={amb ? sectionEnd(s.atFrame) - s.atFrame : undefined} layout="none">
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

/** Weird History Ep 4, "The Boston Molasses Flood": one scene per timeline beat, voice, sfx, captions. */
export const Ep04: React.FC = () => {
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
