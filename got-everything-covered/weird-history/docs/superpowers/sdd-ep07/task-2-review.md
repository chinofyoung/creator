# Task 2 review (Ep07 voice, SFX, timeline)

Spec verdict: PASS
Quality verdict: PASS

Checked: script fidelity, script diff vs ep06, timeline integrity, SFX sync, file presence and durations, secret hygiene. No network calls, no regeneration.

## Verified
- SCRIPT.md and lines.json captions and TTS match the brief verbatim (TTS 1 says "eighteen fourteen").
- Script diff vs ep06: only EP_DIR/EPN, the ep01/ep04 reuse loop, place_sfx, extra_gaps {7: 0.8}, and an overrun printout. plan_beats and test_build_timeline.py are unchanged (no diff). 6 tests OK.
- Timeline: beats contiguous 0..1618, end card 1618+90, totalFrames 1708 (56.93 s), in 1650-1860. No lines cut. Beat 7 sfx empty. Paths relative to public/ (ep07/...).
- SFX sync (silencedetect): hoop@390 (VO 2.0 s), burst@511 (1.85 s), rush@718 (3.27 s), wall@809 (0.5 s), gavel@1253 (2.15 s), stamp@1264 (inside the 2.43-2.99 s pause after "God"), stamp@1387 (2.1 s). All good.
- slam/stamp/ding/whoosh match ep01 byte-for-byte; wind/gavel match ep04. Generated SFX durations match the brief (2.0/1.0/3.0/4.0/2.48 s). VO 01-11 present.
- Secrets: key read only from ELEVENLABS_API_KEY, never printed, no key in episode files. gen_audio.py writes via tmp then os.replace, and skips existing outputs.

## Findings
Critical: 0
Important: 0
Minor: 2
1. timeline.json:~118 (beat 8 wind entry): the entry carries `volume: 0.25`. Ep01-05 composition code uses an ambient-volume map (src/episodes/ep04/Ep04.tsx:57, `AMBIENT_VOLUME[amb]`), not a per-entry `volume`. Fix: in the Ep07 composition (Task 3), honour `volume` or add `wind` to AMBIENT_VOLUME at about 0.25.
2. timeline.json beat 8 (atFrame 1005): wind.wav is 4.0 s (120 frames) but beat 8 is 184 frames, so the wind stops about 2 s before the beat ends. Fix (optional): loop it or add a second wind entry at 1125, or accept the fade-out.
