# Task 4 report: Ep10 scenes 7–11

**Status:** DONE_WITH_CONCERNS (minor look-and-feel notes only)

## Files (all under src/episodes/ep10/)
- Created `scenes/Beat07Move.tsx`, `Beat08Disease.tsx`, `Beat09Approved.tsx`, `Beat10Bazalgette.tsx`, `Beat11StillWork.tsx`. Each is between 67 and 126 lines.
- Created `scenes/parts/Props.tsx` (208 lines), which holds:
  - `EvacMap` and `MAP_CITY`
  - `RolledPlan`
  - `Gavel`
  - `ScribbleRing`
  - `CrossOut`
  - `PopBurst`
- `Ep10.tsx`: imported the five scenes into `SCENES`.
- Deleted `scenes/parts/Placeholder.tsx`. Nothing used it any more.
- I did not touch any kit file, `Root.tsx`, `package.json` or other episodes. No scene imports another scene. They use only `parts/Stink.tsx`, `parts/London.tsx`, `parts/Props.tsx`, plus the shared ep01 `Backdrop` and ep05 `InkedStamp`, the same as beats 1–6.

## Scenes (cues come from timeline.json via `segLocal` / `segEndLocal` / `sfxLocal`)

### Beat 7, 104 f, no sfx
- **Setting:** inside the Commons (the `Chamber`). A parchment map drops in over the Speaker's chair.
- **The map:** a khaki Thames winds into a smoky "LONDON" with stink ticks rising off it. Khaki hills and mustard trees fill the country, with a "?" flag out there.
- **The pointer:** a stern MP (`gesture` pose) taps London with a long pointer. The tip then follows a brick dotted arrow as it draws itself from the city out to the flag, finishing before the VO ends.
- **The other MPs:** two MPs opposite, fists clamped to their noses (`cough`), nod hopefully with out-of-step bows.
- **Stink:** a stink trio rises off the floor in the same shot as the coughing MPs.

### Beat 8, 179 f, no sfx
- **Opening shot:** a "BAD AIR?" tag stamps on. A big gentleman pinches his nose in front of the 1858 skyline, with tall stink trios (puffs at the base) and a wisp drifting to his face.
- **The cross-out:** in the VO pause after "disease", two brick slashes cross the tag out.
- **The cut:** on "The real danger" (seg 1) it cuts, with a paper flash, to a big murky `WaterGlass` (murk 1, specks, comma germs, slow bubbles) on a mustard sunburst.
- **The ring:** on "dirty water" a brick "DIRTY WATER" tag stamps on. I estimated that cue at 5/9 of the way through seg 1. A brick ring is then scribbled round the tag.
- Disease is mentioned once. There is no imagery of anyone sick.

### Beat 9, 149 f, gavel at local 75, stamp at local 84
- **The MPs:** four MPs on the benches flap and cough. On "Parliament approved" (seg 2) their hands shoot up (`vote`) one after another, each with a hop.
- **The plan:** in the foreground, on a khaki table, a rolled sewer plan (navy blueprint with paper scrolls) slides up and unrolls.
- **The gavel:** the Speaker's gavel raises and slams down exactly on the gavel sfx, with impact lines.
- **The stamp:** a brick "APPROVED" stamp thumps onto the plan on the stamp sfx, with a camera jolt.

### Beat 10, 160 f, dig at local 58
- **Opening shot:** tight on Bazalgette (`proud`, zoomed 2.2×) over a turning sunburst. A brick "JOSEPH BAZALGETTE" ribbon sits above him, with "ENGINEER" under it.
- **The pull-back:** the ribbon fades out and the camera pulls back to the whole street. On the dig sfx, `SewerCrossSection` reveals from 0 to 1 over 62 f, outward from the great egg main, with clods of earth flicking off the reveal's edge.
- **The tag:** a brick "1,000+ MILES" tag stamps on above the rooftops at dig + 34.

### Beat 11, 180 f, pop at local 109
- **The scene:**
  - A modern `VictorianSkyline` stands on the street.
  - Under it, the same tunnels are cut away in section (`SewerCrossSection` reveal 1, clipped below the street), with paper chevrons still flowing through the main.
- **The gentleman:** the gentleman from beat 1 pinches his nose. He has a paper cut-out halo, made with an SVG dilate filter, so his navy coat reads against the navy skyline.
- **The whiff:** on "All thanks…" one small stink ribbon (scale 1) puffs up off a drain grate. It starts from a puff cluster, so it has no pointed root, and the camera pushes in (1 → 1.28).
- **The pop:** the ribbon squashes and POPS on the pop sfx with a `PopBurst`. Four frames later he switches to `relief` (letting go of his nose, closed-eye smile), with a hop and mustard sparkle ticks.

## Verification
- `npx tsc --noEmit` is clean (no output once the known `src/longform` lines are filtered out).
- I rendered `npm run stills:ep10`, including the full default set, and viewed the stills listed below as contact sheets. Everything is in `docs/screenshots/`:
  - Beat 7: f20, mid, f90
  - Beat 8: f60, f98, mid, f170
  - Beat 9: f30, f76 (gavel down), mid, f120 (APPROVED)
  - Beat 10: f20 and f45 (zoomed), f90 (reveal at about 0.45), mid, f150 (full reveal plus tag)
  - Beat 11: f40, f100 (whiff), f110 (pop), f112, f125 (relief plus sparkles), f170 (relieved smile)
- Fixes I made while iterating:
  - Beat 7: the pointer covered "LONDON". I moved the label and the pointer's tap point.
  - Beat 8: the sky was empty. I made the stink trios taller and the gentleman bigger, and moved the ring clear of the "BAD AIR?" plate.
  - Beat 9: I made the gavel bigger and moved it clear of the plan.
  - Beat 10: the zoom was cutting Bazalgette off the left edge, and the name ribbon sat over his legs. I re-framed the zoom with a translate+scale and moved the ribbon to the top.
  - Beat 11: the gentleman was lost against the skyline, so I added the halo. I also made the whiff bigger with a puff base, made the pop bigger, added the push-in, and lowered the sparkles out of the top margin.
- **Safe area:** all tags and titles sit between y 160 and 1340, with x ≤ 860. The only content at y < 154 is art (hat tops, sparkles, skyline).

## Concerns
1. **Beat 11:** the lower half of the egg main, with its tiny workers, sits behind the caption box. The tunnels still read clearly above it.
2. **Beat 10:** in the full view, the sunburst shows round the framed cross-section, at the sides and below y ≈ 1500. It reads as a framed poster exhibit, but a reviewer may prefer it full-bleed.
3. **Beat 8:** the "DIRTY WATER" cue is estimated from syllables (there is no measured word timing). It lands within the "dirty water" phrase.
4. **Beats 7 and 8 have no sfx**, per timeline.json and the Task 2 notes. The tags there stamp on silently.

## Fix round 1

Response to `task-4-review.md`.

- **I1, the beat 11 pop was early (it landed on "bad"):**
  - I took an RMS envelope of `11.wav` in 30 ms windows. It shows:
    - "bad" voiced from 3.66 to 3.93 s
    - the "s" of "smell" from 4.02 to 4.17 s
    - the closure at 4.20 s
    - the "-mell" vowel from 4.23 to 4.50 s
  - I moved the beat 11 `pop` atFrame in `episodes/ep10-great-stink/timeline.json` from 1549 to **1563** (4.10 s, inside "smell"). This is the only change to timeline.json. The clip now ends at 1578, still inside beat 11 (ends 1620).
  - Added a note to `audio-report.md`, and updated the sfx comment in `Ep10.tsx`.
  - The scene reads the frame through `sfxLocal`, so the ribbon's squash, the burst, the jolt, the relief pose, the smile, the hop and the sparkles all follow it. I changed the scene's fallback frame from 109 to 123.
- **M8, the pop burst:**
  - `PopBurst` now opens with a flash: a paper starburst and a mustard core over the first 6 frames, under the existing ticks and puffs.
  - Its size goes from 2 to 2.6, and the jolt from 6/8 to 12/10.
- **M1, the beat 8 stamp timing:** `dirtyAt` = seg 1 + 42 f (local 144). That is the 4.807 s end of the gap before "dirty" in `08.wav`, measured with silencedetect -35dB:d=0.05. It replaces the syllable estimate.
- **M2, the sewer main behind the caption:**
  - The beat 11 push-in is capped at 1.2 (was 1.28).
  - STREET goes from 660 to 620.
  - The egg main, with its workers, now sits above the caption box.
- **M5, beat 7 stink:** the floor trio now has a puff base (`fade={70} puffs`).
- **Verification:**
  - `npx tsc --noEmit` is clean (apart from the known `src/longform` errors).
  - I re-rendered beats 7, 8 and 11 and viewed them:
    - Beat 8: f140, f150 (stamp on), f170 (ring)
    - Beat 11: f110 (whiff rising), f123 (pop frame), f125 (star flash), f128 (relief, sparkles), f179 (final hold, relieved smile)
