# Task 6 report: LF02 Chapter 3, "Everyone Believed It" (3.1–3.8 and the card)

Status: DONE_WITH_CONCERNS. All checks pass. The concerns are minor and listed at the end. Most are fact-adjacent on-screen text for the controller to rule on.

## Files
New, in `src/longform/lf02/`:
- `parts/ch3Parts.tsx` (336 lines), props for this chapter:
  - NavyBoard
  - RivalPage: another paper's front page
  - ClaimChart, plus claimAt / claimX / claimY
  - BoastFlag
  - QuestionPlate
  - OfficeRow: a brick office front with doors that open
  - PointCard
  - Orrery: planets whose night-side lights can be switched on (`lit`)
  - Rat
  - PrintShopWindow
- `scenes/Ch3Crowds.tsx`: 3.1 and 3.2.
- `scenes/Ch3Claims.tsx`: 3.3 and 3.4.
- `scenes/Ch3Science.tsx`: 3.5 and 3.6.
- `scenes/Ch3Doubts.tsx`: 3.7 and 3.8.

Edited:
- `chapters/ch3.ts`: all 8 beats are registered.
- The ch3 chapter card is drawn by LF02.tsx and is unchanged. I checked it on the sheet.

Scope:
- Scenes run 131–167 lines. No scene imports another scene.
- I did not touch the earlier scenes, the figures, the kit, the audio mix or the music.

## Beats (word-timed with wordAt)
- **3.1 New York went wild.**
  - A day street with a crowd of seven readers, all facing right, jostling.
  - Two newsboys run through, and nine sheets fly.
  - The camera pans and pushes 14%.
- **3.2 The Sun's office, then the reprints.**
  - The crowd flanks the SunOffice, leaving the "THE SUN" sign and the door clear. A newsboy comes out of the door with the latest edition on "latest".
  - It cross-fades on "Other" to the navy board, where three rival front pages drop in, timed to "newspapers", "reprinted" and "story":
    - DAILY ADVERTISER, "LIFE IN THE MOON!"
    - MERCANTILE ADVERTISER, "LUNAR DISCOVERIES"
    - THE NEW-YORKER, "THE MOON PEOPLED!"
  - A mustard strip "A TRIUMPH OF SCIENCE!" pops on "praised".
- **3.3 The boast (fact-checked).**
  - A ledger chart titled "THE SUN · COPIES A DAY · BY ITS OWN ACCOUNT", running July–September 1835 with no y-numbers.
  - **The line is roughly level, with a slight wobble and a small dip in the series week. There is no spike.** The Moon-series week is shaded and labelled "MOON SERIES", so the flat line reads against it.
  - **Tag "THE SUN CLAIMED" enters at frame 4 and stays up for the whole beat.**
  - The masthead clipping (SunMasthead prop) sits above the chart.
  - On "world", a flag "“LARGEST IN THE WORLD!”" is planted on the line in the series week.
  - On "making… boast for weeks", the same flag is planted at three earlier weeks (July and early August), which shows the boast came before the hoax.
- **3.4 Pamphlet and prints.**
  - The six dated Sun pages (days 1–6) are fanned on the desk. On "pamphlet" (the press SFX), they shrink into the Pamphlet, which slaps down.
  - **Tag "SAID TO HAVE SOLD…" enters on "which", is up through "…tens of thousands", and fades out just before "Prints".** Six pamphlet stacks multiply around it, with no numbers shown.
  - It cross-fades on "Prints" to a print-seller's window with the sign "PRINTS · ENGRAVINGS". Three framed man-bat Lithographs pop in, then a "NOW ON SALE" card. A Reader1835 man (facing right) points at the window.
- **3.5 Why people believed it.**
  - A reader of The Sun appears, with a mustard "?" on "believe".
  - The camera pans on "Partly" to a day-1 SunPage.
  - It pushes in on "measurements", where the SunPage `highlight` boxes appear: 24 FEET, 7 TONS and 18 INCHES.
  - Callout cards with leader lines appear: "HYDRO-OXYGEN MICROSCOPE" on "technical", and "SIR JOHN HERSCHEL" on the second "real". The subhead's Herschel line is swiped in mustard.
  - "SIR DAVID BREWSTER" appears on "names".
- **3.6 Thomas Dick.**
  - A night orrery: the Sun and six planets on dashed orbits. Two planets "light up" on "inhabited": mustard halo rings and window lights on the night side.
  - On "Scottish", the book **"THE CHRISTIAN PHILOSOPHER"** slides in. It is the CelestialBook prop with that title: lit planets on the cover, `figure` unset, so **no number anywhere**, and a small "1823" under it.
  - Tag "THOMAS DICK" on "Thomas".
  - On "bestseller", the camera tilts down to an Atlantic strip, AMERICA on the left and BRITAIN on the right, where stacks of the book pop up on both shores.
  - On "argued", the camera tilts back up and every remaining planet lights in turn from "every".
- **3.7 Yale (hedged).**
  - **Tag "THE STORY GOES" enters at frame 2 and stays up for the whole beat**, including "historians doubt the details".
  - Two Professors (variants 0 and 1) walk in along a brick office row.
  - A thought puff with the Edinburgh JournalCover appears on "original".
  - From "sent", they are bounced door to door: knock, the door opens a crack, an arrow card points onward, and they glide fast to the next door. This repeats across four doors.
  - Both shrug on "gave".
  - On "great", the picture fades under a paper wash, like an old print or legend.
  - A DocStamp reading "DOUBTED" lands on "doubt".
- **3.8 The Herald.**
  - An editor's room at night: windows, with the Moon in one.
  - Two stern rival editors read The Sun. They are Reader1835 man and gent with `expression="stern"`, both facing right.
  - A rat scurries across the floor on "rat".
  - The camera pushes in on the gent. Tag "FOUNDED 1835" appears on "started".
  - THE HERALD masthead (HeraldMasthead prop) slams in above him on "Herald", on the whoosh SFX. The Tag fades out first.

## Visual review
Contact sheets (rows = beats; columns = 15%, 50% and 85% frames):
- `docs/screenshots/lf02-sheet-ch3a.png`: the ch3 card and 3.1–3.4
- `docs/screenshots/lf02-sheet-ch3b.png`: 3.5–3.8

Extra frames, in `docs/screenshots/lf02-beats/`:
- 3.4-f60
- 3.6-f300 (Atlantic) and 3.6-f405
- 3.7-f160 (thought puff), 3.7-f205 and 3.7-f370 (stamp)
- 3.8-f110 (rat) and 3.8-f285 (Herald)

Every beat has a camera move of at least 3% scale or a pan, plus layered motion. No hold lasts longer than about 2 s. No label is mid-typing at 50%: every Tag has settled by the mid-frame, or enters after it.

Fix rounds after viewing:
- 3.2: the crowd was moved to the flanks, because top hats were covering the "THE SUN" signboard.
- 3.3: the masthead clipping was clipped at the top edge at 15%, so it was moved down and the camera was re-keyed.
- 3.4: the 15% frame was an empty desk, so the six dated pages were added; they collapse into the pamphlet.
- 3.5: the page was too big (the masthead clipped at the top) and its edge showed at 15%, so it was rescaled and moved, and the world widened.
- 3.6:
  - The 85% frame was mid-tilt, with the "THOMAS DICK" Tag over the clipped book. The Tag now leaves on "bestseller", and the tilt back finishes before 85%.
  - The Atlantic strip was lowered so "1823" doesn't sit clipped at the top edge.
  - The planet glow now reads as mustard rings rather than brown discs.
  - The end camera was re-keyed so the book isn't clipped at the left edge.
- 3.7: the arrow cards were moved beside the doors.
- 3.8:
  - Street oil lamps were replaced by windows (they were the wrong prop indoors).
  - The rat was enlarged; it read as a mouse.
  - The masthead scale was reduced so it clears the top hat.
  - A push was added through the middle hold.

## Verification
- `npx tsc --noEmit`: passes.
- CastSheetEp07 md5 = eabab0e2ea7bec53eb5cae466968ff42 (matches).
- LF01Thumb md5 = f93e0a92f36430d161c23eae13d71176 (matches).

## Concerns / for the controller
1. **On-screen names not in FACTS.md (3.5):** "HYDRO-OXYGEN MICROSCOPE" and "SIR DAVID BREWSTER" are from my memory of the 1835 text. Both appear in Locke's series as I recall it, but FACTS.md doesn't list them.
   - "SIR JOHN HERSCHEL" is safe: it is in the real subhead.
   - If you want zero risk, change the Brewster card to another highlight of the Herschel line, and the microscope card to "LENS · 24 FT". Both are one-line edits in `Ch3Science.tsx` (`Note` texts).
2. **Rival paper names (3.2):**
   - DAILY ADVERTISER, MERCANTILE ADVERTISER and THE NEW-YORKER are real New York papers of 1835. The New-Yorker and the Daily Advertiser are commonly cited as having praised the series, but FACTS.md only says "other papers reprinted/praised".
   - Their headlines are invented and illustrative.
   - THE HERALD is deliberately not among them, because it was the skeptic in 3.8.
3. **Invented, illustrative text:**
   - "A TRIUMPH OF SCIENCE!" (it echoes the VO)
   - The boast wording "“LARGEST IN THE WORLD!”"
   - "THE SUN · COPIES A DAY · BY ITS OWN ACCOUNT"
   - "PRINTS · ENGRAVINGS"
   - "NOW ON SALE"
   - "FOUNDED 1835". FACTS has the Herald as founded in May 1835 (general knowledge).
4. **3.3 chart dates:**
   - The "MOON SERIES" band covers Aug 25–31.
   - The earlier boast flags are placed in July and early August, to show "for weeks". That fits MH's claim of 26,000 copies on 13 Aug, but the exact weeks are illustrative.
5. **3.6:**
   - The "1823" under the book comes from the controller note in the plan. The figure prop has no year line, so it is a separate small label.
   - The book is used as a period-style stand-in (CelestialBook prop with a new title), not a facsimile.
6. **3.7:**
   - The professors glide with a bob, because the figure has no walk cycle.
   - At the 50% frame they are mid-bounce between doors 1 and 2, and an arrow card peeks out between them. It's busy but readable.
7. **3.1 and 3.2 crowds:** readers overlap a little, which is intended for a crowd. Every reader faces right, so there's no mirrored "THE SUN".
