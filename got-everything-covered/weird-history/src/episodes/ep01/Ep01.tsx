import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions, CaptionLine } from "../../kit/Captions";
import { EndCard } from "../../kit/EndCard";
import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Farmland } from "./scenes/Beat02Farmland";
import { Beat03Invasion } from "./scenes/Beat03Invasion";
import { Beat04Army } from "./scenes/Beat04Army";
import { Beat05Scatter } from "./scenes/Beat05Scatter";
import { Beat06Truck } from "./scenes/Beat06Truck";
import { Beat07Tanks } from "./scenes/Beat07Tanks";
import { Beat08Retreat } from "./scenes/Beat08Retreat";
import { Beat09Denied } from "./scenes/Beat09Denied";
import { Beat10Undefeated } from "./scenes/Beat10Undefeated";

const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Farmland,
  3: Beat03Invasion,
  4: Beat04Army,
  5: Beat05Scatter,
  6: Beat06Truck,
  7: Beat07Tanks,
  8: Beat08Retreat,
  9: Beat09Denied,
  10: Beat10Undefeated,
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

/** Weird History Ep 1, "The Great Emu War": one scene per timeline beat, voice, sfx, captions. */
export const Ep01: React.FC = () => {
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
