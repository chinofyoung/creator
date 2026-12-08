# Task 3 review: Ep06 composition and scenes 1-6

Spec verdict: PASS (✅)
Quality: 0 Critical, 1 Important, 3 Minor

## Spec checks
- SFX cues come from timeline.json absolute frames via `sfxLocal`. AmbientTrack uses the timeline `ambient` beds (fade 10). `SfxTrack` is given `sectionEnd`, so overruns are capped and faded. All files are under 140 lines.
- No scene imports another scene and nothing imports from another episode. Shared pieces sit in `scenes/parts/`.
- Every beat sits in `DeskStage`, which gives the default push-in and drift. Beat 1 uses `SLOW_CAMERA`, as in Ep04/05.
- Safe area: stills show no type above y 154, below y 1498 or right of x 950. Caption pills end at about x 930 or less. The beat 1 UNSOLVED stamp's right edge is about x 905 at f184, which is over 20 px clear.
- Palette and type are noir inks plus RED only. The beat 4 loop and "Wow!" are WowPrintout's built-ins, so no kit MarkerCircle is stacked on them.
- Captions match the script verbatim (`timeCaptionChunks` checks them). Beat 6's pill reads "THOUGHT ALIENS MIGHT USE." That is a quote of what some scientists thought, not a claim. No beat in 1-6 claims or implies aliens. There is no portrait; Ehman appears only as a typed tag.
- Beat 4 timing: the loop draws after the column has been visible since about f24, and "Wow!" finishes on the spoken word.

## Controller observation (beat 6)
The red blob in `ep06-beat06.png` (mid, f~95) is not a clipped asset. It is the first stroke of "WHY HERE?", which starts at pin+2 (f88) and is mid-write. The card is on top of the print, so nothing is clipped there. The finished state is in `ep06-beat06-f170.png`:
- "WHY HERE?" straddles the card's bottom edge. The tops of "HERE?" collide with the card edge, and the "?" overlaps the print's source marker.
- "WHY" is struck through by the beam tower, which hurts legibility.
- The 1420 MHz card (y 640-980) covers the print's whole upper half: the inset trace, the arc and most of the source path. Only the beam tower and the dish are left visible.
- The print's purpose is mostly lost, but it is a resting backdrop here. The beat 5 story is already told, and the card is the subject. So this is acceptable as context and not a spec failure.

## Findings

### Important
- `scenes/Beat06Hydrogen.tsx:38`: the MarkerNote at (330,1010) sits on the card edge (card bottom is at about y 980). It also lands on the beam tower and the source marker. The "marker note" payoff of the beat reads cluttered, and "WHY" is partly hidden behind the tower. Move it clear of the print's busy parts. Options: drop it into the folder's empty area below the print at about y 1290-1340, with the pill still below at y 1400+, or slide the card up. Check the safe area afterwards.

### Minor
- `scenes/Beat06Hydrogen.tsx:30`: the print sits at `sweep=0.96` under the card, so its upper half is hidden. Either raise the card to reveal the arc, or accept the print as texture. It would also help to carry the beat 5 pin onto the print. Beat 5 pins it at 96, but beat 6 draws no pin, so the pin vanishes at the cut.
- `scenes/Beat05Duration.tsx:34`: the `enter < 1` branch and the `Print` for beat 4's printout are conditional on `paper2`. At the cut the REST printout has a different position (rot -1.6, y 560) from beat 4's final print (y 410, rot -0.8), so there is a small jump. It is hidden by the card slide, but a mismatch remains at f0.
- `Ep06.tsx:51`: `sting` is typed as optional and is handled, but the guard `sting ? {...} : false` hides a missing `endsting` entry in timeline.json. It is harmless for now.

## Task 4 stamp cue list
Confirmed from the implementer's list, with additions. Beat-local frames, VO from `VO_SEGMENTS`:
- Beat 1 UNSOLVED at local 189: mid-phrase. The phrase ends at about 222, and the beat ends at 230.
- Beat 8 NO SIGNAL x3 at 111/123/135: all mid-phrase. The phrase runs 109-146 and the beat ends at 154. This needs a decision: stagger the first two onto "again and again" (segment 1 ends at local 92), or lengthen the beat.
- Beat 9 UNPROVEN x3 at 45/102/171: each is early by 3-11 frames. Suggested 50/110/184.
- Beat 10 UNPROVEN at 147: the phrase ends at about 161. Suggested 163. The beat ends at 169.

Additions the implementer missed:
- Beat 8 pins at 3/24/45 pin the slips "1977", "1995", "2012" before any date is spoken. This is fine (the slips arrive early), but the slips should be present at those frames.
- Beat 7 pin at 51: the red pin lands before "Sagittarius" is spoken. The single voiced segment runs 0-87 frames and the name falls at about 65-87. Consider moving the pin to about 62.
- Beat 11 folder cue at 120: it falls during "explained" (VO ends at 131). The implementer accepted this. The CASE OPEN stamp at 132 is correct, 1 frame after the last word.
- Beat 9 paper cues at 0/63/122 match the starts of questions 1/2/3. No change needed.
- Static beds: timeline.json has beds on beats 1, 2, 5, 6, 7, 8 and 10 only. That matches the brief (1, 2, 5-8, 10). Beats 3, 4, 9 and 11 have no bed by design.
