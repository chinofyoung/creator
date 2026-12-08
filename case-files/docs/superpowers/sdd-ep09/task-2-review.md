# Task 2 review: Ep09 voice, SFX, timeline

Spec verdict: PASS (✅). Quality findings: 0 Critical, 0 Important, 4 Minor.

## Verified
- Captions and TTS text in lines.json, SCRIPT.md and timeline.json captions match the brief table verbatim (11 of 11, "(same)" rows expanded correctly). "C.I.A." is spelled with periods in beats 1 and 4.
- Voice settings in scripts/gen_audio.py:12: Brian nPczCjzI2devNBz1zQrb, eleven_v4, stability 0.45, similarity 0.75, style 0.35, speaker boost true, speed 1.0. Generation is idempotent (raw mp3 cache, atomic writes). The key is read from env only and never printed.
- No key material, emails or tokens in the new files or scripts. The only grep hits are the `xi-api-key` header name (gen_audio.py:19) and the controller's KEYMARK ruling text in docs.
- Levels, measured with ebur128:
  - courtyard bed: -18.2 LUFS (target about -20; see M1).
  - tumbler: -26.5 LUFS, lead 36 ms.
  - drawer: -26.5 LUFS, audible from 0 ms.
  - Both one-shots are in the -24 to -29 band with lead at or under 50 ms.
- Timeline:
  - gap 0.25 holds; extra_gaps are only {1: 0.08, 5: 0.17, 9: 0.09, 10: 0.08}, giving a 10-frame dwell after the last stamp (per the Ep06 ruling).
  - SFX use absolute atFrame values.
  - The ambient array is correct: roomtone 0-2063 at 0.18 with loop, courtyard on beats 1, 2, 3, 7 and 9 at 0.18 with loop (same pattern as ep08).
  - Total 2063 is within the ruled 2070 cap. All 11 unit tests pass.
- Stamp cues, re-measured with per-frame RMS (last frame above -45 dBFS, exclusive) on the stored VO wavs:

| Beat | Measured phrase end | Cue | Offset |
|---|---|---|---|
| 1 | 201 | 212 | +2 |
| 5 | 113 | 762/764/766 | +1/+3/+5 (triple accepted) |
| 9a | 90 (gap 90-108 confirmed) | 1402 | +2 |
| 9b | 174 | 1486 | +2 |
| 10 | 301 | 1799 | +2 |
| 11 | 142 | folder at 0, stamp at 1954 | 0 / +3 |

  Spot-checked the loudness tails in beats 1, 5, 9, 10 and 11. The report's phrase ends match.
- The folder (1951) comes after the VO and before CASE OPEN (1954). The drawer (1668) sits at the end of the "sealed" word window (RMS segment 141-177).
- Pronunciation proxy: 01.wav is 6.74 s for 101 chars, 02.wav is 4.92 s for 70 chars, and 03.wav is 4.93 s for 79 chars. That is about 14-15 chars/s, with nothing anomalous. Beat 2 is a little slower per character because of "nineteen ninety". Neither is truncated.
- Accuracy: the narration says "never been publicly cracked" and "no one has ever publicly cracked it". It states the 2025 find as "without cracking the code", and the papers as "sealed". It names no solvers, buyer or price, and quotes no ciphertext or plaintext. These lines are the brief's own wording, unchanged.
- audio-report.md is complete: voice, timeline, deviation from the brief's extra_gaps with rationale, beat table, stamp-cue table, ambient, levels of all 3 new SFX at played gain, total, and the deliverable note.

## Minor findings
- M1 public/ep09/sfx/courtyard.wav (built by scripts/gen_audio.py:60-68): the bed lands at -18.2 LUFS, 1.8 dB above the -20 target, even though the computed gain was meant to hit -20. The crossfade and concat after the limiter shift the level. The effect is inaudible at volume 0.18, and it is "about -20", so this is cosmetic.
- M2 timeline.json ambient: the courtyard is a separate looping entry per beat (beats 1, 2 and 3 are contiguous). Its head restarts at frames 222 and 378, so there is a small bed discontinuity at those boundaries. It is the same pattern as the reviewed ep08 and is masked by roomtone and VO, so it is acceptable but could be merged into one 0-534 entry.
- M3 scripts/test_build_timeline.py (test_stamps_after_vo): it compares against the wav duration, not the audible phrase end. It cannot catch an early stamp such as one at +0, and the PE table is untested. Real timing was verified above.
- M4 audio-report.md line 3 and the voice itself: "Kryptos" and "C.I.A." were never heard. Final-listen risks:
  - "Kryptos" may come out as "KRIP-toss" or "KRIP-toes" instead of the intended "KRIP-tose".
  - "C.I.A." may be read as a word, or the letters may be clipped. It appears in beats 1 and 4.
  - "nineteen ninety" and "twenty twenty-five" in beats 2 and 10 should be checked for natural phrasing.
  - If any line is wrong, change the TTS text to a phonetic respelling (for example "Krip-toe's") and regenerate that line only. Delete the cached raw mp3 first, so the fix keeps the cue timings and the PE values need re-measuring.
