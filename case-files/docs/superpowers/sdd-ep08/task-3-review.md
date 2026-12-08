# Task 3 review: Ep08 composition + scenes 1-6

## Spec compliance: PASS

- Structure: Ep08.tsx, timeline.ts, Beat01-06, parts/ present; placeholders for 7-11; all files well under 240 lines (max 139). No cross-episode imports (grep clean).
- Root/package.json: only the Ep08 imports + Composition (defaultProps guides false) and "stills:ep08"; the Ep09/kit lines belong to others. Minimal, additive. Accepted (concern 2).
- Kit usage matches Ep06/07: AmbientTrack fade=10 (kit applies loopVolumeCurveBehavior="extend" internally, audio.tsx:58), SfxTrack with sectionEnd cap and SFX_LEN incl. ep08 crtoff/buzz/tvstatic, EndCard receives durationInFrames, `guides` defaults false, all cues read from timeline.json via sfxLocal.
- Every beat uses DeskStage (default push 3.5% + drift; beat 1 SLOW_CAMERA). Slip right edges (max 910) stay < 950 at full push (~933 incl. sway).
- Content rules: no likeness. Figure is a plain head-and-shoulders silhouette over vertical stripes, no face/mask/glasses/hair. Name appears only in plain caption text (beat 4 chunk 2), never keyword. No Doctor Who imagery (snow only). No suspects, no lewd content, no catchphrases, no broadcast quotes.
- Accuracy: "SIGNAL CUT · UNDER 30 SEC" = under half a minute, no exact figure: compliant. Caption "in under half a minute" correct. WGN named correctly, 9:14 PM matches VO. FCC not mentioned yet (beat 9). "WTTW · 11 PM": see Minor 1.
- Stamp cue: UNSOLVED at cue 213, phrase end 211 (+2), 10 f dwell. Verified in f216/f222 stills: stamp inside folder, x clear of 950, no overlap of pill.
- Visual-on-audio: beat 3 black at local 115-119 (global 501-505) vs crtoff 502 / "went black" segment starts 102: correct. Beat 4 silhouette fades 28-54 (global 557-583), after the black and before the buzz (745, beat 5 local 46, on "only a buzz", segment start 45). Beat 5 flip 100-114 on "cut it off". Beat 6 pin 51 on "struck again", WTTW slip 87 on "W T T W". All consistent with lines.json/timeline.json.
- Safe area / sizes: caption pills end <= 950 and y <= 1498 in all stills; typed tags 44-46 px; built-in "TV ANTENNAS" tag (42 px, x ~120-430, y ~570) passes; no red MarkerCircle on any built-in ring; only red items are pins/string/keyword/stamp.
- Stills viewed: beat01 f216, beat02, beat03 f140, beat04 f120, beat05 f150, beat06 f198. Look matches Ep1-7 (folder, exhibit labels, pen, coffee rings).

## Critical
None.

## Important
None.

## Minor
1. Beat 6 tag "WTTW · 11 PM" (src/episodes/ep08/scenes/Beat06StrikesAgain.tsx:35). Script-mandated text, and 11 PM is an hour-level rounding of the sourced 11:10-11:20, so I judge it compliant, but it reads slightly more exact than the VO's "about two hours later". Optional hedge: "WTTW · ABOUT 11 PM" (18 chars at 46 px ~ 465 px; widen TAG.w 400 -> 560, which still fits left of the small print at x 650). Controller call whether to deviate from the script table.
2. Beat 4 extra slip "MASKED FIGURE · ON AIR" (Beat04Figure.tsx:50-56, TAG line 10). Adjudication: acceptable. It is not in the script table, but it gives the Task-2 paper cue at 72 (2.4 s, start of "dressed as Max Headroom") something to move, is plain text, repeats the keyword rather than describing behaviour, and contains no likeness or name. Keep. If the controller prefers strict script fidelity, delete lines for `paper2/tagIn/t/Sheet` and the cue plays unmatched (the Task 2 comment already mislabels it). Note it is pre-typed (caret off) while every other slip types; fine.
3. Beat 2 WGN slip timing (Beat02Chicago.tsx:19, tw2 = 114 = 3.8 s). The segment 2.19-5.18 s means "W G N T V" is roughly 4.1-5.2 s, so the slip starts typing ~0.3-0.4 s before the station name is spoken (comment says "on W G N T V"). Cue comes from Task 2's timeline, not this task; if retimed in timeline.json the scene follows automatically. Optional.
4. Placeholder 7 says "ABOUT 90 SECONDS" (Ep08.tsx:21). Fine for a placeholder; Task 4's real tag should be "≈90 SECONDS" per script but needs a glyph check in Special Elite (fall back to "ABOUT 90 SEC" / "~90 SECONDS"). Never exact; ok.
5. Beat 3 "black" is slate-dark (INK/SLATE tones), not pure black, with a faint dying line in the stills at f140. Within palette rules and reads as a dead tube against the lit f110 frame; no change needed unless the controller wants a harder cut.
6. Report lists Beat 2 "TV ANTENNAS" built-in tag staying on; it passes. Reminder for any small reuse of ChicagoTowers: pass labels={false} (Task 4 beat 8 skyline reuse, if any).

## Adjudication of implementer concerns
1. Extra beat-4 slip: accept (Minor 2).
2. Root edit approach: accept; diff is additive and asserted, others' lines intact.
3. "ABOUT 90 SECONDS": accept for placeholder (Minor 4).
4. "WTTW · 11 PM": accept; optional hedge (Minor 1).
