# Task 4 review: Ep01 beats 7-11

Spec verdict: PASS (✅), with one pending item the controller already owns (CASE OPEN cue move).
Quality verdict: Approved with minor notes. 0 Critical, 0 Important, 5 Minor.

## Spec checks

- Script and visuals: beats 7-11 match the brief's table (log card, LAST ENTRY, 9 DAYS marker, red string, fumes, pump, waterspout, held sea with a red "?", folder close). The three added labels ("EXHIBIT B", "EXHIBIT C · NO TRACE", "SHIP'S LOG · MARY CELESTE") are record-safe and are not legends.
- Accuracy and hedging: captions read "Some think fumes...", "Others point to...", "Or a sudden waterspout". Every theory card is titled THEORY n and stamped UNPROVEN (Beat08Fumes.tsx:137, Beat09Pump.tsx:181 and :197). Nothing claims the case is solved. No half-eaten meals or warm tea. The log card facts (25 NOV 1872, 8 A.M., 6 miles off Santa Maria) match the brief. Beat 11 has no theory labels, only unlabeled exhibits.
- Caption sync: chunks come from VO_SEGMENTS (timeline.ts:80-93, CAPTION_CHUNKS at :99-110). The viewed stills show the keyword pills matching the spoken words: NINE DAYS at b7 f62, "INTO THE LIFEBOAT." at b8 f192, and WATERSPOUT at b9 f163. No pill passes x 925. Beat 10 has no pill at f97 because the VO ends at f60, which is intended.
- SFX alignment (absolute cues, all via sfxLocal / sfxLocalAll from timeline.json):
  - b7: typewriter 0, stamp 30, pin 74. The stamp impact is at progress 0.6 of a 12-frame ramp starting at stamp-7, so it lands on the cue. The pin press is at pin-3 to pin+2 and the string completes at pin.
  - b8: paper 0, typewriter 9, stamp 166. All three are used.
  - b9: paper 0 and 105, stamp 87 and 144. Each card is cued from its own entries.
  - b10: no cues, and the scene has none.
  - b11: pin 6, folder 69, stamp 90. The cover lands near f78 (swingStart = 69-26+9 = 52, 26 frames), about 9 frames into the 15-frame folder clip, i.e. the slap.
  - Pending (known to the controller): CASE OPEN impact at f90 falls mid "Mary Ce-", with the word ending near f105-108. The scene follows the cue, so moving the stamp cue to about 98-100 fixes it with no code change.
- Folder-swing staging: the cover is drawn from f0 at open 0.999 (folded off the left edge) and swings 1 to 0 over f52-78, so it never holds near 0.5. The f65 still shows a clean edge-on moment with no artifact, and the stamp starts at f83, after the cover is flat. The stills at f58-76 are consistent with the code. Pull-back (scale 1.10 to 0.84 over f0-44) and string-draw staging are good, and the lamp flicker is single (f100-108).
- Camera: beats 7-9 use the default push and drift. Beats 10 and 11 use SLOW_CAMERA (Beat10NeverFound.tsx:225, Beat11NoOneKnows.tsx:301).
- Constraints: all files are well under 350 lines (largest is Beat11 at 90). No scene imports another scene; imports are only kit, timeline and parts/DeskBase. There is no Math.random or Date.now in src/episodes/ep01, so it is deterministic per frame. RED appears only on stamps, string, pins, marker notes, the caption keyword and the theory-1 dotted arrow. The arrow is in the brief's own visual spec for beat 8.
- Safe area in the viewed stills: type is within y 154-1498 and x ≤ 950. Settled stamps end at about x 935 or less. The caption pills end at x ≤ 925.
- Regression check on the Ep01.tsx diff: only the placeholder import was replaced by five scene imports, SCENES entries 7-11 were swapped, and a stale comment was removed. Beats 1-6, the end card, the audio tracks and CAPTIONS are untouched. Nothing else in src/episodes/ep01 references makePlaceholder.

## Quality findings

Critical: none.

Important: none.

Minor:
1. Beat11NoOneKnows.tsx:325 (kit Stamp drop). The CASE OPEN stamp starts at 2x scale and overruns x 950 and the left edge at about f83-87 while its ink is still faint. Consequence: a brief transient safe-area breach. The same happens with the approved UNSOLVED stamp in beat 1, so it is low risk. A kit `drop` scale prop would fix it for later episodes.
2. Beat09Pump.tsx:197 and :181. The UNPROVEN stamps end at about x 935 when settled, and the cards end near x 948. Consequence: only about 15 px of margin to the 950 limit, which is a risk if the camera push, stamp size or text changes.
3. Beat09Pump.tsx:167-182. The filed theory-1 card is re-laid out at the lower slot at a different position from beat 8's card (Beat08Fumes.tsx:108). Consequence: a visible jump across the hard cut. It is harmless but not continuous. The filing is a reasonable fill for the dead zone.
4. Beat10NeverFound.tsx:231. The 64 px "?" is static from f0, so the beat's one reveal has no moment. Consequence: it may be missed against the large dusk print. Drawing it on at "never found" (about f20) would help, at the cost of the "quiet and still" feel.
5. src/episodes/ep01/scenes/parts/Placeholder.tsx is now unused dead code. Consequence: none at runtime; it is clutter to delete later.

Notes (not findings): in beat 11 the fumes barrel appears as a small exhibit on the string with no label and no stamp. It reads as "one of the exhibits", not a claim. Beat 11 relies on the caption alone for "no one knows", which meets the spec.
