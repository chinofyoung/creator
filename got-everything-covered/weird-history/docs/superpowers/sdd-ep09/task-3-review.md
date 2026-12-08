# Task 3 review: Ep09 composition and scenes 1-6

Reviewer scope: brief, report, review package, the rendered stills (final beat stills, plus f-stills viewed where final), `timeline.json`, jungle.wav tail check. No source edited, no tests re-run.

## Verdicts
- **Spec: PASS** (all items below are met; two small notes)
- **Quality: APPROVED**
- **Counts: Critical 0 / Important 0 / Minor 7**

## 1. Spec compliance

| Requirement | Status | Evidence |
|---|---|---|
| Files: `Ep09.tsx`, `timeline.ts`, `scenes/Beat01..06`, `scenes/parts/` | ✅ | Package; 703 lines in total, largest file 146 (all well under 350). |
| Root registration + `stills:ep09` | ✅ | `src/Root.tsx` diff, `package.json`. 1857 f at 30 fps = 61.9 s, inside 55-62 s. |
| Placeholders 7-11 | ✅ | `Ep09.tsx:656-660`. |
| SFX at absolute frames from timeline.json | ✅ | `Ep09.tsx:745` flattens `beats[].sfx` and `endCard.sfx`, each via `Sequence from={atFrame}`. |
| Jungle ambience capped/lowered (~0.3), per-entry volume honoured | ✅ | `Ep09.tsx:668,697` (`s.volume ?? ...`). All four jungle entries carry 0.3. |
| Beat 8 rustle overrun capped and faded (controller note) | ✅ | `CAPPED=["rustle"]`, `Ep09.tsx:698-706`: length is `sectionEnd - atFrame` = 31 f, 10-f linear fade. The other clips were verified to end inside their beats. |
| Beats 7 and 11 silent apart from VO / end-card ding | ✅ | Both sfx arrays are empty; nothing added in code. |
| No scene imports another scene | ✅ | Scenes import only kit, `./parts/*`, `../timeline`, and Ep01 Backdrop / Ep05 InkedStamp (parts files, existing cross-episode precedent). |
| Palette `ink` only | ✅ | Every colour is `ink.*`. Stills show only palette tones (the pink / dark-red overlay is `SafeAreaGuide`, not content). |
| Anton titles, Oswald captions/tags | ✅ | `Tag` and `YearCalendar` use `bodyFont` / `titleFont`; the hook uses the kit `TitleCard`. |
| Safe area (no type at y<154, y>1498, x>950) | ✅ | Beat 2 stamp, beat 3 stamp, "TRICK?" (x ≤ 890), calendar (x 275-675, y 282-600), newspaper (fades before x ≈ 850) are all inside. The hook TitleCard is the kit's standard geometry, as in Ep01-08. |
| No "Why Does That Happen?", GoAbroad, or host | ✅ | None in the diff. |
| Tone / no combat / rifle only carried | ✅ | Rifle shown slung/upright/grounded only (hook, beats 3, 4, 6). Never aimed. Face is stern but not caricatured; no gags. |
| Beat visuals vs script | ✅ | B1 title + sunburst + silhouette with rifle. B2 tag + map with Lubang ring + salute. B3 sealed orders, NEVER SURRENDER stamp, read, nod. B4 WAR ENDS paper flutters, he keeps watch. B5 leaflets, pick up, frown, crumple, TRICK? tag. B6 calendar 1946-1973, aging uniform, hut and fire. |
| Passage of time reads clearly | ✅ | Calendar (large Anton year, tear-off pages) plus uniform progression: crisp (beat 2), a patch at 1956 (`beat06-f80`), heavily patched and bleached to near-paper by 1973 (`beat06-f145`). |
| Caption sync to VO | ✅ | `VO_SEGMENTS` measured with silencedetect; segment counts equal phrase counts. Beat 3 stamp at local 39 against "never" at 1.225 s (f37) is tight. |
| Keep Ep1-8 working | ✅ with note | Typecheck clean; 7 of 8 stills md5-identical. Ep06 differs, see Minor 1. No kit file touched. |

Notes on spec:
- Beat 6 "his hair greys": at 1973 the visible hair at the ears reads pale and speckled, but under the helmet it is hard to tell hair from the ear-flap. The aging is carried mainly by the calendar and uniform. Acceptable, but see Minor 4.
- Ep08 files changed during the same window (Beat03/04/06 tweaks, new Beats 07-09 and parts). These are not part of Task 3 (the report says Ep08 was untouched by this task) and appear to come from a concurrent Ep08 task. Task 3's regression only re-renders Ep08 beat 1, so it gives no coverage of them. Not a Task 3 defect.

## 2. Findings

### Critical
None.

### Important
None.

### Minor

1. **Ep06 beat01 md5 differs from the reference, deterministically (8ee2f5c6 x2).** Report concern 1. Task 3 changed no kit or Ep06 file (the diff shows none), so the cause predates this task, most likely the Task 1 kit additions or a renderer/AA difference. Measured effect is max 2/255 on about 30 px. Consequence: the baseline hash is now stale, so future regression checks will keep flagging it. Recommendation: accept and re-baseline Ep06 beat01 (as was done for Ep03). If the controller wants proof, render Ep06 beat01 from the `snap/base3` snapshot and confirm the same hash.

2. `scenes/parts/Props.tsx` (flip timing) and `Beat06Decades.tsx:1072-1085`: the comment says the pages "accelerate", but `0.55t + 0.45t^2` has a rising derivative, so the gaps between tears widen from about 1.7 f to about 4 f per page. The visual is a fast burst that decelerates onto 1973, which actually lands softly; only the comment is wrong. Consequence: a future editor may "fix" the curve toward the wrong feel. Fix the comment, or invert the curve if a speed-up was really intended.

3. `Beat01Hook.tsx:804`: the hook rifle muzzle rises to about y 650 and touches the bottom of "2" in "29". See `ep09-beat01.png`: the barrel just kisses the glyph. Consequence: a small tangent that slightly muddies the title/silhouette separation. Tilting the rifle 3-5 degrees or lowering the muzzle by 15-20 px clears it. Also, the rifle is carried upright beside him rather than "shouldered" as the script says; it reads fine and is not aimed, so acceptable. Report concern 2: the custom slung coordinates are a reasonable kit-gap workaround, kept local to the scene.

4. `Beat06Decades.tsx:1105`: Onoda wears the helmet/cap with ear-flaps, so "hair greys" is barely legible. At `age=1` the uniform bleaches almost to paper tone, which reads as "faded", but a reviewer looking only for grey hair will not see it. Consequence: one of the three requested aging cues is weak. If the kit exposes a hair/flap tone, check it ramps; otherwise accept, since the calendar and patches already carry the passage of time.

5. `Beat05Leaflets.tsx:1044`: on catch (f84) the scene's hero leaflet disappears and the kit "read" pose substitutes its own sheet (brick seal dot instead of the leaflet's brick bar). Report concern 4. It is one frame of swap in a busy scene, so low risk. Matching the sheet would need a kit change, which is out of scope here.

6. `Ep09.tsx` audio: `jungle.wav` is exactly 4.0 s, so in beat 1 the bed stops at f120 of a 235-f beat, in beat 5 at f721, and in beat 6 at f895. That is dictated by the timeline and spec; the file's last 150 ms is about 4.4 dB lower than its first 100 ms, so there is a partial fade and no hard click is likely. Consequence: ambience drops out for the back half of beats 1, 5 and 6. This is a timeline/asset choice, not a code bug. Report concern 6 stands: the audio was verified by code, ffprobe and a clean WAV render but never listened to. A quick listen across the beat 8 to 9 seam (f1230-1300) is still advisable before final render.

7. Small stale artifacts: `ep09-beat01-f20.png` and `ep09-beat04-f70.png` (23:07) predate later geometry fixes (the f70 still shows the old ground line at y about 1440 and hidden feet). They are not the final look (see `ep09-beat04.png`), but they are misleading if reused as evidence. Delete or re-render. Also `package.json` gained `render:ep08`, which is outside the brief but harmless and consistent with the other episodes.

## 3. Views on the implementer's concerns

- **Kit-gap workarounds (stand + slung rifle in the hook; `shake` at phase 0 as the stern stand in beats 3 and 6; whole-figure 3 degree nod; hero leaflet swap).** Acceptable. Each is local to Ep09, documented in comments, avoids touching the shared kit (and so avoids a cross-episode regression), and the visual result is dignified and legible. The `shake` phase-0 trick is a little fragile if Task 1's kit changes the pose; it is worth a note in the Task 4 brief since beats 8-11 may reuse it. The nod reads as a small bow, which suits the tone.
- **Merged caption segments (beat 3, "His orders: / never surrender" as one segment; beat 6, "Then decades" breath merged).** Correct call. The kit requires segment count to equal phrase count or it falls back to spreading, which would drift. Beat 3 keeps the real pause as `ORDERS_PAUSE_END` for the scene cue, and the stamp lands on "never" (local 39 against 37). Beat 6's 0.22 s intra-phrase breath is imperceptible in captions. The "re-measure if VO regenerates" note in `timeline.ts` is the right safeguard.
- **Concerns 3 and 5** are covered under Minor 3 and 4 respectively.

## 4. Tone check (review focus 1, 5)
Dignified throughout: stern, upright Onoda, solid silhouette for the hook, no gags, no national shorthand beyond the period uniform and a Philippine map drawn neutrally. Beat 4: the newspaper floats high and fades, so he "never sees it" (he faces left toward it but looks level, a slight ambiguity, not a flaw). Beats 7-11 (sober beat 7, final salute and sword) are Task 4's and not assessable here.
