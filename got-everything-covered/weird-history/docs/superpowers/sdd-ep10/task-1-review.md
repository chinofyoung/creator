# Task 1 review: Ep10 Victorian figures, props, cast sheet

## 1. Spec compliance: PASS

Checked each brief interface against the code (exports and props):
- Gentleman1858 {x,y,scale,facing,pose pinch|reel|relief}: OK (Victorian.tsx:125-142).
- MP {pose cough|fan|gesture|vote} OK; extra optional `variant`, `phase` are harmless (:210-236).
- Worker {pose hang|dig} OK (:309-331). Bazalgette {pose proud|plans} OK (:399-428).
- Westminster {x,y,scale} OK (Westminster.tsx:19-41). Chamber {x,y,width} OK (:136-158).
- StinkRibbon {x,y,scale,phase,length} OK. Thames {x,y,width,height,murk,bubble} + optional `phase` OK. SewerOutflow {x,y,scale,flow} OK. Debris {x,y,kind,bob} OK. Thermometer {level} OK. Curtain {wet} OK. WaterGlass {murk} OK. SewerCrossSection {x,y,width,reveal} OK. VictorianSkyline {x,y,width,modern} OK. Bridge {x,y,width} OK (StinkProps.tsx).
- Files/wiring: three kit files, CastSheetEp10.tsx, Root.tsx Still, package.json `still:cast10` verbatim. No existing kit file modified. Ep1-9 md5 comparison reported byte-identical (not re-run).
- Palette: no hex literals or rgb() in any new file; all colours via `ink`. Fonts via kit `titleFont`/`bodyFont` (Anton/Oswald). No excrement imagery. MPs in solid navy frock coats with top hats. Thames murk 1 = khaki + outline halftone + mustard scum.
- Minor deviation: cast-sheet rows do not match the brief's three-row grouping (MPs sit in a second figure row with Bazalgette; ribbons are in the first row and again over the murky Thames; bridge is a standalone item). Content is all present; harmless.

## 2. Quality findings

### Critical
None.

### Important
- **I1. Debris does not read (StinkProps.tsx:291-331; sheet region ~x560-1020, y900-980).** On the sheet the boot is a flat near-black blob and the bottle shows as a small navy rectangle with white stripes that reads as a phone or book. The brief's beat 2 relies on "a boot and bottles bob past" and the review focus says pollution must read via a floating boot or bottle. The boot fill is solid `K` with only a few paper stitch lines, and the 14-degree rotation plus waterline clip removes the toe/sole profile. Consequence: beat 2 loses its gag unless scenes scale Debris up (about 1.8x+). Fix by giving the boot a khaki or navy2 fill with a paper sole/heel, and a visible bottle neck and cork; or document a minimum scale of 1.8.
- **I2. Stink ribbons can read as worms/tentacles (StinkProps.tsx:59-96; sheet top right).** Agree with the implementer. The ribbons are thin (36 px, width tapering to 0.65x), single-colour with a curl at the tip and a heavy outline, and at small scale (the chamber-adjacent pair) they read as snakes or tentacles hanging off the Chamber. Grouping in threes helps, but the "funny" read depends on the nose-pinch. Suggest: widen to about 44 px, keep mustard core visible even at lod, add 2-3 small outlined "puff" cloud blobs or a short zig-zag stink-tick near the tip so it reads as smell, not an animal; keep ribbon scale >= 0.8 in scenes.

### Minor
- **M1. Chamber benches read as staircases (Westminster.tsx:206-222).** Confirmed on the sheet: stacked parallel slabs with risers rendered in navy look like stairs, and the huge flat navy floor wastes the middle. It reads as "grand hall" more than the Commons. Fine as a background if MPs overlay the benches (CHAMBER_BENCHES exist), but a vertical-backed bench (a lighter khaki backrest edge + a few gaps/people-shaped notches) would read better. Also the Chamber is a plain rectangle with no ceiling: on the sheet it looks cropped.
- **M2. Clock tower "stocky".** Does not look stocky in the render: Big Ben reads clearly as a poster silhouette with the mustard-lit clock face, spire cap and Victoria Tower to the left; recognisable. Could be 10-15% taller/narrower for elegance (WM_CLOCK at [370,-420]); not needed. Note that the facade windows are tiny at 0.4 scale, so stink curling "into windows" in beat 5 will need exaggerated ribbons.
- **M3. Curtain wet tint (StinkProps.tsx:419-428).** The ht-navy overlay at 0.75 gives a dark maroon that reads as "darker, damp" with paper drips; adequate. There is no obvious chloride-of-lime cue; the paper-coloured drips and "FAILED" stamp should carry it. Acceptable.
- **M4. Layout collision on the sheet.** The two stink ribbons over the murky Thames emerge from the bottom edge of the Chamber, which touches the Chamber frame (CastSheetEp10 row 2). Cosmetic, sheet only.
- **M5. Mustard scum lozenges (StinkProps.tsx:162-172)** read as lemon slices or fish at the surface; acceptable but a few smaller irregular blobs would read more like scum.
- **M6. Bridge on the sheet** is drawn small with thin lines (implementer's concern 4): sheet-only artefact, unscaled in scenes.
- **M7. SewerCrossSection reveal 0.5** shows the circular clip edge cutting tunnels mid-run with a hard arc (visible at the top corners of the right panel). Reads as a reveal wipe, fine for animation; could feather with a dashed ring.

### Focus checks
- Stink instantly reads / funny / not disgusting: mostly yes in groups with the pinch gentleman; no excrement; see I2 for small-size risk.
- Westminster recognisable as poster silhouette: yes.
- Sewer cross-section impressive: yes, the egg main with workers, branching brick tunnels and flow chevrons is the strongest piece; houses/street strip read clearly.
- Regressions: no existing kit file touched (per diff package); md5s reported identical.
