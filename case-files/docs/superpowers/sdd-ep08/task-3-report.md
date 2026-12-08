# Task 3 report: Ep08 composition + scenes 1-6

Status: DONE_WITH_CONCERNS (minor; see Concerns)

## Files (line counts)
New, under `src/episodes/ep08/`:
- `Ep08.tsx` (73): copied from the Ep07 structure. Absolute SFX via SfxTrack + sectionEnd cap, AmbientTrack (kit, "extend"), EndCard durationInFrames, `guides` prop defaults to false, placeholders for beats 7-11.
- `timeline.ts` (139): reads `episodes/ep08-max-headroom/timeline.json` (2001 f). SFX_LEN gets ep08 crtoff 45 / buzz 60 / tvstatic 132. VO_SEGMENTS measured with silencedetect -35 dB d=0.15 on all 11 clips. CAPTION_CHUNKS for all 11 beats (one red keyword per beat). Keywords for 7-11 are provisional. Max Headroom appears only in plain caption text in beat 4 and is never the keyword.
- `scenes/Beat01Hook.tsx` (80), `Beat02Chicago.tsx` (39), `Beat03Black.tsx` (38), `Beat04Figure.tsx` (59), `Beat05SignalCut.tsx` (40), `Beat06StrikesAgain.tsx` (45).
- `scenes/parts/DeskBase.tsx` (21, tab "CASE NO. 1987-11 · CHICAGO"), `Placeholder.tsx` (24), `Prints.tsx` (36, print slots, labels and string anchors), `Underline.tsx` (35, copied for Task 4).
None of these files import from another episode.

Edited (each change is one atomic, additive, asserted write, re-read immediately before):
- `src/Root.tsx`: Ep08 + ep08Timeline imports and the `Ep08` Composition, with defaultProps guides false. The Ep09 kit-sheet lines added by the other agent are kept.
- `package.json`: `"stills:ep08": "node scripts/render_beat_stills.mjs ep08"`.

## Cue frames used (beat-local, all read from timeline.json via sfxLocal)
- **B1** (0-223): typewriter 3 types "STILL UNSOLVED · CASE 08". Stamp 24 is the title thud for "THE NIGHT TV / WAS HIJACKED". Paper 60: the CrtStatic print slides in. Stamp 213: UNSOLVED (dropScale 1.3) lands just after "never caught." (phrase ends at 211), leaving 10 f of dwell. SLOW_CAMERA.
- **B2** (223-386): typewriter 3 types the tab. Paper 27: the skyline print slides in, built-in "TV ANTENNAS" tag on (42 px at 800 wide, frame y ~570, x ~110-330, inside the safe area). Typewriter 114, on "W G N T V": the "WGN-TV · CHICAGO" slip types (46 px, x 340-840).
- **B3** (386-529): paper 0: the news-desk TV print. Typewriter 12: "9:14 PM · SPORTS" slip (46 px). crtoff 116: `NewsDeskTv black` goes 0 to 1 over frames 115-119, with the kit's dying line, and the room glow dies with it. It stays black to the cut. "went black" segment starts at 102.
- **B4** (529-699): paper 0: the blank-figure print slides in over the resting black news print. Its tube is held black by a local cover drawn from the same tube path as intrusion-shapes. The figure fades up over frames 28-54, on "appeared", and sways with drift. Paper 72: a pre-typed slip "MASKED FIGURE · ON AIR" slides on (44 px, x 290-910). Static bed under the beat.
- **B5** (699-861): paper 0: the SwitchRack print. Buzz 46: the rack's static re-rolls every frame and the meters jump for the 2 s buzz (done by racing `drift`). The switch flips over frames 100-114, on "cut it off", and the monitor snow clears. Typewriter 96: "SIGNAL CUT · UNDER 30 SEC" slip (44 px, x 190-890).
- **B6** (861-1060): paper 0: the LivingRoomTv print, plus a small blank-figure print (the first hijacked TV) parked lower right. Red string runs from the small print's top border to the living-room set over frames 29-49, pinned at pin cue 51 ("it struck again"). Typewriter 87: "WTTW · 11 PM" slip (46 px, x 150-550).

Every beat uses DeskStage's camera, so each has a drift and push-in. Each new print enters over the previous one resting, so the folder never reads empty.

## Verification
- `npx tsc --noEmit`: no errors outside the known `src/longform` ones.
- `node scripts/render_beat_stills.mjs ep08` (guides on), mid-frame of every beat plus the end card, plus these extra frames: 1:30, 1:75, 1:216, 1:222, 2:12, 2:150, 3:110, 3:117, 3:140, 4:8, 4:40, 4:60, 4:120, 5:60, 5:107, 5:150, 6:40, 6:60, 6:150, 6:198. All are in `docs/screenshots/ep08-*.png`. I viewed them all as contact sheets.
- What the stills show:
  - The hook title and typed line fit the safe area, and the UNSOLVED stamp is landed at 216 and 222.
  - Tab typing, the skyline with the built-in tag, and the WGN slip all show.
  - The news desk is lit at 110, going dark at 117 and black at 140.
  - The black TV slides in at 4:8; the figure is faded up at 4:40 and 4:60. The silhouette is featureless, with no face, mask or glasses.
  - The MASKED slip shows at 4:120.
  - Static chatters during the buzz, the switch is mid-flip at 5:107, and it is flipped and clear at 5:150.
  - The string is drawing at 6:40 and pinned at 6:60.
  - The WTTW slip and the caption pills all end at x ≤ 950 and y ≤ 1498.
  - Placeholders and the end card render.
- Fix made after viewing: beat 6 first had the small print lower left with its pin on the silhouette, and the string crossed the "EXHIBIT E" label. I moved the print to the lower right and the pin to its top border. Re-rendered at 6:40/60/150/198: the label is clear.
- No text names a suspect, quotes the broadcast, or uses a catchphrase. No Doctor Who imagery: the WTTW set shows snow only. Tag text says "UNDER 30 SEC", matching the script.

## Concerns
1. Beat 4's second paper cue (72) had no visual in the script. I tied it to a pre-typed slip "MASKED FIGURE · ON AIR", which is not in the script table. Drop it if unwanted; the cue would then play with nothing moving. Task 2's comment puts this cue on "a masked figure", but at 2.4 s it actually falls after "appeared,".
2. The beat 6 tag "WTTW · 11 PM" is the script's wording. The VO says "about two hours later".
3. Placeholder 7's text reads "ABOUT 90 SECONDS" because I avoided a "≈" glyph in Special Elite. Task 4 should check that glyph for its "≈90 SECONDS" tag.
4. Beat 2 keeps the skyline's built-in "TV ANTENNAS" tag at full print size (it passes size and safe area). Small reuses should pass `labels={false}`.
