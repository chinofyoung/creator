# Task 4 report: Ep10 scenes 7-11 + finale

Status: DONE. tsc clean (whole project, 0 errors). Stills rendered and viewed.

## Files (lines)
- src/episodes/ep10/scenes/Beat07Flooded.tsx (37) - new
- src/episodes/ep10/scenes/Beat08Roosevelt.tsx (46) - new
- src/episodes/ep10/scenes/Beat09Theories.tsx (57) - new
- src/episodes/ep10/scenes/Beat10Study.tsx (44) - new
- src/episodes/ep10/scenes/Beat11Unknown.tsx (113) - new
- src/episodes/ep10/Ep10.tsx (77) - SCENES map now uses the five beats; Placeholder import removed
- src/episodes/ep10/timeline.ts (139) - beat 9/10 caption keywords (see below), comment
- src/episodes/ep10/scenes/parts/Prints.tsx (40) - added FLOOD_PRINT / FLOOD_LABEL "EXHIBIT F · FLOODED"; headframe comment
- src/episodes/ep10/scenes/parts/Placeholder.tsx - deleted (no longer referenced)
No changes to timeline.json, Root.tsx, package.json, kit, other episodes.

## Beats
- **7 Flooded** (115 f): flooded-shaft print slides in over the resting headframe (paper 0); water sits at 0.1, then rushes to the sea line on the flood one-shot (rise local 61-91, easeOut). Pin into the sea line at pin cue 90; red marker "WHY?" written on the folder below the print (88-102, ~13 f fully drawn before cut). Print carries one red mark (pin); WHY? is off-print.
- **8 Roosevelt** (116 f): headframe print slides back in from the left over the resting flood print (paper 0). Typed card (red top rule) "OLD GOLD SALVAGE GROUP / 1909 / F. D. ROOSEVELT" slides up and types from typewriter cue 3 (done ~49). On pin cue 60 the card is pinned and red string runs to a pin at the headframe's shaft mouth (string 61-77). Name typed only, no portrait. String clears the exhibit label.
- **9 Theories** (188 f, default camera): Ep07 layout. THEORY 1 · SOMETHING BURIED / "DEEP BELOW THE PIT?"; THEORY 2 · A NATURAL SINKHOLE / "FED BY THE TIDES?" with a small label-free SinkholeSection print. Same UNPROVEN stamp (60 px) on each, placed below the card text (card 2: left of the print). Even-handed.
- **10 Study** (187 f, SLOW_CAMERA): flooded print (full) slides in; a slip types "1995 STUDY · WOODS HOLE", a rule, then "FINDINGS:"; NO TUNNELS (76 px) lands on the blank paper right/below "FINDINGS:". First attempt put the stamp on the dark print: multiply made it near-black and the shaft cribbing cut the letters, so it was moved to the slip.
- **11 Unknown** (181 f, SLOW_CAMERA): opens close on the headframe exhibit (zoom 2.0), pulls back over "The digging goes on." (local 4-44) to the whole folder at 0.84: all 8 prints re-laid label-free in rows 3/3/2 (fog, map with ring+labels off, hollow, log shaft labels off, carved stone, headframe, flooded shaft, sinkhole). The stone keeps a static UNVERIFIED (36 px) on its pale face (reads cleanly; only red mark besides its pin). Red string from the pin cue (54, flooded pin goes in) snakes flood -> sinkhole -> headframe -> stone -> shaft -> fog -> map -> hollow, done by 128. Cover swing 134-160 (26 f, straight through 0.5, never holds), slap on folder cue 159(+1); CASE OPEN (112 px, dropScale 1.3) impact on 162; lamp flicker 170-178. The Roosevelt card and study slip are not re-laid (their 40 px+ text does not fit in the 3x3 grid at >=32 px effective); noted as a concern.

## Stamp landings (impact = progress 0.6 of a 12 f window started at cue-7 -> impact on the cue frame)
| Stamp | Phrase audible end (abs) | Cue / impact (abs) | Offset | Dwell to cut |
|---|---|---|---|---|
| UNPROVEN 1 (b9, "below.") | 1367 | 1369 | +2 | (beat continues) |
| UNPROVEN 2 (b9, "tides.") | 1479 | 1481 | +2 | 12 f |
| NO TUNNELS (b10, "tunnels.") | 1666 | 1668 | +2 | 12 f |
| folder slap (b11) | 1839 | 1839 (cover lands 1840) | 0/+1 | - |
| CASE OPEN (b11, "bottom.") | 1839 | 1842 | +3 | 19 f |
No cues moved; timeline.json untouched. Drop clearance (stills at peak drop): UNPROVEN 1 ~845 (estimated from landed f64 x 1.3; f59 rendered, not viewed), UNPROVEN 2 ~505 (f171), NO TUNNELS ~910 after a 12 px nudge left (b10 f170, was ~925), CASE OPEN ~825 (b11 f160). All >=20 px clear of x 950.

## Final caption chunks, beats 7-11
- 7: ["And again and again,"], ["seawater [flooded] in."]
- 8: ["Even a young [Franklin Roosevelt]", "joined a dig in 1909."]
- 9: ["Some believe something", "was [buried] below."], ["Others suspect a [natural sinkhole],"], ["fed by the tides."]  - one keyword per theory chunk so neither theory is favoured (max one per chunk; departs from one-per-beat).
- 10: ["A [1995 study] suggested", "the flooding was natural,"], ["and found no sign", "of man-made tunnels."]  - keyword moved off "natural" so the red word is the source, not the claim; "suggested" stays in the same pill.
- 11: ["The digging goes on."], ["But [no one knows]"], ["what, if anything,"], ["lies at the bottom."]
No pill reads false or inverted on its own; "no sign" stays with "found", "no one knows" in one pill.

## Stills viewed (docs/screenshots/, guides on)
Viewed: ep10-beat07-f30 (low water), -f76 (rise), -f110 (pin + WHY?); ep10-beat08.png (2-line pill vs card, after nudging the card up 10 px), -f80 (string); ep10-beat09-f64 (UNPROVEN 1 impact), -f74, -f171 (UNPROVEN 2 drop), -f186 (both landed); ep10-beat10-f170 (drop, after nudge), -f175 (impact), -f186; ep10-beat11-f0, -f24 (pull), -f130 (strung folder), -f141/-f147/-f153 (swing), -f160 (slap, CASE OPEN dropping), -f166 (CASE OPEN landed).
Rendered but not individually viewed: beat07/09/10/11 mid-beat stills, beat09-f59/-f176, beat10-f166, beat11-f100/-f180 (some viewed in their pre-fix versions).
Safe area held in all viewed stills; caption pills end <=930.

## Concerns
1. Beat 11 re-lays the 8 prints only; the Roosevelt card and the 1995 slip are not in the finale (text would fall under 32 px effective or crowd the pill). The NO TUNNELS verdict therefore does not reappear in the pull-back (it lives on the slip, not the print).
2. Beat 9 has two red keywords (one per chunk) for balance; every other beat has one.
3. Beat 7 "WHY?" is fully drawn ~13 f before the cut (pin cue 90 drives it); acceptable but brief.
4. Beat 10 slip bottom (~1370) sits just above the one-line pill top (~1385) during the stamp.

## Fix round 1 (review: task-4-review.md)
- **M1** Beat10Study.tsx: slip `{ x: 104, y: 1096, w: 792, h: 238 }` (was y 1104, h 262), NO TUNNELS y 186 -> 170. Slip bottom ~1345 at rest; the stamp's lowest corner is ~1358, ~27 px above the one-line pill (top ~1385) at landing (f175/f186).
- **I1** timeline.ts beat 10: `["A [1995 study] suggested the flooding was natural,"]` is one pill. It wraps to two balanced lines inside one pill (x ~150-930, top ~1332, bottom 1490), with red on "1995 STUDY". During this chunk (local 0-108) the pill's top edge overlaps only the blank lower strip of the slip. "1995 STUDY · WOODS HOLE" and "FINDINGS" stay fully visible (f60).
- **I2** timeline.ts beat 9: `["Some believe something was [buried] below."]` is one pill, wrapping to two lines (x ~190-890). It clears card 1 and is on screen before the UNPROVEN impact at 64 (f40, f64).
- **M5** The caption-rule comment is shortened, and it now states that the hedge always shares a pill with its claim.
- I re-checked the full list. Every other pill keeps its hedge or is a fragment that is not false on its own: "Others suspect a natural sinkhole," / "fed by the tides." / "and found no sign" / "of man-made tunnels." / "But no one knows" / "what, if anything,". Beats 3–4 (pre-existing) carry the legend label on the art.
- tsc: 0 errors (whole project). Stills viewed: ep10-beat09-f40, ep10-beat10-f60, ep10-beat10-f186. Also rendered: ep10-beat09-f64, ep10-beat10-f120 and -f175.
