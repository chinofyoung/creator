# Task 4 review: Ep10 scenes 7-11 + finale

Verdict: **Spec ✅ with two Important caption fixes.** Counts: Critical 0, Important 2, Minor 5.
(I read the brief, report, diff, timeline.json, and viewed stills for beats 7-11 incl. drop/impact/swing frames. I did not re-render.)

## Spec checklist

- ✅ Beats 7-11 created and swapped into Ep10.tsx SCENES; Placeholder removed (no remaining references). Files 37/46/57/44/113 lines (≤240). No cross-episode imports (only `../../../kit`, ep10 timeline/parts). Root.tsx, package.json, kit, timeline.json untouched. Total 1951 frames unchanged; EndCard/AmbientTrack/SfxTrack/`guides` default (`guides = false`) untouched.
- ✅ Beat 7: flooded-shaft print, water rises on the flood SFX (local 60, rise starts 61, easeOut over 30 f), pin at sea line on pin cue 90, red "WHY?" off-print (x≤885, safe), keyword FLOODED. Print has two pins, no other red. Reads cleanly (f30/76/110).
- ✅ Beat 8: typed card, name typed only, no portrait; red string card -> headframe shaft mouth, clears the exhibit label. Facts match (Old Gold Salvage group, 1909).
- ✅ Beat 9: two theory cards, same UNPROVEN stamp on each, even-handed. Impacts 1369 / 1481 = phrase end (1367 / 1479) +2. dropScale 1.3. Stills: drop right edge ~855 (f59), landed ~825 (f64), card 2 stamp lands left of the print with ~15 px gap (f186). Nothing within 20 px of x 950. Dwell after stamp 2 = 12 f (accepted).
- ✅ Beat 10: SLOW_CAMERA; slip types "1995 STUDY · WOODS HOLE" then "FINDINGS:"; NO TUNNELS impact 1668 = "tunnels." end 1666 +2; drop right edge ~910 (40 px clear), landed ~840. Dwell 12 f (accepted). Reads cleanly at landing; no overlap with FINDINGS or the study line.
- ✅ Beat 11: SLOW_CAMERA; pull-back to all 8 prints label-free (rings and tags off, no red MarkerCircle on built-in rings); string snakes; swing 134-160 (26 f) passes straight through 0.5 (f147 shows the cover edge-on, f153 closing), never holds; folder cue 1839 (cover lands 1840, +1); CASE OPEN impact 1842 = "bottom." end 1839 +3, dropScale 1.3, landed right edge ~775, dropping ~825 (all clear of 950); 19 f dwell. Lamp flicker after. Red marks on stone print: pin + UNVERIFIED only (2).
- ✅ Safe area: no type at y<154 / y>1498 / x>950 in any viewed still; pills end ≤930. Beat 11 f0 zoomed exhibit top clips above y 154 but it is art, not type.
- ✅ Palette, fonts, no TV/curse/treasure language, legend vs record labelling intact. "No tunnels" is attributed (slip headed 1995 STUDY · WOODS HOLE, "FINDINGS:").
- ❌ Captions: two un-hedged pills (see I1, I2). Everything else in the 11-beat dump is clean (checked below).

### Caption dump (all 11 beats) and per-pill read
1 "For over 150 years," / "people have dug for treasure" "on one small island." / "None has ever been found." (scripted; fine)
2 "It's Oak Island," / "in Mahone Bay, Nova Scotia." fine
3 "The story goes" "that in 1795," / "a teenager found" "a strange hollow," / "and started digging." hedge "story goes" sits on the first pill; later pills lean on the card tag "THE STORY · 1795" (pre-existing, not Task 4)
4 "Legend says diggers hit logs" "every ten feet," / "and a stone carved" "with strange symbols." same pattern (pre-existing)
5-6 fine
7 "And again and again," / "seawater flooded in." fine
8 "Even a young Franklin Roosevelt" / "joined a dig in 1909." fine (fact)
9 "Some believe something" / "was buried below." <- I2; "Others suspect a natural sinkhole," / "fed by the tides." (hedge present; tail pill is a continuation)
10 "A 1995 study suggested" / "the flooding was natural," <- I1; "and found no sign" / "of man-made tunnels." (second pill alone is a fragment, not false; the NO TUNNELS stamp is attributed to the slip)
11 all fine ("no one knows" kept whole; "what, if anything," keeps the hedge).

Mechanics: each string in a chunk is its own sequential pill (Caption.tsx layoutCaption), and a long line auto-wraps to up to 4 balanced pill lines at 85/80%, then shrinks. So a hedge can be kept with its claim by putting both in one longer line; it will wrap to two pill lines.

## Important

**I1. Beat 10 pill "THE FLOODING WAS NATURAL," reads as bare fact (timeline.ts:112).** The VO hedges ("suggested"); the second line of the chunk is shown alone as its own pill and drops the hedge. This line carries the 1995 study's conclusion, the episode's "doesn't add up" resolution. Fix: make the hedge and claim one pill by giving the chunk a single string, which Caption.tsx wraps into balanced lines inside ONE pill:
`10: [["A [1995 study] suggested the flooding was natural,"], ["and found no sign", "of man-made tunnels."]]`
Keep the single red keyword on "1995 study" (source, not claim); never on "natural". Re-render a beat 10 still around f130-f160 to confirm the wrapped pill (up to 2-3 lines) stays above y 1498, ends at x<=950, and clears the slip (apply M1 first).

**I2. Beat 9 pill "WAS [BURIED] BELOW." reads as bare fact (timeline.ts:111).** Same mechanism: "Some believe something" disappears when the second line shows, leaving a red-highlighted claim. The on-screen "THEORY 1" card and UNPROVEN stamp mitigate it (so not Critical) but the rule is per pill. Fix, same technique:
`9: [["Some believe something was [buried] below."], ["Others suspect a [natural sinkhole],"], ["fed by the tides."]]`
Verify it wraps to one two-line pill at ~f40-f64 and still ends before the stamp cue. If it cannot fit cleanly, downgrade to Minor and ship (card plus stamp carry the hedge).

## Minor

- **M1. Beat 10 slip sits ~5 px above the pill (Beat10Study.tsx:11, SLIP h 262 -> ~1366-1380 vs pill top ~1385).** At f175/f186 the slip bottom and the stamp's lower-left corner touch the pill; slow-camera drift closes the gap further. Fix: `SLIP.h` 262 -> 238 and `NO_TUNNELS_AT.y` 186 -> 170 (stamp bottom ~220 < 238). Gives ~25 px. Do this before I1 if the pill grows taller.
- **M2. Effective type size in the finale.** Tab label is 32 px at 0.84 scale = ~27 px; static UNVERIFIED (36 px) = ~30 px (Beat11Unknown.tsx:77 stamp, TabLabel size). Neither is an exhibit label or built-in tag and the same pull-back is used in Ep07/08, so accepted; if you want strict compliance, raise TabLabel size to 38 and UNVERIFIED to 40 (stone face fits ~150 px wide).
- **M3. Folder slap cue is +0 vs the 1839 phrase end** (Beat11Unknown.tsx:`fold = 159`); cover visibly lands 1840 (+1). Within tolerance for the picture; if the stricter +1..+3 applies to the SFX, cue `folder` at 160 in timeline.json (needs a controller edit) and keep SLAP = 0.
- **M4. Beat 8 headframe print carries top pin + shaft pin + string end.** Strings/pins are the pinning system, not marker marks, and match the finale; flag only if the "≤2 red marks per print" rule is read to include pins (Beat08Roosevelt.tsx:28-30). No fix needed otherwise.
- **M5. Beat 9 f59 was rendered but not viewed by the implementer; I viewed it** (drop right edge ~855, clear). No action. Also `timeline.ts` comment at 98-99 is now a long line; tidy to two lines.

## Implementer concerns, adjudicated

1. NO TUNNELS on the slip's blank paper: **Accept, better than the plan.** On the dark print it multiplies to near-black and the cribbing cuts letters; on the slip it sits under "FINDINGS:", which attributes the verdict to the study and reads cleanly at impact (f175). Only residue is M1.
2. Finale omits Roosevelt card and 1995 slip: **Accept.** Their 40-50 px text cannot be re-laid at ≥32 px effective in the 3/3/2 grid, the finale's job is the strung-evidence pull-back, and the 8-print set carries the legend/record/flood/theory arc. NO TUNNELS not reappearing is fine (it already had its beat).
3. Beat 9 two red keywords / beat 10 keyword moved to "1995 study": **Accept.** Even-handed for beat 9; keyword on the source rather than "natural" for beat 10 is right. The remaining problem is the pill text itself (I1, I2), not the keyword count.
4. Short hold on beat 7 "WHY?": **Accept.** Fully drawn ~13 f (frame 102) before the cut at 115, written under the end of "flooded in" (VO ends ~107); within the ~10-12 f dwell tolerance.
5. Tight fits above pills in beats 8 and 10: **Beat 8 fine** (card bottom ~1325 vs pill top ~1385, 60 px). **Beat 10 needs M1.**
