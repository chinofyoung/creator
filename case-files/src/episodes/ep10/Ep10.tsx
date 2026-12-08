import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Island } from "./scenes/Beat02Island";
import { Beat03Hollow } from "./scenes/Beat03Hollow";
import { Beat04Legend } from "./scenes/Beat04Legend";
import { Beat05Accounts } from "./scenes/Beat05Accounts";
import { Beat06Record } from "./scenes/Beat06Record";
import { Beat07Flooded } from "./scenes/Beat07Flooded";
import { Beat08Roosevelt } from "./scenes/Beat08Roosevelt";
import { Beat09Theories } from "./scenes/Beat09Theories";
import { Beat10Study } from "./scenes/Beat10Study";
import { Beat11Unknown } from "./scenes/Beat11Unknown";

/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Island,
  3: Beat03Hollow,
  4: Beat04Legend,
  5: Beat05Accounts,
  6: Beat06Record,
  7: Beat07Flooded,
  8: Beat08Roosevelt,
  9: Beat09Theories,
  10: Beat10Study,
  11: Beat11Unknown,
};

/** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
const SceneHost: React.FC<{ Scene: React.FC<BeatProps>; durationInFrames: number }> = ({ Scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  return <Scene beatFrame={frame} durationInFrames={durationInFrames} />;
};

const ENDSTING = "shared/sfx/endsting.wav";
const lengthOf = (file: string) => SFX_LEN[file];

export type Ep10Props = { guides?: boolean };

/** Still Unsolved Ep10, "The Oak Island Money Pit": one scene per timeline beat, end card, voice, sfx, beds, captions. */
export const Ep10: React.FC<Ep10Props> = ({ guides = false }) => {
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
