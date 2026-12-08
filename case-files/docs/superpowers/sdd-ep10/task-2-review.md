# Task 2 review (voice, SFX, timeline) - Ep10 Oak Island

**Spec verdict: PASS.** Quality: 0 Critical, 0 Important, 4 Minor.

## Verified
- TTS text and captions are verbatim to the brief script and SCRIPT.md for all 11 beats (programmatic compare), 880 chars. timeline.json captions match.
- Voice settings in scripts/gen_audio.py: Brian, eleven_v4, 0.45/0.75/0.35/boost/1.0. The key is read from the environment only and never printed. A grep of episodes/ep10-oak-island and public/ep10 found no keys, emails or tokens. scripts/raw holds only mp3 audio.
- Levels (ebur128, re-measured): surf -18.6 LUFS (peak -7.4), roomtone -19.9, shovel -25.6, flood -25.8. All in band. Lead is 0 ms for both one-shots (the first silence_start is mid-clip, not leading). The clamp is `max(-30,min(60,...))`.
- Timeline: gap 0.25, 1951 frames (65.03 s), under 1980. Holds are 4/5/5/4 frames on beats 1/5/9/10 and none elsewhere. The brief's extra_gaps {5:.4, 9:.4, 11:.8} would add 48 frames, giving about 1981, over the cap. Shrinking them is the right call per the brief and the controller ruling. SFX atFrames are absolute. The ambient array is roomtone 0.18 over all frames plus surf 0.2 on beats 1/2/3/9/11. Beat sums are contiguous.
- Stamp cues: I re-measured all 11 audible phrase ends with per-frame RMS above -45 dB, and every AUDIBLE_END matches exactly. Spot-checks:
  - UNVERIFIED: phrase end 874 (-38, -54 dB around it), stamp at 876.
  - UNPROVEN 1: "below." ends at frame 62 (-36 dB, then -48 and falling to -93 dB), stamp at +2.
  - NO TUNNELS: ends at 173 (-46 dB at the boundary), stamp at +2.
  - CASE OPEN: ends at 159 (-40 to -46 dB), stamp at +3.
  Folder is at the phrase-end frame 1839, after the VO and before CASE OPEN (1842).
- Tests: 12 of 12 pass. The copied-test changes are sound. The cap matches the brief's 1980. The old stamps-after-VO check (stamp later than the wav duration) is replaced by a stricter phrase-end + 1..3 check, which is correct because the wav duration includes a decay tail. The added UNPROVEN-1 test covers the mid-beat stamp.
- Shovel in beat 3: it starts at 502 (rel 156), right as "started" begins (quiet run 155-156 just before). The main strike is at about -23 dB per frame, at rel 169-174, inside "started digging". Beat end is at rel 193, so the 23-frame overrun covers only clip frames 37-60, which sit at -53 dB and below. SfxTrack's 10-frame fade is inaudible. It is audible enough and lands correctly. Flood has the same shape (5-frame overrun at -62 dB and below).
- Accuracy: 1795, the log platforms and the carved stone are framed as "the story goes" and "legend says". "On record" frames the dated facts. No curse, deaths, TV show or owners. "None has ever been found" is the brief's own script row.

## Findings (all Minor)
1. audio-report.md:40 and task-2-report.md:40 say the beat 3 shovel is at "frame 351". The timeline has 502 (build_timeline.py, `v(3, 5.2)`). Consequence: the report misleads the next reader about where the cue is. Fix the number.
2. audio-report.md:46 gives surf at stored level only. The brief asked for LUFS "at played gain". Surf plays at 0.2 (about -32.6 LUFS effective) and the report never says so. The 65.03 s total is above the 55-62 s target (within the accepted 66 s) and is not flagged in the report.
3. test_build_timeline.py:70 repeats the AUDIBLE_END constants from build_timeline.py:46. The test never reads the wavs, so a bad measurement would pass both. I confirmed the values are correct. The folder cue is untested. Consequence: weaker regression protection only.
4. build_timeline.py:96-97 puts folder (1839) and CASE OPEN stamp (1842) 3 frames apart, a near-double hit. The pin at line 82 (`v(7,3.0)`, rel 90) sits under "flooded in" speech at low level. Neither is wrong against the brief. Task 3's visual sync can judge them.
