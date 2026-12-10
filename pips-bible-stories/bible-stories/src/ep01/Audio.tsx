import React from "react";
import { allSfx, DUCK_UNDER, duckGain as duckGainFor, EpisodeAudio, MUSIC_MAX, musicVolume as musicVolumeFor } from "../episode/Audio";
import { buildExtraSfx, EXTRA_SFX_SPEC } from "./sfxCues";
import { MUSIC, MusicCue, SEGMENTS, Sfx, VO_SPANS } from "./timeline";

// Ep01 sound: the shared dialog-first EpisodeAudio (src/episode/Audio.tsx) fed with Ep01's timeline, music and
// SFX (timeline.json word-synced cues + the scene-placed ones in sfxCues.ts).
// `muteVo` drops the VO only (Task 9's mix check renders music + SFX alone and compares).

export { DUCK_UNDER, MUSIC_MAX };

/** 1 away from VO, DUCK_UNDER under it. */
export const duckGain = (abs: number): number => duckGainFor(VO_SPANS, abs);

/** Music cue volume at a cue-relative frame (exported for tests / the mix check). */
export const musicVolume = (m: MusicCue, f: number): number => musicVolumeFor(VO_SPANS, m, f);

export const ALL_SFX: Sfx[] = allSfx(SEGMENTS, buildExtraSfx(EXTRA_SFX_SPEC));

export const Ep01Audio: React.FC<{ muteVo?: boolean }> = ({ muteVo = false }) => (
  <EpisodeAudio segments={SEGMENTS} music={MUSIC} voSpans={VO_SPANS} sfx={ALL_SFX} muteVo={muteVo} />
);
