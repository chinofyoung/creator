# Ep07 Task 3 review: composition + scenes 1-6

## Spec compliance: PASS

- Structure: `Ep07.tsx`, `timeline.ts`, Beat01-06 scenes, `parts/`, Placeholder for 7-11. Root registers Ep07 (`guides: false` default). `stills:ep07` present. Diff touches no Ep01-06 files (KitSheetEp08 and the kit index additions are Ep08's).
- package.json: `render:ep05` and `render:ep06` match the required strings exactly.
- Line counts: all files at most 139 lines (limit 240).
- Audio wiring: AmbientTrack uses kit `extend` (audio.tsx:58); EndCard takes `durationInFrames`; SfxTrack gets `sectionEnd` caps and `SFX_LEN`; SFX are absolute, read through `sfxLocal`.
- Stamp cue: beat 1 UNSOLVED impact is at 188 (window start `unsolved-7`, 12 frames, impact at 0.6). VO's last segment ends at about 185.5 (voStart 9 + 5.883 s), so impact is +2.5 frames. Right edge is about x 908 at f183 (still shows it clear of 950), dropScale 1.3. Dwell of 11 frames to the cut is accepted by ruling.
- Beat 6: the slip types 51-95, finishes before "but cannot see you" (95-127), and the underline draws 126-140 on the pin cue at 127 (phrase end 127.2), with the "?" after. This follows the brief.
- Beat 2: the route reaches Lae at 107 (VO end 106.6). The built-in LAE/HOWLAND tags are 38 px and inside the safe area (Howland right edge about x 905).
- Beat 3: `ring={false}` under the red MarkerCircle, so no stacked ring. Beat 4: HowlandSpeck has no built-in ring prop, and the loop is the only one.
- Safe area (stills): every pill sits inside the guides and ends at x <= 950. Typed labels are >= 40 px. No type is in y < 154 or y > 1498, apart from the pill, which is by design. No faces or portraits anywhere. RED is used only on pins, stamp, loops, underline, "?", route and the caption keyword.
- Folder never holds near open 0.5 (no close in beats 1-6).

## Findings

### Critical
None.

### Important
None.

### Minor

1. `Beat03Crew.tsx:304` (slip slide-in at `paper - 2` = 28). The "7,000 MI TO GO" slip is on screen at about frame 30, while "seven thousand" is spoken from about 68 (the segment starts at 56 with "she had"). The number is shown about 1.2 s early, and the pin at 56 still lands before the word. This is the implementer's concern (b); the cause is that the paper cue is fixed by timeline.json. Fix (cheap, local): keep the paper SFX at 30 for the card, and start the slip's slide at `pin - 10` (46) so it lands with the pin at 56; the 7,000 text then arrives just ahead of the word. Better still, Task 4 may move `paper` in timeline.json to about 52. Not blocking, because the viewer reads the card while Noonan's name is spoken and the number is not yet audible.
2. `Beat04Howland.tsx:364,368` (loop starts at `pen - 2` = 97). The pin cue (99) lands on "a tiny", and "speck" starts about 12-15 frames later. The loop finishes at 123, around the word, but starts early. Fix: shift the loop start to `pen + 8` (about 107), or move the pin cue in timeline.json to about 110. Optional.
3. Concern (c): the engine SFX at 39 in beat 4 has no visual. Not a finding. The sound alone ("took off") reads fine, and the typed tag is already typing at 6-48. If a visual is wanted, add a 3-4 px camera nudge or a slight print jitter at 39, but not at the cost of the scene's calm.
4. Concern (a): one red keyword per beat versus per chunk. Not a finding. It matches the precedent in Ep01-06, and the CAPTION_CHUNKS comment documents it. Stills show the keyword present at the right moments (AROUND THE WORLD, CANNOT SEE). Task 4 should check that beat 8's provisional TWO WEEKS and beat 7's NOTHING don't clash with the script's keyword list.
5. `Beat03Crew.tsx:312`, `Beat04Howland.tsx:375`. The red MarkerCircle on the dark map/sea prints renders brownish (multiply blend), and is low-contrast on the map. Acknowledged and the same as the kit sheet. Optional: use `mixBlendMode: normal` for these two loops.
6. Brief mismatch, not a defect: the crew card is two lines ("PILOT: A. EARHART / NAVIGATOR: F. NOONAN") rather than one line with " · ", and the slip is split across two lines. Both are acceptable and read clearly.
7. `Beat01Hook.tsx:148-150` has an indentation glitch in the import list (`    CoffeeRing,` is over-indented). Cosmetic; also `timeline.ts:4` has a stray double blank line.

## Verdict
Spec: PASS. Counts: Critical 0, Important 0, Minor 7.
