# Task 3 report: Ep03 composition, beats 1-6, placeholders 7-11

Status: DONE_WITH_CONCERNS (minor; see the end).

This task was resumed after a session restart. All files were already written before the interruption. On resume, the code was re-read against the brief, then typecheck and stills were run again.

## Files

Created:
- `src/episodes/ep03/Ep03.tsx`: the composition, with the same structure as Ep01/Ep02. It holds `SCENES`, `SceneHost`, the `EndCard` (with `durationInFrames` and the sting), `VoiceTrack`, `SfxTrack`, `AmbientTrack` (fade 10) and `CaptionTrack`, plus `SafeAreaGuide` when `guides` is on.
- `src/episodes/ep03/timeline.ts`: the typed `episodes/ep03-voynich/timeline.json` (1745 frames). It also has:
  - the cue helpers `sfxLocal`, `sfxLocalAll`, `voLocal`, `chunkLocal` and `sectionEnd`
  - `SFX_LEN`, the measured lengths
  - `VO_SEGMENTS`, measured with silencedetect
  - `CAPTION_CHUNKS`, with one red keyword per beat (beat 4 = ALPHABET)
- `src/episodes/ep03/scenes/`:
  - `Beat01Hook.tsx`
  - `Beat02Voynich.tsx`
  - `Beat03Dated.tsx`
  - `Beat04Alphabet.tsx`
  - `Beat05Drawings.tsx`
  - `Beat06Emperor.tsx`
- `src/episodes/ep03/scenes/parts/`:
  - `DeskBase.tsx`: `DeskBase`, `FOLDER`, `CASE_LABEL` ("CASE NO. MS 408 · VOYNICH") and `BOOK_PRINT`
  - `Placeholder.tsx`: `makePlaceholder`

Changed:
- `src/Root.tsx`: registers `Ep03`.
- `package.json`: has `stills:ep03`, `render:ep01`, `render:ep02` and `render:ep03`.

Ep03 imports only the kit, `../timeline` and `./parts/*`. Nothing is imported from ep01 or ep02, and no kit file was edited.

## Interfaces for Task 4
- To build beat 7, create `scenes/Beat07*.tsx` and swap it in for `makePlaceholder(7, …)` in `SCENES` in `Ep03.tsx`. Beats 8–11 work the same way.
- The scene shell is `<DeskStage frame duration lamp seed [push] [SLOW_CAMERA]>`, then `<DeskBase />`, then the props.
- Use `sfxLocal(n, name, i)` for beat-local cue frames and `chunkLocal(n, i)` for caption-chunk starts.
- For beat 11, use `{...SLOW_CAMERA}` and `Stamp dropScale≈1.3` for CASE OPEN.

## Constraint from the Task 1 review
- Beat 4 meets it. The red circle and the "?" are gated on `reveal >= 0.45` and on the pin cue (local frame 63). By then the reveal is about 0.93, so the word is fully written before any red appears.
- The "?" sits above the circled word.

## Verification
- `npm run typecheck`: clean. It needs Node 22: `export PATH=~/.nvm/versions/node/v22.22.0/bin:$PATH`. After the restart the shell defaulted to Node 10, and tsc failed with "Unexpected token ?".
- Stills were rendered with the sandbox off, using `node scripts/render_beat_stills.mjs ep03 --only 1,2,3,4,5,6 --at 1:125 --at 3:85 --at 4:58 --at 4:100 --at 5:125 --at 6:90`. They are in `docs/screenshots/ep03-beat0N*.png`.
- I viewed beats 1–6 (mid-beat frames and key moments). Every beat reads, with captions synced to the VO:
  - **Beat 1:** title, series line, open-spread print and UNSOLVED stamp.
  - **Beat 2:** typed tab, the ACQUIRED 1912 card and the closed book print.
  - **Beat 3:** lab card reading 1404–1438, with the DATED stamp.
  - **Beat 4:** glyph close-up, red circle and "?".
  - **Beat 5:** three prints pinned in turn (plant, star chart, pipes and pools). The bathers are only abstract dots.
  - **Beat 6:** the letter with "…600 DUCATS…", a slate crown seal and the "LEGEND?" slip.
- Every frame stays inside the safe area, and the caption pills end at x≤950.
- The glyphs are invented, nothing is nude, and the only accent is RED.
- Total length is 1745 frames, or 58.2 s.

## Concerns (minor)
1. **Beat 4 "?":** the rows of glyphs are tightly spaced, so the red "?" above the circled word partly overlaps a glyph word in the row above. It still reads clearly as a mark on the circled word. Fixing it would mean moving the "?" into the margin, or widening the row gap in the kit's `GlyphLine`.
2. **Stale screenshots:** older extra-frame stills from before the restart are still in `docs/screenshots/`, such as `ep03-beat04-f62.png` and the beat 7–11 placeholder stills. They are harmless and get overwritten on re-render.

## Fix round 1

Response to `task-3-review.md`: 1 Important and 2 Minor findings addressed.

1. **Beat 5 timing (Important).** I retimed the chart and pools cues in `episodes/ep03-voynich/timeline.json`, as the controller ruled. The plant cues are unchanged.

   | Cue | Beat-local frame | Absolute frame | Was (abs) |
   |---|---|---|---|
   | pages (plant) | 2 | 499 | 499 |
   | pin (plant) | 14 | 511 | 511 |
   | paper (chart) | 88 | 585 | 547 |
   | pin (chart) | 96 | 593 | 555 |
   | paper (pools) | 128 | 625 | 596 |
   | pin (pools) | 136 | 633 | 605 |

   - Checked against the VO, using `VO_SEGMENTS[5]`:
     - "Star charts." starts at 3.302 s, which is local 99. The chart print lands at local 95 and is pinned at local 96, just before the word.
     - "Strange tubes and pools." starts at 4.622 s, which is local 139. The pools print lands at local 135 and is pinned at local 136.
   - The scene still follows the cues through `sfxLocalAll`. Only the code comments in `Beat05Drawings.tsx` were updated.
   - Every one-shot still ends inside the beat (633 + 12 < 701).
   - The pre-fix JSON is saved at `/private/tmp/claude-501/s/575397903227/scratchpad/timeline.ep03.pre-fix1.json`.
2. **Beat 6 pin (Minor).** In `Beat06Emperor.tsx` I moved the slip's pin to its left corner (x 24). The note now starts at x 54, and the slip is 450 wide instead of 430. The "?" is now clear, and "LEGEND?" ends at about x 925, inside the 950 limit.
3. **Beat 4 "?" (Minor, no kit change).** In `Beat04Alphabet.tsx` the "?" moved from x = wx - 30 to x = wx + 68, and from y = wy - ry - 138 to wy - ry - 145. Its size went from 120 to 96. It now sits in the gap in the row above, just right of centre over the circled word, and clears the glyphs on both sides.

Verification: typecheck is clean (Node 22). I re-rendered beats 4–6 at mid-beat and at local frames 4:100, 5:80, 5:97, 5:137, 5:203 and 6:90, then viewed them:
- **Local 80:** only the plant print is on the folder ("that don't seem to exist").
- **Local 97:** the chart is pinned with the "Star charts." pill showing.
- **Local 137:** the pools print is pinned and the "Star charts." pill is still showing.
- **Local 203:** all three prints are in place and the "Strange tubes and pools." pill is showing.
- **Beat 6:** the "?" in "LEGEND?" is clear.
- **Beat 4:** the "?" no longer overlaps any glyph.
