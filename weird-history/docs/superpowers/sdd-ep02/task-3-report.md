# Task 3 report: Ep 2 composition and scenes 1–6

Status: DONE (one small kit change to Captions, proven not to change Ep 1).

## What I built

- `src/episodes/ep02/timeline.ts`: same API as Ep 1 (`timeline`, `beat`, `voEndFrame`, `sfxLocal`, `voLocal`, `segLocal`, `BeatProps`), plus `segEndLocal`. Imports `episodes/ep02-eiffel-tower/timeline.json`. `VO_SEGMENTS` for beats 1–11 (below), with the measurement command and the re-measure note.
- `src/episodes/ep02/Ep02.tsx`: copied from the Ep 1 pattern. Each beat is a `Sequence` with `SceneHost` (beat-local frame), VO `Audio` per beat at `voStartFrame`, absolute-frame SFX (beats + end card ding), kit `Captions` with VO segments, kit `EndCard`, and `SafeAreaGuide`. Beats 7–11 use `placeholderBeat(n)` (a Paper with "BEAT n / PLACEHOLDER"), for Task 4 to replace.
- `src/Root.tsx`: adds the `Ep02` composition (1936 frames, 30 fps, 1080x1920).
- `package.json`: adds `"stills:ep02": "node scripts/render_beat_stills.mjs ep02"`. The stills script already handled any `epNN` generically, so it needed no change.
- Scenes, in `src/episodes/ep02/scenes/`: Beat01Hook, Beat02Lustig, Beat03Paper, Beat04Invite, Beat05Pitch, Beat06Poisson (54–103 lines each).
- Parts, in `src/episodes/ep02/scenes/parts/`:
  - `ParisSkyline`: poster Paris. It has a faded far row, Haussmann blocks (mansard roofs, dormers, chimneys, balconies) and one gilded dome. It can take an optional tower, and `open` leaves a park gap with trees so the arches show. `clear` gives an explicit gap, and `farRow` can turn the far row off.
  - `Street`: `Pavement` (flagstones fanning to a vanishing point) and `LampPost`.
  - `Hotel`: `HotelWall` (striped wallpaper, an arched window with drapes and the tower in it, wainscot, floor, an optional plaque, `winTop`, `towerInWindow`), `Chandelier` and `Table` (with a `depth` option for a deep table top).
  - `Letter`: `ForgedLetter`, the letter writing itself under a quill, with the wax seal drop.
  - `Blueprint`: unrolls behind a paper roll. It has a paper-line tower, a grid and a "300 M" dimension.
  - `Props`: `SwingTag` (a price tag on a string), `NamePlate` and `Coin` (franc).
  - `Placeholder`.
- Reused Ep 1's generic `Backdrop` by import from `../../ep01/scenes/parts/Backdrop` (`enter`, `jolt`, `PushIn`, `Layer`, `SkyDefs`, `Sun`, `raysDeg`, `rng`, `W`, `H`). Nothing was moved into `src/kit/`.

### Kit change (Captions)

There were two reasons for the change:
- `endsPhrase` didn't treat `scrap,"` / `secret."` as phrase ends. That left line 5 with 3 phrases against 4 VO segments, which would drop to the whole-line fallback and drift off the pauses.
- Straight quotes look crude.

The changes in `src/kit/Captions.tsx`:
- `endsPhrase`: `/[.,?!…]$/` became `/[.,?!…]["'”’)]*$/`, so a closing quote or bracket after the punctuation still ends the phrase.
- New `curlyQuotes()`, used for display only: a leading `"` becomes “ and a trailing `"` becomes ”.

Quote marks stay attached to their words, because words split on whitespace. Ep 1 captions contain no quote characters, so both changes are identity for Ep 1 (md5 proof below).

## Motion per scene

1. **Hook** (191 f)
   - The navy2/navy sunburst rotates, the brick/mustard sun rises, and the tower and city rise in on a spring.
   - The tower is a black silhouette (Ep 1 `#silhouette` filter, scale 0.5). It stands in a cleared gap of a low black Paris skyline, so the great arch reads against the mustard sun core.
   - The `TitleCard` "HE SOLD THE EIFFEL TOWER..." / "TWICE" lands on the slam SFX, with a camera jolt and the push-in.
   - A mustard "SOLD" price tag swings onto the first platform just after "sold the Eiffel Tower" (seg 1 + 26 f). A second, cream "SOLD" tag swings onto the second platform on "Then he sold it again" (seg 2 + 14 f).
2. **Lustig** (113 f)
   - The "1925 · PARIS" kit `Stamp` lands on the stamp SFX.
   - Lustig strolls in from the left (scale 1.75). He tips his hat with a wink from f16, with a small bob, and makes a smug lean on "He was a con man".
   - Behind him: a mustard sunburst, the Paris skyline with the tower in a park gap (scale 0.42, arches visible), a lamp post and the fanned pavement.
3. **Paper** (148 f)
   - The newspaper pops up on the paper-rustle SFX with a flutter.
   - Lustig (scale 2.1) hides behind it. The front-page headline reads "TOWER IN NEED OF REPAIRS" (Anton, 2 lines), using Gentleman's `headline` prop.
   - Behind him, the tower (scale 0.66) rusts from 0.25 to 0.9 across the first phrase, and flakes fall with `flakePhase=(f/45)%1`.
   - On "and cost a fortune" his eyes turn to coins (`greedy`) and four gold franc coins pop and bob around the tower.
4. **Invite** (173 f)
   - The forged letter ("RÉPUBLIQUE FRANÇAISE / OFFICIAL · CONFIDENTIAL") writes itself line by line under a mustard quill (f4–30). The brick wax seal drops at f34, and the "MINISTRY" kit Stamp thumps on at the stamp SFX (f52) with a jolt.
   - On "and invited scrap metal dealers" (seg 1, f74) a hard wipe with an ink edge cuts to the hotel suite: a "GRAND HOTEL" plaque, two swaying chandeliers, a draped arched window with the tower in it, and a long clothed table.
   - Five bowler-hatted dealers (4 tinted dealers plus Poisson) drop into their seats one by one, 7 f apart, seated behind the table. No number is captioned.
5. **Pitch** (212 f)
   - Lustig stands at the head of the table (scale 1.4), whispering. On "he told them" (seg 1) he switches to finger-to-lips (`shush`) for the rest of the beat.
   - The tower blueprint unrolls across the deep table top (f8–34).
   - "7,000 TONS" (mustard kit Stamp) slams across it on the stamp SFX ("Seven thousand tons"), with a jolt.
   - Four dealers lean in progressively, inner two behind the table and outer two in front, larger. Their eyes turn to coins (`greedy`) 3 f after the stamp, and the lean increases.
   - The window has no tower here: the blueprint is the tower, and a tower behind Lustig's hat looked tangled.
6. **Poisson** (173 f)
   - Poisson, round and eager (scale 1.75), slides in. An "ANDRÉ POISSON" name plate pops on "André Poisson".
   - On "wanted it badly" he hops twice, and a thought bubble with the tower in it pops above him and bobs. Its trailing puffs lead to his hat.
   - On "But his wife was suspicious" Madame Poisson slides in from the right: arms crossed, `suspicious`, eyebrow up, facing him. A brick "?" pops over her.
   - The hotel wall is the backdrop for continuity, with the window tower off so it doesn't compete with the bubble.

## VO_SEGMENTS (measured)

The command:

```
for i in 01 02 03 04 05 06 07 08 09 10 11; do
  ffmpeg -hide_banner -i public/ep02/vo/$i.wav -af silencedetect=noise=-35dB:d=0.18 -f null - 2>&1 | grep -E "silence_(start|end)|Duration"
done
# beat 10 extra: ffmpeg -i public/ep02/vo/10.wav -af silencedetect=noise=-35dB:d=0.12 -f null -
```

Segments are in seconds from clip start, one per caption phrase.

| Beat | Segments |
|---|---|
| 1 | [0,1.454] [1.717,3.687] [4.324,5.857] |
| 2 | [0,1.907] [2.488,3.536] |
| 3 | [0,2.628] [2.847,4.726] |
| 4 | [0,2.27] [2.458,5.559] |
| 5 | [0,2.178] [2.553,3.104] [3.531,5.607] [6.087,6.841] |
| 6 | [0,0.691] [0.937,1.851] [2.115,3.281] [3.834,5.555] |
| 7 | [0,2.86] [3.165,4.447] [4.991,6.336] |
| 8 | [0,1.545] [1.885,2.776] [3.283,5.908] |
| 9 | [0,2.722] |
| 10 | [0,1.491] [1.727,3.158] [3.747,4.377] [4.537,5.36] [5.91,7.074] |
| 11 | [0,0.952] [1.444,2.378] [2.772,4.132] |

- Beat 6: the 0.18 s breath at 2.58–2.76 s, inside "wanted it | badly.", is merged into one segment.
- Beat 10: the "This time, | the police heard." pause (4.377–4.537 s, 0.16 s) only shows at d=0.12.
- Each beat's segment count equals its caption phrase count (with the fixed `endsPhrase`).

## Verification

- `npm run typecheck` (`tsc --noEmit`): passes.
- `npm run stills:ep02` (sandbox off) renders all 11 beats plus the end card. Extra frames with `--at`: 1:40, 1:160, 2:100, 3:125, 4:20, 4:60, 4:150, 5:10, 5:55, 5:85, 5:195, 6:155. I viewed every beat 1–6 still. Scenes 1–6 had 2–4 render/critique passes each:
  - Beat 1:
    - The tower was buried by the skyline, so I lowered the skyline and moved the tower in front of it.
    - The tags covered the base, so I redesigned them as side-hanging tags.
    - The navy skyline made a slot around the sun, so I switched to a low black skyline with a cleared gap.
  - Beat 2: the tower was hidden by rooftops, so I added the park gap, then moved the trees off the arch. The pavement read as a wall, so I fanned the joints.
  - Beat 3: I closed a sunburst band between the skyline and the pavement.
  - Beat 4: the plaque and chandeliers were in the top unsafe zone, so I made the window top configurable and lowered them. I also lowered the table to show the dealers, clamped the drop-in spring so chair legs don't poke under the cloth, and made the quill mustard and bigger.
  - Beat 5: the window tower tangled with Lustig's hat, so I removed it. The outer dealers were hidden, so I narrowed the table and brought the outer dealers in front. I also lowered the chandelier.
  - Beat 6: the name plate overlapped the hat, the "?" sat in the right unsafe zone, the bubble puffs didn't point at Poisson, and the window tower duplicated the bubble. All fixed.
- Safe area: all key content sits at x<950 and between y 154 and about 1345, above the caption plate. Only decorative wallpaper, sunburst and chandelier candles (beat 5) enter the top band.
- The tower reads in beats 1 (silhouette, arch against the sun), 2 (scale 0.42, full height in a park gap), 3 (0.66, rusting), 4 (window, 0.36) and 6 (bubble, 0.25). Beat 5 shows it as a blueprint.
- Quotes render, checked on crops of the beat 5 captions at f10/f55/f85/f195:
  - “PARIS IS SELLING
  - THE TOWER FOR SCRAP,”
  - HE TOLD THEM.
  - “SEVEN THOUSAND TONS
  - TOP SECRET.”

  The marks are curly and attached to their words, and each chunk lands on its own VO segment.
- Lustig's wink is at scale 1.75 (≥0.8 needed).

### Ep 1 regression (md5)

| Still | Before (fresh, taken before any edit) | After all changes |
|---|---|---|
| `ep01-beat01.png` | `09e32b12240292614496b27a0a8853fe` | `09e32b12240292614496b27a0a8853fe` |
| `ep01-beat04.png` | `e1be272d3dc22bbe7f2909d377b76c11` (pre-existing copy) | `e1be272d3dc22bbe7f2909d377b76c11` |
| `ep01-beat06.png` | `b76ce1f7023f5268c7fd0280fadec2a4` (pre-existing copy) | `b76ce1f7023f5268c7fd0280fadec2a4` |

The commands were `npm run stills:ep01 -- --only 1` and `npm run stills:ep01 -- --only 4,6`. Beats 1, 4 and 6 all have captions, and beat 6 is the most punctuation-heavy (… and commas), so they cover the Captions change. All three are identical.

## Still paths

All in `/Users/chinoyoung/Desktop/Creator/weird-history/docs/screenshots/`:

- Middle frames: `ep02-beat01.png` … `ep02-beat11.png` (7–11 are placeholders), `ep02-endcard.png`.
- Extra frames:
  - `ep02-beat01-f40.png`, `ep02-beat01-f160.png`
  - `ep02-beat02-f100.png`
  - `ep02-beat03-f125.png`
  - `ep02-beat04-f20.png`, `ep02-beat04-f60.png`, `ep02-beat04-f150.png`
  - `ep02-beat05-f10.png`, `ep02-beat05-f55.png`, `ep02-beat05-f85.png`, `ep02-beat05-f195.png`
  - `ep02-beat06-f155.png`

## Files changed

Created:
- `src/episodes/ep02/Ep02.tsx`, `src/episodes/ep02/timeline.ts`
- `src/episodes/ep02/scenes/Beat01Hook.tsx`, `Beat02Lustig.tsx`, `Beat03Paper.tsx`, `Beat04Invite.tsx`, `Beat05Pitch.tsx`, `Beat06Poisson.tsx`
- `src/episodes/ep02/scenes/parts/ParisSkyline.tsx`, `Street.tsx`, `Hotel.tsx`, `Letter.tsx`, `Blueprint.tsx`, `Props.tsx`, `Placeholder.tsx`

Modified:
- `src/Root.tsx`: the Ep02 composition.
- `package.json`: the `stills:ep02` script.
- `src/kit/Captions.tsx`: `endsPhrase` closing quotes and `curlyQuotes` display.

Not touched: `episodes/`, `public/`, Ep 1 sources, `scripts/render_beat_stills.mjs`.

## Self-critique

- **Beat 5's table** reads more like a long podium or end-on table than a round "around the table" setup, though it does read as Lustig at the head of the table. The "7,000 TONS" stamp is mustard on a navy2 blueprint; it's legible but not as punchy as a brick stamp on paper.
- **Beat 4's mid-frame still (f86)** catches the dealers mid-drop, with only one seated. The f150 still shows all five.
- **Beat 1:** the far-right black skyline sits partly in the right unsafe band. It's decorative only.
- **Caption chunking** is the kit's, unchanged. Some splits end on "some" or "his" ("SO HE FORGED SOME", "BUT HIS / WIFE WAS SUSPICIOUS."). They're readable, and they match Ep 1 behaviour.
- **The blueprint's "300 M"** is the tower's original 300 m structure height (not the modern 330 m). It's small background detail; delete it if any doubt.
- **The hotel window's moon** is a paper disc. It reads as an evening sky, which is fine for a meeting.

## Concerns

- I couldn't verify the line 5 quote read by ear; it was carried over from Task 2. The timings, though, split cleanly into 4 segments that match the 4 quoted phrases.
- `Beat05Pitch` imports `GUESTS` from `Beat04Invite` (a shared dealer cast). Task 4 can reuse it for beats 7/10, or it can be moved to a part if preferred.
- `HotelWall` and the `Table` `depth` option are ready to reuse for beats 7 and 10 (second table). `SwingTag` is ready for the beat 9 "SOLD" deed or tag.
