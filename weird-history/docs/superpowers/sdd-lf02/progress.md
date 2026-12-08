# SDD ledger — plan: docs/superpowers/plans/2026-12-08-longform02-moon-hoax.md
Spec: docs/superpowers/specs/2026-12-08-longform-moon-hoax-design.md (approved 2026-12-08, build to delivery with no gates)
Reference ledger: docs/superpowers/sdd-lf01/progress.md

## Setup
- Not a git repo, so there are no BASE/HEAD commits. Reviews are controller reviews of the report, the file list and rendered contact sheets, as in LF01.
- Snapshots: cast07.md5 = eabab0e2ea7bec53eb5cae466968ff42 (re-verified), lf01thumb.md5 = f93e0a92f36430d161c23eae13d71176.
- Node 22 at ~/.nvm/versions/node/v22*/bin; the session default is not 22. Prepend it to PATH. 34 GB free.

## Rulings
- Ruling: Task 1 (fact-check, docs only) and Task 3 (figures, src/longform/figures/* new files) run concurrently — no shared files, and Task 3 doesn't depend on script wording — if wrong: a figure may need a small tweak after the script ruling.
- Ruling: reviews are controller contact-sheet reviews, not separate reviewer subagents (same as LF01) — the visual output can only be judged by viewing renders, and LF01 showed this works — cost if wrong: a missed code-quality issue in throwaway scene code.

## Progress
- Task 1 (fact-check): dispatched (sonnet, background)
- Task 3 (figures): dispatched (opus, background)
- Task 1: report reviewed. 15 lines changed + 4.3a added; estimate 7:18.
  - Ruling: the fire ending is rewritten as "burned a hole in the observatory", then "the articles simply stopped; no way to check". The sources show the series continued after the fire, so "destroyed / ended the series" is not supported. Cost if wrong: one weaker comic beat.
  - Ruling: 4.4 drops the contested Sept 16 admission and keeps only "never retracted, never really apologised". The sources conflict on it. Cost if wrong: none.
  - Ruling: accept extensions 1.4a, 1.8a, 2.1a, 2.4a, 4.3b, 4.8a, 4.10a and reject 3.2a. This lifts the runtime to about 8:10, inside 7:30–9:30. 3.2a is single-source and minor. Cost if wrong: about 10 s shorter.
- Task 1: complete (rulings applied; SCRIPT.md final, 62 beats, est. 8:17)
- Task 2 (audio): dispatched (sonnet, background), concurrent with Task 3 — disjoint files
- Task 2: complete. Runtime 8:05 (14560 f, 68 segments). Tests 18/18 pass. VO measures -16.2 to -15.9 LUFS per clip.
  - Deviation accepted: per-clip loudness uses gain + alimiter + re-measure instead of loudnorm, because loudnorm missed on short clips.
  - Ruling: the audio was not checked by ear (no transcription tool on this machine). Accept the 2.14 Latin and the newsboys/tavern SFX as is. Task 4's audio-only render will be checked by ebur128 only. Cost if wrong: a mispronunciation or audible words in an SFX bed, both cheap to regenerate later.
  - Music placeholder levels (beds 0.12, stings 0.5) are set for real in Task 4.
- Task 3: complete. Cast sheets a, b and c were reviewed and are good. tsc passes and both md5s match.
  - Ruling: keep the "THE HERALD" masthead.
  - The 3.6 book becomes THE CHRISTIAN PHILOSOPHER.
  - The chart must stay level.
  - Bennett and the rival reporter are stand-ins.
  - These notes were carried into the briefs for scene tasks 4–7.
- Task 4 (composition + cold + ch1): dispatched (opus)
- Task 4: complete. The controller reviewed contact sheets cold, ch1a and ch1b: motion is present, there's no clipping, and the facts are right.
  - Raw mix is -16.0 LUFS before the -1 dB trim, so it's in target.
  - Parked minors: Herschel is small in 1.7, the C.1 cobbles look like an egg crate, and Herschel holds the eyepiece through 1.9. Cost if left: cosmetic only.
- Task 5 (Ch2): dispatched (opus)
- Task 5: complete. Controller reviewed the ch2a–d sheets. The articles and visions work, the facts are respected (2.18 shows a hole, not destruction), and no labels clip.
  - Parked: at 15% the mustard dot where the iris opens sits on the headline; it grows into the iris, so it reads as a zoom.
  - Parked: the 2.17 hold has only a gentle drift.
  - Parked: the unicorn's head turn is flat, and the man-bats bob instead of walking.
  - Cost if left: cosmetic only.
- Task 6 (Ch3): dispatched (opus)
- Task 6: complete. The controller reviewed the ch3a and ch3b sheets plus 3.8-f285, where the Herald masthead lands on "Herald".
  - 3.3: the chart is level and the "SUN CLAIMED" tag is on screen.
  - 3.6: the book is THE CHRISTIAN PHILOSOPHER.
  - 3.7: the hedge tag plus the DOUBTED stamp are on screen.
  - Ruling: keep the 3.2 rival names (Daily Advertiser, Mercantile Advertiser, New-Yorker), which are real 1835 papers that reacted to the series, and the "HYDRO-OXYGEN MICROSCOPE" callout, which comes from Locke's own text. Both are illustrative, not narrated claims. Cost if wrong: a minor on-screen inaccuracy.
- Task 7 (Ch4 + end + thumb): dispatched (opus)
- Task 7: built. Controller reviewed sheets ch4a–d and the thumbnail; all good. No placeholder beats remain.
  - Finding (Important): 4.4's VO still contains the contested Sept 16 admission. The Task 1 agent updated the changes table but not the script row.
  - Fix round 1 sent to the Task 7 implementer: rewrite the line, regenerate the 4.4 VO, rebuild the timeline, re-key B44Never.
  - Ruling: keep the illustrative 4.3 rival mastheads (Transcript, Evening Star) and the invented "A HOAX!"/"HUMBUG!" headlines. They are generic period labels, and the narration only claims "rival papers". Cost if wrong: minor.
  - Parked: Locke runs off-frame at the end of 4.2, there's no hedge tag on 4.9 (the VO hedges it), and the press in 4.11 runs with no operator.
- Task 7: complete after fix round 1. The 4.4 VO was regenerated. Runtime is 8:01.2 (14437 f). Tests 18/18 pass. tsc passes and both md5s match.
- Ruling: there's no separate whole-branch code reviewer. Task 8's detect pass and frame grabs, plus the controller viewing the final frames, serve as the final review. The deliverable is a video, so only renders can be judged. Cost if wrong: an unreviewed code-quality issue in one-off scene code.
- Task 8 (render + delivery): dispatched (sonnet)
- Task 8: complete. The delivered file is 481.24 s.
  - The agent measured -14.0 LUFS and TP -1.2 on the final mp4. No black, freeze or silence hits.
  - The controller viewed the 4 frames the agent hadn't checked; they're clean.
  - Delivered to Longform/02 - Moon Hoax/. The phone preview is out/lf02-preview-phone.mp4 (21.6 MB).
  - Open: 16 GB disk free. Scratch at scratchpad/lf02 can be cleared.
## LF02 DELIVERED 2026-12-08
