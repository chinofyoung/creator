import React from "react";
import { Html5Audio, Sequence, staticFile } from "remotion";
import { buildExtraSfx, EXTRA_SFX_SPEC } from "./sfxCues";
import { MUSIC, MusicCue, SEGMENTS, Sfx, VO_SPANS } from "./timeline";

// Ep01 sound: VO, paper SFX and music. Dialog-first mix (standing rule):
//   * no ambient bed at all; music only from music.json, never above MUSIC_MAX (0.12);
//   * music ducks to DUCK_UNDER of its level while any VO plays (and DUCK_PAD frames either side),
//     ramping back over DUCK_RAMP frames in the gaps, so pauses don't pump;
//   * SFX at their timeline volumes (0.12-0.3), clearly under the voice.
// `muteVo` drops the VO only (Task 9's mix check renders music + SFX alone and compares).

export const MUSIC_MAX = 0.12;
export const DUCK_UNDER = 0.45;
const DUCK_PAD = 8;
const DUCK_RAMP = 15;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

function distToVo(abs: number): number {
  let d = Infinity;
  for (const [a, b] of VO_SPANS) {
    if (abs >= a && abs < b) return 0;
    d = Math.min(d, abs < a ? a - abs : abs - b + 1);
  }
  return d;
}

/** 1 away from VO, DUCK_UNDER under it. */
export function duckGain(abs: number): number {
  return DUCK_UNDER + (1 - DUCK_UNDER) * clamp01((distToVo(abs) - DUCK_PAD) / DUCK_RAMP);
}

/** Music cue volume at a cue-relative frame (exported for tests / the mix check). */
export function musicVolume(m: MusicCue, f: number): number {
  const fin = m.fadeInFrames ? clamp01((f + 1) / m.fadeInFrames) : 1;
  const fout = m.fadeOutFrames ? clamp01((m.durationFrames - f) / m.fadeOutFrames) : 1;
  const duck = m.duckUnderVo ? duckGain(m.startFrame + f) : 1;
  return Math.min(MUSIC_MAX, m.volume) * fin * fout * duck;
}

const MusicClip: React.FC<{ m: MusicCue }> = ({ m }) => (
  <Sequence from={m.startFrame} durationInFrames={m.durationFrames} layout="none" name={`music ${m.file}`}>
    <Html5Audio src={staticFile(m.file)} loop={m.loop} volume={(f) => musicVolume(m, f)} />
  </Sequence>
);

const SfxClip: React.FC<{ s: Sfx }> = ({ s }) => (
  <Sequence from={s.atFrame} durationInFrames={s.durationFrames} layout="none" name={`sfx ${s.file}`}>
    <Html5Audio src={staticFile(s.file)} volume={s.volume} />
  </Sequence>
);

export const ALL_SFX: Sfx[] = [...SEGMENTS.flatMap((s) => s.sfx), ...buildExtraSfx(EXTRA_SFX_SPEC)];

export const Ep01Audio: React.FC<{ muteVo?: boolean }> = ({ muteVo = false }) => (
  <>
    {MUSIC.map((m, i) => (
      <MusicClip key={`m${i}`} m={m} />
    ))}
    {ALL_SFX.map((s, i) => (
      <SfxClip key={`sfx${i}`} s={s} />
    ))}
    {muteVo
      ? null
      : SEGMENTS.filter((s) => s.audio).map((s) => (
          <Sequence key={`vo-${s.id}`} from={s.voStartFrame ?? s.startFrame} layout="none" name={`VO ${s.id}`}>
            <Html5Audio src={staticFile(s.audio as string)} volume={1} />
          </Sequence>
        ))}
  </>
);
