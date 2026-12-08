# Task 5 report: LF02 Chapter 2, "Six Articles" (2.1–2.19 and the card)

Status: DONE_WITH_CONCERNS. All checks pass. The concerns are minor and listed at the end.

## Files
New, in `src/longform/lf02/`:
- `parts/article.tsx`: the Ch 2 scaffolding.
  - `Desk`: a lamplit khaki desk.
  - `Iris` / `irisR` / `IRIS_MAX`: the telescope-eyepiece wipe. It is a CSS `clip-path` circle with a mustard brass ring.
  - `ArticleOpen`: the spine of the chapter. A dated SunPage lies on the desk, the camera pushes in, then the iris opens on the vision Stage.
  - Also `pagePush`, `InsidePage` (the Aug 21 page two), `FruitTree`, `SpeechPuff`, `HeightRod` and `Callout`.
- `scenes/Ch2Source.tsx`: 2.1, 2.1a, 2.2 and 2.3.
- `scenes/Ch2Telescope.tsx`: 2.4, 2.4a and 2.5.
- `scenes/Ch2Moon.tsx`: 2.6, 2.7 and 2.8.
- `scenes/Ch2Beavers.tsx`: 2.9 and 2.10.
- `scenes/Ch2ManBats.tsx`: 2.11–2.14.
- `scenes/Ch2Temple.tsx`: 2.15 and 2.16.
- `scenes/Ch2Fire.tsx`: 2.17, 2.18 and 2.19.

Edited:
- `chapters/ch2.ts`: all 21 beats are registered.
- The ch2 chapter card is drawn by LF02.tsx from the timeline. It is unchanged and checked on the sheet.

Scope:
- Scenes run 100–255 lines. No scene imports another scene.
- I did not touch the cold/ch1 scenes, the figures, the kit, the audio mix or the music.
- The "wonder" bed was already placed by music.json at 2.5–2.16, so I made no change there.

## The spine (every article opens on its page)
- Day 1:
  - 2.1: the page lands, and the date line is underlined in mustard as the VO reads it.
  - 2.4: the day-1 page pushes in, and the iris opens on the "telescope" diagram.
- Day 2 (2.6, WEDNESDAY AUGUST 26): iris into the Moon landscape. 2.7 continues the same landscape and clock.
- Day 3 (2.9, THURSDAY AUGUST 27): iris into the beaver world.
- Day 4 (2.11, FRIDAY AUGUST 28):
  - A normal-weight page cross-fades with a thump to the big, dark day-4 page on "big".
  - The iris then opens on 2.12's first frame.
- Day 5 (2.15, SATURDAY AUGUST 29): iris into the sapphire temple.
- Day 6 (2.16, MONDAY AUGUST 31): iris into the orchard.
- End: in 2.19 the iris closes on the smoking telescope, and the day-6 page folds shut on "stopped". The bottom half folds away, leaving the masthead.

## Beat notes and word timing
- 2.1a:
  - The day-1 page slides off and "THE SUN · NEW-YORK, FRIDAY, AUGUST 21, 1835" slides in.
  - A small boxed item gets a hand-drawn mustard ring on "page".
  - Tag "AUGUST 21 · PAGE TWO".
  - The item's text is greeked; no teaser wording is invented.
- 2.2:
  - A mustard swipe runs under "[FROM SUPPLEMENT TO THE EDINBURGH JOURNAL OF SCIENCE.]" on "reprinted".
  - The journal cover slams down on "journal", on the stamp SFX.
  - The byline "BY DR. ANDREW GRANT" pops on "assistant".
- 2.3:
  - The journal fades from "stopped" to "before".
  - A solid gentleman's silhouette in the Grant portrait dissolves, timed from "did" to "exist", leaving the empty dashed outline and "?".
- 2.4:
  - A blueprint diagram, with the camera pulling back from the lens on "lens".
  - A dimension arrow and Tag "24 FT" on "twenty-four". Tag "7 TONS" on "seven".
- 2.4a:
  - Six dated pages pop in on "six".
  - A counter runs 0 → 17,000 from "seventeen" to "words", then Tag "17,000 WORDS".
  - The counter and Tag fade before the push. A unicorn trots onto the front page on "unicorn".
- 2.5:
  - An eyepiece view.
  - The camera zooms into the Moon, then cross-fades to a surface close-up.
  - A bracket and "18 INCHES" on "eighteen".
- 2.7: one continuous camera path.
  - Flowers, then forests on "forests", then the ocean and its breaking waves on "ocean", then the beach on "beach".
- 2.8:
  - The bison herd enters on "animals".
  - The camera pans to the unicorn on "bluish".
  - The head-turn happens across a cut to a close-up on "unicorn", so the flat flip is never seen.
- 2.9: the camera tracks the walkers, including one carrying a baby. It pans to the village on "lived" and to the smoke on "smoke".
- 2.10:
  - The push into one chimney starts on "reasoned" and lands on "fire".
  - A small flame and sparks come up at the chimney mouth on "fire".
- 2.12:
  - A height rod and "4 FT" on "four", fading before the push.
  - A push to the face on "hair".
  - The wings spread on "wings", with the camera pulling back.
- 2.13:
  - The two man-bats walk upright to meet.
  - They talk with speech puffs that hold squiggles, not words.
  - Their gestures speed up on "waved".
- 2.14: a naturalist's plate with the man-bat, wings spread and pinned. The VESPERTILIO-HOMO label comes on "Latin". DocStamp "MAN-BAT" on "man-bat".
- 2.15: the temple glow ramps on "sapphire", and the camera tilts up to the gold roof on "roof".
- 2.16: three man-bats eating fruit under fruit trees, the temple in the distance and one gliding overhead. A push in on "peacefully".
- 2.17: a slow hold on the telescope by day.
- 2.18 (fact-checked as a burned hole, not destruction):
  - The Sun arrives on "left", and the beam focuses on "focused".
  - The flame comes up on "burned".
  - A charred, ember-ringed hole in the roof on "hole", then the flame dies back.
  - A dashed ring with "15 FT AROUND" on "fifteen".
  - Smoke drifts across the telescope. The telescope itself stays intact.
- 2.19:
  - The smoke clears and the iris closes.
  - The day-6 page folds shut on "stopped".
  - A candle comes up on "York". Tag "NO WAY TO CHECK" on "no".

## Visual review
Contact sheets (rows = beats; columns = 15%, 50% and 85%):
- `docs/screenshots/lf02-sheet-ch2a.png`: the ch2 card and 2.1–2.4
- `docs/screenshots/lf02-sheet-ch2b.png`: 2.4a–2.8
- `docs/screenshots/lf02-sheet-ch2c.png`: 2.9–2.14
- `docs/screenshots/lf02-sheet-ch2d.png`: 2.15–2.19

Every beat has a camera move of at least 4%, or a pan, plus layered motion.

No label is mid-typing at 50%. Tags enter before 50% and are settled by then, or enter after it.

One fix round, after viewing the sheets:
- 2.3: the portrait's nameplate was clipped at the frame edge, so the shot was reframed to hold both props.
- 2.8: the bison overlapped, so I spaced the herd and gave it a uniform entry.
- 2.19:
  - The fold now keeps the masthead (before, the plain back of the sheet was showing).
  - The street-lamp prop was replaced with a desk candle.
  - The Tag was moved off the page.

I also checked extra frames: the 2.8 close-up at frame 262, the 2.12 rod at 50, 2.18 at 300 and 2.19 at 190.

## Verification
- `npx tsc --noEmit`: passes.
- CastSheetEp07 md5 = eabab0e2ea7bec53eb5cae466968ff42 (matches).
- LF01Thumb md5 = f93e0a92f36430d161c23eae13d71176 (matches).

## Known weaknesses
1. 2.8 close-up: with headTurn = 1, the unicorn's head reads as a flat, upward-looking profile. It isn't a clear "looking at us". It's acceptable and the cut hides the flip, but it's the weakest creature moment.
2. The 2.13 man-bats glide (with a bob) rather than walk. ManBat has no walk cycle.
3. 2.12: at the wing spread, the arms snap from the "stand" pose to "wings" at wing = 0.5. It is one frame, during motion.
4. The landscape close-ups in 2.7 (flowers, 2.1×) are flat khaki fields. The figure has no ground detail.
5. Iris pin-points at the 15% frames of 2.4, 2.9, 2.11 and 2.16 are tiny mustard dots on the headline. That's intentional (the iris is just starting), but they could look like specks in a still.
6. 2.2 at 85%: the journal cover is part-cropped at the left edge as the camera settles on the byline. It's a prop, not a label.
7. 2.14: the plate's top edge and wingtips crop at the 50% frame during the move.
8. The 2.1a Tag sits over the page's greeked text (no figure), as do the "15 FT AROUND" callout lines beside the hut.
9. Invented on-screen text, all illustrative:
   - the running head "THE SUN · NEW-YORK, FRIDAY, AUGUST 21, 1835";
   - "BY DR. ANDREW GRANT" (the articles attributed the text to Grant, but there was no printed byline in this form);
   - the "[FROM SUPPLEMENT TO THE EDINBURGH JOURNAL OF SCIENCE.]" line follows the real 1835 heading.
