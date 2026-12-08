import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { ink } from "../../kit/palette";
import { ChapterCard } from "../kit/ChapterCard";
import { LongformEndCard } from "../kit/LongformEndCard";
import { LongformTitle } from "../kit/LongformTitle";
import { BEATS } from "./beats";
import { Placeholder } from "./Placeholder";
import { MUSIC, MusicCue, Segment, SEGMENTS, Sfx, VO_SPANS } from "./timeline";

/**
 * LF02 "The Newspaper That Found Life on the Moon": 1920x1080, 30 fps, 14560 frames (8:05).
 *
 * Layers (bottom to top): picture (one Sequence per timeline segment), music beds + stings (music.json),
 * SFX (timeline sfx[]), VO (one Audio per beat at voStartFrame).
 */

const TITLE = "The Newspaper That Found Life on the Moon";
const NUMERAL: Record<string, string> = { "1": "I", "2": "II", "3": "III", "4": "IV" };
const titleCase = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

/** Kit cards hold still once settled, so they get a slow 4% push to keep the picture alive. */
const Push: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [1, 1.04], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};

const Picture: React.FC<{ seg: Segment }> = ({ seg }) => {
  const dur = seg.durationFrames;
  if (seg.kind === "title")
    return (
      <Push dur={dur}>
        <LongformTitle title={TITLE} ribbon="Weird History" enterFrame={0} />
      </Push>
    );
  if (seg.kind === "end")
    return (
      <Push dur={dur}>
        <LongformEndCard enterFrame={0} />
      </Push>
    );
  if (seg.kind === "chapter") {
    const [num, name] = (seg.label ?? "").split("·").map((x) => x.trim());
    return (
      <Push dur={dur}>
        <ChapterCard number={titleCase(num)} word={NUMERAL[seg.chapter ?? ""]} title={titleCase(name ?? "")} enterFrame={0} />
      </Push>
    );
  }
  const Scene = BEATS[seg.id] ?? Placeholder;
  return <Scene seg={seg} />;
};

// ---------------------------------------------------------------------------------------------- audio

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const SFX_VOLUME = 0.6;
const SFX_FADE = 15;

const SfxClip: React.FC<{ s: Sfx }> = ({ s }) => {
  const base = MIX_GAIN * (s.volume ?? SFX_VOLUME);
  if (s.durationFrames) {
    const len = s.durationFrames;
    const fade = Math.min(SFX_FADE, len);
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

/**
 * Music levels. music.json volumes are Task 2 placeholders (beds 0.12, stings 0.5); LF02 overrides them here per
 * file, set in Task 4's audio-level check so the VO-to-music gap matches LF01 (bed ≈ 12 dB under the VO) and the
 * raw mix lands at −18..−16 LUFS. The beds differ a lot in their own loudness (parlour −20.2, wonder −14.4 LUFS),
 * so each gets its own level UNDER narration. Away from VO (title, chapter cards, long holds) beds lift by
 * BED_LIFT. A frame counts as "under VO" within DUCK_PAD frames of any VO span, so the gaps between beats stay
 * ducked (no pumping); the lift ramps over DUCK_RAMP frames.
 */
const MUSIC_LEVEL: Record<string, number> = {
  "lf02/music/bed-parlour.mp3": 0.42,
  "lf02/music/bed-wonder.mp3": 0.22,
  "lf02/music/sting-short.mp3": 1.0,
};
/**
 * Whole-mix trim. With the levels above the raw mix measured −16.0 LUFS integrated (Task 4, ebur128 on
 * out/lf02-audio-check.wav), right on the edge of the −18..−16 window; MIX_GAIN 0.89 (−1.0 dB) on VO, music and
 * SFX alike keeps every ratio and lands it at −17.0 LUFS.
 */
const MIX_GAIN = 0.89;
const VO_GAIN = 1.0 * MIX_GAIN;
const BED_LIFT = 1.9;
const DUCK_PAD = 20;
const DUCK_RAMP = 18;
const distToVo = (abs: number) => {
  let d = Infinity;
  for (const [a, b] of VO_SPANS) {
    if (abs >= a && abs < b) return 0;
    d = Math.min(d, abs < a ? a - abs : abs - b);
  }
  return d;
};
const duck = (abs: number) => 1 + (BED_LIFT - 1) * clamp01((distToVo(abs) - DUCK_PAD) / DUCK_RAMP);

const MusicClip: React.FC<{ m: MusicCue }> = ({ m }) => {
  const len = m.endFrame - m.startFrame;
  const isBed = m.loop;
  const vol = (f: number) => {
    const fin = m.fadeInFrames > 0 ? clamp01((f + 1) / m.fadeInFrames) : 1;
    const fout = m.fadeOutFrames > 0 ? clamp01((len - f) / m.fadeOutFrames) : 1;
    return MIX_GAIN * (MUSIC_LEVEL[m.file] ?? m.volume) * fin * fout * (isBed ? duck(m.startFrame + f) : 1);
  };
  return (
    <Sequence from={m.startFrame} durationInFrames={len} layout="none">
      <Audio src={staticFile(m.file)} loop={m.loop} volume={vol} />
    </Sequence>
  );
};

export const LF02: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: ink.outline }}>
    {SEGMENTS.map((seg) => (
      <Sequence key={seg.id} from={seg.startFrame} durationInFrames={seg.durationFrames} premountFor={30} name={seg.id}>
        <Picture seg={seg} />
      </Sequence>
    ))}
    {MUSIC.map((m, i) => (
      <MusicClip key={`m${i}`} m={m} />
    ))}
    {SEGMENTS.flatMap((seg) => seg.sfx.map((s, i) => <SfxClip key={`${seg.id}-sfx${i}`} s={s} />))}
    {SEGMENTS.filter((s) => s.audio).map((seg) => (
      <Sequence key={`${seg.id}-vo`} from={seg.voStartFrame ?? seg.startFrame} layout="none" name={`VO ${seg.id}`}>
        <Audio src={staticFile(seg.audio as string)} volume={VO_GAIN} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
