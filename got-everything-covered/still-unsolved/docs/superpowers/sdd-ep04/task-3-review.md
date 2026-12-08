# Task 3 review: Ep04 composition and scenes 1-6

Spec verdict: PASS.
Quality: 0 Critical, 0 Important, 5 Minor.

## Spec check
- Absolute SFX: every cue comes from timeline.json through sfxLocal/sfxLocalAll. OK.
- AmbientTrack: the kit uses loopVolumeCurveBehavior="extend" (src/kit/audio.tsx:58). Ep04.tsx:100 passes the beds with fade=10. OK.
- Overruns: SfxTrack is given SFX_LEN and sectionEnd, so overruns are capped and faded. The beat 3 typewriter ends exactly on the cut (457+45=502). OK.
- File size: the largest file is 138 lines (timeline.ts). No scene imports a scene, and nothing in ep04 imports another episode (grep clean).
- Camera: every beat runs through DeskStage, with SLOW_CAMERA on beat 1. OK.
- Safe area: in the stills, all type is inside y 154-1498 and x<=950.
  - Caption pills end at x<=935.
  - "11 DAYS" ends at about x 900.
  - The UNSOLVED stamp is at about x 835 at rest and about x 850 at f140 (mid-drop), well clear of 950.
- Guides: Root defaultProps has guides=false. The cyan lines are stills-only.
- Palette and accent: noir inks only, RED only on pins, the stamp, the caption keyword and the card rules.
- Keepers: shown only as typed names. No figures.
- Banned content: none. There are no fake log entries and no "untouched meals". The chair is upright. No clock time is captioned.
- Red rings: there is no red MarkerCircle on the map's dashed ring.
- Captions: the chunks are checked against the script by timeCaptionChunks. The script table text matches.
- Oilskin detail: it is beat 7, which is a placeholder. Out of scope for this task.

## Minor findings
1. src/episodes/ep04/scenes/Beat04LightOut.tsx:30. The tag types two lines, "15 DEC 1900 / LIGHT NOT LIT". The script table has a single line, "15 DEC 1900 · LIGHT NOT LIT". The exhibit label above it also says "15 DEC". The meaning is intact. Consequence: a small deviation from the script table, and the date appears twice.
2. src/episodes/ep04/scenes/Beat02Flannan.tsx:228-232 and the HebridesMap built-in tag. "EILEAN MÒR" shows on the map and again in the typed note. The brief asks for the note, so this is deliberate. Consequence: a mild redundancy. Dropping the map's own labels with labels={false} would fix it.
3. Beat02Flannan.tsx:226 and Beat03Keepers.tsx:283-286, plus Beats 4-6. Content does not carry across cuts. Beat 2's storm print and note slip vanish at the beat 3 cut. Beats 4-6 each start on a bare folder with the print sliding in over about 24 frames. Consequence: a brief empty-folder flash at each cut. This is acceptable, because Ep03 uses the same pattern.
4. Sheet edges extend past x 950 even though no type does. The beat 5 slip is at about x 960, the beat 4 tag at about x 952 and the beat 3 card at about x 975. Consequence: none under the rule, which covers type only. A watch item if the rule is ever read more strictly.
5. Beat01Hook.tsx:173. The stamp's dropScale is 1.3 instead of 2. This is the right trade for the x<=950 rule, but the thud reads softer. Consequence: a slight loss of punch compared with Ep01-03.

## Task 4 timing list
Known items, confirmed:
- Move the CASE OPEN stamp (1704, before the VO end at about 1706).
- Merge the beat 8 and beat 9 storm beds (1061-1300). The two separate loops with 10-frame fades cause a dip at 1235.
- Retime the beat 7 pin (984). It is about 0.6 s early for "hanging".

Additional items:
- Beat 8: the typewriter at 1100 (local 39) lands on "railings were bent", but the tag reads "WEST LANDING · 110 FT UP". The pin/string at 1142 (local 81) comes before "a heavy box... from high on the cliff", which starts at about local 81-100. Check that the tag and string land on those words.
- Beat 6 (from the report): "CLOCK: STOPPED" finishes about 3 frames before the spoken phrase. It is acceptable. The clock SFX starts at local 27, during "empty". Check that the ticks stop on "stopped" (about local 75).
- Beat 3: the last typewriter clip runs right up to the cut. Cap it if the beat 3 timing moves.
