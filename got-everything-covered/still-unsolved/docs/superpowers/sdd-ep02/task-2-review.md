# Task 2 review (voice, SFX, timeline)

Spec verdict: PASS. Quality verdict: PASS (no Critical or Important findings).

## Spec checklist
- Voice settings: Brian nPczCjzI2devNBz1zQrb, eleven_v4, 0.45/0.75/0.35, boost on, speed 1.0 in scripts/gen_audio.py:8-9 (SETTINGS). OK.
- API key: read only via ELEVENLABS_API_KEY (gen_audio.py:9), never printed. Grep of the ep02 tree finds no key material. OK.
- Verbatim text: all 11 captions and TTS strings in lines.json are substrings of SCRIPT.md and match the brief table ("(same)" expanded correctly). OK.
- Timeline: gap 0.25, extra_gaps {6: 0.5, 11: 0.8} (build_timeline.py:107), totalFrames 1974 = 65.80 s (<= 66 s). OK.
- SFX: absolute frames, paths relative to public/, per-entry volume. Ambient is listed separately: roomtone 0.18 across the full length, wind 0.25 on beats 1/5/6/8, storm 0.4 on beat 9. Shared foley reused. OK.
- Placement: carve on the CROATOAN reveal, storm beat 9, dig beat 11; stamps on UNSOLVED/NONE/UNPROVEN x3/CASE OPEN; typewriter on the typed labels. OK.
- Deliverables are present (SCRIPT.md, lines.json, scripts/, timeline.json, audio-report.md, preview mp3, vo 01-11, sfx 4 files).

## Spot checks (silencedetect -35 dB on VO)
- Beat 6: the VO silence ends at 2.99 s, so "Croatoan" starts there. Carve is at voStart+2.95 s (frame 967), 40 ms ahead of the word. This is a good lead for the reveal. The 1.4 s carve ends at about 4.35 s, inside the 4.6 s beat. OK.
- Beat 7: the pause before "There was no cross" ends at 4.56 s. The NONE stamp at 5.1 s (frame 1170) lands on "no cross". Pin at 5.45 s. OK.
- Beat 11: the last phrase runs from 3.51 s. Folder at 4.5 s, CASE OPEN stamp at 5.3 s (frame 1823), near the end of a 5.85 s line, on "colony". Dig at 0.1 s. OK.

## Levels (ebur128)
- wind -19.9 LUFS (matches Ep01's ~-20 loop-bed target), peak -9.2 dBFS.
- carve -15.9 LUFS, peak -3.0 dBFS.
- storm -15.2 LUFS, peak -1.7 dBFS. Not normalised, but at volume 0.4 it is about -23 effective, which is plausible.
- dig -23.4 LUFS, peak -7.5 dBFS (+14 dB applied). Quiet by design.
- Leading silence: carve about 45 ms before the first non-silent sample (within the 50 ms Ep01 limit). Storm and dig have no leading silence.

## Findings
Critical: none.
Important: none.

Minor (3):
1. audio-report.md:3-20 and the beat/SFX tables at lines 8-45 still show the pre-fix values (1983 frames, extra_gaps {6: 0.8}). Only the "Fix round 1" footer corrects them, and it says so. A reader skimming the header gets the wrong total. Consequence: documentation confusion only. Suggest updating the headline.
2. lines.json:150 declares carve duration 1.5 s, but the delivered file is 1.4 s after the 0.08 s lead trim. Harmless, since the trim is documented.
3. dig.wav is the quietest asset (-23.4 LUFS before the 0.8 volume, so about -25 effective). It may be nearly masked under roomtone at the dig beat. This is a judgement call, not a defect. A later mix check at final render is worth doing.

Counts: C 0 / I 0 / M 3.
