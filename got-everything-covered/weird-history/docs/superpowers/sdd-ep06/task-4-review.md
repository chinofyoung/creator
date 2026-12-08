# Task 4 review: Ep06 scenes 7-11

**Spec verdict: PASS**
**Quality verdict: PASS**

Findings: 0 Critical, 0 Important, 6 Minor.

## What I checked

- Read the brief, the report, the Task 3 conventions and the source for Beats 7-11, `parts/HatSeat.ts` and `Ep06.tsx`.
- Viewed beat07 (f6, mid, f100), beat08 (f30, f52, f56, f66, f80, f100), beat09 (f10, f60, f110, f136, f170), beat10 (f8, f40, f100) and beat11 (f40, f112, f150) stills, plus the mid-beat stills.
- Beat 11's late frames show the smug rabbit seated on the bicorne at f150. The DEFEATED stamp lands at f135 of 178, with the wah-wah at f138, so it lands near the end as specified.
- Recomputed `hatSeat` in node: handInCoat gives [-21,-336] and victory gives [-30,-335]. These match the kit's `POSES` (lean -2/-3, headTilt -4/-8) and the kit's hatRabbit transform chain.
- Beat 6 reference `ep06-beat06.png` md5 is `d76b7e82...`, which matches the implementer's report.
- Grep results:
  - No hex or rgb literals in the new files.
  - No "Why Does That Happen?", GoAbroad or host text.
  - No scene imports another scene.
  - Anton is used only in the Beat 11 banner. Oswald (`bodyFont`) is used for the tags.
  - The longest file is 172 lines.

## Spec compliance

| Beat | Result |
|---|---|
| 7 | Two coachmen crack whips in the open sky. The crack burst lands on the whip sfx (f3) and the lash never touches a rabbit. The tide loops, with a speed-up and a fresh wave on "kept coming" (segLocal). The caption pages "THE MEN SWUNG WHIPS." / "THE RABBITS KEPT COMING." match the VO segments. |
| 8 | Napoleon (1.5) dashes in, leaps at the door and disappears in a puff. The window then shows him, the door slams on the sfx (f69) and rabbits press at the wheels. Three stowaways ride the step and roof. The carriage leaves right with the coachman cracking the whip in the air, and the carriage faces right throughout. The dust-puff cut is accepted (see Minor 5). |
| 9 | Card 1 shows the farmer and Berthier trading coins and a crate with a "TAME" tag, then rabbits hop out. Card 2 slides in on the ding with Napoleon (2.0) and five hopeful rabbits, and a carrot thought bubble. The "FLASHBACK" tab and the TAME tag are inside the safe area. |
| 10 | The kit memoir book reads "MEMOIRS / GEN. THIÉBAULT" and opens to the rabbit sketch. A "THIÉBAULT / ONE GENERAL'S MEMOIRS" tag adds the hedge. |
| 11 | Napoleon (2.0) is in the victory pose on a plinth and his face falls on "Defeated…". A separate `Rabbit` sits on the bicorne at `hatSeat("victory")` with clean outlines. The kit `hatRabbit` is not used, so there is no blob. |

- Constraints hold: Napoleon is never below 1.5, the palette is ink only, no rabbit is harmed, and type stays in the safe area.
  - The banner text starts at about y 176 and ends at x 885.
  - The stamp plate spans x 105-920.
  - Captions end at y 1480 or above.
- Audio: the only change is the beat 6 hop layer, via `EXTRA_SFX`. It runs through the existing `SfxClip` at ambient 0.35.
- Follow-ups (a), (b) and (c) are all done. Beat 6 is byte-identical after the shared-helper refactor.

## Implementer concerns: none Important

1. Ep03 AA md5: the controller has accepted it.
2. HatSeat duplicates the kit pose angles: the values are correct and documented. See Minor 4.
3. Beat 8 dust-puff cut: acceptable, because the kit `Carriage` can't be layered. See Minor 5.
4. Render cost of beats 7 and 8: no correctness issue.
5. Plain grass below y 1500: the same choice as Task 3 and accepted.

## Findings

All Minor. None blocks the task.

1. **Minor, `scenes/Beat09Tame.tsx:139`.** The thought-bubble trail ends at about screen y 910, roughly 100 px above the nearest rabbit's head (about y 1010-1090 in the f170 still). It reads as "above the rabbits" but doesn't visibly connect.
   - Fix: pass `ty` of about 1050 and `tx` of about 600 to `ThoughtBubble`, or lengthen the trail dots.
2. **Minor, `Ep06.tsx:46`.** `hop.wav` is 3.0 s (90 f), but beat 6 is 109 f. The bed stops 19 f before the beat ends with a hard cut, because the cap/fade only applies to clips that overrun. Beat 7's hop only enters at f57.
   - Fix (optional, polish): fade the end of short clips too. In `SfxClip`, base the fade on `Math.min(len, clipFrames)`, or add a second `hop` entry at about beat(6).startFrame+75. Only if the controller wants it, since it is an audio change beyond (a).
3. **Minor, `Ep06.tsx:32`.** The `AMBIENT_VOLUME` comment says the hop plays "under beats 5 and 7". It now plays under 5, 6 and 7.
   - Fix: update the comment.
4. **Minor, `scenes/parts/HatSeat.ts:19-22`.** The kit's `POSES` lean and headTilt are copied. If the kit changes them, Beat 6 and Beat 11 will silently drift.
   - Fix: when the kit next changes, export `poseAngles` from `Napoleon.tsx` and import it here. In the meantime, keep the file note and re-check the Beat 6 md5 after any kit pose edit.
5. **Minor, `scenes/Beat08Carriage.tsx:158-160`.** The 6-frame cream dust puff reads like a cotton ball. It hides the "into the doorway" occlusion well enough, and the door slam sells it.
   - Fix: none required. Optionally tint the puff with `ht-khaki` so it reads as dust.
6. **Minor, `scenes/Beat11Defeated.tsx:113` and `:121`.** The leap rabbit faces left, then flips to face right on landing, which is a one-frame snap. It is hardly visible at this size.
   - Fix: let the landing rabbit keep `facing="left"`, or flip at the apex.
