# Task 3 review: Ep03 composition, beats 1-6, placeholders 7-11

Spec verdict: PASS (✅)
Quality verdict: APPROVED WITH FIXES (0 Critical, 1 Important, 4 Minor)

## Spec checks
- Caption fidelity: `CAPTION_CHUNKS` for beats 1-6 join to the script captions verbatim. `timeCaptionChunks` throws at module load if they don't. One red keyword per beat (beat 4 = ALPHABET). The beat 3 chunk keeps "1400s" as in the table. Chunk groups match the measured `VO_SEGMENTS` (beat 2 has 2, beat 5 has 3). Every VO clip ends inside its beat (beat 5 ends at 497+196=693 < 701), so nothing is capped. Pills end at x<=930 in the stills, inside the 950 limit.
- Audio wiring: `Ep03.tsx` is a line-for-line copy of Ep02's pattern. SFX use absolute `atFrame`. `SFX_LEN` covers every file in the timeline. The sting is split out and passed to `EndCard`. `AmbientTrack` (kit/audio.tsx:58) uses `loop` with `loopVolumeCurveBehavior="extend"` and a 10-frame edge fade. The roomtone covers 0-1745 at 0.18, and the library bed covers beats 2 and 11 at 0.2. Overruns go through `SfxTrack` and `VoiceTrack`, which cap and fade. Pages SFX keeps its 0.8 timeline volume.
- Typed labels, all accurate to the brief:
  - "RADIOCARBON · VELLUM", "1404–1438" (Beat03Dated.tsx:29-30)
  - "LAB REPORT · UNIV. OF ARIZONA · 2009" (Beat03Dated.tsx:27)
  - Tab "CASE NO. MS 408 · VOYNICH" (DeskBase.tsx:4)
  - Card "ACQUIRED 1912" with "W. VOYNICH, BOOK DEALER" (Beat02Voynich.tsx:33-34)
  - "LETTER · 1665/66" (Beat06Emperor.tsx:32)
  - "…600 DUCATS…" (Beat06Emperor.tsx:8)
  - The "LEGEND?" slip carries the hedge on screen as well as in the caption. No decipherment is endorsed.
  - "~240 VELLUM PAGES · UNDECIPHERED" (Beat01Hook.tsx:47) matches "about 240".
- Red discipline: the red appears only on the pin bullet, pins, stamps, the circle, "?", "LEGEND?" and the caption keyword. The Beat03Dated.tsx:28 rule under the card header is a thin red line. It reads as the kit's file-card rule (the same line sits under the tab and the index card), but it is not on the strict allow-list. This is a nit only. The manuscript art stays slate and vellum. The bathers are abstract dots and nothing is nude.
- Beat 4 gating: the circle and "?" start only when `reveal >= 0.45 && f >= pin` (Beat04Alphabet.tsx:28-30). The circle starts at local 64, when reveal is about 0.93. The word is written at about local 39. The "?" is above the word.
- Camera: every scene uses `DeskStage`, which always applies a push and a sine drift. Beat 1 uses `SLOW_CAMERA`. Beat 4 uses push 0.045.
- Determinism: no Math.random or Date in ep03 or the kit. All motion comes from `frame`.
- Boundaries: ep03 imports only the kit, `../timeline` and `./parts/*`. Nothing comes from ep01 or ep02. All files are 79 lines or fewer.
- package.json and Root: `stills:ep03`, `render:ep01`, `render:ep02` and `render:ep03` are present (package.json:16-19). `Ep03` is registered at Root.tsx:41-42, and the import is at line 12.

## Quality findings

### Critical
None.

### Important
1. **Beat 5 prints arrive about 1 s ahead of the words that name them.**
   - Where: `Beat05Drawings.tsx:42-51`, using the cues in `episodes/ep03-voynich/timeline.json`.
   - The star chart slides in and is pinned at local 47-58 (about 1.7 s). The caption "Star charts." appears at local 99 (3.3 s).
   - The pools print is pinned at local 108 (3.6 s). "Strange tubes and pools." is not spoken until local 139 (4.6 s).
   - At f62 the chart is already on screen while the pill reads "THAT DON'T SEEM TO EXIST." (ep03-beat05-f62.png).
   - The scene is faithful to the SFX frames, so sound and picture agree with each other. The mismatch is against the voice and the captions.
   - Consequence: the viewer sees each exhibit before it is named, and the "pinned one by one" rhythm leads the narration. The report's "captions synced" claim is true only for beats 1-4 and 6.
   - Fix: retime beat 5's paper and pin cues in timeline.json to roughly 88/96 for the chart and 128/136 for the pools (beat-local). The alternative is to key the slides to `chunkLocal(5, 1)` and `chunkLocal(5, 2)` and accept that the audio foley then no longer matches. Retiming the cues is cleaner and is a controller decision, since timeline.json is Task 1's file.

### Minor
1. **Beat 4: the "?" overlaps a glyph word in the row above** (`Beat04Alphabet.tsx:41`).
   - The red mark partly covers vellum writing. It still reads clearly.
   - The report already flags this. A shift of about 20 px up and 30 px left clears it.
2. **Beat 6: the red pin sits on top of the "?" of "LEGEND?"** (`Beat06Emperor.tsx:45-46`).
   - The pin is at x=396 and the note ends near x=400. It is visible in ep03-beat06-f90.png.
   - Move the pin to x about 40, or shift the note left.
3. **Beat 3 book drift jump at the cut** (`Beat03Dated.tsx:24`).
   - Beat 2 ends with the book at `drift` 1.0, and beat 3 restarts at 0.5. The book pose pops at the cut.
   - Only the top of the book shows above the lab card, so the effect is small. Start beat 3 at 1.0 or wrap.
4. **Beat 4 print and glyphs press the right limit.**
   - The print runs to x=1006 (`PR` at line 7), and the glyph rows reach about x=945.
   - The glyphs are art, not type, so the safe area is technically met. The margin is nil.
   - Also, the `reveal >= WORD_WRITTEN` gate (line 28) is redundant, because `f >= pin` is always later. It is harmless.

## Structure for Task 4
The structure is sound for extension. Swap `makePlaceholder(n, …)` in `SCENES` for a real scene. `DeskBase`, `FOLDER`, `sfxLocal`, `sfxLocalAll`, `chunkLocal` and `voLocal` are all ready to reuse. The caption chunks and `VO_SEGMENTS` for beats 7-11 are already in `timeline.ts`. When Task 4 builds beats 7-11, key scene cues to `chunkLocal` where the timeline cue frames run early, as in finding 1.

## Housekeeping
Stale stills such as ep03-beat04-f62.png and the beat 07-11 placeholder stills remain in docs/screenshots. They are harmless.
