import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { AmbientTrack, CaptionTrack, EndCard, INK, SafeAreaGuide, SfxTrack, VoiceTrack } from "../../kit";
import { AMBIENT, BeatProps, CAPTIONS, SFX_LEN, sectionEnd, timeline, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Kryptos } from "./scenes/Beat02Kryptos";
import { Beat03Letters } from "./scenes/Beat03Letters";
import { Beat04Codes } from "./scenes/Beat04Codes";
import { Beat05Solved } from "./scenes/Beat05Solved";
import { Beat06Messages } from "./scenes/Beat06Messages";
import { Beat07Fourth } from "./scenes/Beat07Fourth";
import { Beat08Clues } from "./scenes/Beat08Clues";
import { Beat09Theories } from "./scenes/Beat09Theories";
import { Beat10Archive } from "./scenes/Beat10Archive";
import { Beat11Open } from "./scenes/Beat11Open";

/** Beat number -> scene (each gets its beat-local frame; see BeatProps). */
const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Kryptos,
  3: Beat03Letters,
  4: Beat04Codes,
  5: Beat05Solved,
  6: Beat06Messages,
  7: Beat07Fourth,
  8: Beat08Clues,
  9: Beat09Theories,
  10: Beat10Archive,
  11: Beat11Open,
};

/** Feeds the scene its beat-local frame (frame 0 = first frame of the beat). */
const SceneHost: React.FC<{ Scene: React.FC<BeatProps>; durationInFrames: number }> = ({ Scene, durationInFrames }) => {
  const frame = useCurrentFrame();
  return <Scene beatFrame={frame} durationInFrames={durationInFrames} />;
};

const ENDSTING = "shared/sfx/endsting.wav";
const lengthOf = (file: string) => SFX_LEN[file];

export type Ep09Props = { guides?: boolean };

/** Still Unsolved Ep09, "Kryptos": one scene per timeline beat, end card, voice, sfx, beds, captions. */
export const Ep09: React.FC<Ep09Props> = ({ guides = false }) => {
  const { beats, endCard } = timeline;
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
      {/* courtyard bed on beats 1-3 merged into one continuous bed (see mergeBeds) */}
      <AmbientTrack beds={AMBIENT} fade={10} />

      <CaptionTrack chunks={CAPTIONS} />
      <SafeAreaGuide show={guides} />
    </AbsoluteFill>
  );
};
