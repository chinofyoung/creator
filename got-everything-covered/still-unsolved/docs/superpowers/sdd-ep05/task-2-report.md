# Task 2 report - Ep05 D.B. Cooper voice, SFX, timeline

Status: DONE. Files in episodes/ep05-db-cooper/ (SCRIPT.md, lines.json, scripts/, timeline.json, audio-report.md, ep05-narration-preview.mp3) and public/ep05/{vo,sfx}.

- Voice: Brian, eleven_v4, 0.45/0.75/0.35, boost on, speed 1.0. 894 TTS chars, 11 VO clips. Key read from env only.
- Tests: RED (ModuleNotFoundError before build_timeline.py copied), GREEN 6/6 OK.
- Timeline: gap 0.25, extra_gaps {6: 0.6, 11: 0.8}, end card 90 frames. totalFrames 1925 (64.17 s); under 1980, no shrinking needed. Beats start/frames: 1 0/205, 2 205/167, 3 372/141, 4 513/122, 5 635/182, 6 817/174, 7 991/111, 8 1102/197, 9 1299/103, 10 1402/162, 11 1564/271, end card 1835/90.
- Preview mp3 is VO only at each voStartFrame (59.7 s, no end card).
- Ambient: roomtone 0.18 whole video; cabin 0.22 at frames 0-635 (beats 1-4) and 817-991 (beat 6); rain 0.2 at 817-1102 (beats 6-7).
- SFX placement: absolute frames, per-beat comments in build_timeline.py place_sfx. windrush at frame 910 (beat 6 VO + 3.1 s, "lowered the rear stairs", vol 0.5). CASE OPEN stamp at 1792, one frame after the last VO word ends (1791). Folder 1744. No SFX overruns.
- Offsets from silencedetect phrase boundaries; word onsets inside a phrase are estimates. Audio analysed, not listened to.

## Levels (new SFX)
| SFX | LUFS | peak dBFS | duration | notes |
|---|---|---|---|---|
| ep05/cabin (loop bed) | -18.3 | -7.7 | 4.4 s | raw was -11 LUFS (louder than target), so loopable() now allows negative static gain (floor -30 dB) to hit -20 LUFS pre-crossfade; no silence gaps (silencedetect -45 dB, 0.3 s: none) |
| ep05/rain (loop bed) | -18.3 | -3.6 | 4.4 s | same fix; no silence gaps |
| ep05/windrush (one-shot) | -25.0 | -15.0 | 2.0 s | lead 0, gain_db -13 (raw -12.9 LUFS); no leading silence detected |

First-take beds were not silent, so no "steady, continuous" regeneration was needed (prompts already contained it).
Shared foley untouched. gen_audio.py skips existing wavs; raw mp3s cached in scripts/raw.

## Changes vs Ep03 scripts
- gen_audio.py: ep05 paths, loop list (roomtone, cabin, rain), loopable() gain clamp min -30 instead of 0.
- build_timeline.py: ep05 paths, VOL/ambient/place_sfx rewritten, extra_gaps {6: 0.6, 11: 0.8}.

## Concerns
- Timeline is 64.2 s, above the 55-62 s target but within the accepted 66 s.
- Beds sit at about -18 LUFS rather than exactly -20 (seam crossfade changes integrated level slightly).
