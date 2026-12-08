# Task 2 report (Ep05 voice, SFX, timeline)

Status: DONE.
- Scripts copied from Ep04 to episodes/ep05-war-of-the-bucket/scripts/ and parameterized (EP_DIR, EPN, SFX table, extra_gaps {11: 0.4}). Tests unchanged: RED (build_timeline moved aside, ImportError), then GREEN (6 tests OK).
- Generated VO 01-11 and SFX creak/tiptoe/army/clash/cheer/quill into public/ep05/vo and public/ep05/sfx; slam/stamp/ding/whoosh copied from ep01. Idempotent (tmp + rename).
- timeline.json built at gap 0.2: totalFrames 1708 (56.93 s). No lines cut.
- Files: SCRIPT.md, lines.json, timeline.json, audio-report.md (per-clip table and SFX frames), ep05-narration-preview.mp3 in episodes/ep05-war-of-the-bucket/.
- Concerns: none significant. Clash should be rendered quieter. Audio was not listened to, only duration-checked.

## Fix round 1
Beat 7 cheer moved from d(7, 0.62) (frame 1019, in the pause before "Modena won") to d(7, 0.9) (frame 1057). silencedetect on 07.wav shows "Modena won" starts at about 3.42 s (frame ~1036). Tests OK, total still 1708. audio-report.md notes the cheer must be capped and faded at beat 7 end.
