# Task 2 review - Ep06 voice, SFX, timeline

Spec verdict: ❌ (one missing deliverable, audio-report.md; everything else conforms)
Quality verdict: Approve after fixes (1 Important level issue, 1 Important missing file)
Counts: Critical 0, Important 2, Minor 4

## Spec checks
- Voice settings, model and voice id match (gen_audio.py:10-11, 77). OK.
- Verbatim: captions and TTS for all 11 beats match the brief table exactly across the brief, lines.json and timeline.json (checked programmatically). Beat 11 TTS "Wow signal", caption keeps "Wow!". OK.
- Key handling: gen_audio.py:9 reads the env var only and never prints it. I read the live key from a zsh -ic shell and searched episodes/ep06-wow-signal (including scripts/raw mp3s), docs/superpowers/sdd-ep06 and public/ep06 (text and binary). No hits. The only "xi-api-key" matches are the header name (gen_audio.py:17 and the review package copy). OK.
- Timeline: gap 0.25, extra_gaps {4: 0.6, 11: 0.8}, 1969 frames, which is at most 1980. Beat 4 (191) and beat 11 (175) frame sums check out by hand. Paths are relative to public/. SFX atFrame values are absolute. Roomtone is 0.18 throughout. Static is 0.2 on beats 1, 2, 5, 6, 7, 8 and 10. Stamps and typewriter placements match the SFX table (UNSOLVED, NO SIGNAL x3, UNPROVEN x4 as 3+1, CASE OPEN). The per-beat ambient entries follow the Ep03/Ep04 precedent. OK.
- MISSING: audio-report.md is listed in the brief (task-2-brief.md:8), and build_timeline.py:45 cites it ("documented in audio-report.md"), but episodes/ep06-wow-signal/ has no such file. Ep03 has one. The placement rationale exists only in task-2-report.md.

## Findings

### Important
1. public/ep06/sfx/printer.wav (-11.9 LUFS, peak 0.0 dBFS); episodes/ep06-wow-signal/scripts/build_timeline.py:35 (printer 0.7), :59. Volume 0.7 gives roughly -15 LUFS effective, about 7 dB louder than the VO (about -21 to -22 LUFS) and 10 to 15 dB above the Ep03 one-shot band (-24 to -29). The 2.0 s burst starts at VO+0.15 s and runs under "volunteer astronomer Jerry Ehman", so it will mask the words. Fix: reduce the printer via gain_db in lines.json, or set the volume to about 0.2-0.25, to land near -26 LUFS effective. Tone has the same problem to a lesser degree: -13.8 LUFS at 0.4 gives about -21.8, equal to VO level, and it runs 2.18 s under "he circled it and wrote one word". Cut it to about 0.2-0.25 (build_timeline.py:36).
2. Missing episodes/ep06-wow-signal/audio-report.md (see the spec section above). Consequence: a required deliverable is absent and the code comment points to nothing.

### Minor
1. gen_audio.py:62 `gain = min(60.0, -20.0 - lufs)` has no lower bound. Ep03 uses max(0,...) and Ep04 uses max(-20,...). With no floor, a very loud raw bed gets unlimited attenuation. The change itself is sound: static needed about -13 dB, and alimiter=limit=0.8 follows. Restore a floor such as max(-30.0, ...). Only static.wav passes through it here (roomtone already exists), so there is no regression. The static result of -18.2 LUFS (peak -9.8 dBFS) is fine: at 0.2 it sits around -32 LUFS effective, about 10 dB under the VO, which is a proper bed. It lands 1.8 dB hotter than the -20 target because of the crossfade and limiter. Acceptable.
2. build_timeline.py:85 folder at VO+3.5 s falls mid-phrase ("never been explained", VO runs 1.86 to 4.37 s). The brief says the folder closes and CASE OPEN lands just after the last word. It is audible but low-level (-25.7 LUFS at 0.9). Consider VO+4.0 s.
3. build_timeline.py:62 comment says tone is "under the red circle, circled it". Silencedetect on 04.wav shows the pause at 2.10-2.31 s, so the tone starts about 0.1 s before "he circled it" begins. Placement is fine, but the comment overstates precision. The spot-check below confirms it.
4. task-2-report.md says "Ep04 does not exist yet", but episodes/ep04-flannan-isles/ exists with its own gen_audio.py. Ep06 differs from Ep04 in the loopable clamp (Ep04 max(-20,...)). No functional harm, since the Ep03 pipeline was used. The report is inaccurate on this point.

## Spot-checks of placements (silencedetect -35 dB, 0.1 s on the VO wavs)
- Beat 4: tone at VO+2.2 s sits in the 2.10-2.31 s phrase gap, and pin at VO+4.75 s coincides with "Wow!" (pause 4.25-4.75). OK.
- Beat 8: stamps at 3.7, 4.1 and 4.5 s fall inside "It never came back" (VO resumes at 3.63 s after the 3.07-3.63 gap). Pins at 0.1, 0.8 and 1.5 s are fine.
- Beat 11: stamp at 4.4 s is after the VO ends (4.372 s). OK. Folder at 3.5 s is mid-phrase (Minor 2).
- Beat 9: stamps at 1.5, 3.4 and 5.7 s sit at the phrase ends (gaps 1.62-2.11 and 3.62-4.08). OK.
- Foley leading silence: printer.wav and tone.wav have no detectable leading silence, only trailing. OK (within the 50 ms limit).
