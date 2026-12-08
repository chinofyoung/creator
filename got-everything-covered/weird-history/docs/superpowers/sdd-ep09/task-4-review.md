# Task 4 review: Ep09 scenes 7–11 plus the three Task 3 fixes

Reviewed: brief, report, review package, stills (beat 1 f232, beats 7–11), timeline.json, Ep09.tsx audio code, and the kit Onoda `handOver`/`salute`/`shake` poses. No tests re-run and no source edited.

## 1. Spec compliance

| Item | Result |
|---|---|
| Palette `ink` only | ✅ No hex or rgb literals in the new scenes or parts. |
| Type and safe area | ✅ Tags, stamp, map labels and captions are all within y 154–1498 and x ≤ 950 in the stills. The map's top is at about y 195. |
| No "Why Does That Happen?", GoAbroad or host | ✅ grep is clean. |
| Beat 7 sober | ✅ Dusk island silhouette, row of small mustard flames and flowers on the shore. No figures, no weapons, no SFX, no camera move. The held pause is 37 f (1.2 s) after the VO ends at f140. |
| No combat; rifle never aimed | ✅ The rifle is only upright in beats 8–10 and slung in the salute. |
| Facts | ✅ "about thirty" is hedged, 1974, Suzuki, a bookseller, the March 9 stamp, the sword. The rifle is not shown being handed over in beat 11 (see M3). |
| Caption sync | ✅ Cues use `segLocal`/`segEndLocal`. Beat 8 "found him" cue is at f142 and the rustle SFX at local 144. Beat 10 stamp is at f126 via `sfxLocal`. |
| Salute then sword handed over | ⚠️ Technically satisfied (salute until f63, `handOver` from f64), but the hand-over does not read well. See I1. |
| Beats 7 and 11 silent except the VO and the end-card ding | ✅ `sfx: []` for both; the ding is at 1773. |
| ≤ 66 s | ✅ 1857 f = 61.9 s. |
| SFX at absolute frames; per-entry volume honoured | ✅ `s.volume ?? ambient default`. |
| Rustle capped and faded | ✅ `CAPPED`, last 10 f. |
| Jungle bed about 0.3 and looped within beats | ✅ Back-to-back 120 f copies up to the beat end, with a 10 f fade-out on the last frames. The Remotion `volume` callback is Sequence-relative, so the math holds. |
| Files ≤ 350 lines; parts split; no scene imports a scene | ✅ Largest file is 142 lines. Scenes import only `parts/` and kit files. Beat 10 imports `ep05/scenes/parts/Rivals` and Beat 7 imports `ep01/scenes/parts/Backdrop`; both are parts, not scenes. |
| Task 3 fixes (a) rifle, (b) comment, (c) loop | ✅ (a) the muzzle clears "29" in the f232 still; the Y/cap contact is a separate pre-existing item (M1). (b) the comment is correct. (c) done. |

Spec verdict: ✅ with the I1 caveat on the final-beat sequence.

## 2. Quality findings

### Critical
None.

### Important

**I1. Beat 11: the "bow / hand-over" does not read as a hand-over. `scenes/Beat11Over.tsx:329,364`; kit `figures/Onoda.tsx` `case "handOver"` (lean 12, tilt 14).**
- **Stills:** `ep09-beat11-f100.png`, `f70`, `f175`.
- **Tilt:** the whole body tilts about 12–15° forward from the hip while the legs stay planted. The torso is a rigid slab, so the silhouette kinks at the hip and the coat hem shears. It reads as a stiff lean or slump rather than a respectful bow.
- **Sword:** it is held upright beside the face, with both hands stacked on the scabbard. That is "holding a sword at attention", not "offering". No recipient is in frame, so nothing says "handed over".
- **Face:** the stern salute face cuts to the kit's neutral expression, which is a smile with red cheeks. A smile on a bow that is meant to mark surrender sits oddly against the "dignity, not comedy" brief.
- **Motion:** the switch from `salute` to `handOver` at f64 is a hard pose cut with no tween. The final pose then sits static for about 116 f (3.9 s).
- **Verdict:** the sequence reads as salute, then sword, but not as the sword being given. Consequence: the final beat's emotional payoff, which is the review focus, is weakest at the moment it matters.
- **Suggested fixes, in the ep09 dir only:**
  - Wrap the `Onoda` in a `<g transform=rotate(-6, x, GROUND)>` to halve the visible tilt. Alternatively, draw the sword in-scene, laid across both open palms horizontally at the end. Brief note: the kit says the pose is never level, so keep the sword angled.
  - Add a 6–8 f crossfade or a brief `stand` pose between the salute and the sword.
  - Optionally add a small slow settle or sway during the hold so the final 3.9 s isn't frozen.
  - If the smile stays, it needs to be the deliberate choice; I would prefer a neutral face (shake pose, phase 0) with the sword prop drawn in-scene.

**I2. Beat 8: Onoda's entrance is a fast glide with a rapid hop. `scenes/Beat08Found.tsx:177–179`.**
- Onoda moves 470 px in 28 f (peak about 25 px/f after smoothstep), in a frozen `shake` pose.
- `|sin(t·π·4)|·10` gives four 10 px hops in 28 f, about 4 Hz.
- That reads as a sliding, bouncing figure rather than a stern man stepping out of the jungle. At the "found him" beat it risks a comic undertone.
- Not viewable from stills; the entrance should be checked in a frame run. Suggested fix: lengthen the entrance (about 45 f, from f124 to 170), cut the bob to 2 hops at about 6 px, or drop it.
- The beat has no room to lengthen after f160 (beat ends f175). The entrance can start earlier (f110) without breaking the sync, because he is off-frame until about f122.

### Minor

**M1. Beat 1 cap touches the "Y" at the end of the push-in. `Beat01Hook.tsx`, `ep09-beat01-f232.png`.**
- The helmet top overlaps the stem of the "Y" in "YEARS" at about (420, 640). The rifle fix worked.
- Pre-existing and brief, but cheap to fix: lower Onoda or the sun by about 30 px, as the implementer suggested. The hook is the first impression, so I would do it.

**M2. Jungle loop seams. `Ep09.tsx:68–73`.**
- Copies are butt-joined with no crossfade. The report notes jungle.wav is about 8–11 dB quieter at the ends.
- The result is a soft dip every 4 s at 0.3 volume under the voice, audible only in VO gaps. Acceptable.
- Optional: overlap the copies by 6 f with complementary fades.

**M3. Beat 11: the rifle is never shown being given up.**
- The script and facts say "sword and rifle", but only the sword is shown, and the rifle simply vanishes at f64. It is acceptable under the script's "hands over his sword" visual row.
- Optionally, lean the rifle against the hut or trees in the foreground, or note the omission.

**M4. Faces in beats 8–10.**
- The stern workaround (shake pose, phase 0) reads as scowling, with brows pushed down. It is in-brief and sober, but across three consecutive beats he looks angry rather than wary. Beat 11's smile then becomes a bigger swing. Consistent with I1.

**M5. Beat 9 map card closeness. `Beat09Refuses.tsx`, `ep09-beat09-f150.png`.**
- The card's bottom edge sits about 15 px above Onoda's cap, and the foliage band tucks under it. It is tight but legible. The map "Philippines" outline is rough; "LUBANG" is clear.

**M6. Beat 10: Taniguchi is smiling while reading the order. `ep09-beat10-f150.png`.**
- It is the kit's default expression, and it slightly undercuts the gravity of the moment. A kit gap, not a scene bug.

## Comments on the implementer's concerns

- **Loop volume dips:** agree, minor and acceptable (M2).
- **Beat 1 cap touching "Y":** real, visible in the f232 still. Fix is cheap (M1).
- **Stern face in 8–10:** acceptable and in-brief, but it makes beat 11's smile more jarring (M4, I1).
- **Slide-in step bob:** I would not wave this through. I rate it Important (I2).

## Verdicts
- Spec verdict: ✅ (with the I1 caveat on the final-beat sequence).
- Quality verdict: ⚠️ Approved with fixes. Beat 11's pose and hand-over (I1) and the beat 8 entrance (I2) should be addressed before delivery.
- Counts: Critical 0 / Important 2 / Minor 6.
