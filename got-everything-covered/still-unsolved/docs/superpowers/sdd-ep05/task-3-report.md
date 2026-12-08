# Ep05 Task 3 report: D.B. Cooper composition and scenes 1–6

**Status:** DONE_WITH_CONCERNS (minor, see the last section)

## Files

New, all in `src/episodes/ep05/` and copied from the Ep04 pattern:
- `Ep05.tsx`: the SCENES map. Beats 1–6 are real scenes and beats 7–11 use `makePlaceholder`. It also has the end card, VoiceTrack, SfxTrack, AmbientTrack (fade 10), CaptionTrack and the `guides` prop (default false).
- `timeline.ts`:
  - It imports `episodes/ep05-db-cooper/timeline.json`, which I left untouched.
  - SFX_LEN now has entries for ep05 windrush (60), cabin (132) and rain (132).
  - VO_SEGMENTS were measured with silencedetect -35 dB at 0.15 s. No clip has leading or trailing silence.
  - CAPTION_CHUNKS cover all 11 beats. `timeCaptionChunks` checks them against the timeline captions verbatim, and it passed.
- `scenes/parts/DeskBase.tsx`: the label `CASE NO. 1971-11 · NORJAK`, plus FOLDER, BIG_PRINT, and JET_REST (the hook print resting under beat 2).
- `scenes/parts/Placeholder.tsx`: unchanged from Ep04.
- `scenes/Beat01Hook.tsx`, `Beat02Ticket.tsx`, `Beat03Note.tsx`, `Beat04Demands.tsx`, `Beat05Seattle.tsx`, `Beat06Jump.tsx`

Edited:
- `src/Root.tsx`: added the Ep05 import and `<Composition id="Ep05">` (1925 frames, defaultProps `{ guides: false }`).
- `package.json`: added `"stills:ep05": "node scripts/render_beat_stills.mjs ep05"`.

Nothing is imported from another episode folder. All art comes from `../../../kit`.

## Caption keywords, one red tag per beat

| Beat | Keyword |
|---|---|
| 1 | HIJACKED |
| 2 | DAN COOPER |
| 3 | BOMB |
| 4 | $200,000 |
| 5 | PASSENGERS |
| 6 | JUMPED |
| 7 | NO TRACE |
| 8 | RANSOM |
| 9 | THE REST |
| 10 | DIED |
| 11 | NO ONE KNOWS |

The chunks for 7–11 are already in place. Task 4 can change the keywords if it wants different ones.

## Per-beat notes

1. **Hook.** This uses the Ep04 hook layout.
   - Typed "STILL UNSOLVED · CASE 05" lands on the typewriter cue (local 3). The stencil title "THE MAN / WHO JUMPED" thuds on the first stamp (27).
   - The JetNightStairs print slides in with a paper clip on the paper cue (66). Its rear airstair swings down at local 120–156, from "collected a fortune" into "jumped".
   - The UNSOLVED stamp is at folder x 520 with dropScale 1.3 and impacts on the second stamp cue (186). At f181 (scale about 1.29) its right edge is about 905, which is clear of 930. At rest it is about 830.
   - The report sheet under the print is typed "FLIGHT 305 · 24 NOV 1971". Slow camera.
2. **Ticket.** The tab types the NORJAK label (local 3) over the resting jet print.
   - The ticket print, "EXHIBIT A · PASSENGER TICKET", slides in on "Dan Cooper" (paper cue, 60).
   - On the second typewriter cue (90) the blank fields type in this order, all inside the 45-frame clip: "DAN COOPER" (42 px), "PORTLAND", "SEATTLE" (34 px). The text sits inside the print (via TICKET_FIELDS), so it rotates with the print.
   - The alias appears only on the ticket.
3. **Note.** The BriefcaseSeat print, "EXHIBIT B · BRIEFCASE", slides in on paper 0.
   - A folded note slip (PHOTO colour, with a fold crease) slides in on the second paper cue (30).
   - On "he had a bomb" (typewriter, 93) it types "…BOMB IN / MY BRIEFCASE…" at 44 px.
   - I moved the slip below the print label (y 1168, h 150) so it no longer covers the label.
4. **Demands.** The MoneyParachutes print, "EXHIBIT C · DEMANDS", comes in on paper 0. The tag "$200,000 / 4 PARACHUTES" (44 px) slides in at 33 and types on the typewriter cue (45).
5. **Seattle.** The TarmacFuelTruck print, "EXHIBIT D · SEATTLE, NIGHT", comes in on paper 0. The tag "SEATTLE / 36 PASSENGERS RELEASED" (40 px) types on "took the money" (typewriter, 60). The camera push is softer (0.025) because this is the busiest print.
6. **Jump (the reveal).** The AirstairForest print, "EXHIBIT E · REAR AIRSTAIR", slides in on paper 0 with the stair shut, and `figure={false}`, so no silhouette appears.
   - At local 87–109 the stair swings down and its opening lights. This is centred on the windrush cue (93), "lowered the rear stairs".
   - On "jumped" (local 130–146) a dotted red MarkerArrow drops from the stair foot into the dark forest.
   - The push is firmer (0.045), with its origin near the stair.
   - Nobody is shown and nothing is glamorized.

## Stills (`docs/screenshots/`, safe-area guides on)

- Mid-beat stills: `ep05-beat01.png` … `ep05-beat06.png`. Placeholders 7–11 and the end card were not re-rendered in this pass. `--only 1-6` was used.
- Extra frames:
  - `ep05-beat01-f20.png`: title mid-drop, inside the frame
  - `ep05-beat01-f181.png`: UNSOLVED at peak drop scale
  - `ep05-beat01-f200.png`: stamp at rest
  - `ep05-beat02-f160.png`
  - `ep05-beat03-f60.png`
  - `ep05-beat03-f135.png`
  - `ep05-beat04-f110.png`
  - `ep05-beat05-f110.png`
  - `ep05-beat06-f100.png`
  - `ep05-beat06-f150.png`

I checked all of them by eye:
- All type sits inside y 154–1498 and x ≤ 950.
- The widest caption pills ("IT SAID HE HAD A BOMB.", "AND JUMPED INTO THE NIGHT.") end at about x 932–934.
- Every exhibit label and tag is at least 32 px.
- No faces and no figures appear anywhere. No suspect is named.
- Red is used only for the pin, stamp, tab rule, marker arrow and caption keyword.

## SFX/visual sync notes for Task 4

- **Beat 6, "jumped".** Nothing in the audio marks "jumped", so the marker arrow is silent. If you want a cue there, consider adding a soft pin or paper sound at about frame 949 (local 132). Otherwise leave it silent, which suits the reveal.
- **Beat 6 caption gap.** The caption clears at local 156 (VO end plus the 8-frame hold), so the last roughly 18 frames of beat 6 have no caption. That is the intended 0.6 s extra gap; just noting it.
- **Beat 1 stair swing.** The stair swing at local 120–156 has no SFX of its own. The cabin bed covers it.
- **Beat 2 typing.** All three ticket fields type inside the single typewriter clip at 295 (local 90–133). "SEATTLE" finishes just as the clip ends.
- **Beat 3 note slip.** The slip lands on paper 402, but it stays blank until the typewriter at 465, which is about 2 s. That is by design: the line types on "bomb". If it reads too empty, an earlier typewriter cue could type a header.

## Concerns

1. The red marker arrow in beat 6 uses multiply blend, so it reads as dark red on the slate print. It is visible but subtle at Short size. Increase strokeWidth if Task 4 wants it louder.
2. The typed ticket text sits under the print's halftone screen, the same way the kit-sheet overlay does. It is legible, but slightly greyed.
3. Captions and keywords for beats 7–11 are in place, but those scenes are still placeholders.
4. Stills for 7–11 and the end card are not regenerated. Running a full `npm run stills:ep05` will produce them.
