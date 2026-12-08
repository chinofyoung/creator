# Task 4 review: Ep10 scenes 7-11

Reviewed: diff package, implementer report, 23 stills (beats 7-11), timeline.json, audio-report.md, VO_SEGMENTS in timeline.ts. Extra check: ran `ffmpeg silencedetect` (-28 dB, d=0.03) on public/ep10/vo/08.wav and 11.wav to test the word-cue estimates. Nothing else re-run. (Note: the pink/purple tint on the stills is the SafeAreaGuide overlay, not the render.)

## 1. Spec compliance

| Requirement | Result |
|---|---|
| Palette `ink` only (no hex/rgb literals in the new files; halo filter uses `ink.paper`) | ✅ |
| Stink as outlined wavy khaki/mustard ribbons; paired with a human reaction in the same shot (b7 coughing MPs, b8 pinching gent, b11 pinching gent) | ✅ |
| MPs in frock coats + top hats | ✅ |
| Type: Oswald tags/captions (InkedStamp + bodyFont); no Anton title needed in 7-11 | ✅ |
| Safe area: all text/tags y 160-1340, x <= 860 (beat 10 name ribbon x to 840, tag to ~880; stills confirm). Only art intrudes (hat tops, skyline spire, sunburst, frame edge at x~1000) | ✅ |
| No "Why Does That Happen?", no GoAbroad, no host | ✅ (grep clean) |
| No excrement; disease once, in beat 8, tags + glass only (comma "germs" are abstract specks) | ✅ |
| Facts: "some even talked about" (caption verbatim), miasma vs dirty water, "in just weeks", Bazalgette, "over a thousand miles", still in use | ✅ |
| SFX at absolute frames: gavel 1206 = b9 local 75, stamp 1215 = local 84 (scene reads `sfxLocal`, gavel visibly down on f76, APPROVED visible by f120); dig 1338 = b10 local 58; pop 1549 = b11 local 109. No hardcoded drift: all via `sfxLocal` | ✅ |
| Per-entry volume honoured, overruns capped with fade | ✅ (Ep10.tsx unchanged apart from imports; CAPPED covers pour/bubble/cough only, and gavel/dig/pop/stamps verified to end inside their beats) |
| Files < ~350 lines, parts/ split (max 208) | ✅ |
| No scene imports another scene (imports are kit, ep01 Backdrop, ep05 InkedStamp, parts/*) | ✅ |
| <= 66 s | ✅ 1710 f = 57.0 s |
| Placeholder.tsx removed, no kit files touched | ✅ |

**Spec verdict: PASS (all ✅).**

## 2. Review-focus assessment

- **Final "really bad smell" button lands: mostly yes, but the pop is early (see I1).** The staging is right: one small khaki/mustard ribbon rises off a grate with a puff base (no pointed root), squashes, POPs with a burst and jolt, and four frames later the beat-1 gentleman drops his hand and smiles (relief + hop + sparkle ticks, held about 2 s). The halo cut-out solves the navy-on-navy problem well. Weakness: the ribbon plus burst is small against a busy skyline (the Gherkin sits directly behind it), so the pop is a gentle laugh, not a big one.
- **Payoff sewer cross-section: impressive enough.** Beat 10 f150 is the strongest frame of the task: sunburst, big brick egg main with workers, branching tunnels with flow chevrons, "1,000+ MILES" plate, proud Bazalgette on the street. The circular dig reveal with flying clods (f90) reads as a "cut-away" moment and is correctly triggered on the dig sfx. The 2.2x zoom-in then pull-back works (Bazalgette is not cut off in f45).
- **Caption sync:** captions come from the kit via VO_SEGMENTS (unchanged). Scene cues for beats 7, 9, 10 are sound. Beat 8 cue is about 0.23 s early (M1); beat 11 pop is early (I1).

## 3. Quality findings

### Critical
None.

### Important

**I1. Beat 11 pop lands before "smell", not on it.** `Beat11StillWork.tsx:33` (cue comes from timeline.json sfx `atFrame` 1549 = local 109 = 3.63 s into the VO). My silencedetect pass on 11.wav shows the second phrase's word gaps at 3.47-3.64 s (0.17 s) and 3.90-3.95 / 4.11-4.17 s, with speech ending at 4.58 s. That places "bad" starting at about 3.64 s and "smell" starting at about 3.95-4.17 s (a 0.4-0.6 s word that ends the clip). So the pop (and relief at +4 = 3.77 s) fire on "bad", roughly 10-17 frames (0.3-0.5 s) before "smell" begins. The audio report claims the pop is "on smell" but admits word onsets are estimates within 0.1-0.15 s; this is outside that margin. This is the episode's punchline, and the gag works best if the pop is the word "smell" (or immediately after). Consequence: the gentleman relaxes before the punchline word is said. Fix: move the pop sfx `atFrame` in timeline.json to about 1558-1562 (local 118-122) after confirming with a tighter silencedetect or by listening; the scene already follows `sfxLocal`, so nothing else changes. The `rise` ramp ends at `popAt - 14` and will shift with it. Note: if the Task 2 audio verification is treated as frozen, this needs the controller's call, since it changes a Task 2 artifact. Confidence: medium-high (estimated from energy gaps, not listened to).

### Minor

**M1. Beat 8 "DIRTY WATER" stamp about 0.23 s early.** `Beat08Disease.tsx:34`. The syllable estimate (5/9, minus 4) gives local 137 (4.57 s). silencedetect on 08.wav gives "was the" 4.48-4.68 s, "dirty" onset about 4.81 s, "water" about 5.25 s. So the stamp thumps during "the", and the ring (dirtyAt+8 = 145) coincides with "dirty". Fix: replace the estimate with a measured value, `real + 42` (local 144), or `segLocal(8,1) + Math.round(1.40 * 30)`. Reads fine as anticipation, so this is not blocking; it answers the implementer's concern 3. Tags are silent (no sfx in 7-8), so the visual stamp is the only cue and its timing is more noticeable.

**M2. Beat 11 sewer main hides behind the caption box** (`Beat11StillWork.tsx:13`, `STREET = 660`, plus the 1.28x push-in at line 42). At the pop frames the egg main's lower half and workers sit behind the caption, so the beat-10 payoff image is half hidden when the final shot lands. Tunnels still read from the top half, and the main is secondary to the gag, so it is not a blocker. Cheap fix if wanted: raise STREET to about 560-600 or cap the push at about 1.15. This answers concern 1: acceptable as is.

**M3. Beat 10 sunburst framing: acceptable, no change needed.** The sunburst shows round the section at the sides and below y about 1500, but the area below y 1498 and right of x 950 is covered by platform UI anyway, so the framed-poster look is what viewers see. The pull-back reveal inside the frame is the strong part. Concern 2: not an issue. Nit: in the zoomed f45 still, a hard horizontal navy line (the section frame top) cuts across behind Bazalgette's chest at y about 790 and runs off to the right edge; harmless but slightly odd.

**M4. Beat 10 name ribbon fade-out is low contrast mid-fade** (`Beat10Bazalgette.tsx:38`, `nameOut` ramp over local 38-50). At f45 the ribbon is about 50% transparent over the sunburst and the paper-colour text washes out. It lasts 12 frames while the caption is also on screen, so it is a very brief ugliness. Optional: fade faster, or slide it out instead of fading.

**M5. Beat 7 "LONDON" label is crossed by the Thames stroke** (`parts/Props.tsx:67`, label at `cx-60, cy+98`). The river's outline passes through the left letters ("L", "O"), so the label is slightly cluttered. Legible, and the map is on screen for only about 3.5 s. Also, the beat-7 stink trio (`Beat07Move.tsx:51`) has pointed roots at the floor line without a puff base (beat 8 uses `puffs`). The Task 3 rule was about water, and the floor reads fine here, but adding `puffs` would be consistent.

**M6. Beat 9 gavel is small and tucked at the right edge** (`Beat09Approved.tsx` line with `<Gavel x={830}`). It spans about x 730-960 and is about 150 px tall, so the gavel-bang sync (the sound is on local 75) is visually the least prominent hit of the beat; the APPROVED stamp carries it. Optional: scale 1.2 to about 1.6 and move to x about 780, or add a screen jolt at gavelAt (only the stamp jolts now).

**M7. Beat 8 final composition is busy.** After the cut, the crossed-out "BAD AIR?" stays stacked above the circled "DIRTY WATER", and the scribble ring's bottom touches the glass rim (about y 680). It reads correctly (crossed out, circled, then the glass) and is intentional continuity; the ring/glass touch is the only nit.

**M8. Beat 11 pop burst is modest.** The burst (size 2: ticks + three puffs, 14 frames) works but lacks a flash or a bigger shape. Optional punch-up: a brief paper flash (2-3 frames), larger ticks, or a mustard starburst behind. This is the "button lands" criterion's soft spot, in addition to I1; the combination of I1 and M8 is why the button is good, not great.

## 4. Implementer concerns, answered

1. Beat 11 sewer behind caption box: acceptable, see M2 (optional raise).
2. Beat 10 sunburst framing: fine, see M3. The out-of-frame sunburst is hidden under platform UI.
3. Beat 8 tag timing estimate: measured, it is about 7 frames early, see M1 (fix to local 144).
4. Silent tags in beats 7-8: consistent with timeline.json and Task 2 notes; the plan gave no sfx for those beats, so this is by spec. If the controller wants a stamp sound on the b8 "BAD AIR?"/"DIRTY WATER" tags, a `stamp` entry at the corrected cue frames (b8 start 952 + 2 and + 144) is a one-line timeline change and ep01's stamp is already in public. Optional, not a defect.

## 5. Counts and verdicts

- Spec verdict: PASS
- Quality verdict: APPROVED WITH FIXES (one cue to retime, rest optional polish)
- Critical 0, Important 1, Minor 8
