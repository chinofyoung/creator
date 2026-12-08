# Task 3 review: Ep10 composition + scenes 1-6 (placeholders 7-11)

Reviewed: brief, report, review package, stills (beat01 f225/f236, beat02, beat03 f175, beat04 f96/f135, beat05 f60/f146/f156, beat06 f12/f125), timeline.json, audio-report.md, kit audio.tsx.

## Spec verdict: PASS WITH FIXES (one Important, legibility of beat 5). No Critical.

| Requirement | Result |
|---|---|
| Files/structure, no cross-episode or cross-scene imports (shared pieces in scenes/parts), all files ≤240 lines (max 138) | ✅ |
| Root: Ep10 composition, durationInFrames from timeline (1951), `guides` default false | ✅ |
| package.json gains only `stills:ep10` (the `render:ep07/08` lines in the diff are other episodes') | ✅ |
| AmbientTrack uses kit's `loopVolumeCurveBehavior="extend"` (kit/audio.tsx:58); SfxTrack caps overruns (`lengthOf`, `sectionEnd`); EndCard gets `durationInFrames` | ✅ |
| Drift + push-in each beat (all beats in DeskStage; beat 1 SLOW_CAMERA like EndCard/Ep07 hook) | ✅ |
| Absolute SFX via `sfxLocal` from timeline.json, no hand-coded frames except fallbacks that equal the JSON values | ✅ |
| Stamp cues: UNSOLVED impact 231 (audible end 229, +2); UNVERIFIED 152 local = 876 abs (end 874, +2); dropScale 1.3; dwell ~12 f accepted by ruling | ✅ timing. Clearance: UNSOLVED right edge ~915 at drop (f225), UNVERIFIED ~890 at f146; both ≥20 px from 950 |
| Beat 2 built-in ring only, no MarkerCircle (Beat02Island.tsx:249, `highlight`) | ✅ |
| Beat 3 red loop/arrow: hollow art has a solid pale rim, not a built-in dashed ring, so no stacking | ✅ |
| Beat 4 log layers build 49-90 on "every ten feet" (f96 still: 8 platforms, 30/60 FT tags; 90 FT + slab only on "and a stone") | ✅ |
| Built-in tags: HALIFAX/ATLANTIC (beat 2) and 30/60/90 FT (beats 4-5) rendered at 42 px, inside x≤950 and y 154-1498; exhibit labels 34 px | ✅ |
| Safe area: no type at y<154, y>1498, x>950; caption pills seen at x ≈150-930 | ✅ |
| Captions: one red keyword per beat (150 YEARS, OAK ISLAND, STORY, LEGEND, DECADES, RECORD); no pill false or inverted alone | ✅ |
| Accuracy framing: "The story goes", "THE STORY · 1795", "EXHIBIT C/D · LEGEND", slip "FIRST PRINTED ACCOUNTS 1850s-60s", stone lost, "On record" for 1861/1866/1909 | ✅. Stone marks abstract/unreadable (f135) |
| Tab "CASE NO. 1795 · OAK ISLAND" per progress.md ruling | ✅ |
| Total 1951 frames | ✅ |
| Beat 5 legibility (controller's concern) | ❌ see Important 1 |

## Critical
None.

## Important

**I1. Beat 5 is crowded and the stamp is illegible (Beat05Accounts.tsx:393, LegendPile.tsx:502-505).**
Confirmed in ep10-beat05-f156.png. The UNVERIFIED stamp (centre 560,1168, 80 px, ~480 wide) sits directly on top of the slip's typed text. "ACCOUNTS" and "1850s" are struck through by the red rules, the stamp's own letters (U-N-V-E-R-I-F-I-E-D) collide with the typewriter glyphs and read as noise, and the slip's red pin lands inside the stamp frame. In addition, independent of the stamp, the slip (x 96-736, y ~1100-1290) covers the top half of the "EXHIBIT D · LEGEND" label and the lower-left of the stone print (visible in f60 and f146), and the dimmed stone (opacity 0.5) lets the shaft print show through as a muddy ghost. The stamp is the beat's payoff and it neither reads nor clearly lands on "the stone".
Concrete fix (all in LegendPile.tsx, the stone and shaft stay put):
1. Make the slip a narrow 3-line slip left of the stone: `ACCOUNTS_SLIP = { x: 70, y: 1090, w: 420, h: 250, rot: -1.6 }`, `ACCOUNTS = ["FIRST PRINTED", "ACCOUNTS", "1850s–60s"]` (46 px, "FIRST PRINTED" ≈ 335 px, fits). Move its pin to the slip's top-right (`ACCOUNTS_SLIP.w - 40`). It then clears the stone print's left edge (~x 497) and the Exhibit C label (ends x 478, y ~1050).
2. Move the stamp onto the stone, where it semantically belongs ("that stone is long lost"): `UNVERIFIED_AT = { x: 680, y: 1135 }`, size ~60-64 (Beat05Accounts.tsx:393). Check: at dropScale 1.3 half-width ≈ 235-250, so right edge ≈ 915-930 at drop (≥20 px clear of 950) and landed left edge ≈ 500, clear of the slip. Re-render f146/f156 and confirm the 20 px margin; if tight, size 60.
3. Optional polish: dim the stone with `filter: grayscale()/brightness()` only (keep opacity 1, StonePrint in LegendPile.tsx:514) so the shaft does not show through.
Stamp cue timing is unaffected.

## Minor

**M1. audio-report.md typo (Task 2 deliverable).** "shovel: beat 3 frame 351" is the wrong absolute frame; timeline.json has beat 3 shovel at local 156 = absolute 502 (346+156), matching "started digging" at local 157. Scene code is right; fix the report line so it does not mislead Task 4/5.

**M2. Beat 3 comment (Beat03Hollow.tsx:290-293)** says the paper cue is at local 0 and the story tag types at 12, both correct; no change. Beat 3's red loop plus red arrow are two red marks on one print; acceptable (loop on "strange hollow", arrow on "started digging"), noted only so Task 4 does not add a third.

**M3. Hook caption "None has ever been found."** is script-mandated copy; read alone it is slightly ambiguous (found what?) but the preceding chunk carries "dug for treasure". No change; do not add a "nothing found" line elsewhere.

**M4. Beat 6 cut clears stone/slip/UNVERIFIED (Beat06Record.tsx:428).** Adjudicated acceptable: clean frame, Ep07 convention, and beat 6 is a pivot to "on record". Task 4's beat 11 pull-back should re-lay all exhibits including the stone (and optionally a ghosted UNVERIFIED), as the implementer notes.

## Adjudication of implementer concerns
1. Beat 6 clears beat 5 exhibits at the cut: accept (M4).
2. Provisional 7-11 keywords (FLOODED, FRANKLIN ROOSEVELT, NATURAL SINKHOLE, NATURAL, NO ONE KNOWS): acceptable placeholders. One keyword each, none false alone; Task 4 may change. "NATURAL" in beat 10 sits in a chunk that also says "suggested", so it is not overclaiming.
3. Two-line hook title "THE" / "MONEY PIT" (right edge ~630, y 252-440, all inside safe area): accept; matches Ep07 hook layout.
4. UNVERIFIED overlap on slip: not acceptable, see I1. The implementer's "both stay readable" is not borne out by the f156 still.
5. Tab text: accept per progress.md ruling; the brief's "??" line is stale.

## Counts
Critical 0, Important 1, Minor 4.
