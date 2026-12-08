# Task 1 review: animated noir kit and Ep01 evidence scenes

Spec verdict: ✅ (all required components, scenes, props, the still:kit script and the Root registration are present; the constraints are met with minor caveats below).
Quality verdict: Approved with minor fixes. Critical 0, Important 2, Minor 7.

## Checked and OK
- **Determinism:** there is no Math.random, Date, performance.now or frame hook anywhere in `src/kit`. Scene noise uses the seeded `rng(seed)`. Components are pure functions of their props. The `useId` SVG ids are stable per mount and affect nothing visual. Hooks are called before every early `return null`, so there is no hook-order hazard.
- **Caption clamp:** the pill is centred on x=540 with `pillMax = 2*(maxRight-540)`, so its right edge is at most 950 and its left edge is at least 130. `contentMax = (pillMax-72)*0.97` accounts for padding and border. It is bottom-anchored at 1490 by default, so wrapped pills grow upward and stay under 1498. Opacity and scale never exceed their rest values, so the pill can never overshoot.
- **Folder 3D close (`paper.tsx:32-115`):**
  - The angle runs from -180 at open 1 to 0 at open 0, about the left spine.
  - The outer face and the inside face both use `backfaceVisibility: hidden`, so the correct face shows at each end.
  - The cover is not rendered at open=1. At open just under 1 it sits folded to the left, so there is no pop.
  - The cover is edge-on at open=0.5, which is expected.
  - The stills show open=0.3 and open=0 correctly.
  - See I2 and M5 for caveats.
- **Interfaces for Task 3:** props match the brief. Every animated prop is a 0..1 value, the helpers in `anim.ts` (`progressAt`, `seg` and so on) are exported, and the JSDoc is good. The report's contract section is accurate.
- **Reuse:** generic components hard-code nothing from Ep01. The sample strings appear only in KitSheet.

## Findings

### Important
- **I1: `kit/scenes/map.tsx:100-101` and `:59-64`.** `AtlanticRoute` hard-codes the NEW YORK and GENOA labels and positions, and the route is a fixed constant. The `labels` flag toggles them but their text cannot be changed. The scene is Ep01 art, so this is acceptable for Task 3. The consequence is that reuse for another route needs a code edit. Also, the report's concern 3 (the crop in a tall print) is real: New York sits at the left edge. Task 3 must use a landscape print of about 1.29:1.
- **I2: `paper.tsx:78-115` (Folder close).**
  - At open between about 0.5 and 1 the cover's inside face swings out to the left of the folder, to as far as x - w. If the folder's x is smaller than w, that is off-screen or over other props. It also draws over the neighbouring z-order, because the cover is a sibling after `children`.
  - The darkening `shade` layer is drawn under the cover, so it only dims the contents. This is harmless.
  - Consequence: Task 3 must place the folder so the swing is visible and intended, and must skip the frames around open 0.5. The report notes the edge-on frame but not the off-screen swing. A short motion render, as the implementer suggested, should confirm this.

### Minor
- **M1: `paper.tsx` is 399 lines**, over the roughly 350 guideline. Split it into `folder.tsx` and `paper.tsx` (Print and IndexCard). The other files are all under 320 lines (`styletest.tsx` is 316 and `marks.tsx` is 264).
- **M2: `paper.tsx:250-300`.** The 32 px minimum for exhibit labels is only a default (`labelSize=34`). It is not clamped, so a caller can pass a smaller value. The same applies to the map tags (see the report's concern 4), which depend on the print width. Add `Math.max(32, labelSize)`.
- **M3: `Caption.tsx:~130`.** `maxRight` is not clamped to `SAFE.right`, so a caller can exceed 950. A value below 540 would give a negative width. Clamp it with `Math.min(maxRight, SAFE.right)`.
- **M4: `Caption.tsx:5-12`.** Hard-coded Oswald advance widths with a 0.56 fallback for unknown glyphs ("/", "&", "(" and the middle dot "·" are all absent). This is safe for caps text but may mis-size lines containing "·". The measured accuracy is about 1%.
- **M5: `marks.tsx:61-62`, Stamp.** The `id` prop is declared but unused, and the same applies to `Print`. The stamp's `sub` caption is only 0.24 of the size, which is under 32 px unless the stamp is large. Neither is a safe-area issue.
- **M6: palette.** Several derived tints are not in the ink list: `#e05a4e`, `#a8946b`, the `#7c93a8` blue rules, the `#7a4a22` coffee-ring brown, the pin highlight and the folder gradients. They read as paper shading and not as accents. The blue rules and the coffee ring are the most visible. Only the RED hue is used for the accent.
- **M7: KitSheet and scenes.**
  - The stencil title demo is clipped at the sheet's right edge in the kit sheet. This is a layout problem in the demo only.
  - Waterspout is the weakest silhouette: a thin funnel on dark cloud that is very small at phone size.
  - RailScene is acknowledged as weak and superseded.
