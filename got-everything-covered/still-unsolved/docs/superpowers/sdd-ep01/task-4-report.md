# Task 4 report: Ep01 beats 7–11

Status: DONE_WITH_CONCERNS (minor; see the end).

## Files
I edited only files in `src/episodes/ep01/`.

Created, in `src/episodes/ep01/scenes/`:
- `Beat07LastEntry.tsx`
- `Beat08Fumes.tsx`
- `Beat09Pump.tsx`
- `Beat10NeverFound.tsx`
- `Beat11NoOneKnows.tsx`

Changed:
- `src/episodes/ep01/Ep01.tsx`: `SCENES` now maps beats 7–11 to the new scenes. I removed the `makePlaceholder` import and the old comment about placeholders.

Not touched:
- No kit changes.
- I did not touch `src/kit/scenes/`, `src/Root.tsx` or `package.json`.
- `scenes/parts/Placeholder.tsx` is still there but nothing uses it now. It can be deleted.

## Beats
Cue frames below are beat-local and come from timeline.json through `sfxLocal` / `sfxLocalAll` / `chunkLocal`.

**7. Log card (default camera).**
- The empty-deck print from beat 6 now sits smaller at top right, labelled "EXHIBIT B" at 34 px. The ship's log index card rests below it.
- The card types "SHIP'S LOG · MARY CELESTE" / "25 NOV 1872 · 8 A.M." / "6 MILES OFF SANTA MARIA" over the typewriter cue at 0, finishing by frame 26.
- The LAST ENTRY stamp lands on the stamp cue (30).
- The marker writes "9 DAYS" at frame 46, on "nine days".
- Red string draws from the card's pin to the print (frames 60–74), and a pin presses in at the print end on the pin cue (74).

**8. Theory 1 (default camera).**
- The card slides in on the paper cue (0) and types "THEORY 1 · FUMES" from the typewriter cue (9).
- It carries a barrel print with faint vapour; the scene's `drift` moves the vapour.
- On "so everyone fled" (`chunkLocal(8, 4)`) a red dotted arrow draws to a tiny lifeboat, which fades in.
- UNPROVEN lands on the stamp cue (166).

**9. Theories 2 and 3 (default camera).**
- "THEORY 2 · BROKEN PUMP" (PumpParts) slides in on paper cue 0 and is stamped UNPROVEN on cue 87.
- "THEORY 3 · WATERSPOUT" slides in on paper cue 105 and is stamped on cue 144.
- Titles are pre-printed, because this beat has no typewriter cue.
- Until card 3 arrives, the theory 1 card (already stamped UNPROVEN) rests in the lower slot so the folder isn't half empty. Card 3 slides over it, leaving its edge showing like a stack.

**10. Held pause (SLOW_CAMERA).**
- The empty-sea-at-dusk print lies on the folder from frame 0, labelled "EXHIBIT C · NO TRACE".
- A tiny red "?" (64 px) sits on the horizon at 0.76 of the width, away from the sun. It is placed with `printPoint` and `EMPTY_SEA_HORIZON`.
- Nothing animates except the slow camera and the scene's drift. Beat 10 has no SFX, as in the timeline.
- I wrapped the "?" in an `isolation: isolate` layer. Without it, the marker's multiply blend sank the red into the dark sky.

**11. Close (SLOW_CAMERA).**
- **Pull-back:** an inner scale eases from 1.10 to 0.84 over frames 0–44, around (540, 950), to show the whole folder.
- **Exhibits:** six small prints and cards with no labels: ghost ship, two ships, empty deck, a blank log card, barrel, empty sea.
- **String:** the first pin presses in on the pin cue (6), then red string chains all six pins over frames 6–42.
- **Cover:** I render my own `Folder` with `FOLDER` geometry. Its cover is drawn from frame 0 at open 0.999, folded back off the left edge, so nothing pops in when the swing starts.
- **Swing:** open runs from 1 to 0 over frames 52–78, so the cover lands about 9 frames into the folder clip (cue 69), on the slap. It passes edge-on at about frame 65 without holding there.
- **CASE OPEN:** the stamp (size 120) lands on the cover with its impact exactly on the stamp cue (90). That falls inside the "on the Mary Celeste." caption pill, which starts at about frame 77. A per-frame RMS read of VO 11 puts "Mary Celeste" at roughly frames 79–108, so the impact lands on "…Mary Ce-".
- **Flicker:** the lamp flickers once over frames 100–108 (`Math.sin(seg(f,100,108)·π)`).
- The beat holds on the closed, stamped folder until 153, then the end card cuts in.

## Verification
- `npx tsc --noEmit`: clean, ignoring src/longform.
- I ran `node scripts/render_beat_stills.mjs ep01 --only 7,8,9,10,11 --at …` twice, with the sandbox disabled, before and after a fix pass. All PNGs are in `docs/screenshots/` (`ep01-beat07…11*.png`).
- Frames I viewed, all with guides:
  - b7: f10, 34, 61 (mid), 62, 122
  - b8: f12, 96, 140, 150, 170, 192
  - b9: f20, 82, 92, 120, 163
  - b10: f0, 49, 97
  - b11:
    - pull-back and string: f0, 30, 50
    - folder swing: f58, 60, 62, 64, 65, 67, 69, 70, 72, 74, 76
    - stamp: f80, 85, 86, 90, 96
    - flicker and hold: f104, 152
- **Safe area:** all settled type stays inside y 154–1498 and x ≤ 950 in every frame I viewed. That covers the tab label, card text, exhibit labels, stamps, "9 DAYS", the "?" and the caption pills. The tightest case is beat 9's UNPROVEN stamps, which end at about x 900–925 at full push.
- **Folder swing:** the cover rises from the left (f62–65), crosses over (f67), and lands nearly flat at f69–72 with a slight perspective overdraw past the folder edge. It is flat by f76. It never sits edge-on for more than a single frame.
- **CASE OPEN timing:** settled at f90 and f96, with the impact on cue 90.

Fixes from my first viewing pass:
- In beat 8, the arrow fired on the wrong chunk. Caption chunks are flattened, so I changed index 1 to index 4.
- In beat 8, the pin overlapped the title, and the card's lower half was empty. The print and the lifeboat are now bigger.
- "9 DAYS" overlapped the deck print.
- Beat 9 was half empty for 3.5 s; theory 1 is now filed in the lower slot.
- The "?" in beat 10 was too dark.

## Concerns
1. **Stamp drop goes past x 950 for a few frames.** The kit `Stamp` drops in from 2x scale. For CASE OPEN, at about frames 83–87, it briefly runs past x 950 (and the left edge), while its ink is still fading up. It has settled inside by f88. The approved UNSOLVED stamp in beat 1 does the same. A clean fix is a kit `drop` scale prop, which I left alone.
2. **CASE OPEN timing against the voice.** The stamp is on the timeline cue (90), so it lands on "Mary Ce-" rather than the very end of "Celeste" (about 105). If it should land later, move the stamp cue in timeline.json to about 98–100; the scene follows the cue.
3. **New wording.** I added small labels the brief doesn't specify: "EXHIBIT B", "EXHIBIT C · NO TRACE", and the log card title "SHIP'S LOG · MARY CELESTE". Easy to change.
4. **No full-motion check.** I didn't render the MP4, so the swing and pull-back are checked only in stills, at 1–3 frame spacing across the swing.
5. **Beat 10's "?" doesn't animate.** It is present from frame 0 so the beat stays still. Drawing it on at "never found" would also be easy.

## Fix round 1 (from task-4-review.md)

1. **CASE OPEN timing (`episodes/ep01-mary-celeste/timeline.json`).**
   - Beat 11's stamp cue moved from absolute frame 1671 to **1680**. That is beat-local 99, up from 90.
   - The scene reads the cue, so the stamp's impact now lands at f99 and it has settled by f104. "Celeste" ends at about f105.
   - The stamp clip is 18 frames long, so it ends at 1698. That is inside beat 11, which ends at 1734, and before the end card. SfxTrack has nothing to cap.
   - The lamp flicker follows the stamp (stamp + 10), so it now runs over f109–117.
2. **Stamp overflow (`src/kit/marks.tsx`, additive).**
   - `Stamp` takes a new optional `dropScale` prop, default 2. The scale formula is `dropScale − (dropScale − 0.94)·easeIn(drop) + 0.06·easeOut(settle)`, which is identical to the old one at the default. Every existing stamp is unchanged, including beat 1's UNSOLVED.
   - Beat 11 passes `dropScale={1.3}` for CASE OPEN.
   - The drop now runs over f92–99. I checked f91, 93, 95 and 99: the stamp's right edge peaks at about x 900, inside the 950 guide, and it settles at about x 830.
3. **Beat 10 "?".**
   - The "?" is now drawn on with `progressAt(f, voLocal(10) + 26, 14)`.
   - A per-frame RMS read of VO 10 shows a gap after "was" at frames 22–24, with "never" starting at about 25. So the "?" starts on "never" and is complete by f40, during "found".
   - Viewed at f20 (absent), f30 (partway), f36, f45 and f97 (complete).
4. **Dead code.** I deleted `src/episodes/ep01/scenes/parts/Placeholder.tsx`. Nothing referenced it.

- Typecheck is clean, ignoring src/longform.
- Re-rendered with the sandbox off:
  - b10: mid, f20, 30, 36, 45, 97
  - b11: mid, f89, 91, 93, 95, 99, 104, 112, 152
- I viewed all of them, with guides.
- I did not touch `src/Root.tsx`, `package.json`, `src/kit/scenes/` or `src/episodes/ep02/`.
