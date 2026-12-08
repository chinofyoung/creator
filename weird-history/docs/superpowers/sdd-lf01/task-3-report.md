# Task 3 report: narration, SFX, music, timeline

**Status: DONE_WITH_CONCERNS.** The main concern is the total length, 7:15, which is under the 9–12 min target.

## Files
episodes/lf01-poyais/:
- `lines.json`: 56 beats {id, chapter, caption, tts, visual}, plus chapter labels, sfx and music prompts. Built from SCRIPT.md (fact-checked final) by `scripts/make_lines.py`, which reads the beat tables after "### Cold open" so the change table is skipped.
- `scripts/gen_audio.py`: idempotent, `[vo|sfx|music] [--redo ID]`. VO uses `/v1/text-to-speech/{voice}/with-timestamps` and saves `alignment/<ID>.json` for all 56 beats. SFX are reused or generated; music comes from `/v1/music`.
- `scripts/build_timeline.py`: `plan_segments()` builds the timeline; also does SFX placement from word alignment and writes music cues.
- `scripts/test_build_timeline.py` (12 tests), `scripts/check_vo.py` (duration check).
- `timeline.json`, `music.json`, `audio-report.md`, `lf01-narration-preview.mp3`, `alignment/*.json`.
- `scripts/raw/`: raw mp3s; `scripts/raw/rejected/`: the first 4.2 take.

public/lf01/: `vo/<ID>.wav` (56 files, 48 kHz stereo, silence-trimmed), `sfx/*.wav` (17 files), `music/{bed-wry,bed-sombre,sting}.mp3`.

## Tests
- RED: `test_build_timeline.py` was written first and failed with `ImportError: cannot import name 'plan_segments'`, because the copied ep07 file only had `plan_beats`.
- GREEN: 12 tests pass. They cover:
  - order and kinds
  - title 150 frames right after the last C beat
  - a 90-frame chapter card before each chapter's first beat
  - end card 180 frames
  - no audio on non-VO segments
  - contiguous integer frames with no overlap
  - VO fits inside its segment
  - gap, lead-in and tail maths
  - extra_gaps only extend their own beat and shift the later ones
  - an extra_gaps key for a beat that doesn't exist raises KeyError

## timeline.json schema
A top-level array in play order (C.1–C.6, T, ch1, 1.1–1.8, ch2, 2.1–2.18, ch3, 3.1–3.13, ch4, 4.1–4.11, E):
```
{ id: "C.1"|"T"|"ch1".."ch4"|"2.14"|"E",
  kind: "vo"|"title"|"chapter"|"end",
  chapter?: "C"|"1".."4",
  startFrame: int, durationFrames: int,          // absolute, 30 fps, contiguous
  audio?: "lf01/vo/<ID>.wav",                    // vo only, relative to public/ (staticFile)
  voStartFrame?: int, voDurationSec?: number,    // vo only; voStartFrame = startFrame except C.1 (+9)
  caption?: string,                              // vo only
  label?: "CHAPTER ONE · THE SOLDIER",           // chapter only
  sfx: [{file: "lf01/sfx/x.wav", atFrame: int (absolute), volume?: number, durationFrames?: int (cap; fade last ~15f)}] }
```
`music.json`: `[{file, startFrame, endFrame, loop, volume, fadeInFrames, fadeOutFrames, note}]`, with absolute frames.

## Duration
totalFrames **13058 = 7:15.27**. Settings are exactly as briefed: gap 0.35 and the extra gaps C.4 0.8, C.5 0.6, C.6 0.4, 3.10 1.5, 3.11 1.0, 4.9 0.8. George at speed 1.05 reads about 2.66 words/s, so this script yields about 6:35 of VO plus cards. Reaching 9 min would need about 105 s more: more script, slower speed, or longer holds. Lines were not cut or padded, as the brief requires.
Chapter starts: Cold open 0:00, Ch1 0:35, Ch2 1:46, Ch3 4:10, Ch4 5:41, end card 7:09.

## SFX and music
Full list and placement are in `episodes/lf01-poyais/audio-report.md`.
- Generated: seawaves, rain, jungle, ship, crowd, press, splash.
- Reused: slam, stamp, whoosh, ding, wind (unused), gavel, quill, coins, pages, carriage.
- 3.7–3.11 have ambience only, and 3.10 has nothing.
- The music API is available: bed-wry 150 s, bed-sombre 60 s, sting 6.1 s.
- Music is out for 3.10–3.11; the sombre bed covers 3.7–3.9 and the wry bed returns at 3.12.

## Regenerated lines
- 4.2 was flagged at 0.59× the median words/s. The cause is deliberate pauses between its three short sentences. It was regenerated once and came back essentially the same (3.83 s against 3.84 s); the new take is kept.
- No other line fell outside 0.82–1.25×.

## Concerns
1. Total length is 7:15, below the 9–12 min target. This is the controller's call.
2. Nothing was listened to. Pronunciation of Poyais, Cacique, Kennersley and Leith is unverified, and so is whether the music beds are purely instrumental.
3. The 6.1 s sting is cut to 3 s on the chapter cards (15-frame fade). A shorter sting may sound cleaner.
4. Captions keep "Cazique"; only the TTS uses "Cacique".
5. Alignment word ends run about 0.1–0.2 s long; word starts are reliable.

## Extension

**Status: DONE_WITH_CONCERNS.** The new total is 8:49, 11 s under the 9:00 floor.

What changed:
- **New lines:** all 11 extension lines from SCRIPT.md (2.10a, 2.10b, 3.2a, 3.6a, 3.6b, 3.8a, 3.9a, 4.5a, 4.6a, 4.7a, 4.9a) were generated with George's settings unchanged. Generation was idempotent, so the 56 originals were untouched (I checked that their TTS text was identical). Alignment is saved for all of them; there are now 67 VO wavs and 67 alignment files.
  - TTS adds "1837" -> "eighteen thirty-seven".
  - 1,187 TTS chars.
  - The duration check is clean: 0.87–1.12× the median. Nothing was regenerated.
- **make_lines.py:** the beat-ID regex now accepts a letter suffix (`\d\.\d+[a-z]?`), and the count assert is 67.
- **build_timeline.py:**
  - New `beat_key()` orders C first, then (chapter, number, suffix), so 2.10 < 2.10a < 2.10b < 2.11. `plan_segments` sorts with it.
  - Default gap 0.35 -> **0.5 s**, chapter cards 90 -> **120 frames**.
  - extra_gaps are kept: C.4 0.8, C.5 0.6, C.6 0.4, 3.10 1.5, 3.11 1.0, 4.9 0.8.
- **Tests:**
  - Updated first. RED step 1: `ImportError: beat_key`. RED step 2: with `beat_key` added but defaults unchanged, 3 failures (120-frame cards, 0.5 s default gap, extra-gap maths at the new gap).
  - GREEN: **17/17 pass**. Five tests are new: the default gap, `beat_key` order, sorting of shuffled input, suffix beats staying in their chapter with no extra card, and an extra gap on a suffix beat.
- **Sting:** a new ElevenLabs music generation, `public/lf01/music/sting-short.mp3`, trimmed to 2.9 s with a 0.5 s fade. Its sound decays naturally by about 1.6 s. It plays whole on the title (150 f) and chapter cards (120 f), so nothing gets cut hard. The old 6.1 s `sting.mp3` is kept but unused.
- **SFX for the new beats:**
  - 2.10a quill on "commissions"; 2.10b stamp on "coat"
  - 3.6b ship ambience
  - 4.5a pages on "crash"
  - 3.2a, 3.6a, 3.8a, 3.9a, 4.6a, 4.7a and 4.9a have no hits
  - Ambience caps were extended so rain covers 3.7–3.8a and seawaves runs from 3.9 into 3.9a; no ambience reaches 3.10.
- **Music:** wry bed to the start of 3.7, sombre bed 3.7–3.9a, silence for 3.10–3.11, wry bed from 3.12 to the end. All rebased to the new frames in music.json.
- **Rebuilt:** timeline.json (same schema; 67 VO beats + T + 4 chapter cards + E), music.json, audio-report.md (v2), and lf01-narration-preview.mp3 (8:49).

**New total: 15871 frames = 8:49.03.**
Chapter starts: 0:00 / Ch1 0:36 / Ch2 1:49 / Ch3 4:30 / Ch4 6:40 / end card 8:43.

Concerns:
1. 8:49 is 11 s under the 9-minute floor. Options: an extra gap here and there, a gap of ~0.65 s (each +0.1 s of gap adds about 6.7 s), or a longer end card.
2. Nothing was listened to, including the new sting and the new lines.
3. 4.2 is still flagged by the duration check; that is intentional pacing, already regenerated once in v1.
