# Ep09 Task 3 review: composition + scenes 1-6

Verdict: **Spec ❌ (one Important caption defect; everything else passes).** Counts: Critical 0, Important 1, Minor 4.

## Spec checklist
- ✅ Ep09 registered in Root (`guides` default false); `stills:ep09` is the only package.json line this task adds (`still:kit10`, `stills:ep10`, `render:ep07` come from other agents).
- ✅ Total 2063 frames (cap 2070). EndCard gets `durationInFrames` and sting at an absolute-relative frame. SfxTrack gets `lengthOf` and `sectionEnd` (caps).
- ✅ AmbientTrack uses `loopVolumeCurveBehavior="extend"` (kit); fade 10.
- ✅ No cross-episode or cross-scene imports (beats import only `parts/`, kit and `../timeline`). All files are at most 166 lines.
- ✅ Drift and push-in on every beat (DeskStage; hook uses SLOW_CAMERA). Print drift carries across cuts.
- ✅ Courtyard bed continuity (ruling): `mergeBeds()` (timeline.ts:743-754) merges the 0-222, 222-378 and 378-534 entries (same file, volume, loop, back to back) into one 0-534 bed. Ep09.tsx:157 passes `AMBIENT` to a single `AmbientTrack`. It plays as one Sequence, so there is no restart or fade dip at 222/378. The bed fades in and out only at 0 and 534. The beat 7 (951) and beat 9 (1310) beds correctly stay separate (not contiguous). The roomtone is a different file, so it is untouched. Merging in code leaves timeline.json unchanged, which is clean. **Concern (4) accepted.**
- ✅ Beat 3 brackets: the letter print is fully visible by f24. Brackets draw at 88/101/115/128, 11 f each, one at a time. Each K tag pops only after its bracket completes (`p >= 1`). Confirmed in the f30 (texture, no brackets), f96 (first drawing) and f150 (all four) stills.
- ✅ Stamp cues. UNSOLVED impact at 212 (progressAt(205, 12) puts impact at 0.6 = 212), phrase end 210, so +2. SOLVED impacts at 762/764/766 per the binding ruling (phrase end 761), dwell 10 f. dropScale 1.3 on all. Stamp x edges are under about 915 (UNSOLVED about 830). I rendered global frame 775 (beat 5 last frame): all three SOLVED settled and legible. The 912-ish right edge leaves at least 20 px to 950.
- ✅ Safe area. Series line y=200, title right edge about 843, caption pills end at or below y 1490 and end by x 950. Slip and tag type is 32-44 px. K tags are 40 px at a 1:1 image area. Exhibit labels are 34 px. Built-ins are off (`bands={0}`, `labels={false}`).
- ✅ No red MarkerCircle on a built-in ring. The letter art is seeded random letters (not the ciphertext, no tableau). Sanborn is a typed name only. The CIA expert is unnamed. No plaintext is quoted, no solver or buyer is named. "Never publicly cracked" for K4 is stated correctly in VO.
- ❌ Captions: chunking in beat 1 (see I1).

## Implementer concerns
1. **Beat 6 letterbox prints: accept.** The prints are 860x500 (not "small"), stacked, and they cover the beat 5 desk and slips. This is a legitimate "bring new exhibits over the old" motion, each print holds one clear silhouette (spade; door plus candle), and nothing safe-area-related breaks (f170 still). Two small tiled prints would be about 400 px wide and weaker on a phone screen. See M2/M3 for small polish only.
2. **Custom red brackets and K tags: accept.** Built-ins are turned off, so there is no stacking, and the tags are at least 32 px effective. Brackets are pure red strokes. Fine.
3. **Provisional keywords for 7-11: accept** as placeholders, but see I1/M1 about beat 11 chunking (Task 4 must fix it).
4. **Bed merge: accept** (see above).

## Important
**I1. Beat 1 caption chunking inverts the claim.** `timeline.ts:823` splits segment 2 into the chunks `["One part has never", "been [publicly cracked]."]`. Each string in a group is its own pill, so the second pill reads only "BEEN PUBLICLY CRACKED." with PUBLICLY CRACKED in red (confirmed in `ep09-beat01-f216.png`). The pill remains on screen through the end of the beat and, with the 10 f dwell, is the last thing the viewer reads, directly under the UNSOLVED stamp. Read alone it states the opposite of the true claim.
Fix (timeline.ts:823), keep "never" in the same pill as the verb and move the red onto it:
`1: [["At CIA headquarters stands", "a sculpture covered in code."], ["One part has", "[never] been publicly cracked."]]`
The second pill is "NEVER BEEN PUBLICLY CRACKED." (28 characters; the pill wraps to two lines like "HIDING FOUR / SECRET MESSAGES." in beat 3, and stays under x 950). If it does not wrap, use `["One part has never been", "[publicly cracked]."]`, but that still leaves "PUBLICLY CRACKED." alone, so the [never] version is preferred. Update the Beat01Hook doc comment that says the keyword is "publicly cracked", and the `Caption keyword` note, to NEVER. Re-run the f216 still. Other beats 1-6 checked: no false or inverted pill ("CODE BREAKERS HAD CRACKED" is true; "SOMETHING BURIED NEARBY." and "OF KING TUT'S TOMB." are fine). Heads up for Task 4: beat 11's last pill `["publicly cracked it."]` has the same flaw ("PUBLICLY CRACKED IT." alone); fix by chunking `["Somebody knows what K4 says."], ["But [no one] has ever publicly cracked it."]` (wraps to two lines), or `["But no one has ever"] ["publicly cracked it."]` with the red on NO ONE kept in the first pill and "EVER" in the second. Beat 10's "WITHOUT CRACKING THE CODE." is acceptable.

## Minor
- **M1.** `Beat01Hook.tsx` header comment and report keyword list (PUBLICLY CRACKED) go stale after I1; update.
- **M2.** `Beat06Messages.tsx:425`: the K3 tag (y 884-976, x 440-910) sits across the lintel and the top of the door, cutting the door's top ovals (visible in f170). Move it to the upper-right brick wall: y about 872 lower-right is also clear if shifted to x 600, or move it to the lower right of the print (x 560, y 1220), which is clear of the door and candle. Cosmetic.
- **M3.** Beat 6: slivers of the beat 5 slips and red stamp edges peek out below and left of the tomb print (f170, x about 70-120, y about 1340-1365). Nudge the tomb print down about 12 px or widen it slightly so the edge is clean. Cosmetic.
- **M4.** Review stills `ep09-beat05-f112.png` and `f127.png` show the K3 SOLVED faint and K1/K2 already settled at f112, which does not match the code (K3 settles by f123). They look stale or mis-rendered. My own render of global frame 775 (beat 5, f127) shows all three settled and correct, so the code is fine. Re-render those two stills before they are used as evidence.

## Notes (no action)
- Beat 5 third SOLVED is +5 from phrase end (cue 766), by the binding ruling; the report's explanation is reasonable.
- Captions vanish about 4 frames before the beat cut (hold 8 after voEnd, then the next beat's chunk); no issue.
