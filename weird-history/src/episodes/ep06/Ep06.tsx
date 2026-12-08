import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions, CaptionLine } from "../../kit/Captions";
import { EndCard } from "../../kit/EndCard";
import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
import { beat, BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Treaty } from "./scenes/Beat02Treaty";
import { Beat03Berthier } from "./scenes/Beat03Berthier";
import { Beat04Cages } from "./scenes/Beat04Cages";
import { Beat05Charge } from "./scenes/Beat05Charge";
import { Beat06Climb } from "./scenes/Beat06Climb";
import { Beat07Whips } from "./scenes/Beat07Whips";
import { Beat08Carriage } from "./scenes/Beat08Carriage";
import { Beat09Tame } from "./scenes/Beat09Tame";
import { Beat10Memoirs } from "./scenes/Beat10Memoirs";
import { Beat11Defeated } from "./scenes/Beat11Defeated";

const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Treaty,
  3: Beat03Berthier,
  4: Beat04Cages,
  5: Beat05Charge,
  6: Beat06Climb,
  7: Beat07Whips,
  8: Beat08Carriage,
  9: Beat09Tame,
  10: Beat10Memoirs,
  11: Beat11Defeated,
};

const SFX_VOLUME = 0.6;
/** Ambient beds play quieter than the one-shots: the rabbit-swarm hop under beats 5 and 7. */
const AMBIENT_VOLUME: Record<string, number> = { hop: 0.35 };
/**
 * Clips that would run past their beat: capped at the beat's end and faded out over the last
 * FADE frames. Measured overruns: beat 5 hop +30, beat 7 hop +22, beat 8 carriage +41,
 * beat 11 wahwah +14 frames.
 */
const CAPPED = ["hop", "carriage", "wahwah"];
/**
 * Sfx layered on here rather than in timeline.json: the hop bed under beat 6 (the climb), so the swarm doesn't go
 * silent between beat 5's and beat 7's. It is ambient (0.35) and capped at beat 6's end like the others.
 */
const EXTRA_SFX: Sfx[] = [{ file: "ep06/sfx/hop.wav", atFrame: beat(6).startFrame }];
const FADE = 10;
const keyOf = (file: string, keys: string[]) => keys.find((k) => file.includes(`/${k}.`));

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
  const amb = keyOf(s.file, Object.keys(AMBIENT_VOLUME));
  const capped = keyOf(s.file, CAPPED);
  // a per-entry `volume` in timeline.json wins over the defaults
  const base = s.volume ?? (amb ? AMBIENT_VOLUME[amb] : SFX_VOLUME);
  if (capped) {
    const len = sectionEnd(s.atFrame) - s.atFrame;
    const fade = Math.min(FADE, len);
    return (
      <Sequence from={s.atFrame} durationInFrames={len} layout="none">
        <Audio src={staticFile(s.file)} volume={(f) => base * Math.max(0, Math.min(1, (len - f) / fade))} />
      </Sequence>
    );
  }
  return (
    <Sequence from={s.atFrame} layout="none">
      <Audio src={staticFile(s.file)} volume={base} />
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

/** Weird History Ep 6, "Napoleon's Rabbit Attack": one scene per timeline beat, voice, sfx, captions. */
export const Ep06: React.FC = () => {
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
      {[...beats.flatMap((b) => b.sfx), ...EXTRA_SFX, ...endCard.sfx].map((s, i) => (
        <SfxClip key={`sfx${i}`} s={s} />
      ))}
      <Captions lines={CAPTION_LINES} />
      <SafeAreaGuide />
    </AbsoluteFill>
  );
};
