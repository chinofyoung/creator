# Task 2 review (Ep05 voice, SFX, timeline)

Spec verdict: PASS with one Important finding.
Quality verdict: GOOD.
Counts: Critical 0, Important 1, Minor 4.

## Verified
- SCRIPT.md captions and lines.json captions/tts match the brief table verbatim. Line 1 tts is "thirteen twenty-five". Lines 3 and 7 use "..." in tts and the "…" character in captions, as in the brief.
- Tests are byte-identical to Ep04. A rerun gives 6 tests OK. In build_timeline.py, plan_beats is unchanged. The only diffs from Ep04 are EP_DIR, EPN, the place_sfx table and extra_gaps {11: 0.4}. gen_audio.py differs from Ep04 only in EP_DIR and EPN.
- API: raw mp3s are skipped if they exist. Writes go to a .tmp file, then os.replace. ffmpeg also writes to a temp file. The key is read from the environment, is never printed or written, and a grep of the ep05 tree finds no key. Error paths print only the status and the first 200 bytes of the response body.
- SFX: slam, stamp, ding and whoosh are byte-identical to ep01 (cmp). The generated durations are creak 1.48, tiptoe 2.0, army 4.0, clash 3.0, cheer 2.48 and quill 1.48, all matching the brief.
- timeline.json: beats are contiguous (0, 185, 326, 531, 682, 860, 933, 1071, 1217, 1364, 1531, end card 1618, total 1708 = 56.93 s). The end card is present. SFX paths are "ep05/sfx/x.wav", relative to public/. atFrame values are absolute and each falls inside its beat window except where noted below. Every SFX sits in the beat its Where column names (tiptoe and creak in 3, army in 5, clash and cheer in 7, quill in 9). The beat 4 stamp is at frame 658, which is 4.23 s into the VO. silencedetect puts the "Modena said no" phrase at 3.57 to 4.83 s, so the stamp lands on "said no".
- Scope: no files were written outside episodes/ep05-war-of-the-bucket (including scripts/raw), public/ep05 and docs/. No __pycache__ was left behind.

## Important
1. Cheer overlaps into beat 8. The cheer starts at frame 1019 (timeline.json, beat 7 sfx; scripts/build_timeline.py:48, `d(7, 0.62)`) and runs 2.48 s, so it ends at about frame 1094. Beat 7 ends at 1071. Roughly 23 frames (0.77 s) of cheer play over "Historians say...". The report only checks the army overlap. It also fires about 0.55 s before "Modena won", because it lands in the pause after "somehow…" (VO silence 2.89 to 3.42 s). Fix: move the cheer to about frame 1040 (`d(7, 0.78)`) with a fade-out at render. Or accept the tail and state it in audio-report.md. Either way, keep it inside a Sequence that is clipped at the beat edge.

## Minor
1. scripts/build_timeline.py:46 (beat 3): sfx are listed out of time order (creak@474 before tiptoe@351). Harmless, but sort by atFrame for readable timeline.json.
2. lines.json "visual" fields are paraphrased, not verbatim. For example "Modena's skyline" became "Modena skyline", and "as far as the eye can see" was dropped from beat 5. The brief only requires verbatim captions and tts, so this is cosmetic. Fix: copy the brief's visual text, or leave as is.
3. scripts/gen_audio.py raw-cache check (`if not os.path.exists(raw)`): if lines.json text is edited later, the stale mp3 is silently reused. This matches Ep04 behaviour. Fix: document that raw/*.mp3 must be deleted after a text change.
4. audio-report.md: the audio was only duration-checked, not listened to, as the report admits. The "..." in lines 3 and 7 produce pauses of 0.57 s and 0.54 s (via silencedetect), which look natural. A quick listen before the render is still advised.
