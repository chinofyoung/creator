# Ep05 Task 3 review (composition + scenes 1-6)

Spec verdict: PASS (no spec violations found)

Checked: captions verbatim (timeCaptionChunks), SFX absolute frames via sfxLocal, AmbientTrack extend + fade 10, SfxTrack caps overruns, all files < 100 lines, no cross-scene or cross-episode imports (only the timeline.json path), camera drift/push on every beat (DeskStage), safe area on all stills (pills end x<=934, tags end <=910), stamp at f181 right edge ~905 (clear of 930), no faces/figures/suspects, "Dan Cooper" only as ticket alias, RED only on pin/stamp/tab rule/arrow/keyword, labels >=32 px, figures $200,000 / 36 / 1971 correct.

Counts: Critical 0, Important 1, Minor 4

## Important
- Beat06Jump.tsx:~40 (MarkerArrow, multiply blend, strokeWidth 9): in ep05-beat06-f150.png the "jumped" arrow is a faint dark-red dotted line, nearly invisible on the dark forest. The reveal beat has the stair swing but no readable punch on the keyword. Fix in Task 4: normal/screen blend or brighter RED, thicker stroke, and optionally a soft pin/paper SFX near abs frame 949.

## Minor
- Beat03Note.tsx:~28: the note slip is on screen from local 27 but blank until typewriter at local 93 (~2.2 s of empty slip, visible in ep05-beat03.png). Optionally pre-type a header or delay the slide-in.
- Beat02Ticket.tsx:~20: typed ticket fields sit under the halftone screen, slightly greyed (acknowledged in report); legible.
- Beat06Jump.tsx:~35: "jumped" cue is hard-coded as voLocal+130 rather than derived from VO_SEGMENTS/chunk; fragile if VO is regenerated. Caption clears at local 156, leaving ~18 caption-less frames (intended).
- Beat01Hook.tsx: the stair swing (local 120-156) has no SFX; and stills for beats 7-11/end card not regenerated (placeholders), so continuity into Task 4 is unverified.

## Task 4 timing/sync items
- Beats 7-11 are placeholders; keywords already in CAPTION_CHUNKS (change there if needed).
- Beat 6 arrow SFX (abs ~949) optional; rain bed (817-1102) must carry over into beat 7 cleanly.
- Beat 7 stamp at abs 1057, beat 9 pins 1308/1356, beat 10 stamps 1447/1543, beat 11 folder 1744 and CASE OPEN stamp 1792 (VO ends 1564+227=1791, so stamp just after last word: verify).
- Beat 3 note typing at abs 465 vs "bomb" spoken (~local 93) is aligned; keep.
- Re-run silencedetect VO_SEGMENTS if any VO is regenerated.
