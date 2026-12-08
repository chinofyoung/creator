# Task 4 review: Ep08 scenes 7-11

Reviewed: brief, implementer report, review package diff, stills ep08-beat07..11 (all variants), timeline.json, `timeline.ts` VO_SEGMENTS, `Ep08.tsx` audio logic, SFX durations (ffprobe, read-only). No tests re-run, no source edited.

## 1. Spec compliance (vs brief)

| Item | Result |
|---|---|
| Five scenes created and swapped into `Ep08.tsx`; Placeholder removed | ✅ |
| Beat 7: US camp grows (tents, cannon, rank), fleet 3 -> 5 ships, tags "461 TROOPS?" and "~2,000 MEN?" tick upward, both hedged | ✅ |
| Beat 8: Baynes (bicorne, epaulettes) lowers telescope, shakes head; gunner's lit match gently blown out; no quote text | ✅ |
| Beat 9: calendar 1860 -> 1872, camps toast at a shared table, crossed cricket and baseball bats | ✅ (clink lands on toast sfx at local 135; flips span "for twelve years") |
| Beat 10: Kaiser Wilhelm I (white mutton-chops, spiked helmet) taps map, island turns navy, "SETTLED · 1872" stamp on stamp sfx (local 111) | ✅ |
| Beat 11: framed pig portrait with laurel, "THE ONLY CASUALTY", gentle "salute" | ✅ with note (salute is a mug toast; see concern 1) |
| Length: total 1779 f = 59.3 s (target 55-62) | ✅ |
| Palette `ink` only; US navy/navy2, British brick redcoats / navy RN; pig black Berkshire | ✅ (stills: uniforms unmistakable; pig snout brick-pink, paper face patches) |
| Type: Anton titles, Oswald tags/captions; safe area (y 154-1498, x<=950) | ✅ (tags x 120-820, stamp ~x 200-850, plaque 230-720, captions y 1360-1470) |
| No "Why Does That Happen?", GoAbroad, host; Baynes not in quotation marks | ✅ |
| Never show shot pig hurt; memorial affectionate | ✅ (smug living portrait, twinkles, soldiers' toast) |
| Facts: Baynes refused to engage; cordial camps, shared holidays and sports; Kaiser Wilhelm I 1872, islands to US; troop numbers hedged | ✅ |
| Audio rules: ships capped at beat end with 10 f fade (`CAPPED`); ding honours 0.5 (`s.volume ?? ...`); ding ends 1678 < 1689; toast ends 1387 < 1402; no SFX overrun | ✅ |
| Files <= ~350 lines, helpers split to `parts/` (Escalate 132, Years 110, largest scene 110) | ✅ |
| No scene imports another scene (imports are `parts/` helpers and kit only; some cross-episode, see M5) | ✅ |
| Kit untouched, Ep1-7 regression (byte-identical or noise <= 8/255) | ✅ per report (not re-run) |

**Spec verdict: ✅ PASS.**

## 2. Quality findings

### Critical
None.

### Important
None.

### Minor

- **M1. Beat 8 gunner stands at the muzzle, not behind the carriage.** `Beat08Admiral.tsx:18-19` (GUNNER x=720, GUN x=560 facing "right"). In the stills (beat08-f130/f160) the gun's wheel and trail point toward the admiral, while the barrel end runs under the gunner's legs at x~790. So the Marine is standing in front of the muzzle, which is worse than the "behind the carriage" the implementer describes. A child will not read it as wrong, and the gag (blowing the match out) still lands. Fix: move GUNNER to the trail side (x~430) or flip `facing`.
- **M2. Beat 8 match is blown out ~35 f before the line ends.** `Beat08Admiral.tsx:30` `blow = wasnt + 34` = local 124, while the line "He wasn't starting a war over a pig" runs 90-159. The flame is out by ~136, before "over a pig", so the puff lands on "starting a war", not on the punch word. Suggest `wasnt + 52` or so.
- **M3. Beat 7 cannon is hidden behind a rank soldier.** `Beat07Escalate.tsx:37` (cannon x=500, y=1165) vs `:42` (RANK 470, y=1335, 0.62). In beat07-f150 the barrel pokes out behind soldier 3's head, so it looks like a tube on his shoulder, and the "cannons" part of the escalation is lost. Shift the cannon (e.g. x~380, between soldiers 2 and 3) or the rank. Also: warship hulls are navy on a navy sea (low contrast, held up by strake and flags) and overlap heavily by f150. Reads as "crowded", which suits escalation.
- **M4. Beat 10 occlusions.** The Kaiser stands over "VANCOUVER IS." and the compass (map label cropped to "UVER IS."), and hides the wobbling-then-settled dotted border at the left of the island (only a sliver of red dots shows at beat10-f130), so the "border swings to Haro Strait" beat isn't clearly visible. The spike of his helmet touches the SETTLED stamp bottom (`Beat10Kaiser.tsx:71, 77`). The navy island and the stamp carry the payoff, so cosmetic only.
- **M5. Beat 11 payoff is modest.** `Beat11OnePig.tsx:26-27` plaque type is 44 px (smaller than the captions) and ~490 px wide in a 1080 frame, and the pig never reacts on "One pig." (it keeps idling; no jolt or push). It does land: plaque springs in at local 72 (2 f before the word at 74), soldiers lift on 78, hold is 43 f after VO ends at 96, and the ding at 98 triggers twinkles. A 54-60 px plaque, or a pig wink/nod at 74, would sharpen it. Also no still captures f74-96 (the "One pig." caption over the plaque); beat11-f120 is after the voice ends, so the caption/plaque coexistence is unverified. Caption y (1360+) vs plaque y (~1130) cannot collide, so low risk.
- **M6. Cross-episode imports.** Scenes import `parts/` from ep01/ep03/ep05/ep06 (Backdrop, Props, Rivals, Meadow). Not a scene-to-scene import, so it passes the rule, but Ep08 breaks if those helper files change. Same pattern as beats 1-6, so consistent. Beat 7's fixed offsets (+38, +80) are documented inline and sit within a few frames of the proportional word estimates (about 75 and 117 vs 70 and 112), so acceptable. If the VO is ever regenerated they need re-checking alongside VO_SEGMENTS.

### Comments on the implementer's concerns

1. **Salute as mug toast: accept.** The kit has no salute pose and may not be edited. Both soldiers raising a beer to the portrait reads as affectionate, matches the comedic tone, and echoes beat 9's friendship. No change needed; the brief's "gentle salute" is satisfied in spirit. Nit: mugs appear from nowhere (no table prop in the beat).
2. **Beat 7 fixed offsets: accept.** See M6; within tolerance, caption chunks align in stills.
3. **Gunner position: slightly worse than described.** See M1 (muzzle end, not behind carriage). Minor fix, optional.
4. **Cropped portrait: accept; looks intentional.** The pig reads as a bust portrait with laurel, smug and cute, and the oval is not clipped awkwardly in beat11-f120. No change.

### Review-focus answers
- **Final "One pig." button:** lands (plaque + toast + twinkles + ding + 1.4 s hold). Could be bolder (M5).
- **Caption sync:** good. Calendar flips span 66-102 (voiced "for twelve years"); clink at 135 on the toast sfx; Kaiser taps on "settled it"; stamp at 111 on the stamp sfx; the beat 8 blow is the only noticeably early cue (M2). Total 59.3 s.
- **Two sides distinguishable:** yes. Navy forage caps and wedge tents vs brick coats, shakos, and brick-striped bell tents; RN admiral in navy and white.
- **Warships read as 1850s steam-and-sail:** yes. Funnels with smoke, full sail plan, Union flags, gun ports (beat07 stills).

**Quality verdict: ✅ APPROVED. 0 Critical, 0 Important, 6 Minor.**
