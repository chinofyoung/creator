# Ep09 Task 3 report: composition and scenes 1–6

**Status:** DONE_WITH_CONCERNS (minor; listed at the end).

No kit files touched, nothing in `src/episodes/ep08/`, `episodes/` or `public/` changed. No git, no worktrees, no subagents.

## Files

Created in `src/episodes/ep09/` (every file is under 150 lines; no scene imports another scene):

| File | Lines | What |
|---|---|---|
| `Ep09.tsx` | 118 | Ep08 pattern: scenes, VO, absolute SFX, end card, captions |
| `timeline.ts` | 146 | Types, helpers (`beat`, `voEndFrame`, `sfxLocal`, `voLocal`, `segLocal`, `segEndLocal`, `ramp`, `smooth`), `VO_SEGMENTS`, `ORDERS_PAUSE_END` |
| `scenes/Beat01Hook.tsx` | 58 | |
| `scenes/Beat02Lubang.tsx` | 54 | |
| `scenes/Beat03Orders.tsx` | 50 | |
| `scenes/Beat04WarEnds.tsx` | 51 | |
| `scenes/Beat05Leaflets.tsx` | 67 | |
| `scenes/Beat06Decades.tsx` | 59 | |
| `scenes/parts/Jungle.tsx` | 135 | `JungleBackdrop`, `JungleFloor`, `Canopy`, `Fronds`, `FallingLeaflets`, `swayOf` |
| `scenes/parts/Props.tsx` | 92 | `Tag`, `YearCalendar` (beat 6 tear-off pages), `yearAt` |
| `scenes/parts/Placeholder.tsx` | 19 | Copy of Ep08's; beats 7–11 use `placeholderBeat(n)` |

Modified:
- `src/Root.tsx`: imports `Ep09` and `ep09Timeline`; `<Composition id="Ep09" …>` (1857 frames, 30 fps, 1080x1920) after Ep08.
- `package.json`: `"stills:ep09"` and `"render:ep08": "remotion render src/index.ts Ep08 out/ep08-pig-war.mp4 --codec=h264"`. JSON validated.

Cross-episode `parts/` reuse (existing precedent): Ep01 `Backdrop` (`enter`, `jolt`, `Layer`, `PushIn`, `SkyDefs` incl. the `silhouette` filter, `SkyBands`, `raysDeg`, `W`), Ep05 `InkedStamp`. Nothing is imported from Ep08 (it is under review and may change); the small `Tag` is Ep09's own.

## Audio (Ep09.tsx)

- `SFX_VOLUME = 0.6`; `AMBIENT_VOLUME = { jungle: 0.3 }`; per-entry `volume` wins (`s.volume ?? …`). All four jungle entries carry 0.3 in timeline.json, so they play at 0.3.
- `CAPPED = ["rustle"]`: rustle.wav (1.48 s from 1244) is capped at the end of beat 8 (1275, 31 f) with a 10-frame fade instead of running +14 f into beat 9.
- Every other clip ends inside its beat (ffprobe): jungle 4.0 s (0→120, 601→721, 775→895, 1100→1220), slam 1.0 s → 32, stamp 0.6 s (247→265, 415→433, 1558→1576), paper 1.48 s → 551 (< 601), leaflets 2.0 s → 663, pages 2.48 s → 916 (< 923), end-card ding → 1803.
- Beats 7 and 11 have no SFX (their timeline arrays are empty; nothing is added in code).
- An audio-only WAV of frames 1230–1300 (across the beat 8 → 9 seam) rendered without errors (scratchpad). Not listened to.

## VO_SEGMENTS

`ffmpeg -i public/ep09/vo/NN.wav -af silencedetect=noise=-35dB:d=0.18`, plus a `d=0.08` pass for trailing silence (only clip 10 has one: 4.771 s → end, so its last segment ends at 4.771).

Segment counts equal the caption phrase counts (the kit chunker breaks after `, . ? ! …`), with two deliberate merges, both documented in `timeline.ts`:
- **Beat 3** "His orders: never surrender." is ONE phrase (a colon doesn't break), though George pauses 0.788–1.225 s after "orders:". It is one segment `[0, 2.433]`. The measured pause end is exported as `ORDERS_PAUSE_END`; the stamp sfx (local 39) lands right on "never".
- **Beat 6** "Then decades." has a 0.22 s breath inside it (3.791–4.010); the last two silences are merged into one segment `[3.45, 4.724]`.

## Scenes (beat-local frames)

All scenes put the ground at y = 1300 so feet and props sit above the caption plate (≈1360–1470). Camera moves are slow: `PushIn` (1 → 1.06), half-speed sunburst rotation, a single gentle ease-in in beat 4. There are no gags, and the rifle is only ever slung or grounded upright.

1. **Hook** (235 f): a navy/paper sunburst at half speed. The kit `TitleCard` slams in on f2 at y 300 with "HE KEPT FIGHTING FOR" / "29 YEARS" and a small jolt. Below it is a big brick-ringed mustard poster sun. Onoda stands in front of it as a solid ink silhouette (the Ep01 `#silhouette` filter, scale 2.05), along with jungle fronds and the ground. He is in the stern stand with the rifle slung diagonally over his shoulder, muzzle above his back shoulder. The rifle is drawn with the kit `Rifle` because no Onoda pose has "stand + slung". Only the fronds rock.
2. **Lubang** (141 f): on the stamp (f12) an inked-stamp tag "1944 · LUBANG ISLAND" appears (size 44, plate, centre x 460). The `PhilippinesMap` swings up on a mustard sunburst, and its brick ring round Lubang draws over f46–80 ("…a Philippine island"). Young Onoda (age 0) steps up into frame and switches from stand to salute at f30.
3. **Orders** (79 f): the `OrdersCard` (1.6×, sealed) drops in on a khaki sunburst. Onoda (age 0) reads his copy. On the stamp (f39, "never") a brick "NEVER SURRENDER" inked stamp thumps onto the card with a small jolt. At f47 he lowers it into the stern stand (the `shake` pose at phase 0, which is the stand with the stern face; `stand` smiles). At f51–63 he gives one firm nod, a 3° forward dip of the whole figure about the feet.
4. **War ends** (146 f): the jungle set. Onoda (age 0.02) keeps watch, hand shading his eyes. On "the war ended" (paper sfx f51) a "WAR ENDS" newspaper flutters in from the left, high over him, wobbling and flipping edge-on. It fades out before its type passes x ≈ 850, so it never leaves the safe area and he never sees it. On "But he didn't believe it." the view eases in 8% on him.
5. **Leaflets** (174 f): eleven leaflets drift down out of the canopy. The odd ones fall behind Onoda; the even ones fall in front, kept clear of his hands. A hero leaflet floats from the canopy into his hands by f84, and he switches from watch to read. On "He thought they were enemy tricks." (f116) he switches to crumple (puzzled frown, crumpled leaflet in his fist). At f126 a brick "TRICK?" tag pops beside his head (x ≈ 630–890, y ≈ 760).
6. **Decades** (148 f): a clearing with the kit `Hut` (flickering fire) on the left and Onoda (stern stand) on the right, facing it. A scene-drawn tear-off calendar (`YearCalendar`) shows brick "LUBANG" and the year in big navy Anton, starting at 1946.
   - Three slow tears at f18/36/52 on "So he stayed in the jungle." take it to 1949.
   - From the pages sfx (f66, "For years. Then decades.") the remaining 24 pages tear off, accelerating, and the pad lands on 1973 at f136, held to the end.
   - Torn pages stay solid paper and whip off the left edge, tipping and dropping, over 7 frames. An earlier fading version ghosted overlapping years.
   - Onoda's `age` is tied to the calendar: `(yearAt − 1946) / 27`, which eases continuously 0 → 1 across the beat. His uniform fades and patches as the years fly, his hair greys, and he reaches age 1 at 1973.

**Jungle set** (`JungleBackdrop`):
- Paper sky with halftone bands.
- Layers far to near, spaced 140–160 px apart vertically so the far khaki shows (per the Task 1 note):
  - khaki (depth 1, 0.62×)
  - khaki (0.9, 0.74×, heavier halftone)
  - navy2 (0.55, 0.82×)
  - navy2 (0.5, 0.9×)
- Khaki clearing floor.
- On top: a navy halftone canopy (two flipped JungleLayers) hanging from the top edge, and small navy fronds at the bottom corners.

Beats 7–11 are `placeholderBeat(n)`.

## Verification

- `npx tsc --noEmit`: clean.
- **Stills** (sandbox off), viewed, all in `docs/screenshots/`:
  - Beat mid-frames: `ep09-beat01..06.png`.
  - Mid-action: `beat01-f20`, `beat02-f14` (stamp slam), `beat03-f41` (stamp slam), `beat03-f60`, `beat04-f40`, `-f70`, `-f120`, `beat05-f100`, `-f150`, `beat06-f80`, `-f100`, `-f120`, `-f145`.
- **Iterations:**
  1. The ground was at 1440, so the caption plate hid Onoda's feet and the corner fronds sat in the Shorts UI. Everything moved up (ground 1300, fronds base 1560, map/card raised).
  2. Jungle leaves were huge at 1.25–1.35×, and the far layer read as near. All layers were rescaled smaller (0.62–0.9×) into four bands, and the canopy became two denser layers.
  3. Hook: the frond silhouettes were giant blobs hiding Onoda, and the slung rifle (the kit's `RIFLE_SLUNG` coordinates) hid inside his head silhouette. The fronds were made smaller and moved to the sides, and the rifle was re-angled so it reads.
  4. Beat 3: the card overlapped his head and the post-stamp `stand` face smiled. The card was raised and the stand switched to the stern face.
  5. Beat 5: a front leaflet crossed his hands mid-read. The front leaflets were moved away from his hands.
  6. Beat 6: the fading torn pages overlapped into "19623"-style ghosts. Torn pages are now solid and whip off-frame fast. The calendar rings were moved off the "LUBANG" header.
  7. Stamp slam safe area: beat 2 stamp size 50 → 44, centre 475 → 460; beat 3 stamp centre −30 px.
- **Safe area** (settled geometry, all inside):
  - Beat 2 stamp x ≈ 140–780, y ≈ 225–315; slam frames ≤ x ≈ 880 (checked at f14).
  - Beat 3 stamp x ≈ 270–790; slam frames ≤ x ≈ 880 (f41).
  - Beat 5 "TRICK?" x ≈ 630–890.
  - Beat 6 calendar x 275–675, y 282–600.
  - Beat 4 newspaper type stays ≤ x ≈ 850 and fades before going further.
  - Map "LUBANG" label x ≈ 440–550.
  - The hook TitleCard is the kit's standard geometry, as in Ep01–08.
- **Regression:**
  - Method: refs backed up to `/private/tmp/claude-501/s/575397903227/scratchpad/ep09t3/reg/ref`, then `render_beat_stills.mjs epNN --only 1`, results copied to `…/reg/new`, refs restored. All 8 refs were verified byte-identical after restore.

  | Still | Reference | Re-render |
  |---|---|---|
  | ep01-beat01 | 09e32b12 | same |
  | ep02-beat01 | 0dee9de8 | same |
  | ep03-beat01 | b4c6d986 | 909120ed ×2 (the known, accepted AA case) |
  | ep04-beat01 | 2bbc1973 | same |
  | ep05-beat01 | 1b9f2a92 | same |
  | ep06-beat01 | f572bc59 | **8ee2f5c6 ×2** (see concern 1) |
  | ep07-beat01 | 340443a7 | same |
  | ep08-beat01 | 1ea97b4e | same |

- No PNGs in the project root.

## Concerns

1. **Ep06 beat01 md5 differs (both renders) by a tiny AA amount.** A difference blend gives max 2/255 luma and mean 1.4e-5, roughly 30 pixels with an imperceptible change. That is the same class as the accepted Ep03/Ep04 diffs. I touched no kit or Ep06 file, and the newest kit files (Task 1's Onoda/JungleProps, 17:44) are unused by Ep06. A reviewer may want to accept it or re-baseline. Diff image: `/private/tmp/claude-501/s/575397903227/scratchpad/ep09t3/reg/diff06.png` (×20 amplified).
2. **Hook rifle** is drawn by the scene (kit `Rifle` with custom slung coordinates), because no Onoda pose combines the plain stand with a slung rifle, and the kit's `RIFLE_SLUNG` placement disappears inside the silhouette's head. In silhouette its muzzle rises about 60 px above the head, just touching the bottom of "29".
3. **Beat 3 nod** is a 3° whole-figure dip about the feet (the kit has no head-only nod). It reads as a small bow-nod.
4. **Beat 5 "read" prop:** after the catch, the kit's read pose shows its own sheet with a brick seal dot rather than the leaflet's brick bar. Close enough at speed, but not the same sheet.
5. **Beat 6 Onoda** uses the `shake` pose at phase 0 (stern stand, no shake) because `stand` has a smiling neutral face. This is the same trick as beat 3.
6. **Audio not listened to.** The rustle cap and levels were verified by code, ffprobe and a clean WAV render only.
