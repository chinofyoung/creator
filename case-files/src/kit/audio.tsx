import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { clamp01 } from "./anim";

/** A one-shot cue. `atFrame` is absolute; `file` is relative to public/. */
export type SfxCue = { file: string; atFrame: number; volume?: number };
/** A looped bed over [startFrame, startFrame + durationInFrames). */
export type AmbientBed = { file: string; startFrame: number; durationInFrames: number; volume?: number; loop?: boolean };

/**
 * One-shot sfx. `lengthOf(file)` gives each clip's length in frames (measured); a clip that would run
 * past `sectionEnd(atFrame)` (the end of the beat it starts in) is capped there with a `fade`-frame
 * fade-out. A per-cue `volume` wins over `defaultVolume`.
 */
export const SfxTrack: React.FC<{
  cues: SfxCue[];
  lengthOf: (file: string) => number | undefined;
  sectionEnd: (atFrame: number) => number;
  defaultVolume?: number;
  fade?: number;
}> = ({ cues, lengthOf, sectionEnd, defaultVolume = 0.8, fade = 10 }) => (
  <>
    {cues.map((s, i) => {
      const base = s.volume ?? defaultVolume;
      const len = lengthOf(s.file) ?? Infinity;
      const room = sectionEnd(s.atFrame) - s.atFrame;
      if (len <= room) {
        return (
          <Sequence key={i} from={s.atFrame} durationInFrames={Number.isFinite(len) ? len : room} layout="none" name={`sfx ${s.file}`}>
            <Audio src={staticFile(s.file)} volume={base} />
          </Sequence>
        );
      }
      const f0 = Math.max(1, Math.min(fade, room));
      return (
        <Sequence key={i} from={s.atFrame} durationInFrames={room} layout="none" name={`sfx ${s.file} (capped)`}>
          <Audio src={staticFile(s.file)} volume={(f) => base * clamp01((room - f) / f0)} />
        </Sequence>
      );
    })}
  </>
);

/** Looped ambient beds, each faded in and out over `fade` frames at its edges. */
export const AmbientTrack: React.FC<{ beds: AmbientBed[]; fade?: number }> = ({ beds, fade = 10 }) => (
  <>
    {beds.map((b, i) => {
      const v = b.volume ?? 0.2;
      const d = b.durationInFrames;
      const f0 = Math.max(1, Math.min(fade, Math.floor(d / 2)));
      return (
        <Sequence key={i} from={b.startFrame} durationInFrames={d} layout="none" name={`bed ${b.file}`}>
          <Audio
            src={staticFile(b.file)}
            loop={b.loop ?? true}
            // "extend": the volume curve sees the bed-relative frame, not the loop-local one, so the
            // fades happen once at the bed's edges instead of on every loop restart
            loopVolumeCurveBehavior="extend"
            volume={(f) => v * clamp01(Math.min((f + 1) / f0, (d - f) / f0))}
          />
        </Sequence>
      );
    })}
  </>
);

/**
 * Voice clips, one per beat, each capped at its beat's end (with a short fade) if it would overrun.
 */
export const VoiceTrack: React.FC<{
  clips: { file: string; startFrame: number; lengthFrames: number; sectionEnd: number }[];
  volume?: number;
  fade?: number;
}> = ({ clips, volume = 1, fade = 6 }) => (
  <>
    {clips.map((c, i) => {
      const room = c.sectionEnd - c.startFrame;
      const capped = c.lengthFrames > room;
      const len = capped ? room : c.lengthFrames;
      return (
        <Sequence key={i} from={c.startFrame} durationInFrames={len} layout="none" name={`vo ${c.file}`}>
          <Audio src={staticFile(c.file)} volume={capped ? (f) => volume * clamp01((len - f) / fade) : volume} />
        </Sequence>
      );
    })}
  </>
);
