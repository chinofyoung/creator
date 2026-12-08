# Ep10 Task 3 review (composition + scenes 1-6)

Reviewed: brief, report, stills beat01-06 (all variants), Ep10.tsx, timeline.ts, audio-report. Tests/regressions not re-run.

## 1. Spec compliance
- Palette/ink only, Anton/Oswald, safe area (no type outside), no excrement/host/GoAbroad/"Why Does That Happen?": OK.
- Westminster recognizable (Victoria Tower, clock tower, spire, Gothic facade, poster silhouette): OK.
- Disease not mentioned in beats 1-6: OK. Facts (1858, heatwave, river, Parliament, chloride-of-lime curtains/"chemicals"): OK.
- SFX absolute frames, per-entry volume honoured (`s.volume ?? ...`), pour/bubble/cough capped at beat end with 10-frame fade (Ep10.tsx:46-58): OK. Overrun math matches audio-report (+7/+36(35)/+23).
- Files <200 lines, parts/ split, no scene imports a scene, placeholders 7-11, Root + stills:ep10 registered: OK.
- Caption sync: VO_SEGMENTS phrase counts match captions; merges documented; stamp/drip/bubble/cough cues land on the stills' caption words (beat 4 f56 "THE GREAT STINK." + card; beat 5 f120 "LAWMAKERS COULD" + cough puffs; beat 6 f125 "IT DIDN'T WORK." + FAILED): OK. Total 1710 f = 57.0 s: OK.
- MPs in black top hats; frock coats read navy/outline (matches brief "outline/navy"): OK.
- Stink motif "wavy khaki/mustard outlined ribbons": present, but see Important #1 on how it reads.

Verdict: SPEC COMPLIANT (✅ all items), with the ribbon-readability caveat below being a quality, not a spec, issue.

## 2. Quality findings

### Critical
None.

### Important
1. **Ribbons in the river read as tentacles/seaweed, not smell** - Beat05Parliament.tsx:55-56 (exterior), Beat03Heat.tsx:48-49, Beat04Stink.tsx:40-41. In ep10-beat05-f50.png and ep10-beat05.png, two groups of three upright, tapered ribbons are rooted below the waterline (`y = BASE+70/80`, pointed tails visible inside the khaki water), splayed like a fan, in front of the facade, with no character reacting. That is the classic "sea-monster tentacles grabbing Parliament" silhouette; it is the controller's concern and I confirm it. Same read in beat 3 (six upright ribbons planted in the river, with the sun face above: funny but tentacle-ish) and beat 4 (bridge: ribbons plant below the bridge into water). The Task 1 rule "always paired with a nose-pinch/cough/reel" is the thing that makes beats 1/4/6 safe and beat 3/5-exterior risky. Consequence: the single most important establishing shot of Westminster (3.3 s of the episode) delivers a joke the viewer reads as a monster, and the brief's "stink reads instantly" focus fails there. Fix options (cheapest first): start ribbons above the waterline (y at bank/surface, fade-in alpha from the base so no pointed root is visible) and have them drift up/sideways and thin out to nothing; reduce to a single thin wavy ribbon per window/chimney plus bubbles popping at the surface; add a nose-pinching figure or a fly/bubble cluster at the base in the exterior shot (e.g. a gentleman or a boatman on the embankment, or CoughPuffs); lower the opacity or taper the tops. Dropping the root-in-water pointed base is the key change.
2. **Beat 5 exterior has no human pairing for 3.3 s** (concern 1) - Beat05Parliament.tsx:55-56. Same cause as #1; fixing #1 by adding a pinching figure also resolves this. Note the shot is only legible as smell once the Thames is understood as polluted, which beat 3 already established, so a pairing is the minimum.

### Minor
1. **Beat 5 interior sideways window trios** (concern 2) - Beat05Parliament.tsx:70 (rotate ~100). In ep10-beat05-f120.png they read as ribbons blowing in through the windows rather than noodles; acceptable, and the floor trios at the MPs' feet pair well with the coughers. Keep. They are partly shaped like claws against the red wall; shorter length (250 -> ~200) would make them lighter. Optional.
2. **Beat 1 nose trio** (concern 3) - Beat01Hook.tsx:54 (x 590, y STREET, rotate 14). In ep10-beat01.png the three ribbons are drawn hanging down-left from the gentleman's waist/coat, roots at street level beneath his feet, not reaching his face. They read as three tentacles at his feet rather than smell reaching his nose; the nose-pinch pose is still the real signal and the rooftop ribbons are fine. Move the origin up to the chimney/near his shoulder and rotate so they rise to his face, or cut it to a single ribbon. Low urgency because the pinch is unambiguous.
3. **Beat 4 busy** (concern 4) - Beat04Stink.tsx:40-41. At f56 the tall ribbons cross the middle gentleman's hand and the right one's sleeve, and they root in the water under the bridge arches (tentacle read again, cf. Important 1). It does hold together because the three reacting figures are clearly readable and the brick-plate card is huge and clean; I would shorten both from ~800 to ~550 and start them at the bridge deck so they do not hide the people. Not blocking.
4. **Beat 6 ribbons over the workers' faces / FAILED covers coughing MP** - ep10-beat06-f125.png: left ribbon crosses the worker's face and the FAILED stamp covers the MP's hat and the curtain centre. Fine as slam comedy; just note the stamp sits mid-frame, not near the caption. The "slip around the edges" idea reads well at f60 (good).
5. **Beat 5 ribbons cover the rooftop gable windows and the spire/clock tower is partially behind the guide** at x>950 in the safe-area overlay (not type, no issue). Westminster at beat05.png: the Victoria Tower is at x 870-990, i.e. clipped by 40 px less than the right guide; fine.
6. **Audio caps listened-to-nothing**: implementer only verified by ffprobe/WAV render; the code is correct on inspection (Sequence durationInFrames = len, linear fade 10 f). No action.
7. **Regression**: ep03/ep06 re-render hashes differ from references, same as the Ep09 Task 3 report (known anti-aliasing). Accept.

## 3. Verdicts
- Spec: PASS.
- Quality: PASS WITH FIXES (no Critical; 2 Important, both the same cause: tentacle read of the river-rooted ribbons in beat 5 exterior, with beat 3/4 secondary).
- Counts: C 0 / I 2 / M 7.
