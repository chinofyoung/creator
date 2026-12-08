import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Route } from "./scenes/Beat02Route";
import { Beat03Crew } from "./scenes/Beat03Crew";
import { Beat04Howland } from "./scenes/Beat04Howland";
import { Beat05Itasca } from "./scenes/Beat05Itasca";
import { Beat06Message } from "./scenes/Beat06Message";
import { Beat07LastCall } from "./scenes/Beat07LastCall";
import { Beat08Search } from "./scenes/Beat08Search";
import { Beat09Theories } from "./scenes/Beat09Theories";
import { Beat10Sonar } from "./scenes/Beat10Sonar";
import { Beat11Unknown } from "./scenes/Beat11Unknown";

/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Route,
  3: Beat03Crew,
  4: Beat04Howland,
  5: Beat05Itasca,
  6: Beat06Message,
  7: Beat07LastCall,
  8: Beat08Search,
  9: Beat09Theories,
  10: Beat10Sonar,
  11: Beat11Unknown,
};

/** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
const SceneHost: React.FC<{ Scene: React.FC<BeatProps>; durationInFrames: number }> = ({ Scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  return <Scene beatFrame={frame} durationInFrames={durationInFrames} />;
};

const ENDSTING = "shared/sfx/endsting.wav";
const lengthOf = (file: string) => SFX_LEN[file];

export type Ep07Props = { guides?: boolean };

/** Still Unsolved Ep07, "Amelia Earhart": one scene per timeline beat, end card, voice, sfx, beds, captions. */
export const Ep07: React.FC<Ep07Props> = ({ guides = false }) => {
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
