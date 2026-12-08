# Task 4 review: Ep 2 scenes 7-11 and the Task 3 fixes

Spec compliance: ✅ (all requirements met; no blocking gaps)
Quality: approved
Counts: Critical 0, Important 0, Minor 5. `npm run typecheck` passes.

## Spec compliance

| Requirement | Verdict | Evidence |
|---|---|---|
| Beat07Bribe.tsx, Beat08Train.tsx, Beat09Embarrassed.tsx, Beat10Again.tsx, Beat11NotForSale.tsx created and wired in Ep02.tsx | ✅ | Ep02.tsx diff; placeholder import dropped |
| Beat 7: whisper, envelope slides, Poisson and wife nod "Of course!" | ✅ | Beat07Bribe.tsx:135-206, ep02-beat07*.png |
| Beat 7 reads as a comedic twist, not an endorsement | ✅ | brick "CROOKED OFFICIAL" plate, "OF COURSE!" bubble, Lustig winks at the viewer; the punchline is that the bribe sold the con |
| Beat 8: briefcase snaps shut, steam train leaves with Lustig waving, tower recedes | ✅ | Beat08Train.tsx, ep02-beat08-f100.png (train, window wave, receding tower) |
| Beat 9: Poisson with a crumbling SOLD deed, hides under his hat, blank police poster | ✅ | Beat09Embarrassed.tsx, Deed.tsx, ep02-beat09.png |
| Beat 10: second table, whistles, gendarmes burst in, empty spinning chair, hat out the window | ✅ | Beat10Again.tsx, ep02-beat10-f185.png |
| Beat 10: no one hurt | ✅ | gendarmes only run, whistle and stand; no contact; no props thrown |
| Beat 11: tower at sunset with sunburst, small NOT FOR SALE sign on its base | ✅ | Beat11NotForSale.tsx, ep02-beat11-f135.png |
| Safe area (top y<154, bottom y>1498, right x>950): no type | ✅ | all type (signs, bubbles, deed, poster, plates) sits inside x<950 and y 154-1355; only decorative art crosses (chandelier chain, rays, train exit) |
| Palette inks only | ✅ | grep finds no hex or rgb literals in the new files; all fills use `ink.*` and the `ht-*` halftone patterns |
| Fonts: Anton for titles, Oswald for tags | ✅ | `titleFont` and `bodyFont` used throughout |
| No "Why Does That Happen?", GoAbroad or host | ✅ | none present |
| Ep 1 unchanged; episodes/ and public/ untouched; no kit changes | ✅ | diff touches only src/episodes/ep02; the report states `find src/kit -newer` is empty |
| Files over about 350 lines are factored into parts/ | ✅ | largest new file is 143 lines |
| Total runtime | n/a | controller ruling, not re-raised |

### Task 3 review fixes

| Fix | Verdict | Evidence |
|---|---|---|
| M-4: Guest/GUESTS moved to scenes/parts/ | ✅ | new parts/Guests.ts; Beat04 and Beat05 import from it; no remaining import from Beat04Invite; typecheck clean |
| M-2: "7,000 TONS" no longer strikes through the tower, "300 M" dropped | ✅ | Blueprint.tsx: tower moved to the left fifth, dimension line and "300 M" removed. Stamp at BP.cx+92, 56 px (Beat05Pitch.tsx:79). ep02-beat05-f195.png shows the stamp right of the tower and clear of it |
| M-3: beat 5 chandelier below y=154 | ✅ | `len={248}` scale 0.85, winTop 500. Flame tips are at about y 170 in f195 and about y 200 in the mid-frame still. Only the chain crosses the top band |
| M-1: ParisSkyline useMemo deps | ✅ | ParisSkyline.tsx:142-143 now use `near[0], near[1]` |

## Findings

### Minor

1. **Beat05Pitch.tsx:79, the stamp overhangs the blueprint.** In ep02-beat05-f195.png the "S" of "TONS" and the stamp frame end about x 765, past the sheet edge (about x 735), and sit on the right dealer's shoulder. It still reads. Fix: lower `x` to `BP.cx + 70`, or make the font size 52.

2. **Beat07Bribe.tsx:161-168, Lustig's pointing hand touches Poisson's cheek.** In ep02-beat07.png the pointing fist lands on Poisson's face (the implementer noted this). Fix: for the "point" pose, move Lustig to `LUSTIG_X - 20`, or move Poisson to `POISSON_X + 20`.

3. **Beat10Again.tsx:530-542, the gendarmes cover both dealers.** After they arrive (ep02-beat10-f185.png), the dealers' faces are mostly hidden. The shocked reactions the report relies on are barely visible. Fix: stand the gendarmes about 60 px further out (`g1x` end 150 -> 100, `g2x` end 815 -> 870, which stays under x 950), or seat the dealers closer to the table centre.

4. **Beat08Train.tsx:321, the passenger is small.** Lustig at the window is about 90 px wide in the f100 still. It reads, but only just at phone size. Fix: raise the passenger scale 0.55 -> 0.65 if the window frame allows.

5. **parts/Placeholder.tsx is now dead code.** Nothing imports it (grep). Fix: delete the file.

## Verdict

Approved. No Critical or Important issues. The Minor items are polish only and can be done now or deferred.
