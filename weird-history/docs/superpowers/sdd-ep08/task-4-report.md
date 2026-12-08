# Task 4 report: Ep08 scenes 7–11

**Status:** DONE_WITH_CONCERNS (minor; see Concerns)

## Files changed (all inside src/episodes/ep08/)
- NEW `scenes/Beat07Escalate.tsx` (99 lines)
- NEW `scenes/Beat08Admiral.tsx` (70)
- NEW `scenes/Beat09TwelveYears.tsx` (74)
- NEW `scenes/Beat10Kaiser.tsx` (81)
- NEW `scenes/Beat11OnePig.tsx` (110)
- NEW `scenes/parts/Escalate.tsx` (132): `TallyTag` (counting Oswald tag), `Linstock` (lit/out slow match with a smoke curl), `DeckRail`, `Deck`
- NEW `scenes/parts/Years.tsx` (110): `YearCalendar` (1860→1872 flip pages; the ep03 Calendar hard-codes "1518"), `Bunting`
- EDIT `Ep08.tsx`: beats 7–11 now use the real scenes; the placeholder import is gone
- DELETED `scenes/parts/Placeholder.tsx` (nothing uses it now)

No kit files, Root.tsx or package.json were touched. No scene imports another scene. All files are under 350 lines.

## What each beat shows
- **7 Escalate (170 f):** Sea on top, US shore in front. Three warships are already anchored (carried over from beat 6); ships 4 and 5 pop in on "five warships", each with impact ticks. The US camp grows: back-row tents, then the front row and a field gun, then a rank of five navy infantry. The "461 TROOPS?" tally (navy) counts up over the camp on "hundreds of troops". The "~2,000 MEN?" tally (brick) counts up over the fleet on "two thousand men". Both tags carry the "?" hedge exactly as briefed.
- **8 Admiral (166 f):** On a frigate quarterdeck (bulwark rail, plank deck), with the small US camp on the far shore. Baynes holds the telescope up, lowers it on "refused to fire", and shakes his head slowly through "He wasn't starting a war over a pig". A Royal Marine gunner stands behind a run-out gun with a lit linstock. As the line ends he gently blows (the ep03 `Puff`), the flame shrinks out and a curl of smoke rises. Nothing fires. A "REAR ADM. BAYNES" side tag sits top-left; there is no quote text anywhere.
- **9 Twelve Years (225 f):** A wall calendar hangs over the two camps: a US wedge tent on the left, a British bell tent on the right, and a shared camp table. On "for twelve years" the pages flip from 1860 to 1872, timed across that phrase, with ticks when they land. On "mostly got along" both soldiers raise their mugs. They lean in and clink on the toast sfx (local frame 135), with ticks. On "sharing holidays and sports" bunting unrolls between the tent poles, a cricket bat and a baseball bat appear crossed under the table, and two small soldiers play behind (a baseball swing and a cricket drive).
- **10 Kaiser (148 f):** A study wall with the big island map, its border still wobbling. Kaiser Wilhelm I slides in and taps the island twice on "settled it". He is positioned from `KAISER_TAP_AT` so his fingertip lands on San Juan. The border then swings to Haro Strait (the US claim) and holds. On "went to America" he taps again and the island cross-fades to navy. "SETTLED · 1872" (navy) stamps down at y=300 on the stamp sfx (local frame 111). A "KAISER WILHELM I" tag sits under him.
- **11 One Pig (139 f):** A soft mustard sunburst. A gilt oval portrait swings gently on its nail, settling as the swing damps out. Inside, the pig sits smug in its tiny laurel wreath. A US infantryman and a Royal Marine stand on either side. On "One pig." a mustard "THE ONLY CASUALTY" plaque springs in, and both soldiers raise their mugs to the pig with a small lift. On the ding (local frame 98) mustard twinkles light the frame. The tone is affectionate, not morbid.

## Audio
- ships.wav: `Ep08.tsx` already caps it at the end of beat 6 with a 10-frame fade (`CAPPED = ["ships"]`), so it does not spill into beat 7. Confirmed, unchanged.
- The beat 11 ding keeps its per-entry volume of 0.5 (`s.volume ?? …`). Confirmed, unchanged.

## Verification
- `npx tsc --noEmit`: clean for all Ep08 and kit code. The only errors are in `src/longform/figures/Poyais.tsx`, which can't find `./PoyaisDocs`. That file belongs to another agent's work in progress and is not mine.
- Stills rendered with `scripts/render_beat_stills.mjs ep08` (sandbox off) and viewed. Each beat's middle frame plus beat-local frames 7:60 and 7:150; 8:20, 8:130 and 8:160; 9:40, 9:85, 9:140 and 9:200; 10:20, 10:60 and 10:130; 11:40 and 11:120. All are in `docs/screenshots/ep08-beatNN[-fX].png`. I changed things between renders:
  - Beat 7: the troop tag overlapped the tents and the "?" ran past its inner box. I widened the tag, moved it to the shoreline and made the tents and rank smaller.
  - Beat 8: the cannon was tiny and the linstock floated free. I enlarged the gun, put the staff in the gunner's hand and made the flame bigger.
  - Beat 9: the scene was small under an empty sky. I raised the horizon and made the calendar, figures and tents bigger.
  - Beat 11: the pig was cropped at the oval's top. I scaled it down and made the plaque smaller.
- Safe area: all type sits within y 154–1498 and x ≤ 950. The tags span roughly x 120–800.
- Regression: I backed up the `epNN-beat01.png` references for Ep01–07, re-rendered each, compared, and restored the references.
  - Ep01, 02, 04 and 07 are byte-identical.
  - Ep03, 05 and 06 differ only by render noise: the difference image has a maximum of 1, 8 and 2 out of 255, and a mean of about 0.0001–0.0003.
  - None of these episodes use any file I touched.

## Concerns
1. **Beat 11 salute.** The kit `Soldier1859` has no salute pose, and I'm not allowed to edit kit files. So the "gentle salute" is both soldiers raising their mugs to the pig (the `toast` pose, which reads close to a salute). A real salute pose would need a kit change.
2. **Beat 7 word timing.** "five warships" and "two thousand men" are cued at fixed offsets (+38 and +80 frames) from the start of segment 1. The silencedetect segments give no word-level timing. On the stills the cues line up with the caption chunks.
3. **Beat 8 staging.** The gunner stands behind the gun carriage, so the gun hides his legs. It reads as tending the gun, but it isn't a textbook gun-crew position.
4. **Beat 11 crop.** The portrait crops the pig at the bottom of the oval, like a bust portrait.

## Fix round 1

**Status:** DONE

1. **Beat 8: the match goes out on "pig".** `blow` was `wasnt + 34`, so the match went out around local frame 124. It is now `segEndLocal(8, 1) - 12`. The voice line ends at local 159 (5.303 s × 30), so the gunner's puff starts at 147 and the flame dies over frames 151–159, landing on the last word. In the stills the match is still lit at 8:140, the puff is mid-blow and the flame is shrinking at 8:152, and it is out with smoke curling up at 8:160.
2. **Beat 10: the Kaiser no longer covers anything important.**
   - He now stands on the east (Washington) side, facing left, at scale 1.9 (was 2), and slides in from the right.
   - The map is now scale 1.1, centred at (480, 760). His position still comes from `KAISER_TAP_AT`, so the fingertip lands on San Juan.
   - The "VANCOUVER IS." label and the whole western channel, where the border settles on Haro Strait, are now fully clear (stills 10:20, 10:60, 10:100, 10:130).
   - The "SETTLED · 1872" stamp moved to (420, 240). At rest there is about 25 px between the stamp and the spike tip (10:130). During the stamp's first few frames it slams in at 1.6× and briefly overlaps the spike area, which lasts under 5 frames.
   - The "KAISER WILHELM I" tag now sits under him.
   - Trade-off: he now partly covers the "WASHINGTON" label and the small eastern islands. That side doesn't change in this beat.
   - At rest, the top-right corner of the stamp's rotated plate border reaches about y 150, just above the 154 safe line. It is only the plate edge; the type itself starts around y 190.
3. **Optional: gunner at the breech.** The gun moved to x 720 (muzzle pointing right, to sea) and the gunner to x 600. He now stands behind the breech end, with the linstock between him and the admiral.

Verification: typecheck is clean, apart from another agent's unfinished file `src/longform/figures/Poyais.tsx` (missing `./PoyaisDocs`), which is not mine. I re-rendered and viewed beat 8 at 30, 83, 140, 152 and 160, and beat 10 at 20, 60, 74, 100, 116 and 130. Only `Beat08Admiral.tsx` and `Beat10Kaiser.tsx` changed.
