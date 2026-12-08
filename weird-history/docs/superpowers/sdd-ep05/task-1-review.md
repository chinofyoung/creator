# Task 1 review: Ep05 Italian figures, props and cast sheet

## Spec verdict: ✅ (meets the brief; no spec failures)

Checked: `npm run typecheck` is clean. Grep for hex and rgb literals across the new figure files and the cast sheet finds none, so only `ink.*` and `ht-*` are used. The Ep1-4 cast-sheet md5s match the report (3460566f, 358295ac, 04652816, 208a2fd1). The review package diff adds new files and touches only `Root.tsx` and `package.json` otherwise, so no Ep1-4 kit file was modified.

| Requirement | Result |
|---|---|
| Files: ItalianSoldier, Bucket (bucket and well), ItalianCities, PopeEmperor, Poet, CastSheetEp05, Root, package.json | ✅ Plus an extra `italianSoldierPoses.ts`, which is harmless. |
| `still:cast05` script, exact text | ✅ `package.json:15` |
| `ItalianSoldier` props `x y scale facing city pose phase expression banner` | ✅ `ItalianSoldier.tsx:29-50`, with extras `variant`, `seat`, `scrollText`, all optional. |
| Pose union has 8 members, exact | ✅ `italianSoldierPoses.ts:10` |
| Expression union (5) and city union | ✅ `ItalianSoldier.tsx:26-27` |
| Kettle helmet, city-colour tabard, spear | ✅ Modena is mustard/navy and Bologna is brick/paper with a cross. Both helmets are khaki steel, neutral. |
| `Bucket x y scale swing(-1..1)`, staves, iron bands, rope | ✅ `Bucket.tsx:152`. Swing is clamped to ±1 and maps to ±24°. Extras `ropeLength` and `facing` are optional. |
| `Well x y scale hasBucket` | ✅ `Bucket.tsx:293`. `hasBucket` defaults to true, and the empty well shows a hook. |
| `Ghirlandina`, `TwoTowers`, `CityWall x y scale width gate`, `MuseumCase x y scale {children}` | ✅ Props match. Extras `open`, `tint`, `lean` and `facing` are optional. `MuseumCase` takes `children`, wrapped in `ParentScale.Provider`. |
| `Pope`, `Emperor x y scale` | ✅ Optional `facing` and `mood` extras. Pope is brick/paper and Emperor is navy/mustard. |
| `Poet x y scale writing(0..1)`, ruff and quill | ✅ `Poet.tsx:45`. The ruff and quill are visible on the sheet. |
| Conventions: foot/base-centre x,y, `scale`, `facing`, `HalftoneDefs` in the parent, `strokeFor` with `OUTLINE_W` | ✅ Strokes go through `strokeFor`, which uses `OUTLINE_W`. The cast sheet supplies `<HalftoneDefs/>`. |
| Cast sheet rows 1-4 as specified | ✅ Row 1 is split into 1a for Modena and 1b for Bologna. Rows 2-4 match. |
| Bucket reads as a wooden bucket | ✅ Tapered mustard staves, navy riveted bands, ear staves and a rope bail. It is clear in the sheet at 0.55 and inside the case. |
| Soldiers comic, no blood | ✅ No gore anywhere. |
| Cities distinguishable | ✅ Mustard/navy against brick/paper at small sizes. The towers differ (slender spire against a plain leaning brick pair). |

## Quality verdict: Good, ready for downstream tasks

Strong poster-language consistency and sensible helper reuse, with documented interface constants (`CARRY_BUCKET`, `HERALD_SCROLL`, `WELL_BUCKET`, `MUSEUM_PLAQUE`, `POET_SCROLL_TITLE`). The bucket-in-well, bucket-in-case and bucket-in-hand cases handle `ParentScale` correctly.

## Findings

Critical: none.

Important: none.

Minor:

1. `src/kit/figures/ItalianCities.tsx:29, 128, 217, 307`: `facing` is declared on `GhirlandinaProps`, `CityWallProps` and `MuseumCaseProps` but never used. The destructuring omits it, so `facing="left"` is silently ignored. Fix: either implement the mirror (`scale(${scale*dir},${scale})`, though the wall and museum are symmetric), or drop the prop from those types so the API does not mislead later scenes.
2. `src/kit/figures/ItalianSoldier.tsx` (expression handling) and `src/CastSheetEp05.tsx:63`: expressions are only legible at about 0.5 scale or more (the report's own concern 3). At the sheet's 0.55 the sit and glum soldier is a cramped read, with the khaki block and slumped pose crowded into a small area. Fix: when beat 11 is built, use scale 0.7 or more, as the report suggests. The only code change needed is optional: raise the sit pose's face contrast, or add a sit and glum example at 0.8 on the sheet.
3. `src/kit/figures/ItalianSoldier.tsx` (charge, about line 175): the charge spear reaches about 340 px ahead at scale 1, so rows of chargers will overlap spears. Scene authors should note it; the report already flags it. No code change needed.
4. `src/CastSheetEp05.tsx:104-105`: the Poet label sits at x=820 while the Poet is at x=740, which centres it under the lectern. This is intentional, but `POET · WRITING 0.6` ends close to the safe-area edge at about x=910. Fine, but worth knowing if the sheet is reused.
5. `src/kit/figures/Bucket.tsx:376`: `bow = (ry - rim) * 0 + 12` is dead arithmetic. Fix: `const bow = 12;`.
