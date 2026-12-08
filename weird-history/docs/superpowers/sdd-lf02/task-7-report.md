# Task 7 report: LF02 Chapter 4, "The Man Behind It" (4.1–4.12 and the card), the end card, and LF02Thumb

Status: DONE_WITH_CONCERNS. All checks pass. The main concern is a script/VO mismatch on 4.4 (see Concerns, item 1).

## Files
New, in `src/longform/lf02/`:
- `parts/ch4Parts.tsx`, props for this chapter:
  - Study: a night room with a window and the Moon
  - StarChart, with constellation lines that draw on
  - BookStack
  - Letter: a sealed envelope that opens into the written sheet
  - MarginCartoon: an ink doodle that draws on
  - Manicule: a printer's pointing fist
  - LaughPuff: a "HA!"
  - CorrectionNotice
  - ObitColumn
- `scenes/Ch4Locke.tsx`: 4.1 and 4.2.
- `scenes/Ch4Hoax.tsx`: 4.3, 4.3a and 4.3b.
- `scenes/Ch4Sun.tsx`: 4.4 and 4.5.
- `scenes/Ch4Poe.tsx`: 4.6, 4.7, 4.8 and 4.8a.
- `scenes/Ch4Herschel.tsx`: 4.9, 4.10 and 4.10a.
- `scenes/Ch4Finale.tsx`: 4.11 and 4.12.
- `Thumb.tsx`: `LF02Thumb`, 1280×720.

Edited:
- `chapters/ch4.ts`: all 16 beats are registered.
- `src/longform/LongformRoot.tsx`: adds one import and `<Still id="LF02Thumb">` at 1280×720.

Not changed:
- The ch4 chapter card and the end card (`LongformEndCard`) were already drawn by LF02.tsx from the timeline. I checked both on the sheets and changed nothing there.
- I didn't touch earlier scenes, figures, the kit, LF02.tsx, the audio mix or the music.

Scope: scenes run about 85–200 lines. No scene imports another scene.

## Beats (all word-timed with wordAt)
- **4.1 Locke writes by lamplight.** His study at night, with the Moon in the window.
  - A pinned Sun page pops on the wall on "Sun", which keeps the masthead spine.
  - Sheets of copy drop at his feet.
  - The camera pushes 1.02 → 1.2. Tag "RICHARD ADAMS LOCKE" on "Richard".
- **4.2 Locke among his charts.** Locke is in the "gesture" pose.
  - Tag "WELL-EDUCATED ENGLISHMAN" from frame 4. It fades before the pan.
  - The camera pans to three star charts. Their constellations draw on from "astronomy".
  - Book stacks pop onto a table on "real".
- **4.3 Rivals call it a hoax; the Herald names Locke; then the tavern.**
  - Two rival pages drop in on "rival" and "papers": TRANSCRIPT "A HOAX!" and EVENING STAR "HUMBUG!".
  - A DocStamp "HOAX!" lands on "hoax" (the stamp SFX).
  - On "Herald", the rival pages slide out and THE HERALD masthead pops in. A manicule extends on "finger" toward an oval portrait of Locke labelled "R. A. LOCKE", which pops on "Locke".
  - It cross-fades on "story" to the tavern. Locke (drink pose) faces a rival reporter, using LF01's Reporter, who listens, then takes notes after "admitted". A wordless speech puff appears.
  - **Tag "THE STORY GOES" enters on "story" and stays to the end of the beat.**
- **4.3a The 1840 letter.**
  - A sealed envelope (with an "L" seal) slides across the desk.
  - On "public" it opens into a letter headed "TO THE EDITOR OF THE NEW WORLD." and signed "R. A. LOCKE.". The body text is greeked.
  - Tag "1840" on "eighteen". The camera pushes in.
- **4.3b Satire.** Locke writes at his desk, and the letter is pinned up beside him.
  - A mustard plate "SATIRE" pops on "satire".
  - From "astronomers" to "life", a margin cartoon draws on in the letter: an astronomer, an absurdly long telescope, and a planet with tiny houses and a "?".
- **4.4 Never retracted.** The camera pulls from the masthead to the full day-1 Sun page.
  - DocStamp "NEVER RETRACTED" on "retracted". It sits in a WorldOverlay, so it stays pinned to the page as the camera pulls back.
  - Four readers flank the page, all facing right, and laugh in turn ("HA!") on "hoax" and "really apologised".
  - **There is no dated "admission" item on screen**, per the Sept 16 ruling.
- **4.5 Still popular.**
  - The Ch3 ClaimChart, "THE SUN · COPIES A DAY · BY ITS OWN ACCOUNT", continues through September. **The line stays roughly level, with no spike.**
  - **Tag "THE SUN CLAIMED" from frame 2, up for the whole beat.**
  - A laughing reader is on the right, with "HA!" on "amused".
- **4.6 Poe glowers** in a study with the Moon window. A small brick storm cloud with flickering bolts pops over him on "mind".
  - Tag "EDGAR ALLAN POE" on "Edgar". The camera pushes in.
- **4.7 Hans Phaall.**
  - The Southern Literary Messenger (RICHMOND · JUNE 1835). On "story", a round balloon lifts out and floats along a dotted route to the Moon.
  - On "He", the camera pans to Poe glowering beside a day-1 Sun page.
  - **Tag "POE LATER CLAIMED"** on "later".
  - A brick dotted arrow runs from the Moon balloon to The Sun on "stolen", and a "?" plate appears. There is no crumpled sequel.
- **4.8 1844.**
  - Tag "1844" from frame 4.
  - Poe, with a moustache, writes. On "printed" (the press SFX), the 1844 Sun page slams in. Its date is SATURDAY, APRIL 13, 1844, the headline "THE ATLANTIC / CROSSED IN / THREE DAYS!", and the subhead MR. MONCK MASON'S BALLOON, "VICTORIA.". The VOL. II furniture is off.
  - On "balloon" (whoosh), the camera pulls back and the airship balloon crosses the sea.
- **4.8a The correction.**
  - The airship floats in the night sky.
  - On "correction", a notice slides up beneath it: "THE SUN · NEW-YORK, MONDAY, APRIL 15, 1844." over "THE BALLOON.", with greeked text.
  - Tag "TWO DAYS LATER" on "two". A greeked line is swiped in mustard on "inclined".
  - On "wrong", the balloon tilts and sinks.
- **4.9 Herschel at the Cape.** CapeObservatory, with the house, Table Mountain and the telescope.
  - Herschel reads the pamphlet, facing right so "GREAT DISCOVERIES" isn't mirrored, and switches to "smile" on "found". Two "HA!"s pop.
  - Tag "CAPE OF GOOD HOPE" on "South". The camera pushes in.
- **4.10 Letters.**
  - The LetterPile on Herschel's desk grows from 4 to about 46, while six letters fly in.
  - A man-bat Lithograph pops onto the pile on "man-bats".
  - Herschel is in "sigh", and turns weary from "asking".
- **4.10a The obituary.**
  - A black-bordered column, "OBITUARY. / RICHARD ADAMS LOCKE. / DIED 1871.", with greeked text and the Moon in the corner.
  - Tag "1871" on "eighteen".
  - The camera pushes on "obituary". Two lines are swiped in mustard on "successful". This is the paraphrase: no quotation is put on screen.
- **4.11 The spread.**
  - A large "THE SUN." masthead banner sits over the hand press. The press pulls faster and faster.
  - From "story", 56 Sun pages (days 1–6) fly out of the press on a golden-angle spiral, each one later than the last. The camera pulls back 1.25 → 0.66, so they multiply across and past the frame.
  - Tag "EXCITING" on "exciting" and Tag "OFFICIAL" on "official".
- **4.12 Final shot.** The NYStreet1835 night street.
  - The Moon rises over the rooftops (moon 0.15 → 0.85) as the camera rises.
  - **No creatures.** The cart is off.

## Visual review
Contact sheets (rows = beats; columns = 15%, 50% and 85% frames), all re-rendered after the fixes:
- `docs/screenshots/lf02-sheet-ch4a.png`: the ch4 card, 4.1, 4.2, 4.3 and 4.3a
- `docs/screenshots/lf02-sheet-ch4b.png`: 4.3b, 4.4, 4.5, 4.6 and 4.7
- `docs/screenshots/lf02-sheet-ch4c.png`: 4.8, 4.8a, 4.9, 4.10 and 4.10a
- `docs/screenshots/lf02-sheet-ch4d.png`: 4.11, 4.12 and E

Every beat has a camera move of at least 4% scale or a pan, plus layered motion. No Tag is mid-unfurl at 50%: each one either enters before 50% and has settled by then, or enters after it.

Fix round after viewing:
- 4.3: the dimmed rival pages showed through behind the Locke portrait. They now slide out of frame on "Herald".
- 4.3b: Locke was pushed off the left edge. The camera was reframed and the letter enlarged.
- 4.5: the reader was moved in from the right edge.
- 4.7: "POE LATER CLAIMED" sat over the Moon and balloon, and the arrow crossed Poe's body. The Tag moved to the right, the Moon moved left, and the arrow now arcs over Poe's head.
- 4.8a: the balloon sat against the Tag, so it moved right.
- 4.9: Herschel faced left, which mirrored the pamphlet's text. He now faces right.
- 4.10a: the 85% push clipped the column top and the Moon. The push was reduced from 1.36 to 1.2.
- 4.11: the pages were too sparse, so the count went from 34 to 56, on a tighter spiral.
- Thumbnail: the man-bat was scaled from 1.55 to 1.4 and shifted left.

## Thumbnail
- `docs/screenshots/lf02-thumb.png` (1280×720), with a 320 px check at `docs/screenshots/lf02-thumb-320.png`.
- The man-bat, wings fully spread, stands in front of a big Moon on a navy sunburst.
- The day-1 SunPage ("THE SUN." / "GREAT ASTRONOMICAL DISCOVERIES") is tilted on the left.
- "NEW YORK / BELIEVED THIS" is in extruded mustard Anton (2 and 2 words), with a brick ribbon "THE GREAT MOON HOAX".
- At 320 px, the headline, the man-bat and "THE SUN." all read clearly. The right wingtip bleeds off the frame edge on purpose.

## Verification
- `npx tsc --noEmit`: passes. It was run after all edits.
- CastSheetEp07 md5 = eabab0e2ea7bec53eb5cae466968ff42 (matches).
- LF01Thumb md5 = f93e0a92f36430d161c23eae13d71176 (matches).
- **Placeholder check:** the timeline has 62 "vo" segments, and every one has an entry in `chapters/*.ts`. The other segments are the title, the chapter cards and the end card, which LF02.tsx draws with kit cards. **No Placeholder beats remain in LF02.**

## Concerns / for the controller
1. **The 4.4 VO still says the Sept 16 admission.** The ledger ruling drops it, but SCRIPT.md, lines.json and the generated 4.4 audio still read "On September sixteenth it admitted the series had been a hoax". words.json has those words too. My picture follows the ruling: it shows no dated admission item, only "NEVER RETRACTED" and laughing readers.
   - If the line is regenerated without the admission, B44Never only keys on "never", "retracted", "On", "hoax" and "really". So drop the `on`/`hoax` keys, or re-key them; `wordAt` will throw loudly on a missing word.
2. **Invented or illustrative on-screen text:**
   - The rival names TRANSCRIPT and EVENING STAR are real NY papers of the era. I haven't confirmed that they in particular called it a hoax. Their headlines "A HOAX!" and "HUMBUG!" are invented.
   - "R. A. LOCKE"
   - "TO THE EDITOR OF THE NEW WORLD." (FACTS: the 1840 letter was to the New World)
   - "SATIRE"
   - "NEVER RETRACTED"
   - The 1844 subhead MR. MONCK MASON'S BALLOON, "VICTORIA." (FACTS names Monck Mason and the Victoria)
   - "THE BALLOON." as the correction's heading, and its date MONDAY, APRIL 15, 1844 (FACTS: correction 15 April 1844, single source)
   - "OBITUARY. / RICHARD ADAMS LOCKE. / DIED 1871." The obituary doesn't name a paper, and its wording is greeked.
3. **4.9 hedge:** the VO hedges ("he's said to"), but I added no hedge Tag; the "HA!" puffs carry the beat. Add "SO IT'S SAID" if you want the hedge on screen.
4. **Minor framing:** some figures run off the frame edge mid-pan: Locke at the 4.2 end and the Moon at 4.7c. No labels clip.
5. **4.11:** pages fly over each other and past the Tags' corners, which is intended as the "multiplies" image. Some page edges touch the corner Tags at 85%.
6. **The press:** HandPress has no operator in 4.11. The press runs on its own.

## Fix round 1 (4.4 Sept 16 ruling applied to the audio)
- **Script:** `SCRIPT.md` (the scene table row) and `lines.json` (`caption` and `tts`) for 4.4 now read exactly: "And The Sun? It never retracted the story, and it never really apologised."
- **Old files kept:** the old 4.4 files were moved, not deleted, to `/private/tmp/claude-501/s/656028644977/scratchpad/old-4.4/`.
  - `public/lf02/vo/4.4.wav`, `alignment/4.4.json` and `scripts/raw/4.4.mp3`. The raw mp3 had to go too, or gen_audio would have reused it.
  - Copies of the old `timeline.json` and `words.json` are there as well.
- **Audio regenerated:** `gen_audio.py vo` generated only 4.4 (74 TTS characters), with the same George settings and the per-clip loudness step. The new clip measures −16.0 LUFS integrated, the same as the other clips. It runs 5.24 s, against 9.34 s before.
- **Derived files rebuilt:**
  - `build_timeline.py` rebuilt `timeline.json` and `music.json`.
  - `scripts/build_lf02_words.mjs` rebuilt `words.json` (62 beats).
- **Tests:** `test_build_timeline.py` ran 18 tests, all OK (18/18).
- **New total:** 14437 frames = **8:01.2** (was 14560 / 8:05.3). 4.4 is now 173 frames, and everything after it moved 123 frames earlier. TOTAL_FRAMES comes from the timeline, so the LF02 duration updates by itself.
  - LF02.tsx's header comment still says "14560 frames (8:05)". It is out of my scope, so I left it.
- **B44Never re-keyed:**
  - Camera: "never" (the push to the full page), then the second "and" (the pull-back to the readers).
  - Stamp: "retracted".
  - Laughs: the second "and", the second "never", "really" and "apologised".
  - Gotcha: the first "and" is the opening "And", so the key is `wordAt("4.4","and",2)`.
- **Sync spot-checks** (rows 4.4, 4.8, 4.12, E in `docs/screenshots/lf02-sheet-ch4-fix1.png`, plus `lf02-beats/4.8-f210.png`): the 1844 page lands on "printed", the airship is up on "balloon" at beat frame 210, the Moon rises in 4.12, and the end card is intact.
  - Every later beat is keyed with beat-local `wordAt`, and the SFX use rebuilt absolute frames, so nothing drifts.
  - `lf02-sheet-ch4b.png`, `ch4c.png` and `ch4d.png` were rebuilt from the current frames.
- **Checks:** `npx tsc --noEmit` passes (run after the final edit). CastSheetEp07 md5 eabab0e2ea7bec53eb5cae466968ff42 and LF01Thumb md5 f93e0a92f36430d161c23eae13d71176 both match.
- This round resolves concern 1 above.
