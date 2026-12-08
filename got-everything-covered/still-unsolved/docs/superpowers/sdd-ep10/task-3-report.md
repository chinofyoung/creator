# Task 3 report: Ep10 composition + scenes 1–6 (placeholders 7–11)

Status: DONE_WITH_CONCERNS (minor; see Concerns)

## Files (src/episodes/ep10/)
| File | Lines |
|---|---|
| Ep10.tsx | 74 (copied from Ep07; beats 7–11 map to `Placeholder`, comment names Task 4's files) |
| timeline.ts | 138 (ep10 timeline.json; SFX_LEN incl. shovel 60 / flood 60 / surf 132; VO_SEGMENTS for all 11 clips; CAPTION_CHUNKS for all 11) |
| scenes/Beat01Hook.tsx | 79 |
| scenes/Beat02Island.tsx | 39 |
| scenes/Beat03Hollow.tsx | 59 |
| scenes/Beat04Legend.tsx | 35 |
| scenes/Beat05Accounts.tsx | 33 |
| scenes/Beat06Record.tsx | 35 |
| scenes/parts/DeskBase.tsx | 22 (tab "CASE NO. 1795 · OAK ISLAND") |
| scenes/parts/Prints.tsx | 36 (print slots + exhibit labels) |
| scenes/parts/LegendPile.tsx | 36 (ShaftPrint, StonePrint w/ dim, AccountsSlip, UNVERIFIED position) |
| scenes/parts/DatesSlip.tsx | 27 |
| scenes/parts/Placeholder.tsx | 18 (beats 7–11: headframe print + dates slip at rest, default drift/push) |
| scenes/parts/Underline.tsx | 35 (copied from ep07) |

Root.tsx: imports Ep10 + ep10Timeline, `<Composition id="Ep10">` added at the end (one read-modify-write, re-read immediately before). package.json: `"stills:ep10"` added after stills:ep09. Nothing else touched (no kit, no other episodes, no longform).

No cross-episode imports and no cross-scene imports (shared pieces live in scenes/parts). AmbientTrack uses the kit's "extend" curve; SfxTrack caps overruns (shovel b3 +23 f, flood b7 +5 f). Every beat is a DeskStage (push + drift; beat 1 SLOW_CAMERA). `guides` defaults false.

## VO segments (silencedetect -35 dB, d 0.15) and word timing
Measured all 11 clips; clip 06 has 0.25 s trailing silence. Per-frame RMS on clips 03/04/06 for in-segment word cues: 04 "every" ~49, "ten" ~63, "feet" ~72–90, "and a stone" 108; 03 "and started digging" 157; 06 "crew after crew" 98.

Caption keywords: 150 YEARS, OAK ISLAND, STORY, LEGEND, DECADES, RECORD (7–11 provisional: FLOODED, FRANKLIN ROOSEVELT, NATURAL SINKHOLE, NATURAL, NO ONE KNOWS; Task 4 may change these).

## Cues (beat-local frames)
- B1: typewriter 3 types series line; title thud 24 (StencilTitle window 13–37); island-fog print slides in from 78 (paper 81); UNSOLVED stamp window 224–236, impact on 231 (Task 2 cue, audible end 229). 12 f dwell.
- B2: tab types from 3 (typewriter 3); map print enters 12–36 (paper 15) with built-in dashed ring (no MarkerCircle); "MAHONE BAY · NOVA SCOTIA" slip in 31–41, types 39–79 (typewriter 39, "in Mahone Bay").
- B3: hollow print enters 0–24 (paper 0); "THE STORY · 1795" slip in 4, types 12–46 (typewriter 12); red loop on the hollow 122–146 ("strange hollow"; the art's rim is solid, not a dashed ring); red arrow strikes into the hollow 156–172 (shovel 156, "started digging" 157).
- B4: shaft print enters 0–24 with no logs; logs 10–80 ft build 49–90 on "every ten feet" (30/60 FT tags fade in with their layers); 90 ft slab + 90 FT tag 110–120; carved-stone print slides in 108–130 (paper 108, "and a stone").
- B5: accounts slip slides up 0–12 (paper 0), types "FIRST PRINTED ACCOUNTS / 1850s–60s" 9–53 (typewriter 9); stone print fades/greys 112–146 ("that stone is long lost"); UNVERIFIED stamp window 145–157, impact 152 (Task 2 cue, audible end 150). 12 f dwell.
- B6: headframe print enters 0–24 (paper 0, "On record:"), resting shaft print shown only until it lands; dates slip in 29–39, types 39–81 (typewriter 39, "from the mid-1800s"); red underline under the dates 99–117 (shovel 99, "crew after crew").

## Built-in tags checked at placement
- Map (beat 2, MAP_PRINT x 90, image 800 px = 1:1): HALIFAX ~x 604–806, y ~520–577; ATLANTIC ~x 546–774, y ~838–895; 42 px. Inside the safe area, so labels on. Built-in ring on, no red loop.
- Log shaft (beats 4–5, 1:1): 30/60/90 FT tags at x ~210–370, y ~575–945, 42 px. Safe, so labels on.
- Exhibit labels are 34 px. The stone print label "EXHIBIT D · LEGEND" ends at ~x 885 and y ~1320, which clears the caption pill (top ~1385).
- UNVERIFIED during the drop (f146 at ~1.3x): right edge ~x 890, so ≥20 px clear of 950. Landed: x ~320–810. UNSOLVED is in the same position as Ep07's (right edge ~840 landed).

## Stills (docs/screenshots/, guides on). I viewed all of these:
ep10-beat01.png, -f40, -f225 (UNSOLVED mid-drop), -f236 (landed); ep10-beat02.png; ep10-beat03.png, -f150 (loop), -f175 (arrow); ep10-beat04.png, -f20 (empty shaft), -f70 (logs building, 30 FT), -f96 (8 logs, every ten feet), -f135 (slab + stone print); ep10-beat05.png, -f60, -f146 (stamp drop), -f156 (landed); ep10-beat06.png, -f12, -f125 (underline); ep10-beat07.png (placeholder).
First pass, beat 6 left the beat 5 pile under the headframe, with half-hidden slip text and stamp edges peeking out. I changed it so the pile clears at the cut (Ep07 convention: slips and tags don't carry across cuts) and re-rendered: clean.

## tsc
`npx tsc --noEmit -p .`, filtering out src/longform: no errors (ep08/ep09 also clean at the time).

## Concerns
1. Beat 6 clears the stamped stone/slip at the hard cut rather than animating them off. This matches Ep07's beat-to-beat practice but drops the UNVERIFIED stamp from view after beat 5. Task 4's final pull-back should bring back the stone + stamp if the "all exhibits" folder needs them.
2. Captions for beats 7–11 and their keywords are provisional, written here because timeline.ts needs all 11. Task 4 owns the final keyword choice.
3. The hook title is set as two lines, "THE" / "MONEY PIT" (96/132 px), to keep Ep07's two-line hook layout. Right edge ~630.
4. On the UNVERIFIED stamp in beat 5, the red overlaps the end of "ACCOUNTS" and the "s" of 1850s. Both stay readable in the f156 still.
5. The brief's line about a tab "??" is a leftover. The tab follows the progress.md ruling: "CASE NO. 1795 · OAK ISLAND".

## Fix round 1 (I1, beat 5 crowding)
Changes are in src/episodes/ep10/scenes/parts/LegendPile.tsx and Beat05Accounts.tsx. Nothing else changed: Root, package.json and the other episodes are untouched.
- ACCOUNTS_SLIP is now {x 66, y 1090, w 410, h 250, rot -1.6}, with three lines ("FIRST PRINTED" / "ACCOUNTS" / "1850s–60s") at 46 px and the pin top-right (~x 430). Its right edge is ~476, so it clears the stone print (left edge ~497), the EXHIBIT C label above and the caption pill below.
- The UNVERIFIED stamp moved to centre (674, 1112) at size 58, on the stone print's slab. Landed, it spans ~x 500–860, clear of the slip text and the pin. At f146 (widest point of the drop, ~1.3x) its right edge is ~x 925, inside the 930 limit. It still lands on frame 876 (local 152): progress window 145–157, unchanged.
- The stone dim now uses grayscale(0.8) brightness(0.88) instead of opacity, so the shaft no longer shows through. A first try at brightness 0.7 plus contrast made the stone too muddy and the stamp too low-contrast, so I backed it off.
- Stills re-rendered and viewed: ep10-beat05-f146.png (drop, widest), -f150, -f156 (landed), ep10-beat05.png, -f60. At landing the slip text, both exhibit labels and the stamp all read cleanly.
- tsc (src/longform excluded): no errors after the slip/dim change. The final tweak only changed constants.
