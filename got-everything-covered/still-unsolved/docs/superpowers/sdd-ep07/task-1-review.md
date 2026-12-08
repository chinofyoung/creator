# Ep07 Task 1 review: evidence art and kit sheet

**Spec verdict: ❌ (one Important geography defect, fix before Task 3 builds on it)**
Everything else in the brief is covered. Counts: Critical 0, Important 1, Minor 4.

## Spec coverage

- All 8 scenes exist and are re-exported from `src/kit/scenes/index.ts` (append-only, 4 lines).
- `WorldRouteMap` has `progress` and `labels`; it also has `planned` and `ring`.
- `RadioSet` has `dim`. Anchors are exported: `WORLD_ROUTE_POINTS`, `HOWLAND_POINT`, `NIKUMARORO_POINT`, `SONAR_BLOB`.
- `KitSheetEp07` is registered in `src/Root.tsx:35`. `still:kit07` is in `package.json:17`.
- Each file is under 240 lines (max 199). There are no episode imports and no raw hex outside the `D0`–`D6` tones and the kit inks. RED appears only on the route line and head dot.
- The kit-sheet `labelSize` is 34, which meets the 32 minimum. No faces or figures appear; silhouettes only.
- The Ep06 kit-sheet md5 is `ad285e996d50bc924323469ff880eb84`, matching the implementer's claim for the file currently on disk. I did not re-render.
- The kit-sheet overlays use `ring={false}` / `labels={false}` under red MarkerCircles, so no red circle is stacked on a built-in ring.

## Controller observation: confirmed

**Important: `src/kit/scenes/earhart-map.tsx:154`.** The built-in `HOWLAND` tag is placed at `x=hx-196, y=hy-92`.
- Howland sits at X(183.4)=751, Y(0.8)=320.
- The tag therefore spans x 555–740, y 228–279. That is lon ~98°E–178°E and lat ~+41°N to +19°N.
- It sits over Southeast Asia, China and Japan, about 90 px above the equator.
- There is no leader line, so the tag reads as labelling Southeast Asia. On the kit sheet it sits directly above the LAE tag and Borneo.
- Howland is actually 2,556 mi east of Lae, at about 0.8°N, 176.6°W. The dot itself is correct (lon 183.4, lat 0.8).
- `labels` defaults to true, so any later task that uses defaults ships a wrong geography label.
- **Fix:** put the tag next to the dot, for example right-aligned to the dot just below the equator in open ocean at `x≈hx-190, y≈hy+14`, and keep it clear of the LAE tag at x 557–648. Or add a leader line to the dot. Alternatively, drop the built-in HOWLAND tag and expose only the anchor, since Task 3 overlays a Typed tag anyway.

## Geography and history checks

- **Route:** correct. Oakland → Tucson → New Orleans → Miami → San Juan → Paramaribo → Natal/Fortaleza → Dakar → Fort-Lamy → Khartoum → Massawa/Assab → Karachi → Calcutta → Rangoon/Bangkok → Singapore → Java → Darwin → Lae, all eastward. At `progress=0.4` the head is in Brazil.
- **Lae and Howland:** Lae (147°E, 6.7°S) and Howland (176.6°W, 0.8°N) coordinates are right. The planned Lae → Howland dash leg is right.
- **Electra:** `earhart-shapes.tsx:10-34` has a twin-engine plan view with twin fins at the tailplane tips, which is correct for the 10E. The climbing pose avoids crash imagery.
- **Floatplane:** `earhart-shapes.tsx:40` is an O3U-style single-float Navy scout biplane. That is period-correct for the search.
- **Nikumaroro:** a ring atoll with a lagoon and two channels. It is generic, not the real shape (see Minor 1). It is acceptable as a theory-card print.
- **Sonar:** a plane-shaped blob with no type on the print. The "2024 SONAR TARGET" tag makes no plane claim, and the VO and RULED OUT stamp carry "rocks". The reveal is clearly intended.
- **"7,000 MI TO GO":** matches beat 3 and the Facts (about 7,000 remained). It is a typed overlay only (`KitSheetEp07.tsx:82`). Its anchor was verified on the sheet.

## Quality findings

**Minor 1: `earhart-map.tsx:172`.** The Nikumaroro rim is a symmetric oval with two channels, not the real irregular kidney or triangular outline. It is harmless for a small card, but it should not be presented as a map.

**Minor 2: `earhart-map.tsx:79-89`.** Built-in tag size is 38 in an 800-wide box, so it is about 32.3 px effective only at a print ≥680 px wide. This is borderline, and the report discloses it. Any narrower print fails the ≥32 rule, so Task 3 must use `labels={false}` there.

**Minor 3: `earhart-map.tsx:151-156`.** `labels` is a single boolean for both tags. LAE cannot be shown without HOWLAND. Splitting it or removing the HOWLAND tag would resolve this and Important 1.

**Minor 4: `earhart-map.tsx:72-77`, `earhart-sea.tsx:46`, `earhart-objects.tsx:97`.** The anchors are fractions of the 800x620 box and are exact only in a 800:620 element. With `slice` in other aspect ratios, overlays drift. This is the same convention as earlier episodes and is documented. Task 3 should size the prints at about 800:620.

## Shared kit

Only appended re-exports plus the Root and package.json lines. There is no behaviour change to the shared kit.
