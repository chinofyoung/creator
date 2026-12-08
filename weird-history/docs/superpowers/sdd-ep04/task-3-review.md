# Task 3 review: Ep04 composition and scenes 1-6

Method: read brief, report and review package. Ran `npm run typecheck` (clean). Viewed all beat 1-6 stills and the key extras: 1:base, 2:f195, 3:f30/f100, 4:f26/f45/f56, 5:f5/f45/f80/f100/f130/f192, 6:f30/f90. Read Ep04.tsx and Beat05Wave.tsx in full and grepped the imports. No source modified.

## Spec verdict: PASS

| Requirement | Result |
|---|---|
| Ink palette only, molasses as brick + outline overprint | PASS. Molasses reads dark, glossy and thick, with a mustard amber edge. The salmon wash seen in stills is the SafeAreaGuide overlay, not art. |
| No type in the safe area (y<154, y>1498, x>950) | PASS. Captions sit at y~1360-1475, the date stamp spans x 75-875, the gauge plate ends at about x 940, and "~25 FT" is at x 56-264. Only the kit TitleCard ribbon art and the "MOLASSES" drop shadow touch x~950-980 (see M1). |
| No person caught in or touched by the wave (every beat-5 frame) | PASS. Runners start at least 534 px ahead of the toe. They are drawn only while x<=1140 and are gone by f108. At f100/f130/f150/f192 the wave meets only street, tenements and the empty wagon. No people appear in beats 1-4 or 6. |
| No gore | PASS |
| No comic gags on beats 4-6 | PASS. The only slam is the hook title. No comic stamps or SFX. The beat 4 clock and the beat 6 tilted train car are sober. |
| Captions synced | PASS. `CAPTION_LINES` uses the measured `VO_SEGMENTS`. Phrase counts match, and the stills show the right phrase at each moment ("THE TANK LEAKED", "FEET HIGH,", "THAN PEOPLE COULD RUN."). |
| SFX `atFrame` absolute | PASS. Absolute frames come from the timeline. Beat-local cues use `sfxLocal`, e.g. stamp 196 = local 12 and crash 825 = local 12. |
| Wave about 0.8, wind about 0.2, each capped to its beat | PASS. `AMBIENT_VOLUME` is wave 0.8 and wind 0.2. The Sequence is capped at `sectionEnd`: wave 617 to 813 (the wav ends at ~737), wind 1090 to 1265. The timeline puts wind at the start of beat 8, not 7, and the rule covers it. |
| Files over ~350 lines go in parts/ | PASS. Largest file is `Boston.tsx` at 222 lines, in parts/. |
| No scene imports another scene | PASS. Scenes import only ep01 `Backdrop` helpers, ep03 `parts/Town` and ep04 `parts/`. |
| Ep01-03, kit, episodes/, public/ unchanged | PASS. Only `Root.tsx` is newer than the Task 1 report outside ep04. The report shows matching md5s for ep01-03 beat01 (the Ep03 AA flake was re-rendered and matches). |
| 1873-frame runtime | Accepted, not re-raised. |

### Visual versus script table
- **1 Hook:** ribbon "BOSTON, 1919: A WAVE OF..." and giant MOLASSES over a brick sunburst. Glossy dark wave curls over brick tenements. PASS.
- **2 Tank:** stamp "JAN 15, 1919 · NORTH END". Riveted tank towers over the harbor street, with the steel el and a stopped car behind. Gauge reads "2,300,000 GAL". Reads as 1919 Boston. PASS.
- **3 Paint:** drips ooze from seams. A roller sweeps a brown coat. "LEAKS?" is painted over letter by letter ("AKS?" at f100). PASS.
- **4 Burst:** rivets pop with sparks, a crack climbs the seam, then a paper flash at f45 and an open split. PASS.
- **5 Wave:** rushes left to right down an empty street. Distant runners stay clear. Speed lines, the "~25 FT" rod, and a riderless wagon shoved over. PASS.
- **6 Crush:** the wooden building racks and flattens. The steel trestle girder kinks, with the stopped car tilting on the deck. PASS.

## Quality verdict: GOOD

Typecheck is clean. The code is well factored: the shared `Boston.tsx` parts, and the `ramp`/`smooth` helpers. Frame cues are derived from timeline helpers rather than hard-coded absolutes. Ambient capping is generic and robust, so Task 4 gets wind for free. Findings below are polish only.

## Findings

Critical: 0. Important: 0. Minor: 5.

**M1 (Minor), the kit TitleCard bleeds toward the right guard.**
- Where: `src/episodes/ep04/scenes/Beat01Hook.tsx:55` (`<TitleCard ... y={300} />`). In `ep04-beat01.png` the MOLASSES "S" and its shadow reach x~950-958, and the ribbon art reaches x~980.
- Why: the ribbon text and glyphs are at x<=950, so this is marginal, but there is no headroom.
- Fix: pass a TitleCard `x` or scale prop if the kit has one. Otherwise accept it, since Ep03 shipped the same card.

**M2 (Minor), the wagon tips before the toe visibly touches it.**
- Where: `src/episodes/ep04/scenes/Beat05Wave.tsx:53-56` (`hit`, `tip`, `wagonX`). At f80 the toe is at x~430 while the wagon is already tilted at x~560-780. At f100 the gap is similar.
- Why: the drawn toe lags the computed `toe`, so the cause-and-effect looks slightly off.
- Fix: delay by about 20-30 px, e.g. `hit = Math.max(0, toe - 30 - (WAGON_X - 150*WAGON_S))`, or subtract about 40 from `hit` before `tip`.

**M3 (Minor), a flat navy block shows through the gap left by the collapsed building.**
- Where: `src/episodes/ep04/scenes/Beat06Crush.tsx:52` (`FarSkyline y={HORIZON - 40}`). In `ep04-beat06-f30.png` the harbor/skyline reads as a flat navy2 slab next to the wave. The report already noted this.
- Fix: raise the skyline's contrast by adding rooftop notches or a halftone, or move the skyline further left so the gap shows sky.

**M4 (Minor), the beat 4 pop sparks are comic-book starbursts.**
- Where: the spark overlay in `src/episodes/ep04/scenes/Beat04Burst.tsx` (the mustard star at each rivet, visible at f26).
- Why: a mustard star with a white core reads slightly "POW", which brushes against "no comic gags on beats 4-6". It carries no text and no joke, so it is acceptable.
- Fix: optional. Swap the 8-point star for a plain small circle/ring flash, or keep it.

**M5 (Minor), the rivets sfx overruns beat 4 by one frame.**
- Where: `src/episodes/ep04/Ep04.tsx:41-48` (`SfxClip`). `rivets.wav` is 2.5 s = 75 f from f537, so it ends at f612 and the beat ends at f611. This is inaudible.
- Fix: none required. Optionally cap every SFX at `sectionEnd`, not just ambient ones.
