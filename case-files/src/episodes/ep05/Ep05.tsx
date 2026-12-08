import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Ticket } from "./scenes/Beat02Ticket";
import { Beat03Note } from "./scenes/Beat03Note";
import { Beat04Demands } from "./scenes/Beat04Demands";
import { Beat05Seattle } from "./scenes/Beat05Seattle";
import { Beat06Jump } from "./scenes/Beat06Jump";
import { Beat07Search } from "./scenes/Beat07Search";
import { Beat08Ransom } from "./scenes/Beat08Ransom";
import { Beat09Questions } from "./scenes/Beat09Questions";
import { Beat10Theories } from "./scenes/Beat10Theories";
import { Beat11Unknown } from "./scenes/Beat11Unknown";

/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Ticket,
  3: Beat03Note,
  4: Beat04Demands,
  5: Beat05Seattle,
  6: Beat06Jump,
  7: Beat07Search,
  8: Beat08Ransom,
  9: Beat09Questions,
  10: Beat10Theories,
  11: Beat11Unknown,
};

/** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
const SceneHost: React.FC<{ Scene: React.FC<BeatProps>; durationInFrames: number }> = ({ Scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  return <Scene beatFrame={frame} durationInFrames={durationInFrames} />;
};

const ENDSTING = "shared/sfx/endsting.wav";
const RAIN = "ep05/sfx/rain.wav";
const lengthOf = (file: string) => SFX_LEN[file];

export type Ep05Props = { guides?: boolean };

/** Still Unsolved Ep05, "D.B. Cooper": one scene per timeline beat, end card, voice, sfx, beds, captions. */
export const Ep05: React.FC<Ep05Props> = ({ guides = false }) => {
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
      <AmbientTrack beds={ambient.filter((b) => b.file !== RAIN)} fade={10} />
      {/* the rain bed runs unbroken across the beat 6/7 cut; long fades so it eases in and out */}
      <AmbientTrack beds={ambient.filter((b) => b.file === RAIN)} fade={30} />

      <CaptionTrack chunks={CAPTIONS} />
      <SafeAreaGuide show={guides} />
    </AbsoluteFill>
  );
};
