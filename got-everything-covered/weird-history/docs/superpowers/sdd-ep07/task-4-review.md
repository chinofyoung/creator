# Task 4 review: Ep07 scenes 7-11

**Spec verdict: PASS**
**Quality verdict: PASS**

Findings: Critical 0, Important 0, Minor 5.

## Beat 7 debris check (the specific item)

Not plausibly read as bodies or clothing. Beat07Toll.tsx:34-37 uses `GeorgianHouse collapse={1}` (kit/figures/Georgian.tsx, rubble branch, ~lines 170-200). The "patches" are:
- brick-fill 24x10 rectangles (`bricks`, brick/khaki/paper fills);
- two khaki beams, drawn as long diagonal rectangles (khaki, not red or navy);
- a navy block, which is a chunk of slate roof, in the heap's `ht-navy` halftone.

I zoomed the 520x200 crop of ep07-beat07.png. All shapes are hard-edged rectangles lying in a lumpy brick mound. None has a head, limb or garment silhouette. The beams read as roof timbers and the red/navy blocks as bricks and slate. The beat shows no figures, as required. No fix is needed. Optional hardening (Minor 1): none required.

## Spec compliance (beats 7-11)

- **7:** the lane is empty and flooded ankle-deep in porter. A plain paper card reads "8 LIVES LOST". There is no stamp, no SFX and no figures, and it fades slowly in and out. The scene rises from dark. PASS.
- **8:** a faded sepia print (tritone filter, stays in palette) of people with tankards at a gutter, framed as an old print. The "MYTH?" tag swings in on "Historians say..." via `segLocal(8,1)`, and the print fades out. Wind comes from the timeline (0.25, looped, per Task 3). Nobody celebrates. PASS.
- **9:** Ep04 Judge and JudgeBench with the gavel on the gavel sfx. The "ACT OF GOD" document slides forward and is stamped on the stamp sfx. Told straight. PASS.
- **10:** the owner is now `Londoner` "man", with a top hat and tailcoat (period-correct). "DUTY REFUNDED" stamps on the stamp sfx and a coin pouch is pushed across. The bow is the only irony. PASS.
- **11:** a generic "THEATRE" facade with chase lights, an evening street, tiny faceless passers-by and a glinting plaque, with a camera ease on "Few who pass by...". No real name or logo. PASS.
- **Constraints:**
  - Safe area: all type is inside (checked in stills; the card, print title, tag, document, ledger and marquee all sit within x<=950, 154<=y<=1498).
  - No scene imports another scene (grep clean).
  - Longest file is 240 lines (London.tsx, Task 3); the new files are 52-115 lines.
  - Ep07.tsx change is only the 5 imports and the map swap. Audio is untouched.
  - No "Why Does That Happen?", GoAbroad or host text (grep clean).
  - Length is unchanged at 1708 f (56.9 s).
- **Caption sync:** the scene cues use `segLocal`/`sfxLocal`. Indices are valid against `VO_SEGMENTS` (beat 8 has 2 segments, beat 9 has 2, beat 11 has 3). The stills show the right caption chunk per frame.

## Findings

### Minor

1. **Beat07Toll.tsx:34-37 (optional).** The heap contains navy and brick-red blocks. They read as slate and brick, but if you want zero ambiguity, a one-line tweak is possible in the kit. Do not touch the kit for this; no change is recommended.
2. **Beat09Inquest.tsx:42, 45 (via the Ep04 JudgeBench).** The bench carries a gold star roundel (reads as a US court badge, mildly anachronistic for 1814 London), and the judge keeps Ep04's faint smile. The leftmost juror is clipped by the frame edge (x about 30). Fix, if wanted: move the jury x values +25 (90, 225, 355 -> 115, 250, 380) and `JuryBox x0` +25. The star and the smile are accepted Ep04 kit behaviour.
3. **Beat10Refund.tsx:49.** The owner's `Londoner` face is a visible small smile, not the "neutral" the doc comment claims (lines 15-16). Beside "DUTY REFUNDED" it edges toward gloating. Fix: correct the comment to "faint, default smile", or pass a neutral-face option if `Londoner` has one. Not blocking, since there is no gloating pose.
4. **Beat08Myth.tsx:~84 (`MythTag x=470 y=560`).** At rest the tag overlaps the right-hand houses and the top of the right figure's hat. This is legible. Fix: if you re-render, move the tag left or up by about 40 px so it clears the figure.
5. **Beat11Today.tsx:11, 13-19.**
   - The plaque overlaps the lit windows of the left block.
   - On the final chunk the caption bar sits over the walkers' lower legs (e.g. ep07-beat11-f170.png).
   - Fix: nudge `PLAQUE.y` to about 1000, and keep the walkers' foot y at or above about 1300 where they cross the caption bar.
