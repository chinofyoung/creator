# Task 3 review: Ep 2 composition and scenes 1-6

## Spec compliance: PASS (with one inherited constraint breach, see I-1)

| Requirement | Result |
|---|---|
| `src/episodes/ep02/Ep02.tsx` + `timeline.ts` with `VO_SEGMENTS` 1-11 and re-measure note | ✅ (timeline.ts:1313-1325 note; segment counts match caption phrase counts) |
| Scenes `Beat01Hook`..`Beat06Poisson`, parts in `scenes/parts/` | ✅ |
| Reuse Ep1 Backdrop by import; nothing moved to kit without Ep1 impact | ✅ (only a Captions tweak; md5 proof for Ep1 beats 1/4/6) |
| `Root.tsx` Ep02 composition | ✅ |
| `package.json` `stills:ep02`; stills script handles ep02 | ✅ |
| Same interfaces: `BeatProps`, Sequence/Audio, absolute SFX atFrame, end-card SFX, kit Captions/EndCard | ✅ (Ep02.tsx:67-114) |
| Beats 7-11 placeholders | ✅ |
| Typecheck | ✅ (re-run, clean) |
| Beat 1 hook: ribbon + giant TWICE, navy sunburst, tower silhouette | ✅ |
| Beat 2: "1925 · PARIS" stamp, dapper Lustig tipping hat with wink, Paris skyline | ✅ |
| Beat 3: newspaper, headline "TOWER IN NEED OF REPAIRS", rust flakes | ✅ |
| Beat 4: letter + wax seal + MINISTRY stamp, cut to hotel with chandeliers, 4-5 bowler dealers | ✅ (5 dealers) |
| Beat 5: finger-to-lips, blueprint with "7,000 TONS", dealers lean in with coin eyes | ✅ (stamp legibility, M-2) |
| Beat 6: round eager Poisson, wife arms crossed, eyebrow raised | ✅ |
| Tower recognisable (3 tiers, lattice, arches) at phone size | ✅ beats 1-4, 6 |
| Quote marks render in Oswald, quotes stay with words, chunks align to VO segments | ✅ (curly quotes, `endsPhrase` fix; beat 5 still shows `TOP SECRET.”`) |
| No exact sum / dealer count stated | ✅ |
| Palette strictly from `ink`; Anton titles / Oswald body | ✅ (only literal hex: `#000` composition bg, Ep02.tsx:58, same as Ep1 pattern) |
| Safe area: captions bottom 1470; key content x<950, y>154 | ✅ (decor only in bands) |
| `episodes/`, `public/` untouched; no file over 350 lines | ✅ (max 212, Captions) |
| Ep1 unchanged | ✅ per md5 of three stills; Captions changes are identity for quote-free text (code inspection agrees) |
| SFX absolute atFrame / paths relative to public | ✅ (stamp@203/504/731, paper@310 etc. align with scene cues) |

## Quality: APPROVED (minor items optional; I-1 needs a controller decision)

### Critical
None.

### Important

**I-1. Total runtime 64.5 s (1936 frames) breaches the 55-62 s global constraint.**
`episodes/ep02-eiffel-tower/timeline.json` totalFrames=1936 (beats end at 1846 + 90-frame end card). Ep1 was 1819 (60.6 s). This is inherited from Task 2's timeline (Task 3 correctly consumes it and was told not to touch `episodes/`), and the composition is driven by it, so it will fail Task 6's ffprobe check. Fix (controller / Task 4 or a timeline tweak): trim beat padding (beats 1, 7, 8, 10 hold the most tail; e.g. cut ~75-120 frames total, targeting <=1860 frames) or shorten the end card, and regenerate timeline.json. Scenes 1-6 cues are all `segLocal`-relative so they will survive a tail trim, but beats whose scene durations shrink should be re-eyeballed.

### Minor

- **M-1. `ParisSkyline.tsx:142-143`**: `useMemo` deps include `near` (an inline array literal at every call site) so memo never hits and layout reruns each frame. Output is deterministic so no visual bug. Fix: depend on `near[0], near[1]`.
- **M-2. `Beat05Pitch.tsx:478` / `Blueprint.tsx:656`**: mustard "7,000 TONS" stamp overlaps the blueprint's tower and the "300 M" label ("3.0 M" is visibly cut), reducing punch. Fix: move the "300 M" label/dimension to the left of the tower or drop it (implementer already flagged it as optional), and consider a paper-coloured stamp or an offset `x` so the tower is not struck through.
- **M-3. Beat 5 chandelier candles (`Beat05Pitch.tsx:447`)** enter the top 154 px band (candle tops y~85). Decorative only, but lowering `len` from 170 to ~215 clears it.
- **M-4. `Beat05Pitch.tsx:12` imports `GUESTS` from `Beat04Invite.tsx`** (a scene importing another scene). Move `Guest`/`GUESTS` into `scenes/parts/` (e.g. `Guests.ts`) before Task 4 reuses it for beats 7 and 10.
- **M-5. Beat 5 table reads as a podium** (self-noted). Acceptable; if Task 4 revisits, widen the table top toward x0=60/x1=890.
- **M-6. Prop outlines use 3-7 px strokes** (e.g. `Props.tsx`, `Hotel.tsx` chandelier/drapes) versus the OUTLINE_W 8 global. Matches the Ep1 prop treatment visually and is not noticeable at phone size; note only.
- **M-7. Beat 1 right-hand skyline** extends into the right 12% band (decorative; noted by implementer). No action.
- **M-8. Caption chunk splits ending on "SOME"/"HIS"** are kit behaviour shared with Ep1; leave.

## Visual check (stills beat01-06 + extras)
All six scenes are legible and in-palette; tower reads clearly in beats 1 (inked silhouette against sun), 2, 3 (rust), 4 (window) and 6 (bubble). No collisions of captions with key art; faces/eyes (coins, wink, suspicious brow) read at scale. Beat 6 "?" sits at x~890, inside the safe area. No gore; no shaky factual claims (beat 3 "300 M" is the only numeric detail, plausible, optional).
