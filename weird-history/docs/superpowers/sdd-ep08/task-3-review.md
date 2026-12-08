# Task 3 review: Ep08 composition and scenes 1-6

**Spec verdict: PASS** (with one Important visual fix recommended)
**Quality verdict: PASS**

Counts: Critical 0, Important 1, Minor 5.

## Checked and fine
- Audio (Ep08.tsx:29-77): per-entry `volume` wins (`s.volume ?? ...`), so ships 0.3 and the beat 11 ding 0.5 are honoured. Drums ambient 0.7, ships default 0.4. `ships` is capped at the beat 6 end (841) with a 10-frame fade. The Sequence-local fade function is correct. SFX atFrames come from timeline.json (absolute). Every other clip ends inside its beat.
- Captions: CAPTION_LINES uses `voStartFrame` and `VO_SEGMENTS` with a clamped end, same pattern as Ep07. Segment counts equal caption phrase counts for beats 1-6.
- Scene cues use `segLocal`/`sfxLocal` rather than hardcoded frames. No scene imports another scene. Cross-episode `parts/` reuse has precedent. Files are 65-211 lines. `placeholderBeat` covers 7-11.
- package.json has `stills:ep08`, `render:ep06` and `render:ep07`. Root registers Ep08 (1779 frames). No forbidden text was found by grep.
- Beat 4 is gentle in the stills (f6, f18, f30, f40, f44, f56 and the default frame): a pure ink silhouette with the rifle raised against the sun, then a BANG card, then leaves and a curly tail going still. No pig is shown hurt, and there is no blood.
- The sides are distinguishable: navy kepi against brick shako with white X, plus a navy|brick split sunburst and tags. The warships read as steam and sail (funnels, smoke, sails, gun ports). Beat 5's `$100` stamp and name tags sit inside the safe area. The hook is readable and the pig is cute and big in beat 1.

## Findings

### Important
1. **Beat 3 pig reads as lying down or sleeping, not as a cute pig happily eating.**
   `src/episodes/ep08/scenes/Beat03Potatoes.tsx:59`. `pose="munch"` at 2.0x with `facing="left"` shows the pig tipped nose-down, eyes shut, back sloping, mostly behind leaf rows (see `ep08-beat03.png` and `-f110.png`). It is the pig the viewer meets one beat before the shot, so a sprawled, eyes-closed pig risks reading as asleep or already hurt. It also loses the "reads instantly, cute" criterion that beats 1 and 5 pass. This is the implementer's concern 1, and it is Important.
   Fix: in the scene, wrap the Pig in a small counter-rotation (about -8 to -12 degrees, pivoted at its hips) so the body sits level. Or alternate between `pose="stand"` and `"munch"` on the `phase` beat so the head bobs up (open eye, cheeks full) between bites. Or lift the pig out from behind the front row (the front PotatoPatch at line 66 plus the back rows). If the kit needs a head-up munch variant, ask for it, but the scene-level fix above is enough for this task.

### Minor
2. Beat 3 and beat 6: roughly the top 45% of the frame is empty paper sky (`ep08-beat03.png`, `ep08-beat06.png`). The action sits between y 640 and 1400. `Beat03Potatoes.tsx:14-15` (HORIZON 820, GROUND 920) and `Beat06Landing.tsx:14` (HORIZON 960) could move up about 150 px, or add sky interest such as a bird or cloud bands, so the frame is not bottom-heavy. Not blocking.
3. Beat 4 tail (`Beat04Bang.tsx:35-36`, f40-f56): after the cut the curl reads as a black spiral with a lump of rump (concern 3). It is gentle but ambiguous at a glance. Fix: raise `TAIL_PIG.y` or shrink the clip radius at line 63 so the rump lump is hidden behind the middle row and only the curl with its white tip shows. Concern 2 (59 frames, tail still from f42 to the end) is acceptable and needs no change.
4. Beat 5 shows two `$10` notes (hand note and pop-up). The pop-up is a deliberate emphasis. Optionally hide the small hand note while the pop-up is up, or keep both. Concern 5 is cosmetic only.
5. Stamp slam frames (`InkedStamp` 1.6x, beat 2) briefly pass the safe area for about 3 frames. This is the same as Ep07 and below perceptibility. Concern 4 is not Important.
6. Audio was verified only by code and a clean WAV render, not by listening. Do a quick listen to beats 6-7 for the ships fade and the drum level once beats 7-11 land (concern 6). Not blocking.

## Concerns triage
Only concern 1 is Important. Concerns 2-6 are Minor or acceptable as is.
