import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions, CaptionLine } from "../../kit/Captions";
import { EndCard } from "../../kit/EndCard";
import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Lustig } from "./scenes/Beat02Lustig";
import { Beat03Paper } from "./scenes/Beat03Paper";
import { Beat04Invite } from "./scenes/Beat04Invite";
import { Beat05Pitch } from "./scenes/Beat05Pitch";
import { Beat06Poisson } from "./scenes/Beat06Poisson";
import { Beat07Bribe } from "./scenes/Beat07Bribe";
import { Beat08Train } from "./scenes/Beat08Train";
import { Beat09Embarrassed } from "./scenes/Beat09Embarrassed";
import { Beat10Again } from "./scenes/Beat10Again";
import { Beat11NotForSale } from "./scenes/Beat11NotForSale";

const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Lustig,
  3: Beat03Paper,
  4: Beat04Invite,
  5: Beat05Pitch,
  6: Beat06Poisson,
  7: Beat07Bribe,
  8: Beat08Train,
  9: Beat09Embarrassed,
  10: Beat10Again,
  11: Beat11NotForSale,
};

const SFX_VOLUME = 0.6;

/** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
const SceneHost: React.FC<{ Scene: React.FC<BeatProps>; durationInFrames: number }> = ({ Scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  return <Scene beatFrame={frame} durationInFrames={durationInFrames} />;
};

const SfxClip: React.FC<{ s: Sfx }> = ({ s }) => (
  <Sequence from={s.atFrame} layout="none">
    <Audio src={staticFile(s.file)} volume={SFX_VOLUME} />
  </Sequence>
);

const CAPTION_LINES: CaptionLine[] = timeline.beats.map((b) => ({
  text: b.caption,
  startFrame: b.voStartFrame,
  endFrame: voEndFrame(b),
  segments: VO_SEGMENTS[b.n]?.map(([a, z]) => [
    b.voStartFrame + Math.round(a * timeline.fps),
    Math.min(voEndFrame(b), b.voStartFrame + Math.round(z * timeline.fps)),
  ]),
}));

/** Weird History Ep 2, "The Man Who Sold the Eiffel Tower": one scene per timeline beat, voice, sfx, captions. */
export const Ep02: React.FC = () => {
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
