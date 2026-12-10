# SDD ledger — plan: docs/superpowers/plans/2026-12-08-longform01-db-cooper.md
Spec: docs/superpowers/specs/2026-12-08-longform-db-cooper-design.md. The user said "continue until the episode is done", so there are no gates.
Not a git repo. Reviews are controller contact-sheet reviews, as in the weird-history LF01/LF02 ledgers. A parallel session is building Shorts Ep07–10 here, so this work only creates new files under src/longform etc.

## Setup
- Shorts KitSheet md5 saved in kitsheet.md5.

## Rulings
- Ruling: Tasks 1 (research), 2 (kit) and 3 (figures) run concurrently. Their files don't overlap, and figures only import the noir inks. Cost if wrong: small restyles after the kit review.
- Ruling: Task 3 may add its cast-sheet registration to LongformRoot, but only once Task 2 has created it. So Task 3 starts after Task 2 creates index.ts and LongformRoot.tsx, or else writes its sheet component and the controller registers it.

## Progress
- Shorts KitSheet md5 = 4de89468d08072c0269fa4c61085e814
- Task 1: dispatched (opus)
- Task 2: dispatched (opus)
- Task 1: complete. 68 VO beats, 1406 words, estimated 10:27–10:43.
  - The controller read the cold open and Ch5 and checked fairness: the suspects are dead, ruled out and framed "is said to". No living people are named.
  - Ruling: 5.4 "including his own family" becomes "Some writers have argued", because the family claim is unverified. Cost if wrong: none.
  - Ruling: fbi.gov returns 403 to the controller's browser too, so the FBI wording stays second-hand (UPI/AP/History.com) and is accepted. Cost if wrong: minor wording drift.
  - Note: Ep05's "36 PASSENGERS RELEASED" may be off by one. That belongs to the parallel session's short, which this session doesn't touch. Flag it to the user.
- Task 2: complete. Controller viewed lf01-kit-sheet: unmistakably noir. tsc passes and the md5 matches. Prop differences from LF02 are recorded in task-2-report for the scene tasks.
- Task 3 (figures) + Task 4 (audio): dispatched concurrently; their files don't overlap
- Task 4: BLOCKED because ElevenLabs credits ran out (22 left; the quota resets around 2027-01-03).
  - Done: 62 of 68 VO clips (C.1–5.12), lines.json, and the scripts. Missing: VO 5.13–5.18 (729 chars), the generated SFX and the music.
  - Ruling: drop the ElevenLabs music and the generated SFX. Make the missing SFX (hum, wind, thump, lapping, helicopter, phone) with ffmpeg and reuse the Shorts rain/room-tone bed. The Shorts already use no music, so this is consistent with the playlist. Cost if wrong: less score under the longform; it can be added once credits return.
  - Waiting on the user: either top up ElevenLabs to get the real 5.13–5.18 ending, or rebuild the ending from Ep05's existing Brian clips 10 and 11. The second option drops 5.14, 5.16 and 5.17.
- Task 3: complete. Controller viewed cast sheets a and b: strong noir, correct for 1971, and the parachute has no figure by default. tsc passes and the md5 matches.
  - Map shots must carry an "APPROXIMATE" label.
- Ruling: don't wait on the user's credit decision to keep working. The Task 4 agent will synthesise the missing SFX with ffmpeg, drop music, and build the timeline from the 62 existing clips, leaving 5.13–5.18 out for now. Scenes for cold open through Ch4 can then proceed. Only the tail of Ch5 depends on the ending. Cost if wrong: one more timeline rebuild, which is cheap.
- Task 4: interim complete. 62 clips plus ffmpeg SFX, no music. Timeline is 9:01 with Ch5 ending at 5.12. Tests 19/19 pass. Task 5 dispatched (opus).
- Task 4: complete. Credits topped up by the user, and VO 5.13–5.18 generated. Final timeline is 9:53.6 (17807 f). Tests 19/19 pass. Earlier frames unchanged apart from 5.12's duration (289 -> 277 f); scene tasks were told about it.
- Task 5: complete. Controller viewed sheets cold/ch1a/ch1b: strong noir, sync marks correct, APPROXIMATE tag on map. Report's verification section truncated (agent stopped mid-write); tsc re-run by controller. words.json rebuilt for all 68 beats.
  - Task 5 final hand-back: cold+Ch1 partial mix -16.1 LUFS / TP -0.9 (final loudnorm -14 happens in Task 8 anyway). Parked nits: 1.9 cockpit dark with 2 crew (727 had flight engineer), ticket→note string crosses ticket header, caret on empty line. Ruling: ship as is unless the final review flags them; cost if wrong: minor polish.
- Task 6: complete with fixes carried to Task 7. Controller viewed sheets ch2a and ch3a: good. Two defects are carried to Task 7 because they are in shared code:
  - (a) The Ch3 chapter card clips "THE MANHUNT". ChapterCard must fit long titles, and Ch4/Ch5 titles must be checked too.
  - (b) In 3.2, the LAKE MERWIN and LEWIS RIVER labels overlap (figures/places.tsx ~448/451).
  - Also: add stamp sfx for the silent stamps (2.11 JUMPED, 3.1 NORJAK, 3.8 CAUGHT x2) and retime the 3.2 typewriter sfx to about f152.
  - Ruling: fold all of these into the Task 7 dispatch instead of a separate fix round. Cost if wrong: Task 7 runs longer.
- Task 7: implementer handed back twice mid-render (forced hand-back, context ~345k). Code done for Ch4/Ch5/E/thumb + fixes 1-3; ch4a/b viewed by agent. Ruling: kill the stale b1 render and dispatch a fresh agent (Task 7b) to rebundle, render and verify Ch2-5 cards, Ch4, Ch5, E and the thumbnail, and fix what shows. Cost if wrong: one more agent context.
- Task 7: complete via 7b. Controller viewed ch5a and the thumbnail: good. Cards fit; McCoy is RULED OUT, framed fairly. Parked minor issues: 4.5 crop, 4.11 stamp overlap, crude boy in 4.2. Task 8 dispatched.
- Task 8: blocked at preflight (6.4 GB free). Controller deleted ~4 GB of stale bundles in the session scratchpad, which brings free space to 11 GB. Ruling: proceed, and delete the intermediates once the final mp4 is verified.
- User: 'I'll do the testing manually'. Ruling: skip the black/freeze/silence detects and the frame grab in Task 8; keep loudnorm (a mastering step) and delivery.
- 17:41 User cancelled the Task 8 render ('I'll work on it later'). Agent stopped and render processes killed. Video got to 5496/17807 frames, audio to 12770/17807; partial outputs in scratchpad/lf01 are unusable. To resume: re-run Task 8 (brief task-8-brief.md; the user skips the detects and frame grabs).
- Prepared for dashboard render: manifest entry + delivery folder; user will render.
EPISODE DELIVERED (dashboard) — -13.9 LUFS, -1.1 dBTP
