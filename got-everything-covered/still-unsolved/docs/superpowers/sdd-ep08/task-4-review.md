# Task 4 review (Ep08 beats 7-11 + finale)

Verdict: Spec ✅ (all binding rules met; 0 Critical, 0 Important, 4 Minor).

## Spec checklist
- ✅ Five scenes created and swapped into Ep08.tsx; Placeholder.tsx deleted, no remaining references (grep clean). No cross-episode imports. Longest file Beat11 = 118 lines (<240).
- ✅ Total 2001 frames: beats 7-11 tile 1060..1911, EndCard 1911 + 90 = 2001 (≤2010).
- ✅ SLOW_CAMERA on beats 10 and 11 (Beat10Theories.tsx:19, Beat11Unknown.tsx:99).
- ✅ Stamp cues (computed from timeline.json, beat start + local cue):
  - UNIDENTIFIED: cue 1541 (phrase end 1539, +2), impact at cue, dwell 10 f to cut at 1551.
  - UNPROVEN 1: 1615 (+2). UNPROVEN 2: 1708 (+2), dwell 10 f. Both within the accepted ~10-12 f ruling.
  - Folder slap: folder.wav at 1892, cover lands 1893 (cue 174, SLAP 1, swing 149-175).
  - CASE OPEN: 1895 (+3), dwell 16 f (cut 1911).
  - dropScale 1.3 on all. Stills show the first-drop-frame right edges at about 855/868/850 px, well over 20 px clear of x 950.
- ✅ Folder close never holds near open 0.5: a single 26 f progressAt swing from 0.999 to 0, with no hold (Beat11:83-85). Stills f162 (edge-on, passing through), f171 (nearly shut) and f177 confirm it. The cover is drawn from frame 0, so there is no pop.
- ✅ Safe area: caption pills end at x ≈ 925. Typed text in Beats 7-11 is at x ≤ 873 and y ≥ 154. Beat 11 slip text after pull-back is 33.6 px effective (≥32). Exhibit labels use the existing Print label size. Skyline built-in tag is off (labels={false}). No red MarkerCircle on a built-in ring (the hut has none).
- ✅ Beat 6 tag reads "WTTW · ABOUT 11 PM", 42 px, slip right edge 620, clear of the small print (still ep08-beat06-f150 confirms).
- ✅ Content: no Max Headroom likeness or catchphrases. Blank silhouette only; no lewd content; no Doctor Who imagery (VO and caption text only). No suspect named; theories are cards both stamped UNPROVEN, framed as questions. The memo names the FCC (not FBI). "STATUTE EXPIRED · 1992" matches the facts. "ABOUT 90 SECONDS" and "NO ONE ON DUTY" match the record. RED is used only for string, pins, stamps, marker notes and the caption keyword.
- ✅ `guides` default off (guides appear in stills only because the stills were rendered with them on).
- ✅ EndCard, ambient and SfxTrack are driven from timeline.json; untouched this task.

## Adjudication of implementer concerns
1. Extra "NO ONE ON DUTY" note + loop (B7) and pre-typed "STUDIO-TO-TRANSMITTER LINK" slip (B8): ACCEPT. Both restate brief facts ("no engineers on duty at the transmitter site"; "studio-to-transmitter microwave links"). They are not in the script table, but they are accurate, in-palette and clear of the caption pill. They reinforce the "doesn't add up" beat without making new claims.
2. "ABOUT 90 SECONDS": ACCEPT (matches "about 90 seconds"; avoids the unverified ≈ glyph). Memo text is accurate: "WGN-TV · WTTW" and "22 NOV 1987" are both in the facts. "IDENTIFIED:" followed by the stamp reads clearly. Theory lines: "THE CITY'S HACKER UNDERGROUND?" is fine. "SOMEONE WHO KNEW THE LINKS?" is acceptable as a question, but it is the most pointed line in the episode (see M3).
3. CASE OPEN drop begins about 5 f before the cover lands: ACCEPT per Ep06 precedent; impact lands at 1895, +3 after "mask" (see M1).
4. Red string over small exhibit images (B11 pull-back): ACCEPT. The string only crosses the dish image; nothing is stacked on a ring or mark, and it reads as an intentional case-board string.
5. Placeholder.tsx deleted: ACCEPT, no users remain.

## Critical
None.

## Important
None.

## Minor
- M1. Beat11Unknown.tsx:95 (`stampP = progressAt(f, stamp - 7, 12)`). The CASE OPEN ghost becomes visible about 1888-1889 (still ep08-beat11-f171 shows it at roughly 40% opacity), i.e. while "mask" is still being spoken (VO ends 1892). Impact is correct (1895) and this matches Ep06, so it is not a rule violation. Optional polish: delay the fade-in by 3 f (`stamp - 4, 9`) or keep the drop but start opacity at 0 until about 173, so nothing reads before the phrase ends.
- M2. docs/screenshots/ep08-beat06-f198.png is stale: it still shows the old "WTTW · 11 PM" tag (rendered before the fix). The source and ep08-beat06-f150.png are correct. Re-render or delete f198 so reviewers are not misled.
- M3. Beat10Theories.tsx:8 line "SOMEONE WHO KNEW THE LINKS?". Even-handed, but it is a bit more specific than the VO ("a station insider"). Optional safer wording: "SOMEONE WITH INSIDE ACCESS?" Not required.
- M4. Beat09Investigation.tsx:33 stamp is positioned x=410 inside a memo whose right edge is 920. Clear of 950 by a wide margin, so no issue today, but the comment "stamp's drop stays clear of x 930" is looser than the 950 rule. Cosmetic comment only.
