# Task 3 review: Ep03 composition and beats 1-6

`npm run typecheck` passes. Stills ep03-beat01..06 and the extras were viewed. Nothing was modified, and no git or subagents were used.

## Spec verdict: PASS

| Requirement | Verdict | Evidence |
|---|---|---|
| Beat 1: title card over sunburst, dancing silhouettes, half-timbered skyline with single spire | ✅ | `ep03-beat01.png`. The ribbon and "DANCING" are present, six black silhouettes dance on brick, and the skyline is a flat navy silhouette with one asymmetric spire. Houses have no timber detail, which is reasonable for a silhouette. |
| Beat 2: "1518 · STRASBOURG" tag, door opens, Troffea steps out and jigs | ✅ | `beat02-f125.png` shows the tag, the open door, and Troffea (headscarf, apron) stepping out. The jig starts on "began to dance" (f154). |
| Beat 3: DAY 1→2→3 tag, sun/moon swing, weary face, sweat | ✅ | `beat03-f30.png` (night, moon, DAY 1) and `beat03-f120.png` (day, sun, DAY 3, weary face, sweat drops). |
| Beat 4: square fills row by row, DOZENS crossed out by HUNDREDS? | ✅ | `beat04-f100.png` shows the filled square, a struck DOZENS, and HUNDREDS? with its question mark. |
| Beat 5: two doctors with scroll, DIAGNOSIS then CURE stamps | ✅ | `beat05-f170.png`. Stamps land at local f80 and f142, within about 0.1 s of "hot blood" and "More dancing" in the VO. |
| Beat 6: stage with drum, fife, bagpipe; strong men hold dancers upright | ✅ | `beat06.png` shows the band and stage. `beat06-f180.png` shows two StrongMen holding a weary woman under the arms. The trio rises at local f112 (`segLocal(6,2)+10`, on "paid strong men") and stays to f196, about 85 frames. The held pose has toes dangling. That is the kit's `held` pose, so it reads as "kept up" and not as a defect. |
| Palette: ink only | ✅ | No hex literals in the ep03 sources apart from `#000` as the composition backdrop. Pink and orange tints in stills are the safe-area guide overlay. |
| Safe area | ✅ | All type sits between y 154 and the caption plate and at x<950. |
| Dancers weary or dazed, never mocked | ✅ | Troffea is weary from beat 3. The crowd uses dazed (open-mouth) faces. The held woman is weary, and the strong men look strained. |
| Dance reads as dance | ✅ | Bouncy-cycle limbs, per-dancer offsets and periods (18-23 f), and a driven `dancePhase`. |
| Captions synced; quotes attached | ✅ | `beat05-f100.png` shows `“HOT BLOOD.”` with the quotes attached on one chunk. VO_SEGMENTS cover beats 1-11, and the beat 5 merge is documented. |
| SFX `atFrame` absolute | ✅ | `Ep03.tsx` uses `s.atFrame` directly in a `Sequence`. |
| jig quiet, capped at end of beat | ✅ | `Ep03.tsx:31` sets 0.25. `Ep03.tsx:46-49` caps with `sectionEnd`. The jigs at f24, f203 and f905 all end inside their beats. |
| Files under ~350 lines; parts in `parts/` | ✅ | The longest is 143 lines (`timeline.ts`). Parts are in `scenes/parts/`. |
| No scene imports from another scene | ✅ | Scenes import only kit, `parts/`, `../timeline` and Ep01's generic `Backdrop` helpers. The Ep01 helper reuse follows the Ep02 precedent and the report discloses it. |
| Ep01, Ep02, `episodes/` and `public/` unchanged | ✅ | No kit files were touched, and the md5 regression check matches. I did not re-run it. |
| Runtime 1942 frames | Accepted | Ruled earlier. |

## Quality verdict: GOOD

The code is clean and small. The scenes are tightly synced to the VO segments, and the layout stays clear of the safe area. The placeholders for beats 7-11 are fine for this task.

## Findings

### Critical
None.

### Important
None.

### Minor
1. **Beat 4 "HUNDREDS?" lands about 1 s before the word.**
   - Location: `src/episodes/ep03/scenes/Beat04Crowd.tsx:28`, `hundredsAt = sfxLocal(4, "stamp", 97)`.
   - Judgement: not a real defect. The stamp and its audio hit together, and the visual lands during "By August,", which is the same clause that introduces the jump in numbers. The back-row pop-in is also on "By August". It reads as a deliberate build and not as a desync. The word "hundreds" (about f126 local) then arrives with the stamp already on screen.
   - Optional fix: the real cause is that `timeline.json` places the stamp SFX at f653, which is `local 97`, and `episodes/` is read-only here. If it is ever re-planned, move the stamp SFX to about f682 (local 126). Then change line 28's fallback to `sfxLocal(4, "stamp", 126)`. Nothing else needs to change, because the strike is offset from `hundredsAt`.
2. **Beat 6 top third is empty sunburst.**
   - Location: `src/episodes/ep03/scenes/Beat06Stage.tsx`, around the `Sunburst` layer.
   - There is no tag, and the brief gives none. Task 4 could add a tag such as "STAGE · MUSICIANS · MUSCLE" if wanted. No change is needed.
3. **Beat 1 lower area.**
   - Location: `src/episodes/ep03/scenes/Beat01Hook.tsx`, brick ground.
   - Below y≈1400 the ground is a flat, empty brick field (the caption zone). It is harmless. Optionally shorten the brick band or let the cobbles continue.
4. **Beat 2 scale.**
   - Location: `src/episodes/ep03/scenes/Beat02Troffea.tsx`, Troffea's start scale, 0.92.
   - Troffea is small against the large house, and at f125 she overlaps the side window shutter. Optional: bump her scale or nudge her x to clear the shutter.
5. **Beat 4 front-row feet touch the caption plate (about y 1375).**
   - Location: `src/episodes/ep03/scenes/Beat04Crowd.tsx`, front `crowdRow`.
   - Cosmetic. Optionally raise the front row's y by about 20 px.
