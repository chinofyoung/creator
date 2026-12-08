# Task 4 review: Ep04 scenes 7-11 and timing fixes

Spec verdict: FAIL, on one point only. The beat 10 second UNPROVEN stamp breaks the stamp cue rule.
Quality: 0 Critical, 1 Important, 5 Minor.

## Spec check
- Timing list from the Task 3 review:
  - CASE OPEN moved to 1707 (voStart 1536 + 171). The VO ends at 5.654 s, which is local 170. The stamp lands one frame after the end and finishes at 1725, before the end card at 1750. OK.
  - Storm beds 8 and 9 merged into one bed (1061, +239). OK.
  - Beat 7 pin moved to local 99. OK.
  - Beat 8 tag stays at local 39 and now slides in at 30 and types with the cue. The string draws from local 90 ("heavy box") and the pin lands at 124. Plausible against the envelope.
  - Beat 6 clock and the second typewriter cue are moved. Beat 3 is capped by endFrame 498. OK.
- SLOW_CAMERA is on beats 10 (Beat10Theories.tsx:255) and 11 (Beat11StillShines.tsx:349). OK.
- Folder close:
  - The cover is pre-drawn at 0.999 and swings straight from f103 to f129, a linear run with no hold.
  - It lands with the folder clip at local 120, and the stamp comes after at 171. OK.
  - Stills f108, f114, f120 and f126 show no pause near open 0.5.
- Safe area:
  - Caption pills end at x<=935 in the stills.
  - Slips end at x<=840 and theory titles at about x 765.
  - UNPROVEN at peak drop reaches x ~915. CASE OPEN reaches ~903. Both are at least 20 px clear of 950.
- Palette: noir inks only, and RED only on pins, string, stamps, the marker and the caption keyword.
- Keepers are typed names only. No figures, no fake log entries, no meals, no chair, no clock time typed.
- Theories are labelled "THEORY 1/2" with "OFFICIAL REPORT" and "OTHERS SUGGEST", so they are presented as theories.
- Captions are generated from lines.json and the stills show script-matching chunks.
- Red rings: beat 8 has a red pin and string on the crevice, but no red MarkerCircle on the built-in dashed ring. OK. Beat 7's marker circle is on the coat, which has no built-in ring. OK.
- No scene imports another scene, and no episode imports another. AmbientTrack is unchanged (extend). SFX overruns are handled by the sectionEnd caps.
- Oilskin clue: it lands in beat 7. The slip "OILSKINS GONE: 2 / LEFT ON HOOK: 1", the circle and the "?" all hit on "hanging".

## Important
1. episodes/ep04-flannan-isles/scripts/build_timeline.py:571 (`s('stamp', v(10, 7.0))`, local 210, abs 1510).
   - The VO runs to 7.593 s (local 228), so the stamp lands about 0.6 s before the VO ends.
   - It punctuates "trying to save him", but it lands during "...others were lost" and before "trying to save him" is spoken.
   - This breaks the stamp cue rule from Ep01-03.
   - Beat 10 is 236 frames long, so a stamp at about 229 would leave 7 frames inside the beat. The visual settles at s+5 = 234, but the 18-frame clip would run past the cut.
   - Fix: give beat 10 an extra hold, e.g. `eg[10] = 0.3` in `main`, and set the stamp to `vo_end(10) + 1`. The SfxTrack cap already fades any overrun.

## Minor
1. build_timeline.py:569 (`s('stamp', v(10, 3.0))`, local 90). The first sentence ends at 3.19 s (local 96, silencedetect -30 dB), so the stamp lands 6 frames inside "away". Move it to `v(10, 3.2)`, about local 97. Consequence: the stamp reads as slightly early, but it falls in the pause that follows, so it is not strictly mid-sentence.
2. Beat08WestLanding.tsx:187. The string crosses the "W" of "EXHIBIT F · WEST LANDING" (visible in f160). The label stays legible. Consequence: a small clutter. Route it with a different `sag`, or shift COAT_PR.x, to clear the label.
3. Beat11StillShines.tsx:359. The roster names are 32 px in folder coords, so about 27 px on screen at the 0.84 pull-back. Consequence: below the 32 px exhibit-label minimum on screen. This matches the Ep03 FAILED card precedent and is the briefly held pull-back frame, so it is acceptable.
4. Beat10Theories.tsx:263. "OFFICIAL REPORT" and "OTHERS SUGGEST" are the implementer's own wording. They are accurate and help hedge the theories, and they are not typed in the script table. Consequence: small drift from the script's "title only" cards. Keep them.
5. src/episodes/ep04/scenes/parts/Placeholder.tsx is now unused. Consequence: dead code. Delete it in the wrap-up task.

The "hanging" (local 99) and "high" (local 124) placements follow the loudness envelope. They are within about 3 frames of the words and are acceptable; I did not re-measure them.
