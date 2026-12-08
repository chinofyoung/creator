# Task 1 review: Ep10 evidence art and kit sheet

Verdict: SPEC ✅ (all binding constraints met). Findings: Critical 0, Important 1, Minor 4.

## What I checked

- Read brief, report, review package (first ~6 KB of the diff plus the full file listing), and viewed `docs/screenshots/kit-sheet-ep10.png`.
- `wc -l`: oakisland-dig 240, island 149, map 131, section 220, KitSheetEp10 92.
- `index.ts` tail: four `oakisland-*` re-export lines appended after the Ep09 lines.
- `package.json`: `"still:kit10"` present with the exact required string, placed after `still:kit09`.
- `Root.tsx`: one import plus one `<Still id="KitSheetEp10">`.
- `npx tsc --noEmit`, filtered for `oakisland`, `KitSheetEp10`, `Root` and `kit/`: no output, so no errors in this task's files.
- Grep of `oakisland-*.tsx`: no `#b0261c` and no `Math.random` (marks are seeded, so renders are deterministic). Only palette tokens show up in the hex search.

Not independently done: I did not re-render KitSheetEp09 to confirm its md5, and I did not read the full source of every scene. I rely on the implementer's md5 claim, and on the fact that all changes are appends.

## Spec

| Requirement | Result |
|---|---|
| Eight scenes present, each with one silhouette | ✅ visible on the sheet. The map is the weakest (see I1). |
| NovaScotiaMap `highlight` ring and `labels` | ✅ props exist. The sheet shows both on and off. |
| LogShaftSection `layers` 0..1 with depth tags and `labels` | ✅ 0.4, 1 and labels-off are shown. Tags 30/60/90 FT sit on the left. |
| FloodedShaft `water` 0..1 | ✅ 0.15, 0.6 (overlay check) and 1 shown. |
| Noir palette only, no red in art | ✅ red appears only in the three overlay checks (MarkerCircle, MarkerNote). |
| Duotone halftone, no faces, no photos | ✅ |
| CarvedStone abstract and unreadable | ✅ randomized nicks, pits and gouges, with no glyph-like forms. |
| Tags at least 32 px effective, switchable off | ✅ 42 px in-scene, about 34 px on the sheet. All three tagged scenes have `labels`. |
| Files at most 240 lines | ✅ dig is exactly 240, with no headroom. |
| `index.ts` append-only, `package.json` gains exactly one script | ✅ |
| No regression to earlier art | ✅ appends only. The md5 check is as reported by the implementer. |
| tsc clean for this task's files | ✅ |

## Findings

### Critical
None.

### Important

**I1. NovaScotiaMap is hard to read as a map, and the built-in ring is nearly invisible.**
Location: `src/kit/scenes/oakisland-map.tsx`, land and sea tones plus the ring stroke; see the kit sheet map cells.
- On the sheet, the pale region at the top and the dark mass at the bottom do not clearly read as sea and land. "ATLANTIC" sits on the dark mass, which contradicts the report's "land pale, sea dark". The overall shape is an ambiguous blob.
- The dashed slate ring on Oak Island is very small and low-contrast against the speck. At beat-2 scale it will probably not register as a highlight.
- Fix: make the land and sea polarity unambiguous, for example a clearly lighter land fill with a bright coast lip against dark water. Place the ATLANTIC tag on the sea. Enlarge the ring to about 1.5 to 2 times the island speck, and use a PHOTO or FOG stroke (not slate) at about 4 px, so `highlight` is readable on its own. `NS_MAP_POINTS.oakIsland` rx/ry must change with it.

### Minor

- **M1.** `oakisland-dig.tsx` is exactly 240 lines. Any later tweak breaks the limit. Move the spoil-heap helper or the stone mark generator into the section file or a small shared module.
- **M2.** The HALIFAX tag has a stray small square marker next to it, and its leader reads oddly (map cells, top right). Either tie it to a clear point or remove it.
- **M3.** The ATLANTIC tag sits close to the bottom crop. With `slice` cropping top and bottom in Print, it could clip at other aspect ratios. The report already warns Task 3. Consider moving it up about 30 px.
- **M4.** At `layers` 0.4 the logs stop around 40 ft while the 60 FT and 90 FT tags are already shown over empty shaft. That is acceptable, but Task 3 may want `labels` to follow `layers`, or tags to fade in with the layer reaching them.

## Notes for Task 3

- Beat 2: pass `labels={false}` and use either `highlight` or a red MarkerCircle, never both.
- The built-in tags must be rechecked against x ≤ 950 and the y 154/1498 limits at the real placement. The map's HALIFAX tag sits top right.
