# Task 3 report: Ep08 composition and scenes 1–6

**Status:** DONE_WITH_CONCERNS (minor; listed at the end).

Resumed from a stopped implementer. No kit files touched, nothing in `episodes/` or `public/` changed. No git, no worktrees, no subagents.

## Partial files inherited, and what I did with them

| File | State found | Action |
|---|---|---|
| `Ep08.tsx` (117) | Complete, Ep07 pattern | Kept as is. Verified audio rules against timeline.json and ffprobe. |
| `timeline.ts` (139) | Complete | Re-measured every VO clip with silencedetect; all segment boundaries match. Kept. |
| `scenes/parts/Placeholder.tsx` (19) | Complete | Kept. |
| `scenes/parts/Island.tsx` (211) | Complete, already held helpers for beats 4–6 | Kept; `BangCard` slam start reduced 1.8× → 1.5× so "BANG!" stays inside x ≤ 950 on the slam frames. |
| `Beat01Hook.tsx` (69) | Complete | Verified by stills; kept. |
| `Beat02Island.tsx` (65) | Complete | Verified by stills; kept. |
| `Beat03Potatoes.tsx` (78) | Pig hidden almost entirely behind the front potato row; upper ~55% empty sky | Re-laid out (see below). |

## Files

Created this session: `scenes/Beat04Bang.tsx` (93), `scenes/Beat05Offer.tsx` (91), `scenes/Beat06Landing.tsx` (100). Every Ep08 file is under 250 lines; no scene imports another scene.

Modified:
- `src/Root.tsx`: imports `Ep08` and `ep08Timeline`; `<Composition id="Ep08" …>` (1779 frames, 30 fps, 1080x1920) after Ep07. (Root already had the `CastSheetEp08`/`CastSheetEp09` stills from other tasks; untouched.)
- `package.json`: `stills:ep08`, plus the deferred `render:ep06` and `render:ep07` lines. JSON validated.

Cross-episode `parts/` reuse (precedent): Ep01 `Backdrop` (`enter`, `jolt`, `Layer`, `PushIn`, `SkyDefs`, `SkyBands`, `Sun`, `Ridge`, `raysDeg`, `rng`), Ep03 `ImpactTicks`, Ep04 `Flash`, Ep05 `InkedStamp`, Ep06 `Treeline`.

## Audio (Ep08.tsx)

- `SFX_VOLUME = 0.6`; `AMBIENT_VOLUME = { drums: 0.7, ships: 0.4 }`; per-entry `volume` wins (`s.volume ?? …`), so beat 6 ships plays at 0.3 and the beat 11 ding at 0.5.
- `CAPPED = ["ships"]`: ships.wav (3.0 s from 811) is capped at the end of beat 6 (841, 30 f) with a 10-frame fade, instead of running +60 f into beat 7.
- All other clips end inside their beat (ffprobe: oink 1.48 s → 498 < 504; bang 1.0 → 550 < 563; coins → 611; stamp 0.6 → 667; drums 3.0 → 817 < 841; toast 2.48 → 1386 < 1402; stamp → 1531; ding → 1678 < 1689; end-card ding → 1725).
- An audio-only WAV of frames 800–900 rendered without errors (scratchpad). Not listened to.

## VO_SEGMENTS

`ffmpeg -i public/ep08/vo/NN.wav -af silencedetect=noise=-35dB:d=0.18`. Re-measured this session; matches timeline.ts exactly. Segment counts equal caption phrase counts (beat 4 and the last phrases have no internal/trailing silence).

## Scenes (beat-local frames)

1. **Hook** (190 f): split sunburst navy | brick, kit `TitleCard` "AMERICA VS BRITAIN, OVER..." / "A PIG" on the slam (f2) with jolt; pig pops in sitting, a US infantryman (navy, kepi) and a Royal Marine (redcoat, shako, white X) march in from each edge; pig turns smug with a bounce on "Over a pig."
2. **Island** (168 f): stamp "1859 · SAN JUAN ISLAND" on f12; map card swings up on a mustard sunburst; the brick border keeps wobbling Rosario ↔ Haro; on "both countries claimed the land" a US pin then a British pin stab the island with ticks and jolts.
3. **Potatoes** (146 f): rebuilt layout: horizon 820, farmer Cutlar (1.95, glare) at left, fence, two back potato rows, the pig (2.0, munch, facing the farmer) fully visible in the patch with potatoes flying, a low front row only over its hind end. Camera drifts from farmer to pig; on the oink (f96) the pig hops and anger ticks pop over the farmer's hat.
4. **Bang** (59 f, gentle):
   - f0–23: the farmer exists ONLY as a solid ink silhouette (SVG flood filter over farmer, fence, trees and ground) against a big poster sun, rifle raised into the sun; rises 60 px into frame. No pig in this shot.
   - f16 (bang sfx): brick/mustard "BANG!" card slams (1.5× → 1), paper flash (0.85 → 0 over 6 f), jolt.
   - f24: cut, hidden behind the card, to a close-up of the potato patch; the card shrinks/fades out f29–36.
   - Leaves rustle hard and settle (decay over 22 f); a curly tail with its white tip pokes up between the leaves (the pig itself is clipped to a circle round the tail, sandwiched between back and front rows) and wiggles, then goes still at f42 (`tailStill`), held to the end.
   - No blood, no wound, the pig is never shown hurt; only its tail (and a sliver of black rump behind the leaves) is seen after the bang.
5. **Offer** (119 f): split sunburst again; Cutlar (1.8, offer) slides in left, Griffin (1.8, HBC coat, top hat, arms crossed) right. Name tags "CUTLAR" (navy) / "GRIFFIN" (brick, on his half-line) at y 300. On coins (f18) a big "$10" note pops above his hand and four mustard coins hop and spin. On "The pig's owner…" Griffin huffs (small bob); on the stamp (f86) a brick "$100" stamp slams above Griffin and the $10 note wilts and droops.
6. **Landing** (159 f): one panned seascape. A rowboat of two US rowers glides in to the beach; a third soldier marches up the sand on "American soldiers landed…" and plants the Stars and Stripes on the drum roll (f45, hop + impact ticks + jolt); tag "U.S. ARMY". On "The British sent warships." the camera pans 900 px right (treeline 0.4×, sun 0.15× parallax) as three black-hulled steam-and-sail warships (0.46 / 0.6 / 0.9, guns out, bobbing, Union flags) glide in from the right, staggered; tag "ROYAL NAVY" (brick).

Beats 7–11: `placeholderBeat(n)`.

## Verification

- `npx tsc --noEmit`: clean.
- Stills (sandbox off), viewed, in `docs/screenshots/`: `ep08-beat01..06.png` plus `beat01-f20`, `beat01-f170`, `beat02-f140`, `beat03-f110`, `beat04-f6`, `-f18`, `-f30`, `-f40`, `-f44`, `-f56`, `beat05-f30`, `-f100`, `beat06-f40`, `-f60`, `-f120`, `-f150`.
- Iterations:
  1. Beat 3: pig was buried behind the front row and the scene sat low; relaid out (above).
  2. Beat 4: the tail was a tiny blob in a wide shot; the close-up is now 3.2× patch, tail pig at 3.4×, placed so the curl clears the front leaves; added the sun to the sky.
  3. Beat 5: the note was drawn below the ground (sign error on `FARMER_NOTE_AT` y); fixed. Name tags moved from y 1420 (under the caption plate) to y 300; figures enlarged 1.55 → 1.8; `$100` stamp moved/resized so its slam stays inside x ≤ 950.
  4. Beat 6: "ROYAL NAVY" tag overlapped the parallaxing sun; both tags moved to y 300.
  5. `BangCard` slam start 1.8× → 1.5× (safe area).
- Safe area (settled geometry): beat 2 stamp x ≈ 71–879, y ≈ 190–390; beat 4 "BANG!" word ≤ x ≈ 900 even at slam; beat 5 tags y 270–330, x ≤ ~840, `$100` x ≈ 520–840 (≤ ~937 at slam); beat 6 tags y 270–330, x 170–750. Nothing at y<154, y>1498 or x>950 once settled.
- **Regression** (refs backed up to scratchpad, `render_beat_stills.mjs epNN --only 1`, results copied out, refs restored):

  | Still | Reference | Re-render |
  |---|---|---|
  | ep01-beat01 | 09e32b12… | same |
  | ep02-beat01 | 0dee9de8… | same |
  | ep03-beat01 | b4c6d986… | 1st 909120ed… (known AA case), **2nd same** |
  | ep04-beat01 | 2bbc1973… | same |
  | ep05-beat01 | 1b9f2a92… | same |
  | ep06-beat01 | f572bc59… | same |
  | ep07-beat01 | 340443a7… | same |

  `docs/screenshots/epNN-beat01.png` references unchanged. No PNGs in the project root.

## Concerns

1. **Beat 3 munch pose:** the kit's `munch` (head down, eyes shut in bliss) at a glance could read as a pig lying down; the flying potatoes, chewing and the hop on the oink carry "happily munching". A reviewer may want a head-up variant later (kit change, out of scope).
2. **Beat 4 is short (59 f):** the tail-goes-still moment gets ~35 frames after the cut (still at f42, held 17 f). It reads in the stills but is brisk; extending it means retiming in timeline.json.
3. **Beat 4 rump sliver:** the circular clip round the tail also shows a small black lump of rump behind the leaves. It reads as "pig behind plants", never as hurt, but isn't a perfectly clean tail.
4. **Stamps' slam frames** (beat 2's inherited "1859 · SAN JUAN ISLAND"): on the first ~3 frames of the 1.6× `InkedStamp` slam the stamp briefly exceeds the safe area, as in Ep07's date stamp. Settled geometry is safe.
5. **Beat 5 shows two $10 notes** (the figure's own small note in hand plus the big pop-up note). Intended as an emphasis pop-up, but could be seen as redundant.
6. **Audio not listened to**; ships cap and levels verified by code and a clean WAV render only.

## Fix round 1

Review: `docs/superpowers/sdd-ep08/task-3-review.md`. I edited only `src/episodes/ep08/`.

- **Important, fixed: the beat 3 pig read as asleep or hurt.** All changes are in `Beat03Potatoes.tsx`.
  - **Chew rhythm:** the pig now alternates poses on a 22-frame cycle. For 8 frames it uses `munch` (head dips). For the other 14 it uses `stand`, with the head up, the eye open and a smile. So the head bobs, and the eye is open about two-thirds of the time.
  - **Level body:** during the munch frames the pig is wrapped in `rotate(5)` about its hips. This cancels the munch pose's 5° nose-down body tilt, so the body stays level. (It faces left, so the sign is +5.)
  - **Whole body visible:** the pig moved from (700, 1250) to (690, 1225). The front potato row moved from x 1010 to x 1150 and down 20 px, so it no longer covers the pig.
  - **Unchanged:** the flying potatoes, the hop on the oink and the farmer's anger ticks.
- **Minor, one-line fixes applied:**
  - **Finding 2 (empty sky):**
    - Beat 3: HORIZON moved from 820 to 700 and GROUND from 920 to 800, so the ridge, treeline and fence sit 120 px higher.
    - Beat 6: HORIZON moved from 960 to 840.
  - **Finding 3 (beat 4 rump lump):** the tail clip radius went from 34 to 26 times the pig's scale. Only the curl and its white tip now show; the rump lump is gone.
- **Not applied:**
  - Finding 4 (two $10 notes): optional; both are kept.
  - Findings 5 and 6: no change was needed.
- **Verification:**
  - **Typecheck:** `npx tsc --noEmit` reports nothing in ep08. The only errors are missing `src/episodes/ep09/scenes/*` modules, which belong to the agent now working on Ep09.
  - **Beat 3 stills, viewed:**
    - Mid frame `ep08-beat03.png` (f73, a munch frame).
    - `ep08-beat03-f20.png` and `-f60.png`: stand, eye open, smiling.
    - `ep08-beat03-f100.png`: stand.
    - `ep08-beat03-f110.png`: munch, body level.
    - In all of them the pig is fully visible and cute.
  - **Also re-rendered and viewed:** `ep08-beat04-f56.png` (clean curly tail) and `ep08-beat06-f150.png` (higher horizon, ships fine).
