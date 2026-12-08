# Still Unsolved Ep 8 "The Max Headroom Hijacking": implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task.

**Goal:** A Still Unsolved Short of about 60 seconds on the 22 November 1987 broadcast signal intrusions at WGN-TV and WTTW in Chicago, delivered with its script and post copy.

**Architecture:**
- Reuse the animated noir kit (`src/kit/`, `public/shared/sfx/`), including the caption-chunk helper, desk stage, SLOW_CAMERA, audio tracks, EndCard, Stamp `dropScale` and deskProps.
- Copy the audio pipeline from `episodes/ep06-wow-signal/scripts/` (it has the bed gain clamp). Copy the composition pattern from `src/episodes/ep05/`. Do not import from either.
- There are no mid-build gates.

**Spec:** `docs/design.md` (approved). Sources: `docs/superpowers/plans/sources-ep08.md`.

## Global constraints

- **No git:** this is not a git repo, so run no git commands and create no worktrees. Never run npm install.
- **Node:** run `export PATH=~/.nvm/versions/node/v22.22.0/bin:$PATH` before any node, tsc or remotion command.
- **Length:** 1080x1920 at 30 fps. Target 55–62 s; up to 66 s is accepted (≤1980 frames). Don't cut lines.
- **Palette:** the noir inks only: INK `#121417`, SLATE `#1c2530`, SLATE_MID `#3d4b5a`, FOG `#8e9ba6`, MANILA `#e6d8b8`, MANILA_SHADE `#c8b48a`, PHOTO `#efe9dc`, RED `#b0261c`. RED is the only accent: string, pins, stamps, marker notes and the caption keyword. TV static stays in slate and fog, never colour bars.
- **Type:** Big Shoulders Stencil 800 for titles and stamps; Special Elite for typewriter labels; Oswald 700 for caption pills, with one red keyword per chunk; Permanent Marker for notes. Exhibit labels are at least 32 px.
- **Safe area:** no type at y<154, y>1498 or x>950. The caption pill must end at x≤950.
- **Stamps and folder:** stamps use `dropScale` ≈1.3 and stay ≥20 px clear of x 950 throughout the drop. The folder close never holds near open 0.5.
- **Stamp cues:** CASE OPEN and every verdict stamp (UNIDENTIFIED, UNPROVEN) land just after the phrase they punctuate ends, never mid-phrase. Task 2 measures VO phrase ends (per-frame loudness or silencedetect) and cues each stamp at phrase end + 1–3 frames. If a stamp's SFX would overrun its beat, add an extra_gaps hold to that beat (shrink other holds first to stay ≤1980 frames). Reviewers rejected Ep04 and Ep05 for this.
- **Audio levels:** loop beds land at about −20 LUFS via `loopable()` with gain clamped `max(-30.0, min(60.0, ...))`. One-shot SFX land at −24 to −29 LUFS using `gain_db` in lines.json (Ep06's printer shipped at −11.9 LUFS and had to be redone). The `ep08/buzz` one-shot is harsh by nature: keep it at the quiet end of the band. Leading silence ≤50 ms. `audio-report.md` is a required deliverable.
- **Evidence prints:** duotone slate halftone illustrations, each with one clear silhouette. Never photoreal, never real photos, never people's faces.
- **Character likeness:** do NOT recreate the Max Headroom character's likeness, mask, sunglasses, hairstyle or name styling anywhere in the art. Show TV sets, static, a broadcast tower, a microwave dish and a blank, featureless head-and-shoulders silhouette only. The name may appear in the VO and in plain caption text only. Don't say or show the character's catchphrases. No Doctor Who imagery (no police box, logos or characters); the show is named in VO only.
- **Content:** omit the lewd content of the broadcast entirely, in VO, captions, art, post copy and hashtags. Don't describe what the figure said or did beyond "appeared" and "swayed".
- **Built-in rings and tags:** never stack a red MarkerCircle on a piece's built-in dashed ring. Any built-in tag must pass the safe area and ≥32 px effective size at its placement, and the piece needs a `labels` prop to turn tags off.
- **Kit files:** art goes in `src/kit/scenes/intrusion-*.tsx`, each under about 240 lines, appended to `src/kit/scenes/index.ts`, with a kit sheet `still:kit08`.
- **Root and package.json:** only one agent edits `src/Root.tsx` and `package.json` at a time; the controller serializes this across episodes. Task 1 registers the kit sheet, Task 3 the composition, Task 5 adds `render:ep08`. Task 2 and Task 4 never touch them.
- **Tone:** curious and a little uncanny, not creepy. Nobody was hurt.
- **Voice:** Brian (`nPczCjzI2devNBz1zQrb`), eleven_v4, stability 0.45, similarity 0.75, style 0.35, speaker boost on, speed 1.0.
- **API key:** load it with `export ELEVENLABS_API_KEY="$(zsh -ic 'printf %s "$ELEVENLABS_API_KEY"' 2>/dev/null)"`. Never echo it, never dump env. Turn the sandbox off for network calls and renders.
- **Never include:** "Unsolved Mysteries" as a title, GoAbroad references, "Why Does That Happen?", Weird History branding, a host, or horror.
- **Accuracy:** stick to the record. Never include:
  - any suspect's name, or online "I know who did it" claims as fact;
  - an exact WGN duration (sources give about 17 to 30 seconds; say "under half a minute") or an exact WTTW time (sources give 11:10 to 11:20 p.m.; say "about two hours later");
  - a claim that the FBI ran the case (the FCC investigation is documented);
  - the lewd content, quoted lines from the broadcast, or the catchphrases.
- **Facts:**
  - On Sunday 22 November 1987, two Chicago stations had their signals hijacked by someone in a Max Headroom mask and sunglasses, in front of a moving sheet of corrugated metal.
  - WGN-TV, 9:14 p.m., during the sports segment of *The Nine O'Clock News* (Dan Roan was narrating Bears highlights). The screen went black, then the masked figure appeared with no sound but a buzz. WGN engineers switched the studio-to-transmitter link frequency and ended it in under half a minute. Roan returned saying, "Well, if you're wondering what's happened, so am I."
  - About two hours later, WTTW (Chicago's PBS station) was hijacked during the *Doctor Who* serial "Horror of Fang Rock". This time there was distorted audio, and it lasted about 90 seconds. No engineers were on duty at the transmitter site to stop it.
  - The intruders overpowered the stations' studio-to-transmitter microwave links with a stronger signal, which took real technical skill and equipment.
  - The FCC investigated; no one was identified. The five-year statute of limitations expired in 1992. No one has ever been identified or credibly claimed responsibility.
  - Theories include a station insider and Chicago's underground hacker scene. Neither is proven.
  - **Recent:** no new identification or official development as of December 2026.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Still Unsolved/Season 1/Ep08 - The Max Headroom Hijacking/` containing `Ep08 - The Max Headroom Hijacking.mp4`, `Script.md` and `Post copy.txt`. Also `out/ep08-preview-small.mp4`.
- **Screenshots:** PNGs go only in `docs/screenshots/`.

## Review focus

1. **No character likeness, no lewd content, no catchphrases** anywhere: art, captions, VO, post copy.
2. **Accuracy:** WGN-TV and WTTW named correctly, 9:14 p.m., "under half a minute", "about ninety seconds", FCC, 1992.
3. **The microwave-link clue lands** as the "doesn't add up" beat.
4. **Stamp cues:** UNIDENTIFIED, both UNPROVEN and CASE OPEN each land just after their phrase ends.
5. **Look, motion and levels match Ep 1–6,** the kit is reused, and the buzz is not harsh.

---

## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1987, someone hijacked two Chicago TV stations in one night. They were never caught. | In nineteen eighty-seven, someone hijacked two Chicago TV stations in one night. They were never caught. | Hook. Typed "STILL UNSOLVED · CASE 08". Stencil title "THE NIGHT TV WAS HIJACKED" thuds in. A print of an old CRT television glowing with static in a dark room slides in, and the UNSOLVED stamp lands. |
| 2 | It began on November 22nd, during the nine o'clock news on WGN-TV. | It began on November twenty-second, during the nine o'clock news on W G N T V. | The tab types "CASE NO. 1987-11 · CHICAGO". A print of the Chicago skyline at night with broadcast antennas on the tallest towers. Typed tag "WGN-TV · CHICAGO". |
| 3 | At 9:14 p.m., during the sports report, the screen went black. | At nine fourteen p.m., during the sports report, the screen went black. | A print of a TV showing an empty news desk, then the screen cuts to black. Typed tag "9:14 PM · SPORTS". Keyword "BLACK". |
| 4 | Then a masked figure appeared, dressed as Max Headroom, a popular TV character. | (same) | A TV print showing a blank, featureless head-and-shoulders silhouette in front of vertical metal stripes. No face, mask detail or sunglasses. Keyword "MASKED". |
| 5 | There was no sound, only a buzz. Engineers cut it off in under half a minute. | (same) | A print of a control-room rack with a big frequency switch flipping over. Typed tag "SIGNAL CUT · UNDER 30 SEC". Keyword "BUZZ". |
| 6 | About two hours later, it struck again, on WTTW, during an episode of Doctor Who. | About two hours later, it struck again, on W T T W, during an episode of Doctor Who. | A print of an armchair facing a glowing TV in a dark living room. Typed tag "WTTW · 11 PM". Red string from the first TV print to this one. |
| 7 | This time it lasted about ninety seconds. Nobody was at the transmitter to stop it. | (same) | A broadcast tower print at night with a blinking red beacon. Typed tag "≈90 SECONDS". Keyword "NINETY". |
| 8 | Whoever did it overpowered the stations' own microwave signals. That took skill and serious gear. | (same) | A print of a rooftop microwave dish with beam arcs reaching a tower. Red marker note "WHO HAD THE GEAR?". Keyword "MICROWAVE". |
| 9 | The FCC investigated. No one was ever identified. | The F.C.C. investigated. No one was ever identified. | Typed memo slip "FCC · INVESTIGATION · 1987". An UNIDENTIFIED stamp lands just after "identified". |
| 10 | Some suspect a station insider. Others, Chicago's hacker underground. | (same) | Two theory cards: "THEORY 1 · A STATION INSIDER" and "THEORY 2 · CHICAGO HACKERS". Each is stamped "UNPROVEN" just after its phrase. |
| 11 | The deadline to charge anyone passed in 1992. No one knows who was behind the mask. | The deadline to charge anyone passed in nineteen ninety-two. No one knows who was behind the mask. | A typed slip "STATUTE EXPIRED · 1992". Pull back to the folder with all exhibits strung together. The folder closes, and CASE OPEN lands just after "mask". |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**SFX:**

| Name | Source or prompt | Where |
|---|---|---|
| shared foley | Reuse `public/shared/sfx/` | Throughout |
| `ep08/tvstatic` | "old CRT television static hiss, soft, steady, continuous, loopable" (5.0 s) | Bed on beats 1, 3, 4, 6 and 7 (about 0.18) |
| `ep08/crtoff` | "old CRT television picture cutting out with a soft pop and fading whine" (1.5 s) | Beat 3, on "went black" |
| `ep08/buzz` | "low electronic video buzz from a TV speaker, broadcast interference, short" (2.0 s) | Beat 5, on "only a buzz" (quiet end of the band) |

---

### Task 1: Ep 8 evidence art and a kit sheet

**Files:** create `src/kit/scenes/intrusion-*.tsx` (each under about 240 lines) and append re-exports to `src/kit/scenes/index.ts`. The scenes, each with one clear silhouette:
- CrtStatic (old TV glowing with static in a dark room)
- ChicagoTowers (night skyline with broadcast antennas; `labels`)
- NewsDeskTv (TV showing an empty news desk; `black` 0..1 cuts to black)
- BlankFigureTv (TV showing a blank, featureless head-and-shoulders silhouette before vertical metal stripes; no face, mask detail, glasses or hair styling)
- SwitchRack (control-room rack with a big frequency switch; `flip` 0..1)
- LivingRoomTv (armchair facing a glowing TV)
- BroadcastTower (tower with red beacon)
- MicrowaveDish (rooftop dish with beam arcs; `beam` 0..1)

Create `src/KitSheetEp08.tsx`, register it in Root, and add `"still:kit08": "remotion still src/index.ts KitSheetEp08 docs/screenshots/kit-sheet-ep08.png"`.

Steps:
1. Build the scenes in the Ep 1–7 duotone style.
2. Verify: run typecheck; run `still:kit08`, view it and iterate; confirm `kit-sheet-ep07.png` is md5-unchanged by re-rendering to a scratch name. Check BlankFigureTv at full size: it must not read as the character.
3. Report.

### Task 2: Ep 8 voice, sound effects and timeline (runs in parallel)

In `episodes/ep08-max-headroom/`, create `SCRIPT.md` (verbatim), `lines.json`, `scripts/` (copied from Ep 6), `timeline.json`, `audio-report.md` and `ep08-narration-preview.mp3`. Output goes to `public/ep08/vo/` and `public/ep08/sfx/`.

- Copy the tests and run them RED, then GREEN. Load the API key with the Global command; never echo it.
- Generate the audio idempotently, with the sandbox off. Check the TTS reads "W G N T V", "W T T W" and "F.C.C." as letters.
- Loop beds: `loopable()` to about −20 LUFS with the gain clamp. One-shots: trim leading silence to ≤50 ms and use `gain_db` to land at −24 to −29 LUFS; record `lead` and `gain_db` in lines.json.
- Build the timeline at gap 0.25 with extra_gaps `{9: 0.4, 10: 0.4, 11: 0.8}`. Stay at or under 1980 frames; if over, shrink extra_gaps first.
- Measure VO phrase ends and cue UNIDENTIFIED (9), both UNPROVEN (10) and CASE OPEN (11) at phrase end + 1–3 frames, adding a hold where a stamp SFX would overrun.
- Place SFX at absolute frames, and put the top-level `ambient` array in the timeline (roomtone 0.18 throughout, plus the static bed).
- `audio-report.md`: measured LUFS of every new SFX at its played gain, each stamp cue with its phrase-end frame, and the total.

### Task 3: Composition and scenes 1–6

Create `src/episodes/ep08/`: `Ep08.tsx`, `timeline.ts`, `scenes/Beat01Hook.tsx` … `Beat06StrikesAgain.tsx` and `scenes/parts/`. Register Ep08 in Root and add `stills:ep08`.

- Build scenes 1–6, with placeholders for 7–11, following the established rules (absolute SFX, AmbientTrack "extend", capped overruns, no cross-scene or cross-episode imports, a drift and push-in on every beat).
- In beat 3 the screen cuts to black on "went black"; in beat 4 the blank silhouette fades up after it.
- Check every built-in tag at its placement for safe area and size. Verify with stills.

### Task 4: Scenes 7–11

Create and swap in `Beat07NinetySeconds.tsx`, `Beat08Microwave.tsx`, `Beat09Investigation.tsx`, `Beat10Theories.tsx` and `Beat11Unknown.tsx`.

- Use SLOW_CAMERA for beats 10 and 11.
- Folder close: leave room for the cover swing and never hold near 0.5.
- Every stamp follows the stamp-cue rule; CASE OPEN uses `dropScale` ≈1.3 and lands just after "mask". Move cues in timeline.json if needed.

Verify with stills, including the swing and each stamp's landing frame.

### Task 5: Final render and delivery

- **Render:** add `"render:ep08": "remotion render src/index.ts Ep08 out/ep08-max-headroom.mp4 --codec=h264"`.
- **Loudness:** two-pass loudnorm at −14. If it goes dynamic, retarget I to about −13.0 using the pass-1 measurements. If the AAC true peak overshoots, add `alimiter=limit=0.8:level=disabled:attack=2:release=50` after loudnorm/aresample. Accept −14.6 to −13.5 LUFS and ≤ −1.0 dBTP, measured on the encoded file. Cut with `-t`.
- **Checks:** run ffprobe. Save 5 final frames as `docs/screenshots/ep08-final-*.png` and view them.
- **Post copy:**
  - Title: "Someone Hijacked Chicago TV in 1987 and Was Never Caught #shorts"
  - Description: 2 true, hedged sentences with no lewd detail, then "Follow Got Everything Covered for more unsolved mysteries."
  - Hashtags: `#shorts #mystery #unsolved #StillUnsolved #maxheadroomincident #tvhistory #didyouknow`
  - A Facebook caption.
- **Deliverables:** the MP4, `Script.md`, Post copy, `render-report.md`, and a preview under 30 MB.
