# Task 2 review (voice, SFX, timeline)

Spec verdict: PASS (all items met; one spec-adjacent audibility concern below).
Quality verdict: PASS WITH FIXES (0 Critical, 1 Important, 4 Minor).

## Spec compliance
- Brian nPczCjzI2devNBz1zQrb, eleven_v4, stability 0.45, similarity_boost 0.75, style 0.35, speaker boost true, speed 1.0: ✅ (gen_audio.py:203-204, 266)
- API key from ELEVENLABS_API_KEY only, never printed/logged/written: ✅ (gen_audio.py:9 reads env; prints only error code and first 200 body bytes; no key pattern found in episodes/ or docs/)
- Captions and TTS verbatim vs script table (lines.json, all 11): ✅ (numbers spelled out in beat 1 TTS; "(same)" expanded correctly). SCRIPT.md Visual column is condensed (not verbatim); caption/TTS columns are exact. Minor.
- Timeline: gap 0.25, extra_gaps {10: 1.0, 11: 0.8}, absolute atFrame, paths relative to public/, per-entry volume: ✅ (build_timeline.py:387-392; timeline.json)
- Ambient listed separately (roomtone whole video 0.18, sea beats 1/4/6/10 at 0.25) and in audio-report.md: ✅
- Roomtone loops cleanly: ✅ (0.6 s triangular tail-into-head crossfade baked in, 7.4 s file)
- Beat 10 has no SFX besides roomtone and sea: ✅
- Length: 1824 frames = 60.8 s, in 55-62 s target: ✅ (>1650, no holds needed)
- SFX placement per table: typewriter in beats 1/2/3/7 (also beat 8 THEORY 1 label, reasonable), stamps UNSOLVED/LAST ENTRY/UNPROVEN/CASE OPEN, paper on slide-ins, pins/string, folder beat 11, endsting on end card: ✅
- Tests RED then GREEN, idempotent generation with raw cache: ✅ (per report; not re-run)
- pin generated at 0.5 s (API min) and trimmed to 0.4 s with fade: acceptable, documented.

## SFX spot-checks (silencedetect -35 dB on VO, beat-relative seconds)
- Beat 1: stamp@0.95 vs "eighteen" onset 0.957 (title thud); paper@2.75 vs "A ship" onset 2.784; stamp@5.5 vs "With no one" onset 5.546. Land on the right words.
- Beat 3: typewriter@1.15 vs post-"On board:" onset 1.151; typewriter@3.86 vs "and seven crew" onset 3.862. Good.
- Beat 5: paper@1.65 vs "Six months" onset 1.646; paper@3.85 vs "Belongings" onset 3.828. Good. First paper (+0.05) precedes "seaworthy" (about 0.6-0.7 s) but is a beat-start slide-in; fine.
- Beat 9: paper@3.5 vs "Or a sudden waterspout" onset 3.505; stamp@2.9 sits just before "sinking" ends (2.99). Good.
- Beat 11: pause 0.84-1.19 then "no one knows..."; folder@2.3, stamp@3.0 inside 3.63 s VO. Plausible.
- Stamp.wav transient is at 0-0.08 s, so atFrame equals impact frame. Good.

## End card
End card = 90 frames (1734-1823). endsting@1740 (+6), file 2.48 s = 75 frames, ends at 1815 < 1824; audible content ~1.5 s then silent tail. Fits with space. Beat 11 leaves about 44 frames of quiet after VO ends (VO ends ~1690, card at 1734) before the sting. Good.

## Findings

### Important
- I1. Roomtone is effectively inaudible. public/shared/sfx/roomtone.wav measures mean -51.7 dB, max -35.8 dB; at volume 0.18 (-15 dB) it lands around -67 dB mean, below any audible threshold under VO at about -25 dB mean. Consequence: the "rain on a window" bed the plan wants under every beat will not be heard, and beat 10's "quiet" will be dead silence apart from sea. Fix: normalise/gain roomtone (e.g. loudnorm or +20 dB with limiter) in gen_audio.py loopable(), or raise ambient volume; re-check the loop point after gain. (sea.wav is fine at mean -22.5 dB.)

### Minor
- M1. folder.wav has about 0.35 s of leading silence (sound 0.35-0.45 s), so at atFrame 1650 the slap actually lands near frame 1660, versus "folder closes on what happened" and 11 frames ahead of the stamp at 1671. Consider atFrame 1640 or trimming the lead silence (build_timeline.py:367).
- M2. Sea beds are four hard-cut per-beat entries with no fade fields; they will start/stop abruptly at beat boundaries (1/4/6/10). The composition should apply a short fade (about 8-10 frames), or add `fadeFrames` to the ambient entries.
- M3. Timeline format deviates from ep10 by adding a top-level `ambient` array and per-entry `loop`, and `endCard.sfx` (the latter matches ep10). The composition must be told about `ambient` (not in the ep10 schema); otherwise it silently ignores it. Beat/sfx key shape (`file`, `atFrame`, `volume`) otherwise matches ep10, so the Task 3 composition can reuse the same reader plus one ambient loop.
- M4. SCRIPT.md Visual column is condensed paraphrase rather than the table text (SCRIPT.md:63-73); harmless for audio but not "verbatim" if later tasks read it.
- Note: word onsets within a phrase (e.g. beat 2 stamp at "alcohol", beat 7 "log entry") are estimates; the implementer says so. Not verified at word level.
