# Task 4 review: Ep03 scenes 7-11 plus beat 4 fix

Spec verdict: PASS (✅). Quality verdict: GOOD. Findings: 0 Critical, 0 Important, 4 Minor.

`npm run typecheck` passes. Kit, Ep01, Ep02, `episodes/` and `public/` have no files newer than the Task 3 report.

## Spec checklist
- ✅ Scenes 7-11 match the script table (stage freeze + brick stamp + sour note; NO MUSIC sign then red-shoed climb to chapel; calendar to SEPTEMBER and last dancer sits; three flip cards and two scholars; dusk square and one shoe tap). `Ep03.tsx` swaps all five in; the placeholder is gone.
- ✅ Ink palette only. Washes and dims are navy or paper at partial opacity.
- ✅ Safe area: captions, cards, slab and calendar type sit inside y 154-1498, x<950. The one exception is the Beat 7 stamp overshoot (M1). The calendar nail above y 154 is decoration.
- ✅ Weary, never mocked. The held dancer and strongmen in Beat 7 keep their tired faces, the pilgrims in Beat 8 are weary and dazed, and the last dancer in Beat 9 relieves. The joke in Beat 7 is the stamp on the council's cure, and the sour fife note is the only thing still moving.
- ✅ Question marks stay: FAMINE?, FEAR?, MASS HYSTERIA? (beat10 f215).
- ✅ Shoe tap synced: `sfxLocal(11,"tap",164)` equals 1811-1647. The toe lifts over 7 frames, snaps on the tap frame and taps once.
- ✅ SFX atFrame values are absolute. Scenes derive local cues through `sfxLocal`; I checked Beat 7 slam 12 and sour 18, Beat 8 stamp 10 and bell 112.
- ✅ File sizes: the largest is `parts/Props.tsx` at 257 lines. All scenes are under 150, and the shared parts are in `scenes/parts/`.
- ✅ No scene imports another scene. Scenes import only `parts/`, the kit, and ep01's `Backdrop` part, as Tasks 2-3 do.
- ✅ Ep01, Ep02, kit, `episodes/` and `public/` are unchanged.
- ✅ Beat 4 fix: front-row feet end at about y 1325 and Troffea's shoes at about y 1352 in both `ep03-beat04.png` and `ep03-beat04-f150.png`. The caption plate starts at about y 1357, so every foot clears it. The margin on Troffea is only about 5 px, but it is a clear pass.

## Findings

### Minor
- M1: `src/episodes/ep03/scenes/Beat07DidNotHelp.tsx:37,66` (the `slam` 1.35 scale on top of the kit Stamp's own thump). On f12-13 the stamp reads "ID NOT HELP" cropped by x>950 and the left edge (see `ep03-beat07-f12.png`). It is 2 frames (about 0.07 s) inside a paper flash, and it settles inside the safe area by f15. I judge it acceptable as a stamp overshoot. If it needs tightening, change the 1.35 to 1.15, or start the slab narrower.
- M2: `src/episodes/ep03/scenes/Beat07DidNotHelp.tsx:46` and `parts/Props.tsx` `SourNote`. After f20 the sour note rises past the bagpiper's head and tucks under the stamp slab (`ep03-beat07.png`), so it half-hides behind the slab. Fix: cap the note's rise below the slab's bottom edge (about y 620), or draw `SourNote` above the slab layer.
- M3: `src/episodes/ep03/scenes/parts/StageSet.tsx` and `Beat06Stage.tsx` duplicate their layout. Beat 7's invisible cut depends on the two staying in step. Fix: when next touching beat 6, make it consume `StageSet`.
- M4: `src/episodes/ep03/scenes/Beat11Mystery.tsx:12` (`SHOE`, scale 8) and `Beat10Why.tsx`. The scaled-up kit shoe reads rounded and modern. In Beat 10 the upper half is empty paper before the first card (f40). Both are cosmetic and need no fix before render; if desired, narrow the toe in a dedicated `RedShoe` path, and nudge the scholars or the "?" up.

No Critical or Important findings.
