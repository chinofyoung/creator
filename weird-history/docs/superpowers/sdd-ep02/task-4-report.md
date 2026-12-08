# Task 4 report: Ep 2 scenes 7–11 (and the Task 3 review fixes)

Status: DONE_WITH_CONCERNS (minor, listed at the end). No kit files were touched, and Ep 1 is unchanged.

## Review fixes (done first)

- **M-4:** `Guest` and `GUESTS` now live in `scenes/parts/Guests.ts`. Beat04 and Beat05 import them from there, and beats 7 and 10 reuse them (Poisson = `GUESTS[2]`, the beat 10 dealers = `GUESTS[1]` and `GUESTS[3]`).
- **M-2:** Blueprint changes:
  - The "300 M" dimension line and its label are gone.
  - The tower drawing moved to the left fifth of the sheet (`x0 + w*0.2`).
  - The "7,000 TONS" stamp is smaller (56 px) and sits to the right (`BP.cx + 92`, `cy - 20`, -8°). It no longer strikes through the tower.
  - "TOUR · PLAN 1" stays bottom-right, clear of the stamp.
- **M-3:** The beat 5 chandelier is now `len 248`, scale 0.85, and the window `winTop` moved 450 → 500 so the rod clears it. The flame tips sit at about y 165 even at the end-of-beat push-in, so they stay below 154.
- **M-1:** The `ParisSkyline` useMemo deps now use `near[0], near[1]`.
- I re-rendered and viewed `ep02-beat05.png` and `ep02-beat05-f195.png`.

## What I built (beat-local cues come from `segLocal` / `sfxLocal`)

### Beat 7, Bribe (197 f)

- **Setting:** the hotel wall (tower in the window), the chandelier, and a long table.
- **Cast:** Lustig on the left (1.5), Poisson (1.5) and Mme Poisson (1.42) on the right.
- **Seg 0:** Lustig leans in with `whisper`. A brick "CROOKED OFFICIAL" plate pops above him at f44, which makes the confession a visual gag.
- **Seg 1 "asked for a bribe":** Lustig switches to `point`. At seg1+14 to seg1+30, a sealed envelope slides from Poisson's side across the table to Lustig, with speed lines.
- **Seg 2 "Now they believed him":** Poisson turns to face his wife, and she switches to `nod`/`convinced`. Both dip twice. An "OF COURSE!" speech bubble pops, and Lustig tips his hat with a wink at the viewer.
- **Why it reads as a joke, not an endorsement:** the label, the bubble and the wink make the irony the punchline.

### Beat 8, Train (184 f)

- **Part A (briefcase):**
  - A new `Briefcase` part on a mustard sunburst. Six franc note bundles drop in (f4–30), then the bribe envelope (f42).
  - The lid snaps shut on the chime SFX (f55), with a squash and a jolt. Notes and the envelope still poke out of the seam (it's stuffed). Four brick twinkles pop around it.
  - Lustig (1.7) strolls in with coin eyes (`greedy`), then tips his hat with a wink after the snap.
- **Part B (train):**
  - At the train SFX minus 4 (f88), a wipe with an ink edge cuts to the train. The steam train faces right (scale 0.98), and Lustig waves from the window with `wave` + `wink`.
  - From seg 2 ("caught the next train") it pulls out with an ease-in and speed lines.
  - The skyline sits behind a cream embankment and rails. The tower recedes: scale 0.52 → 0.32 while it drifts left.
  - I used `facing="right"`, so the passenger flip issue doesn't arise.

### Beat 9, Embarrassed (94 f)

- **Setting:** a gloomy navy room with a spotlight.
- **Poisson (1.8)** holds a "TITLE DEED / LA TOUR EIFFEL" with a brick SOLD stamp, using his own drawn hands (new `CrumblingDeed` part). His face shows above it.
- **The crumble:** the deed shivers, and at f24 it breaks into a 3x4 grid of scraps that tumble to the floor and fade.
- **Hiding:** at f40 Poisson switches to `hideFace`/`embarrassed` (sweat), shrinks slightly and trembles.
- **The poster:** a pinned "POLICE / REPORTS:" notice on the wall stays blank: empty dashed lines and a cobweb in the corner.

### Beat 10, Again (219 f)

- **Setting:** a second suite with an "ANOTHER HOTEL" plaque, and two seated dealers.
- **"Came back":** Lustig rolls in from the left on a new tufted swivel chair, with speed lines.
- **"Tried to sell it again":** he points at a model tower that pops up on the table with a swinging "FOR SALE" sign, and the dealers go `greedy`.
- **The whistle (f110):** a jolt, Lustig turns `shocked`, and gendarmes burst in. The left one runs in and then blows his whistle. The right one runs in.
- **The escape:** at whistle+14 there's a dust puff and Lustig is gone. The empty chair spins: the back narrows and swings round, shows its navy rear, and slows down, with motion arcs. The dealers turn `shocked`.
- **The hat:** it hangs in the air for a beat. On the whoosh SFX (f175) it sails up through the window into the night sky, shrinking.
- **Safety note:** the gendarmes only run, whistle and look shocked. There's no contact, and no one is hurt.

### Beat 11, Not for sale (142 f)

- **Setting:** a brick/mustard sunburst, the brick/mustard poster sun, and a low Paris skyline cleared around the tower.
- **The tower (0.92, khaki iron)** springs up from below on seg 0, with its three tiers, lattice and arch.
- **Seg 1 "Still standing.":** cream twinkles pulse around the tower.
- **Seg 2:** a "NOT FOR SALE" plate (Anton, brick on cream) swings down on two strings from the great arch and settles.

## Files

**Created:**
- `src/episodes/ep02/scenes/`: `Beat07Bribe.tsx` (100 lines), `Beat08Train.tsx` (122), `Beat09Embarrassed.tsx` (68), `Beat10Again.tsx` (139), `Beat11NotForSale.tsx` (62).
- `src/episodes/ep02/scenes/parts/`:
  - `Guests.ts`
  - `Bits.tsx`: Envelope, SpeechBubble, Twinkle, HangingSign
  - `Briefcase.tsx`: NoteBundle, Briefcase
  - `Deed.tsx`: CrumblingDeed, PolicePoster
  - `Escape.tsx`: SwivelChair, Fedora

**Modified:**
- `Ep02.tsx`: beats 7–11 wired in, placeholder import dropped.
- `Beat04Invite.tsx`, `Beat05Pitch.tsx`: Guests import, plus M-2/M-3.
- `parts/Blueprint.tsx`: M-2.
- `parts/ParisSkyline.tsx`: M-1.

`parts/Placeholder.tsx` is now unused. I left it in place; it can be deleted.

No file is over 170 lines. No changes to `src/kit`, `episodes/`, `public/` or Ep 1. `find src/kit -newer task-3-report.md` returns nothing, so no Ep 1 md5 re-check was needed.

## Verification

- `npm run typecheck` (`tsc --noEmit`) passes with no errors.
- `npm run stills:ep02 -- --at …` (sandbox off) rendered 30 stills without errors: all 11 beat middle frames, the end card, and 18 extra frames. I viewed every beat 7–11 frame below and iterated on each:
  - **Beat 7:** the table was lowered, the envelope enlarged, and the bubble resized to fit inside x<950.
  - **Beat 8:** the case and Lustig were enlarged. The twinkles changed to brick so they show on the mustard rays, and one moved off Lustig's hand. The stuck-out notes are now drawn above the lid. The horizon was raised to 905 so the tower isn't hidden behind the train, and the train start moved so the loco starts inside x<950.
  - **Beat 9:** the deed was lowered so Poisson's face shows, and the poster pins moved off the "POLICE" text.
  - **Beat 10:** the chair was scaled to 1.15 so the spinning back reads above the table. The spin was slowed (0.7 rad/f initial) and the motion arcs last longer. The roll-in speed lines were fixed.
  - **Beat 11:** no changes needed.
- **Stills** are in `/Users/chinoyoung/Desktop/Creator/weird-history/docs/screenshots/`:
  - Middle frames: `ep02-beat07.png` … `ep02-beat11.png`, plus `ep02-endcard.png`.
  - Beat 5: `ep02-beat05-f195.png`.
  - Beat 7: `ep02-beat07-f60.png`, `-f122.png` (envelope slide), `-f185.png`.
  - Beat 8: `ep02-beat08-f50.png`, `-f70.png` (case shut), `-f100.png` (train departs), `-f170.png`.
  - Beat 9: `ep02-beat09-f12.png`, `-f32.png` (deed crumbling), `-f80.png`.
  - Beat 10: `ep02-beat10-f5.png`, `-f80.png`, `-f130.png` (gendarmes burst in, puff), `-f150.png` and `-f160.png` (empty spinning chair), `-f185.png` (hat out the window).
  - Beat 11: `ep02-beat11-f20.png`, `-f135.png` (sunset tower with sign).
- **Safe area:** all key art and type sit at x<950, y>154, and above the caption plate (about y 1355). Only decorative wallpaper, sunburst rays, skyline edges, the chandelier chain and the moving train (as it exits) cross the guides.
- **Palette:** only `ink` colours are used. Anton is used for the signs and bubbles, Oswald for the deed and poster small text.

## Self-review notes and concerns

- **Beat 7 envelope direction:** Poisson slides the envelope to Lustig, i.e. the bribe is paid. The brief only says "slides across the table".
- **Beat 7 overlap:** at mid-beat, Lustig's pointing hand slightly overlaps Poisson's cheek.
- **Beat 8 train exit:** the locomotive crosses x>950 as it leaves. That's intentional motion off-frame.
- **Beat 8 passenger size:** Lustig in the window is small (fixed by `TRAIN_WINDOW`, scale 0.55 × 0.98). The wave and wink still read at phone size, but only just.
- **Beat 10 static gendarmes:** after arriving they stand still. They can't look up at the window because the kit has no head-turn, so the "escaped" beat relies on the hat flying out plus their shocked faces.
- **Beat 10 spin in stills:** the chair spin reads well in motion. In a single still it looks like a narrowed chair back. I haven't scrubbed the full motion in the Studio; a full render or preview pass is recommended.
- **Text I added:** "CROOKED OFFICIAL", "OF COURSE!", "ANOTHER HOTEL", "FOR SALE", "TITLE DEED / LA TOUR EIFFEL", "POLICE / REPORTS:". None of it adds historical claims; it's all gag text. "OF COURSE!" is from the brief.
