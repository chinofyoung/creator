# Task 5 report: Beats 6–10

## What I built
Scenes 6–10 for Ep01, wired into `Ep01.tsx` (placeholders swapped out). They reuse the Task 4 kit and helpers: `Backdrop` (PushIn, enter, jolt, Field, Ridge, Sun, SkyBands, Dust, SpeedLines, PanelFrame), Sunburst, Stamp, and the Emu, Soldier, Truck and LewisGun figures.

## Motion per scene
- **Beat 6 Truck** re-stages the approved poster frame: navy sunburst, sun on the right, mustard field, horizon at 860. The truck is bigger and lower (scale 1, ground y 1190), so the truck and crew have room.
  - The truck (facing left) springs in from the right, then creeps left. It bounces with `|sin|` judder. The jolt amplitude goes up in steps: idle → emus arrive → wild on "over bumpy fields". Wheels turn through `wheelPhase` and rocks scroll under them.
  - At the word "gun" (seg 0 + 30 f) a mustard starburst flashes behind the gun.
  - From `segLocal(6,1)-8`, 30 emus enter from the right and race down-left on a slight diagonal. 60% pass behind the truck, the rest in front, depth-sorted around the truck. They have dust puffs and speed lines.
  - The "EMU TOP SPEED / 50 KM/H" plate slides in on "fifty kilometres an hour".
  - The gunner switches from gunner/gritted to panic/shocked, flipping facing every 5 frames.
  - On the `rattle` sfx (beat-local 154) the jolts knock the gun up to about 115°, so it points at the empty sky. Six smoke puffs sputter out of the muzzle into the sky, with nobody in front of it.
  - "The truck…": one big hopeless hop.
  - "could not.": a clunk, then the truck stalls. Bounce, wheels and creep all stop. The gunner goes to slump/glum, the gun droops, a steam puff rises off the bonnet, and the flock's dust cloud hangs at the lower left.
- **Beat 7 Tanks** shows a WWI recruitment poster pasted on a khaki wall, sliding up from below with a slight rotation.
  - Brick sunburst inside the poster. A gunless rhomboid WWI tank silhouette (track links scroll) slides in behind a big heroic smug emu (scale 1.75, breathing bob). Laurel sprigs flank it.
  - The navy "LIKE TANKS" plate (Anton, mustard) slams in with a camera jolt and a small chest-puff. The cue is v+86 f, a word-weight estimate of when "like tanks" is spoken.
  - There are no weapons anywhere in the panel.
- **Beat 8 Retreat** is a dusk scene: brick/mustard sunburst with the sun setting on the left.
  - The small truck (scale 0.56 → 0.42) trundles away left and up toward the horizon, trailing dust. Two slumped, glum soldiers sit in the bed.
  - Three smug emus watch from the right and bob gently.
  - A corner panel (navy PanelFrame at x 60–390, y 176–526, inside the safe area) slides in with a flip calendar. Pages tear over the binding and run from NOV 2 to DEC 10 1932 (the real campaign dates), eased through "After about a month," and landing at the start of the second phrase.
- **Beat 9 Denied** shows three telegram slips (1934, 1943, 1948, the years the requests were refused) on a navy sunburst.
  - Each slip slides in from alternating sides 18 frames before its stamp.
  - On each `stamp` sfx frame the kit `<Stamp text="DENIED">` thumps in, with a slip squash and a camera jolt.
  - Stamp frames come from timeline.json (absolute atFrame minus the beat start): 41, 82, 123 beat-local. Verified: no stamp at f40, stamp present at f44.
  - "DENIED" sits inside its border with room to spare (checked in the stills).
- **Beat 10 Undefeated** shows a sunset sunburst (brick/mustard), the poster sun, and a khaki hill.
  - The hero emu (heroic pose, smug half-lidded) rises onto the hilltop.
  - On "Still there." six smaller emus pop up from behind the crest, staggered and clipped to the hill edge so they emerge from behind it.
  - On "Undefeated." a second ray set flares in, the rays speed up, and the hero puffs up 6%.

## VO_SEGMENTS (added to `src/episodes/ep01/timeline.ts`, with a re-measure-on-regen comment)
Command, per clip:
`ffmpeg -hide_banner -nostats -i public/ep01/vo/NN.wav -af silencedetect=noise=-35dB:d=0.18 -f null -`

| Beat | Segments (s) |
|---|---|
| 6 | [0,2.068] [2.665,5.168] [5.429,6.71] [7.212,7.72] [8.132,8.66] |
| 7 | [0,3.742] (no pause detected) |
| 8 | [0,1.241] [1.506,3.537] |
| 9 | [0,1.819] [2.283,3.254] [3.814,5.09] |
| 10 | [0,0.817] [1.247,2.01] [2.426,3.376] |

- **Count check:** each beat has one segment per caption phrase (the punctuation split that Captions uses), so the per-phrase timing applies. "The truck…" and "could not." are separate segments.
- **Beat 8:** the clip had a third, 0.2 s breath at 2.547–2.753, inside "the army packed up and went home." I merged it into the second segment so the count matches the 2 phrases.
- **Beat 6:** the last segment ends at 8.66, the last voiced point; the clip is 8.96 s with trailing silence.

## Verification
- `npm run typecheck`: exit 0 (final run after all edits).
- `node scripts/render_beat_stills.mjs ep01 --only 6,7,8,9,10 --at 6:40 --at 6:120 --at 6:170 --at 6:240 --at 6:258 --at 7:40 --at 7:110 --at 8:25 --at 8:105 --at 9:40 --at 9:44 --at 9:150 --at 10:20 --at 10:110` (sandbox off): all rendered.
  - I did the full-episode `npm run stills:ep01` in earlier passes. The final pass used `--only 6..10` because beats 1–5 are unchanged.
- I viewed every still with the safe-area guides on. All three scenes were iterated over at least 3 passes:
  - Beat 6 v1: the flock was too big and filled the bottom zone, the sky was empty, and the truck sat too high. Fixes: emu lanes confined to y 900–1330, the truck enlarged and lowered, the speed plate added, the far-horizon silhouettes dropped (they would have been hidden behind the cab), and the stall puff moved to the bonnet.
  - Beat 7: the tank was moved behind the emu and the laurels off the ground band. The emu was enlarged and the ground lowered, so the empty band before the plate lands is smaller.
  - Beat 8: the truck and watcher emus were separated, and the torn page now stays near the panel instead of flying into the top zone.
  - Beat 9: the 1943 stamp was moved off "EMUS STILL HERE".
  - Beat 10: the hill was widened and the edge pals pulled in. I tried wheat on the slope; it read as a fence, so I removed it.

## Stills (`docs/screenshots/`)
ep01-beat06.png, -f40, -f120, -f170, -f240, -f258; ep01-beat07.png, -f40, -f110; ep01-beat08.png, -f25, -f105; ep01-beat09.png, -f40, -f44, -f150; ep01-beat10.png, -f20, -f110.

## Files changed
- Created:
  - `src/episodes/ep01/scenes/Beat06Truck.tsx` (191 lines)
  - `Beat07Tanks.tsx` (146)
  - `Beat08Retreat.tsx` (91)
  - `Beat09Denied.tsx` (64)
  - `Beat10Undefeated.tsx` (98)
  - `scenes/parts/GunnerRig.tsx` (gunner plus an angle-controllable Lewis gun, muzzle puffs and starburst; used as Truck `crew` with `withGun={false}`)
  - `scenes/parts/Calendar.tsx` (FlipCalendar, CAMPAIGN_DAYS)
  - `scenes/parts/Telegram.tsx` (TelegramSlip)
- Modified:
  - `src/episodes/ep01/Ep01.tsx`: imports and the SCENES map for 6–10. The placeholder import was removed.
  - `src/episodes/ep01/timeline.ts`: VO_SEGMENTS 6–10.
- `scenes/Placeholder.tsx` is now unused. I left it in place.

## Self-critique and concerns
- **Beat 7 plate cue:** the plate lands at an estimated v+86 f (about 2.87 s), because VO 7 has no internal pause to measure. It may land a few frames early or late against "like tanks".
- **Beat 7 empty band:** for the first ~2.8 s, before the plate lands, the poster's bottom ground band is empty mustard. That is deliberate so the plate hits on the words, but someone may prefer the plate visible from the start.
- **Beat 6 gun direction:** before the rattle, the gun points back and slightly up (166°) over the tailgate, toward the side the emus come from. It is above their heads and never fires at them: the rattle happens with the gun knocked skyward. A reviewer may still want it angled higher during the pass.
- **Beat 6 extra text:** the "EMU TOP SPEED 50 KM/H" plate is extra on-screen text not in the script table (same idea as beat 5's "EMU MOVEMENTS" legend). Remove it if unwanted.
- **Telegram content:** the years (1934/1943/1948) and message wording are my additions, in keeping with history. The kit Stamp is opacity 0.92, so the message text shows through faintly under "DENIED", like a real stamp.
- **Caption chunking (kit, not touched):** the Captions chunker splits "FIFTY KILOMETRES AN / HOUR," because of its 22-character limit. A Captions-kit issue, flagged for whoever owns it.
- **Emu in the right zone:** some emus briefly cross the right 12% zone while entering in beat 6. They are not text and not the key action.
- **Bottom of beats 9/10:** the 22% UI zone is plain background (caption only), as in beats 1–5.

## Polish round

### Changes
1. **Captions chunker** (`src/kit/Captions.tsx`, `chunkLine`). Style and position are unchanged.
   - A chunk still always ends at punctuation, so each phrase stays inside its own VO segment.
   - A phrase that is too long for one chunk is now split at the cheapest break points (a small DP over break positions in `splitPhrase`). The costs are:
     - each chunk: +30, so fewer chunks win
     - more than 22 characters: +8 per extra character
     - more than 24 characters, or more than 5 words: hard limit. At 25+ characters the plate wraps to 2 lines: "AND TEN THOUSAND BULLETS." wrapped and covered beat 4's shelf.
     - more than 4 words: +10
     - **ending on a dangling function word: +200.** The list is a, an, the, of, to, and, in, on, at, for, so, but, or, into, with, by, from.
     - ending on an auxiliary verb (could, were, …): +15
     - a break just before a function word: −5, because that is a natural break
     - a one-word orphan chunk: +40
     - splitting two Capitalised words ("Western Australia"): +30
     - splitting two number words ("ten thousand"): +50
   - Chunk timing is unchanged: a chunk starts at its first word's start, holds until the next chunk, and the last chunk ends at `voEndFrame`.
2. **Beat09Denied.tsx: stamps moved off the message.**
   - Slips are taller (`SLIP_H` 290 → 350), leaving a clear strip under the message.
   - Each DENIED stamp is centred in that strip, toward the right: slip-local (190, SLIP_H/2 − 52), rotated with the slip.
   - Stamp font size 92 → 72, with small extra rotations (−6, +5, −4).
   - Slips were re-spaced to y 400 / 765 / 1130. The bottom slip ends at about 1340, above the caption; the right edges are at about 890, inside x 950.
   - Stamp timing is unchanged: the `stamp` sfx frames, beat-local 41/82/123.
   - All three messages are now fully readable (checked at f150).
3. **Deleted `src/episodes/ep01/scenes/Placeholder.tsx`.** It had no remaining imports (grep came back clean).
4. **Beat09Denied.tsx:** comment on SLIPS: "Years are from the historical record; the wording is dramatised."

### Commands / output
- `npm run typecheck`: exit 0.
- `npm run stills:ep01 -- --at 6:125 --at 6:40 --at 9:150 --at 9:44 --at 7:100 --at 4:230 --at 2:150` (sandbox off): rendered 18 stills (11 mid-beat/end card + 7 extras).
- I viewed:
  - beat06-f125: "FIFTY KILOMETRES" on one line, followed by "AN HOUR,"
  - beat09-f150: the three DENIED stamps clear of the message text
  - beat04-f230: "AND TEN THOUSAND" on one line, shelf not covered
  - beat07-f100: "MACHINE GUNS LIKE TANKS." on one line
  - beat02-f150: "TO GROW WHEAT."
- Chunk dump: `chunkLine` bundled with esbuild, with stubs for remotion and google-fonts. The harness lives in the scratchpad, not in the project. It runs over timeline.json + VO_SEGMENTS, giving absolute frames [start, end).

### Caption chunks per beat (after the fix)
```
Beat 1 (vo 9-158, segs [[9,52],[61,104],[122,157]])
  [9-61) In 1932,
  [61-122) Australia went to war…
  [122-158) against birds.
Beat 2 (vo 168-332, segs [[168,208],[218,331]])
  [168-218) After World War One,
  [218-242) veterans were
  [242-268) given farmland
  [268-305) in Western Australia
  [305-332) to grow wheat.
Beat 3 (vo 342-463, segs [[342,424],[437,462]])
  [342-388) Then twenty thousand
  [388-437) emus showed up.
  [437-463) And ate it.
Beat 4 (vo 473-731, segs [[473,531],[548,575],[589,616],[630,663],[673,731]])
  [473-513) So the farmers called
  [513-548) the army.
  [548-589) The army sent…
  [589-630) two soldiers.
  [630-673) Two machine guns.
  [673-713) And ten thousand
  [713-731) bullets.
Beat 5 (vo 742-911, segs [[742,786],[794,910]])
  [742-760) Every time
  [760-794) they got close,
  [794-823) the emus split
  [823-856) into tiny groups
  [856-873) and ran
  [873-911) in every direction.
Beat 6 (vo 921-1190, segs [[921,983],[1001,1076],[1084,1122],[1137,1153],[1165,1181]])
  [921-946) So they put
  [946-1001) a gun on a truck.
  [1001-1034) The emus could run
  [1034-1061) fifty kilometres
  [1061-1084) an hour,
  [1084-1137) over bumpy fields.
  [1137-1165) The truck…
  [1165-1190) could not.
Beat 7 (vo 1201-1314, segs [[1201,1313]])
  [1201-1233) The commander said
  [1233-1271) the birds could face
  [1271-1314) machine guns like tanks.
Beat 8 (vo 1324-1431, segs [[1324,1361],[1369,1430]])
  [1324-1369) After about a month,
  [1369-1404) the army packed up
  [1404-1431) and went home.
Beat 9 (vo 1441-1594, segs [[1441,1496],[1509,1539],[1555,1594]])
  [1441-1466) Farmers asked
  [1466-1509) for help again.
  [1509-1555) Several times.
  [1555-1594) The army said no.
Beat 10 (vo 1605-1707, segs [[1605,1630],[1642,1665],[1678,1706]])
  [1605-1642) The emus?
  [1642-1678) Still there.
  [1678-1707) Undefeated.
```

How they changed from before:
- Beat 2: "farmland in Western / Australia to grow / wheat." became "given farmland / in Western Australia / to grow wheat."
- Beat 5: "Every time they got / close," became "Every time / they got close,", and "split into / tiny groups and ran" became "split / into tiny groups / and ran".
- Beat 6: "So they put a / gun on a truck." became "So they put / a gun on a truck.", and "fifty kilometres an / hour," became "fifty kilometres / an hour,".
- Beat 7: "said the / … like / tanks." became "The commander said / the birds could face / machine guns like tanks."
- Beat 9: "for help / again." became "Farmers asked / for help again."
- Beats 1, 3, 4, 8 and 10 are unchanged.

Checks:
- No chunk now ends on a function word.
- Every chunk falls inside its phrase's VO segment, so the captions still pause where George pauses.
- The last chunk of every beat ends at the voice end.
- Remaining nit: beat 4 still ends with "And ten thousand / bullets." I preferred keeping "ten thousand" together over avoiding a one-word final chunk. The same split was there before.
