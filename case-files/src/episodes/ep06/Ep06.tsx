import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02BigEar } from "./scenes/Beat02BigEar";
import { Beat03Ehman } from "./scenes/Beat03Ehman";
import { Beat04Wow } from "./scenes/Beat04Wow";
import { Beat05Duration } from "./scenes/Beat05Duration";
import { Beat06Hydrogen } from "./scenes/Beat06Hydrogen";
import { Beat07Sagittarius } from "./scenes/Beat07Sagittarius";
import { Beat08NeverAgain } from "./scenes/Beat08NeverAgain";
import { Beat09Theories } from "./scenes/Beat09Theories";
import { Beat10Study } from "./scenes/Beat10Study";
import { Beat11Unexplained } from "./scenes/Beat11Unexplained";

/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02BigEar,
  3: Beat03Ehman,
  4: Beat04Wow,
  5: Beat05Duration,
  6: Beat06Hydrogen,
  7: Beat07Sagittarius,
  8: Beat08NeverAgain,
  9: Beat09Theories,
  10: Beat10Study,
  11: Beat11Unexplained,
};

/** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
const SceneHost: React.FC<{ Scene: React.FC<BeatProps>; durationInFrames: number }> = ({ Scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  return <Scene beatFrame={frame} durationInFrames={durationInFrames} />;
};

const ENDSTING = "shared/sfx/endsting.wav";
const lengthOf = (file: string) => SFX_LEN[file];

export type Ep06Props = { guides?: boolean };

/** Still Unsolved Ep06, "The Wow! Signal": one scene per timeline beat, end card, voice, sfx, beds, captions. */
export const Ep06: React.FC<Ep06Props> = ({ guides = false }) => {
  const { beats, endCard, ambient } = timeline;
  const sting = endCard.sfx.find((s) => s.file === ENDSTING);
  const oneShots = [...beats.flatMap((b) => b.sfx), ...endCard.sfx.filter((s) => s !== sting)];
  return (
    <AbsoluteFill style={{ backgroundColor: INK }}>
      {beats.map((b) => (
        <Sequence key={b.n} from={b.startFrame} durationInFrames={b.durationInFrames} name={`Beat ${b.n}`}>
          <SceneHost Scene={SCENES[b.n]} durationInFrames={b.durationInFrames} />
        </Sequence>
      ))}
      <Sequence from={endCard.startFrame} durationInFrames={endCard.durationInFrames} name="End card">
        <EndCard
          durationInFrames={endCard.durationInFrames}
          sting={sting ? { file: sting.file, at: sting.atFrame - endCard.startFrame, volume: sting.volume } : false}
        />
      </Sequence>

      <VoiceTrack
        clips={beats.map((b) => ({
          file: b.vo,
          startFrame: b.voStartFrame,
          lengthFrames: voEndFrame(b) - b.voStartFrame,
          sectionEnd: b.startFrame + b.durationInFrames,
        }))}
      />
      <SfxTrack cues={oneShots} lengthOf={lengthOf} sectionEnd={sectionEnd} />
      <AmbientTrack beds={ambient} fade={10} />

      <CaptionTrack chunks={CAPTIONS} />
      <SafeAreaGuide show={guides} />
    </AbsoluteFill>
  );
};
