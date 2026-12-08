# Task 3 review: Ep01 composition, EndCard, beats 1-6, placeholders 7-11

Inputs read: brief, report, review package, timeline.json, source of `remotion` 4.0.548 audio (`use-audio-frame.js`, `html5-audio.js`), stills `ep01-beat02-f158`, `ep01-endcard`, `ep01-endcard-f76`. The typecheck and stills were not re-run. The known beat 1 transient title overflow is not re-listed as a finding; it stays scheduled for Task 4.

## Verdicts
- Spec: ❌. One binding audio rule fails: the looped beds do not fade as specified (I1). It is a one-prop fix. Everything else checked is compliant.
- Quality: good, with one Important audio bug and one Important reuse trap.
- Counts: Critical 0, Important 2, Minor 6.

## What checked out
- **Caption fidelity.** `timeCaptionChunks` throws at module load if the joined chunks differ from the script caption. I compared every `CAPTION_CHUNKS` entry to the script table and all 11 match verbatim.
- **Keywords.** One red keyword per beat, all sensible: no one, Mary Celeste, Benjamin Briggs, Dei Gratia, seaworthy, LIFEBOAT (as the brief requires), nine days, fumes, waterspout, never found, no one knows. Brackets and trailing commas glue correctly.
- **Chunk timing.** Chunks are grouped per measured voiced segment. All VO ends fall inside their beats (verified for beats 1-11). Pills hold through pauses. The last chunk holds 8 frames past the voice, capped at the beat end.
- **Pill width.** `layoutCaption` clamps `maxRight` to 950, so the pill is at most 820 wide, from x=130 to 950.
- **SFX.** All cues use the absolute frames from timeline.json, converted to beat-local frames only inside the scenes. Per-cue `volume` is honoured. Every SFX clip ends inside its beat, and the cap-and-fade path exists for any that would not.
- **Endsting.** It plays once: the cue is removed from `SfxTrack` and played by `EndCard`.
- **Determinism.** The kit has no `Math.random`, `Date.now` or wall clock. Grain is seeded from the frame. Camera and animation are pure functions of the frame. Fonts load through `@remotion/google-fonts`, which uses `delayRender`.
- **Structure.** All new files are under 120 lines, no scene imports another scene, and scenes import only the kit, `../timeline` and `./parts/*`. Task 4 extends by creating `Beat07..11` and swapping them into `SCENES`, with an unchanged `BeatProps` contract. `chunkLocal`, `sfxLocal` and `printPoint` are good building blocks.
- **End card.** It renders cleanly in the stills: stencil cover, typed tagline, CTA ending at about x 925 (inside 950), no red.

## Findings

### Important

**I1. Looped bed fades are broken (`src/kit/audio.tsx` lines 55-56, the `AmbientTrack` `<Audio loop volume={fn}>`).**
- Remotion's default `loopVolumeCurveBehavior` is `"repeat"`: `useFrameForVolumeProp` returns the loop-local frame when inside the `Loop` that `loop` creates.
- The `volume` callback therefore restarts at 0 on every iteration. Verified in `node_modules/remotion/dist/cjs/audio/use-audio-frame.js` lines 22-28.
- Roomtone (222-frame loop) dips to about 10% volume for 10 frames at each of 7 restarts, roughly every 7.4 s. That is audible pumping across the whole episode.
- The tail fade `(d-f)/f0` never engages, because the frame has wrapped. Roomtone hard-cuts at frame 1824.
- Beat 1 sea (223 frames over a 150-frame loop) has the same two faults: a dip at frame 150 and a hard cut at the beat edge. Beats 4, 6 and 10 (139, 123 and 98 frames) are shorter than one loop, so they are unaffected today.
- Fix: pass `loopVolumeCurveBehavior="extend"` to the `Audio` in `AmbientTrack`. It then uses the true sequence-relative frame.
- Task 4 impact: beat 10 is unaffected, but any future bed longer than its clip will hit this.

**I2. `EndCard` default duration is wrong, which sets a trap for Ep02 and Ep03 (`src/kit/EndCard.tsx` line 36, `const d = durationInFrames ?? cfg.durationInFrames`).**
- `useVideoConfig().durationInFrames` is the composition length (1824 for Ep01), not the enclosing Sequence length. The prop comment ("defaults to the enclosing Sequence's duration") is false.
- An episode that omits the prop gets no fade-out, because the fade sits at about frame 1814 of a 90-frame card. The camera push is also nearly flat.
- Ep01 passes the prop, so it is correct today. The kit's reuse contract is wrong for the next two episodes.
- Fix: make `durationInFrames` required, or read the Sequence length from `useSequenceContext` / `Internals`. At minimum, correct the comment.

### Minor

**M1. Off-palette pen colours (`src/episodes/ep01/scenes/parts/DeskBase.tsx` lines 20-33).**
- `FountainPen` uses `#3a3f46`, `#0c0d0f`, `#d9c79c`, `#7d6a44` and `#6d5a36`.
- None is a noir ink; the brass nib is the nearest to MANILA_SHADE. They are decoration, not type, but they break the "noir inks only" rule.
- Map them to INK, SLATE, SLATE_MID and MANILA_SHADE.

**M2. Episode wiring is hand-rolled and will be copied for Ep02 and Ep03 (`src/episodes/ep01/Ep01.tsx` lines 38 and 47, `timeline.ts` line 26).**
- `ENDSTING` is a hard-coded string with a filter to avoid double-playing the sting. Forgetting that filter in Ep02 would play it twice.
- `timeline.ts` is a module-level singleton over Ep01's JSON, with a hard-coded `SFX_LEN` table. Ep02 must copy about 130 lines.
- Suggest a kit helper that takes a timeline and returns the helper functions and the EndCard sting split. `SFX_LEN` could come from `calculateMetadata` and `getAudioDuration`.

**M3. The `EndCard` CTA has no overflow guard (`EndCard.tsx` line 63).**
- "FOLLOW GOT EVERYTHING COVERED" ends at about x 925, a margin of about 25 px under 950, using a fixed 820 box.
- A longer `cta` or `tagline` in a later episode would pass x 950, with no auto-shrink or wrap.
- Add a fit-to-width, or document the character limit.

**M4. Beat 5 labels type with no typewriter cue, and beat 4's label is pre-printed (`Beat05Inventory.tsx` line 40, `Beat04Sighting.tsx` line 25).**
- The brief says "typed in one by one", but timeline.json has no typewriter SFX in beats 4 and 5. Labels typing silently is a small audio-visual mismatch.
- It is a timeline question, not a code bug. Either add typewriter cues in a later pass or keep the labels silent.

**M5. A gap appears after a red keyword before a comma ("MARY CELESTE ,"), caused by `KEY_PAD` in `Caption.tsx`.**
- The report flags this. It is cosmetic. Consider zero right-padding when a glued punctuation token follows the keyword.

**M6. The placeholders use red and no slow camera (`src/episodes/ep01/scenes/parts/Placeholder.tsx` line 17).**
- The "PLACEHOLDER" marker text is red, and beat 10's placeholder does not use `SLOW_CAMERA`.
- Both are temporary but easy to forget. Task 4 must put `SLOW_CAMERA` on beat 10 (and 11) when replacing them.

## Notes for Task 4
- Fix I1 first. Beat 10 is a quiet held pause where the sea bed is the only sound, so a dip or hard cut there would be most noticeable.
- Beat 11 should do a short still check across the `Folder` swing, as the Task 1 notes ask. It must avoid `open` near 0.5.
- Two-line caption pills reach about y 1330 while scene content may extend to about y 1340 under full push. Keep key art above about y 1300 when a two-line chunk is on screen.
