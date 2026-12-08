# Task 3 review: Ep02 composition, beats 1-6 + placeholders 7-11

Spec verdict: PASS (✅)
Quality verdict: Approved. 0 Critical, 0 Important, 7 Minor.

## Spec checks

- **Caption fidelity.** CAPTION_CHUNKS for all 11 beats join to the script captions verbatim. `timeCaptionChunks` throws at load if they don't, and the stills rendered, so it passed. Each beat has exactly one red keyword, including beat 6's CROATOAN. Chunks are one pill line each.
- **Chunk timing.** Chunk starts are spread over the measured VO segments by character count.
  - Beat 1: "Everyone was gone" starts at frame 139 and the UNSOLVED stamp lands at 139.
  - Beat 2: the "Roanoke Island" chunk (index 3) starts at local 139, and the circle is keyed to it.
  - Beat 6: "Croatoan." starts at local about 90 and the carve cue is at 88.
  - The last chunk ends at `min(beat end, voEnd+8)`. For beat 6 that is local 123, and the final N is whole at 120.
- **Audio wiring.**
  - Roomtone bed: 0-1974 at 0.18, looped.
  - Wind beds: beats 1, 5, 6 and 8 at 0.25, looped within their beats.
  - Storm bed: beat 9 at 0.4.
  - `AmbientTrack` (kit/audio.tsx:55-58) uses `loopVolumeCurveBehavior="extend"`, so the fades happen once at the bed edges.
  - SFX use absolute `atFrame` through `SfxTrack`. No one-shot overruns its beat (carve 967+42=1009 < 1017), and the cap-and-fade path exists.
  - VoiceTrack caps overruns. The endsting goes through `EndCard` at local 6 with volume 0.7 and is excluded from `SfxTrack`.
  - `SFX_LEN` values match ceil(sec x 30).
- **Safe area.** In stills with guides on, type stays at x <= 950 and 154 <= y <= 1498. Caption pills end at x <= 940 and above y 1490.
- **Red discipline.** In the beat 1-6 code, red appears only on pins, stamps, the marker circle and the caption keyword. The only other `RED` use is the Placeholder's temporary "PLACEHOLDER" marker note, which Task 4 deletes.
- **Indigenous portrayal and accuracy.** No people appear in beats 1-6. Dare Stones are not used. The count is hedged as "~115" and "about". Dates are right: AUG 1587, 1588 Armada, AUG 1590.
- **Camera.** Every beat goes through `DeskStage`, which has a default push and drift. Beat 1 uses SLOW_CAMERA and beat 6 uses push 0.045.
- **Structure.**
  - No scene imports another scene, and nothing imports from ep01.
  - Every file is under 80 lines.
  - Scenes import only the kit, `../timeline` and `./parts/*`.
- **Determinism.** No `Math.random` or `Date.now` in ep02. `drift={f/d}` and the stage `seed` are pure functions of the frame.
- **CROATOAN reveal.** At f122 the word is whole, crisp and large, with the red keyword pill underneath. Letters land through the scrape, so the reveal lands.

## Kit change: src/kit/deskProps.tsx and the index line

`FountainPen`, `rotPt` and `printPoint` are byte-identical to the Ep01 DeskBase originals (diffed). They are generic, with no Ep02 coupling. No name in the kit barrel clashes with an existing export, since Ep01 imports its own copies by path. No regression.

## Findings

### Minor

1. **Wind beds in beats 5 and 6 are separate and abut at frame 879** (episodes/ep02-roanoke/timeline.json `ambient`; the fade logic is in src/kit/audio.tsx:54-60).
   - Each bed fades out and in over 10 frames, so the wind ducks to about 0.1x for roughly 0.3 s at the cut. Roomtone masks most of it.
   - Fix: merge them into one bed over 694-1017 (audio-task change).
2. **The full CROATOAN hold is short** (src/episodes/ep02/scenes/Beat06Croatoan.tsx:15-16). The word is whole from local 120 to the cut at 138, and the caption clears at 123. The controller already knows; the carry into beat 7 should cover it.
3. **Half-cut glyph reads as a "7"** at f100 (kit CarvedPost, a Task 1 design; reported in the implementer's concerns). It lasts about 2 frames per letter, and rest frames are clean. Accept.
4. **Beat 3's card is titled "BIRTH RECORD · ROANOKE"** (src/episodes/ep02/scenes/Beat03VirginiaDare.tsx:5). No surviving birth record exists. The record is John White's account.
   - It is a stylized prop, so this is low risk, but a softer title such as "RECORD CARD" or "ROANOKE · AUG 1587" keeps strictly to the record.
5. **Beat 5 types "STRUGGLE: NONE" at local 138**, about 10 frames before its caption chunk and VO begin (about 148) (src/episodes/ep02/scenes/Beat05Deserted.tsx:30). The typing runs 20 frames, so the words land mid-type. Acceptable, since the cue frames come from the audio task.
6. **`POST_PRINT` is exported from the scene file** (src/episodes/ep02/scenes/Beat06Croatoan.tsx:8). Beat 7 is told to copy it to avoid a scene-to-scene import, which duplicates geometry that must stay in sync. Moving it to `scenes/parts/` would let Beat 6 and Beat 7 share one definition.
7. **Maintenance and duplication.**
   - `SFX_LEN` and `VO_SEGMENTS` in src/episodes/ep02/timeline.ts:57-83 are hand-measured constants; they go stale silently if a clip is regenerated. The file already flags this in a comment.
   - `deskProps` now duplicates the Ep01 helpers. Ep01 should migrate to the kit versions in a later cleanup.
   - The lower folder is empty in beat 2 until about 3 s and in beat 6. This is polish only.

## Structure for Task 4

- `SCENES` in Ep02.tsx:15-28 and `makePlaceholder` give a one-line swap per beat.
- `BeatProps`, the cue helpers (`sfxLocal`, `sfxLocalAll`, `chunkLocal`, `voLocal`) and the `FOLDER` geometry are reusable as-is.
- The beat 7-11 chunks and VO segments are already present and validated.
- Remember to remove the `Placeholder.tsx` import once all five beats are replaced.
