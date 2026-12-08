# Task 4 report: Ep07 scenes for beats 7-11, plus the Task 3 minors

Status: DONE_WITH_CONCERNS (the concerns are minor; see the end).

## Files

New (src/episodes/ep07/scenes/):
- Beat07LastCall.tsx (32 lines): the radio print and the marked 7:42 slip stay from beat 6. A second Itasca log slip (pre-printed header "ITASCA RADIO LOG · 2 JUL 1937") slides up over the 7:42 slip, and its entry types "8:43 AM · LINE 157 337" under "she radioed one last position". On "Then the ship heard nothing" the radio print dims (RadioSet `dim` 0 to 1, frames 122-162) while the static fades out. Keyword NOTHING.
- Beat08Search.tsx (48): the SearchPlaneSea print (EXHIBIT E · SEARCH, JULY 1937) slides in over the dimmed radio print. A tag panel slides up below the print's label, covering both slips, and types "SEARCH ENDS / 19 JUL 1937". NO TRACE (size 100, dropScale 1.3) lands on the empty sea. Ocean bed.
- Beat09Theories.tsx (57): two IndexCards, as in Ep06. The first is "THEORY 1 · OUT OF FUEL, SANK" with the line "NEAR HOWLAND ISLAND?". The second is "THEORY 2 · CASTAWAYS ON NIKUMARORO" with the line "GARDNER ISLAND?" and a small label-free NikumaroroAtoll print pinned on the pin cue. Each card gets the same UNPROVEN stamp (size 58, dropScale 1.3).
- Beat10Sonar.tsx (39): SLOW_CAMERA. The SonarStrip print (EXHIBIT F · SONAR, 2024) slides in, and a tag types "2024 SONAR TARGET". On "looked like her plane" (frame 76) a red MarkerCircle rings SONAR_BLOB; the print has no ring of its own. RULED OUT (size 92, dropScale 1.3) lands below and left of the blob so its text clears the loop. Keyword ROCKS.
- Beat11Unknown.tsx (106): SLOW_CAMERA, built on the Ep06 beat 11 pattern.
  - It opens close on the sonar exhibit at zoom 2, then pulls back to the whole folder over frames 8-46.
  - It has six label-free exhibits: route map (labels and ring off), Howland, Itasca, radio (dim 1), search plane and sonar. The sonar exhibit keeps a small static RULED OUT stamp, so it is never shown as the plane.
  - One red string runs 5→4→2→3→1→0. Nothing hangs below the map's pin, so the string never crosses the red route.
  - The cover starts drawn at open 0.999 and swings for 26 frames from 121, passing straight through 0.5. It slaps on the folder cue (146 + 1). CASE OPEN (size 112, dropScale 1.3) lands at 149, and the lamp flickers once.
- parts/LastSlip.tsx (27): the 8:43 slip, shared by beats 7 and 8.

Changed:
- Ep07.tsx (77): beats 7-11 swapped in; the placeholder import is removed.
- parts/Prints.tsx (33): adds SEARCH_PRINT/LABEL and SONAR_PRINT/LABEL.
- parts/Placeholder.tsx: deleted, since nothing uses it now.
- Beat06Message.tsx (65): the 7:42 slip JSX is pulled out into an exported `MessageSlip` so beats 7 and 8 can rest it. Beat 6 renders the same as before.
- Beat03Crew.tsx (61), Minor 1: the "7,000 MI TO GO" slip now slides in at `pin - 10` = 46, over 7 frames, and has settled by 53 as its pin starts.
- Beat04Howland.tsx (53), Minor 2: the red loop now starts at `pen + 8` = 107, over 24 frames.
- timeline.ts (138): removed the comment saying the beat 7-11 keywords were provisional. The keywords are unchanged: NOTHING, TWO WEEKS, RAN OUT OF FUEL, ROCKS, NO ONE KNOWS.

Cue moves, made in both timeline.json and scripts/build_timeline.py `place_sfx` so a rebuild reproduces them. The Python tests still pass (11 OK).
- Beat 3 paper: 344 → 360, `v(3, 1.53)`. The paper sound now plays with the slip's slide.
- Beat 7 paper: 955 → 910, `v(7, 0.0)`, when the 8:43 slip slides in.
- Beat 7 typewriter: 913 → 958, `v(7, 1.6)`. The entry now types under "she radioed one last position" (voiced 45-98 local; typing runs 50-90), not 1.5 s early under "About an hour later".
- No stamp, folder, beat length or total changed: still 1906 frames.

## Minors checked against the VO

lines.json has no word timings, so I checked against per-frame RMS of public/ep07/vo/03.wav and 04.wav.
- Beat 3: "she had" is voiced at 55-65 and "seven" starts at about 66. The slip slides at 46-53 and its pin lands at 53-57, so the tag arrives as "she had seven thousand" begins, about 0.4 s ahead instead of 1.2 s.
- Beat 4: "a" is voiced at 99-101, "tiny" at 103-107, and "speck" starts at about 107-108. The loop now starts at 107. The pen-tap SFX stays at 99, so it sits about 8 frames before the loop starts.

## Stamp landings

Impact (Stamp progress 0.6) falls within a fraction of a frame of each cue, because progressAt(f, cue-7, 12) is 0.58 at the cue. All frames are global.

| Stamp | Phrase end | Lands | Offset | Visual dwell after landing |
|---|---|---|---|---|
| NO TRACE (beat 8) | 1219, "nothing." | 1221 | +2 | 12 f to the beat end at 1233 |
| UNPROVEN 1 (beat 9) | 1317, "sank." | 1318 | +1 | stays on screen to the beat end |
| UNPROVEN 2 (beat 9) | 1424, "remote island." | 1426 | +2 | 17 f to 1443 |
| RULED OUT (beat 10) | 1612, "rocks." | 1614 | +2 | 12 f to 1626 |
| Folder slap (beat 11) | 1772, "Earhart." | 1772 cue, slap at 1773 | about +1 | |
| CASE OPEN (beat 11) | 1772, "Earhart." | 1775 | +3 | 41 f to the end card at 1816 |

No holds were added.

Drop clearance at 1.3x, measured on the drop stills: NO TRACE right edge about 850, RULED OUT about 830, the UNPROVENs at most about 860. CASE OPEN matches Ep06 and stays inside x 905 on screen. All are at least 20 px clear of x 950.

## Stills

All are in docs/screenshots/ (guides on). I viewed these:
- Middle frames: ep07-beat01 to beat11, plus the end card, from `npm run stills:ep07`.
- Extra frames:
  - beat03-f50, f56
  - beat04-f110
  - beat07-f6, f95, f170
  - beat08-f10, f60, f132 (stamp mid-drop), f136 (landed), f147
  - beat09-f60, f85, f130, f189 (stamp mid-drop), f193, f209
  - beat10-f100, f120, f167 (mid-drop), f171, f182
  - beat11-f0, f30, f80, f100, f128 (swing), f134 (cover edge-on at 0.5, passing through), f147 (slap), f149 (CASE OPEN), f189

The beat 8, 10 and 11 frames were re-rendered after the fixes listed in the next section.

What I fixed after viewing:
- Beat 8: the tag panel was hiding the print's exhibit label. I moved it below the label and drew the slips under the print.
- Beat 10: RULED OUT was colliding with the red loop. I moved it below and left of the blob.
- Beat 11: the string was crossing the map's red route. I rerouted it, and added the small RULED OUT stamp to the sonar exhibit.

No faces anywhere; only small silhouettes of the floatplane, cutter and radio. Safe area holds: no type at y<154 or y>1498, nothing at x>950, and caption pills end at x 950 or less.

## tsc

`npx tsc --noEmit -p .` shows no errors in ep07 or the kit. The only errors are in src/episodes/ep09/Ep09.tsx: scene modules that another agent's ep09 work has not created yet. Nothing under src/longform appeared this run.

## Concerns (minor)

1. Beat 7: the 8:43 slip fully covers the marked 7:42 slip within about 10 frames. There isn't room to stack both above the caption pill. The 7:42 clue stays on screen through beat 6.
2. Beat 4: the pen-tap SFX (99) now plays about 8 frames before the loop starts (107), as a side effect of the requested `pen + 8`. Moving the pin cue to `v(4, 3.57)` would re-sync them if wanted.
3. Beat 11: in the pulled-back view, the small RULED OUT stamp on the sonar exhibit sits partly under the caption pill while the line is spoken. It is clear at the opening close-up and after the VO ends, but by then the cover is closing.
4. Beat 9's keyword is RAN OUT OF FUEL (from Task 3). Red on one theory slightly emphasises it, but it is the majority view and both cards carry the same UNPROVEN stamp.

## Polish round (after review: 0 Critical, 0 Important)

- **M1, beat 4:**
  - The pen-tap/pin cue moved 543 → 551 (local 99 → 107). That is `v(4, 3.57)`, set in both timeline.json and build_timeline.py `place_sfx`.
  - Beat04Howland's loop now starts at `pen` (107) instead of `pen + 8`. The sound and the loop start together on "speck"; the per-frame RMS onset of "speck" is about 107-108.
  - The Python timeline tests pass (11 OK) and totalFrames is still 1906.
- **M3, beat 11:**
  - The small static RULED OUT stamp on the sonar exhibit moved up 75 px. Its y changed from `LAST.y + LAST.h - 64` to `LAST.y + LAST.h - 139`.
  - In the pulled-back view it now sits fully above the caption pill (stamp on screen at about y 1250-1320, pill top about 1332), inside the sonar print and the safe area.
- tsc: 0 errors in ep07.
- Stills re-rendered and viewed:
  - ep07-beat04-f106, f110 (loop starting on "speck"), f131 (loop complete).
  - ep07-beat11-f0, f80, f100 (pulled back, the stamp is clear of the pill), f118.
