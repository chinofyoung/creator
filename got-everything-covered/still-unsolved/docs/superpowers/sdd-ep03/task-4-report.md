# Task 4 report: Ep03 beats 7–11

Status: DONE_WITH_CONCERNS (minor; see the end).

## Files

Created, in `src/episodes/ep03/scenes/`:
- `Beat07Codebreakers.tsx`: the CodebreakerDesk print (label "EXHIBIT · CODEBREAKER'S DESK, 1940s") slides in on the paper cue. An index card enters, then is typed on the typewriter cue (local 42): "W. FRIEDMAN · CODEBREAKER" / "LED THE TEAM THAT BROKE" / "JAPAN'S PURPLE CIPHER". FAILED (size 96, dropScale 1.3) lands on the stamp cue (local 174), below the typed lines.
- `Beat08Patterns.tsx`: a GlyphLine print (top right, unlabelled) and the FrequencyChart print ("EXHIBIT · GLYPH FREQUENCY") slide in on the paper cue. The bars grow from local 22 to 56, on "follows patterns". On "like a real language", red string runs from a pin on the tallest bar (`FREQ_CHART_TOP`) to the glyph print and is pinned on the pin cue (local 60).
- `Beat09Theories.tsx`: copies the Ep02 Beat10 card pattern. Three cards enter on the paper cues: "THEORY 1 · CIPHER" (GlyphLine print), "THEORY 2 · LOST LANGUAGE" (ManuscriptSpread) and "THEORY 3 · HOAX" (OddPlant). Each is stamped UNPROVEN on its stamp cue (56, 96, 150). The stamps' right edge is about x 875.
- `Beat10Claims.tsx`, with SLOW_CAMERA: three clipped news slips pile up, one per paper cue (0, 24, 40). Each is an episode-local DOM slip: a kit `Sheet` with a jagged scissor-cut clip-path, a paper clip, a Big Shoulders "SOLVED!" headline and grey text bars, with no names and no claims. On "None has convinced the experts", each slip gets REJECTED in turn on its stamp cue (102, 120, 138). The stamps render above all the slips, over the text bars, so the headline and the stamp both stay legible.
- `Beat11Yale.tsx`, with SLOW_CAMERA: copies the Ep02 Beat11 pattern.
  - It opens close on the LibraryVault print (ZOOM 2.6, FOCUS (520, 700)), with the MS 408 plate about 60 px tall on screen.
  - The pull-back runs from local 40 to 74 and ends on the whole folder at 0.84. The six label-free exhibits are glyphs, star chart, the Friedman card with FAILED, plant, letter and vault.
  - The red string chain starts at pin − 4 (pin cue local 75).
  - The folder swing runs from local 82 to 108 and ends on the folder cue's slap (folder cue local 99, +9). The cover is drawn from frame 0 at open 0.999.
  - CASE OPEN (size 120, dropScale 1.3) lands on the stamp cue, and the lamp flickers once 10 frames later.

Changed:
- `src/episodes/ep03/Ep03.tsx`: SCENES 7–11 now use the new beats. Removed the placeholder import and the "Task 4 replaces" note.
- Deleted `src/episodes/ep03/scenes/parts/Placeholder.tsx`, which was no longer used.
- `episodes/ep03-voynich/timeline.json`: changed only the beat 11 `shared/sfx/stamp.wav` cue, from atFrame **1596 to 1613** (local 150 → 167). The pre-change JSON is saved at `/private/tmp/claude-501/s/575397903227/scratchpad/timeline.ep03.pre-task4.json`.

Not touched: ep02, Root.tsx, package.json and the kit. No git, no npm install and no subagents.

## CASE OPEN timing
- The last VO segment of 11.wav runs from 3.541 s to the clip end at 5.514 s (silencedetect). RMS windows of about 28 ms show "word" decaying below −40 dB at about 5.40 s and reaching digital silence at about 5.51 s. That puts the end of the word at about abs 1608–1611.
- The old cue at 1596 (5.0 s) landed mid-"word". The new cue is 1613, and the stamp impact (progress 0.6) falls about 0.2 frames after it, roughly 2–5 frames after the word ends.
- The stamp SFX is 18 frames, so it ends at 1631, which is before the end card (1655). The flicker ends by local 185, and the beat is 209 frames.
- Total length is unchanged at 1745 frames, or 58.2 s.

## Verification
- **Typecheck:** `npx tsc --noEmit` (Node 22) is clean.
- **`npm run stills:ep03`:** run, sandbox off. It writes mid-beat stills for every beat plus the end card.
- **Extra stills viewed:** 7:30/100/mid/185, 8:20/48/mid/96, 9:40/62/mid/170, 10:45/mid/108/150, and 11:0/30/40/50/57/62/80/88/90/93/96/100/140/172. All are in `docs/screenshots/ep03-beat{07..11}*.png`.
- **Folder swing:** checked at local 88 (open, cover folded off left), 93 (cover overdrawn at left, past edge-on), 96 and 100 (closing over the exhibits) and 140 (closed). It never holds near 0.5.
- **Safe area:** every resting frame keeps its type within y 154–1498 and x ≤ 950, and the caption pills end at x ≤ 950. Rightmost type elements:
  - Beat 9 UNPROVEN stamps reach about x 875.
  - Beat 10's second REJECTED stamp reaches about x 900.
  - Beat 7 FAILED reaches about x 900.
  - CASE OPEN reaches about x 810.
- **Fixes made after the first stills:**
  1. Beat 7: the card hid the print label, so I shortened the print. The card's pin covered "W.", so I moved it to the right. FAILED overlapped "CIPHER", so I moved the stamp below the lines.
  2. Beat 8: the chart label sat under the two-line caption pill, so I made the chart print smaller and moved it up.
  3. Beat 10: the stamps were on the dark headline, and the clips covered the "S". I moved the stamps onto the text bars, rendered them above every slip, and moved the clips to the right corner.
  4. Beat 11: at ZOOM 2.0 the FAILED card sat in the top margin during the opening hold. ZOOM 2.6 with FOCUS y 700 clears it.
- **Content:** no decipherment is endorsed and no claimant is named, and all three theories get the same UNPROVEN stamp. Nothing is nude. RED is used only for pins, string, stamps and the caption keyword.

## Concerns (minor)
1. **Beat 11 pull-back transient:** during the camera pull (local about 45–70), parts of exhibits pass briefly through the top margin: the FAILED card stamp, star chart rim glyphs and the folder tab label. This is the same transient that Ep02's pull-back has. The opening hold and the end framing are clean.
2. **Beat 7 FAILED timing:** the stamp cue (local 174) is at the start of "They failed." ("failed" starts at about local 182). It is synced to the cue's SFX. Moving it would need a timeline cue change outside this task's boundary.
3. **Beat 10 slips are episode-local DOM slips:** the kit `NewsSlips` print can't animate individual slips sliding in, so the slips are built from the kit `Sheet`, `PaperClip` and TITLE font. `NewsSlips` and `NEWS_SLIPS` are unused.
4. **Beat 7 card wording:** the card adds "LED THE TEAM THAT BROKE / JAPAN'S PURPLE CIPHER" from the brief's facts. The script only names the card title.

## Fix round 1

Response to `task-4-review.md`, under the controller's ruling that allowed one more cue change.

1. **Beat 7 FAILED cue.** I moved the beat 7 `shared/sfx/stamp.wav` cue in `episodes/ep03-voynich/timeline.json` from **972 to 981** (beat-local 174 → 183).
   - **How I measured it:** RMS in 10 ms windows over `public/ep03/vo/07.wav`.
     - "They" is loud from 5.81 to 5.89 s.
     - The "f" fricative runs from 5.90 to 6.06 s at about −25 dB.
     - There is a short dip at 6.07–6.08 s.
     - The stressed vowel of "failed" starts at 6.09 s, which is local 182.7.
   - The stamp impact (progress 0.6) now lands at about local 183.2, on "fail-".
   - The SFX ends at local 201, inside the 204-frame beat.
   - The scene still reads the cue through `sfxLocal`; I only updated the comments.
2. **Beat 8 string end.** In `Beat08Patterns.tsx`, `to` is now `printPoint(GLY, GLYPH_LINE_WORD.x, GLYPH_LINE_WORD.y + GLYPH_LINE_WORD.h * 0.25)`. That puts the pin on the lower half of the middle word of glyph row 2, which stays visible above the chart print. The string now visibly runs from the tallest bar to the glyph text.
3. **Beat 11 string (optional, done).** The string draw now runs from pin − 4 to `swingStart` (local 71 → 82): `progressAt(f, pin - 4, Math.max(8, swingStart - (pin - 4)))`. It is complete when the swing starts.

Verification:
- Typecheck is clean (Node 22).
- I re-rendered beats 7, 8 and 11 (mid-beat) and local frames 7:176, 7:183, 7:195, 8:62, 8:96, 11:78, 11:82 and 11:88, then viewed them:
  - **7:176:** no stamp yet.
  - **7:183:** FAILED has landed, with the "They failed." pill showing.
  - **8:62 and 8:96:** the pin sits on the row-2 glyph word, with the string from the bar top.
  - **11:78:** the chain is nearly drawn.
  - **11:82:** the chain is complete as the swing begins.
- Safe area is unchanged.
