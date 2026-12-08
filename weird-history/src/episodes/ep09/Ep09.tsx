import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Captions, CaptionLine } from "../../kit/Captions";
import { EndCard } from "../../kit/EndCard";
import { SafeAreaGuide } from "../../kit/SafeAreaGuide";
import { BeatProps, Sfx, timeline, VO_SEGMENTS, voEndFrame } from "./timeline";
import { Beat01Hook } from "./scenes/Beat01Hook";
import { Beat02Lubang } from "./scenes/Beat02Lubang";
import { Beat03Orders } from "./scenes/Beat03Orders";
import { Beat04WarEnds } from "./scenes/Beat04WarEnds";
import { Beat05Leaflets } from "./scenes/Beat05Leaflets";
import { Beat06Decades } from "./scenes/Beat06Decades";
import { Beat07Memorial } from "./scenes/Beat07Memorial";
import { Beat08Found } from "./scenes/Beat08Found";
import { Beat09Refuses } from "./scenes/Beat09Refuses";
import { Beat10Order } from "./scenes/Beat10Order";
import { Beat11Over } from "./scenes/Beat11Over";

const SCENES: Record<number, React.FC<BeatProps>> = {
  1: Beat01Hook,
  2: Beat02Lubang,
  3: Beat03Orders,
  4: Beat04WarEnds,
  5: Beat05Leaflets,
  6: Beat06Decades,
  7: Beat07Memorial,
  8: Beat08Found,
  9: Beat09Refuses,
  10: Beat10Order,
  11: Beat11Over,
};

const SFX_VOLUME = 0.6;
/**
 * Ambient beds play at their own lowered level: the jungle bed (beats 1, 5, 6, 8) sits at 0.3. Every jungle
 * entry in timeline.json also carries `volume: 0.3`, and a per-entry `volume` always wins.
 */
const AMBIENT_VOLUME: Record<string, number> = { jungle: 0.3 };
/**
 * One-shots that would run past their beat: capped at the beat's end with a FADE-frame fade.
 * Measured (ffprobe): rustle.wav is 1.48 s from 1244, so it would run +14 f into beat 9 (ends 1289, beat 8
 * ends 1275). Every other clip ends inside its beat: slam 1.0 s → 32, stamp 0.6 s (247 → 265, 415 → 433, 1558 → 1576), paper 1.48 s → 551,
 * leaflets 2.0 s → 663, pages 2.48 s → 916 (< 923), end-card ding 1.0 s → 1803.
 * Beats 7 and 11 have no sfx at all.
 */
const CAPPED = ["rustle"];
const FADE = 10;
/**
 * Beds that loop to fill their whole beat: jungle.wav is only 4.0 s (120 f) but beats 1, 5, 6 and 8 run
 * 148–235 f, so a single play stopped mid-beat. It is laid back to back (LOOP_LEN-frame copies) from its
 * entry to the end of its beat, at the same level, and faded out over the beat's last FADE frames.
 */
const LOOPED: Record<string, number> = { jungle: 120 };
const keyOf = (file: string, keys: string[]) => keys.find((k) => file.includes(`/${k}.`));
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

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
  // a per-entry `volume` in timeline.json wins over the defaults
  const base = s.volume ?? (amb ? AMBIENT_VOLUME[amb] : SFX_VOLUME);
  const loopKey = keyOf(s.file, Object.keys(LOOPED));
  if (loopKey) {
    const len = sectionEnd(s.atFrame) - s.atFrame;
    const step = LOOPED[loopKey];
    const fade = Math.min(FADE, len);
    return (
      <>
        {Array.from({ length: Math.ceil(len / step) }, (_, k) => (
          <Sequence key={k} from={s.atFrame + k * step} durationInFrames={Math.min(step, len - k * step)} layout="none">
            <Audio src={staticFile(s.file)} volume={(f) => base * clamp01((len - (k * step + f)) / fade)} />
          </Sequence>
        ))}
      </>
    );
  }
  if (keyOf(s.file, CAPPED)) {
    const len = sectionEnd(s.atFrame) - s.atFrame;
    const fade = Math.min(FADE, len);
    return (
      <Sequence from={s.atFrame} durationInFrames={len} layout="none">
        <Audio src={staticFile(s.file)} volume={(f) => base * clamp01((len - f) / fade)} />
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

/** Weird History Ep 9, "The Soldier Who Kept Fighting" (Hiroo Onoda): one scene per timeline beat, voice, sfx, captions. */
export const Ep09: React.FC = () => {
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
