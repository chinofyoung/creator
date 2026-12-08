# Task 4 report: Ep05 scenes 7–11

**Status:** DONE_WITH_CONCERNS (minor; listed at the end). I edited only `src/episodes/ep05/`. I did not touch the kit, Root.tsx, package.json, episodes/, public/ or the audio layer. No git, no worktrees, no subagents.

## Files

Created in `src/episodes/ep05/scenes/`:
- `Beat07Zappolino.tsx` (140)
- `Beat08Politics.tsx` (106)
- `Beat09Epic.tsx` (111)
- `Beat10Museum.tsx` (98)
- `Beat11Waiting.tsx` (69)
- `parts/Battle.tsx` (199): `BrawlCloud` is a cartoon dust cloud with spears and city pennants jabbing out of it, plus impact stars. `bolognaShare` thins out the Bologna spears; `poof` bursts the cloud away. `VictoryBanner` is a mustard ribbon that unfurls from the centre, with navy notched tails and Anton navy lettering.
- `parts/Stage.tsx` (220): `Curtains`, `Spotlight`, `FlashBurst`, `Twinkle`, `Chessboard` (in perspective), `DuskSky`, `Leaf`, `ArchWindow` (clips its children), `NightStars`.

Modified:
- `Ep05.tsx`: imports the five scenes and swaps out the placeholders in `SCENES`. Nothing else changed: audio, AMBIENT_VOLUME and the cheer cap/fade are untouched.

Deleted:
- `scenes/parts/Placeholder.tsx`, which was no longer used.

Conventions are the same as Task 3:
- Scenes take `BeatProps` and receive beat-local frames.
- Cues come from `sfxLocal` / `segLocal`.
- Reuse is via Ep01 `Backdrop` (`enter`, `jolt`, `Layer`, `PushIn`, `SkyDefs`, `raysDeg`), Ep03 `DaySky`, and Ep05 `parts/Italy` + `parts/Rivals` (`InkedStamp`, `Divider`, `GlareBeams`).
- No scene imports another scene.
- Palette is `ink` only (I removed three off-palette hexes during the build).

## Scenes (beat-local frames)

7. **Zappolino** (138 f)
   - "ZAPPOLINO" stamps in navy on a paper plate at f8.
   - Three Modena and three Bologna soldiers (scale 0.74–0.95) charge in from the edges with spears levelled.
   - On the clash sfx (f17) they vanish into the brawl cloud, which pops with a camera jolt. Spears and pennants jab out of it (mustard/navy for Modena, paper/brick-cross for Bologna) and stars twinkle. No bodies are ever drawn.
   - "And somehow…" (f56): Bologna soldiers scurry out of the cloud's right side and off-frame (march pose, nervous). The Bologna spears drop out of the cloud one by one.
   - "Modena won." (f103): the cloud poofs and a mustard sunburst fades in. Three Modena soldiers spring up at an effective scale of 0.98–1.22: two cheer with banners, and the middle one hoists the bucket overhead (carryBucket, proud). The "VICTORY" banner unfurls at y 520.
   - On the cheer sfx (f124) the bucket bearer hops.
8. **Politics** (146 f)
   - Split backdrop with the beat 2 zig-zag seam: Modena navy/mustard on the left, Bologna paper/brick on the right.
   - A perspective chessboard slides up. On it are the small Ghirlandina (0.34) and Two Towers (0.35), plus a Modena and a Bologna pawn soldier (0.52, nervous).
   - A giant Pope (1.24, smug) drops onto Bologna's side, landing at f55 on "…about popes,". The Emperor drops onto Modena's side on "emperors" (f91).
   - Each landing squashes the piece, jolts the camera and makes the little pieces hop.
   - On "power" (f121) both switch to glare and lean in, and mustard/brick lightning meets in a spark between their heads.
9. **Epic** (147 f)
   - A stage with brick curtains and valance on a navy back wall.
   - "But the bucket got all the fame.": the bucket (1.75) stands alone centre stage in a spotlight, rocking at a heroic tilt and bobbing, with twinkles orbiting it and six camera flashes popping.
   - On "A poet even wrote an epic about it." (f75) the bucket glides to a small pedestal at the upper right (1.05) and its spotlight follows. The poet (2.35) slides in at his lectern.
   - "THE STOLEN BUCKET" (Oswald 700, brick) inks onto the scroll's title band on the quill sfx (f66). `writing` runs 0→1 over f66–121.
10. **Museum** (167 f)
    - A navy gallery wall. The museum case (1.42) rises in holding the bucket (1.2) on its cushion. A glint sweeps the glass at f14–34.
    - The brass plaque is lettered "LA SECCHIA / 1325".
    - The Ghirlandina stands behind, seen through a tall arched window over Modena rooftops.
    - "1325 → TODAY" stamps on the ding (f58). The arrow renders.
    - "seven hundred years later." (f113): the window sky flickers day→night→day, faster and faster, with stars, as the centuries pass. The bucket doesn't move.
11. **Waiting** (87 f)
    - Dusk: banded navy→brick→mustard sky with a half-set sun and the Two Towers on the horizon.
    - The scene is framed at 1.3× so the sitter reads at about 1.3. A lone Bologna soldier sits glum on the rim of the empty well (the kit's seat formula), and the empty hook sways.
    - A mustard leaf tumbles across, bouncing, with swooshes (f8–66).
    - At f52 he slumps with a sigh puff. A slow push-in toward him runs through the beat.

The battle is bloodless by construction: only the cloud, spears, pennants and stars are shown, with no fallen figures. Afterwards Bologna retreats, comically.

## Verification

- `npx tsc --noEmit`: clean.
- Stills (sandbox off, `node scripts/render_beat_stills.mjs ep05 --only …`), all viewed, in `docs/screenshots/`:
  - Mid frames: `ep05-beat07.png` … `ep05-beat11.png`
  - Extra frames: 7:12, 7:30, 7:80, 7:112, 7:128; 8:20, 8:110, 8:132; 9:30, 9:100, 9:135; 10:30, 10:70, 10:125, 10:140; 11:30, 11:62
- Iteration (2 rounds after the first render):
  - Beat 7: cloud enlarged (r 300→350) and raised; charging soldiers enlarged; the victory group scaled 1.22 so the bucket bearer's face reads.
  - Beat 8: Pope/Emperor enlarged (1.12→1.24), as were the board pieces and pawns.
  - Beat 9: poet moved right out from under the left curtain; the bucket's end spot raised above the lectern.
  - Beat 11: the whole scene zoomed 1.3 (the sitter was too small).
- **Safe area:** every scene's type stays within y 154–1498 and x ≤ 950 after the 1.06 push-in:
  - ZAPPOLINO stamp: about x 205–745, y 215–365
  - VICTORY: y 436–604, x about 195–755 (the decorative tails reach x ~890)
  - Scroll title: about x 467–763, y ~889
  - Plaque: x ~560–760, y ~1200–1307
  - 1325 → TODAY: about x 210–770, y ~178–322
  - Only art enters the guide zones.
- **Regression:** Ep01–04 beat01 re-rendered to a scratch dir with a copy of the stills script that writes outside the project (the copy was deleted afterwards). The md5s are identical to the Task 3 baselines on the first run:
  - ep01 `09e32b12240292614496b27a0a8853fe`
  - ep02 `0dee9de83f9d9dd5cf55f20f3827a5d6`
  - ep03 `b4c6d986a65e513bcc16e648a6c44654`
  - ep04 `2bbc19733cf57d60bc93efccb06369a4`

## Concerns

1. **Beat 11 "chin in hand":** the kit's `sit` pose has no chin-in-hand arm, and I couldn't edit the kit. The soldier sits glum with his spear upright. The punchline comes from the glum face, the empty swaying hook, the tumbling leaf and the sigh puff.
2. **Beat 7 opening:** for the first ~17 frames the upper half is mostly empty sky above the charging lines. It's short, and the stamp sits there.
3. **Beat 9 transition:** for ~10 frames around f70 the moving bucket passes behind the poet's scroll as it glides to its pedestal.
4. **Beat 10 plaque:** it reads "LA SECCHIA / 1325" (Italian for "the bucket"), a small creative addition the script didn't specify.
5. The stills script's console log prints `docs/screenshots/…` even when redirected. The regression files really went to the scratch dir.
