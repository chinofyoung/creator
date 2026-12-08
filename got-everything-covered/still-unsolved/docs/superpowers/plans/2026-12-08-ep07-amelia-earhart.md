# Still Unsolved Ep 7 "Amelia Earhart": implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task.

**Goal:** A Still Unsolved Short of about 60 seconds on the 1937 disappearance of Amelia Earhart and Fred Noonan, delivered with its script and post copy.

**Architecture:**
- Reuse the animated noir kit (`src/kit/`, `public/shared/sfx/`), including the caption-chunk helper, desk stage, SLOW_CAMERA, audio tracks, EndCard, Stamp `dropScale` and deskProps.
- Copy the audio pipeline from `episodes/ep06-wow-signal/scripts/` (it has the bed gain clamp). Copy the composition pattern from `src/episodes/ep05/`. Do not import from either.
- There are no mid-build gates.

**Spec:** `docs/design.md` (approved). Sources: `docs/superpowers/plans/sources-ep07.md`.

## Global constraints

- **No git:** this is not a git repo, so run no git commands and create no worktrees. Never run npm install.
- **Node:** run `export PATH=~/.nvm/versions/node/v22.22.0/bin:$PATH` before any node, tsc or remotion command.
- **Length:** 1080x1920 at 30 fps. Target 55–62 s; up to 66 s is accepted (≤1980 frames). Don't cut lines.
- **Palette:** the noir inks only: INK `#121417`, SLATE `#1c2530`, SLATE_MID `#3d4b5a`, FOG `#8e9ba6`, MANILA `#e6d8b8`, MANILA_SHADE `#c8b48a`, PHOTO `#efe9dc`, RED `#b0261c`. RED is the only accent: string, pins, stamps, marker notes, the caption keyword and the route line on the map.
- **Type:** Big Shoulders Stencil 800 for titles and stamps; Special Elite for typewriter labels; Oswald 700 for caption pills, with one red keyword per chunk; Permanent Marker for notes. Exhibit labels are at least 32 px.
- **Safe area:** no type at y<154, y>1498 or x>950. The caption pill must end at x≤950.
- **Stamps and folder:** stamps use `dropScale` ≈1.3 and stay ≥20 px clear of x 950 throughout the drop. The folder close never holds near open 0.5.
- **Stamp cues:** CASE OPEN and every verdict stamp (NO TRACE, UNPROVEN, RULED OUT) land just after the phrase they punctuate ends, never mid-phrase. Task 2 measures VO phrase ends (per-frame loudness or silencedetect) and cues each stamp at phrase end + 1–3 frames. If a stamp's SFX would overrun its beat, add an extra_gaps hold to that beat (shrink other holds first to stay ≤1980 frames). Reviewers rejected Ep04 and Ep05 for this.
- **Audio levels:** loop beds land at about −20 LUFS via `loopable()` with gain clamped `max(-30.0, min(60.0, ...))`. One-shot SFX land at −24 to −29 LUFS using `gain_db` in lines.json (Ep06's printer shipped at −11.9 LUFS and had to be redone). Leading silence ≤50 ms. `audio-report.md` is a required deliverable.
- **Evidence prints:** duotone slate halftone illustrations, each with one clear silhouette. Never photoreal, never real photos. **No portrait or face of Earhart or Noonan**: they appear only as typed names or as tiny, faceless silhouettes at a distance.
- **Built-in rings and tags:** never stack a red MarkerCircle on a piece's built-in dashed ring. Any built-in tag must pass the safe area and ≥32 px effective size at its placement, and the piece needs a `labels` prop to turn tags off.
- **Kit files:** art goes in `src/kit/scenes/earhart-*.tsx`, each under about 240 lines, appended to `src/kit/scenes/index.ts`, with a kit sheet `still:kit07`.
- **Root and package.json:** only one agent edits `src/Root.tsx` and `package.json` at a time; the controller serializes this across episodes. Task 1 registers the kit sheet, Task 3 the composition, Task 5 adds `render:ep07`. Task 2 and Task 4 never touch them.
- **Tone:** two people were lost; keep it sober and respectful. No crash drama, no speculation about suffering.
- **Voice:** Brian (`nPczCjzI2devNBz1zQrb`), eleven_v4, stability 0.45, similarity 0.75, style 0.35, speaker boost on, speed 1.0.
- **API key:** load it with `export ELEVENLABS_API_KEY="$(zsh -ic 'printf %s "$ELEVENLABS_API_KEY"' 2>/dev/null)"`. Never echo it, never dump env. Turn the sandbox off for network calls and renders.
- **Never include:** "Unsolved Mysteries" as a title, GoAbroad references, "Why Does That Happen?", Weird History branding, a host, or horror.
- **Accuracy:** stick to the record. Never include:
  - any claim the plane or remains have been found;
  - the 2024 sonar image presented as the plane (it was rocks);
  - Japanese capture, Saipan execution or "lived on under another name" stories as fact, or the debunked 2017 "Marshall Islands photo";
  - the 1940 Nikumaroro bones or artifacts as proof; Nikumaroro is a hypothesis;
  - an exact search cost or area in the VO (sources vary); invented radio quotes beyond the 7:42 a.m. message.
- **Facts:**
  - Earhart was attempting to become the first woman to fly around the world, on a roughly equatorial route of about 29,000 miles, in a twin-engine Lockheed Electra 10E. Fred Noonan was her navigator.
  - A first attempt ended in a crash on takeoff at Luke Field, Hawaii, in March 1937; the second attempt flew eastward.
  - On 2 July 1937, about 10:00 a.m. local time, they left Lae, New Guinea, for Howland Island, about 2,556 miles away. About 22,000 miles were behind them and about 7,000 remained.
  - Howland is a tiny, flat island. The Coast Guard cutter Itasca waited there for radio and navigation support.
  - At 7:42 a.m. (Itasca time) the Itasca logged her saying, in substance, "We must be on you but cannot see you … gas is running low." Log transcriptions vary slightly.
  - At about 8:43 a.m. she reported flying the line of position "157 337". The Itasca heard nothing more from her.
  - The Navy and Coast Guard searched until 19 July 1937 and found no trace. She was declared dead in absentia on 5 January 1939.
  - Most historians favour "crashed and sank" near Howland. The Nikumaroro (Gardner Island) castaway hypothesis is a theory; no definitive link has been found.
  - **Recent, hedged:** Deep Sea Vision's sonar image (publicised January 2024) was confirmed in November 2024 to be a natural rock formation. Records were ordered declassified in September 2025. An October 2026 Purdue-backed expedition found the Nikumaroro "Taraia Object" was likely a clump of trees. None of this solved the case.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Still Unsolved/Season 1/Ep07 - Amelia Earhart/` containing `Ep07 - Amelia Earhart.mp4`, `Script.md` and `Post copy.txt`. Also `out/ep07-preview-small.mp4`.
- **Screenshots:** PNGs go only in `docs/screenshots/`.

## Review focus

1. **No faces or portraits,** and a sober tone about two lost people.
2. **Accuracy and hedging:** dates, the 7:42 message, the sonar image called rocks, Nikumaroro framed as a theory.
3. **The radio-message beat lands** as the "doesn't add up" clue.
4. **Stamp cues:** NO TRACE, both UNPROVEN, RULED OUT and CASE OPEN each land just after their phrase ends.
5. **Look, motion and levels match Ep 1–6,** the kit is reused, and the safe area holds.

---

## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | In 1937, Amelia Earhart vanished over the Pacific. She was never found. | In nineteen thirty-seven, Amelia Earhart vanished over the Pacific. She was never found. | Hook. Typed "STILL UNSOLVED · CASE 07". Stencil title "LOST OVER THE PACIFIC" thuds in. A print of a twin-engine Electra silhouette over open ocean slides in, and the UNSOLVED stamp lands. |
| 2 | She was trying to become the first woman to fly around the world. | (same) | The tab types "CASE NO. 1937-07 · EARHART". A world route map print with a red dashed route around the equator. Keyword "AROUND THE WORLD". |
| 3 | With navigator Fred Noonan, she had seven thousand miles to go. | (same) | Typed crew card "PILOT: A. EARHART · NAVIGATOR: F. NOONAN". The red route line stops in New Guinea; tag "7,000 MI TO GO". No portraits. |
| 4 | On July 2nd, they took off for Howland Island, a tiny speck in the Pacific. | On July second, they took off for Howland Island, a tiny speck in the Pacific. | A print of a tiny flat island seen from above in a vast sea. Typed tag "HOWLAND ISLAND · 2 JUL 1937". Keyword "SPECK". |
| 5 | A Coast Guard ship waited there, listening by radio. | (same) | A print of the cutter Itasca offshore, radio masts against the dawn. Typed tag "USCGC ITASCA". |
| 6 | Her voice came through: "We must be on you, but cannot see you. Gas is running low." | Her voice came through: We must be on you, but cannot see you. Gas is running low. | A print of a 1930s radio set with headphones. A typed log slip "7:42 AM · WE MUST BE ON YOU BUT CANNOT SEE YOU". Red marker underlines "CANNOT SEE YOU" with "?". Keyword "CANNOT SEE". |
| 7 | About an hour later, she radioed one last position. Then the ship heard nothing. | (same) | Typed log slip "8:43 AM · LINE 157 337". The radio print dims. Keyword "NOTHING". |
| 8 | The Navy and Coast Guard searched for over two weeks. They found nothing. | (same) | A print of a search seaplane over empty ocean. Typed tag "SEARCH ENDS 19 JUL 1937". A NO TRACE stamp lands just after "nothing". |
| 9 | Most experts think they ran out of fuel and sank. Others think they died as castaways on a remote island. | (same) | Two theory cards: "THEORY 1 · OUT OF FUEL, SANK" and "THEORY 2 · CASTAWAYS ON NIKUMARORO" with a small atoll print. Each is stamped "UNPROVEN" just after its phrase. |
| 10 | In 2024, a sonar image looked like her plane. It turned out to be rocks. | In twenty twenty-four, a sonar image looked like her plane. It turned out to be rocks. | A sonar strip print with a plane-shaped blob. Typed tag "2024 SONAR TARGET". A RULED OUT stamp lands just after "rocks". |
| 11 | Nearly ninety years later, no one knows exactly what happened to Amelia Earhart. | (same) | Pull back to the folder with all exhibits strung together. The folder closes, and CASE OPEN lands just after "Earhart". |
| — | (end card) | — | The kit `EndCard`, unchanged. |

**SFX:**

| Name | Source or prompt | Where |
|---|---|---|
| shared foley | Reuse `public/shared/sfx/` | Throughout |
| `ep07/ocean` | "open Pacific ocean swell and soft wind, no birds, steady, continuous, loopable" (5.0 s) | Bed on beats 1, 4, 5, 8 and 10 (about 0.2) |
| `ep07/engine` | "1930s twin-engine propeller plane droning past in the distance" (2.5 s) | Beat 1 under the print, and beat 4 on "took off" |
| `ep07/radio` | "crackly 1930s shortwave radio static burst with faint tuning whine" (2.0 s) | Beat 6, under the message, and beat 7 fading out on "heard nothing" |

---

### Task 1: Ep 7 evidence art and a kit sheet

**Files:** create `src/kit/scenes/earhart-*.tsx` (each under about 240 lines) and append re-exports to `src/kit/scenes/index.ts`. The scenes, each with one clear silhouette and no faces:
- ElectraOverSea
- WorldRouteMap (`progress` 0..1 for the red route; `labels`)
- HowlandSpeck
- ItascaCutter
- RadioSet (1930s receiver and headphones; `dim` 0..1)
- SearchPlaneSea
- NikumaroroAtoll (small, for the theory card)
- SonarStrip (sonar printout with a plane-shaped blob)

Create `src/KitSheetEp07.tsx`, register it in Root, and add `"still:kit07": "remotion still src/index.ts KitSheetEp07 docs/screenshots/kit-sheet-ep07.png"`.

Steps:
1. Build the scenes in the Ep 1–6 duotone style.
2. Verify: run typecheck; run `still:kit07`, view it and iterate; confirm `kit-sheet-ep06.png` is md5-unchanged by re-rendering to a scratch name.
3. Report.

### Task 2: Ep 7 voice, sound effects and timeline (runs in parallel)

In `episodes/ep07-amelia-earhart/`, create `SCRIPT.md` (verbatim), `lines.json`, `scripts/` (copied from Ep 6), `timeline.json`, `audio-report.md` and `ep07-narration-preview.mp3`. Output goes to `public/ep07/vo/` and `public/ep07/sfx/`.

- Copy the tests and run them RED, then GREEN. Load the API key with the Global command; never echo it.
- Generate the audio idempotently, with the sandbox off.
- Loop beds: `loopable()` to about −20 LUFS with the gain clamp. One-shots: trim leading silence to ≤50 ms and use `gain_db` to land at −24 to −29 LUFS; record `lead` and `gain_db` in lines.json.
- Build the timeline at gap 0.25 with extra_gaps `{6: 0.5, 9: 0.4, 11: 0.8}`. Stay at or under 1980 frames; if over, shrink extra_gaps first.
- Measure VO phrase ends and cue NO TRACE (8), both UNPROVEN (9), RULED OUT (10) and CASE OPEN (11) at phrase end + 1–3 frames, adding a hold where a stamp SFX would overrun.
- Place SFX at absolute frames, and put the top-level `ambient` array in the timeline (roomtone 0.18 throughout, plus the ocean bed).
- `audio-report.md`: measured LUFS of every new SFX at its played gain, each stamp cue with its phrase-end frame, and the total.

### Task 3: Composition and scenes 1–6

Create `src/episodes/ep07/`: `Ep07.tsx`, `timeline.ts`, `scenes/Beat01Hook.tsx` … `Beat06Message.tsx` and `scenes/parts/`. Register Ep07 in Root and add `stills:ep07`.

- Build scenes 1–6, with placeholders for 7–11, following the established rules (absolute SFX, AmbientTrack "extend", capped overruns, no cross-scene or cross-episode imports, a drift and push-in on every beat).
- In beat 6 the red underline draws on cue, after the log slip has typed in.
- Check every built-in map tag at its placement for safe area and size. Verify with stills.

### Task 4: Scenes 7–11

Create and swap in `Beat07LastCall.tsx`, `Beat08Search.tsx`, `Beat09Theories.tsx`, `Beat10Sonar.tsx` and `Beat11Unknown.tsx`.

- Use SLOW_CAMERA for beats 10 and 11.
- Folder close: leave room for the cover swing and never hold near 0.5.
- Every stamp follows the stamp-cue rule; CASE OPEN uses `dropScale` ≈1.3 and lands just after "Earhart". Move cues in timeline.json if needed.

Verify with stills, including the swing and each stamp's landing frame.

### Task 5: Final render and delivery

- **Render:** add `"render:ep07": "remotion render src/index.ts Ep07 out/ep07-amelia-earhart.mp4 --codec=h264"`.
- **Loudness:** two-pass loudnorm at −14. If it goes dynamic, retarget I to about −13.0 using the pass-1 measurements. If the AAC true peak overshoots, add `alimiter=limit=0.8:level=disabled:attack=2:release=50` after loudnorm/aresample. Accept −14.6 to −13.5 LUFS and ≤ −1.0 dBTP, measured on the encoded file. Cut with `-t`.
- **Checks:** run ffprobe. Save 5 final frames as `docs/screenshots/ep07-final-*.png` and view them.
- **Post copy:**
  - Title: "Amelia Earhart Vanished in 1937. She's Never Been Found #shorts"
  - Description: 2 true, hedged sentences, then "Follow Got Everything Covered for more unsolved mysteries."
  - Hashtags: `#shorts #mystery #unsolved #StillUnsolved #ameliaearhart #history #didyouknow`
  - A Facebook caption.
- **Deliverables:** the MP4, `Script.md`, Post copy, `render-report.md`, and a preview under 30 MB.
