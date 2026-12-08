# Task 2 review - Ep03 voice, SFX, timeline

## Spec: PASS (all binding constraints met)
- Voice id/model/settings match in gen_audio.py (SETTINGS dict, VOICE, eleven_v4). Key read from ELEVENLABS_API_KEY only; no key strings in scripts, md or json (grep clean).
- Captions and TTS text in lines.json all appear verbatim in SCRIPT.md (checked 11/11, both columns).
- Timeline: totalFrames 1745 (58.17 s), gap 0.25, extra_gaps {9:0.5, 11:0.8}, absolute frames, paths relative to public/, per-entry volume. Ambient: roomtone 0.18 whole video; library 0.2 beats 2 and 11, loop true. Shared foley reused (generation skips existing wavs).
- SFX placement matches the table: pages beats 1/2/5, scratch beat 4, stamps on UNSOLVED/DATED/FAILED/UNPROVEN/REJECTED/CASE OPEN, folder, endsting.
- Spot checks (silencedetect on VO): beat 1 pages at frame 66 = VO start 9 + 1.9 s, the pause at 1.912-2.053 s (after "old book"): correct. Beat 5 star-chart paper at 547 = 497+1.66 s, matches the phrase gap ending 1.66 s: correct. Beat 4 scratch at 406 = 385+0.7 s, early in the line ("writing"): plausible.

## Quality: PASS WITH FIXES (0 C / 2 I / 3 M)

### Important
1. public/ep03/sfx/pages.wav is far too quiet. It measures -38.1 LUFS (peak -11.7 dBFS). lines.json declares "gain_db": 9 for ep03/pages, but gen_audio.py never reads gain_db (grep: no match), so the boost was never applied. At volume 0.8 the effective level is about -40 LUFS, roughly 5 dB under the roomtone bed (-19.9 LUFS x 0.18, about -35). The four pages hits (beats 1, 2, 5) will be inaudible. Same failure Ep01 fix round 1 fixed for paper (-42 LUFS, raised +12 dB). Fix: apply gain_db (about +12 to +14, target near -26 LUFS like paper, watch peak) in gen_audio.py or via ffmpeg on the existing wav. Also make the script honour gain_db so lines.json is not misleading.
2. pages.wav leading silence is 0.30 s (silence_end 0.2975 at -45 dB), above the Ep01 limit of 50 ms. Every pages hit lands about 9 frames late, so the "page turn" falls after its cue ("old book", "bought it in 1912", the plant print). Fix: trim leading silence in the wav (trim_wav-style silenceremove) or shift its atFrame values. Prefer trimming, as for Ep01 folder/paper.

### Minor
1. scratch.wav is -29.8 LUFS, x0.7 gives about -33, about on par with the roomtone bed. It is marginal and will be masked under VO and rain. Raise about +6 dB (peak -8.6 dBFS has room) or bump its volume. Lead is about 0.10 s, slightly over the 50 ms limit; trim.
2. scripts/raw/ep03_library.v1.mp3.bak is a stray backup in the pipeline folder. Harmless but untidy; delete if not needed. Also audio-report.md does not mention the library regeneration (v1 vs current, 5.0 s -> 4.4 s loop), nor that library loudness differs from the -20 LUFS target (controller measured -17.4, my read -17 to -22 depending on window; fine either way once x0.2 is applied).
3. audio-report.md says "Audio analysed, not listened to" and pages/scratch loudness is not recorded in the report; add measured LUFS for the new SFX so the next reviewer can verify without re-measuring.
