# Task 1 review: Ep02 evidence art and kit sheet

## Spec verdict: PASS

- **Respectful portrayal:** pass. `CroatoanShoreDusk` (`src/kit/scenes/roanoke-land.tsx`) has no figures at all. It shows an island, arched-roof houses, cook-fire smoke and a canoe at dusk. There is no headdress, caricature or "savage" framing. The map only names the island. No other scene depicts Native people. A grep of the new files for dare, stone, headdress, savage and figure only hits the "No figures" doc comment. The Dare Stones are not used.
- **Palette:** pass. The scenes use the existing `tones.tsx` duotone tones D0 to D6 (kit file, unchanged), plus INK and PHOTO for the map tags. The only literal hex is `#fff` in an SVG mask (`roanoke-map.tsx:72`), which is not drawn. RED enters only through the caller-supplied `routeColor`, for the beat 8 marker line. That is within the brief's "red dotted line".
- **Determinism:** pass. A grep of the new files for `Math.random`, `Date.`, `performance.now` and `useCurrentFrame` finds none. Randomness comes from the kit's seeded `rng` (seeds 5, 9, 61, 67, 71, 83, 91, 97). SVG ids come from `useId` through the existing `useSvgId`, so they are stable per render.
- **Only new files plus the re-export:** pass. I diffed `src/` against `snap/base1`. The files that differ are:
  - `Root.tsx` and `scenes/index.ts`, which are the Task 1 edits (one registration, four appended re-export lines).
  - `type.tsx`, `EndCard.tsx`, `audio.tsx` and `Caption.tsx`, which the package header attributes to the concurrent Ep01 task and which are out of scope.
  - No Ep01 scene or existing scene file is touched by this task.
  - `docs/screenshots/kit-sheet.png` is still md5 `4e538ab8…`, matching the baseline.
- **Exhibit labels at least 32 px:** conditional. The map tags are 44 scene units and sit in the scene SVG. They clear 32 px only when the print image area is at least about 580 px wide. See I1.
- **Brief coverage:** all 10 scenes exist. `highlight` takes "roanoke" or "croatoan", and the map has a dotted route. `CarvedPost` has `reveal` 0..1, letter by letter. The kit sheet is registered and `still:kit02` matches the brief.
- **File sizes:** the new files are 111, 208, 229 and 246 lines, and `KitSheetEp02.tsx` is 71. Each is a sane size, and the scenes are split by theme.

## Quality verdict: PASS WITH FIXES (no Critical findings)

Counts: **Critical 0, Important 1, Minor 6.**

### Important

**I1. The map label size is not exposed, so the 32 px floor depends on the print size.**
- Where: `src/kit/scenes/roanoke-map.tsx:34-44` (`Tag`, default `size = 44`), props at `:53-55`, call sites at `:105-106`.
- The tags are fixed at 44 units inside an 800-wide viewBox. On screen they are 44 x (image width / 800) px, so 32 px needs an image area at least 582 px wide.
- `OuterBanksMap` has no `labelSize`, so Ep02 cannot compensate if the beat 2 print is narrower, for example a small tilted print next to a typed note. The only escape is `labels={false}` plus its own overlay, which defeats the point.
- Suggested fix: add `labelSize?: number`, and document the 582 px floor in the doc comment.

### Minor

**M1. The `highlight` difference is subtle on the map.**
- Where: `roanoke-map.tsx:96` (ring), `:87` (halo) and `:105-106` (the dim tag).
- Highlight changes a halo, a thin dashed ring and a 0.7-opacity tag. In the kit sheet, the roanoke and croatoan states look almost identical except for the ring position.
- If Ep02 animates beat 2 into beat 8, the swap will not read strongly.
- Consider a stronger ring or a thicker ring weight.
- A cross-fade parameter such as `highlight` as a number 0..1 is not needed, but the ring is worth strengthening.

**M2. The route end dot pops in.**
- Where: `roanoke-map.tsx:102`.
- The dot only appears when `p >= 1`, so it pops in on the last frame.
- The route reveal itself (mask plus `pathLength=1`) works. The dot could instead scale with `clamp01((p - 0.9) * 10)`.

**M3. The last 7.5% of the `CarvedPost` range is dead.**
- Where: `roanoke-objects.tsx:37-39` and `:75`.
- Each letter draws over the first 40% of its 1/8 slot, so the final N finishes at reveal 0.925.
- The doc comment states the per-letter draw window but not the 0.925 endpoint. A caller driving `seg(f, a, a+45)` ends with 3 or 4 idle frames before the lock-off.
- Document it. The 3 or 4 idle frames also work as a natural hold for the thud.
- The API is otherwise good: clamped, whole letters at rest, and `CARVED_POST_WORD` for placing a circle or light sweep. This is the shape a composition wants.

**M4. `CradleQuill` reads closer to an armchair or sideboard.**
- Where: `roanoke-objects.tsx:112-119`.
- The hooded body with two panel squares and tiny rockers is the clear silhouette in the sheet, but at a glance it is a boxy chair.
- The rockers are the cue that makes it a cradle, and they are thin.
- Consider heavier rockers, and trimming the two panels.

**M5. The `CroatoanShoreDusk` village is the weakest element in the print.**
- Where: `roanoke-land.tsx:203-216` (trees) and `:219-227` (houses, D1 on a D0 island).
- The silhouette that carries is the umbrella-crowned trees, which look more savanna than Carolina coast. The three houses are low, dark-on-dark domes, and only the faint smoke and the fire glow say "people live here".
- It is respectful and calm, but beat 8's point is a village. A pass that lifts the house roofs one tone and reduces the umbrella crowns would help.

**M6. Smaller crops and polish.**
- `CarvedPost` keeps the word 244 to 354 of 620. A tall print would lose the post edges but keep the word.
- `ArmadaHorizon` (`roanoke-sea.tsx:161-169`): the far ships are texture at very small print size. This is already noted by the implementer.
- `EmptyPalisade` has a fog streak at the left foot of the wall that reads slightly like a scratch at kit-sheet scale.
- The map geography is stylised: the mainland is crude and Croatoan is just the end of the barrier-island stroke, with no island shape of its own. That is acceptable for a print and is disclosed. The Roanoke and Hatteras coordinates are right.

### What I checked and found good

- **Silhouettes:** each of the 10 scenes has one dominant shape at kit-sheet scale:
  - fence of stakes
  - map arc and island
  - cradle
  - galleon
  - fleet line
  - timber frame
  - carved word
  - treeline and smoke
  - heeled ship
  - trowel
- **Props API:** `OuterBanksMap { highlight, route, progress, routeColor, labels }` plus `OUTER_BANKS_POINTS` covers Ep02 beats 2 and 8 and follows the Ep1 convention (`EMPTY_DECK_GAP`). `CarvedPost { reveal }` plus `CARVED_POST_WORD` is similarly sound.
- **Reuse, not fork:** the scenes use the existing `tones`, `sceneSvg`, `useIds`, `HalftoneBands`, `Blur` and `rng` helpers. They are exported through the existing barrel with no edits to existing exports.
- **Kit sheet:** the sheet at 2160x3360 shows all 10 scenes, `CarvedPost` at 0.3, 0.6 and 1, and both map states. All labels there are 34 px. The look matches the Ep01 sheet's paper, polaroid and pin style.
