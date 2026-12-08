# Ep08 Task 4 report: scenes 7–11 + finale

Status: DONE

## Files (line counts)
New:
- src/episodes/ep08/scenes/Beat07NinetySeconds.tsx (48)
- src/episodes/ep08/scenes/Beat08Microwave.tsx (43)
- src/episodes/ep08/scenes/Beat09Investigation.tsx (40)
- src/episodes/ep08/scenes/Beat10Theories.tsx (45)
- src/episodes/ep08/scenes/Beat11Unknown.tsx (118)

Edited:
- src/episodes/ep08/Ep08.tsx (77): beats 7–11 swapped in, placeholder import removed.
- src/episodes/ep08/scenes/parts/Prints.tsx (44): added TOWER_PRINT/LABEL ("EXHIBIT F · WTTW TRANSMITTER") and MICRO_PRINT/LABEL ("EXHIBIT G · MICROWAVE LINK").
- src/episodes/ep08/scenes/Beat06StrikesAgain.tsx (46): tag now "WTTW · ABOUT 11 PM" at 42 px, slip x 128 w 492 (right edge 620, clear of the small print's rotated left edge at ~643). Type duration 26 -> 32 frames for the longer text.

Deleted: src/episodes/ep08/scenes/parts/Placeholder.tsx (it had no remaining users).

timeline.json, Root.tsx, package.json, kit files and other episodes: not touched. No cues moved.

## Scenes
- B7: the tower print slides in over the living-room print and its red beacon blinks (about 1.2 s cycle). On "about ninety" (typewriter 42) the slip types "ABOUT 90 SECONDS". I used "ABOUT", not "≈", so I didn't have to check whether Special Elite has the ≈ glyph. On "Nobody was at the transmitter" (about 92) a MarkerCircle rings the empty transmitter hut (the art has no built-in ring) and the red note "NO ONE ON DUTY" is written. Keyword NINETY (captions unchanged).
- B8, the clue: the microwave-dish print slides in over the tower print. The beam arcs grow from the dish to the far tower across "overpowered … microwave signals" (frames 34–94), then the outer arc pulses. On the second paper cue (32) a pre-typed slip "STUDIO-TO-TRANSMITTER LINK" slides on. At pin 123 a pin goes into the receiving tower, and from 129 the red note "WHO HAD THE GEAR?" is written.
- B9: a memo slides over the resting microwave print and types "FCC · INVESTIGATION · 1987", then "RE: SIGNAL INTRUSION / WGN-TV · WTTW / 22 NOV 1987" and "IDENTIFIED:". UNIDENTIFIED (size 72, dropScale 1.3) lands at stamp 123.
- B10: SLOW_CAMERA. Two index cards: "THEORY 1 · A STATION INSIDER" ("SOMEONE WHO KNEW THE LINKS?") and "THEORY 2 · CHICAGO HACKERS" ("THE CITY'S HACKER UNDERGROUND?"). Each slides in on its paper cue (0, 76) and gets UNPROVEN (size 64, dropScale 1.3) on its stamp cue (64, 157). No names.
- B11: SLOW_CAMERA. Follows the Ep06 beat-11 pattern:
  - Opens close at 1.45x on the slip "STATUTE EXPIRED · 1992" (typewriter 3). The typed line spans x about 158–873.
  - Pulls back at 100–134 to the whole folder at 0.84x: eight small, unlabelled exhibits (CRT, skyline with labels={false}, black news desk, blank figure, rack with switch flipped, living room, tower, dish) plus the slip. The slip text is 33.6 px effective after the pull-back.
  - From pin 99 one red string runs slip -> dish -> tower -> figure -> CRT -> skyline -> news -> living room -> rack.
  - Folder close: the cover sits at open 0.999 from frame 0. The 26-frame swing runs 149–175, straight through 0.5 with no hold, and lands on the folder slap. SLAP = 1: I measured shared folder.wav peak RMS at frame 1.
  - CASE OPEN (size 112, dropScale 1.3) lands at stamp 177, then the lamp flickers once.

## Stamp landings (impact = progress 0.6 of a 12-frame window starting at cue − 7, i.e. cue + 0.2 f)
| Stamp | Phrase end (abs) | Cue / impact (abs) | Offset | Settled | Dwell to cut |
|---|---|---|---|---|---|
| UNIDENTIFIED (b9, "identified") | 1539 | 1541 | +2 | 1546 | 10 f (cut 1551) |
| UNPROVEN 1 (b10, "insider") | 1613 | 1615 | +2 | 1620 | — (beat continues) |
| UNPROVEN 2 (b10, "underground") | 1706 | 1708 | +2 | 1713 | 10 f (cut 1718) |
| folder slap (b11) | 1892 (VO end, "mask") | cover lands 1893 (slap peak) | +1 | — | — |
| CASE OPEN (b11, "mask") | 1892 | 1895 | +3 | 1900 | 16 f (cut 1911) |

Stamp drop extents at the first drop frame (scale 1.3), read from stills with guides: UNIDENTIFIED right edge about 855, UNPROVEN about 868, CASE OPEN about 850. All are at least 80 px clear of x 950.

## Stills viewed (docs/screenshots/, guides on)
- Middle frames: ep08-beat07…11.png
- ep08-beat06-f150 (new WTTW tag fits and clears the small print)
- ep08-beat07-f20, f80, f130 (note sits clear of the two-line caption pill after I moved it up)
- ep08-beat08-f60 (beam mid-reach), f110, f170 (pin + note)
- ep08-beat09-f117 (first drop frame), f123 (landing), f132 (settled)
- ep08-beat10-f58, f64, f151, f157, f166
- ep08-beat11:
  - f10 and f40: close on the slip
  - f120: pull-back
  - f150: full folder with string
  - f162: swing midpoint; the cover is edge-on, passing through
  - f171: cover nearly shut, stamp dropping
  - f177: CASE OPEN landing
  - f192: last frame

Fixes made after the first stills:
- B7 and B8: the marker notes overlapped the two-line caption pill, so I moved them up and cut the rotation to −2°.
- B11: the opening close-up was too far left (text at x about 102), so I narrowed the slip and moved FOCUS to 535.

## tsc
`npx tsc --noEmit -p .` gives 0 errors in the whole project, src/longform included.

## Notes / concerns
- In B11 the CASE OPEN drop starts at 170, about 5 frames before the cover's slap (1893). The stamp is drawn above the cover, so it reads as landing on the closing folder. Ep06 has the same timing.
- In B11 the string crosses some of the small exhibit images. No ring or mark is stacked on any piece.
