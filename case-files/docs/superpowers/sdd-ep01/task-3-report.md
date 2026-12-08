# Task 3 report: Ep01 composition, EndCard, beats 1-6, placeholders 7-11

Status: DONE_WITH_CONCERNS (minor; see the end).

## Files

Created:
- `src/episodes/ep01/Ep01.tsx`: the composition (scenes, end card, VO, SFX, beds, captions, guides)
- `src/episodes/ep01/timeline.ts`: the typed timeline.json, cue helpers, measured VO segments, caption chunks, SFX lengths
- `src/episodes/ep01/scenes/`:
  - `Beat01Hook.tsx`
  - `Beat02Voyage.tsx`
  - `Beat03Manifest.tsx`
  - `Beat04Sighting.tsx`
  - `Beat05Inventory.tsx`
  - `Beat06Lifeboat.tsx`
- `src/episodes/ep01/scenes/parts/`:
  - `DeskBase.tsx`: the standard open folder (`FOLDER`), its typed tab, a coffee ring and a pen, plus `rotPt` and `printPoint`
  - `Placeholder.tsx`: `makePlaceholder(n, text)`
- Kit (reusable for Ep 2 and Ep 3):
  - `src/kit/EndCard.tsx`
  - `src/kit/Stage.tsx`: `DeskStage`, `DeskCamera`, `cameraTransform`, `CAMERA`, `SLOW_CAMERA`
  - `src/kit/CaptionTrack.tsx`: `timeCaptionChunks`, `CaptionTrack`
  - `src/kit/audio.tsx`: `SfxTrack`, `AmbientTrack`, `VoiceTrack`
  - `src/kit/SafeAreaGuide.tsx`
- `scripts/render_beat_stills.mjs`, copied unchanged from weird-history.

Changed:
- `src/Root.tsx`: registers `<Composition id="Ep01">`. It is 1824 frames at 30 fps, 1080x1920, with `defaultProps {guides:false}`.
- `package.json`: adds `"stills:ep01"`.
- `src/kit/index.ts`: exports the new kit modules.
- `src/kit/Caption.tsx`: `layoutCaption` now clamps `maxRight` to at most `SAFE.right` (950). This was an allowed fix.
- `src/kit/paper.tsx`: `Print` now clamps `labelSize` to at least 32. This was an allowed fix.

All new files are under 120 lines. No scene imports another scene; scenes import only the kit, `../timeline` and `./parts/*`.

## Interfaces for Task 4

**Mounting beats**
- `SCENES` in `Ep01.tsx` maps a beat number to a `React.FC<BeatProps>`.
- `BeatProps` is `{ beatFrame, durationInFrames }`, where `beatFrame` is the beat-local frame (0 is the beat's first frame).
- To build a beat, create `scenes/Beat07LogEntry.tsx` (and so on) and replace `makePlaceholder(7, ...)` in `SCENES`. The placeholders for 7–11 currently sit in that map.

**Scene shell**
- Wrap each scene in `<DeskStage frame={f} duration={d} lamp={{cx,cy}} seed={...} [push drift origin flicker]>`.
- It draws the desk and lamp pool under the camera, then screen-space light, vignette and live grain on top.
- The camera does a linear push-in of 3.5% plus an 8 px sine drift around the origin (475, 820).
- **Use `{...SLOW_CAMERA}` in beats 10 and 11.** That is a 1.8% push with a 4 px drift; beat 1 already uses it.
- `flicker` drives the lamp. For the beat 11 flicker, use `Math.sin(seg(f, a, a+8) * Math.PI)`.
- Inside the camera, keep type within x ≤ 915 and 190 ≤ y ≤ 1330 in scene coordinates. That keeps it inside the safe area at full push and drift. The caption pill sits outside the camera and grows upward from y 1490.

**Desk base**
- `<DeskBase tab={0..1} />` draws the open folder at body (46, 330), 990x1240, with the typed tab "CASE NO. 1872-12 · MARY CELESTE".
- `FOLDER` holds its geometry, for beat 11's `Folder` close.
- `printPoint(printGeom, fx, fy)` maps a fraction of a resting Print's image area to frame coordinates, including rotation. Beat 6 uses it with `EMPTY_DECK_GAP`. Beat 10 can do the same with `EMPTY_SEA_HORIZON`, and beat 7 can use it for string endpoints.

**Cue helpers** (`timeline.ts`)
- `sfxLocal(n, name, i=0)` and `sfxLocalAll(n, name)` give the beat-local frames of SFX cues, taken from the absolute frames in timeline.json.
- `voLocal(n)` and `voEndFrame(b)` give the voice start and end.
- `chunkLocal(n, i)` gives the beat-local frame where caption chunk i of beat n appears. Use it to sync visuals to words.
- `sectionEnd(at)` gives the end of the beat that contains frame `at`.

**Caption chunk helper**
- `CAPTION_CHUNKS[n]` is a `string[][]` grouped per voiced segment in `VO_SEGMENTS[n]`, with one `[KEYWORD]` per beat. The segments were measured with silencedetect at -35 dB, 0.15 s.
- `timeCaptionChunks({voStart, voEnd, fps, segments, chunks, caption, hold=8, limit})` times the chunks by character share within each segment.
  - Each chunk holds until the next one starts. The last chunk holds 8 frames past the voice, capped at the beat end.
  - It throws if the joined chunks don't equal the script caption.
- `CAPTIONS` holds every chunk of the episode, and `<CaptionTrack chunks={CAPTIONS} />` renders them with the kit `CaptionPill`, bottom-anchored with no `y`.
- Beats 7–11 are already chunked and timed. Their keywords are NINE DAYS, FUMES, WATERSPOUT, NEVER FOUND and NO ONE KNOWS.
- Beat 8 is split into six one-line chunks, and no pill goes past 2 lines.

**Audio**
- VO uses `VoiceTrack`; each clip is capped at its beat end with a fade if it would overrun. None currently overruns.
- One-shots use `SfxTrack`, which honours each entry's `volume` (the default is 0.8). `SFX_LEN` holds clip lengths in frames, measured with ffprobe. Any clip that would run past its beat is capped and faded over 10 frames. With the current timeline, none overrun.
- Beds use `AmbientTrack` from the top-level `ambient` array. Each bed is looped within its range with 10-frame fades at every edge: roomtone at 0.18 across 0–1824, and sea at 0.25 in beats 1, 4, 6 and 10.

**End card**
- `<EndCard sting={{file, at, volume}} durationInFrames />` takes props `cover`, `tagline`, `cta` and `sting` (or `false`).
- Ep01 passes it the timeline's endsting (local frame 6, volume 0.7) and leaves that cue out of `SfxTrack`, so it doesn't play twice.
- It fades up from black over 8 frames and down over the last 10.

**Guides**
- `inputProps {guides:true}` (which the stills script passes) draws the 154, 1498, 950 and 130 lines.

## What the beats do
1. **Hook (approved style-test layout, slow camera).** The typed line "STILL UNSOLVED · CASE 01" runs with the typewriter cue at 3. The stencil title's first line lands on the thud at 37. The ghost-ship print slides in with a paper clip at 91, and the UNSOLVED stamp hits at 174, on "no one". The style test's red bullet is now a small red pin, since red is reserved for pins.
2. **Route.** The tab types (3). The route card slides in and is pinned (57), and the dotted route draws New York to Genoa. The cargo card, with a barrel glyph and "CARGO: ALCOHOL", rests on the folder from the start so the folder never reads empty. It is stamped "1,701 BARRELS" at 123.
3. **Manifest card.** The card slides in (3). The first typewriter burst (34) types the title, CAPT. B. BRIGGS and MRS. S. BRIGGS. The second (116) types SOPHIA, AGE 2, + 7 CREW and TOTAL ABOARD:. A red marker "10" is written and circled on "seven crew". There are no portraits.
4. **Two ships in fog.** The print slides in, and the pin presses in on the pin cue (39). The label "EXHIBIT A · 4 DEC 1872" is pre-printed, because this beat has no typewriter cue.
5. **Three prints.** Each print slides in on its paper cue, is pinned on the next pin cue, and its label types on. **The order follows the voice, not the brief's listing:** hull/SEAWORTHY (2/10), hold/FOOD & WATER · 6 MONTHS (50/58), then chest/BELONGINGS · LEFT (116/125). The layout is chosen so that no label sits under a later print.
6. **Empty-deck print.** It slides in at 0, labelled "EXHIBIT B · THE DAVITS". The red marker circles the rail gap from frame 26, on "lifeboat". On "And so were all ten people", a slip reading "ALL 10 · GONE" drops in and is pinned on the pin cue (63). The caption keyword is LIFEBOAT.

## Verification
- `npx tsc --noEmit` is clean.
- `node scripts/render_beat_stills.mjs ep01` ran with the sandbox disabled. It rendered the middle frame of all 11 beats and of the end card, plus extra frames:
  - b1: f20, 40, 100, 180, 222
  - b2: f20, 30, 90, 140, 158
  - b3: f20, 80, 150, 193
  - b4: f20, 60, 138
  - b5: f8, 70, 140, 164
  - b6: f12, 50, 70, 122
  - the end card at frame 1810, via `remotion still`
- All 38 ep01 PNGs are in `docs/screenshots/` and none are in the project root.
- I viewed every frame above, with guides, including the last frame of each beat (full push).
  - Settled type in beats 1–6 and on the end card stays inside y 154–1498 and x ≤ 950. Caption pills run from about x 140 to 940. Two-line pills (for example "SIX MONTHS OF / FOOD AND WATER.") end above 1490.
  - After a first review pass I fixed several layout problems:
    - The beat 1 title is reduced to 110/150 px; at 120/168 its settled right edge reached about 960.
    - In beat 5, labels were hidden under later prints, and a print covered the tab label.
    - In beat 3, the pin overlapped the card title.
    - Beat 2's folder was empty for about 2 s.
    - In beat 6, the pin overlapped the slip's text.
- The folder close is not used in Task 3, so I did no folder motion check. That belongs to Task 4's beat 11.
- I did not render the full MP4 or listen to the audio mix. The audio wiring passed the typecheck, and the clip lengths and caps were checked against ffprobe durations.

## Concerns
1. **Transient title overflow in beat 1.** While the stencil title thuds (roughly frames 30–48), the kit's `StencilTitle` scales each line from its left edge up to 1.3x, so "SAILED ITSELF" briefly passes x 950. It is inside once settled, at about x 880. A fix would be an origin prop in the kit, or a smaller drop scale.
2. **Beat 5 order.** It follows the VO rather than the brief's listing; see above.
3. **Labels typing without a typewriter cue.** Beat 5's labels type on silently, because timeline.json has no typewriter cue in beat 5. The brief says "typed in one by one". Beat 4's label is pre-printed for the same reason.
4. **Hard cuts.** Beats cut on the boundary with no transitions. The camera keeps moving across them, and the folder stays in the same place from beat 2 on, so the cuts read as continuous.
5. **Comma after a keyword.** A comma right after the red keyword ("MARY CELESTE ,") shows a small gap. The cause is the kit pill's keyword padding; the text is glued correctly.
6. **Beat 4's lower folder** (below the print, about y 1160–1330) is plain folder. It is calm, but could take a prop in a polish pass.

## Fix round 1 (from task-3-review.md)

1. **I1, bed fades (`src/kit/audio.tsx`).** `AmbientTrack` now passes `loopVolumeCurveBehavior="extend"`.
   - The volume curve now gets the bed-relative frame, so each bed fades in and out once, at its own edges, instead of on every loop restart.
   - I checked this on a full audio-only render (`remotion render Ep01 --codec=wav`, written to the scratchpad) by measuring loudness frame by frame. There is no dip at frame 150 (the beat 1 sea loop restart) or at frames 222–232 (the roomtone loop restart). The beat 1 sea bed tapers over frames 213–223. The episode tail falls from about -36 dB to -51 dB over the last frames, which is roomtone fading under the endsting's reverb.
   - This is an objective check, not a listening pass.
2. **I2, EndCard duration (`src/kit/EndCard.tsx`).** `durationInFrames` is now a required prop, and the `useVideoConfig` fallback is gone. The comment now explains why: inside a Sequence, `useVideoConfig()` reports the composition's length. Ep01 already passed the prop, so its behaviour is unchanged.
3. **Beat 1 title overflow (`src/kit/type.tsx`).** `StencilTitle` takes a new optional `origin` prop, defaulting to `"left center"`, so every other caller is unchanged. Beat 1 passes `origin="75% 50%"`.
   - At the 1.3x peak of the drop, the right edge is at most 70 + 810 × (0.75 + 0.25 × 1.3), about 941. That keeps it inside 950 for the whole drop.
   - At rest the scale is 1, so the settled title is identical.
   - I rendered beat 1 at f30, f34, f40, f44, f48 and the midpoint, and in every frame the title's right edge is inside the 950 guide.
   - Trade-off: during the drop, the left edge briefly runs off the left side of the frame, at low opacity. No safe-area rule covers the left edge.
4. **Comma gap after the keyword (`src/kit/Caption.tsx`).** Punctuation glued to a keyword now renders inside the red keyword tag. "[Mary Celeste]," now reads "MARY CELESTE," with no gap.
   - I checked this in the re-rendered `ep01-beat02-f20` still, and checked `ep01-beat06` for a keyword with no punctuation.
   - Line widths are unchanged, so the layout math still holds.

Typecheck is clean. Re-rendered stills, all in `docs/screenshots/`:
- `ep01-beat01`
- `ep01-beat01-f30`, `-f34`, `-f40`, `-f44`, `-f48`
- `ep01-beat02`
- `ep01-beat02-f20`
- `ep01-beat06`

I did not touch `src/Root.tsx`, `package.json` or `src/kit/scenes/`.

## Fix round 2: StencilTitle drop scale

- **`src/kit/type.tsx`.** The `StencilTitle` thud now drops from 1.07x instead of 1.3x. It undershoots to 0.985, then settles at 1.
  - A 5 px blur that clears as the line lands, plus a slightly slower fade-in (opacity `lp × 2.2`), carry the thud now that the scale is small.
  - At rest the scale is 1, there is no blur and opacity is 1, so the settled frame is identical.
  - This applies to every caller, the EndCard cover included.
  - The `origin` prop from round 1 stays, defaulting to `"left center"`. I took Beat 1's `origin="75% 50%"` back out.
- **Bounds.** With a left origin, a line grows at most 7% to the right: about 880 settled becomes about 937 at peak.
- **Checked.** I re-rendered beat 1 at f30, f34, f40, f44, f48 and the midpoint, and viewed them. Both title lines stay within about x 75 to 900 in every frame. At f40, "SAILED ITSELF" reads about 75 to 897. The left edge is never cut, and the right edge never crosses 950.
- Typecheck is clean.
- I did not touch `src/kit/scenes/`, `Root` or `package.json`.
