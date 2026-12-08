# Task 4 report: Ep 3 scenes 7–11, plus the beat 4 fix

Status: DONE_WITH_CONCERNS (all minor; listed at the end). No kit files modified. `find src/kit -newer task-3-report.md` returns nothing, so the Ep01/Ep02 md5 proof was not needed.

## Files

Created in `src/episodes/ep03/scenes/`:
- `Beat07DidNotHelp.tsx` (81 lines)
- `Beat08Shrine.tsx` (149 lines)
- `Beat09September.tsx` (71 lines)
- `Beat10Why.tsx` (70 lines)
- `Beat11Mystery.tsx` (81 lines)

Created in `scenes/parts/`:
- `StageSet.tsx` (73 lines): beat 6's square, stage, band, deck dancers and held trio as one set, driven by an animation clock `t`. It also exports `SquareBackdrop` and the layout constants (`SQUARE`, `STAGE`, `DECK`, `HELD`, `BAND`, `MUSICIAN_SCALE`).
- `Props.tsx` (257 lines): `SourNote`, `NoMusicSign` (lute, circle-slash, "NO MUSIC"), `BellRings`, `Calendar` (flip pages), `Puff`, `RedShoe` (built from the kit `shoePath`) and `ImpactTicks`.
- `Library.tsx` (139 lines): `LibraryWall`, `Desk` (with open books and a fluttering page) and `QuestionCard` (an HTML card that flips up on rotateX with a spring).

Modified:
- `Ep03.tsx`: beats 7–11 now use the real scenes, and the placeholder import is gone.
- `Beat04Crowd.tsx`: the review fix (see below).

Deleted: `scenes/parts/Placeholder.tsx`. I grepped before and after deleting, and nothing imports it.

No scene imports from another scene. I left `Beat06Stage.tsx` untouched. `StageSet` repeats its layout so beat 6 couldn't regress, which means the two must be kept in step if beat 6's layout ever changes.

## Motion per scene (beat-local frames; cues come from the timeline helpers)

**7: "It did not help."** (44 f; slam at f12, sour note at f18)
- f0–11: beat 6's set keeps running on beat 6's clock (`t = 196 + f`), at beat 6's final push-in of 1.06. The cut from beat 6 is invisible.
- f12, on the slam: everything freezes and the camera snaps to 1.12. The frame washes out (a paper wash plus a navy halftone screen) and jolts hard, under a 0.5 paper flash.
- "DID NOT HELP" (kit Stamp, brick, 104 px, on a paper slab with an ink drop shadow) cuts in on that same frame. It enters 2 frames into its thump, so it is already solid on f12, and an extra 1.35→1 slam scale sits on top.
- f18: the only thing still moving is a crooked brick eighth note with queasy squiggles, which wobbles out of the fife tip, rises, then sags and tips over.
- The joke is on the cure. The dancers keep their weary faces.

**8: "So they banned the music… In red shoes."** (187 f)
- A: the empty stage in the square. The NO MUSIC board on two posts drops in and lands on the stamp (f10), with a jolt. The board shows a lute under a brick circle-slash, with "NO MUSIC" in Anton.
- At seg 1 − 8 (f49) the frame slides left over 12 f to the hill: snow-capped navy2 peaks, a khaki hill, and the kit `HillChapel` on its plateau under a slow mustard sunburst.
- Six pilgrims (Troffea leading) trudge up the ridge with `pose="walk"` and `shoes="red"`, on a 30 f loop. They shrink with distance (0.8 down to 0.4). Faces are weary; men and small figures are dazed.
- The bell (f112) sends ring arcs off the bell-cote.
- On "In red shoes." (f138) the camera zooms 3.4x onto the nearest pilgrim and tracks her, so her brick shoes sit at y≈1200. Small shine ticks pulse around them.

**9: "By September, the dancing finally stopped."** (96 f)
- A wall calendar hangs on a nail: a brick "1518" header and the month in Anton. JULY flips away at f3 and AUGUST at f8, so SEPTEMBER lands at f12, just after the bell starts (f8), with a small jolt.
- In the street, the last dancer (a brick-tint woman, scale 1.4, weary) slows from a 22 f to a 44 f loop with a continuous phase, then stands at f55.
- At f67 she sits on the step, drops onto it with a slight squash, and turns `relieved`. A paper breath puff drifts from her mouth at f73.
- Nothing else moves, so the street reads quiet.

**10: "What caused it?…"** (229 f)
- A library wall with two shelves of books in palette colours. Two scholars (kit `Doctor`, scale 1.45, brick with spectacles and navy2) stand at a desk of open books.
- A big brick "?" hangs over them on "What caused it?" and fades out just before the first card.
- On "Historians still argue." (f45) they point at each other in turn, every 11 f. From the first card on, both scratch their heads (puzzled).
- The cards flip up from their bottom edge on the existing whooshes, each with a little hop from a scholar, and keep their question marks:
  - FAMINE? at f80: paper card, navy text.
  - FEAR? at f126: paper card, brick text.
  - MASS HYSTERIA? at f172: brick card, paper text, plus a small jolt.

**11: "Five hundred years later…"** (205 f)
- Dusk: navy, navy2, brick and mustard bands with halftone and twinkling stars. A paper sun sits half-set behind a small navy silhouette skyline with the single spire. The cobbles are dimmed with navy.
- One big brick shoe (about 330 px wide) sits alone with a long dusk shadow, while the camera creeps in 1.0→1.22.
- On the tap: the toe lifts over f157–163, snaps down on f164 (the `tap` SFX) with a slight overshoot, and impact ticks plus a small jolt fire. It taps exactly once.

## Beat 4 fix
- The front row now stands at y 1318 (was 1366) and is scaled 0.68 (was 0.72). Troffea moved from 1372 to 1346.
- The front/behind split now keys off `FRONT_Y`.
- In the re-rendered `ep03-beat04.png` and `ep03-beat04-f150.png`, every foot clears the caption plate, with Troffea's shoes the closest at a few px above it.

## Verification
- `npm run typecheck`: passes.
- `npm run stills:ep03`: all 11 beats plus the end card render.
- Extra frames viewed:
  - Beat 7: f11, f12, f13, f14, f30
  - Beat 8: f14, f30, f56, f100, f125, f170
  - Beat 9: f10, f16, f60, f85
  - Beat 10: f40, f84, f100, f130, f176, f215
  - Beat 11: f30, f162, f164, f166
  - Beat 4: f20, f150
- Side-by-side contact sheets (half scale) are in `docs/screenshots/ep03-contact-b7..b11.png` and `ep03-contact-final.png`.
- Iteration passes:
  - **Beat 7:**
    - A bug made the flash show before the slam (f11), so f11 was washed out. Fixed.
    - The stamp ghosted in at f11. It now cuts in on f12.
    - The stamp read weak, so I added the paper slab.
    - The sour note was re-anchored to the fife tip.
  - **Beat 8:**
    - The first hill read as a navy lake. It is now snow-capped peaks.
    - Walkers were enlarged and pulled fully into frame.
    - The zoom showed an unpainted corner, so the background was enlarged.
    - The zoom now tracks the walker.
  - **Beat 9:** SEPTEMBER crowded the page edge, so the type went down from 92 to 84. The dancer was enlarged (1.12 to 1.4), and the puff now comes from her mouth.
  - **Beat 10:** the scholars were enlarged (1.3 to 1.45).
  - **Beat 11:** the silhouettes hid the sunset, so the skyline is smaller and a setting sun was added. The shoe's opening is bigger. The impact ticks were moved off the toe.
- **Safe area:** all type sits at y 154–1498 and x<950: the cards' right edges are at about 855, the stamp slab at about 913, the sign and calendar centred. The calendar's nail and rings poke just above y 154 near the end of beat 9's push-in, but they are decoration, not type.
- **Palette:** ink colours only. The dims and washes are navy or paper at partial opacity, as in Task 3.

## Concerns
- **Beat 7 stamp, f12–13:** on the slam frame and the one after, the stamp is still mid-thump (kit 1.6x plus my 1.35x) and crosses x>950 for those 2 frames. It settles inside the safe area by f15.
- **Beat 7 sour note:** the note rises past the bagpiper's head next to the fife player, so it partly overlaps him at f20–30. It still reads as coming from the fife.
- **Beat 8 shoes:** in the "In red shoes" close-up, the nearest pilgrim's skirt hides part of her shoes on some walk frames. The man behind her shows his red shoes fully, so the shoes still read.
- **Beat 6 / StageSet:** beat 7's continuity depends on `StageSet` matching beat 6's layout. They are duplicated, not shared, because I chose not to touch beat 6.
- **Beat 11 shoe:** the shoe uses the kit's broad-toed `shoePath`, scaled up, so at this size it looks a little modern and rounded.
