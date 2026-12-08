# Task 4 report: Ep07 scenes 7–11

**Status:** DONE_WITH_CONCERNS (minor; see the end).

Scope: only `src/episodes/ep07/` was edited. No kit, Root, package.json, Ep06 or audio changes. No git, no worktrees, no subagents.

## Files

Created in `src/episodes/ep07/scenes/`:
- `Beat07Toll.tsx` (57), `Beat08Myth.tsx` (101), `Beat09Inquest.tsx` (60), `Beat10Refund.tsx` (52), `Beat11Today.tsx` (60).
- `parts/Aftermath.tsx` (115):
  - `TollCard`: a plain paper card.
  - `PrintDefs`: a `#print-sepia` tritone filter that maps luminance onto outline → khaki → paper, so the colours stay in the ink palette, plus an engraver's hatch pattern.
  - `PrintMount`, `PrintRule`, `PrintTitle`, `Tankard`, and `MythTag` (a paper luggage tag on a pin, which swings in and settles).
- `parts/Rooms.tsx` (103): `JuryBox`, `CountingRoom` (wall, navy dado, and a sash window onto the far rooftops and the brewery chimney with `Smoke`), `Desk`, `ClerkArm`.
- `parts/Today.tsx` (113): `EveningSky`, `ModernBlock`, `Pavement`, `StreetLamp`, `Passerby` (a tiny, faceless modern walker).

Modified:
- `Ep07.tsx`: imports Beat07–11 and swaps them in for the placeholders. The audio code is untouched.

Deleted:
- `scenes/parts/Placeholder.tsx`, which nothing used any more.

Reuse follows Task 3's conventions:
- Ep01 `Backdrop`: `Layer`, `PushIn`, `SkyDefs`, `jolt`, `rng`.
- Ep03 `Cobbles`.
- Ep04 `CourtWall`.
- Ep07's own `parts/London` (`LondonSky`, `FarRooftops`, `PorterSheet`, `Smoke`).
- Kit: `GeorgianHouse`, `Londoner`, `Judge`/`JudgeBench`, `InquestDoc`, `LedgerPage`, `CoinPouch`, `Gentleman`, `TheatreFacade`, `Plaque`.

No scene imports another scene, and every file is under 160 lines.

## Scenes (beat-local frames)

7. **Toll** (88 f): no figures and no SFX.
   - The empty lane after the flood, lying ankle-deep in still porter (a `PorterSheet` surface about 34 units over the doorsteps). Two houses stand intact either side, with a low heap of rubble between them where two houses stood. A paper wash at 0.18 keeps the contrast soft.
   - The scene fades up from dark (f0–22) under a very slow `PushIn`.
   - The plain card "8 LIVES LOST" fades in (f8–40) and out (f58–82), centred at x 475, y 360. No stamp.
8. **Myth** (184 f): no SFX are added; the timeline's wind bed (0.25, looped) plays under it.
   - An old print hangs on a plaster wall: a St Giles street rendered in the tritone with an engraver's hatch and foxing.
   - Six Londoners stand quietly along a gutter of porter. Three hold tankards and a woman points at the gutter. Nobody is celebrating.
   - The print fades in over f0–16. Its margin title reads "THE BEER FLOOD · ST GILES".
   - On "Historians say there's little proof." (segment 1, f110) the "MYTH?" paper tag swings in on its pin over 36 f, and the image pales: its paper wash goes from 0.3 to 0.6.
   - The whole print fades out over f148–178.
9. **Inquest** (135 f): the courtroom uses Ep04's `CourtWall` with a `Judge` and `JudgeBench`.
   - The judge (x 640, s 1.35) faces left toward three plain jurors (two gentlemen and a worker, scale 1) standing in a panelled jury box.
   - The gavel falls on the gavel sfx (f57–64).
   - The `InquestDoc` slides forward off the bench (f62–74, scale 0.32 → 1.95) to fill the lower frame above the caption.
   - "ACT OF GOD" is stamped on the stamp sfx (f75), with small jolts on the gavel and on the stamp.
   - The camera eases from 1.04 to 1.0. It is told straight.
10. **Refund** (97 f): the brewery's counting house, with the chimney smoking beyond the window.
    - The owner (`Gentleman` "dealer", khaki, expression neutral, scale 1.6) stands behind his desk.
    - The excise `LedgerPage` slides in from the right (f4–22) and stands propped on the desk. "DUTY REFUNDED" is stamped on the stamp sfx (f63), with a jolt.
    - A clerk's navy sleeve and hand push a `CoinPouch` across the desk (f67–79), then withdraw.
    - The owner tips his hat (from f80) with a neutral face. That is the only irony; there is no gloating expression.
11. **Today** (197 f): evening.
    - A generic `TheatreFacade` reading "THEATRE", with no real name or logo. Its marquee bulbs light in a chase over f4–44 and its windows light.
    - Plain modern blocks stand either side, with a street lamp.
    - Five tiny, faceless modern passers-by (120–150 px) stroll in both directions and never look up.
    - The small round `Plaque` ("ON THIS SITE / BEER FLOOD / 1814") sits on the left block.
    - On "Few who pass by…" (segment 2, f105) the camera eases to 1.12 toward the plaque's side, and a glint crosses it (f129–163).

Tone check:
- No person appears in or near a wave anywhere in beats 7–11.
- Beat 7 has no figures, no stamp and no SFX.
- The myth is framed as a later print, pale and tagged "MYTH?", never celebrated.
- The inquest and refund are told straight, with only the owner's hat-tip as dry irony.
- Londoners use neutral faces throughout.

## Verification

- `npx tsc --noEmit`: clean.
- **Stills** (sandbox off, all viewed), saved in `docs/screenshots/` as:
  - beat mid-frames: `ep07-beat07.png` … `ep07-beat11.png`;
  - extra frames: `ep07-beat07-f10`, `-f45`; `ep07-beat08-f20`, `-f140`, `-f170`; `ep07-beat09-f50`, `-f80`, `-f125`; `ep07-beat10-f30`, `-f75`, `-f80`, `-f90`; `ep07-beat11-f30`, `-f170`.
- **Iterations:**
  1. Beat 8: the houses dominated and the people and gutter were tiny. I lowered the house line inside the print, enlarged the crowd (0.78 / 0.92), thickened the gutter and moved the tag off the crowd. The tankards first read as pails, so I redrew them side-on, held by the handle.
  2. Beat 9: only the jurors' hats showed above the rail. I raised them and set them at scale 1.
  3. Beat 10: the owner was sunk behind the desk. I raised him 110 px and brought the pouch hand-over 4 frames earlier, so it lands and withdraws before the beat ends.
  4. Beat 11: the plaque was clipped at the left edge, so I moved it right. I also pulled the lamp in.
  5. Beat 7: the gap between the far rooftops and the street was empty paper, so the cobbles now start at the horizon.
- **Safe area** (all type, at the camera extremes):

  | Beat | Type | Position |
  |---|---|---|
  | 7 | card | x 125–825, y 250–470 |
  | 8 | print title | x ≈ 233–713, y ≈ 1200 |
  | 8 | "MYTH?" tag text | x ≤ 830, y ≥ 540 |
  | 9 | verdict sheet text | x ≈ 385–800, y ≈ 700–1215 |
  | 10 | ledger text and stamp | x ≈ 450–800, y ≈ 640–1140 |
  | 10 | pouch £ | x ≈ 883 at the push's end |
  | 11 | marquee "THEATRE" | x ≈ 470–760 at zoom 1.12 |
  | 11 | plaque text | x ≈ 85–215 |

  Nothing is at y < 154, y > 1498 or x > 950.
- **Length:** unchanged at 1708 frames (56.9 s).
- **Regression:** I copied the references to the scratchpad, rendered `--only 1` for Ep01–06, copied the results out and restored the references.

  | Still | Reference | Re-render |
  |---|---|---|
  | ep01-beat01 | 09e32b12… | same |
  | ep02-beat01 | 0dee9de8… | same |
  | ep03-beat01 | b4c6d986… | **909120ed…, twice in a row** |
  | ep04-beat01 | 2bbc1973… | 33928d44… (the known, accepted AA diff) |
  | ep05-beat01 | 1b9f2a92… | same |
  | ep06-beat01 | f572bc59… | same |

  - **Ep03:** the diff is 569 pixels, max channel delta 4, PSNR 86 dB, so it is anti-aliasing noise and nothing visible. For comparison, Ep04's accepted diff is 197 pixels, delta 9.
  - **No code change behind it:** no existing kit or Ep03 file has changed since Task 3. The only files changed outside ep07 are the other agent's new Ep08 kit files, `CastSheetEp08.tsx` and `src/Root.tsx`. This task touched nothing outside ep07.
  - The `docs/screenshots/epNN-beat01.png` references are unchanged.
- No PNGs in the project root.
- Audio is untouched. I did not listen to the audio.

## Concerns

1. **Ep03 regression md5 drifted.** It is a deterministic, invisible AA difference: 569 pixels, delta ≤ 4. It cannot come from this task's files. It is probably renderer or bundle noise from the other agent's Root/Ep08 additions. The controller may want to accept it as with Ep04, or re-baseline.
2. **Beat 10 owner's bowler hat.** The brief asks for `Gentleman`; its dealer variant wears a bowler, which postdates 1814 (about 1849). `Londoner` "man" (top hat and tailcoat) would be period-correct if a reviewer objects; it is a one-line swap, though Londoner has no hat-tip pose.
3. **Beat 8 tankards are small and soft** inside the faded print. The "mugs at the gutter" reads, but subtly, by design of the fade. Londoner has no drinking pose, so nobody raises a mug.
4. **Beat 9 courtroom** reuses Ep04's 1919-style wall. It is plain plaster and panelling, so it passes for 1814, and the brief asked for it.
5. Beat 11's passers-by are deliberately minimal silhouettes, with no faces at about 130 px.

## Follow-up (coordinator ruling on concern 2)

- **The owner is now period-correct.** In `Beat10Refund.tsx` I swapped the `Gentleman` "dealer" (bowler hat) for `Londoner` "man", who wears a top hat, tailcoat and cravat. He stands at x 250 with his feet at y 1300, scale 1.75, facing the ledger in the "stand" pose.
- **The hat-tip is replaced by a small, courteous bow.** Once the purse lands (f80–94) he tilts forward about 4° about his feet, hidden behind the desk, then straightens. His face stays neutral.
- **Ep03 regression diff** is accepted by the coordinator as AA noise, which closes concern 1.
- `npx tsc --noEmit` is clean.
- I re-rendered `ep07-beat10.png`, `ep07-beat10-f30.png` and `ep07-beat10-f87.png`, and viewed f87 (the peak of the bow). The owner reads clearly above the desk, with the hat top at y ≈ 625. The safe area is unchanged.
- Only `src/episodes/ep07/` was edited.

## Follow-up 2 (tone fixes from task-4-review.md)

The kit's neutral faces carry a faint upturned mouth: Londoner's `MedFace` "neutral" draws "M-6,21 Q0,24 6,21", and Ep04's `Judge` draws "M-7,22 Q0,24 7,22". Neither has a flat option, and `src/kit/` must not be edited, so I fixed this scene-side.

- **New `scenes/parts/Faces.tsx` (about 70 lines):**
  - `LondonerFlatMouth` and `JudgeFlatMouth` take the same x, y, scale and facing as their figure and are drawn straight after it.
  - Each paints a small skin ellipse over the kit's mouth curve and draws a level ink line in its place, at the kit's own stroke weight.
  - `PlainSeal` covers the `JudgeBench` star seal with a plain mustard roundel, an inner ring and a small brick shield with a paper cross. It no longer reads as a US court.
- **Beat 10:** the owner (Londoner "man") gets `LondonerFlatMouth`. It sits inside the bow's rotation group, so it follows the bow. His face is now neutral with no smile.
- **Beat 9:**
  - The judge gets `JudgeFlatMouth` (facing -1) and the bench gets `PlainSeal`.
  - The jurors are now a `JURORS` table at x 118 / 248 / 375 (the leftmost was at 90 and clipped). Each also gets a flat mouth.
  - The jury box is widened to x1 460. The verdict sheet still covers the right juror once it slides in, as before.
- **Beat 8:** the "MYTH?" tag's pin moved from y 560 to y 440, so the card now clears the far-right figure's top hat.
- **Checks:**
  - `npx tsc --noEmit` is clean.
  - Re-rendered and viewed `ep07-beat08`, `-f140`; `ep07-beat09`, `-f50`, `-f125`; and `ep07-beat10`, `-f87`, plus a crop of the owner's face. The judge, jurors and owner all read with flat mouths. The safe area is unchanged.
  - Only `src/episodes/ep07/` was edited.
