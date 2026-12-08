# Task 4 review (scenes 7-11, timing fixes, beat 6 arrow)

Spec verdict: ❌ (binding stamp-cue rule violated on beat 7 and beat 10 stamp 2; everything else passes)
Counts: Critical 0, Important 2, Minor 4

Checked OK: captions verbatim; SLOW_CAMERA on beats 10-11; folder swing passes through 0.5 with no hold (local 163-189, slap +9); CASE OPEN impact 1792 vs VO end ~1789-1791 (just after "was"); stamps clear of x=950 (max ~899 px red, stamps rest <=810); no faces/figures/suspects; "SEARCH AREA" language, 1980 tag claims only serial match; theories both UNPROVEN; RED only as accent; no cross-scene/cross-episode imports (shared parts/ only); AmbientTrack uses extend (kit), rain on its own 30-frame-fade bed; beat 6 arrow now reads clearly (red dots + head over forest, f165) with paper swish at 949.

## Important
- timeline.json beat 7 stamp atFrame 1057 (build_timeline.py `s('stamp', v(7, 2.2))`; Beat07Search.tsx:~22 follows it): lands at 2.2 s, on the start of "trace". RMS shows "no trace" ends ~2.62 s (abs ~1070). NO TRACE thuds ~12 frames mid-phrase, violating the "just after the phrase ends" rule that Ep04 was corrected for. Fix: `v(7, 2.65)` (abs ~1070, local 79; the 12-frame drop still finishes inside the 111-frame beat).
- timeline.json beat 10 stamp 2 atFrame 1543 (`v(10, 4.7)`): "disappeared" runs to ~5.06 s (abs ~1554), so UNPROVEN impacts ~11 frames before the word ends, mid-word. Fix: `v(10, 5.1)` (abs 1555, local 153; drop completes at ~158 of 162).

## Minor
- timeline.json beat 10 stamp 1 atFrame 1447 (`v(10, 1.5)`): "jump" ends ~1.6 s (abs ~1450); 3 frames early. Nudge to `v(10, 1.65)` for consistency with the rule.
- Beat10Theories.tsx:34: the UNPROVEN stamp overlaps the right edge of each card's print (visible on theory 2 over the dark map, where the "U" and "N" lose contrast under multiply). Shift the stamp x right ~40 px (max rest edge stays well under 930).
- Beat07Search.tsx:~38: NO TRACE stamp frame spills below the slip bottom and sits within ~8 px of the caption pill top (f61); tight but not overlapping. Consider y-4/h shrink, optional.
- Beat 7 double ring (red MarkerCircle over slate dashed search ring): judged acceptable. It reads as a deliberate marker annotation around a printed boundary, not clutter. Beat 10's empty lower half for ~2 s (follows paper cue) and last caption overlapping CASE OPEN (same as Ep03, pill clear of the stamp) are also acceptable. Placeholder.tsx unused: harmless dead file (Minor, delete when convenient). Audio unheard; code and cue arithmetic are consistent.
