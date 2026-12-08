import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Roanoke } from "./scenes/Beat02Roanoke";
import { Beat03VirginiaDare } from "./scenes/Beat03VirginiaDare";
import { Beat04Armada } from "./scenes/Beat04Armada";
import { Beat05Deserted } from "./scenes/Beat05Deserted";
import { Beat06Croatoan } from "./scenes/Beat06Croatoan";
import { Beat07NoCross } from "./scenes/Beat07NoCross";
import { Beat08Island } from "./scenes/Beat08Island";
import { Beat09Storm } from "./scenes/Beat09Storm";
import { Beat10Theories } from "./scenes/Beat10Theories";
import { Beat11StillDigging } from "./scenes/Beat11StillDigging";

/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Roanoke,
  3: Beat03VirginiaDare,
  4: Beat04Armada,
  5: Beat05Deserted,
  6: Beat06Croatoan,
  7: Beat07NoCross,
  8: Beat08Island,
  9: Beat09Storm,
  10: Beat10Theories,
  11: Beat11StillDigging,
};

/** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
const SceneHost: React.FC<{ Scene: React.FC<BeatProps>; durationInFrames: number }> = ({ Scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  return <Scene beatFrame={frame} durationInFrames={durationInFrames} />;
};

const ENDSTING = "shared/sfx/endsting.wav";
const lengthOf = (file: string) => SFX_LEN[file];

export type Ep02Props = { guides?: boolean };

/** Still Unsolved Ep02, "The Lost Colony of Roanoke": one scene per timeline beat, end card, voice, sfx, beds, captions. */
export const Ep02: React.FC<Ep02Props> = ({ guides = false }) => {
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
