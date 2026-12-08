# Still Unsolved Ep 10 "The Oak Island Money Pit": implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task by task.

**Goal:** A Still Unsolved Short of about 60 seconds on the Oak Island "Money Pit" in Nova Scotia, separating the origin legend from the documented record, delivered with its script and post copy.

**Architecture:**
- Reuse the animated noir kit (`src/kit/`, `public/shared/sfx/`), including the caption-chunk helper, desk stage, SLOW_CAMERA, audio tracks, EndCard, Stamp `dropScale` and deskProps.
- Copy the audio pipeline from `episodes/ep06-wow-signal/scripts/` (it has the bed gain clamp). Copy the composition pattern from `src/episodes/ep05/`. Do not import from either.
- There are no mid-build gates.

**Spec:** `docs/design.md` (approved). Sources: `docs/superpowers/plans/sources-ep10.md`.

## Global constraints

- **No git:** this is not a git repo, so run no git commands and create no worktrees. Never run npm install.
- **Node:** run `export PATH=~/.nvm/versions/node/v22.22.0/bin:$PATH` before any node, tsc or remotion command.
- **Length:** 1080x1920 at 30 fps. Target 55–62 s; up to 66 s is accepted (≤1980 frames). Don't cut lines.
- **Palette:** the noir inks only: INK `#121417`, SLATE `#1c2530`, SLATE_MID `#3d4b5a`, FOG `#8e9ba6`, MANILA `#e6d8b8`, MANILA_SHADE `#c8b48a`, PHOTO `#efe9dc`, RED `#b0261c`. RED is the only accent: string, pins, stamps, marker notes and the caption keyword.
- **Type:** Big Shoulders Stencil 800 for titles and stamps; Special Elite for typewriter labels; Oswald 700 for caption pills, with one red keyword per chunk; Permanent Marker for notes. Exhibit labels are at least 32 px.
- **Safe area:** no type at y<154, y>1498 or x>950. The caption pill must end at x≤950.
- **Stamps and folder:** stamps use `dropScale` ≈1.3 and stay ≥20 px clear of x 950 throughout the drop. The folder close never holds near open 0.5.
- **Stamp cues:** CASE OPEN and every verdict stamp (UNVERIFIED, UNPROVEN, NO TUNNELS) land just after the phrase they punctuate ends, never mid-phrase. Task 2 measures VO phrase ends (per-frame loudness or silencedetect) and cues each stamp at phrase end + 1–3 frames. If a stamp's SFX would overrun its beat, add an extra_gaps hold to that beat (shrink other holds first to stay ≤1980 frames). Reviewers rejected Ep04 and Ep05 for this.
- **Audio levels:** loop beds land at about −20 LUFS via `loopable()` with gain clamped `max(-30.0, min(60.0, ...))`. One-shot SFX land at −24 to −29 LUFS using `gain_db` in lines.json (Ep06's printer shipped at −11.9 LUFS and had to be redone). Leading silence ≤50 ms. `audio-report.md` is a required deliverable.
- **Evidence prints:** duotone slate halftone illustrations, each with one clear silhouette. Never photoreal, never real photos, never portraits; Roosevelt appears only as a typed name.
- **The carved stone:** draw it with abstract, unreadable marks. Never invent symbols that look like a real inscription, and never show a "translation".
- **Built-in rings and tags:** never stack a red MarkerCircle on a piece's built-in dashed ring. Any built-in tag must pass the safe area and ≥32 px effective size at its placement, and the piece needs a `labels` prop to turn tags off.
- **Kit files:** art goes in `src/kit/scenes/oakisland-*.tsx`, each under about 240 lines, appended to `src/kit/scenes/index.ts`, with a kit sheet `still:kit10`.
- **Root and package.json:** only one agent edits `src/Root.tsx` and `package.json` at a time; the controller serializes this across episodes. Task 1 registers the kit sheet, Task 3 the composition, Task 5 adds `render:ep10`. Task 2 and Task 4 never touch them.
- **Tone:** wry, patient curiosity about two centuries of digging. **No treasure is promised or implied** anywhere: VO, captions, art, post title or hashtags.
- **Voice:** Brian (`nPczCjzI2devNBz1zQrb`), eleven_v4, stability 0.45, similarity 0.75, style 0.35, speaker boost on, speed 1.0.
- **API key:** load it with `export ELEVENLABS_API_KEY="$(zsh -ic 'printf %s "$ELEVENLABS_API_KEY"' 2>/dev/null)"`. Never echo it, never dump env. Turn the sandbox off for network calls and renders.
- **Never include:** "Unsolved Mysteries" as a title, GoAbroad references, "Why Does That Happen?", Weird History branding, a host, or horror.
- **Accuracy:** stick to the record and label the legend as legend. Never include:
  - any reference to the TV series about the island or its cast, or the island's current owners;
  - a "curse", the deaths in past digs, or the 1965 accident;
  - the 1795 story, the log platforms or the carved stone stated as fact (say "the story goes" / "legend says");
  - the "two million pounds" inscription translation, the 1971 borehole camera "chests and hand", Templars, the Grail, the Ark, Marie Antoinette, Shakespeare or Captain Kidd as anything but unnamed "theories";
  - "nothing has ever been found" (an axe, an anchor and other small objects have been reported); say "no treasure";
  - "over 200 years of digging" (documented digging dates from the mid-1800s; say "over 150 years").
- **Facts:**
  - Oak Island is a small island (about 1.6 by 0.8 km) in Mahone Bay on Nova Scotia's Atlantic coast, Canada.
  - **Legend:** in 1795, teenager Daniel McGinnis found a depression near an oak and began digging with friends, hitting oak platforms about every 10 feet. Later diggers supposedly found a stone carved with symbols at about 90 feet.
  - **Record of the legend:** the earliest known printed accounts date from the 1850s–60s (1857 and 1863 are both cited), decades after 1795. The stone's inscription was never reliably recorded, and the stone is lost.
  - **Documented digging:** treasure companies dug from the mid-1800s on (the Oak Island Association in 1861, the Halifax Company in 1866, and many since), repeatedly flooded by seawater.
  - Franklin D. Roosevelt was part of the 1909 Old Gold Salvage group that dug on the island.
  - A 1995 Woods Hole Oceanographic Institution study attributed the flooding to natural tidal and freshwater interaction and found no evidence of man-made flood tunnels.
  - Natural explanations proposed include sinkholes or cavities in anhydrite/limestone. Buried-deposit theories remain unproven. No treasure has been found.
  - **Recent:** digging continues under a provincial licence (Oak Island Treasure Act, 2011). No confirmed treasure as of December 2026.
- **Deliverables:** `/Users/chinoyoung/Desktop/Creator/Got Everything Covered/Still Unsolved/Season 1/Ep10 - The Oak Island Money Pit/` containing `Ep10 - The Oak Island Money Pit.mp4`, `Script.md` and `Post copy.txt`. Also `out/ep10-preview-small.mp4`.
- **Screenshots:** PNGs go only in `docs/screenshots/`.

## Review focus

1. **Legend versus record:** the 1795 story, logs and stone are labelled as legend; the dated facts are on record.
2. **No treasure promised,** no TV show, no curse or deaths.
3. **The flooding beat lands** as the "doesn't add up" clue.
4. **Stamp cues:** UNVERIFIED, both UNPROVEN, NO TUNNELS and CASE OPEN each land just after their phrase ends.
5. **Look, motion and levels match Ep 1–6,** the kit is reused, and the safe area holds.

---

## Episode script (exact copy)

| # | Caption | TTS text | Visual |
|---|---|---|---|
| 1 | For over 150 years, people have dug for treasure on one small island. None has ever been found. | For over a hundred and fifty years, people have dug for treasure on one small island. None has ever been found. | Hook. Typed "STILL UNSOLVED · CASE 10". Stencil title "THE MONEY PIT" thuds in. A print of a wooded island in fog slides in, and the UNSOLVED stamp lands. |
| 2 | It's Oak Island, in Mahone Bay, Nova Scotia. | (same) | The tab types "CASE NO. 1795 · OAK ISLAND". A map print of Nova Scotia's south shore with a built-in ring on the island. Typed tag "MAHONE BAY · NOVA SCOTIA". |
| 3 | The story goes that in 1795, a teenager found a strange hollow, and started digging. | The story goes that in seventeen ninety-five, a teenager found a strange hollow, and started digging. | A print of a lone oak above a shallow depression. Typed tag "THE STORY · 1795". Keyword "STORY". |
| 4 | Legend says diggers hit logs every ten feet, and a stone carved with strange symbols. | (same) | A cross-section print of a shaft with log layers at intervals, and a stone slab with abstract marks. Keyword "LEGEND". |
| 5 | But the first written accounts came decades later, and that stone is long lost. | (same) | A typed slip "FIRST PRINTED ACCOUNTS · 1850s–60s". An UNVERIFIED stamp lands just after "lost". Keyword "DECADES". |
| 6 | On record: from the mid-1800s, crew after crew dug into the Money Pit. | On record: from the mid eighteen hundreds, crew after crew dug into the Money Pit. | A print of a wooden headframe over a shaft, with spoil heaps. Typed tag "1861 · 1866 · 1909 · …". Keyword "RECORD". |
| 7 | And again and again, seawater flooded in. | (same) | A shaft cross-section print with water rising. Red marker "WHY?". Keyword "FLOODED". |
| 8 | Even a young Franklin Roosevelt joined a dig in 1909. | Even a young Franklin Roosevelt joined a dig in nineteen oh nine. | Typed card "OLD GOLD SALVAGE GROUP · 1909 · F. D. ROOSEVELT". Red string to the headframe print. No portrait. |
| 9 | Some believe something was buried below. Others suspect a natural sinkhole, fed by the tides. | (same) | Two theory cards: "THEORY 1 · SOMETHING BURIED" and "THEORY 2 · A NATURAL SINKHOLE" with a small cavity print. Each is stamped "UNPROVEN" just after its phrase. |
| 10 | A 1995 study suggested the flooding was natural, and found no sign of man-made tunnels. | A nineteen ninety-five study suggested the flooding was natural, and found no sign of man-made tunnels. | A typed slip "1995 STUDY · WOODS HOLE". A NO TUNNELS stamp lands just after "tunnels". |
| 11 | The digging goes on. But no one knows what, if anything, lies at the bottom. | (same) | Pull back to the folder with all exhibits strung together. The folder closes, and CASE OPEN lands just after "bottom". |
| — | (end card) | — | The kit `EndCard`, unchanged. |

The tab's "??" is deliberate: the legend gives no month, and the year itself is legend.

**SFX:**

| Name | Source or prompt | Where |
|---|---|---|
| shared foley | Reuse `public/shared/sfx/` | Throughout |
| `ep10/surf` | "gentle Atlantic surf on a wooded island shore, light wind in trees, steady, continuous, loopable" (5.0 s) | Bed on beats 1–3, 9 and 11 (about 0.2) |
| `ep10/shovel` | "a few strokes of a spade digging into earth and gravel" (2.0 s) | Beat 3, on "started digging", and beat 6 under the headframe |
| `ep10/flood` | "water gushing and rushing into a deep stone shaft" (2.0 s) | Beat 7, on "flooded in" |

---

### Task 1: Ep 10 evidence art and a kit sheet

**Files:** create `src/kit/scenes/oakisland-*.tsx` (each under about 240 lines) and append re-exports to `src/kit/scenes/index.ts`. The scenes, each with one clear silhouette:
- IslandFog
- NovaScotiaMap (`highlight` built-in dashed ring on the island; `labels`)
- OakHollow (lone oak above a depression)
- LogShaftSection (shaft cross-section with log layers; `layers` 0..1; built-in depth tags with `labels`)
- CarvedStone (slab with abstract, unreadable marks)
- Headframe (wooden headframe over a shaft, spoil heaps)
- FloodedShaft (cross-section; `water` 0..1)
- SinkholeSection (small natural cavity in rock, for the theory card)

Create `src/KitSheetEp10.tsx`, register it in Root, and add `"still:kit10": "remotion still src/index.ts KitSheetEp10 docs/screenshots/kit-sheet-ep10.png"`.

Steps:
1. Build the scenes in the Ep 1–9 duotone style.
2. Verify: run typecheck; run `still:kit10`, view it and iterate; confirm `kit-sheet-ep09.png` is md5-unchanged by re-rendering to a scratch name.
3. Report.

### Task 2: Ep 10 voice, sound effects and timeline (runs in parallel)

In `episodes/ep10-oak-island/`, create `SCRIPT.md` (verbatim), `lines.json`, `scripts/` (copied from Ep 6), `timeline.json`, `audio-report.md` and `ep10-narration-preview.mp3`. Output goes to `public/ep10/vo/` and `public/ep10/sfx/`.

- Copy the tests and run them RED, then GREEN. Load the API key with the Global command; never echo it.
- Generate the audio idempotently, with the sandbox off.
- Loop beds: `loopable()` to about −20 LUFS with the gain clamp. One-shots: trim leading silence to ≤50 ms and use `gain_db` to land at −24 to −29 LUFS; record `lead` and `gain_db` in lines.json.
- Build the timeline at gap 0.25 with extra_gaps `{5: 0.4, 9: 0.4, 11: 0.8}`. Stay at or under 1980 frames; if over, shrink extra_gaps first.
- Measure VO phrase ends and cue UNVERIFIED (5), both UNPROVEN (9), NO TUNNELS (10) and CASE OPEN (11) at phrase end + 1–3 frames, adding a hold where a stamp SFX would overrun.
- Place SFX at absolute frames, and put the top-level `ambient` array in the timeline (roomtone 0.18 throughout, plus the surf bed).
- `audio-report.md`: measured LUFS of every new SFX at its played gain, each stamp cue with its phrase-end frame, and the total.

### Task 3: Composition and scenes 1–6

Create `src/episodes/ep10/`: `Ep10.tsx`, `timeline.ts`, `scenes/Beat01Hook.tsx` … `Beat06Record.tsx` and `scenes/parts/`. Register Ep10 in Root and add `stills:ep10`.

- Build scenes 1–6, with placeholders for 7–11, following the established rules (absolute SFX, AmbientTrack "extend", capped overruns, no cross-scene or cross-episode imports, a drift and push-in on every beat).
- Beat 2 uses the map's built-in ring only, with no red MarkerCircle on top. Beat 4's log layers build on "every ten feet".
- Check every built-in tag at its placement for safe area and size. Verify with stills.

### Task 4: Scenes 7–11

Create and swap in `Beat07Flooded.tsx`, `Beat08Roosevelt.tsx`, `Beat09Theories.tsx`, `Beat10Study.tsx` and `Beat11Unknown.tsx`.

- Use SLOW_CAMERA for beats 10 and 11.
- Folder close: leave room for the cover swing and never hold near 0.5.
- Every stamp follows the stamp-cue rule; CASE OPEN uses `dropScale` ≈1.3 and lands just after "bottom". Move cues in timeline.json if needed.

Verify with stills, including the swing and each stamp's landing frame.

### Task 5: Final render and delivery

- **Render:** add `"render:ep10": "remotion render src/index.ts Ep10 out/ep10-oak-island.mp4 --codec=h264"`.
- **Loudness:** two-pass loudnorm at −14. If it goes dynamic, retarget I to about −13.0 using the pass-1 measurements. If the AAC true peak overshoots, add `alimiter=limit=0.8:level=disabled:attack=2:release=50` after loudnorm/aresample. Accept −14.6 to −13.5 LUFS and ≤ −1.0 dBTP, measured on the encoded file. Cut with `-t`.
- **Checks:** run ffprobe. Save 5 final frames as `docs/screenshots/ep10-final-*.png` and view them.
- **Post copy:**
  - Title: "150 Years of Digging on Oak Island, and Still No Answer #shorts"
  - Description: 2 true, hedged sentences that promise no treasure and don't mention TV, then "Follow Got Everything Covered for more unsolved mysteries."
  - Hashtags: `#shorts #mystery #unsolved #StillUnsolved #oakisland #history #didyouknow`
  - A Facebook caption.
- **Deliverables:** the MP4, `Script.md`, Post copy, `render-report.md`, and a preview under 30 MB.
