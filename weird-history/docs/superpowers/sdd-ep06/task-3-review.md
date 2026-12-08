# Task 3 review: Ep06 composition and scenes 1-6

**Spec verdict: PASS**
**Quality verdict: PASS**

Findings: 0 Critical, 0 Important, 5 Minor. `npx tsc --noEmit` is clean. No scene imports another scene. Every file is under 150 lines. No Math.random is used. The package.json scripts and the Root registration are present. No forbidden text appears in src/episodes/ep06.

## Spec compliance (beats 1-6)
- Beats 1-6 match the script and visual table.
  - Beat 1: title ribbon, giant RABBITS, navy sunburst, a Napoleon silhouette and a rabbit at his boot.
  - Beat 2: "1807 · FRANCE" tag, the TREATY OF TILSIT scroll with a flourish, then the point pose toward a meadow rabbit.
  - Beat 3: Berthier with plume and clipboard, crates with ears poking out, "~3,000?" stamp.
  - Beat 4: hunters in line with muskets shouldered, Napoleon in front, crate doors dropping.
  - Beat 5: a wave of rabbits and Napoleon's expression dropping to shocked.
  - Beat 6: close on Napoleon, rabbits on boots and coat, one on the bicorne.
- No rabbit is harmed. Rabbits only sit, hop, run or climb. Muskets stay shouldered. Napoleon is drawn at scale 1.5-2.45, so the close-up rule of 0.7 or more is met.
- Safe area: all type is between y 170 and y 1470, and the stamp and tag edges are under x 950 in the stills. Only art enters the guide zones.
- Caption sync:
  - CAPTION_LINES passes VO_SEGMENTS per beat. The segment count matches the caption phrase count in each of beats 1-6 (3, 2, 4, 2, 2, 2).
  - The beat 3 four-way split is justified in the comment.
  - Scene cues use `segLocal`, so they follow the measured pauses.
- SFX:
  - Absolute frames.
  - A per-entry `volume` wins over the defaults.
  - hop is ambient at 0.35.
  - CAPPED = hop, carriage, wahwah. They are cut at the end of the beat that contains them and faded over 10 frames. That covers b5 +30, b7 +22, b8 +41 and b11 +14 or more.
  - `keyOf` matches on `/name.`, which is safe for the paths in timeline.json.

## Stills
- Beats 1, 2, 3, 4 and 6 read clearly. The poster look, ink palette and outlines are consistent.
- Beat 6 (f90) is the best frame. The rabbits read as long-eared, round-tailed rabbits, with climbers on the coat, a smug rabbit on the bicorne, and a tide behind and in front. It reads as a swarm.
- Beat 5 (f95-110) reads as a swarm, but only moderately. The mass is about 60-70 visible rabbits on the right half, and the charge target is Napoleon at lower left. The wave at lower left is large and convincing. The top 40% of the frame is empty sky. This is acceptable and is the weakest of the six.

## Minor findings
1. `src/episodes/ep06/scenes/Beat05Charge.tsx` (loiterers and stream specs, about lines 29-47): the charge mid-frame is dense on the right, but at f95 the upper-middle ground (y 740-1000) is thin. Fix: raise the stream count to about 150, as the controller note suggested (about 150-180). Optional.
2. `src/episodes/ep06/Ep06.tsx:~42` (CAPPED, with `timeline.json` beat 5 hop at 679): the b5 hop is cut at the beat 5 end (739), so there is no swarm bed under beat 6, the climax close-up (about 3.6 s of silence), until the b7 hop at 905. Fix: in Task 4 or timeline.json, add a `hop` entry at frame 739 with `volume` about 0.3. Do this only if the brief's "hop beats 5-7" is meant literally.
3. `src/episodes/ep06/scenes/Beat03Berthier.tsx` (NameTag placement, around y 500-620): the BERTHIER plate covers the top of his hat and plume at f170. Fix: raise the tag by about 60 px, or move it right of his head.
4. `src/episodes/ep06/scenes/Beat01Hook.tsx` (silhouette): the head and hat silhouette reads as a dome with ears, not clearly as a bicorne, so Napoleon is less recognisable in the hook than in later beats. Fix: check that the silhouette filter keeps the hat's wings (try pose "handInCoat" at a slightly smaller scale, or offset the hat). Optional polish.
5. `src/episodes/ep06/scenes/Beat06Climb.tsx:20-23` (HAT_SEAT hard-coded): the workaround is correct, but it is brittle against future kit changes. Task 4 beat 11 will copy it. Fix: factor it into `parts/` as a shared `hatSeat(x, y, scale)` helper for beats 6 and 11. Also note the render cost: beats 5-6 draw about 140-180 rabbits per frame, and a full render is slower there.

## Implementer's 5 concerns
1. hatRabbit kit bug: the workaround is accepted, as the controller ruled. Not Important.
2. Ep04 beat01 md5: accepted (antialiasing only), as the controller ruled.
3. Hop at 0.35: matches the controller notes. OK.
4. Plain upper sky in beat 3 before the stamp: cosmetic, not Important.
5. Render cost of beats 5-6: not Important. It matters only for render time, and the stills render fine.

None of the 5 concerns is Important.
