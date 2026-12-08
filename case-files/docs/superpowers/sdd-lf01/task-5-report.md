# Task 5 report: LF01 composition, cold open, title, Chapter 1

Status: DONE_WITH_CONCERNS (all checks pass; concerns at the end)

## Files
All new except `src/longform/LongformRoot.tsx` (now also registers `<Composition id="DBC">`, 1920x1080, 30 fps, `durationInFrames = TOTAL_FRAMES` from the timeline = 16232 frames, 9:01 with Ch5 ending at 5.12).

`src/longform/dbc/`:
- `DBC.tsx`: the composition (mirrors LF02.tsx). Picture = one Sequence per segment; title/chapter/end use the kit cards inside a 4% `Push`; beats render `BEATS[id] ?? Placeholder`. Audio = MUSIC (empty for LF01, code kept), ambience beds + SFX from the timeline, VO per beat. Mix constants `VO_GAIN`, `BED_GAIN`, `SFX_GAIN` and the `BEDS` set; `SFX_RETIME` moves three one-shots onto their picture marks (C.5 stamp, title stamp, 1.6 pin; see below).
  - Title: `LongformTitle title="D.B. Cooper" subtitle="The Man Who Jumped" tab="Still Unsolved · Case File" kicker="Northwest Flight 305"`, entered at `TITLE_ENTER = -20` so the tab is typed by the 15% frame and the UNSOLVED stamp has landed by 50% (beat f72; the timeline's stamp sfx at f4 is retimed to f72).
  - Chapter cards: `ChapterCard number="Chapter One" title="The Flight"` from the timeline label, `CHAPTER_ENTER = -4` (tab typed by 15%).
- `timeline.ts`: LF02's with LF01 paths, plus `wordEnd(id, word, nth)` (word END frame) next to `wordAt`; `voAt`, `segById`, `VO_SPANS`, `TOTAL_FRAMES`.
- `words.json`: `{id: [[word, start, end], ...]}` for all 62 beats, built by the new `scripts/build_lf01_words.mjs` (re-run after VO regeneration). Words are the TTS words (`"eighteen"`, `"seventy-one"`, `"he?"`).
- `beats.ts`: spreads COLD + CH1..CH5. `chapters/cold.ts`, `chapters/ch1.ts` filled; `ch2..ch5.ts` are empty maps.
- `Placeholder.tsx`: desk + beat ID + caption + "PLACEHOLDER".
- `parts/stage.tsx`: `camAt`, `clampCam`, `lerpF`, `ramp`, `driftAt`, `typedLines` (per-line type-on starts → global Typed progress), `DeskStage` (desk surface moves with the camera, lamp/vignette/grain screen-space, optional overlay), `PrintStage` ("inside the print": full-frame figure + halftone screen + tint + vignette + grain, pose clamped to the world), `FadeIn`.
- `parts/board.tsx`: the episode evidence board. `CaseBoard` (BoardSurface + "FLIGHT 305 · EVIDENCE" slip), rest layout `EX`, pin anchors `EX_PIN`, exhibits `TicketExhibit`, `NoteExhibit`, `DemandsExhibit`, `Row18Exhibit`, `BoardString`, `PinHeads`. Ch1 fills the top row and bottom-left; **x 850..1800, y 560..1000 is left free** for the tie, money, map and sketch.
- `parts/places.tsx`: episode-only prints: `WindowRain` (screen-space rain-on-window light for the desk), `TerminalDusk` (1.1), `CabinPlan` + `planRowX` (1.4 schematic seat plan, row 18 = last row, red ring `mark`), `CockpitBack` (1.9, `radio` glow), `lerpSkeleton` (pose blend for side-view silhouettes).
- `scenes/ColdFlight.tsx` (C.1 C.2 C.3), `scenes/ColdMoney.tsx` (C.4 C.5), `scenes/Ch1Ticket.tsx` (1.1 1.2 1.3), `scenes/Ch1Cabin.tsx` (1.4 1.5 1.6 1.7), `scenes/Ch1Demands.tsx` (1.8 1.9 1.10 1.11).

`scripts/render_lf01_stills.mjs` (new): renders 15/50/85% frames per segment to `docs/screenshots/lf01-beats/<ID>-{a,b,c}.png` and builds contact sheets with an ffmpeg `tile` (3 columns, up to 6 rows per sheet) to `docs/screenshots/lf01-sheet-<cold|chN>[a|b].png`. Options: chapter filter (`C 1 ... E`), `--only`, `--mid`, `--at ID:frame`, `--bundle <dir>` (reuse `npx remotion bundle src/longform/index.ts --out-dir <dir>`; bundling takes ~5 s, a full C+1 pass ~70 s), `--sheets-only`. This ffmpeg has no `drawtext`, so sheets are unlabelled (rows = timeline order, columns = 15/50/85%); the script adds ID labels automatically where drawtext exists.

## How to add later chapters (Tasks 6–7)
1. Write scenes in `src/longform/dbc/scenes/ChN*.tsx` as `React.FC<BeatProps>`; use `useCurrentFrame()` (beat-local), `wordAt` / `wordEnd` for sync, `camAt` + `DeskStage` / `PrintStage` for motion.
2. Fill `chapters/chN.ts` (`"N.x": Scene`). `beats.ts` and `DBC.tsx` need no edit. Ch5: list 5.13–5.18 whenever their scenes exist; beats without a timeline segment are never rendered.
3. Board: import from `parts/board.tsx`; add new exhibits in the free bottom-right area (and add their rest layout to `EX` / `EX_PIN` there). Ch1's four exhibits are reusable as-is (`<TicketExhibit/> <NoteExhibit/> <DemandsExhibit/> <Row18Exhibit/>`, all default to "up").
4. If a mark lands later than the timeline's sfx (stamps after the keyword END), add an entry to `SFX_RETIME` in DBC.tsx (`"<id>#<sfx index>": () => wordEnd(...) + 2`).
5. `node scripts/render_lf01_stills.mjs --bundle <dir> N` and view `docs/screenshots/lf01-sheet-chN*.png`.

## Beat notes (C, T, Ch1)
- C.1 desk + rain-on-window light; 727 print (EXHIBIT A · FLIGHT 305) slides in, push 0.92→1.8 until it fills the frame; the jet drifts across.
- C.2 inside the print: rear view, stair lowers on "hanging", push + bob.
- C.3 AftStairs recentred; a faceless figure walks down on "walked down those stairs", steps off and falls away after "He", stair empty; tag "24 NOV 1971" on "never" (typewriter sfx).
- C.4 open case folder: print B (riverbank, the boy from behind, bills uncovered on "found"); push in; tag "1980 · SERIALS MATCH" on "matched".
- C.5 red string B→A from the pin sfx, marker "?", pull back, the cover closes on "question", UNSOLVED stamp lands at end of "he?" + 2 (sfx retimed to match).
- 1.1 terminal print + DEPARTURE card ("WED 24 NOV 1971", "PORTLAND, OR" typed on "Portland").
- 1.2 ticket pinned on "ticket" (pin sfx), lines typed on "Northwest", "Twenty", "name".
- 1.3 silhouette under an airport light + "DESCRIPTION · CREW ACCOUNTS" card typing line by line on its words; "ABOUT 6 FT" hedge kept.
- 1.4 schematic seat plan (labelled SCHEMATIC), red ring on row 18 after "eighteen" ends; the row-18 detail print (glass, smoke) slides in on "lit".
- 1.5 aisle print: his sleeve reaches from behind the seat back, she takes the slip, her arm lowers and the slip goes into the handbag on "bag".
- 1.6 board: the note comes up folded, unfolds on "read", red pin at end of "bomb" + 2 (pin sfx retimed), marker ring on BOMB, string ticket→note.
- 1.7 briefcase print opens to 0.3 on "opened"; push on "inside"/"dynamite"; marker "REAL?" after the 85% frame, before "real".
- 1.8 DEMANDS card, one line per typewriter sfx; $20s print on "Two", parachutes print on "Four".
- 1.9 cockpit from behind, radio glow pulses on "radioed" and "word came back"; tag "ORDER: COMPLY" on "cooperate".
- 1.10 map print, camera travels Portland → Seattle, red loop over Puget Sound on "circled"; screen tag "ROUTE APPROXIMATE" up for the whole line.
- 1.11 push on row 18, then the board pulls back: ticket, note, demands, row 18 strung in red.

## Audio / loudness

- Gains in `src/longform/dbc/DBC.tsx`: `VO_GAIN = 1.0`, `BED_GAIN = 1.0`, `SFX_GAIN = 0.8`. There is no music (`MUSIC` is empty).
- Beds (looped under their segments): rainloop, cabinhum, jetwhine, windroar, lapping, helicopter.
- SFX retimed to the picture (`SFX_RETIME`):
  - `C.5#1` lands at `wordEnd("C.5","he?")+2` (UNSOLVED stamp)
  - `T#0` lands at 72, the title stamp (92 + TITLE_ENTER -20)
  - `1.6#0` lands at `wordEnd("1.6","bomb")+2`
- Full composition audio render (`npx remotion render ... DBC --codec wav`), measured with `ffmpeg -af ebur128=peak=true` over the full 9:53 timeline:
  - **Integrated -16.1 LUFS** (window -18..-16: compliant, near the loud edge)
  - LRA 2.3 LU
  - True peak -0.9 dBFS
- Later chapters are still placeholders with VO only, so the final full mix may come out slightly quieter. If it drifts outside the window, trim `BED_GAIN` and `SFX_GAIN` and leave VO alone.
- The audio was rendered from the bundle just before the last edits. Those edits were visual (1.6 slip fade and circle, board title opacity), plus moving the title-stamp SFX 20 frames earlier. That move does not change integrated loudness in any meaningful way.

## Verification

- `npx tsc --noEmit` (whole project): clean on the final code.
- Shorts KitSheet md5: `4de89468d08072c0269fa4c61085e814`, the same as `kitsheet.md5`.
- Contact sheets (15/50/85% per beat, rows = beats, final bundle):
  - `docs/screenshots/lf01-sheet-cold.png`: C.1–C.5 + title
  - `docs/screenshots/lf01-sheet-ch1a.png`: Ch1 card + 1.1–1.5
  - `docs/screenshots/lf01-sheet-ch1b.png`: 1.6–1.11
  - Per-beat stills: `docs/screenshots/lf01-beats/`
- Regenerate with `node scripts/render_lf01_stills.mjs --bundle <dir> C 1`.

## Weaknesses / known issues

- The sheets have no labels, because this ffmpeg build has no `drawtext`. Rows follow beat order.
- The title and chapter card enter at negative frames (-20 / -4) so nothing is mid-typing at 15%. As a result the folder entrance motion is mostly cut.
- At 15% the 1.1 print caption ("EXHIBIT · PORTLAND TE…") is still typing. It is complete by 50%.
- The 1.9 cockpit/windscreen is very dark. The cockpit shows only 2 crew; the 727 also had a flight engineer.
- The 1.6 board slip and title are hidden during the close push and only fade in on the pullback.
- On the board, the ticket→note string crosses the ticket header strip.
- The seat plan (1.4) is schematic and not a true 727-100 layout.
- Typed text sometimes shows the caret on the next empty line after a line finishes.
- The C.5 85% frame shows the folder already closed. The UNSOLVED stamp lands after "he?", on the title, which is by design.

