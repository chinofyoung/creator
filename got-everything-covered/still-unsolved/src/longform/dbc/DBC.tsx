import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { INK } from "../../kit/inks";
import { ChapterCard } from "../kit/ChapterCard";
import { LongformEndCard } from "../kit/LongformEndCard";
import { LongformTitle } from "../kit/LongformTitle";
import { Stamp } from "../kit/evidence";
import { BEATS } from "./beats";
import { Placeholder } from "./Placeholder";
import { MUSIC, MusicCue, Segment, SEGMENTS, segById, Sfx, wordAt, wordEnd } from "./timeline";

/**
 * LF01 "D.B. Cooper: The Man Who Jumped" (Still Unsolved longform): 1920x1080, 30 fps, length from the timeline.
 *
 * Layers (bottom to top): picture (one Sequence per timeline segment), music (music.json; empty for LF01),
 * ambience beds + SFX (timeline sfx[]), VO (one Audio per beat at voStartFrame).
 */

const TITLE = "D.B. Cooper";
const SUBTITLE = "The Man Who Jumped";
const TAB = "Still Unsolved · Case File";
/** Cards start a few frames into their entrance so the tab label is fully typed by the 15% review frame. */
const TITLE_ENTER = -20;
const CHAPTER_ENTER = -4;

/** Kit cards hold still once settled, so they get a slow 4% push to keep the picture alive. */
const Push: React.FC<{ dur: number; children: React.ReactNode }> = ({ dur, children }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [1, 1.04], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};

const titleCase = (s: string) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

const Picture: React.FC<{ seg: Segment }> = ({ seg }) => {
  const dur = seg.durationFrames;
  if (seg.kind === "title")
    return (
      <Push dur={dur}>
        <LongformTitle title={TITLE} subtitle={SUBTITLE} tab={TAB} kicker="Northwest Flight 305" enterFrame={TITLE_ENTER} />
      </Push>
    );
  if (seg.kind === "end")
    return (
      <Push dur={dur}>
        {/* CASE OPEN was stamped on screen at the end of 5.18: here it is already on the card (no second drop, no sfx) */}
        {/* entered 40 frames before the cut: folder settled and tagline typed at f0, so the static stamp never floats over a sliding folder */}
        <LongformEndCard enterFrame={-40} stamp={false} />
        <Stamp text="CASE OPEN" x={1370} y={330} rot={8} size={72} landFrame={-100} />
      </Push>
    );
  if (seg.kind === "chapter") {
    const [num, name] = (seg.label ?? "").split("·").map((x) => x.trim());
    return (
      <Push dur={dur}>
        <ChapterCard number={titleCase(num)} title={titleCase(name ?? "")} enterFrame={CHAPTER_ENTER} />
      </Push>
    );
  }
  const Scene = BEATS[seg.id] ?? Placeholder;
  return <Scene seg={seg} />;
};

// ---------------------------------------------------------------------------------------------- audio

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const SFX_FADE = 15;

/**
 * Mix gains (Task 5 audio-level check; no music in LF01). The VO is loudnormed per clip to −16 LUFS and plays at
 * VO_GAIN. Ambience beds (rain, cabin hum, jet whine, wind, lapping water, helicopter) and one-shot foley
 * (paper, typewriter, pin, stamp, folder...) each get one multiplier on top of their timeline volume, set so the
 * raw mix lands in −18..−16 LUFS integrated with the beds well under the voice. See task-5-report.md.
 */
const VO_GAIN = 1.0;
const BED_GAIN = 1.0;
const SFX_GAIN = 0.8;
const BEDS = new Set([
  "lf01/sfx/rainloop.wav",
  "lf01/sfx/cabinhum.wav",
  "lf01/sfx/jetwhine.wav",
  "lf01/sfx/windroar.wav",
  "lf01/sfx/lapping.wav",
  "lf01/sfx/helicopter.wav",
]);

/**
 * Picture-synced retimes: `${segId}#${sfxIndex}` -> beat-local frame. The timeline places one-shots on word
 * starts; a few marks land a little later in the picture (stamps after the keyword ends), so their sound
 * follows. Keep these in step with the scenes (same wordEnd + offset).
 */
const SFX_RETIME: Record<string, () => number> = {
  /** C.5 UNSOLVED stamp: lands at the end of "who was he?" + 2. */
  "C.5#1": () => wordEnd("C.5", "he?") + 2,
  /** Title: LongformTitle's stamp lands at its f92, i.e. beat frame 92 + TITLE_ENTER (the timeline had it at f4). */
  "T#0": () => 92 + TITLE_ENTER,
  /** 1.6 red pin: lands at the end of "bomb" + 2. */
  "1.6#0": () => wordEnd("1.6", "bomb") + 2,
  /** 2.6 FLIGHT INSTRUCTIONS: two typewriter hits moved to where their lines start typing (no half-typed line in a review frame). */
  "2.6#3": () => 154,
  "2.6#5": () => 264,
  /** 2.13 GONE stamp: lands at the end of "money." + 2. */
  "2.13#1": () => wordEnd("2.13", "money.") + 2,
  /** 3.4 NO TRACE stamp: lands at the end of "money." + 2. */
  "3.4#0": () => wordEnd("3.4", "money.") + 2,
  /** 3.8 CAUGHT stamps: the first two land after "jumped." and "None". */
  "3.8#0": () => wordEnd("3.8", "jumped.") + 2,
  "3.8#1": () => wordEnd("3.8", "None") + 2,
  /** 3.2 typewriter: the "LAKE MERWIN · LEWIS RIVER" tag drops at Merwin + 8 and starts typing 5 frames later. */
  "3.2#0": () => wordAt("3.2", "Merwin") + 13,
  /** Chapter 4 */
  "4.3#0": () => wordAt("4.3", "About") + 1, // the 3 BUNDLES tag starts typing (enter About - 4, +5)
  "4.4#0": () => wordEnd("4.4", "matched.") + 2, // MATCH stamp
  "4.8#0": () => wordEnd("4.8", "surfaced.") + 2, // UNPROVEN stamp
  "4.9#0": () => wordAt("4.9", "partial") - 7, // PARTIAL PROFILE tag types (drops at partial - 12)
  "4.10#0": () => wordAt("4.10", "cerium") + 5, // CERIUM / STRONTIUM / PURE TITANIUM tags type
  "4.10#1": () => wordAt("4.10", "strontium,") + 5,
  "4.10#2": () => wordAt("4.10", "pure") + 5,
  "4.11#0": () => wordEnd("4.11", "industry.") + 2, // UNPROVEN stamp on the theory card
  /** Chapter 5 */
  "5.4#0": () => wordEnd("5.4", "out.") + 2, // RULED OUT (McCoy)
  "5.6#0": () => wordEnd("5.6", "out.") + 2, // RULED OUT (Weber)
  "5.8#0": () => wordEnd("5.8", "plane.") + 2, // NOT A MATCH (Christiansen)
  "5.9#0": () => wordEnd("5.9", "proven.") + 2, // UNPROVEN
  "5.12#1": () => wordAt("5.12", "no"), // second typed line, NO HELP ON THE GROUND
  "5.13#0": () => wordEnd("5.13", "found.") + 2, // UNPROVEN on THEORY 1 (THEORY 2's is in SFX_EXTRA)
  "5.14#0": () => wordAt("5.14", "indicted"), // the caption starts typing
  "5.18#1": () => wordEnd("5.18", "alive.") + 2, // CASE OPEN
};

/**
 * One-shots the timeline does not have: marks that land silently otherwise. `[segId, beat-local frame, file,
 * volume]`; the frame follows the scene's landFrame (keep in step with the scenes).
 */
const STAMP = "lf01/sfx/stamp.wav";
const SFX_EXTRA: [string, () => number, string, number][] = [
  /** 2.11 JUMPED (BELIEVED): lands at the end of "jumped." + 2. */
  ["2.11", () => wordEnd("2.11", "jumped.") + 2, STAMP, 0.7],
  /** 3.1 NORJAK on the case folder: lands at the end of "nor-jack." + 2. */
  ["3.1", () => wordEnd("3.1", "nor-jack.") + 2, STAMP, 0.7],
  /** 3.8 the last two CAUGHT stamps: after "got" + 3 and "away." + 1. */
  ["3.8", () => wordEnd("3.8", "got") + 3, STAMP, 0.6],
  ["3.8", () => wordEnd("3.8", "away.") + 1, STAMP, 0.75],
  /** 5.13 the second UNPROVEN, on THEORY 2. */
  ["5.13", () => wordEnd("5.13", "found.") + 10, STAMP, 0.7],
];

const SfxClip: React.FC<{ s: Sfx; at: number }> = ({ s, at }) => {
  const base = (BEDS.has(s.file) ? BED_GAIN : SFX_GAIN) * (s.volume ?? 0.6);
  if (s.durationFrames) {
    const len = s.durationFrames;
    const fade = Math.min(SFX_FADE, len);
    return (
      <Sequence from={at} durationInFrames={len} layout="none">
        <Audio src={staticFile(s.file)} volume={(f) => base * clamp01((len - f) / fade)} />
      </Sequence>
    );
  }
  return (
    <Sequence from={at} layout="none">
      <Audio src={staticFile(s.file)} volume={base} />
    </Sequence>
  );
};

const sfxAt = (seg: Segment, s: Sfx, i: number) => {
  const r = SFX_RETIME[`${seg.id}#${i}`];
  return r ? seg.startFrame + r() : s.atFrame;
};

/** Music (none in LF01's music.json); kept so a bed can be added without touching the composition. */
const MusicClip: React.FC<{ m: MusicCue }> = ({ m }) => {
  const len = m.endFrame - m.startFrame;
  const vol = (f: number) => {
    const fin = m.fadeInFrames > 0 ? clamp01((f + 1) / m.fadeInFrames) : 1;
    const fout = m.fadeOutFrames > 0 ? clamp01((len - f) / m.fadeOutFrames) : 1;
    return m.volume * fin * fout;
  };
  return (
    <Sequence from={m.startFrame} durationInFrames={len} layout="none">
      <Audio src={staticFile(m.file)} loop={m.loop} volume={vol} />
    </Sequence>
  );
};

export const DBC: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: INK }}>
    {SEGMENTS.map((seg) => (
      <Sequence key={seg.id} from={seg.startFrame} durationInFrames={seg.durationFrames} premountFor={30} name={seg.id}>
        <Picture seg={seg} />
      </Sequence>
    ))}
    {MUSIC.map((m, i) => (
      <MusicClip key={`m${i}`} m={m} />
    ))}
    {SEGMENTS.flatMap((seg) => seg.sfx.map((s, i) => <SfxClip key={`${seg.id}-sfx${i}`} s={s} at={sfxAt(seg, s, i)} />))}
    {SFX_EXTRA.map(([id, at, file, volume], i) => {
      const seg = segById(id);
      const f = seg.startFrame + at();
      return <SfxClip key={`x${i}`} s={{ file, atFrame: f, volume }} at={f} />;
    })}
    {SEGMENTS.filter((s) => s.audio).map((seg) => (
      <Sequence key={`${seg.id}-vo`} from={seg.voStartFrame ?? seg.startFrame} layout="none" name={`VO ${seg.id}`}>
        <Audio src={staticFile(seg.audio as string)} volume={VO_GAIN} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
