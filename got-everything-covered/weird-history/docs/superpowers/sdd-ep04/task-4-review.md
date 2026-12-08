# Task 4 review: Ep04 scenes 7-11 and the beat 5 wagon fix

Reviewed the brief, report, review package and stills (beat 5 f100/106/110/115, beats 7-11), and read the timeline. `npm run typecheck` is clean. No git was run, no source was modified.

## Spec verdict: PASS

| Requirement | Result |
|---|---|
| Beat 7: quiet, still, plain card "21 LIVES LOST" / "~150 INJURED", no stamp, no SFX | Pass. Timeline `sfx: []` for beat 7. The card is paper with Oswald type and fades in and out. The street is empty, with the pool at the doorsteps and the overturned wagon half sunk. The "·" is replaced by a stacked layout with a short rule (Minor 1). |
| Beat 8: respectful. Frost, thermometer near freezing, wading rescuers with ropes and lanterns, day counter | Pass. Rescuers wade in a still pool, strained or stern, with no gags. The thermometer ends at 33°F above the marked 32 line, and DAY ticks 1 to 4 on "Rescue took days." |
| No person in or touched by a molasses wave | Pass. Beat 7 has no people. Beat 8 shows waders in a still pool. Beats 9-11 have no wave. |
| No gore, no comedic gags on toll or rescue beats | Pass. |
| Beat 9: gavel then stamp, in that order | Pass. Gavel is local 64, which is absolute 1329 (1265+64). Stamp is local 79, which is absolute 1344. Both match the timeline. The scene reads `sfxLocal`, so the cues track the timeline. The poster drops after the gavel and the UNSAFE stamp lands on the stamp cue (f90 still). |
| Beat 10: stamp "CERTIFIED ENGINEER", then a new sturdy tank drawn | Pass. Stamp is local 130, which is absolute 1522, matching the timeline. The tank draws on from f136. |
| Beat 11: gentle, not jokey | Pass. Warm mustard sunset, slow strollers, soft wavy smell lines, no text or SFX. |
| Ink palette only | Pass. Grep for hex or rgb literals in the new files found none. The `mixBlendMode: multiply` wash uses `ink.mustard`. |
| Safe area (no type at y<154, y>1498, x>950) | Pass. The toll card spans y 190-490, x 125-825. The thermometer and day counter are at y>=230 and x<=900. The beat 10 header is at y~200. "BOMB?" tops out at x~940 at beat open. UNSAFE and the blueprint title block stay under x~915. Only art enters the guide zones (frost, judge's head and body at the beat 9 push-in). |
| SFX atFrame absolute | Pass. Scenes read cues via `sfxLocal` against the timeline. |
| Files over ~350 lines go in parts/, no scene imports another scene | Pass. Largest new file is 169 lines. The scene imports are kit, ep01 `parts/Backdrop`, ep03 `parts/Town` and ep04 `parts/*`, all parts and not scenes. |
| Ep01-03, kit, public unchanged | Pass. A `find -newer task-3-report.md` over `src/kit`, `src/episodes/ep01-03` and `public` is empty. |
| `episodes/` unchanged | Not attributable to Task 4. `find -newer task-3-report.md` over `episodes/` returns only new files under `episodes/ep05-war-of-the-bucket/` (created 15:32). Nothing under ep04 or ep01-03 changed. This looks like parallel Ep05 prep (Task 5 brief exists), but the controller should confirm it was intended (Minor 3). |
| `Placeholder.tsx` deleted safely | Pass. The report states a grep found no other users. Typecheck is clean, so no dangling import. |
| Runtime 1873 frames | Accepted, not re-raised. |

### Wagon fix (controller's requested check): VERIFIED

The tip is now keyed to the wave body's near-ground front (`bodyFront`, k[12] of the wave path) and no longer to the sliver-thin toe.
- **f100:** the wave body already covers the wagon's rear wheel (left of x~430). The wagon is level.
- **f106:** the tilt has only just begun.
- **f110:** the wagon is mid-tip, with the wave body in contact.
- **f115:** the wagon is about half over, with the wave behind it.

At every frame, the visible wave body is touching or past the wagon before the wagon tips. The earlier "tips while the wave is still short of it" defect is gone. Per the report's numbers, `hit` is 0 until about f103, so the tip begins after contact.

## Quality verdict: GOOD (no blocking issues)

- The scenes are tidy, short and reuse kit and part helpers, and every timing is cued from the timeline helpers.
- Beat 7's rise-from-dark, drift-only glints and fade-out deliver the quiet tone well.
- Beat 9's pull-back to the gavel, then the push-in on the blueprint, reads clearly at phone size.
- Beat 10's hard cut to a close-up with a drawn-on signature, stamp and then the squat riveted tank is clear and satisfying.
- Beat 11 avoids the "stink line" gag: the smell lines are soft and sparse.

## Findings

**Critical:** none.

**Important:** none.

**Minor**

1. `src/episodes/ep04/scenes/Beat07Toll.tsx:113-126`. The card reads "21 LIVES LOST" over "~150 INJURED" with a rule, instead of the briefed "21 LIVES LOST · ~150 INJURED" on one line. The words and numbers are exact. If strict fidelity is wanted, render `21 LIVES LOST · ~150 INJURED` on a single line at about 56 px inside a 900-wide card, or accept the stacked layout as a deliberate phone-legibility choice (recommended: accept).
2. `src/episodes/ep04/scenes/parts/Drafting.tsx:707` (and `sigPoint` at `:689-695`). The signature's closing underline flourish crosses through the loops and reads a little like a strike-through (see `ep04-beat10-f134.png`). Fix: lower the flourish start to `SIG.y + 6`, or shorten it so it clears the lower loops.
3. `episodes/ep05-war-of-the-bucket/` (new this task window). It is not part of Task 4's diff, but the "episodes/ unchanged" constraint is only true for ep01-04. Confirm the folder is the intended Task 5 prep and not an accident.
4. `src/episodes/ep04/scenes/Beat09Court.tsx:251-254` (`CAM_BP` push-in). At the UNSAFE push-in the judge's torso sits in the top guide band, which is art only and allowed. Optionally pan the origin slightly lower to keep more of the bench in frame. No change needed.
5. Report concern 5 (`Beat10Rules.tsx:348-349`). The pen position is hard-coded to the dealer point pose's fingertip (`139, -200` local). It will drift if the `Gentleman` pose changes. Fix: add a comment on the constant, or export the fingertip from the kit (the kit is not to be edited this task, so a comment is enough).
