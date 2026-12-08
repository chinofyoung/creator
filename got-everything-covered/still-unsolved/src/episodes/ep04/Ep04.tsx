import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
import { BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Flannan } from "./scenes/Beat02Flannan";
import { Beat03Keepers } from "./scenes/Beat03Keepers";
import { Beat04LightOut } from "./scenes/Beat04LightOut";
import { Beat05Relief } from "./scenes/Beat05Relief";
import { Beat06Empty } from "./scenes/Beat06Empty";
import { Beat07Oilskins } from "./scenes/Beat07Oilskins";
import { Beat08WestLanding } from "./scenes/Beat08WestLanding";
import { Beat09NoBodies } from "./scenes/Beat09NoBodies";
import { Beat10Theories } from "./scenes/Beat10Theories";
import { Beat11StillShines } from "./scenes/Beat11StillShines";

/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Flannan,
  3: Beat03Keepers,
  4: Beat04LightOut,
  5: Beat05Relief,
  6: Beat06Empty,
  7: Beat07Oilskins,
  8: Beat08WestLanding,
  9: Beat09NoBodies,
  10: Beat10Theories,
  11: Beat11StillShines,
};

/** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
const SceneHost: React.FC<{ Scene: React.FC<BeatProps>; durationInFrames: number }> = ({ Scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  return <Scene beatFrame={frame} durationInFrames={durationInFrames} />;
};

const ENDSTING = "shared/sfx/endsting.wav";
const lengthOf = (file: string) => SFX_LEN[file];

export type Ep04Props = { guides?: boolean };

/** Still Unsolved Ep04, "The Flannan Isles Lighthouse": one scene per timeline beat, end card, voice, sfx, beds, captions. */
export const Ep04: React.FC<Ep04Props> = ({ guides = false }) => {
  const { beats, endCard, ambient } = timeline;
  const sting = endCard.sfx.find((s) => s.file === ENDSTING);
  const oneShots = [...beats.flatMap((b) => b.sfx), ...endCard.sfx.filter((s) => s !== sting)];
  // per-cue hard caps (timeline.json endFrame): SfxTrack caps and fades a clip at its section end
  const caps = new Map(oneShots.filter((s) => s.endFrame !== undefined).map((s) => [s.atFrame, s.endFrame as number]));
  const cueEnd = (at: number) => Math.min(sectionEnd(at), caps.get(at) ?? Infinity);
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
      <SfxTrack cues={oneShots} lengthOf={lengthOf} sectionEnd={cueEnd} />
      <AmbientTrack beds={ambient} fade={10} />

      <CaptionTrack chunks={CAPTIONS} />
      <SafeAreaGuide show={guides} />
    </AbsoluteFill>
  );
};
