# Task 2 review: Ep 3 script, voice, SFX, timeline

Spec verdict: ✅ (with the accepted 1942-frame / 64.7 s total and relaxed 66 s cap)
Quality verdict: Approved. 0 Critical, 0 Important, 3 Minor.

## Verified
- SCRIPT.md and lines.json: all 11 captions and TTS texts match the brief table verbatim. Line 1 TTS reads "In fifteen eighteen, ...". Captions keep the "…" character and TTS uses "...". Line 5 keeps straight quotes around "hot blood."
- Scripts: `diff` against Ep2 shows gen_audio.py changed only at EP_DIR/EPN (lines 4-5). build_timeline.py changed at EP_DIR/EPN and the `place_sfx` body only. `plan_beats` is byte-identical and test_build_timeline.py is identical. Tests: 4 pass per the report.
- Key handling: the only use is gen_audio.py:11 (env read, exit if unset). It is passed solely as the `xi-api-key` header (line 19). It is never printed, and it is not in the raw/ mp3s or any file under the episode directory (grep clean).
- Idempotence and temp-safety: raw mp3 and wav are skipped if present. `post` writes `.tmp` then `os.replace`. `ffmpeg_to` writes `.tmp.wav`, renames, and cleans up in `finally`. Empty responses and HTTP/network errors exit non-zero.
- SFX: slam, stamp, ding and whoosh are byte-identical to public/ep01/sfx (cmp). Generated durations: jig 4.0, stomp 3.0, sour 1.2, tap 0.6, bell 2.48 (brief says 2.5; API quantization). Prompts in lines.json match the brief. Placement matches the brief: jig on beats 1, 2 and 6; stomp on 4; sour on 7; bell on 8 and 9; tap on 11.
- timeline.json: beats are contiguous from 0 to 1852. The end card sits at 1852 with 90 frames and a ding, for a total of 1942. Every SFX `atFrame` is absolute and lies inside its own beat. SFX paths are `ep03/sfx/*.wav` and `ep03/vo/*.wav`, relative to public/. All 11 VO wavs and 9 SFX wavs are 48 kHz stereo and non-empty.
- Scope: nothing outside episodes/ep03-dancing-plague and public/ep03 was written. The other recently modified files are orchestrator docs and the Task 1 snapshot.

## Findings

### Minor
1. **build_timeline.py:42 (beat 1 `jig` at +24)** The 4.0 s jig (120 frames) is placed at the same frame as the title slam sequence and has no volume field. This is already ruled on (volume set in the composition), so this is only a note: beat 6's jig at 905 runs to 1025, inside beat 6 (ends 1091). That is fine, but the composition must handle the 120-frame jig with `<Sequence durationInFrames>` so it does not bleed into beat 7's freeze. Fix: in Task 3, cap jig Sequences at the beat end.
2. **build_timeline.py:46 (beat 7 slam at +12 of a 44-frame beat)** The `sour` (1.2 s = 36 frames) at +18 runs to +54, about 10 frames past the beat end into the beat 8 start (stamp at +10). The overlap is harmless audio-wise, but the sour tail will overlap the NO MUSIC stamp. Fix: optional; trim the sour to about 0.8 s at render time, or accept it.
3. **audio-report.md** The listen-check is proxy-only (silencedetect), with no ear audition of line 5 and line 7. This is disclosed in the report. Fix: have a human or the Task 5 pass audition ep03-narration-preview.mp3, lines 5 and 7, before final render.

## Notes
- Bell 2.48 s versus the 2.5 s spec is within tolerance.
- gen_audio.py:23 prints up to 200 bytes of an error body. It does not include the key, so it is safe.
