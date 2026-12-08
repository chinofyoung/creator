# Task 3 review: Ep07 composition and scenes 1-6

**Spec verdict: PASS**
**Quality verdict: FAIL** (one Important, a small fix; no Critical)

Counts: Critical 0, Important 1, Minor 6.

## Checked and fine

- Scenes 1-6 match the script/visual table: title slam over sunburst with a dark foamy wave over Georgian roofs (1); date stamp, brewery facade, cutaway to vats (2); hoop slide, worker shrug and note (3); bow, burst, chain with flashes (4); wave through the wall, "15 FT?" hedge, surge left to right (5); two houses fold, then Tavistock Arms side wall breached (6).
- Tone: no person is in or near a wave. Workers appear only in beats 2-3, before the burst. Beats 4-6 have no gags. Beer reads as porter: dark halftone body, paper foam crest, mustard highlights. It is distinct from Ep 4 molasses.
- Safe area: all type is inside y 154-1498 and x<=950 in the stills (title ribbon, date stamp, "15 FT?" label, facade and pub signs, caption plates).
- Palette: ink only.
- Captions: `CAPTION_LINES` uses `voStartFrame` plus `VO_SEGMENTS`, clamped to `voEndFrame`. Segment count equals phrase count for every beat (beat 4 merge of "it burst." is justified). Scene cues use `segLocal` and `sfxLocal` against the same data, so cue and caption stay in sync. Total is 1708 frames = 56.9 s.
- SFX, all absolute:
  - Wind honours the entry's `volume: 0.25` (`s.volume ?? ...`, Ep07.tsx:70). It loops in a Sequence capped at the end of beat 8 (`sectionEnd`, 1189), with fade-in and fade-out.
  - Rush starts at 718 (beat 5 local 98). It plays at 0.8, ducks to 0.5x at the beat-6 boundary, and fades to silence at 838. Its length (4.0 s = 120 f) was verified with ffprobe.
  - Beat 7 has no SFX.
  - `wall` at 809 overlays the rush tail correctly.
- Structure: every file is under 250 lines. No scene imports another scene. Cross-episode `parts/` imports follow Ep06 precedent. `Root` and `stills:ep07` are registered. tsc and the regression stills were reported clean.

## Findings

### Important

1. **Beat 4: the backdrop runs out at the left edge during the close-up.** `Beat04Burst.tsx:61`, with `VatHouse` in `parts/London.tsx:174-198`. `VatHouse` is only 0..W (1080) wide and the camera starts at z 1.5 focused on x=270. Between roughly f16 and f60 the area left of x=0 is exposed as a cream strip at x≈28-70 down the whole frame (see `ep07-beat04-f40.png`). It then closes up as the camera pulls back. The fix: give `VatHouse` optional `x0`/`x1` props (or default to about -700..1800 and y-top -800). Extend the brick, courses, floor and planks accordingly, then re-render beat 4 f16, f40 and f56. Check Beat03 and Beat02 too; they are covered today, but the change makes them safe.

### Minor

1. **`Ep07.tsx:44`: `SPILL.rush.len = 120` is a hard-coded clip length.** It silently breaks if rush.wav is regenerated. Derive it from the clip duration, or add a comment naming the 4.0 s source. `Ep07.tsx:50`: `CAPPED` is an empty array with a live branch (`:98-105`). It is acceptable as a Task 4 hook, but delete it if Task 4 does not need it.
2. **`Beat06Houses.tsx:85` and `ep07-beat06-f110.png`: the pub breach reads as a solid black hole.** Porter does not visibly pour through it. A cream circle artifact from the receding wave sits at x≈70-190, y≈1070-1250. Fix: lighten the breach interior with a halftone/porter fill and a small spill of foam at its base, or fade the wave remnant's inner crest earlier (`height` interpolation at line 44).
3. **`Beat05Wave.tsx:76`: the measuring rod stands in front of the far-side house (`ROD_X * Z` = 681), not beside the wave or the wall.** The "15 FT?" label sits on a rooftop, so it does not read as measuring the wave. Move `ROD_X` to the lane just ahead of the wall (about 440 in lane units, x≈640 on screen is still on the house, so move it left to about 330 → 480 on screen) or put a pale backing plate behind the label.
4. **Beat 5/6 upper sky (y≈154-500) is empty halftone** (implementer concern 1). It is acceptable, but a drifting cloud or a taller far-roof skyline (`FarRooftops` at `Beat05Wave.tsx:61`, `Beat06Houses.tsx:60`) would use the space cheaply. Optional.
5. **Beat 4 end debris is dense** (implementer concern 5, `ep07-beat04-f130.png`). The chain still reads. Optionally thin the stave count or fade the oldest staves in the last 30 frames.
6. **Indentation.** Children of `ParentScale.Provider` and the zoom `<g>` are not indented (`Beat05Wave.tsx:63-75`, `Beat06Houses.tsx:73-88`). Re-indent for readability.

## Implementer's five concerns

1. Empty upper sky: Minor (finding 4).
2. Cobble seam in beat 6: Minor and not visible in the stills (Ep04 precedent). No action.
3. Wall stub drawn in front of the wave: not a problem. It reads as the wave pouring through the gap (`ep07-beat05-f110.png`).
4. Audio not listened to: not Important. The code was verified by reading it (levels, caps, loop, spill and fade math are correct). A listen-through at the Task 5 render is still worthwhile, since the duck and wall overlap are the only part not checked by ear.
5. Busy debris in beat 4: Minor (finding 5).

None of the five is Important. The one Important finding (beat 4 edge exposure) was not in the implementer's list.
